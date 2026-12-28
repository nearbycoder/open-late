// Open Late. Loads the city, draws it, and passes the player's hands to the simulation.
import { City, K } from './city.js'
import { World } from './world.js'
import { Hud } from './hud.js'
import { Radio } from './radio.js'
import { Bending } from './bending.js'
import { Outside } from './outside.js'
import { Input } from './input.js'
import { Saves } from './saves.js'
import { Sound } from './sound.js'
import { loadSettings, keepSettings, guessTier } from './settings.js'
import { places, story, money } from './words.js'
import { gasColor } from './render/street.js'

const base = new URL('./', document.baseURI).href
class Game {
  async start(canvas, root, progress) {
    this.canvas = canvas
    this.settings = loadSettings()
    this.query = new URLSearchParams(location.search)
    const probe = document.createElement('canvas').getContext('webgl2')
    this.tier = this.query.get('tier') ?? (this.settings.quality === 'auto' ? guessTier(probe) : this.settings.quality)
    probe?.getExtension('WEBGL_lose_context')?.loseContext()
    progress(.1)
    this.sound = new Sound(this, base + 'sound/')
    const [city, world] = await Promise.all([City.load(fetch(base + 'game.wasm')), World.load(canvas, base, this.tier, progress)])
    this.city = city; this.world = world
    this.seen = {}; this.where = 'bench'; this.photo = false; this.device = matchMedia('(pointer: coarse)').matches ? 'touch' : 'mouse'
    this.outside = new Outside(this); this.bending = new Bending(this)
    this.hud = new Hud(this, root); this.radio = new Radio(this); this.saves = new Saves(this)
    this.input = new Input(this, canvas)
    this.paused = false
    const away = this.saves.load()
    if (away < 0) { city.call('new', 1 + Math.floor(Math.random() * 2e9)); this.radio.say('start', { wait: 1.2 }) }
    for (const k in this.settings) this.apply(k)
    this.resize()
    addEventListener('resize', () => this.resize())
    for (const e of ['pointerdown', 'pointerup', 'touchend', 'keydown', 'click']) addEventListener(e, () => this.sound.unlock(), { capture: true, passive: true })
    this.arrive(true)
    if (away > 60) this.welcome(city.call('offline', away))
    addEventListener('visibilitychange', () => this.shown())
    addEventListener('pagehide', () => this.saves.keep())
    this.last = performance.now()
    this.loop = t => { this.frame(t); requestAnimationFrame(this.loop) }
    if (!this.query.has('hold')) requestAnimationFrame(this.loop)
  }
  // ---- where we are
  go(where) {
    if (this.where === where) return
    this.where = where
    const cam = this.world.camera
    cam.goal = where === 'bench' ? 1 : 0
    if (where === "bench") { this.outside.clear(); this.bending.enter() }
    this.sound.play('whoosh', { gain: .35, rate: where === 'bench' ? 1.15 : .9 })
    this.hud.stale = true
  }
  toggleBench() {
    if (this.photo || this.city.mode === 1) return
    if (this.where === 'bench') { if (this.bending.state === 'idle' && this.city.bends) this.go('street') } else { this.hud.close(); this.go('bench') }
  }
  // Goes in close for something worth seeing, and lets go as soon as the player moves.
  watch(h, zoom = 2.3, seconds = 17) { const s = this.world.spot(h), cam = this.world.camera; cam.focus(s.x + 2, s.z - 2.5, zoom); this.watching = seconds; this.home = cam.zoomTo }
  unwatch(dt) {
    if (!this.watching) return
    const cam = this.world.camera
    if (cam.zoomTo !== this.home) this.watching = 0
    else if ((this.watching -= dt) <= 0) { this.watching = 0; cam.zoomTo = 1; cam.panTo.set(0, 0) }
  }
  bendFor(h) { this.hud.close(); this.outside.clear(); this.where = ''; this.go('bench'); this.bending.enter(h) }
  // Lays out whichever district the city says we're in.
  arrive(still) {
    const c = this.city
    this.world.build(c)
    this.serial = c.serial
    this.outside.clear(); this.outside.cursor = this.outside.over = -1
    const empty = !this.hung()
    this.where = ''; this.go(still && c.mode === 0 && c.bends === 0 ? 'bench' : 'street')
    this.world.camera.mix = this.where === 'bench' ? 1 : 0
    this.bending.enter(c.mode === 0 && c.bends === 0 ? this.outside.best() : -1)
    this.hud.stale = true
    return empty
  }
  hung() { let n = 0; for (let h = 0; h < this.city.hook_count; h++) if (this.city.signs[h].on && this.city.hooks[h].kind !== K.BOARD) n++; return n }
  travel(change, title, line, after) {
    if (this.travelling) return
    this.travelling = true
    this.radio.hush(); this.hud.close(); this.outside.clear()
    this.sound.play('van')
    this.hud.curtain(true, title, line)
    setTimeout(() => {
      if (change() === 1) { this.arrive(false); after?.() } else this.sound.play('no')
      this.saves.keep()
      setTimeout(() => { this.hud.curtain(false); this.travelling = false }, 1500)
    }, 1100)
  }
  moveOn() { const d = this.city.district + 1; this.travel(() => this.city.call('move_bench'), places[d].name, places[d].rule, () => { for (const k of story[d].arrive) this.radio.say(k, { wait: 1.5 }) }) }
  startNight(kind, number) { this.travel(() => this.city.call('start_night', kind, Math.max(1, Math.min(9999, Math.floor(number)))), `Night ${number}`, 'A street nobody has lit before.', () => this.radio.say('n1', { again: true, wait: 1.5 })) }
  revisit(d) { this.travel(() => this.city.call('revisit', d), places[d].name, 'Dark again, for the fun of it.') }
  skyline() { if (this.city.call('skyline')) { this.hud.close(); this.outside.clear(); this.radio.hush(); this.go('street'); this.hud.stale = true } }
  lightsOut() { if (this.city.call('lights_out')) { this.hud.stale = true } }
  // On the far shore there is nothing to do but look, and ring bells.
  bell(x, y) { const i = this.world.finale.ring(x, y); if (i >= 0) this.sound.play('bell', { rate: [1, 1.125, 1.26, 1.5, 1.68, .75, .84][i % 7], gain: .8 }) }
  bridge() { const c = this.city; if (c.rules & K.DRAWBRIDGE && c.call('bridge', c.bridge_up ? 0 : 1)) this.hud.stale = true }
  nextFuse() { const c = this.city; if (c.mode !== 1 && c.call('habit', K.FUSEBOARD) && c.call('fuse', (c.fuse + 1) % 3)) { this.sound.play('switch', { gain: .7 }); this.hud.stale = true } }
  bought(i) { if (i === K.GOLD_GAS || i === K.ARGON_GAS) this.bending.gas = i === K.GOLD_GAS ? 1 : 2; this.world.signs.syncStrokes(this.city) }
  welcome(sum) { this.radio.say('away', { again: true, wait: .8 }); if (sum > 0) this.hud.toast(`${money(sum)} taken while you were out.`) }
  reset() { this.saves.wipe(); location.reload() }

  // ---- settings
  set(k, v) { this.settings[k] = v; keepSettings(this.settings); this.apply(k); if (k === 'quality') { const t = v === 'auto' ? guessTier(this.world.engine.renderer.getContext()) : v; if (t !== this.tier) this.hud.toast('The picture will change next time you load the street.') } }
  apply(k) {
    const v = this.settings[k], b = document.body.classList
    if (['music', 'effects', 'voice', 'muted'].includes(k)) this.sound.volume(this.settings)
    if (k === 'muted') this.hud.setMuted(v)
    if (k === 'motion') { this.world.camera.calm = !v; b.toggle('still', !v) }
    if (k === 'steady') this.world.steady = v
    if (k === 'contrast') b.toggle('contrast', v)
    if (k === 'big') b.toggle('big', v)
    if (k === 'wants') this.world.wishes.mesh.visible = v
    if (k === 'captions' && !v) this.hud.caption(null)
    this.hud.stale = true
  }
  setDevice(d) { if (this.device === d) return; this.device = d; document.body.dataset.device = d; this.hud.stale = true }
  resize() { this.world.resize(innerWidth, innerHeight, devicePixelRatio || 1); this.hud.pads() }
  shown() {
    if (document.hidden) { this.leftAt = Date.now(); this.saves.keep(); this.sound.sleep(true) }
    else { this.sound.sleep(false); const s = (Date.now() - (this.leftAt ?? Date.now())) / 1000; this.last = performance.now(); if (s > 60) this.welcome(this.city.call('offline', s)) }
  }

  // ---- once a frame
  frame(now) {
    const dt = Math.min(.1, Math.max(0, (now - this.last) / 1000)); this.last = now
    this.step(dt, true)
    this.pace(dt)
  }
  step(dt, draw) {
    const c = this.city
    this.input.update(dt)
    const hold = (this.hud.panel === 'menu' && this.hud.page !== 'credits') || this.travelling
    if (!hold) for (let left = dt; left > 1e-6; left -= 1 / 30) c.tick(Math.min(left, 1 / 30))
    this.hear(); this.unwatch(dt)
    this.bending.update(dt)
    this.outside.update()
    this.radio.update(dt)
    this.sound.update(c, dt)
    if (draw) this.world.update(c, dt)
    this.hud.update(dt)
    if (Date.now() - (this.saves.last ?? 0) > 8000) this.saves.keep()
  }
  // Steps the picture down if this machine can't keep up. Only ever down, and only once settled.
  pace(dt) {
    if (this.settings.quality !== 'auto' || document.hidden || this.query.has('tier')) return
    this.slow = (this.slow ?? 0) + (dt > 1 / 36 ? dt : -dt * .7); if (this.slow < 0) this.slow = 0
    if (this.slow > 3.5) { this.slow = 0; this.world.engine.ease() ; this.resize() }
  }

  // ---- what the simulation has to say
  hear() {
    const c = this.city, w = this.world, s = this.sound
    if (c.serial - this.serial > 64) this.serial = c.serial - 64
    for (; this.serial < c.serial; this.serial++) {
      const e = c.signals[this.serial % 64], which = e.which, v = e.value
      switch (e.kind) {
        case K.EV_VISIT: {
          const tuned = which >= 100 && which < 200, h = which % 100, p = which < 200 && h < c.hook_count ? w.spot(h) : null
          const x = p ? p.x : e.x * 6, z = p ? p.z + .6 : w.street.at(e.z), y = p ? 3.0 : 2.2, col = tuned ? '#fff0b8' : '#ffc98a'
          w.coin(x, y, z, tuned); s.coin(h, tuned)
          if (v > 0) this.hud.float(x, p ? 1.5 : y + .6, z + (p ? .8 : 0), `+${money(v)}`, col, true)
          if (which === 251) w.glitter(x, 3, z, [1, .6, .8], 6)
          if (!this.seen.visit) { this.seen.visit = 1; this.radio.say('under') }
          break
        }
        case K.EV_OPEN: { const p = w.spot(which); s.play('shutter', { hook: which }); if (p) w.glitter(p.x, 2.2, p.z + 1, gasColor(v), 46); this.radio.say(v === 1 ? 'gold' : v === 2 ? 'calm' : 'open'); if (this.watching) this.watching = Math.min(this.watching, 3.5); if (this.settings.motion) w.camera.shake = .05; break }
        case K.EV_LEVEL: { const p = w.spot(which); s.play('level', { hook: which }); if (p) w.glitter(p.x, p.H, p.z, [1, .75, .4], 30); break }
        case K.EV_NIGHT: { this.radio.say('h4', { wait: 1 }); const x = e.x * 6, z = w.street.at(e.z); s.play('night', { quiet: true }); w.star(x, 2.6, z); this.hud.float(x, 3.8, z, `full night +${money(v)}`, '#ffe9a8'); break }
        case K.EV_JACKPOT: { s.play('level'); this.hud.float(e.x * 6, 4, w.street.at(e.z), `last dance +${money(v)}`, '#ffd23e'); break }
        case K.EV_HANG: w.signs.syncStrokes(c); if (v > 0) { w.strike(which); s.play('hammer', { hook: which }); s.play('strike', { hook: which, gas: c.signs[which].gas, gain: .5 }) } if (!this.seen.lit) { this.seen.lit = 1; this.radio.say('lit', { wait: 1.6, cut: true }) } this.hud.stale = true; break
        case K.EV_ARM: w.signs.syncStrokes(c); s.play('seal', { gain: .35 }); this.hud.stale = true; break
        case K.EV_CREW: case K.EV_KEEPER: w.signs.syncStrokes(c); w.strike(which); s.play('hammer', { hook: which }); break
        case K.EV_KINK: if (this.where === 'bench') s.play('crack', { gain: .3 }); break
        case K.EV_WANT: s.play('ask', { hook: which }); break
        case K.EV_THANKS: { const p = w.spot(which); s.play('level', { hook: which }); if (p) { this.hud.float(p.x, p.H + 1, p.z, `just what they wanted +${money(v)}`, '#ffe9a8'); w.glitter(p.x, p.H, p.z, [1, .5, .7], 60) } break }
        case K.EV_SHOW: s.play('applause', { hook: which }); break
        case K.EV_STORM: if (v) { s.play('thunder'); this.radio.say('storm', { remark: true, again: !this.seen.storm }); this.seen.storm = 1 } break
        case K.EV_SAG: if (v) { s.play('sag'); this.radio.say('sag', { remark: true, again: !this.seen.sag }); this.seen.sag = 1 } else s.play('strike', { gain: .5 }); break
        case K.EV_TRAM: s.play('tram', { gain: .6 }); break
        case K.EV_BRIDGE: s.play('bridge'); break
        case K.EV_FERRY: s.play('ferry'); break
        case K.EV_BUS: s.play('bus'); w.traffic.callBus(which, c); break
        case K.EV_BOARD: { w.lease(c, which); const p = w.spot(which); s.play('crack'); s.play('level'); if (p) w.glitter(p.x, 5, p.z + 1, [.8, .9, 1], 120); this.hud.toast('The white board’s gone out. The bracket is yours.'); break }
        case K.EV_SHAPE: break
        case K.EV_BUSKER: this.hud.stale = true; break
        case K.EV_FIT: break
        case K.EV_PARADE: { s.play('parade', { hook: which }); const p = w.spot(which); if (p) w.glitter(p.sign[0], p.sign[1], p.sign[2] + .5, [1, .75, .35], 60); this.hud.toast(`${v} people fall in behind the drum.`); this.hud.stale = true; break }
        case K.EV_FOG: if (v) s.play('foghorn', { gain: .8 }); break
        case K.EV_LEASE: { w.lease(c, which); s.play('sag', { hook: which, gain: .7 }); this.hud.toast('Halcyon has rented a corner nobody was using. Two bright signs close by will win it back.'); this.hud.stale = true; break }
        case K.EV_FIZZ: s.play('fizz', { hook: which }); break
        case K.EV_STEP: { s.play('goal'); for (const key of [story[c.district].steps[which - 1] ?? []].flat()) this.radio.say(key, { wait: .8 }); this.hud.stale = true; break }
        case K.EV_READY: s.play('ready'); this.hud.stale = true; break
        case K.EV_PYLON: s.play('strike'); s.play('level'); break
        case K.EV_SKYLINE: s.play('switch'); for (const [k, wait] of [['sky', 7], ['boats', 6], ['dawn', 26]]) this.radio.say(k, { again: true, wait }); break
        case K.EV_DAWN: this.radio.say('off', { again: true, wait: .5 }); break
        case K.EV_END: s.play('switch', { rate: .8 }); this.radio.say('end', { again: true, wait: 1.5 }); break
        case K.EV_MEDAL: s.play('ready'); this.radio.say('n2', { again: true, wait: 1 }); break
      }
    }
  }
}

const game = new Game(), bar = document.querySelector('.loading i')
const fail = e => {
  console.error(e)
  const p = document.querySelector('.loading')
  p.innerHTML = e.message === 'webgl2' ? '<h1>Open Late</h1><p>This browser can’t draw the street: it needs WebGL 2. A current Chrome, Firefox, Edge or Safari will.</p>' : '<h1>Open Late</h1><p>The street didn’t load. Check your connection and try again.</p><p><button onclick="location.reload()">Try again</button></p>'
  p.classList.remove('gone')
}
game.start(document.querySelector('canvas'), document.querySelector('#hud'), p => { bar.style.transform = `scaleX(${p})` }).then(() => { document.querySelector('.loading').classList.add('gone'); window.openLate = game }, fail)
