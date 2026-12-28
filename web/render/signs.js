// Every tube in the city in one draw call. The outlines live in a texture; the vertex shader
// bends a straight glass rod along whichever one its instance asks for.
import * as THREE from 'three'
import * as G from './glsl.js'
import { tubeLook } from './materials.js'
import { gasColor } from './street.js'
import { constants as K } from '../layout.js'

const RINGS = 96, SIDES = 8, MAX = 190
const tubeVertex = /* glsl */`
uniform highp sampler2D uStrokes;
vec2 dotAt(float row, float i) { i = clamp(i, 0., 63.); float lo = floor(i); vec2 a = texelFetch(uStrokes, ivec2(int(lo), int(row)), 0).xy, b = texelFetch(uStrokes, ivec2(int(min(lo + 1., 63.)), int(row)), 0).xy; return mix(a, b, i - lo); }
void bendTube(float row, float along, float turn, float radius, float offset, out vec3 p, out vec3 n) {
  float i = along * 63.;
  vec2 a = dotAt(row, i - .8), b = dotAt(row, i + .8), c = dotAt(row, i);
  c = c * .5 + (a + b) * .25;
  vec2 t = unit(b - a + 1e-6); vec2 s = vec2(-t.y, t.x);
  n = vec3(s * cos(turn), sin(turn));
  // Closed at both ends.
  p = vec3(c + s * offset, 0.) + n * radius * step(.001, along) * step(along, .999);
}`
export function rod() {
  const p = [], ix = []
  for (let i = 0; i <= RINGS; i++) for (let j = 0; j < SIDES; j++) p.push(i / RINGS, j / SIDES * Math.PI * 2, 0)
  for (let i = 0; i < RINGS; i++) for (let j = 0; j < SIDES; j++) { const a = i * SIDES + j, b = i * SIDES + (j + 1) % SIDES; ix.push(a, b, a + SIDES, b, b + SIDES, a + SIDES) }
  return [new Float32Array(p), ix]
}
export class Signs {
  constructor(shared) {
    this.strokes = new THREE.DataTexture(new Float32Array(64 * 66 * 2), 64, 66, THREE.RGFormat, THREE.FloatType)
    this.strokes.needsUpdate = true
    const [p, ix] = rod(), g = this.geometry = new THREE.InstancedBufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(p, 3))
    g.setIndex(ix)
    const attr = (name, n) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * n), n); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(name, a); return a }
    this.where = attr('aWhere', 4)   // xyz, scale
    this.what = attr('aWhat', 4)     // stroke row, lit, outline offset, tube radius
    this.gas = attr('aGas', 4)       // colour, second-sign tilt
    this.material = new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, uniforms: { ...shared, uStrokes: { value: this.strokes } },
      vertexShader: G.sure + tubeVertex + /* glsl */`
        in vec4 aWhere, aWhat, aGas; out vec3 vP, vN; flat out vec3 vGas; out float vLit; out float vAlong;
        void main() {
          vec3 p, n; bendTube(aWhat.x, position.x, position.y, aWhat.w / max(aWhere.w, 1e-3), aWhat.z, p, n);
          // The last stretch at each end is painted black where the electrodes sit.
          float tip = min(position.x, 1. - position.x) * 63.;
          vLit = aWhat.y * ramp(.25, .8, tip);
          p *= aWhere.w; float s = sin(aGas.w), c = cos(aGas.w); p.xz = vec2(p.x * c + p.z * s, -p.x * s + p.z * c); n.xz = vec2(n.x * c + n.z * s, -n.x * s + n.z * c);
          vec4 w = modelMatrix * vec4(p + aWhere.xyz, 1.); vP = w.xyz; vN = n; vGas = aGas.rgb; vAlong = position.x;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: G.sure + 'precision highp float;' + G.noise + G.field + G.sky + tubeLook + /* glsl */`
        in vec3 vP, vN; flat in vec3 vGas; in float vLit; in float vAlong; out vec4 o; uniform float uClip;
        void main() { if (uClip > .5 && vP.y < 0.) discard; vec3 v = unit(cameraPosition - vP), n = unit(vN), rgb, dir; readField(vP + v, rgb, dir); o = vec4(fogged(tube(n, v, vGas, vLit, rgb), vP), 1.); }`
    })
    this.mesh = new THREE.Mesh(g, this.material)
    this.mesh.frustumCulled = false
    // Halcyon's boards: flat, white, and too bright.
    this.boards = new THREE.InstancedMesh(new THREE.PlaneGeometry(5.7, 3.8), new THREE.ShaderMaterial({
      glslVersion: THREE.GLSL3, uniforms: shared,
      vertexShader: G.sure + 'in vec3 instanceColorX; out vec3 vP; out vec2 vU; flat out float vG; void main() { vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.); vP = w.xyz; vU = uv; vG = instanceColorX.x; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: G.sure + 'precision highp float;' + G.noise + G.field + G.sky + 'in vec3 vP; in vec2 vU; flat in float vG; out vec4 o; void main() { float bar = .97 + .03 * step(.5, fract(vU.y * 60.)); vec2 e = ramp(vec2(0.), vec2(.02), vU) * ramp(vec2(0.), vec2(.02), 1. - vU); vec3 c = vec3(.80, .93, 1.12) * 1.9 * vG * bar * (.75 + .25 * vU.y) + vec3(.03, .035, .05); o = vec4(fogged(c * mix(.3, 1., e.x * e.y), vP), 1.); }'
    }), 8)
    this.grip = new THREE.InstancedBufferAttribute(new Float32Array(24), 3)
    this.boards.geometry.setAttribute('instanceColorX', this.grip)
    this.boards.count = 0
    this.boards.frustumCulled = false
    this.group = new THREE.Group()
    this.group.add(this.mesh, this.boards)
    this.tubes = 0
  }
  // Copies the outlines across whenever one has changed.
  syncStrokes(city) {
    this.strokes.image.data.set(city.strokes)
    this.strokes.needsUpdate = true
  }
  begin() { this.tubes = 0; this.boardCount = 0 }
  // One sign: up to three nested outlines, and the light it throws.
  put(row, x, y, z, scale, gas, lit, layers, tilt = 0, thick = 1) {
    const col = typeof gas === 'number' ? gasColor(gas) : gas
    for (let k = 0; k < layers && this.tubes < MAX; k++) {
      const i = this.tubes++
      this.where.setXYZW(i, x, y, z, scale)
      this.what.setXYZW(i, row, lit, k * .062 * (k === 2 ? -1 : 1) / (k === 2 ? 2 : 1) * (k === 2 ? 2 : 1), (k ? .055 : .085) * thick)
      this.gas.setXYZW(i, col[0], col[1], col[2], tilt)
    }
  }
  update(city, street, lights, look) {
    this.begin()
    const layers = look.layers, big = look.big
    for (const s of street.shops) {
      const sign = city.signs[s.h], hook = city.hooks[s.h]
      if (!sign.on || look.hide === s.h) continue
      const [x, y, z] = s.sign
      if (hook.kind === K.BOARD) {
        const i = this.boardCount++, g = sign.lit
        this.boards.setMatrixAt(i, new THREE.Matrix4().setPosition(x, y, z))
        this.grip.setXYZ(i, g, g, g)
        lights.add(x, y - .5, z + 2, 19, 22 * g, 26 * g, 32 * g, 6)
        continue
      }
      const scale = (s.size ?? (s.post ? 2.1 : s.theatre ? 3.4 : 2.9)) * big
      let lit = sign.lit * look.wake(s.h, sign)
      // Chasing signs swell in turn: a slow swell, never a strobe.
      if (look.chase) lit *= look.chase(s.h, city)
      const lift = big > 1 ? (big - 1) * scale * .28 : 0
      this.put(s.h, x, y + lift, z, scale, sign.gas, lit, s.post ? Math.min(layers, 2) : layers)
      const c = gasColor(sign.gas), gold = sign.gas === K.GOLD || sign.gas === K.EMBER || sign.gas === K.TIDE || sign.gas === K.VIOLET, k = (gold ? 1 : 1 - city.fog * .45) * lit * (s.post ? 15 : 21) * (big > 1 ? 1.9 : 1)
      lights.add(x, y + lift, z + .9, (s.post ? 13 : 16) * (big > 1 ? 1.35 : 1), c[0] * k, c[1] * k, c[2] * k, 3)
    }
    this.finish()
  }
  finish() {
    this.geometry.instanceCount = this.tubes
    for (const a of [this.where, this.what, this.gas, this.grip]) a.needsUpdate = true
    this.boards.count = this.boardCount
    this.boards.instanceMatrix.needsUpdate = true
  }
}
export { tubeVertex }
