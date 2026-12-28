// The last night. The great sign draws itself along the player's first stroke while the camera
// backs away across the water; boats come over; the sun comes up; and we end down in the street.
import * as THREE from 'three'
import * as G from './glsl.js'
import { Batch } from './batch.js'
import { layer as L } from './textures.js'
import { TILE as T } from './engine.js'
import { constants as K } from '../layout.js'

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (a, b, t) => { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t) }
const LONG = K.DAWN_LENGTH
export const DRAWN = [1.6, 10.5], SUNRISE = [36, 62]     // when the light runs along the tube, and when the sky turns
const NIGHT_KEYS = ['uSunColor', 'uSkyUp', 'uSkyDown', 'uFogColor']
const DAY = { uSunColor: [3.3, 1.95, 1.08], uSkyUp: [.60, .64, .86], uSkyDown: [.40, .30, .29], uFogColor: [.50, .40, .46] }
const BOATS = 15

const sky = /* glsl */`
in vec3 vP; out vec4 o; uniform float uDay, uSign, uClip; uniform vec3 uGas;
uniform vec3 uEast;
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
float ridge(float az, float k, float seed) { return vnoise(vec2(az * k, seed)) * .6 + vnoise(vec2(az * k * 2.7, seed + 3.)) * .28 + vnoise(vec2(az * k * 9., seed + 5.)) * .09 + vnoise(vec2(az * k * 31., seed + 7.)) * .03; }
void main() {
  vec3 d = unit(vP - cameraPosition); if (uClip > .5) d.y = abs(d.y);
  float az = angle(d.x, -d.z), up = max(d.y, 0.), toSun = max(dot(d, unit(vec3(uEast.x, uEast.y - (1. - uDay) * .22, uEast.z))), 0.), side = max(dot(unit(vec2(d.x, d.z)), unit(uEast.xz)), 0.);
  vec3 night = mix(vec3(.095, .046, .135), vec3(.020, .017, .062), ramp(0., .5, up));
  vec3 low = mix(vec3(.62, .40, .50), vec3(1.65, .80, .34), raise(side, 3.)), mid = mix(vec3(.46, .46, .66), vec3(1.0, .68, .52), raise(side, 4.));
  vec3 day = mix(mix(low, mid, ramp(0., .20, up)), vec3(.17, .27, .52), ramp(.10, .62, up));
  vec3 c = mix(night, day, uDay);
  // Stars, for as long as it is dark.
  vec2 g = vec2(az * 60., up * 90.), i = floor(g); float s = hash21(i + 2.);
  c += vec3(.8, .85, 1.) * step(.972, s) * ramp(.16, .02, length(fract(g) - .5 - (vec2(hash21(i), hash21(i + 9.)) - .5) * .6)) * ramp(.08, .3, up) * (1. - uDay) * (.4 + .6 * hash21(i + 5.));
  // Cloud, lit from beneath: by the sign at night, by the sun in the morning.
  vec2 q = d.xz / (up + .13); float w = uTime * .012, f = fbm(q * vec2(.55, 1.15) + vec2(w, 3.)), f2 = fbm(q * vec2(.55, 1.15) + vec2(w + .10, 3.16));
  float cover = ramp(.44, .74, f) * ramp(.02, .14, up), under = clamp((f - f2) * 5. + .45, 0., 1.);
  float near = exp(-az * az * 2.6) * exp(-up * up * 7.);
  vec3 dark = vec3(.050, .034, .085) + uGas * near * uSign * (.16 + .30 * under), warm = mix(vec3(.50, .40, .50), mix(vec3(1.3, .58, .42), vec3(2.1, 1.05, .42), side), under);
  c = mix(c, mix(dark, warm, uDay), cover * mix(.85, .72, uDay));
  c += uGas * near * uSign * .045;
  // The sun itself, and the air around it.
  c += uDay * (vec3(9., 5.6, 2.6) * ramp(.99972, .99982, toSun) + vec3(1.5, .72, .26) * raise(toSun, 60.) * .8 + vec3(.9, .42, .2) * raise(toSun, 9.) * .35);
  // Hills across the back of the city, one behind another, with somebody still up here and there.
  for (int k = 0; k < 3; k++) {
    float fk = float(k), h = (.150 - fk * .034) * (.45 + ridge(az + fk * 1.7, 2.1 + fk * .8, fk * 9. + 1.)) + .012;
    if (d.y < h) {
      float in_ = clamp((h - d.y) / max(h, 1e-3), 0., 1.);
      vec3 nightHill = mix(vec3(.050, .030, .088), vec3(.030, .017, .052), fk * .5) + uGas * near * uSign * .05 * (1. - in_), dayHill = mix(mix(vec3(.46, .36, .46), vec3(.95, .55, .38), side * .8), mix(vec3(.24, .19, .27), vec3(.46, .28, .24), side * .7), fk * .5);
      c = mix(mix(nightHill, dayHill, uDay), mix(vec3(.085, .040, .115), vec3(.80, .52, .44), uDay), in_ * .55);
      vec2 r = vec2(az * (190. + fk * 40.), d.y * (330. + fk * 60.)), e = floor(r), b = abs(fract(r) - .5); float lit = hash21(e + fk * 31.);
      float busy = ramp(.35, .75, vnoise(e * .11 + fk * 5.));
      c += vec3(1.5, .72, .24) * step(1. - .20 * busy, lit) * step(b.x, .22) * step(b.y, .28) * ramp(.02, .10, in_) * (.35 + lit * lit) * (1. - uDay * .85) * (.55 + fk * .25);
    }
  }
  o = vec4(c, 1.);
}`

export class Finale {
  constructor(shared) {
    this.shared = shared
    this.group = new THREE.Group(); this.group.visible = false
    this.uniforms = { ...shared, uDay: { value: 0 }, uSign: { value: 0 }, uGas: { value: new THREE.Vector3(2, .3, .7) }, uEast: { value: new THREE.Vector3(.46, .19, -.86).normalize() } }
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 24), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.BackSide, depthWrite: false, uniforms: this.uniforms,
      vertexShader: G.sure + 'out vec3 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: G.sure + 'precision highp float;' + G.noise + G.sky + sky }))
    this.dome.frustumCulled = false; this.dome.renderOrder = -5
    this.group.add(this.dome)
    this.day = 0; this.running = false; this.rung = new Float32Array(BOATS)
  }
  // What there is to look at from the other side.
  build(city, world) {
    this.world = world; this.running = false; this.day = 0; this.group.visible = false; this.off = -1; this.moved = false
    for (const o of this.group.children) if (o.userData.built) o.geometry.dispose()
    this.group.clear(); this.group.add(this.dome); this.boats = []; this.crowd = []
    if (!city.pylon_count) return
    this.night = Object.fromEntries(NIGHT_KEYS.map(k => [k, this.shared[k].value.clone()])); this.nightSun = this.shared.uSunDir.value.clone(); this.nightLean = world.engine.final.uniforms.uLean.value.clone()
    this.sunDir = this.uniforms.uEast.value
    const W = city.wide * T, Z = world.street.length
    this.cx = W / 2; this.quay = Z; this.shore = Z + 78
    this.shoreline(); this.fleet()
  }
  // A wall on the far shore with half the town sitting along it.
  shoreline() {
    const b = new Batch(), z = this.shore, cx = this.cx, stone = { layer: L.brick, tint: [.70, .60, .66], scale: .4 }, cap = { layer: L.sidewalk, tint: [.72, .64, .70], scale: .3 }, iron = { layer: L.tar, tint: [.5, .46, .5], metal: .6 }, wood = { layer: L.wood, tint: [.62, .46, .40], scale: .5 }
    b.box(cx - 90, -2, z - .6, cx + 90, 2.0, z + .5, stone, 'fbt'); b.box(cx - 90, 2.0, z - .75, cx + 90, 2.22, z + .65, cap, 'fbt'); b.box(cx - 90, -2, z + .5, cx + 90, 1.3, z + 40, cap, 't')
    // A jetty, and lanterns on poles with a string of bulbs between.
    for (const s of [-1, 1]) { b.box(cx + s * 15 - 1.4, .1, z - 13, cx + s * 15 + 1.4, .3, z - .6, wood, 'fblrt'); for (let k = 0; k < 5; k++) for (const u of [-1.3, 1.3]) b.tube([cx + s * 15 + u, -1.6, z - 1.5 - k * 2.7], [cx + s * 15 + u, .85, z - 1.5 - k * 2.7], .14, .12, wood, 7, true) }
    this.lanterns = []
    const pole = (x, d, h) => { b.tube([x, d < 0 ? .3 : 2.2, z + d], [x, h, z + d], .07, .05, iron, 6); b.box(x - .17, h - .55, z + d - .17, x + .17, h - .05, z + d + .17, { layer: L.plaster, tint: [1, .58, .22], glow: 11 }, 'fblr'); b.box(x - .22, h - .05, z + d - .22, x + .22, h + .06, z + d + .22, iron, 'fblrt'); this.lanterns.push([x, h, z + d]) }
    for (let k = -5; k <= 5; k++) if (k) pole(cx + k * 7.5, .1, 5.2)
    for (const s of [-1, 1]) pole(cx + s * 13.8, -12.6, 3.2)
    for (let k = -5; k < 5; k++) for (let i = 1; i < 9; i++) { const t = i / 9, x = cx + (k + t) * 7.5, y = 5.2 - Math.sin(t * Math.PI) * .8; b.box(x - .06, y - .06, z + .04, x + .06, y + .06, z + .16, { layer: L.plaster, tint: [1, .66, .3], glow: 8 }, 'fblrtd') }
    const m = new THREE.Mesh(b.geometry(), this.world.traffic.solid); m.userData.built = true; this.group.add(m)
    // People, seen from behind: x, z, height of their feet, facing, seed.
    const r = i => Math.abs(Math.sin(i * 91.7) * 4375.5) % 1
    for (let i = 0; i < 62; i++) { const a = r(i), row = i % 3; this.crowd.push([cx + (a - .5) * 74 + (r(i + 50) - .5) * 2, z + (row === 0 ? 1.2 : row === 1 ? 2.2 : 3.4) + r(i + 9) * .5, 1.3, Math.PI + (r(i + 3) - .5) * .7, r(i + 7)]) }
    for (let i = 0; i < 18; i++) this.crowd.push([cx + (i % 2 ? 1 : -1) * (2.2 + r(i + 80) * 15), z + 13 + r(i + 90) * 8, 1.3, Math.PI + (r(i + 95) - .5) * .5, r(i + 99)])
    // And the ones who never went home: knots of three and four along the quay.
    this.morning = []
    for (let i = 0; i < 38; i++) { const x = cx - 38 + (i % 19) * 4.1 + r(i) * 2, zz = this.quay + 1.5 + (i > 18 ? 1.1 : 0) + r(i + 60) * .5, n = 3 + i % 2; for (let k = 0; k < n; k++) { const a = k / n * 6.283 + r(i + 5) * 6; this.morning.push([x + Math.sin(a) * .8, zz + Math.cos(a) * .55, .02, k === 0 ? (r(i) - .5) : a + Math.PI + (r(i * 7 + k) - .5) * .8, r(i * 11 + k)]) } }
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) this.crowd.push([cx + s * 15 + (r(i + 20 + s) - .5) * 1.8, z - 4 - i * 1.8, .3, Math.PI + (r(i + 30) - .5) * .9, r(i + 40 + s)])
  }
  fleet() {
    const t = this.world.traffic
    for (let i = 0; i < BOATS; i++) { const m = new THREE.Mesh(t.boatParts, t.solid); m.visible = false; this.group.add(m); const r = Math.abs(Math.sin(i * 37.3) * 999) % 1; this.boats.push({ m, x: (i % 5 - 2) * 21 + (r - .5) * 15, start: 13 + i * 2.5 + r * 2, pace: 2.2 + r * .9, r, ring: 9 }) }
  }
  get holding() { return this.running && !this.free }
  get far() { return this.running && this.t > 15 && this.t < SUNRISE[1] + 1 }
  // Ringing a boat's bell, by tapping it or by asking for the next one.
  ring(px, py) {
    if (!this.far) return -1
    let best = -1, near = 60
    this.boats.forEach((b, i) => { if (!b.m.visible) return; if (px === undefined) { if (b.ring > 1.2 && (best < 0 || b.ring > this.boats[best].ring)) best = i; return } const [x, y] = this.world.screen(b.m.position.x, 1.5, b.m.position.z), d = Math.hypot(px - x, py - y); if (d < near) { near = d; best = i } })
    if (best >= 0) { const b = this.boats[best], p = b.m.position; b.ring = 0; this.world.sparks.burst(p.x, 3.4, p.z, 26, [2.2, 1.5, .6], 4, { size: .12, streak: .05, g: -3, life: 1.1 }) }
    return best
  }
  // Where the camera is, by the clock. Tall screens stand further back with a wider lens.
  path(tall) {
    const cx = this.cx, Z = this.quay, S = this.shore, k = tall ? 1 : 0
    return [
      [0, null], [5.5, [cx - 26, 25 + k * 8, Z + 52 + k * 40], [cx - 8, 33, Z * .45]], [11, [cx - 14, 17, Z + 78 + k * 50], [cx - 2, 31, Z * .45]],
      [21, [cx - 4, 4.4 + k * .8, S + 11 + k * 17], [cx, 18 + k * 9, Z * .45]], [36, [cx + 2, 4.3 + k * .8, S + 10.4 + k * 17], [cx + 1, 18 + k * 9, Z * .45]], [50, [cx + 5, 4.8 + k * .8, S + 9 + k * 17], [cx + 3, 18.5 + k * 8, Z * .45]],
      [61, [cx + 1, 11, Z + 42 + k * 22], [cx + 6, 14, Z * .5]], [LONG - 3, [cx - 5, 5.6 + k * 2, Z + 23 + k * 22], [cx + 4, 8.4 + k * 3, Z - 20]], [LONG + 999, [cx - 5, 5.6 + k * 2, Z + 23 + k * 22], [cx + 4, 8.4 + k * 3, Z - 20]]
    ]
  }
  camera(cam, dt) {
    const t = this.t, c = cam.camera, tall = c.aspect < 1, P = this.path(tall)
    this.from ??= { eye: cam.eye.clone(), at: cam.at.clone() }
    P[0] = [0, this.from.eye.toArray(), this.from.at.toArray()]
    if (cam.calm) { const f = t < 11 ? P[2] : t < 61 ? P[4] : P[7]; cam.eye.set(...f[1]); cam.at.set(...f[2]); this.fade = Math.max(1 - Math.abs(t - .4) / .7, 1 - Math.abs(t - 11) / .7, 1 - Math.abs(t - 61) / .7) } else {
      this.fade = 0
      let i = 0; while (i < P.length - 2 && t >= P[i + 1][0]) i++
      const a = P[Math.max(0, i - 1)], b = P[i], d = P[i + 1], e = P[Math.min(P.length - 1, i + 2)], h = d[0] - b[0], u = clamp((t - b[0]) / h)
      // A cubic through the marks, with slopes that respect how long each leg takes.
      const go = (q, k) => { const m0 = i ? (d[q][k] - a[q][k]) / (d[0] - a[0]) * h : 0, m1 = e === d ? 0 : (e[q][k] - b[q][k]) / (e[0] - b[0]) * h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * b[q][k] + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * d[q][k] + (u3 - u2) * m1 }
      cam.eye.set(go(1, 0), go(1, 1), go(1, 2)); cam.at.set(go(2, 0), go(2, 1), go(2, 2))
    }
    cam.lens = tall ? 34 + 40 * ease(0, 10, t) - 16 * ease(54, 70, t) : 34 + 7 * ease(0, 8, t)
  }
  // Starts, or picks up again wherever the save says the night had got to.
  begin(loaded) { this.running = true; this.from = null; this.fade = 0; this.free = false; if (loaded) return this.release(); this.world.camera.special = (cam, dt) => this.camera(cam, dt) }
  // Hands the camera back, and leaves it morning.
  release() { this.free = true; this.fade = 0; this.world.camera.special = null; this.world.camera.lens = 34 }
  end() {
    if (!this.running) return
    this.running = false; this.world.camera.special = null; this.world.camera.lens = 34; this.group.visible = false; this.world.rain.mesh.visible = true; this.shared.uSunHaze.value.setRGB(0, 0, 0)
  }
  update(city, dt, lights) {
    const w = this.world, on = city.pylon_count > 0 && (city.mode === 1 || (city.mode === 2 && city.district === 7))
    if (!on) { if (this.running) this.end(); return }
    if (!this.running) this.begin(city.mode === 2)
    this.t = city.mode === 1 ? city.dawn : LONG
    if (city.mode === 2) this.off = Math.max(0, this.off) + dt
    const t = this.t, reach = ease(DRAWN[0], DRAWN[1], t), day = this.day = ease(SUNRISE[0], SUNRISE[1], t), glow = city.mode === 2 ? (this.lit ? 1 - ease(0, 1.8, this.off) : 0) : 1, e = w.engine, s = this.shared
    if (city.mode === 1) this.lit = true
    // Everyone over there is lit by it too.
    const over = reach * glow * (1 - day)
    this.group.visible = true
    this.dome.position.copy(e.camera.position)
    this.uniforms.uDay.value = day; this.uniforms.uSign.value = reach * glow * (1 - day * .75)
    // The moon goes out before the sun's shadows are drawn, so nothing is seen to jump.
    const sun = ease(44, SUNRISE[1] + 4, t), moon = 1 - ease(30, 43, t), up = t > 43.5
    if (up !== this.up) { this.up = up; s.uSunDir.value.copy(up ? this.sunDir : this.nightSun); e.castShadow(new THREE.Vector3(this.cx, 0, this.quay / 2), Math.hypot(this.cx * 2, this.quay) * .55) }
    for (const k of NIGHT_KEYS) { const v = s[k].value, n = this.night[k], d = DAY[k]; if (k === 'uSunColor') v.setRGB(...(up ? d.map(x => x * sun) : [n.r * moon, n.g * moon, n.b * moon])); else { v.setRGB(n.r + (d[0] - n.r) * day, n.g + (d[1] - n.g) * day, n.b + (d[2] - n.b) * day); if (k === 'uSkyUp') v.setRGB(v.r + this.uniforms.uGas.value.x * over * .05, v.g + this.uniforms.uGas.value.y * over * .05, v.b + this.uniforms.uGas.value.z * over * .05) } }
    // From above, the low sun hardly reaches the street: let the sky carry its colour down.
    this.settled = this.free ? Math.min(1, (this.settled ?? 1) + dt * .4) : 0
    if (this.settled) for (const [k, to] of [['uSkyUp', [1.12, .80, .62]], ['uSkyDown', [.56, .36, .30]], ['uFogColor', [.62, .42, .36]]]) s[k].value.lerp(TINT.setRGB(...to), this.settled * day)
    e.final.uniforms.uLean.value.copy(this.nightLean).lerp(ONE, day); e.final.uniforms.uFade.value = clamp(this.fade)
    s.uSunHaze.value.setRGB(.72 * sun, .36 * sun, .16 * sun)
    s.uFogDensity.value = .0026 - day * .0004; e.fog.uniforms.uThick.value = .014 * (1 - day * .85)
    e.exposure = 1.5 - day * .42
    s.uRain.value += ((1 - ease(8, 24, t)) * .25 - s.uRain.value) * Math.min(1, dt * 1.5); s.uAwake.value = 1
    const u = w.traffic.sign.material.uniforms, c = u.uGas.value; this.uniforms.uGas.value.copy(c)
    // Its work is done: from the street next morning it would only be in the way, across the middle of a phone.
    w.traffic.sign.visible = w.traffic.towers.visible = !(this.free && city.mode === 2)
    u.uMorning.value = day; u.uReach.value = t < DRAWN[0] ? 0 : reach; u.uAll.value = glow * (1 - day * .35); w.traffic.glow = reach * glow * (1 - day * .8)
    w.rain.mesh.visible = t < 24
    // Boats: out from this shore, under the sign, and in at the quay.
    for (const b of this.boats) {
      const q = t - b.start; b.m.visible = q > 0 && t < LONG + 1; b.ring += dt
      if (!b.m.visible) continue
      const go = Math.min(q * b.pace, this.shore - this.quay - 9 - b.r * 9), z = this.shore - 6 - go, bob = b.ring < 1.5 ? Math.sin(b.ring * 11) * .10 * (1.5 - b.ring) : 0
      b.m.position.set(this.cx + b.x * (1 - go / 260) + Math.sin(q * .25 + b.r * 9) * .8, -.85 + Math.sin(w.time * 1.3 + b.r * 20) * .07, z); b.m.rotation.set(Math.sin(w.time * 1.1 + b.r * 9) * .035 + bob, Math.PI / 2 + (b.r - .5) * .5, Math.sin(w.time * .8 + b.r * 5) * .015)
    }
    w.folk.extras = t > 58 ? this.morning : t > 10 ? this.crowd : null; w.folk.dry = day > .25 || t > 12 && t < SUNRISE[1]; w.folk.morning = day
    lights.dim = 1 - day * .82
  }
}
const ONE = new THREE.Vector3(1, 1, 1), TINT = new THREE.Color()
