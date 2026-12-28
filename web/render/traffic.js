// Things that move through a district without being people: trams on the overhead line, the
// ferry and the bridges that let it by, the night bus, and the sign that covers the city.
import * as THREE from 'three'
import * as G from './glsl.js'
import { Batch } from './batch.js'
import { TILE as T } from './engine.js'
import { solid, tubeLook } from './materials.js'
import { layer as L } from './textures.js'
import { IRON, gasColor } from './street.js'
import { constants as K } from '../layout.js'

const RAIL = 6.7, W = K.W
const cream = { layer: L.plaster, tint: [1.15, .95, .70], scale: .4, glow: .34 }, green = { layer: L.tin, tint: [.16, .62, .50], metal: .2, rough: .6, scale: .25, glow: .30 }, plank = { layer: L.wood, tint: [.62, .52, .46], scale: .5 }
const glass = (glow, tint = [1, .68, .32]) => ({ layer: L.plaster, tint, glow, scale: .3 })
const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t) }

export class Traffic {
  constructor(shared) {
    this.shared = shared
    this.group = new THREE.Group()
    this.solid = solid(shared)
    this.boatParts = this.boat(); this.tramParts = this.tram(); this.busParts = this.bus()
    this.cars = [0, 1].map(() => this.part(this.tramParts)); this.ferry = this.part(this.boatParts); this.coach = this.part(this.busParts)
    this.lift = 0; this.busAt = -1
    this.sign = null
  }
  part(geometry) { const m = new THREE.Mesh(geometry, this.solid); m.visible = false; m.userData.caster = false; return m }
  build(city, street) {
    this.street = street
    for (const o of this.group.children) if (o.userData.built) o.geometry.dispose()
    this.group.clear()
    this.group.add(...this.cars, this.ferry, this.coach)
    for (const m of [...this.cars, this.ferry, this.coach]) m.visible = false
    this.leaves = []; this.busAt = -1; this.sign = null; this.rowers = null
    this.stops = Array.from({ length: city.stop_count }, (_, i) => this.spot(Number(city.stops[i])))
    if (this.stops.length > 1) this.line()
    const water = []
    for (let i = 0; i < W * K.H; i++) { if (city.tiles[i] === K.BRIDGE) this.bridge(i % W, Math.floor(i / W)); if (city.tiles[i] === K.WATER) water.push(Math.floor(i / W)) }
    this.canal = water.length ? street.at(water[0] + .5) : null
    street.ferryAt = this.canal === null ? null : [1, 3.5, this.canal]
    if (city.pylon_count) this.skyline(city)
  }
  fixed(batch, caster = true) { const m = new THREE.Mesh(batch.geometry(), this.solid); m.userData.built = true; m.userData.caster = caster; this.group.add(m); return m }
  spot(tile) { return [(tile % W + .5) * T, this.street.at(Math.floor(tile / W) + .5), tile] }

  // ---- the overhead line
  line() {
    const b = new Batch(), n = this.stops.length, steel = { ...IRON, tint: [.50, .62, .62], glow: .10 }
    this.bulbs = []
    this.stops.forEach(([x0, z0], i) => {
      const [x1, z1] = this.stops[(i + 1) % n], len = Math.hypot(x1 - x0, z1 - z0)
      if (n === 2 && i === 1) return
      b.frame(x0, 0, z0, Math.atan2(-(z1 - z0), x1 - x0))
      for (const d of [-.95, .95]) { b.box(-.5, RAIL - .62, d - .09, len + .5, RAIL - .12, d + .09, steel, 'fblrtd'); b.box(-.5, RAIL - .12, d * .72 - .05, len + .5, RAIL, d * .72 + .05, { ...IRON, tint: [.8, .8, .85], rough: .4 }, 'fbt') }
      for (let u = 0; u < len; u += .95) b.box(u, RAIL - .2, -1.15, u + .3, RAIL - .1, 1.15, { ...plank, tint: [.34, .3, .32] }, 'fblrtd')
      for (let u = 3.2, k = 0; u < len - 2; u += 7.2, k++) {
        for (const s of [-1, 1]) { b.tube([u, 0, s * 1.5], [u, RAIL - .6, s * .95], .15, .12, steel, 7); b.tube([u, .0, s * 1.5], [u, .5, s * 1.5], .3, .22, steel, 7) }
        b.tube([u, 2.4, -1.3], [u, RAIL - 1.1, 1.05], .05, .05, steel, 4); b.tube([u, 2.4, 1.3], [u, RAIL - 1.1, -1.05], .05, .05, steel, 4)
        b.box(u - .12, RAIL - .9, -1.2, u + .12, RAIL - .62, 1.2, steel, 'fblrtd')
        // A bulb each side of every trestle, and a pool of light under every other one.
        for (const s of [-1, 1]) { b.tube([u, RAIL - .15, s * 1.12], [u, RAIL + .5, s * 1.12], .03, .03, steel, 4); b.box(u - .09, RAIL + .42, s * 1.12 - .09, u + .09, RAIL + .62, s * 1.12 + .09, glass(3.2, [1, .62, .26]), 'fblrt') }
        if (k % 2 === 0) { const f = u / len; this.bulbs.push([x0 + (x1 - x0) * f, RAIL + .2, z0 + (z1 - z0) * f]) }
      }
    })
    // A platform beside the track at each stop, with a roof, a lamp and a stair down.
    for (const [x, z] of this.stops) {
      b.frame()
      const y = RAIL - .15
      b.box(x - 2.9, y - .2, z - 3.3, x + 2.9, y, z - 1.25, plank, 'fblrtd')
      for (const u of [-2.6, 2.6]) { b.tube([x + u, 0, z - 3], [x + u, y, z - 3], .12, .12, steel, 7); b.tube([x + u, y, z - 3], [x + u, y + 2.7, z - 3], .07, .06, steel, 6) }
      b.quad([x - 3.1, y + 2.5, z - 1.1], [x + 3.1, y + 2.5, z - 1.1], [x + 3.1, y + 2.95, z - 3.5], [x - 3.1, y + 2.95, z - 3.5], [0, .98, .18], green); b.quad([x + 3.1, y + 2.46, z - 1.1], [x - 3.1, y + 2.46, z - 1.1], [x - 3.1, y + 2.9, z - 3.5], [x + 3.1, y + 2.9, z - 3.5], [0, -.98, -.18], cream)
      b.box(x - 3.1, y + 2.3, z - 1.16, x + 3.1, y + 2.55, z - 1.04, cream)
      for (const u of [-1.8, 0, 1.8]) b.box(x + u - .3, y + 2.2, z - 2.2, x + u + .3, y + 2.3, z - 2, glass(2.4), 'fblrd')
      for (let k = 0; k < 11; k++) b.box(x + 2.9 + k * .34, y - .2 - (k + 1) * (y / 11.6), z - 3.2, x + 3.3 + k * .34, y - (k + 1) * (y / 11.6), z - 2.1, { ...IRON, tint: [.36, .4, .42] }, 'fblrt')
    }
    this.fixed(b)
  }
  tram() {
    const b = new Batch(), L2 = 3.3, w = 1.0
    b.box(-L2, .25, -w, L2, 1.05, w, green, 'fblr'); b.box(-L2 - .02, 1.0, -w - .03, L2 + .02, 1.1, w + .03, cream); b.box(-L2, .62, -w - .02, L2, .68, w + .02, { ...cream, tint: [1.1, .7, .3] })
    b.box(-L2, 1.1, -w + .04, L2, 1.92, w - .04, glass(1.5), 'fblr')
    for (let k = 0; k <= 8; k++) for (const s of [-1, 1]) b.box(-L2 + k * L2 / 4 - .06, 1.1, s > 0 ? w - .06 : -w, -L2 + k * L2 / 4 + .06, 1.94, s > 0 ? w : -w + .06, green)
    b.box(-L2 - .08, 1.92, -w - .06, L2 + .08, 2.08, w + .06, cream, 'fblrtd'); b.box(-L2 + .5, 2.08, -w * .62, L2 - .5, 2.34, w * .62, { ...green, tint: [.24, .5, .44] })
    for (const s of [-1, 1]) { b.box(s * L2 - (s < 0 ? .3 : 0), .3, -w * .7, s * L2 + (s > 0 ? .3 : 0), 1.0, w * .7, green, 'fblrt'); b.box(s * (L2 + .3) - .03, .6, -.16, s * (L2 + .3) + .03, .86, .16, glass(5, [1, .86, .56]), 'lr'); b.tube([s * 2.1, .2, -w * .8], [s * 2.1, .2, w * .8], .22, .22, IRON, 9) }
    b.tube([0, 2.3, 0], [-.9, 3.0, 0], .03, .03, IRON, 4); b.tube([-.9, 3.0, 0], [0, 3.6, 0], .03, .03, IRON, 4)
    return b.geometry()
  }
  bus() {
    const b = new Batch(), L2 = 3.2, w = 1.05, red = { layer: L.tin, tint: [1.0, .20, .16], metal: .2, rough: .55, scale: .25, glow: .3 }
    b.box(-L2, .4, -w, L2, 1.3, w, red, 'fblrt'); b.box(-L2, 1.3, -w + .03, L2 - .1, 2.15, w - .03, glass(1.3), 'fblr'); b.box(-L2 - .03, 1.22, -w - .03, L2 + .03, 1.33, w + .03, cream)
    for (let k = 0; k <= 6; k++) for (const s of [-1, 1]) b.box(-L2 + k * L2 / 3 - .07, 1.3, s > 0 ? w - .05 : -w, -L2 + k * L2 / 3 + .07, 2.18, s > 0 ? w : -w + .05, red)
    b.box(-L2 - .04, 2.15, -w - .04, L2 + .04, 2.5, w + .04, red, 'fblrtd')
    for (const [u, d] of [[-2, -w], [-2, w], [2, -w], [2, w]]) b.tube([u, .42, d - .12], [u, .42, d + .12], .42, .42, { layer: L.tar, tint: [.3, .3, .34] }, 14, true)
    for (const d of [-.7, .7]) { b.box(L2 - .01, .62, d - .15, L2 + .05, .86, d + .15, glass(6, [1, .86, .6]), 'r'); b.box(-L2 - .05, .62, d - .12, -L2 + .01, .8, d + .12, glass(3, [1, .08, .04]), 'l') }
    return b.geometry()
  }

  // ---- the canal
  boat() {
    const b = new Batch(), hull = { layer: L.tin, tint: [.14, .34, .62], metal: .1, rough: .6, scale: .3, glow: .3 }, S = 10, top = [], low = []
    for (let i = 0; i <= S; i++) { const t = i / S, x = -3.8 + t * 8, w = 1.45 * Math.pow(Math.sin(Math.min(1, .28 + t * .72) * Math.PI / 1.02 * (t > .5 ? 1 : 1)), .55) * (t > .86 ? (1 - t) / .14 * .86 + .06 : 1); top.push([x, .75 + t * t * .5, w]); low.push([x * .92, -.3, w * .7]) }
    for (let i = 0; i < S; i++) for (const s of [1, -1]) {
      const a = [low[i][0], low[i][1], low[i][2] * s], c = [low[i + 1][0], low[i + 1][1], low[i + 1][2] * s], e = [top[i + 1][0], top[i + 1][1], top[i + 1][2] * s], g = [top[i][0], top[i][1], top[i][2] * s]
      s > 0 ? b.quad(a, c, e, g, [0, .3, .95], hull) : b.quad(c, a, g, e, [0, .3, -.95], hull)
      const lift = v => [v[0], v[1] + .16, v[2]]
      s > 0 ? b.quad(g, e, lift(e), lift(g), [0, 0, 1], cream) : b.quad(e, g, lift(g), lift(e), [0, 0, -1], cream)
    }
    for (let i = 0; i < S; i++) b.quad([top[i][0], top[i][1], top[i][2]], [top[i + 1][0], top[i + 1][1], top[i + 1][2]], [top[i + 1][0], top[i + 1][1], -top[i + 1][2]], [top[i][0], top[i][1], -top[i][2]], [0, 1, 0], plank)
    b.quad([top[0][0], top[0][1], -top[0][2]], [low[0][0], low[0][1], -low[0][2]], [low[0][0], low[0][1], low[0][2]], [top[0][0], top[0][1], top[0][2]], [-1, 0, 0], hull)
    b.box(-2.6, .8, -.95, 1.2, 1.2, .95, cream); b.box(-2.55, 1.2, -.9, 1.15, 1.9, .9, glass(1.7), 'fblr'); for (let k = 0; k <= 6; k++) for (const s of [-1, 1]) b.box(-2.6 + k * .63 - .05, 1.2, s * .92 - .05, -2.6 + k * .63 + .05, 1.92, s * .92 + .05, cream)
    b.box(-2.75, 1.9, -1.08, 1.35, 2.02, 1.08, { ...hull, tint: [.5, .16, .14] }, 'fblrtd'); b.box(-.2, 2.02, -.6, 1.0, 2.75, .6, cream); b.box(.98, 2.3, -.5, 1.02, 2.66, .5, glass(1.5), 'lr'); b.box(-.3, 2.75, -.7, 1.1, 2.85, .7, { ...hull, tint: [.5, .16, .14] }, 'fblrtd')
    b.tube([-1.3, 2.02, 0], [-1.4, 3.2, 0], .27, .24, { ...hull, tint: [.7, .3, .14] }, 10); b.tube([-1.4, 3.2, 0], [-1.42, 3.4, 0], .25, .25, IRON, 10, true)
    b.tube([2.4, 1.2, 0], [2.4, 3.6, 0], .04, .03, IRON, 5); for (let k = 1; k < 9; k++) { const t = k / 9; b.box(2.4 - t * 5.6 - .05, 3.5 - Math.sin(t * 3.14) * .5 - .05, -.05, 2.4 - t * 5.6 + .05, 3.5 - Math.sin(t * 3.14) * .5 + .05, .05, glass(3.5), 'fblrtd') }
    b.box(3.7, 1.45, -.1, 3.9, 1.65, .1, glass(6, [1, .9, .7]), 'fblrt')
    return b.geometry()
  }
  bridge(x, z) {
    const X = (x + .5) * T, Z = this.street.at(z), D = this.street.deep(z), half = D / 2 + .06, b = new Batch(), iron = { ...IRON, tint: [.42, .50, .52] }
    // One leaf, hinged at the origin and reaching along +z.
    for (let k = 0; k < 9; k++) b.box(-2.2, -.08, k * half / 9, 2.2, .06, (k + .92) * half / 9, { ...plank, tint: [.6 + k % 3 * .06, .5, .44] }, 'fblrtd')
    for (const u of [-2.25, 2.25]) { b.box(u - .1, -.5, 0, u + .1, .12, half, iron, 'fblrtd'); for (const y of [.62, 1.1]) b.tube([u, y, .1], [u, y, half], .05, .05, iron, 5); for (let k = 0; k < 4; k++) b.tube([u, .1, .2 + k * (half - .3) / 3], [u, 1.12, .2 + k * (half - .3) / 3], .05, .05, iron, 5) }
    const geometry = b.geometry()
    for (const s of [0, 1]) {
      const m = new THREE.Mesh(geometry, this.solid); m.userData.built = true; m.userData.caster = false
      m.position.set(X, .0, s ? Z + D + .03 : Z - .03); m.rotation.order = 'YXZ'; m.rotation.y = s ? Math.PI : 0
      this.group.add(m); this.leaves.push(m)
    }
    const p = new Batch()
    for (const u of [-2.75, 2.75]) for (const v of [Z - .35, Z + D + .35]) { p.box(X + u - .28, 0, v - .28, X + u + .28, 2.0, v + .28, { layer: L.brick, tint: [.7, .6, .66], scale: .4 }); p.box(X + u - .36, 2.0, v - .36, X + u + .36, 2.16, v + .36, { layer: L.sidewalk, tint: [.6, .56, .6], scale: .4 }, 'fblrtd'); p.box(X + u - .13, 2.16, v - .13, X + u + .13, 2.5, v + .13, glass(3, [1, .3, .12]), 'fblrt') }
    this.fixed(p)
  }

  // ---- the great sign: the first shape ever bent, over every roof
  plane(z) { return 15 + (1 - z / this.street.length) * 46 }
  skyline(city) {
    const s = this.street, form = city.stroke(K.HOOKS + K.RACK), at = i => { const x = (form[i * 2] * Math.min(city.wide - 3, 18) + city.wide / 2) * T, z = s.at((.5 - form[i * 2 + 1]) * (city.tall - 3) + 1.5); return new THREE.Vector3(x, this.plane(z), z) }
    const curve = new THREE.CatmullRomCurve3(Array.from({ length: 64 }, (_, i) => at(i))), g = new THREE.TubeGeometry(curve, 420, .62, 10), n = g.attributes.position.count, along = new Float32Array(n)
    for (let i = 0; i < n; i++) along[i] = g.attributes.uv.getX(i)
    g.setAttribute('aAlong', new THREE.BufferAttribute(along, 1))
    this.sign = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...this.shared, uGas: { value: new THREE.Vector3(...gasColor(city.stamps[0].gas)) }, uCharge: { value: new Float32Array(12) }, uAll: { value: 0 }, uReach: { value: 0 }, uMorning: { value: 0 } },
      vertexShader: G.sure + 'in float aAlong; out vec3 vP, vN; out float vA; void main() { vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normal; vA = aAlong; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }',
      fragmentShader: G.sure + 'precision highp float;' + G.noise + G.field + G.sky + tubeLook + 'in vec3 vP, vN; in float vA; out vec4 o; uniform vec3 uGas; uniform float uCharge[12], uAll, uReach, uClip, uMorning; void main() { if (uClip > .5 && vP.y < .02) discard; vec3 n = unit(vN), v = unit(cameraPosition - vP), rgb = vec3(.02); float k = clamp(vA, 0., 1.) * 11., f = ramp(.96, 1., uCharge[int(k + .5)]); float on = uAll * ramp(uReach, uReach - .012, vA) * step(.0001, uReach), tip = on * ramp(uReach - .05, uReach, vA) * step(uReach, .999); vec3 c = tube(n, v, uGas, max(f * .16 * step(uReach, .0), on), rgb); c *= 1. + on * .8 + tip * 1.6; c += (1. - on) * uMorning * (vec3(.42, .36, .36) + uGas * .10) * (.35 + .65 * raise(1. - max(dot(n, v), 0.), 1.5) + .25 * max(n.y, 0.)); o = vec4(c, 1.); }' }))
    this.sign.userData.built = true; this.sign.userData.caster = false
    this.group.add(this.sign)
    // Twelve lattice towers carry it. Each takes its current down a cable to a box in the street,
    // and that is where the crowd has to stand.
    const b = new Batch(), steel = { ...IRON, tint: [.46, .48, .56] }, red = { layer: L.plaster, tint: [1, .22, .12], glow: 3 }
    this.supports = Array.from({ length: city.pylon_count }, (_, k) => {
      const [x, z] = this.spot(Number(city.pylons[k])), p = at(Math.round(k * 63 / 11)), top = p.y + 2.2, n = Math.round(top / 3.2), r = v => 1.7 - .9 * v / top
      b.frame()
      for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.tube([p.x + u * r(0), 0, p.z - 1.6 + v * r(0)], [p.x + u * r(top), top, p.z - 1.6 + v * r(top)], .12, .08, steel, 5)
      for (let i = 0; i < n; i++) { const y0 = i * top / n, y1 = (i + 1) * top / n, a = r(y0), c = r(y1), Z = p.z - 1.6; for (const s of [-1, 1]) { b.tube([p.x - a, y0, Z + s * a], [p.x + c, y1, Z + s * c], .045, .045, steel, 3); b.tube([p.x + a, y0, Z + s * a], [p.x - c, y1, Z + s * c], .045, .045, steel, 3); b.tube([p.x - c, y1, Z + s * c], [p.x + c, y1, Z + s * c], .05, .05, steel, 3); b.tube([p.x + s * a, y0, Z - a], [p.x + s * c, y1, Z + c], .045, .045, steel, 3) } }
      b.box(p.x - .16, top, p.z - 1.76, p.x + .16, top + .34, p.z - 1.44, red, 'fblrt')
      for (const s of [-1, 1]) b.tube([p.x + s * .5, p.y, p.z - 1.0], [p.x + s * .5, p.y, p.z - .3], .08, .08, steel, 4)
      // The box, its lamp, and the cable up.
      b.box(x - .55, 0, z - .4, x + .55, 1.5, z + .4, { ...green, glow: .12 }, 'fblrt'); b.box(x - .14, 1.5, z - .14, x + .14, 1.95, z + .14, red, 'fblrt')
      let last = null; for (let i = 0; i <= 8; i++) { const t = i / 8, q = [x + (p.x - x) * t, 1.5 + (p.y * .45 - 1.5) * t - Math.sin(t * Math.PI) * 2.2, z + (p.z - 1.6 - z) * t]; if (last) b.tube(last, q, .05, .05, steel, 3); last = q }
      return { x: p.x, y: p.y, z: p.z }
    })
    this.towers = this.fixed(b, false)
  }

  update(city, dt, lights, time) {
    const s = this.street, end = city.wide * T
    // Trams.
    const running = this.stops.length > 1 ? (city.has(K.TRAM_TWO) ? 2 : 1) : 0, n = this.stops.length
    this.cars.forEach((m, i) => {
      m.visible = i < running
      if (!m.visible) return
      const at = city.tram[i], a = Math.min(n - 1, Math.floor(at)), p = this.stops[a], q = this.stops[(a + 1) % n], t = smooth(at - a), x = p[0] + (q[0] - p[0]) * t, z = p[1] + (q[1] - p[1]) * t
      let want = Math.atan2(-(q[1] - p[1]), q[0] - p[0]), d = want - m.rotation.y
      d -= Math.round(d / Math.PI) * Math.PI            // either end can lead
      m.rotation.y += d * (1 - Math.exp(-dt * 3.5))
      m.position.set(x, RAIL - .02 + Math.sin(time * 9 + i) * .008, z)
      lights.add(x, RAIL + 1.2, z, 13, 5, 3.1, 1.3, 2)
    })
    for (const [x, z] of this.stops) lights.add(x, RAIL + 1.6, z - 1.5, 8, 3.4, 2, .8, 1.5)
    if (this.stops.length > 1) for (const [x, y, z] of this.bulbs) lights.add(x, y, z, 9, 1.5, .85, .34, 2)
    // Bridges.
    if (this.leaves.length) {
      const up = city.bridge_lift
      this.lift += (up - this.lift) * Math.min(1, dt * 6)
      for (const m of this.leaves) m.rotation.x = -this.lift * this.lift * (3 - 2 * this.lift) * 1.12
    }
    // The ferry noses up, waits, and goes through.
    if (this.canal !== null && city.mode !== 1) {
      const gone = (city.has(K.FAR_SHORE) ? 20 : 40) - city.ferry, m = this.ferry
      let x = null
      if (city.ferry_load && gone < K.FERRY_PASS + 1.5) x = -5 + smooth(gone / (K.FERRY_PASS + 1.5)) * (end + 40); else if (city.ferry < 9) x = -40 + smooth(1 - city.ferry / 9) * 35
      m.visible = x !== null
      if (x !== null) { m.position.set(x, -.85 + Math.sin(time * 1.4) * .06, this.canal); m.rotation.set(Math.sin(time * 1.1) * .03, 0, Math.sin(time * .9) * .012); lights.add(x - .5, 1.6, this.canal, 10, 3.2, 1.9, .8, 1.5); lights.add(x + 4, 1, this.canal, 9, 2, 1.7, 1.2, 1) }
    } else if (city.mode === 1) this.ferry.visible = false
    // The bus: in at a gate, round, and out.
    if (this.busAt >= 0) {
      this.busAt += dt
      const t = this.busAt, [gx, gz, side] = this.busGate, m = this.coach, R = 1.9
      m.visible = t < 11
      let x, z, a
      if (t < 3) { const k = 1 - Math.pow(1 - t / 3, 2); x = -26 + k * 23; z = R; a = 0 } else if (t < 5.4) { x = -3; z = R; a = 0 } else if (t < 7.6) { const k = smooth((t - 5.4) / 2.2) * Math.PI; x = -3 + Math.sin(k) * R * 1.4; z = Math.cos(k) * R; a = k } else { const k = (t - 7.6) / 3.4; x = -3 - k * k * 26; z = -R; a = Math.PI }
      m.position.set(gx + x * side, 0, gz + z); m.rotation.y = side > 0 ? a : Math.PI - a
      if (m.visible) lights.add(m.position.x + Math.cos(m.rotation.y) * 4.5, 1, m.position.z - Math.sin(m.rotation.y) * 4.5, 8, 4, 3.2, 2, 1); else this.busAt = -1
    }
    if (this.sign) {
      const u = this.sign.material.uniforms, c = u.uGas.value
      for (let k = 0; k < city.pylon_count; k++) {
        const q = u.uCharge.value[k] = city.pylon_charge[k] / K.PYLON_FILL, p = this.supports[k], on = Math.max(q >= 1 && !this.glow ? .10 : 0, (this.glow ?? 0) > k / 11 ? this.glow * 1.5 : 0)
        if (on) lights.add(p.x, Math.min(16, p.y * .5), p.z, 26, c.x * 6 * on, c.y * 6 * on, c.z * 6 * on, 6)
      }
    }
  }
  callBus(gate, city) { const t = Number(city.gates[gate]), x = t % W, side = x < city.wide / 2 ? 1 : -1; if (x !== 0 && x !== city.wide - 1) return; this.busGate = [side > 0 ? 0 : city.wide * T, this.street.at(Math.floor(t / W) + .5), side]; this.busAt = 0 }
}
