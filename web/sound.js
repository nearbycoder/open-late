// The sound desk. A band whose players arrive as the street lights up, takings that play notes
// of whatever chord the band is on, weather, crowds, and one voice at a time.
import { K } from './city.js'

const SEATS = ['bass', 'vibes', 'drums', 'piano', 'clarinet', 'guitar', 'trumpet', 'accordion', 'hands']
const LEADS = { late: ['vibes', 'trumpet', 'clarinet'], house: ['trumpet', 'vibes', 'clarinet'], shore: ['accordion', 'clarinet', 'vibes'], meter: ['trumpet', 'vibes', 'clarinet'] }
const PAN = { bass: 0, drums: .12, vibes: -.32, piano: .3, clarinet: -.14, guitar: .42, trumpet: .18, accordion: -.42, hands: -.05 }
const SET = ['late', 'late', 'house', 'house', 'shore', 'shore', 'meter', 'meter']
const BARS = { barF3: 53, barC4: 60, barG4: 67, barD5: 74 }
const AT_ONCE = 26
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

export class Sound {
  constructor(game, base) {
    this.game = game; this.base = base
    this.levels = { music: .7, effects: .8, voice: .9, muted: false }
    this.loops = {}; this.live = 0; this.seconds = {}; this.took = []; this.tune = null; this.cycle = 0; this.away = false; this.missed = {}
    this.ready = fetch(base + 'desk.json').then(r => r.json()).then(d => { this.desk = d; this.seconds = d.voice }).catch(() => {})
  }

  // Browsers only let sound start from something the player did.
  unlock() {
    if (!this.ctx) this.build()
    if (this.ctx.state !== 'running' && !this.away) this.ctx.resume().catch(() => {})
  }
  build() {
    const Ctx = window.AudioContext ?? window.webkitAudioContext, c = this.ctx = new Ctx({ latencyHint: 'interactive' })
    const gain = (to, v = 1) => { const g = c.createGain(); g.gain.value = v; g.connect(to); return g }
    const filter = (to, type, hz, q = .7) => { const f = c.createBiquadFilter(); f.type = type; f.frequency.value = hz; f.Q.value = q; f.connect(to); return f }
    const guard = c.createDynamicsCompressor(); guard.threshold.value = -9; guard.knee.value = 8; guard.ratio.value = 9; guard.attack.value = .004; guard.release.value = .18; guard.connect(c.destination)
    this.master = gain(guard, 0)
    this.music = gain(this.master, 0); this.duck = gain(this.music)
    // The same band twice: through the little set on the bench, and loose in the street.
    this.open = gain(this.duck, 0); this.small = gain(this.duck, 1)
    const honk = filter(this.small, 'peaking', 1500, .9); honk.gain.value = 5
    this.band = c.createGain(); this.band.connect(this.open); this.band.connect(filter(filter(honk, 'lowpass', 3400), 'highpass', 290))
    this.effects = gain(this.master, 0)
    this.street = filter(this.effects, 'lowpass', 18000)
    this.voices = gain(this.master, 0)
    this.volume(this.levels)
    c.onstatechange = () => { if (c.state === 'running') this.volume(this.levels) }
    this.ready.then(async () => { if (!this.desk) return; for (;;) { try { this.hits = await this.load('hits'); break } catch { await new Promise(r => setTimeout(r, 21000)) } } for (const [n, loop] of this.waiting ?? []) this.play(n, loop); this.waiting = null; for (const n of ['torch', 'rain', 'crowd1', 'crowd2', 'hum']) this.loop(n) })
  }
  // A recording that won't come is left alone for a while, then asked for again.
  async load(name) {
    if (performance.now() - (this.missed[name] ?? -1e9) < 20000) throw new Error(name)
    const r = await fetch(`${this.base}${name}.mp3`).catch(() => null); if (!r?.ok) { this.missed[name] = performance.now(); throw new Error(name) }
    const bytes = await r.arrayBuffer(), small = this.game.tier !== 'high' && window.OfflineAudioContext
    // Smaller machines keep the recordings at a lower rate: two thirds of the memory.
    try { return await (small ? new OfflineAudioContext(1, 1, 32000) : this.ctx).decodeAudioData(bytes.slice(0)) } catch { return this.ctx.decodeAudioData(bytes) }
  }
  volume(s) {
    this.levels = { music: s.music, effects: s.effects, voice: s.voice, muted: s.muted }
    if (!this.ctx) return
    const t = this.ctx.currentTime, set = (n, v) => { n.gain.cancelScheduledValues(t); n.gain.setTargetAtTime(v, t, .04) }, curve = v => v * v
    set(this.master, s.muted ? 0 : 1); set(this.music, curve(s.music) * 1.75); set(this.effects, curve(s.effects) * 1.5); set(this.voices, curve(s.voice) * 1.35)
  }
  sleep(on) {
    this.away = on
    if (!this.ctx) return
    if (on) this.ctx.suspend().catch(() => {}); else this.ctx.resume().catch(() => {})
  }
  get on() { return this.ctx?.state === 'running' && !!this.hits }

  // ---- one-shots
  // Where a bracket is, as the ears have it: left or right, near or far.
  place(h) {
    const w = this.game.world, p = w?.spot?.(h), cam = w?.camera
    if (!p) return [0, 1]
    const d = Math.hypot(p.x - cam.at.x, p.z - cam.at.z), high = Math.max(8, cam.eye.y)
    return [clamp((p.x - cam.at.x) / (high * .9), -.85, .85), clamp(1.15 - d / (high * 2.2), .22, 1)]
  }
  play(name, { gain = 1, rate = 1, wait = 0, hook = -1, gas = 0, quiet = false } = {}) {
    if (this.ctx && !this.hits) { if (['strike', 'switch', 'seal'].includes(name)) (this.waiting ??= []).push([name, { gain, rate, hook, gas }]); return }
    const cut = this.desk?.hits[name]
    if (!cut || !this.on || this.live > AT_ONCE) return
    const c = this.ctx, t = c.currentTime + wait
    // The same sound twice in the same breath is only louder.
    if (this.took[name] > t - .035) return
    this.took[name] = t
    let pan = 0, near = 1
    if (hook >= 0) [pan, near] = this.place(hook)
    if (gas) rate *= [1, 1.06, .9, 1.12, .84, .95, 1.18, 1.02][gas % 8]
    if (quiet) gain *= .5
    this.fire(cut, t, rate * (1 + (Math.random() - .5) * .03), gain * near, pan, hook >= 0 ? this.street : this.effects)
  }
  fire([from, long], t, rate, gain, pan, out) {
    const c = this.ctx, s = c.createBufferSource(), g = c.createGain(), p = c.createStereoPanner?.()
    s.buffer = this.hits; s.playbackRate.value = rate; g.gain.value = gain
    s.connect(g); if (p) { p.pan.value = pan; g.connect(p).connect(out) } else g.connect(out)
    this.live++; s.onended = () => { this.live--; g.disconnect(); p?.disconnect() }
    s.start(t, from, long)
  }
  // Takings. Each sign has a note of its own in the chord being played, on the next half beat.
  coin(h, tuned) {
    if (!this.on || this.live > AT_ONCE - 6) return
    const c = this.ctx; let t = c.currentTime + .01, tones = [2, 5, 9, 0], slot = Math.floor(t * 5)
    if (this.tune) {
      const { bpm, swing, length, chords } = this.tune, beat = 60 / bpm, into = (((t - this.began) % length) + length) % length, n = Math.floor(into / beat), part = into / beat - n
      const next = part < swing * .92 ? n + swing : n + 1; t += Math.max(0, next * beat - into); slot = Math.round(((t - this.began) / beat) * 2)
      const at = (part < swing ? n + .5 : n + 1) % (length / beat); tones = chords.findLast(x => x[0] <= at + .01)?.[1] ?? tones
    }
    if (this.slot !== slot) { this.slot = slot; this.inSlot = new Set() }
    const pc = tones[h % tones.length], note = 60 + ((pc + 12 - 60 % 12) % 12) + 12 * ((h >> 2) % 2) + (tuned ? 12 : 0)
    if (this.inSlot.size > 2 || this.inSlot.has(note)) return
    this.inSlot.add(note)
    const [bar, own] = Object.entries(BARS).reduce((a, b) => Math.abs(a[1] - note) <= Math.abs(b[1] - note) ? a : b), [pan, near] = this.place(h)
    this.fire(this.desk.hits[bar], t, 2 ** ((note - own) / 12), (tuned ? .62 : .4) * near * (.8 + Math.random() * .3) / Math.sqrt(this.inSlot.size), pan, this.street)
  }

  // ---- things that go on and on
  async loop(name) {
    if (this.loops[name]) return this.loops[name]
    const g = this.ctx.createGain(); g.gain.value = 0; g.connect(['torch'].includes(name) ? this.effects : this.street)
    const l = this.loops[name] = { gain: g, to: 0 }
    try { const s = this.ctx.createBufferSource(); s.buffer = await this.load(name); s.loop = true; s.loopStart = this.desk.roll; s.loopEnd = this.desk.roll + this.desk.loops[name]; s.connect(g); s.start(0, this.desk.roll + Math.random() * 2); l.source = s } catch { delete this.loops[name] }
    return l
  }
  level(name, v, slow = .5) {
    const l = this.loops[name]
    if (!l) { if (v > .02 && this.desk?.loops[name]) this.loop(name); return }
    if (Math.abs(l.to - v) < .008 && v) return
    if (l.to === v) return
    l.to = v; l.gain.gain.setTargetAtTime(v, this.ctx.currentTime, slow)
  }
  torch(on, heat = 0) { if (!this.on) return; this.level('torch', on ? .55 + heat * .45 : 0, on ? .05 : .12); const s = this.loops.torch?.source; if (s && on) s.playbackRate.setTargetAtTime(.92 + heat * .16, this.ctx.currentTime, .1) }

  // ---- the wireless
  voice(key) {
    const long = this.seconds[key]
    if (!long || !this.on || this.levels.muted || !this.levels.voice) return 0
    this.hushVoice()
    const token = this.speaking = { key }
    this.duck.gain.setTargetAtTime(.34, this.ctx.currentTime, .12)
    this.load('voice/' + key).then(b => {
      if (this.speaking !== token) return
      const s = token.source = this.ctx.createBufferSource(); s.buffer = b; s.connect(this.voices); s.start()
      s.onended = () => { if (this.speaking === token) this.hushVoice() }
    }).catch(() => { if (this.speaking === token) this.hushVoice() })
    return long
  }
  hushVoice() {
    if (!this.speaking) return
    try { this.speaking.source?.stop() } catch { /* It hadn't started. */ }
    this.speaking = null; this.duck.gain.setTargetAtTime(1, this.ctx.currentTime, .5)
  }

  // ---- the band
  // Which tune, given the district. Long evenings borrow from the ones already learnt.
  choose(c) {
    if (c.mode === 1) return 'meter'
    if (c.mode === 2) return ['late', 'house', 'shore', 'meter'][(c.night + this.turn) % 4]
    const own = SET[clamp(c.district, 0, 7)], known = [...new Set(SET.slice(0, c.district + 1))]
    return this.turn % 3 === 2 && known.length > 1 ? known[(this.turn + c.district) % known.length] : own
  }
  async start(name) {
    if (this.loading) return
    this.loading = true
    try {
      const d = this.desk.tunes[name], c = this.ctx
      if (this.parts?.name !== name) {
        const got = await Promise.all(d.players.map(async p => [p, await this.load(`${name}-${p}`)]))
        this.parts = { name, buffers: Object.fromEntries(got) }
      }
      this.stop(1.2)
      const at = c.currentTime + (this.tune ? 1.6 : .15)
      this.players = {}
      for (const [p, b] of Object.entries(this.parts.buffers)) {
        const s = c.createBufferSource(), g = c.createGain(), pan = c.createStereoPanner?.()
        s.buffer = b; s.loop = true; s.loopStart = d.roll; s.loopEnd = d.roll + d.length; g.gain.value = 0
        s.connect(g); if (pan) { pan.pan.value = PAN[p]; g.connect(pan).connect(this.band) } else g.connect(this.band)
        s.start(at, d.roll); this.players[p] = { source: s, gain: g, to: 0 }
      }
      this.tune = { ...d, name }; this.began = at; this.cycle = 0; this.seat()
    } catch { this.failed = performance.now() } finally { this.loading = false }
  }
  stop(fade) {
    if (!this.players) return
    const t = this.ctx.currentTime
    for (const { source, gain } of Object.values(this.players)) { gain.gain.setTargetAtTime(0, t, fade / 4); source.stop(t + fade + .3) }
    this.players = null
  }
  // Who plays this time round. The rhythm stays; the tune is passed about.
  seat() {
    const n = this.size, name = this.tune.name, leads = LEADS[name].filter(p => SEATS.indexOf(p) < Math.max(n, 2) || p === LEADS[name][0]), mine = this.players
    const lead = leads[this.cycle % leads.length], second = n > 5 && this.cycle % 2 ? leads[(this.cycle + 1) % leads.length] : null, rest = n > 5 ? ['guitar', 'accordion', 'piano', null][this.cycle % 4] : null
    SEATS.forEach((p, i) => {
      if (!mine[p]) return
      const melodic = LEADS[name].includes(p), sit = this.finale === 'dawn' ? ['piano', 'clarinet', 'vibes'].includes(p) : melodic ? p === lead || p === second || (this.finale && n > 7) : i < n && p !== rest
      const v = sit && n ? (melodic && p !== lead ? .72 : 1) : 0
      if (mine[p].to !== v) { mine[p].to = v; mine[p].gain.gain.setTargetAtTime(v, this.ctx.currentTime, v ? .5 : .9) }
    })
  }

  update(c, dt) {
    if (!this.on || !this.desk) return
    const cam = this.game.world.camera, t = this.ctx.currentTime, inside = clamp(cam.mix, 0, 1), near = clamp((cam.zoom - .9) / 1.6, 0, 1)
    if ((this.tock = (this.tock ?? 0) + dt) < .1) return
    this.tock = 0
    // Indoors the street is behind a window and the band is in a small wooden box.
    this.open.gain.setTargetAtTime((1 - inside) * .95, t, .12); this.small.gain.setTargetAtTime(inside * .8, t, .12)
    this.street.frequency.setTargetAtTime(inside > .5 ? 850 : 18000, t, .2)
    let lit = 0, shops = 0
    for (let h = 0; h < c.hook_count; h++) { const s = c.signs[h]; if (s.on && c.hooks[h].kind !== K.BOARD) { lit++; if (c.hooks[h].open > .5) shops++ } }
    const n = c.folk_count, full = clamp(n / 260, 0, 1), dawn = this.game.world.finale.running ? this.game.world.finale.day : 0
    this.level('crowd1', clamp(n / 40, 0, 1) * (.5 + near * .5) * (1 - full * .4)); this.level('crowd2', full * (.6 + near * .5))
    this.level('rain', c.rain * (inside > .5 ? 1 : .8)); this.level('downpour', c.rain > .75 && c.storm > 40 ? (c.rain - .6) * 1.6 : 0)
    this.level('hum', lit ? (inside > .5 ? .5 : near * .8) : 0); this.level('water', c.rules & K.DRAWBRIDGE || c.pylon_count ? .7 : 0)
    this.level('kitchen', shops ? near * clamp(shops / 6, .3, 1) : 0); this.level('dawn', dawn, 2)

    // Players turn up as signs do, and more of them in each new district.
    const most = c.mode === 2 ? 9 : Math.min(9, 4 + c.district), share = lit / Math.max(1, c.hook_count)
    const size = lit === 0 ? (this.tune ? 1 : 0) : clamp(2 + Math.floor(share * 9), 2, most), finale = dawn > .6 ? 'dawn' : c.mode === 1 ? 'all' : ''
    if (size !== this.size || finale !== this.finale) { this.size = finale ? 9 : size; this.finale = finale; if (this.players) this.seat() }
    if (!this.levels.music) return
    if (!this.tune) { this.turn = this.turn ?? 0; if (lit && !this.loading && !(performance.now() - this.failed < 15000)) this.start(this.choose(c)); return }
    const cycle = Math.floor((t - this.began) / this.tune.length)
    if (cycle > this.cycle && this.players) {
      this.cycle = cycle
      if (cycle % 4 === 0) { this.turn++; const next = this.choose(c); if (next !== this.tune.name) return void this.start(next) }
      this.seat()
    }
    // A new district has its own tune, straight away.
    const where = c.mode * 100 + c.district + c.night * 1000
    if (this.where !== undefined && this.where !== where && !this.loading) { this.turn = 0; const next = this.choose(c); this.where = where; if (next !== this.tune.name) this.start(next) }
    this.where ??= where
  }
}
