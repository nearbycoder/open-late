// Dot's rooftop: the slate the glass is bent on, the torch, the racks of finished signs, and
// the tube itself while it is still soft.
import * as THREE from 'three'
import * as G from './glsl.js'
import { Batch } from './batch.js'
import { solid, tubeLook } from './materials.js'
import { layer as L } from './textures.js'
import { IRON, gasColor } from './street.js'
import { Dot, loadDot, skin } from './dot.js'

export const SCALE = .42           // bench units to metres
const TILT = 48 * Math.PI / 180, UP = new THREE.Vector3(0, Math.sin(TILT), -Math.cos(TILT)), OUT = new THREE.Vector3(0, Math.cos(TILT), Math.sin(TILT))
const CENTER = new THREE.Vector3(0, 1.14, 0)
const quadIndex = [0, 1, 2, 0, 2, 3]

export class Bench {
  constructor(shared, geometry) {
    this.shared = shared
    this.group = new THREE.Group()
    this.lamp = { uKey: { value: new THREE.Vector3() }, uKeyColor: { value: new THREE.Color(2.1, 1.38, .80) }, uFlame: { value: new THREE.Vector4() } }
    this.material = solid(shared, { defines: { LAMP: 1, DRY: 1 }, uniforms: this.lamp })
    this.skin = skin(shared)
    Object.assign(this.skin.uniforms, this.lamp)
    this.dot = new Dot(geometry, this.skin)
    this.dot.root.scale.setScalar(1.2)
    this.group.add(this.dot.root)
    this.furniture()
    this.torch()
    this.soft()
    this.chalk()
    this.heatNow = 0
    this.busy = 0
    this.step = 0
    this.tip = new THREE.Vector3()
  }
  static async load(shared, url) { return new Bench(shared, await loadDot(url)) }
  // Puts the whole rooftop on top of a building.
  place(x, y, z) {
    this.group.position.set(x, y, z)
    this.group.updateMatrixWorld(true)
    this.lamp.uKey.value.set(x + .62, y + 2.52, z + .12)
  }
  // Bench units (±1.7, ±1.1) to a point on the slate, in the bench's own space.
  local(x, y, out = new THREE.Vector3(), lift = .045) { return out.copy(CENTER).addScaledVector(UP, y * SCALE).addScaledVector(OUT, lift).setX(x * SCALE) }
  world(x, y, out, lift) { return this.local(x, y, out, lift).add(this.group.position) }
  // Where a ray from the camera meets the slate, in bench units.
  pick(ray) {
    const o = ray.origin.clone().sub(this.group.position).sub(CENTER), t = (.045 - o.dot(OUT)) / ray.direction.dot(OUT)
    o.addScaledVector(ray.direction, t)
    return [o.x / SCALE, o.dot(UP) / SCALE]
  }
  furniture() {
    const b = new Batch(), wood = { layer: L.wood, tint: [.66, .60, .56], scale: 1.7 }, dark = { layer: L.wood, tint: [.36, .33, .34], scale: 1.6 }, brass = { layer: L.plaster, tint: [.80, .50, .20], metal: .9, rough: .45, scale: .6 }
    // Decking.
    for (let k = 0; k < 30; k++) b.box(-4.5 + k * .3, -.02, -2.0, -4.5 + k * .3 + .285, .05, 2.2, { ...dark, shift: k * .37, tint: [.36 + k % 3 * .04, .33 + k % 3 * .03, .34] }, 'ft')
    // The slate: a tilted board in a wooden frame, on trestle legs.
    const at = (u, v, d) => [u, CENTER.y + UP.y * v + OUT.y * d, CENTER.z + UP.z * v + OUT.z * d], n = v => [v[0], UP.y * v[1] + OUT.y * v[2], UP.z * v[1] + OUT.z * v[2]]
    const slab = (u0, v0, d0, u1, v1, d1, mat, uvScale = 1) => {
      const f = (a, c, e, g, nn) => b.quad(at(...a), at(...c), at(...e), at(...g), n(nn), mat, [[a[0], a[1]], [c[0], c[1]], [e[0], e[1]], [g[0], g[1]]].map(w => [w[0] * uvScale, w[1] * uvScale]))
      f([u0, v0, d1], [u1, v0, d1], [u1, v1, d1], [u0, v1, d1], [0, 0, 1])
      f([u0, v1, d1], [u1, v1, d1], [u1, v1, d0], [u0, v1, d0], [0, 1, 0]); f([u1, v0, d1], [u1, v0, d0], [u1, v1, d0], [u1, v1, d1], [1, 0, 0]); f([u0, v0, d0], [u0, v0, d1], [u0, v1, d1], [u0, v1, d0], [-1, 0, 0]); f([u0, v0, d0], [u1, v0, d0], [u1, v0, d1], [u0, v0, d1], [0, -1, 0])
    }
    const X = .80, Y = .54
    slab(-X, -Y, -.03, X, Y, 0, { layer: L.plaster, tint: [.105, .115, .145], rough: .85, scale: .8 })
    slab(-X - .07, Y, -.05, X + .07, Y + .075, .035, wood); slab(-X - .07, -Y - .10, -.05, X + .07, -Y, .035, wood); slab(-X - .07, -Y, -.05, -X, Y, .035, wood); slab(X, -Y, -.05, X + .07, Y, .035, wood)
    slab(-X - .07, -Y - .16, .0, X + .07, -Y - .10, .14, wood)  // a ledge for tools
    for (const u of [-X - .03, X + .03]) for (const v of [-Y - .06, Y + .03]) slab(u - .022, v - .022, .035, u + .022, v + .022, .046, brass)
    for (const s of [-1, 1]) { b.tube([s * .74, .05, .52], [s * .70, .92, .12], .035, .035, dark, 8); b.tube([s * .74, .05, -.42], [s * .70, 1.22, -.30], .035, .035, dark, 8); b.tube([s * .74, .35, .42], [s * .74, .35, -.38], .022, .022, dark, 6) }
    // Things on the ledge.
    const ledge = (u, d = .09) => at(u, -Y - .095, d)
    { const [x, y, z] = ledge(.58); b.tube([x - .12, y + .02, z], [x + .1, y + .02, z + .01], .012, .012, brass, 6, true); b.tube([x - .06, y + .02, z + .035], [x + .14, y + .02, z + .03], .009, .009, IRON, 6, true) }
    // A side table with the wireless on it.
    b.box(-1.95, .78, -.35, -1.15, .84, .35, wood, 'fblrt'); for (const u of [-1.9, -1.2]) for (const d of [-.3, .3]) b.box(u - .03, .05, d - .03, u + .03, .78, d + .03, dark)
    b.box(-1.86, .84, -.16, -1.24, 1.24, .14, { layer: L.wood, tint: [.62, .44, .34], scale: 1.8, rough: .55 }); b.box(-1.88, 1.24, -.18, -1.22, 1.27, .16, { layer: L.wood, tint: [.46, .32, .26], scale: 1.8, rough: .55 }, 'fblrt')
    b.quad([-1.80, .90, .145], [-1.52, .90, .145], [-1.52, 1.18, .145], [-1.80, 1.18, .145], [0, 0, 1], { layer: L.leather, tint: [.9, .66, .42], scale: 3 })
    for (let k = 0; k < 7; k++) b.box(-1.80, .915 + k * .037, .145, -1.52, .925 + k * .037, .155, dark, 'ft')
    b.quad([-1.47, 1.04, .145], [-1.29, 1.04, .145], [-1.29, 1.17, .145], [-1.47, 1.17, .145], [0, 0, 1], { layer: L.plaster, tint: [1, .62, .22], glow: 1.5 })
    b.box(-1.36, 1.04, .145, -1.352, 1.17, .152, { layer: L.plaster, tint: [.8, .1, .05], glow: .8 }, 'f')
    for (const u of [-1.43, -1.33]) b.tube([u, .96, .14], [u, .96, .19], .028, .024, brass, 12, true)
    b.tube([-1.28, 1.27, -.1], [-1.05, 1.95, -.3], .006, .004, brass, 4)
    b.tube([-1.72, .84, .24], [-1.72, .95, .24], .04, .045, { layer: L.plaster, tint: [.8, .3, .25] }, 12); b.tube([-1.72, .945, .24], [-1.72, .946, .24], .04, .04, { layer: L.tar, tint: [.3, .15, .1] }, 12, true)
    // Shelves of straight glass and coils, and the bottles of gas.
    for (const u of [1.55, 2.95]) b.box(u - .035, .05, -1.05, u + .035, 2.25, -.98, dark); for (const u of [1.55, 2.95]) b.box(u - .035, .05, -.62, u + .035, 2.25, -.55, dark)
    for (const v of [.62, 1.18, 1.74]) b.box(1.5, v, -1.08, 3.0, v + .05, -.52, wood, 'fblrtd')
    this.bottles = []
    for (let k = 0; k < 7; k++) {
      const u = 1.68 + k % 4 * .34, v = k < 4 ? .05 : .67, d = -.70, c = gasColor(k).map(q => .10 + q * .75), m = { layer: L.plaster, tint: c, metal: .35, rough: .7, scale: .8 }
      b.tube([u, v, d], [u, v + .42, d], .085, .085, m, 14); b.tube([u, v + .42, d], [u, v + .50, d], .085, .03, m, 14); b.tube([u, v + .50, d], [u, v + .56, d], .022, .022, brass, 8, true); b.tube([u - .035, v + .535, d], [u + .035, v + .535, d], .009, .009, brass, 5)
      b.tube([u, v + .30, d], [u, v + .34, d], .0865, .0865, { layer: L.plaster, tint: [.9, .86, .78] }, 14)
    }
    // Lamp on a bent arm.
    b.tube([1.35, .05, -.35], [1.35, 2.75, -.35], .032, .026, IRON, 8); b.tube([1.35, 2.75, -.35], [.95, 2.98, -.10], .024, .022, IRON, 7); b.tube([.95, 2.98, -.10], [.62, 2.86, .12], .022, .018, IRON, 7)
    b.tube([.62, 2.56, .12], [.62, 2.74, .12], .25, .07, { layer: L.tin, tint: [.16, .28, .24], metal: .5, rough: .7, scale: .8 }, 20); b.tube([.62, 2.74, .12], [.62, 2.86, .12], .07, .03, { layer: L.tin, tint: [.16, .28, .24], metal: .5, scale: .8 }, 14)
    b.tube([.62, 2.56, .12], [.62, 2.555, .12], .21, .21, { layer: L.plaster, tint: [1, .74, .38], glow: 4.5 }, 18, true)
    // Railing, flower boxes and a string of bulbs along the parapet.
    for (let k = 0; k <= 10; k++) b.tube([-4.5 + k * .9, 0, -2.0], [-4.5 + k * .9, .98, -2.0], .025, .025, IRON, 6)
    for (const v of [.5, .98]) b.tube([-4.5, v, -2.0], [4.5, v, -2.0], .025, .025, IRON, 6)
    for (const u of [-3.1, 2.5]) { b.box(u - .7, .05, -1.9, u + .7, .38, -1.55, wood); for (let k = 0; k < 26; k++) { const a = u - .62 + k * .05, h = .42 + (k * 37 % 11) * .034; b.tube([a, .36, -1.72 + (k % 3 - 1) * .09], [a + (k * 13 % 7 - 3) * .03, h, -1.72 + (k % 3 - 1) * .13], .055, .008, { layer: L.leather, tint: [.24 + k % 4 * .05, .62, .26], rough: 1.1 }, 5) } }
    for (const u of [-4.3, 4.3]) b.tube([u, 0, -1.9], [u, 2.9, -1.9], .035, .03, IRON, 6)
    this.bulbs = []
    for (let k = 1; k < 16; k++) { const u = -4.3 + k * .5375, y = 2.85 - Math.sin(k / 16 * Math.PI) * .42; b.tube([u, y - .05, -1.9], [u, y - .12, -1.9], .012, .034, { layer: L.plaster, tint: [1, .62, .26], glow: 2.6 }, 8, true); this.bulbs.push([u, y]) }
    for (let k = 0; k < 16; k++) { const f = i => [-4.3 + i * .5375, 2.85 - Math.sin(i / 16 * Math.PI) * .42, -1.9]; b.tube(f(k), f(k + 1), .007, .007, IRON, 3) }
    // The rail where finished signs wait.
    b.tube([-3.9, 2.12, -1.35], [-1.1, 2.12, -1.35], .022, .022, brass, 7); for (const u of [-3.9, -1.1]) b.tube([u, .05, -1.35], [u, 2.12, -1.35], .028, .024, IRON, 7)
    const m = new THREE.Mesh(b.geometry(), this.material); m.userData.caster = true
    this.group.add(m)
    // Clear glass on the shelves.
    const g = new Batch(), clear = { layer: L.plaster, tint: [.6, .8, .85] }
    for (let k = 0; k < 9; k++) g.tube([1.66 + k * .045, 1.24, -.66 - k % 3 * .05], [1.62 + k * .05, 1.68 + k % 4 * .02, -.74 - k % 3 * .05], .014, .014, clear, 7, true)
    for (let k = 0; k < 6; k++) { const r = .15 - k % 3 * .012, y = 1.81 + k % 3 * .04, u = 1.85 + Math.floor(k / 3) * .42; for (let q = 0; q < 20; q++) { const a = q / 20 * 6.2832, e = (q + 1) / 20 * 6.2832; g.tube([u + Math.cos(a) * r, y, -.78 + Math.sin(a) * r], [u + Math.cos(e) * r, y, -.78 + Math.sin(e) * r], .015, .015, clear, 6) } }
    for (let k = 0; k < 5; k++) g.tube([2.45 + k * .1, 1.24, -.8], [2.45 + k * .1, 1.42 + k % 2 * .08, -.8], .035, .03, clear, 10)
    this.glass = new THREE.Mesh(g.geometry(), this.clear())
    this.group.add(this.glass)
  }
  // Uncoloured glass: mostly rim and reflection.
  clear() {
    return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: { ...this.shared, ...this.lamp }, transparent: true, depthWrite: false,
      vertexShader: 'out vec3 vP, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: 'precision highp float;' + G.noise + G.field + `in vec3 vP, vN; out vec4 o; uniform vec3 uKey; void main() { vec3 v = normalize(cameraPosition - vP), n = normalize(vN), rgb, dir; readField(vP + v * .3, rgb, dir); float f = pow(1. - abs(dot(n, v)), 2.); vec3 h = normalize(normalize(uKey - vP) + v); o = vec4((vec3(.5, .75, .85) * .35 + rgb * .5) * f + pow(max(dot(n, h), 0.), 90.) * vec3(1., .8, .5) * 1.6, 1.); o.a = .12 + f * .5; }` })
  }
  torch() {
    const b = new Batch(), brass = { layer: L.plaster, tint: [.85, .52, .20], metal: .95, rough: .4, scale: 1 }
    // Along -y from the grip; the nozzle is at (0, -.40, 0).
    b.tube([0, .14, 0], [0, -.10, 0], .020, .018, { layer: L.leather, tint: [.5, .3, .25], scale: 3 }, 10, true); b.tube([0, -.10, 0], [0, -.30, 0], .012, .010, brass, 10); b.tube([0, -.30, 0], [0, -.40, 0], .016, .013, brass, 12); b.tube([0, -.085, 0], [0, -.115, 0], .025, .025, brass, 12)
    this.wand = new THREE.Mesh(b.geometry(), this.material)
    this.group.add(this.wand)
    // The flame is one card, always turned to face us.
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex(quadIndex)
    this.flame = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { ...this.shared, uFrom: { value: new THREE.Vector3() }, uTo: { value: new THREE.Vector3() }, uForce: { value: 0 } },
      vertexShader: 'uniform vec3 uFrom, uTo; out vec2 vU; void main() { vec3 d = uTo - uFrom, s = normalize(cross(d, cameraPosition - uFrom)); vU = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(uFrom + d * position.y * 1.55 + s * position.x * .085, 1.); }',
      fragmentShader: 'precision highp float;' + G.noise + `in vec2 vU; out vec4 o; uniform float uTime, uForce; void main() { float y = vU.y, n = vnoise(vec2(vU.x * 3., y * 4. - uTime * 11.)) - .5, x = abs(vU.x + n * .5 * y); float w = .34 * (1. - y) + .10 + .18 * smoothstep(.45, .8, y) * (1. - y); float body = smoothstep(w, w * .25, x) * smoothstep(1., .55, y); float core = smoothstep(.15 * (1. - y / .55), 0., x) * step(y, .55); o = vec4((vec3(.10, .30, 1.) * body * 1.5 + vec3(.5, .8, 1.) * core * 1.6 + vec3(1., .42, .10) * body * smoothstep(.45, .9, y) * 2.) * uForce, 1.); }` }))
    this.flame.frustumCulled = false
    this.group.add(this.flame)
  }
  // The tube on the slate. Its outline and heat come straight from the simulation.
  soft() {
    this.raw = new THREE.DataTexture(new Float32Array(512 * 4), 512, 1, THREE.RGBAFormat, THREE.FloatType)
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(360 * 10 * 3), 3))
    const R = 360, S = 10, q = g.attributes.position.array, id = []
    for (let i = 0; i < R; i++) for (let j = 0; j < S; j++) q.set([i / (R - 1), j / S * 6.28318, 0], (i * S + j) * 3)
    for (let i = 0; i < R - 1; i++) for (let j = 0; j < S; j++) { const a = i * S + j, b = i * S + (j + 1) % S; id.push(a, b, a + S, b, b + S, a + S) }
    g.setIndex(id);
    this.tube = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3,
      uniforms: { ...this.shared, ...this.lamp, uRaw: { value: this.raw }, uDots: { value: 0 }, uGas: { value: new THREE.Vector3(1, .1, .2) }, uFill: { value: 0 }, uLit: { value: 0 }, uFade: { value: 1 } },
      vertexShader: /* glsl */`uniform highp sampler2D uRaw; uniform float uDots; out vec3 vP, vN; out float vHeat, vA;
        vec4 at(float i) { i = clamp(i, 0., uDots - 1.); float lo = floor(i); return mix(texelFetch(uRaw, ivec2(int(lo), 0), 0), texelFetch(uRaw, ivec2(int(min(lo + 1., uDots - 1.)), 0), 0), i - lo); }
        void main() { float i = position.x * (uDots - 1.); vec4 a = at(i - 1.6), b = at(i + 1.6), m = at(i - .8), n = at(i + .8), c = at(i);
          vec2 q = c.xy * .36 + (m.xy + n.xy) * .22 + (a.xy + b.xy) * .10; vec2 t = normalize(b.xy - a.xy + 1e-6); vec2 s = vec2(-t.y, t.x);
          float r = .055 * (1. + .10 * c.z) * step(.0005, position.x) * step(position.x, .9995);
          vec3 l = vec3(s * cos(position.y), sin(position.y)); vec3 e = vec3(q, 0.) + l * r;
          vHeat = c.z; vA = position.x; vec4 w = modelMatrix * vec4(e, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * l); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: 'precision highp float;' + G.noise + G.field + G.sky + tubeLook + /* glsl */`in vec3 vP, vN; in float vHeat, vA; out vec4 o; uniform vec3 uKey, uKeyColor, uGas; uniform float uFill, uLit;
        void main() { vec3 v = normalize(cameraPosition - vP), n = normalize(vN), rgb, dir; readField(vP + v * .4, rgb, dir);
          float f = max(dot(n, v), 0.), rim = pow(1. - f, 2.2); vec3 h = normalize(normalize(uKey - vP) + v);
          vec3 glass = vec3(.035, .052, .062) + rgb * .05 + (vec3(.30, .46, .54) + rgb * .3) * rim * .7 + pow(max(dot(n, h), 0.), 110.) * vec3(1.6, 1.3, .9) + vec3(.10, .15, .17) * smoothstep(.80, .97, f);
          float t = clamp(vHeat, 0., 1.); vec3 hot = mix(vec3(.9, .08, .005), vec3(1.7, .62, .10), smoothstep(.35, 1., t)) * smoothstep(.02, .75, t) * (.5 + .7 * f);
          vec3 c = glass + hot;
          float in_ = smoothstep(uFill + .015, uFill - .015, vA) * step(.001, uFill);
          c = mix(c, tube(n, v, uGas, uLit, rgb) + glass * (1. - uLit) * .7 + uGas * .10 * (1. - uLit), in_);
          o = vec4(fogged(c, vP), 1.); }` }))
    this.tube.frustumCulled = false
    this.sheet = new THREE.Group()
    this.sheet.matrixAutoUpdate = false
    this.sheet.matrix.makeBasis(new THREE.Vector3(SCALE, 0, 0), UP.clone().multiplyScalar(SCALE), OUT.clone().multiplyScalar(SCALE)).setPosition(this.local(0, 0))
    this.sheet.add(this.tube)
    this.group.add(this.sheet)
  }
  // Chalk on slate: the outline to follow, with a bright patch running on ahead of the hand.
  chalk() {
    this.line = new THREE.DataTexture(new Float32Array(64 * 4), 64, 1, THREE.RGBAFormat, THREE.FloatType)
    const n = 256, q = new Float32Array(n * 6), id = []
    for (let i = 0; i < n; i++) { q.set([i / (n - 1), -1, 0, i / (n - 1), 1, 0], i * 6); if (i < n - 1) { const a = i * 2; id.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(q, 3)); g.setIndex(id)
    this.ghost = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { ...this.shared, uLine: { value: this.line }, uSize: { value: 1.9 }, uShow: { value: 0 }, uDone: { value: 0 } },
      vertexShader: `uniform highp sampler2D uLine; uniform float uSize; out vec2 vU; vec2 at(float i) { i = clamp(i, 0., 63.); float lo = floor(i); return mix(texelFetch(uLine, ivec2(int(lo), 0), 0).xy, texelFetch(uLine, ivec2(int(min(lo + 1., 63.)), 0), 0).xy, i - lo); }
        void main() { float i = position.x * 63.; vec2 a = at(i - .7), b = at(i + .7), t = normalize(b - a + 1e-6); vec2 p = at(i) * uSize + vec2(-t.y, t.x) * position.y * .036; vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, -.085, 1.); }`,
      fragmentShader: 'precision highp float;' + G.noise + `in vec2 vU; out vec4 o; uniform float uTime, uShow, uDone; void main() { float grain = vnoise(vec2(vU.x * 460., vU.y * 5.)) * .6 + vnoise(gl_FragCoord.xy * .7) * .4; float dash = smoothstep(.06, .16, abs(fract(vU.x * 26. - uTime * .35) - .5)); float ahead = smoothstep(.16, 0., abs(vU.x - uDone - .07)); float start = smoothstep(.03, .0, vU.x) * step(uDone, .001); float a = smoothstep(1., .55, abs(vU.y)) * smoothstep(.18, .55, grain) * dash; vec3 c = mix(vec3(.80, .78, .72), vec3(1., .85, .5), ahead); o = vec4(c * (.75 + ahead * .8), a * uShow * mix(.62, 1., ahead) * mix(1., .25, step(vU.x, uDone))); }` }))
    this.ghost.frustumCulled = false
    this.sheet.add(this.ghost)
    // A ring where the stroke should begin.
    const d = new THREE.BufferGeometry(); d.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); d.setIndex(quadIndex)
    this.dotMark = new THREE.Mesh(d, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, uniforms: { uTime: this.shared.uTime, uShow: this.ghost.material.uniforms.uShow, uDone: this.ghost.material.uniforms.uDone },
      vertexShader: 'out vec2 vU; void main() { vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * .20, 0., 1.); }',
      fragmentShader: 'in vec2 vU; out vec4 o; uniform float uTime, uShow, uDone; void main() { float r = length(vU), p = fract(uTime * .55); float a = smoothstep(.05, .0, abs(r - .32)) + smoothstep(.10, 0., abs(r - .32 - p * .6)) * (1. - p) * .7 + smoothstep(.16, .08, r); o = vec4(1., .82, .45, a * uShow * step(uDone, .0005)); }' }))
    this.sheet.add(this.dotMark)
  }
  setGhost(outline) {
    const d = this.line.image.data
    this.outline = outline
    if (!outline) return
    for (let i = 0; i < 64; i++) { d[i * 4] = outline[i * 2]; d[i * 4 + 1] = outline[i * 2 + 1] }
    this.line.needsUpdate = true
    this.dotMark.position.set(outline[0] * 1.9, outline[1] * 1.9, -.05)
  }
  readTube(city) {
    const d = this.raw.image.data, n = city.dots
    for (let i = 0; i < n; i++) { d[i * 4] = city.raw_x[i]; d[i * 4 + 1] = city.raw_y[i]; d[i * 4 + 2] = city.raw_heat[i]; d[i * 4 + 3] = city.raw_strain[i] }
    this.raw.needsUpdate = true
    this.tube.material.uniforms.uDots.value = n
    this.tube.visible = n > 1
  }
  // near: 0 when we are out in the street, 1 at the bench. aim: where the hand would like to be.
  update(city, dt, view, lights) {
    const bending = city.bending === 1, g = this.group.position, v = this.v ??= new THREE.Vector3(), w = this.w ??= new THREE.Vector3(), dot = this.dot
    const ghost = this.ghost.material.uniforms
    ghost.uShow.value += ((view.ghost ? 1 : 0) - ghost.uShow.value) * Math.min(1, dt * 6)
    ghost.uDone.value = view.done ?? 0
    // Where the flame is: at the soft end of the glass, or idling over the slate.
    const x = bending ? city.tip_x : view.aim ? view.aim[0] : .3, y = bending ? city.tip_y : view.aim ? view.aim[1] : -.2
    this.local(x, y, v, .05)
    this.tip.lerp(v, bending ? 1 : 1 - Math.exp(-dt * 9))
    this.heatNow += ((bending ? .75 + .35 * city.heat : view.near > .5 && !view.done1 ? .32 : .12) - this.heatNow) * Math.min(1, dt * 8)
    // Dot steps along the bench to keep up.
    this.step += (THREE.MathUtils.clamp(this.tip.x * .8 + .10, -.55, .75) - this.step) * (1 - Math.exp(-dt * 4))
    dot.root.position.set(this.step, 0, -.80)
    dot.leanTo = bending ? .34 + (.2 - y) * .10 : view.pose === 'switch' ? .10 : view.near > .5 ? .24 : .04
    if (view.look) dot.look.copy(view.look); else dot.look.copy(this.tip).add(g)
    const right = dot.arms[0], left = dot.arms[1]
    // The torch hand keeps the nozzle a hand's length off the glass, on the shoulder side.
    w.set(this.step - .10, 1.80, -.34).sub(this.tip).normalize()
    const grip = v.copy(this.tip).addScaledVector(w, .47)
    if (view.pose === 'wave') grip.set(this.step - .45, 1.95 + Math.sin(dot.t * 7) * .04, -.45)
    right.target.copy(grip).add(g)
    right.grip.setFromUnitVectors(X_AXIS, v2.copy(w).applyQuaternion(this.q ??= new THREE.Quaternion()))
    // The other hand steadies the near end of the tube, or rests on the frame.
    if (bending && city.dots > 4 && city.raw_x[0] * SCALE > this.tip.x + .26) this.local(THREE.MathUtils.clamp(city.raw_x[0], this.step / SCALE - .3, this.step / SCALE + 1.4), Math.max(city.raw_y[0], .2), v, .06); else if (view.pose === 'switch') v.set(this.step + .42, 1.42, -.30); else this.local((this.step + .34) / SCALE, 1.36, v, .06)
    left.target.copy(v).add(g)
    dot.update(dt)
    // Hang the torch in the glove, pointing at the glass.
    right.wrist.updateWorldMatrix(true, false)
    v.set(0, -.082, .030).applyMatrix4(right.wrist.matrixWorld).sub(g)
    this.wand.position.copy(v)
    w.copy(this.tip).sub(v); const gap = w.length(); w.normalize()
    this.wand.quaternion.setFromUnitVectors(DOWN, w)
    const f = this.flame.material.uniforms; f.uFrom.value.copy(v).addScaledVector(w, .40).add(g); f.uTo.value.copy(gap > .42 ? this.tip : v.addScaledVector(w, .52)).add(g); f.uForce.value = this.heatNow
    const flick = 1 + Math.sin(dot.t * 23) * .05 + Math.sin(dot.t * 37) * .04
    this.lamp.uFlame.value.set(g.x + this.tip.x, g.y + this.tip.y + .05, g.z + this.tip.z + .16, this.heatNow * .16 * flick)
    // What the bench adds to the street's light.
    lights.add(g.x + .62, g.y + 2.4, g.z + .3, 8, 1.5, .92, .46, 1.5)
    lights.add(g.x + this.tip.x, g.y + this.tip.y + .2, g.z + .3, 3.5, .5 * this.heatNow, .24 * this.heatNow, .15 * this.heatNow, .8)
    for (const u of [-3, 0, 3]) lights.add(g.x + u, g.y + 2.4, g.z - 1.9, 6, .8, .44, .2, 1.5)
  }
}
const X_AXIS = new THREE.Vector3(1, 0, 0), DOWN = new THREE.Vector3(0, -1, 0), v2 = new THREE.Vector3()
