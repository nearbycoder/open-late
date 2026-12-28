// The bench. A stroke becomes a tube, a tube takes a gas, and a switch turns it into a sign.
// The hand can be a finger, a mouse, a stick, or a single key pressed in time.
import { K } from './city.js'
import { shapes, gases } from './words.js'
import { gasColor } from './render/street.js'
import { Vector3 } from 'three'

const LONG_WALK = 4        // seconds a guided bend takes from end to end
export const COPY = 100      // patterns from here on are the player's own signatures
const starter = [0, 3, 8, 4, 2, 1, 5, 17, 16, 9, 6, 11]
export class Bending {
  constructor(game) {
    this.game = game
    this.state = 'idle'    // idle, bending, sealed, lit
    this.shape = 0; this.gas = 0; this.target = -1; this.slot = -1
    this.how = ''          // hand, follow, guide, steer
    this.t = 0; this.along = 0; this.miss = 0; this.beat = 0
    this.eyes = new Vector3()
  }
  get city() { return this.game.city }
  // What to suggest: the gas a corner is short of, and a picture that suits it.
  enter(target = -1) {
    const c = this.city
    this.reset()
    this.target = target
    if (target >= 0 && c.want_hook === target + 1 && c.call('can_fill', c.want_gas)) { this.gas = c.want_gas; this.choose(this.apt = c.want_shape) }
    else {
      if (target >= 0) { const g = c.call('missing_gas', target); if (c.call('can_fill', g)) this.gas = g }
      this.choose(this.apt = this.suggest(this.gas))
    }
  }
  // Whatever suits the corner comes first.
  patterns() { return [...Array(K.SHAPES).keys()].filter(s => this.fits(s)).sort((a, b) => (b === this.apt) - (a === this.apt)) }
  // Signatures: shapes the player kept. A copy is quick, and a little less clean than the original.
  signatures() { const c = this.city; return c.furthest > 0 ? [...Array(K.STAMPS).keys()].filter(k => c.stamps[k].on) : [] }
  copy(k) {
    if (this.state !== 'idle') return
    const got = this.city.call('press', k, this.gas)
    if (got > 0) { this.game.sound.play('bend'); this.sealed(got, this.city.rack[got - 1].clean, false) }
  }
  // Keeps what's on the slate, in the first empty place or over the oldest one.
  keep() {
    const c = this.city
    if (this.state !== 'sealed' || c.rack[this.slot].stamp) return
    let k = 1; while (k < K.STAMPS && c.stamps[k].on) k++
    if (k === K.STAMPS) { k = this.oldest = (this.oldest ?? 0) % (K.STAMPS - 1) + 1 }
    if (c.call('keep', k, this.slot)) { this.game.sound.play('fit'); this.game.world.signs.syncStrokes(c); this.game.hud.toast('Kept. You can have copies of it from the bench.'); this.game.hud.stale = true }
  }
  fits(s) { return this.city.call('enough_glass', s) === 1 }
  suggest(gas) {
    const c = this.city, bits = [1, 2, 4, 5, 3, 6, 7][gas], ok = s => { const k = c.pure('shape_kind', s); return k === 3 || bits & 1 << k }
    const list = [...starter, ...this.patterns()].filter(s => this.fits(s) && ok(s))
    return list.find(s => !c.shapes[s]) ?? list[c.bends % list.length]
  }
  choose(shape) {
    if (this.state !== 'idle') return
    this.shape = shape
    this.path = shape < 0 ? null : shape >= COPY ? this.city.stroke(K.HOOKS + K.RACK + shape - COPY) : this.city.outline(shape)
    this.game.world.bench.setGhost(this.path)
    this.game.hud.stale = true
  }
  fill(gas) {
    if (!this.city.call('can_fill', gas)) return
    this.gas = gas
    if (this.state === 'sealed') { this.city.call('fill', this.slot, gas); this.fade = .3; this.game.sound.play('gas', { rate: 1 + gas * .05 }) }
    else this.game.sound.play('tick')
    this.game.hud.stale = true
  }
  reset() {
    if (this.city.bending) { this.city.bending = 0 }
    this.city.dots = 0; this.city.call('hold', K.RACK)
    this.state = 'idle'; this.how = ''; this.slot = -1; this.along = 0; this.t = 0
    const w = this.game.world
    w.view.done = 0; w.view.tube = null; w.view.slot = -1; w.view.pose = ''
    w.bench.readTube(this.city)
    this.game.sound.torch(0, 0)
    this.game.hud.stale = true
  }
  begin(how, x, y) {
    if (this.state !== 'idle') return
    this.how = how; this.state = 'bending'; this.t = 0; this.along = 0; this.miss = 0; this.beat = 0; this.near = 0; this.hits = 0
    if (how === 'guide') this.city.call('guide_aim', this.shape, 0, 0)
    else this.city.call('bend_start', x, y)
    this.aim = [x ?? 0, y ?? 0]
    this.game.sound.play('ignite')
    this.game.hud.stale = true
  }
  // Pointer, in bench units.
  down(x, y, touch) {
    if (this.state === 'sealed') return this.throw()
    if (this.state === 'bending') { if (this.how === 'follow') this.finish(); else if (this.how === 'guide') this.press(); return }
    if (this.state !== 'idle' || Math.abs(x) > 1.95 || Math.abs(y) > 1.4) return
    if (this.shape >= COPY) return this.copy(this.shape - COPY)
    if (this.game.settings.bend === 'guide' && this.shape >= 0) return this.begin('guide')
    this.touch = touch
    // Starting near either end of the chalk is starting there.
    this.begin('hand', x, y)
    this.at = performance.now()
  }
  move(x, y) { if (this.state === 'bending' && (this.how === 'hand' || this.how === 'follow')) { this.aim = [x, y]; this.city.call('bend_aim', x, y) } }
  up() {
    if (this.state !== 'bending' || this.how !== 'hand') return
    // A quick tap means the button won't be held: a mouse leads without it, a finger is guided.
    if (performance.now() - this.at < 260 && this.city.run < .3) {
      if (!this.touch) { this.how = 'follow'; this.game.hud.stale = true; return }
      if (this.shape >= 0) { this.reset(); this.begin('guide'); return }
    }
    this.finish()
  }
  // The one button: start, bend on the beat, finish, throw the switch.
  press() {
    if (this.state === 'idle') { if (this.shape >= COPY) this.copy(this.shape - COPY); else if (this.shape < 0) this.begin('steer', this.cursor?.[0] ?? -1, this.cursor?.[1] ?? 0); else this.begin('guide') }
    else if (this.state === 'bending' && this.how === 'guide') {
      const next = (Math.round(this.along * K.BENDS - .5) + .5) / K.BENDS, off = Math.abs(this.along - next) * LONG_WALK, k = Math.round(next * K.BENDS - .5)
      if (k < this.beat || k >= K.BENDS) return
      this.beat = k + 1
      this.miss = this.game.settings.easy ? 0 : Math.min(1, Math.max(0, (off - .10) / .15))
      if (this.miss < .4) this.hits++
      this.game.sound.play(this.miss < .4 ? 'bend' : 'creak', { rate: [1, 1.122, 1.26, 1.498, 1.682, 2, 2.245, 2.52][k] })
      this.game.hud.beatHit(this.miss < .4)
    } else if (this.state === 'bending') this.finish()
    else if (this.state === 'sealed') this.throw()
  }
  steer(dx, dy) {
    if (this.state !== 'bending' || this.how !== 'steer') return false
    this.aim = [Math.max(-1.7, Math.min(1.7, this.aim[0] + dx)), Math.max(-1.1, Math.min(1.1, this.aim[1] + dy))]
    this.city.call('bend_aim', ...this.aim)
    return true
  }
  finish() {
    if (this.state !== 'bending') return
    const c = this.city, clean = c.call('bend_clean'), first = c.bends === 0, got = c.call('seal', this.gas, this.shape >= 0 && this.shape < COPY ? this.shape + 1 : 0), g = this.game
    g.sound.torch(0, 0)
    if (got === 0) { this.reset(); g.sound.play('creak'); g.hud.toast('Too short to hold gas. Keep going round.'); return }
    this.sealed(got, clean, first)
  }
  sealed(got, clean, first) {
    const c = this.city, g = this.game
    this.slot = got - 1; this.state = 'sealed'; this.t = 0; this.fade = 0; this.first = first; this.clean = clean
    g.world.signs.syncStrokes(c)
    g.world.view.slot = this.slot
    g.sound.play('seal')
    const s = c.rack[this.slot]
    g.hud.verdict(s.shape ? shapes[s.shape - 1] : 'Your own', clean)
    g.hud.stale = true
  }
  throw() {
    if (this.state !== 'sealed' || this.t < .25) return
    this.state = 'lit'; this.t = 0
    this.game.sound.play('switch'); this.game.sound.play('strike', { wait: .08, gas: this.gas })
    this.game.world.view.pose = 'switch'
    this.game.hud.stale = true
  }
  update(dt) {
    const c = this.city, w = this.game.world, v = w.view
    this.t += dt
    v.ghost = this.game.where === 'bench' && this.shape >= 0 && (this.state === 'idle' || this.state === 'bending')
    if (this.state === 'bending') {
      if (this.how === 'guide') {
        this.along += dt / LONG_WALK
        const k = Math.floor(this.along * K.BENDS + .28)
        // A bend that went by without a press.
        if (k > this.beat && this.along * K.BENDS - .5 > this.beat + .45) { this.beat++; this.miss = this.game.settings.easy ? 0 : .75; if (this.miss) this.game.hud.beatHit(false) }
        c.call('guide_aim', this.shape, Math.min(1, this.along), this.miss)
      }
      const more = c.call('bend_step', Math.min(.05, dt))
      this.game.sound.torch(1, c.heat)
      if (this.path) this.trace()
      v.done = this.how === 'guide' ? Math.min(1, this.along) : this.near / 63
      if (c.kinks > (this.kinks ?? 0)) this.game.sound.play('crack', { gain: .5 })
      this.kinks = c.kinks
      if (Math.random() < dt * 22 * c.heat) { const p = w.bench.world(c.tip_x, c.tip_y); w.sparks.burst(p.x, p.y, p.z, 1, [1.6, .8, .3], .8, { size: .006, streak: .02, life: .3 }) }
      if (!more || this.along > 1.06) this.finish()
    } else if (this.state === 'sealed') {
      const u = w.bench.tube.material.uniforms, col = gasColor(this.gas)
      this.fade = Math.min(1, this.t / .7)
      u.uFill.value = this.fade; u.uGas.value.set(...col); u.uLit.value = 0
      v.tube = true
      if (this.wasT < .1 && this.t >= .1) this.game.sound.play('gas', { rate: 1 + this.gas * .05 })
    } else if (this.state === 'lit') {
      const u = w.bench.tube.material.uniforms, t = this.t, steady = this.game.settings.steady
      u.uFill.value = 1
      const k = u.uLit.value = steady ? Math.min(1, t * 2.5) : t < .22 ? Math.sin(t / .22 * Math.PI) * .5 : t < .4 ? .05 : t < .66 ? .05 + Math.sin((t - .4) / .26 * Math.PI) * .7 : Math.min(1, .2 + (t - .66) * 3)
      const col = gasColor(this.gas), p = w.bench.group.position
      w.extra = [p.x, p.y + 1.6, p.z + .5, 9, ...col.map(q => q * 5 * k), 1.2]
      if (t > 1.35) this.leave()
    }
    this.wasT = this.t
    if (this.state === 'idle') { const u = w.bench.tube.material.uniforms; u.uFill.value = 0; u.uLit.value = 0 }
    if (this.state !== 'lit') w.extra = null
    // Dot watches it catch: up at the glass, then out at whoever is watching.
    const g = w.bench.group.position
    v.look = this.state !== 'lit' ? null : this.t < .75 ? this.eyes.set(g.x + .15, g.y + 2.25, g.z + .7) : this.eyes.set(g.x + .1, g.y + 2.0, g.z + 4)
    // Once it's sealed the torch gets out of the picture's way.
    v.aim = this.state === 'sealed' || this.state === 'lit' ? [-1.62, .98] : null
  }
  // How far round the chalk the hand has got.
  trace() {
    const o = this.path, c = this.city
    let best = this.near, d = 1e9
    for (let i = this.near; i < Math.min(64, this.near + 7); i++) { const q = Math.hypot(o[i * 2] * 1.9 - c.tip_x, o[i * 2 + 1] * 1.9 - c.tip_y); if (q < d) { d = q; best = i } }
    if (d < .28) this.near = best
  }
  leave() {
    const g = this.game, slot = this.slot, first = this.first
    let target = this.target
    if (first) { target = g.outside.best(); g.watch(target) }
    this.reset()
    if (target >= 0 && g.city.coins >= g.city.call('glass_cost')) { g.go('street'); g.outside.hang(slot, target) }
    else { g.go('street'); g.outside.take(slot) }
    this.target = -1
  }
}
export const colourOf = g => gases[g].color
