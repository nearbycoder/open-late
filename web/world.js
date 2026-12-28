// Everything that is drawn, and nothing that decides. World reads the city record once a
// frame and turns it into light.
import * as THREE from 'three'
import { constants as K } from './layout.js'
import { Engine, TILE, TIERS } from './render/engine.js'
import { loadTextures } from './render/textures.js'
import { Street, gasColor } from './render/street.js'
import { Signs } from './render/signs.js'
import { Folk } from './render/folk.js'
import { Bench } from './render/bench.js'
import { Camera } from './render/camera.js'
import { Traffic } from './render/traffic.js'
import { air } from './render/districts.js'
import { Busker } from './render/busker.js'
import { Finale } from './render/finale.js'
import { Rain, Sparks, Markers, Wires, Reach, Wishes } from './render/fx.js'

export class World {
  static async load(canvas, base, tier, progress = () => {}) {
    const engine = new Engine(canvas, TIERS[tier])
    const textures = await loadTextures(base + 'tex/', tier === 'low' ? 512 : 1024, tier === 'high' ? 8 : 4)
    progress(.6)
    engine.shared.uAlbedo.value = textures.albedo; engine.shared.uNormal.value = textures.normal
    const bench = await Bench.load(engine.shared, base + 'dot.bin')
    progress(.9)
    return new World(engine, bench)
  }
  constructor(engine, bench) {
    const s = engine.shared
    this.engine = engine; this.bench = bench
    this.street = new Street(s); this.signs = new Signs(s); this.folk = new Folk(s, engine.tier.folkDetail)
    this.rain = new Rain(s, engine.tier.rain); this.sparks = new Sparks(s); this.markers = new Markers(s); this.wires = new Wires(s); this.reach = new Reach(this.street.ground); this.wishes = new Wishes(s, this.folk)
    this.camera = new Camera(engine.camera); this.traffic = new Traffic(s); this.busker = new Busker(s); this.finale = new Finale(s)
    this.time = 0
    this.kick = new Float32Array(K.HOOKS)      // seconds since each sign was switched on
    this.look = { layers: 1, big: 1, hide: -1, wake: (h, sign) => this.wake(h, sign), chase: null }
    this.steady = false
    engine.scene.add(this.traffic.group, this.street.group, this.signs.group, this.folk.group, this.busker.group, bench.group, this.finale.group, this.rain.mesh, this.sparks.mesh, this.wires.mesh, this.markers.mesh, this.wishes.mesh)
    engine.mirrorHidden.push(this.folk.shade, this.rain.mesh, this.markers.mesh, this.wires.mesh, this.sparks.mesh, this.wishes.mesh, bench.group)
    this.view = { near: 1, ghost: true, done: 0, aim: null, look: null, pose: '' }
    this.fly = null
  }
  // Lays out a new district.
  build(city) {
    this.engine.field.fit(this.street.build(city))
    this.traffic.build(city, this.street)
    this.engine.mirrorHidden = this.engine.mirrorHidden.filter(o => o !== this.floor); this.floor = this.street.floorMesh; this.engine.mirrorHidden.push(this.floor)
    this.bench.place(this.street.shopX, this.street.roofY, this.street.shopZ)
    this.finale.end(); this.camera.fit(this.street, this.bench); this.engine.exposure = 1.5; this.engine.field.dim = 1; this.engine.final.uniforms.uFade.value = 0; this.folk.extras = null; this.folk.dry = false; this.folk.morning = 0
    this.engine.shared.uSunDir.value.set(-.4, .8, .3).normalize(); this.engine.shared.uSunColor.value.setRGB(.20, .19, .36); this.traffic.glow = 0
    this.engine.final.uniforms.uLean.value.set(...air(this.engine.shared, city))
    this.engine.castShadow(new THREE.Vector3(city.wide * TILE / 2, 0, this.street.length / 2), Math.hypot(city.wide * TILE, this.street.length) * .55)
    this.finale.build(city, this)
    this.signs.syncStrokes(city)
    this.kick.fill(9)
    this.reach.key = ''
    this.plan = `${city.district} ${city.mode} ${city.plan_number}`
  }
  // A tube catching: two soft swells, then on. Slower than three a second, always.
  wake(h) {
    const t = this.kick[h]
    if (t > 1.5 || this.steady) return Math.min(1, t * 2)
    return t < .28 ? Math.sin(t / .28 * Math.PI) * .55 : t < .5 ? .06 : t < .85 ? .06 + Math.sin((t - .5) / .35 * Math.PI) * .75 : Math.min(1, .15 + (t - .85) * 1.6)
  }
  strike(h) { this.kick[h] = 0 }
  // Small celebrations. Each is a handful of sparks in the colour of whatever caused it.
  coin(x, y, z, tuned) { for (let i = 0; i < (tuned ? 3 : 1); i++) this.sparks.add({ x: x + (Math.random() - .5) * .8, y, z, vx: (Math.random() - .5) * 1.6, vy: 3.4 + Math.random(), vz: .8, rgb: tuned ? [2.2, 1.7, .6] : [1.9, 1.1, .4], size: .13, coin: 1, life: .85, g: -9 }) }
  glitter(x, y, z, rgb, n) { this.sparks.burst(x, y, z, n, rgb.map(v => .3 + v * 2), 5, { size: .05, streak: .035, life: .5 + Math.random() * .5, g: -7 }) }
  star(x, y, z) { this.sparks.burst(x, y, z, 9, [2, 1.6, .7], 2.6, { size: .05, streak: .02, g: -2, life: .7 }) }
  burst(h, gas) { const s = this.spot(h); if (s) this.glitter(...s.sign, gasColor(gas), 40) }
  puff(h, rgb) { const s = this.spot(h); if (s) this.sparks.burst(...s.sign, 24, rgb, 2.6, { size: .04, streak: .03 }) }
  lease(city, h) { this.street.lease(h, city.hooks[h].kind === K.BOARD) }
  spot(h) { return this.street.shops.find(s => s.h === h) }
  // Sends the finished tube from the slate to its hook, round whichever side of Dot is nearer.
  carry(slot, hook, gas, done) { const s = this.spot(hook), a = this.bench.world(0, 0), b = new THREE.Vector3(...s.sign); this.fly = { slot, hook, gas, t: 0, a, b, scale: s.size ?? (s.post ? 2.1 : s.theatre ? 3.4 : 2.9), done }; this.look.hide = hook }
  screen(x, y, z) { const v = new THREE.Vector3(x, y, z).project(this.engine.camera); return [(v.x + 1) / 2 * this.width, (1 - v.y) / 2 * this.height, v.z] }
  ray(px, py) { const r = new THREE.Raycaster(); this.engine.camera.updateMatrixWorld(); r.setFromCamera(new THREE.Vector2(px / this.width * 2 - 1, 1 - py / this.height * 2), this.engine.camera); return r.ray }
  // The nearest hook to a point on the screen, within reach of a fingertip.
  hookAt(px, py, city, slack = 34) {
    let best = -1, near = 1e9
    for (const s of this.street.shops) {
      const [x, y, z] = this.screen(...s.sign); if (z > 1) continue
      const [, y2] = this.screen(s.sign[0], s.sign[1] + 1.4, s.sign[2]), [fx, fy] = this.screen(s.x, 1.2, s.z + .4), r = Math.max(slack, Math.abs(y - y2) * 1.05)
      const d = Math.min(Math.hypot(px - x, py - y), s.post ? 1e9 : Math.hypot(px - fx, py - fy) * 1.15)
      if (d < r && d < near) { near = d; best = s.h }
    }
    return best
  }
  resize(w, h, ratio) { this.width = w; this.height = h; this.engine.resize(w, h, ratio) }
  update(city, dt) {
    this.time += dt; this.dt = dt
    const e = this.engine, L = e.field, cam = this.camera, v = this.view
    e.shared.uTime.value = this.time
    if (!this.finale.running) e.shared.uRain.value += (Math.max(.10, city.rain) - e.shared.uRain.value) * Math.min(1, dt)
    for (let h = 0; h < K.HOOKS; h++) this.kick[h] += dt
    // How much of the street has woken. A few windows are always lit; most wait to see.
    const doors = this.street.shops.filter(s => !s.post).length || 1, awake = city.mode === 1 ? 1 : .04 + .9 * Math.min(1, city.opened / doors)
    if (!this.finale.running) e.shared.uAwake.value += (awake - e.shared.uAwake.value) * Math.min(1, dt * .8)
    cam.update(dt, this.width, this.height)
    v.near = cam.mix
    L.begin()
    this.look.layers = city.has(tool.TRIPLE) ? 3 : city.has(tool.DOUBLE) ? 2 : 1
    this.look.big = city.build === 1 && city.charter[0] === 1n ? 1.7 : 1
    this.look.chase = city.has(tool.RELAY) ? (h, c) => { const s = c.signs[h]; if (!s.link && !linked(c, h)) return 1; const order = this.order(c, h); return this.steady ? 1 : .72 + .38 * Math.max(0, Math.cos((c.pulse * .8 - order * .22) * Math.PI * 2)) } : null
    this.signs.begin()
    this.signs.update(city, this.street, L, this.look)
    this.waiting(city, L)
    if (this.extra) L.add(...this.extra)
    this.street.update(city, dt, L, city.has(tool.TABLES))
    this.traffic.update(city, dt, L, this.time)
    this.street.beams.update(this.time)
    this.folk.update(city, this.street, dt, L)
    this.busker.update(city, this, dt)
    // Fog comes in off the water.
    e.haze(city.mode === 1 ? 0 : city.fog)
    this.finale.update(city, dt, L); this.wires.mesh.visible = this.markers.mesh.visible = !this.finale.holding
    this.wishes.update()
    if (city.bending || city.dots !== this.dots || v.tube) this.bench.readTube(city)
    this.dots = city.dots
    this.bench.update(city, dt, v, L)
    this.sparks.update(dt)
    this.reach.update(dt)
    const target = cam.at, dist = cam.eye.distanceTo(cam.at)
    this.rain.update(target, dist)
    e.render()
  }
  // Tubes on the rack, and one in flight.
  waiting(city, L) {
    const g = this.bench.group.position
    for (let i = 0; i < K.RACK; i++) {
      const s = city.rack[i]
      if (!s.on || (this.fly && this.fly.slot === i) || this.view.slot === i) continue
      this.signs.put(K.HOOKS + i, g.x - 3.55 + i % 4 * .68, g.y + 1.72 - Math.floor(i / 4) * .72, g.z - 1.33, .55, s.gas, 0, 1, 0, .28)
    }
    const f = this.fly
    if (f) {
      // It travels with the camera, so it is always in the picture. Dot stands a little left of
      // the slate, so it leaves by the gap on her right.
      f.t += this.dt / 1.75
      const t = Math.min(1, f.t), k = t * t * t * (t * (t * 6 - 15) + 10), tall = this.width < this.height, early = Math.sin(Math.min(1, t * 1.25) ** .6 * Math.PI), late = Math.sin(t * Math.PI), c = gasColor(f.gas), side = early * (tall ? .72 : 1.25), x = f.a.x + (f.b.x - f.a.x) * k + side, wy = f.a.y + (f.b.y - f.a.y) * k + early * (tall ? 1.35 : 1.0) + late * k * 2, z = f.a.z + (f.b.z - f.a.z) * k + late * .5
      this.signs.put(f.row ?? K.HOOKS + f.slot, x, wy, z, .85 + (f.scale * this.look.big - .85) * k, f.gas, .35 * (1 - k), 1, Math.sin(t * Math.PI) * -.5, .3 + .7 * k)
      L.add(x, wy, z, 10, c[0] * 5, c[1] * 5, c[2] * 5, 2)
      if (t >= 1) { this.fly = null; this.look.hide = -1; f.done?.() }
    }
    // A tube being drawn straight on to a wall, on the landing page.
    if (this.sketch) { const q = this.sketch, c = gasColor(q.gas), k = q.lit * 14; this.signs.put(q.row, q.x, q.y, q.z, q.scale, q.gas, q.lit, 1); L.add(q.x, q.y, q.z + .9, 14, c[0] * k, c[1] * k, c[2] * k, 3) }
    this.signs.finish()
  }
  // Position of a sign along its chase, for the timing of the swell.
  order(city, h) { return this.chain(city, h).indexOf(h) }
  // Every sign in the same chase, first to last. One that runs in a ring starts where you ask.
  chain(city, h) {
    const before = at => { for (let k = 0; k < city.hook_count; k++) if (city.signs[k].on && city.signs[k].link === at + 1) return k; return -1 }
    let head = h
    for (let i = 0; i < K.HOOKS; i++) { const k = before(head); if (k < 0 || k === h) break; head = k }
    const out = [head]
    for (let at = city.signs[head].link - 1; at >= 0 && !out.includes(at) && city.signs[at].on; at = city.signs[at].link - 1) out.push(at)
    return out
  }
  heads(city) {
    const out = [], seen = new Set()
    for (let h = 0; h < city.hook_count; h++) if (city.signs[h].on && city.signs[h].link && !seen.has(h)) { const all = this.chain(city, h); all.forEach(k => seen.add(k)); if (!out.some(o => o.h === all[0])) out.push({ h: all[0], n: all.length }) }
    return out
  }
  glitterAt(h) { const s = this.spot(h); if (s) this.glitter(s.x, 2.6, s.z + 1, [1, .75, .4], 40) }
}
const linked = (c, h) => { for (let k = 0; k < c.hook_count; k++) if (c.signs[k].on && c.signs[k].link === h + 1) return true; return false }
import { tools } from './layout.js'
export const tool = Object.fromEntries(tools.map((t, i) => [t.key, i]))
