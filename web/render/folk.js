// The crowd. One little figure, drawn hundreds of times; the vertex shader swings its legs,
// and the umbrella says what its owner is after: solid for hungry, panels for dancing,
// rings for rest.
import * as THREE from 'three'
import * as G from './glsl.js'
import { TILE } from './engine.js'
import { constants as K } from '../layout.js'

export const WANTS = [[1, .16, .34], [1, .60, .10], [.16, .50, 1]]
const COATS = [[.62, .52, .40], [.18, .22, .36], [.50, .30, .16], [.36, .16, .24], [.32, .36, .34], [.72, .64, .56], [.14, .13, .18], [.22, .34, .36], [.58, .40, .14], [.42, .38, .50]]
const SKINS = [[.86, .62, .48], [.62, .40, .27], [.36, .21, .14], [.95, .73, .60], [.48, .30, .20]]
const HAIRS = [[.07, .05, .05], [.24, .12, .06], [.42, .24, .10], [.55, .53, .52], [.30, .08, .05]]
const COAT = 0, SKIN = 1, HAIR = 2, LEGS = 3, CANOPY = 4, STICK = 5, SHOE = 6, SCARF = 7

const EXTRAS = 160      // people the finale adds who aren't part of the simulation
class Figure {
  constructor() { this.p = []; this.n = []; this.a = []; this.i = [] }
  // A lathe: rings of [height, radius x, radius z], round a vertical axis at (cx, cz).
  turn(rings, sides, slot, kind, pivot = 0, side = 0, cx = 0, cz = 0) {
    const base = this.p.length / 3
    rings.forEach(([y, rx, rz = rx, dz = 0], k) => {
      const a = rings[Math.max(0, k - 1)], b = rings[Math.min(rings.length - 1, k + 1)], slope = (a[1] - b[1]) / Math.max(.001, Math.abs(b[0] - a[0])) * Math.sign(b[0] - a[0] || 1)
      for (let j = 0; j <= sides; j++) {
        const q = j / sides * Math.PI * 2, c = Math.cos(q), s = Math.sin(q), l = Math.hypot(1, slope)
        this.p.push(cx + c * rx, y, cz + dz + s * rz); this.n.push(c / l, slope / l, s / l); this.a.push(slot, kind, pivot, side)
      }
    })
    const w = sides + 1
    for (let k = 0; k < rings.length - 1; k++) for (let j = 0; j < sides; j++) { const a = base + k * w + j; this.i.push(a, a + w, a + 1, a + 1, a + w, a + w + 1) }
    return this
  }
  geometry() {
    const g = new THREE.InstancedBufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.p), 3))
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(this.n), 3))
    g.setAttribute('aPart', new THREE.BufferAttribute(new Float32Array(this.a), 4))
    g.setIndex(this.i)
    return g
  }
}
function person(detail) {
  const f = new Figure(), n = detail ? 10 : 6
  for (const s of [-1, 1]) {
    f.turn([[.05, .062, .075], [.42, .075, .08], [.82, .10, .11]], detail ? 7 : 5, LEGS, 1, .8, s, s * .10)
    f.turn([[0, .01, .01, .04], [.005, .065, .12, .04], [.07, .06, .11, .035], [.10, .05, .05]], detail ? 7 : 5, SHOE, 1, .8, s, s * .10)
    f.turn([[.74, .045], [.98, .055], [1.22, .072], [1.32, .05]], detail ? 7 : 5, COAT, 2, 1.28, s, s * .235)
    f.turn([[.66, .02], [.70, .045], [.75, .035]], 5, SKIN, 2, 1.28, s, s * .235)
  }
  f.turn([[.50, .27, .24], [.62, .255, .22], [.92, .185, .155], [1.18, .215, .15], [1.31, .17, .12], [1.38, .07, .07]], n, COAT, 0)
  f.turn([[1.30, .10, .10], [1.36, .115, .115], [1.42, .085, .085]], n, SCARF, 0)
  f.turn([[1.38, .05], [1.42, .105, .11], [1.52, .13, .135], [1.62, .115, .12], [1.69, .05]], n, SKIN, 3)
  f.turn([[1.44, .128, .12, -.03], [1.54, .15, .15, -.025], [1.65, .135, .14, -.02], [1.73, .07, .07, -.015], [1.745, .001, .001, -.015]], n, HAIR, 3)
  // Umbrella: a shallow dome with a lip, and a stick down to the hand.
  const o = []
  const steps = detail ? 5 : 3
  for (let k = 0; k <= steps; k++) { const q = k / steps * 1.12; o.push([1.72 + Math.cos(q) * .46, Math.sin(q) * .70 + .001]) }
  f.turn(o.reverse(), detail ? 16 : 8, CANOPY, 4)
  f.turn([[.86, .016], [2.24, .012]], 4, STICK, 4)
  return f.geometry()
}
const animate = /* glsl */`
in vec4 aPart; in vec4 aSpot; in vec4 aKind; in vec4 aMood;
uniform float uTime;
// aSpot: x, z, facing, phase.  aKind: coat, want, build, seed.  aMood: pace, umbrella, dance, lift
vec3 pose(vec3 p, inout vec3 n) {
  float kind = aPart.y, side = aPart.w, pace = aMood.x, umb = aMood.y, dance = aMood.z;
  float ph = aSpot.w * 6.283 + aKind.w * 6.283;
  float beat = uTime * 5.4 + aKind.w * 1.5;
  float swing = 0.;
  if (kind == 1.) swing = sin(ph + side * 1.5708) * .62 * pace + dance * max(0., sin(beat * .5 + side * 1.57)) * .4;
  if (kind == 2.) swing = -sin(ph + side * 1.5708) * .5 * pace * (umb > .5 && side > 0. ? 0. : 1.) - (umb > .5 && side > 0. ? 1.15 : 0.) - dance * (1.1 + sin(beat + side) * .7);
  if (swing != 0.) { float s = sin(swing), c = cos(swing); p.yz = vec2((p.y - aPart.z) * c + p.z * s + aPart.z, -(p.y - aPart.z) * s + p.z * c); n.yz = vec2(n.y * c + n.z * s, -n.y * s + n.z * c); }
  float wide = mix(.88, 1.16, fract(aKind.z * 7.3)); if (kind < .5) { p.xz *= wide; if (p.y < .7) p.xz *= mix(.72, 1.1, fract(aKind.z * 3.1)); }
  p.y += abs(cos(ph)) * .035 * pace + dance * abs(sin(beat * .5)) * .10;
  float lean = sin(ph) * .035 * pace + dance * sin(beat * .5) * .13;
  p.x += lean * p.y; p.z += p.y * .05 * pace;
  if (kind == 4.) { p *= vec3(umb); p.xz += vec2(.12, .16); p.y += (1. - umb) * 1. + .03 * sin(ph * 2.) * pace; }
  float size = mix(.92, 1.1, aKind.z) * 1.22;
  p *= size; p.y += aMood.w;
  float a = aSpot.z, s = sin(a), c = cos(a);
  p.xz = vec2(p.x * c + p.z * s, -p.x * s + p.z * c); n.xz = vec2(n.x * c + n.z * s, -n.x * s + n.z * c);
  p.xz += aSpot.xy;
  return p;
}`
export class Folk {
  constructor(shared, detail) {
    this.group = new THREE.Group()
    const g = this.geometry = person(detail), N = K.FOLK + 80 + EXTRAS
    const attr = (name, n) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(N * n), n); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(name, a); return a }
    this.spot = attr('aSpot', 4); this.kind = attr('aKind', 4); this.mood = attr('aMood', 4)
    const palette = (name, list) => `const vec3 ${name}[${list.length}] = vec3[${list.length}](${list.map(c => `vec3(${c.map(v => v.toFixed(3)).join(',')})`).join(',')});`
    this.uniforms = { ...shared, uShine: { value: 1 } }
    const material = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, uniforms: this.uniforms, side: THREE.DoubleSide,
      vertexShader: G.sure + animate + palette('COATS', COATS) + palette('SKINS', SKINS) + palette('HAIRS', HAIRS) + palette('WANTS', WANTS) + /* glsl */`
        out vec3 vP, vN, vC, vL; flat out float vSlot; flat out float vWant;
        void main() {
          vec3 n = normal; vec3 p = pose(position, n);
          float slot = aPart.x, h = aKind.w; vec3 c;
          if (slot < .5) c = COATS[int(aKind.x)] * .8; else if (slot < 1.5) c = SKINS[int(h * 4.99)]; else if (slot < 2.5) c = HAIRS[int(fract(h * 7.7) * 4.99)];
          else if (slot < 3.5) c = vec3(.06, .06, .085) + fract(h * 5.) * .06; else if (slot < 4.5) c = WANTS[int(aKind.y)]; else if (slot < 6.5) c = vec3(.05); else c = WANTS[int(aKind.y)] * .8;
          vP = p; vN = n; vC = c; vSlot = slot; vWant = aKind.y; vL = position;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
        }`,
      fragmentShader: G.sure + 'precision highp float;' + G.noise + G.field + G.sky + G.shade + /* glsl */`
        in vec3 vP, vN, vC, vL; flat in float vSlot, vWant; out vec4 o; uniform float uClip, uShine;
        void main() {
          if (uClip > .5 && vP.y < .02) discard;
          vec3 v = unit(cameraPosition - vP), n = unit(vN); if (dot(n, v) < 0.) n = -n;
          float ao = ramp(-.2, 1.5, vP.y) * .6 + .4; vec3 c;
          vec3 rgb, dir; readField(vP + v * .3, rgb, dir);
          float rim = raise(1. - max(dot(n, v), 0.), 2.6);
          if (vSlot > 3.5 && vSlot < 4.5) {
            // Wet cloth, thin enough for a sign behind it to shine through.
            float a = angle(vL.z, vL.x) / 6.2832 * 8., r = length(vL.xz) / .66;
            float panel = mod(floor(a + 8.), 2.), rib = ramp(.06, .0, abs(fract(a) - .5) - .44);
            float mark = vWant < .5 ? 1. : vWant < 1.5 ? mix(.28, 1.15, panel) : mix(.28, 1.15, step(.5, fract(r * 1.5 + .12)));
            vec3 cloth = mix(vec3(.62, .58, .66), vC, .88) * mark;
            c = shadeSurface(vP, n, n, v, cloth * .85, .32, 0., 1.) + cloth * (rgb * .20 + .20 * uShine) * mix(1., .55, rib);
            c += (rgb * .6 + uSkyUp) * rim * .8;
          } else {
            c = shadeSurface(vP, n, n, v, vC, .62, 0., ao) + (rgb * .55 + uSkyUp * .8) * rim;
            if (vSlot > 6.5) c += vC * .16 * uShine;
          }
          o = vec4(fogged(c, vP), 1.);
        }`
    })
    this.mesh = new THREE.Mesh(g, material)
    this.mesh.frustumCulled = false
    // A soft shadow for each, leaning away from whatever light is strongest there.
    const s = this.shadows = new THREE.InstancedBufferGeometry()
    s.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1]), 3))
    s.setIndex([0, 2, 1, 0, 3, 2])
    s.setAttribute('aSpot', this.spot); s.setAttribute('aMood', this.mood)
    this.shade = new THREE.Mesh(s, new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, uniforms: shared, transparent: true, depthWrite: false, blending: THREE.MultiplyBlending, premultipliedAlpha: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      vertexShader: G.sure + 'precision highp float;' + G.field + /* glsl */`in vec4 aSpot, aMood; out vec2 vU; flat out float vK;
        void main() { vec3 rgb, dir; readField(vec3(aSpot.x, 1., aSpot.y), rgb, dir); vec2 l = -dir.xz; float m = length(l); l = m > 1e-4 ? l / m : vec2(0., 1.);
          float far = 1. + 2.2 * clamp(m / (dot(rgb, vec3(.35, .5, .15)) + .02), 0., 1.);
          vec2 q = position.xz * .42; q = l * (q.y * far + (far - 1.) * .36) + vec2(l.y, -l.x) * q.x;
          vU = position.xz; vK = .8; vec4 w = vec4(aSpot.x + q.x, .15 + aMood.w, aSpot.y + q.y, 1.); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: G.sure + 'in vec2 vU; flat in float vK; out vec4 o; void main() { float d = length(vU); o = vec4(vec3(1. - vK * ramp(1., .15, d) * mix(1., .45, clamp(vU.y * .5 + .5, 0., 1.))), 1.); }'
    }))
    this.shade.frustumCulled = false
    this.group.add(this.mesh, this.shade)
    this.angle = new Float32Array(K.FOLK)
    this.pace = new Float32Array(K.FOLK)
    this.dancing = new Float32Array(K.FOLK)
    this.count = 0
  }
  update(city, street, dt, lights) {
    const { px, pz, vx, vz, stride, state, want, look, goal } = city, S = this.spot.array, D = this.kind.array, M = this.mood.array
    const ease = 1 - Math.exp(-dt * 9)
    let n = 0, lamps = 0
    const play = city.busker ? [(city.busker - 1) % 26 + .5, Math.floor((city.busker - 1) / 26) + .4] : null
    const put = (x, z, y, a, phase, coat, need, seed, pace, umbrella, dance) => {
      const i = n++ * 4
      S[i] = x; S[i + 1] = z; S[i + 2] = a; S[i + 3] = phase
      D[i] = coat; D[i + 1] = need; D[i + 2] = seed * 7.13 % 1; D[i + 3] = seed
      M[i] = pace; M[i + 1] = umbrella; M[i + 2] = dance; M[i + 3] = y
    }
    for (let i = 0; i < K.FOLK && n < K.FOLK + 78; i++) {
      const st = state[i]
      if (st === 0 || st === 5 || st === 7) continue
      const speed = Math.hypot(vx[i], vz[i])
      let to = this.angle[i]
      if (speed > .08) to = Math.atan2(vx[i], vz[i])
      else if (goal[i] < city.hook_count && (st === 2 || st === 6)) { const h = city.hooks[goal[i]]; to = Math.atan2((h.house % 26) + .5 - px[i], Math.floor(h.house / 26) + .5 - pz[i]) }
      if (st === 8 && play) to = Math.atan2(play[0] - px[i], play[1] - pz[i])
      const march = (look[i] & 4096) !== 0
      let d = to - this.angle[i]; d -= Math.round(d / 6.2832) * 6.2832
      this.angle[i] += d * ease
      this.pace[i] += (Math.min(1, speed * 1.4) - this.pace[i]) * ease
      const sign = st === 2 && goal[i] < city.hook_count ? city.signs[goal[i]] : null
      this.dancing[i] += ((sign && (sign.gas === K.GOLD || sign.gas === K.VIOLET) && speed < .3 ? 1 : march ? .55 : st === 8 ? .3 : 0) - this.dancing[i]) * ease
      const x = px[i] * TILE, z = street.at(pz[i]), l = look[i], seed = (l & 255) / 256, coat = (l & 255) % 10
      const umbrella = (l >> 3) % 10 < 7 && st !== 8 && !this.dry ? 1 - this.dancing[i] * .96 : 0
      // Every ninth marcher carries a lantern.
      if (march && i % 9 === 0 && lamps++ < 10) lights.add(x, 2.4, z, 7, 4.2, 2.5, .9, 1.5)
      const y = street.lift ? street.lift(px[i], pz[i]) : .02
      put(x, z, y, this.angle[i], stride[i], coat, want[i], seed, this.pace[i], umbrella, this.dancing[i])
      if (l & 256) { const a = this.angle[i]; put(x + Math.cos(a) * .55, z - Math.sin(a) * .55, y, a, stride[i] + .5, (coat + 3) % 10, want[i], (seed + .37) % 1, this.pace[i], 0, this.dancing[i]) }
    }
    if (this.extras) for (const [x, z, y, a, s] of this.extras) { if (n >= K.FOLK + 78 + EXTRAS) break; put(x, z, y, a + Math.sin(performance.now() / 2600 + s * 40) * .12, s * 9, Math.floor(s * 9.9), Math.floor(s * 29) % 3, s, 0, 0, s > .8 ? .25 : 0) }
    this.count = n
    this.geometry.instanceCount = this.shadows.instanceCount = n
    for (const a of [this.spot, this.kind, this.mood]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * 4); a.needsUpdate = true }
  }
}
