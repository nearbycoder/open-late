// Small moving things: rain, sparks and coins, the rings round empty hooks, the arcs of a
// chase, and the light that shows how far a sign can be seen.
import * as THREE from 'three'
import * as G from './glsl.js'
import { gasColor } from './street.js'
import { WANTS } from './folk.js'
import { TILE } from './engine.js'
import { constants as K } from '../layout.js'

const W = K.W
const card = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g }
const attribute = (g, name, n, size) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * size), size); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(name, a); return a }

export class Rain {
  constructor(shared, count) {
    const g = card(), seed = new Float32Array(count * 4)
    for (let i = 0; i < count * 4; i++) seed[i] = Math.random()
    g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 4))
    g.instanceCount = count
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { ...shared, uCentre: { value: new THREE.Vector3() }, uSpan: { value: 40 } },
      vertexShader: G.sure + 'precision highp float;' + G.field + /* glsl */`in vec4 aSeed; uniform vec3 uCentre; uniform float uSpan, uTime, uRain; out vec2 vU; out vec3 vC;
        void main() { float on = step(aSeed.w, .12 + uRain); vec3 p; p.xz = uCentre.xz + (fract(aSeed.xy + uCentre.xz / uSpan * -1.) - .5) * uSpan; float fall = fract(aSeed.z - uTime * (1.25 + aSeed.w * .4)); p.y = fall * 17.; p.x += p.y * .06;
          vec3 rgb, dir; readField(p, rgb, dir); vC = rgb * .16 + vec3(.040, .042, .065); vec3 side = unit(cross(vec3(.06, 1., 0.), cameraPosition - p));
          float far = distance(cameraPosition, p); vec3 w = p + side * position.x * (.0035 + far * .00042) + vec3(.06, 1., 0.) * position.y * (.42 + aSeed.w * .3); vU = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); gl_Position.z += (1. - on) * 1e6; }`,
      fragmentShader: G.sure + 'in vec2 vU; in vec3 vC; out vec4 o; void main() { o = vec4(vC * max(0., 1. - abs(vU.y)) * max(0., 1. - abs(vU.x)) * 1.5, 1.); }' }))
    this.mesh.frustumCulled = false
  }
  update(centre, distance) { this.mesh.material.uniforms.uCentre.value.copy(centre); this.mesh.material.uniforms.uSpan.value = Math.max(12, Math.min(95, distance * 1.25)) }
}

// Sparks, coins and puffs. Kept on the processor; there are never more than a few hundred.
export class Sparks {
  constructor(shared, max = 420) {
    this.max = max
    this.list = []
    const g = this.g = card()
    this.where = attribute(g, 'aWhere', max, 4); this.what = attribute(g, 'aWhat', max, 4); this.go = attribute(g, 'aGo', max, 4)
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: shared,
      vertexShader: G.sure + `in vec4 aWhere, aWhat, aGo; out vec2 vU; out vec4 vC; flat out float vK; void main() { vec3 p = aWhere.xyz; vec3 up = aGo.xyz * aGo.w; vec3 e = unit(cameraPosition - p); vec3 a = length(up) > .001 ? up : vec3(0., aWhere.w, 0.); vec3 s = unit(cross(a, e)) * aWhere.w; if (length(up) <= .001) a = unit(cross(e, s)) * aWhere.w; vU = position.xy; vC = aWhat; vK = length(up); gl_Position = projectionMatrix * viewMatrix * vec4(p + s * position.x + a * position.y, 1.); }`,
      fragmentShader: G.sure + `in vec2 vU; in vec4 vC; flat in float vK; out vec4 o; void main() { float r = length(vU); float a = vC.a > 1.5 ? ramp(1., .8, r) * (.55 + .45 * ramp(.62, .74, r)) : ramp(1., 0., r); o = vec4(vC.rgb * a * a, 1.); }` }))
    this.mesh.frustumCulled = false
  }
  add(o) { if (this.list.length >= this.max) this.list.shift(); this.list.push({ life: 1, age: 0, g: -6, drag: .5, size: .03, streak: 0, coin: 0, ...o }) }
  burst(x, y, z, n, rgb, speed = 2.4, o = {}) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, e = Math.random() * 1.6 - .3, v = speed * (.4 + Math.random()); this.add({ x, y, z, vx: Math.cos(a) * Math.cos(e) * v, vy: Math.sin(e) * v + speed * .4, vz: Math.sin(a) * Math.cos(e) * v, rgb, life: .35 + Math.random() * .5, streak: .025, ...o }) } }
  update(dt) {
    let n = 0
    this.list = this.list.filter(p => (p.age += dt) < p.life)
    for (const p of this.list) {
      p.vy += p.g * dt; const k = Math.exp(-dt * p.drag); p.vx *= k; p.vy *= k; p.vz *= k
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt
      if (p.y < .05 && p.g < 0) { p.y = .05; p.vy *= -.35 }
      const f = 1 - p.age / p.life, fade = Math.min(1, f * 2.2)
      this.where.setXYZW(n, p.x, p.y, p.z, p.size); this.what.setXYZW(n, p.rgb[0] * fade, p.rgb[1] * fade, p.rgb[2] * fade, p.coin ? 2 : 1); this.go.setXYZW(n, p.vx, p.vy, p.vz, p.streak); n++
    }
    this.g.instanceCount = n
    for (const a of [this.where, this.what, this.go]) a.needsUpdate = true
  }
}

// Rings on hooks. Always visible through walls, because a choice you can't see isn't one.
export class Markers {
  constructor(shared) {
    const g = this.g = card(), n = K.HOOKS + 4
    this.where = attribute(g, 'aWhere', n, 4); this.what = attribute(g, 'aWhat', n, 4)
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthTest: false, depthWrite: false, uniforms: { uTime: shared.uTime },
      vertexShader: G.sure + 'in vec4 aWhere, aWhat; out vec2 vU; out vec4 vC; void main() { vU = position.xy; vC = aWhat; vec4 v = viewMatrix * vec4(aWhere.xyz, 1.); v.xy += position.xy * aWhere.w; gl_Position = projectionMatrix * v; }',
      fragmentShader: G.sure + `in vec2 vU; in vec4 vC; out vec4 o; uniform float uTime; void main() { float r = length(vU), a = angle(vU.y, vU.x), k = vC.a, w = fwidth(r) * 1.4, ring = 0., fill = 0.;
        if (k < 1.5) { ring = ramp(w, 0., abs(r - .62)) * step(.42, abs(fract(a * 1.9098593 + uTime * .08) - .5) + .18); fill = ramp(.62, .0, r) * .10; }         // free
        else if (k < 2.5) { float p = fract(uTime * .6); ring = ramp(w * 1.6, 0., abs(r - .62)) + ramp(w * 2., 0., abs(r - .62 - p * .34)) * (1. - p); fill = ramp(.62, 0., r) * .22; } // the best of them
        else { float c = abs(abs(fract(a / 1.5708) - .5) - .0); ring = ramp(w * 1.8, 0., abs(r - .78)) * step(.24, c); fill = ramp(.12, .0, abs(r - .7)) * .08; }              // chosen
        o = vec4(vC.rgb, clamp(ring + fill, 0., 1.)); }` }))
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 20
  }
  begin() { this.n = 0 }
  put(x, y, z, size, rgb, kind) { const i = this.n++; this.where.setXYZW(i, x, y, z, size); this.what.setXYZW(i, ...rgb, kind) }
  // They belong to the street: seen from the bench they'd hang behind Dot's head.
  end(near) { this.g.instanceCount = near > .5 ? 0 : this.n; this.where.needsUpdate = this.what.needsUpdate = true }
}

// The wire between two signs in a chase, with a swell of light going down it.
export class Wires {
  constructor(shared) {
    const S = 28, g = this.g = new THREE.InstancedBufferGeometry(), p = [], id = []
    for (let i = 0; i <= S; i++) { p.push(i / S, -1, 0, i / S, 1, 0); if (i < S) { const a = i * 2; id.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setIndex(id)
    this.from = attribute(g, 'aFrom', K.HOOKS + 1, 4); this.to = attribute(g, 'aTo', K.HOOKS + 1, 4); this.tint = attribute(g, 'aTint', K.HOOKS + 1, 4)
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uTime: shared.uTime, uShow: { value: 1 } },
      vertexShader: G.sure + 'in vec4 aFrom, aTo, aTint; out vec2 vU; out vec4 vC; uniform float uShow; vec3 at(float t) { vec3 m = (aFrom.xyz + aTo.xyz) * .5; m.y = min(aFrom.y, aTo.y) - 1.2 + max(aFrom.y, aTo.y) * .25; m.y = max(m.y, 3.4); return mix(mix(aFrom.xyz, m, t), mix(m, aTo.xyz, t), t); } void main() { float t = position.x; vec3 p = at(t), d = at(min(1., t + .02)) - at(max(0., t - .02)); vec3 s = unit(cross(d, cameraPosition - p)); float w = mix(.035, .10, uShow); vU = position.xy; vC = aTint; gl_Position = projectionMatrix * viewMatrix * vec4(p + s * position.y * w, 1.); }',
      fragmentShader: G.sure + 'in vec2 vU; in vec4 vC; out vec4 o; uniform float uTime, uShow; void main() { float d = abs(vU.y), p = fract(vU.x * 1. - vC.a); float swell = ramp(.30, .0, min(p, 1. - p)); float arrow = ramp(.2, .0, abs(fract(vU.x * 5. - uTime * .5) - .5 + d * .25)) * uShow; o = vec4(vC.rgb * (.35 + swell * 1.8 + arrow * 1.2), max(0., 1. - d * d) * mix(.45, .95, max(uShow, swell))); }' }))
    this.mesh.frustumCulled = false
  }
  // `chain`: the chase being looked at, nothing in particular ([]), or all of them (null).
  update(city, street, chain, extra) {
    let n = 0
    const show = !chain || chain.length > 1
    const spot = h => street.shops.find(s => s.h === h)?.sign, add = (a, b, gas, phase) => { this.from.setXYZW(n, ...a, 0); this.to.setXYZW(n, ...b, 0); const c = gasColor(gas); this.tint.setXYZW(n, ...c.map(v => .15 + v), phase); n++ }
    for (let h = 0; h < city.hook_count; h++) { const l = city.signs[h].link; if (city.signs[h].on && l && (!chain || chain.length < 2 || chain.includes(h))) add(spot(h), spot(l - 1), city.signs[l - 1].gas, city.pulse % 1) }
    if (extra) add(spot(extra[0]), spot(extra[1]), city.signs[extra[1]].gas, city.pulse % 1)
    this.g.instanceCount = n
    this.mesh.material.uniforms.uShow.value += ((show ? 1 : 0) - this.mesh.material.uniforms.uShow.value) * .12
    for (const a of [this.from, this.to, this.tint]) a.needsUpdate = true
  }
}

// How far a sign can be seen from. One byte a tile for the steps left, one for strength.
export class Reach {
  constructor(ground) {
    this.ground = ground.uniforms
    this.data = new Uint8Array(W * K.H * 4)
    this.texture = new THREE.DataTexture(this.data, W, K.H, THREE.RGBAFormat, THREE.UnsignedByteType)
    this.texture.magFilter = this.texture.minFilter = THREE.LinearFilter
    this.ground.uPaths.value = this.texture
    this.goal = 0
    this.key = ''
  }
  show(city, hook, reach, gas) {
    if (hook === null) { this.goal = 0; return }
    this.goal = 1
    const c = gasColor(gas); this.ground.uPathTint.value.set(...c)
    const key = `${hook} ${reach.toFixed(1)} ${city.district} ${city.mode}`
    if (key === this.key) return
    this.key = key
    const d = this.data, at = hook * W * K.H, steps = city.steps
    for (let i = 0; i < W * K.H; i++) { const s = steps[at + i], far = s < 250; d[i * 4] = far ? Math.min(255, s * 8) : 0; d[i * 4 + 1] = far && s <= reach ? 255 * (.35 + .65 * (1 - s / (reach + 1))) : 0 }
    // Give walls their neighbours' steps, so the bands don't bend at the kerb.
    for (let i = 0; i < W * K.H; i++) if (steps[at + i] >= 250) { let n = 0, sum = 0; for (const j of [i - 1, i + 1, i - W, i + W]) if (j >= 0 && j < W * K.H && steps[at + j] < 250) { sum += steps[at + j]; n++ } d[i * 4] = n ? Math.min(255, sum / n * 8) : 0; if (n) d[i * 4 + 1] = Math.max(...[i - 1, i + 1, i - W, i + W].map(j => steps[at + j] < 250 ? d[j * 4 + 1] : 0)) * .8 }
    this.texture.needsUpdate = true
  }
  update(dt) { const u = this.ground.uPathOn; u.value += (this.goal - u.value) * Math.min(1, dt * 8) }
}

// A picture over each head, for anyone who would rather not rely on umbrella colours.
export class Wishes {
  constructor(shared, folk) {
    const g = this.g = card()
    g.setAttribute('aSpot', folk.spot); g.setAttribute('aKind', folk.kind); g.setAttribute('aMood', folk.mood)
    this.folk = folk
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, uniforms: shared,
      vertexShader: G.sure + `in vec4 aSpot, aKind, aMood; out vec2 vU; flat out float vW; flat out vec3 vC; const vec3 C[3] = vec3[3](${WANTS.map(c => `vec3(${c.join(',')})`)}); void main() { vU = position.xy; vW = aKind.y; vC = C[int(aKind.y)]; vec4 v = viewMatrix * vec4(aSpot.x, 3.45 + aMood.w, aSpot.y, 1.); v.xy += position.xy * .52; gl_Position = projectionMatrix * v; }`,
      fragmentShader: G.sure + `in vec2 vU; flat in float vW; flat in vec3 vC; out vec4 o; void main() { vec2 p = vU * 1.25; float d; if (vW < .5) { d = max(length(p - vec2(0., .25)) - .75, p.y - .25); d = min(d, max(abs(p.x + p.y * .3 - .35) - .07, abs(p.y - .5) - .35)); } else if (vW < 1.5) { float a = angle(p.x, p.y), k = 6.2832 / 5.; a = mod(a + k * .5, k) - k * .5; vec2 q = length(p) * vec2(sin(abs(a)), cos(a)); vec2 e = vec2(.18, .25) - vec2(0., .85); d = (e.y * (q.x) - e.x * (q.y - .85)) / length(e); } else { d = max(length(p) - .8, .62 - length(p - vec2(.38, .18))); }
        float w = fwidth(d); float a = ramp(w, -w, d - .12); float i = ramp(w, -w, d); o = vec4(mix(vec3(.02, .01, .03), vC * 1.3 + .12, i), a * .95); }` }))
    this.mesh.frustumCulled = false; this.mesh.visible = false
  }
  update() { this.g.instanceCount = this.folk.count }
}
void TILE
