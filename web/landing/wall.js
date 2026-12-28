// The top of the landing page: Harrow Street, drawn by the game's own renderer and thought
// about by its own simulation. The visitor bends one tube on a dark wall. The street does the rest.
import { City, K } from '../city.js'
import { World, tool } from '../world.js'
import { gasColor } from '../render/street.js'
import { guessTier } from '../settings.js'
import { shapes } from '../words.js'

const FRONTS = [3, 4, 5, 2], ROW = 65, SPAN = 1.9, EDGE_X = 1.7, EDGE_Y = 1.1
export class Wall {
  static async open(canvas, base, tell) {
    const gl = document.createElement('canvas').getContext('webgl2')
    if (!gl) throw new Error('No WebGL2')
    const tier = new URLSearchParams(location.search).get('tier') ?? guessTier(gl); gl.getExtension('WEBGL_lose_context')?.loseContext()
    const [city, world] = await Promise.all([City.load(fetch(base + 'game.wasm')), World.load(canvas, base, tier)])
    return new Wall(canvas, city, world, tell)
  }
  constructor(canvas, city, world, tell) {
    this.canvas = canvas; this.city = city; this.world = world; this.tell = tell
    city.call('new', 5)
    // Enough of a start that nobody has to wait long for company.
    for (const t of ['GOLD_GAS', 'ARGON_GAS', 'HANDBILLS', 'WORD', 'OIL']) city.tools[tool[t]] = 1n
    city.coins = 1e12
    world.build(city); world.camera.mix = world.camera.goal = 0; world.camera.lens = 34
    // Nothing on the near side of the road gets between the visitor and the wall.
    world.engine.camera.near = 6.4; world.engine.camera.updateProjectionMatrix()
    this.at = 0; this.x = world.spot(FRONTS[0]).x; this.state = 'dark'; this.gas = 0; this.t = 0; this.look = [0, 0]
    this.still = matchMedia('(prefers-reduced-motion: reduce)').matches; world.steady = this.still; world.camera.calm = this.still
    world.camera.special = (cam, dt) => this.stand(cam, dt)
    this.resize(); this.serial = city.serial
  }
  get hook() { return FRONTS[this.at] }
  // area: where on the canvas a visitor may draw, in pixels.
  resize(area) { if (area) this.area = area; const r = this.canvas.getBoundingClientRect(); this.world.resize(r.width, r.height, Math.min(2, devicePixelRatio || 1)) }
  // Across the road, at the height of somebody's eyes, with the wall to one side of the words.
  stand(cam, dt) {
    const s = this.world.spot(this.hook), tall = this.world.width < this.world.height * .95, k = this.still ? 1 : 1 - Math.exp(-dt * 1.6)
    this.x += (s.x - this.x) * k; this.look[0] += ((this.lean ?? 0) - this.look[0]) * Math.min(1, dt * 2)
    const side = tall ? 0 : -3.1, far = tall ? 15.5 : 14.2
    cam.lens = tall ? 40 : 34
    cam.eye.set(this.x + side + this.look[0] * .5, 2.5, s.z + far); cam.at.set(this.x + side, tall ? 2.75 : 3.3, s.z)
  }
  // A tube is bent where it is drawn, as big as the drawing area, a little proud of the wall.
  // Then it shrinks to the size of a sign and goes up over the awning.
  onWall(px, py) {
    const r = this.world.ray(px, py), z = this.world.spot(this.hook).sign[2] + 1.2, t = (z - r.origin.z) / r.direction.z
    return [r.origin.x + r.direction.x * t, r.origin.y + r.direction.y * t, z]
  }
  room() {
    const [l, t, w, h] = this.area, [x0, y0, z] = this.onWall(l, t), [x1, y1] = this.onWall(l + w, t + h)
    return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, z, size: Math.max((x1 - x0) / (2 * EDGE_X), (y0 - y1) / (2 * EDGE_Y)) * SPAN }
  }
  inGlass(px, py) { const [x, y] = this.onWall(px, py), b = this.bed; return [(x - b.x) / b.size * SPAN, (y - b.y) / b.size * SPAN] }
  begin(px, py) {
    if (this.state === 'bending' || this.state === 'catching') return
    if (this.state === 'lit') this.next()
    this.bed = this.room(); this.start(...this.inGlass(px, py)); this.how = 'hand'
  }
  start(x, y) { this.city.call('bend_start', x, y); this.state = 'bending'; this.t = 0; this.tell('bending') }
  move(px, py) { if (this.state === 'bending' && this.how === 'hand') this.city.call('bend_aim', ...this.inGlass(px, py)) }
  // For anybody who would rather not draw.
  guide(shape) { if (this.state === 'lit') this.next(); if (this.state !== 'dark') return; this.bed = this.home(); this.how = 'guide'; this.shape = shape; this.along = 0; this.city.call('guide_aim', shape, 0, 0); this.state = 'bending'; this.t = 0; this.tell('bending') }
  // Where a sign hangs once it is up.
  home() { const s = this.world.spot(this.hook), [x, y, z] = s.sign; return { x, y, z, size: s.size ?? 2.9 } }
  next() { this.at = (this.at + 1) % FRONTS.length; this.state = 'dark'; this.t = 0; this.world.sketch = null }
  end() {
    if (this.state !== 'bending') return
    const c = this.city, clean = c.call('bend_clean'), drawn = this.points(), got = c.call('seal', this.gas, this.how === 'guide' ? this.shape + 1 : 0)
    if (!got) { this.state = 'dark'; this.world.sketch = null; c.dots = 0; return this.tell('short') }
    const sign = c.rack[got - 1]
    this.from = drawn; this.to = [...c.stroke(K.HOOKS + got - 1)]
    this.name = sign.shape ? shapes[sign.shape - 1] : ''; this.clean = clean; this.shapeOf = sign.shape - 1
    c.call('hang', got - 1, this.hook); this.world.look.hide = this.hook
    this.state = 'catching'; this.t = 0; c.dots = 0
    this.tell('sealed', { stroke: this.to, name: this.name, clean, gas: this.gas })
  }
  fill(gas) {
    this.gas = gas; const c = this.city
    if (this.state !== 'lit') return
    c.call('refill', this.hook, gas); this.world.strike(this.hook); this.tell('gas', { gas, stroke: this.to })
  }
  // The tube as it lies, as an outline.
  points() {
    const c = this.city, n = c.dots, out = []
    for (let i = 0; i < 64; i++) { const f = i / 63 * (n - 1), a = Math.floor(f), b = Math.min(n - 1, a + 1), t = f - a; out.push((c.raw_x[a] * (1 - t) + c.raw_x[b] * t) / SPAN, (c.raw_y[a] * (1 - t) + c.raw_y[b] * t) / SPAN) }
    return out
  }
  lay(points, lit, gas, at) {
    const strokes = this.world.signs.strokes
    strokes.image.data.set(points, ROW * 128); strokes.needsUpdate = true
    this.world.sketch = { row: ROW, x: at.x, y: at.y, z: at.z, scale: at.size, gas, lit }
  }
  update(dt) {
    const c = this.city, w = this.world
    this.t += dt
    if (this.state === 'bending') {
      if (this.how === 'guide') { this.along += dt / 2.6; c.call('guide_aim', this.shape, Math.min(1, this.along), 0) }
      const more = c.call('bend_step', Math.min(.05, dt))
      if (c.dots > 2) this.lay(this.points(), .45 + .3 * c.heat, 4, this.bed)
      const b = this.bed
      if (Math.random() < dt * 30) w.sparks.burst(b.x + c.tip_x / SPAN * b.size, b.y + c.tip_y / SPAN * b.size, b.z + .25, 2, [2, 1, .35], 1.6, { size: .02, streak: .03, life: .4 })
      if (!more || this.along > 1.05) { this.along = 0; this.end() }
    } else if (this.state === 'catching') {
      const k = Math.min(1, this.t / .55), e = k * k * (3 - 2 * k), t = this.t - .75
      const lit = this.still ? Math.max(0, Math.min(1, t * 2)) : t < 0 ? .04 : t < .22 ? Math.sin(t / .22 * Math.PI) * .5 : t < .42 ? .05 : t < .68 ? .05 + Math.sin((t - .42) / .26 * Math.PI) * .7 : Math.min(1, .2 + (t - .68) * 3)
      const b = this.bed, h = this.home(), at = {}; for (const q in b) at[q] = b[q] + (h[q] - b[q]) * e
      this.lay(this.from.map((v, i) => v + (this.to[i] - v) * e), lit, this.gas, at)
      if (t > 1) {
        w.signs.syncStrokes(c); w.sketch = null; w.look.hide = -1; c.signs[this.hook].lit = 1; w.kick[this.hook] = 9; w.burst(this.hook, this.gas)
        this.state = 'lit'; this.t = 0; this.tell('lit', { stroke: this.to, name: this.name, shape: this.shapeOf, clean: this.clean, gas: this.gas, n: this.at })
      }
    }
    for (let left = dt; left > 1e-6; left -= 1 / 30) c.tick(Math.min(left, 1 / 30))
    if (c.serial - this.serial > 64) this.serial = c.serial - 64
    for (; this.serial < c.serial; this.serial++) {
      const e = c.signals[this.serial % 64], s = e.which < 100 ? w.spot(e.which) : null
      if (e.kind === K.EV_VISIT) { const h = e.which % 100, p = e.which < 200 ? w.spot(h) : null; if (p) w.coin(p.x, 3, p.z + .6, e.which >= 100); this.tell('visit') }
      if (e.kind === K.EV_OPEN && s) { w.glitter(s.x, 2.6, s.z + 1, [1, .75, .4], 40); this.tell('open') }
      if (e.kind === K.EV_NIGHT) this.tell('night')
    }
    w.view.near = 0; w.update(c, dt)
  }
  static colour(gas) { return gasColor(gas) }
}
