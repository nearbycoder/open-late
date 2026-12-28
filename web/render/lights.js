// The light field. Every sign, lantern, lamp and flame is drawn as a soft square into a
// small atlas; each texel marches towards the light through the map of building heights, so
// one street's pink never leaks through a roof into the next.
import * as THREE from 'three'
import * as G from './glsl.js'

export const MAX_LIGHTS = 160
const vertex = /* glsl */`
in vec3 position;
in vec4 aPos;      // xyz, radius
in vec4 aColor;    // rgb, softness
uniform vec4 uField; uniform vec3 uSlices;
out vec3 vWorld; flat out vec4 vPos; flat out vec4 vColor;
void main() {
  // Three copies of each quad, one per slice.
  int slice = gl_InstanceID % 3;
  float y = slice == 0 ? uSlices.x : slice == 1 ? uSlices.y : uSlices.z;
  vec2 xz = aPos.xz + position.xy * aPos.w;
  vWorld = vec3(xz.x, y, xz.y);
  vPos = aPos; vColor = aColor;
  vec2 uv = clamp((xz - uField.xy) * uField.zw, 0., 1.);
  vWorld.xz = uv / uField.zw + uField.xy;
  uv.y = (uv.y + float(slice)) / 3.;
  gl_Position = vec4(uv * 2. - 1., 0., 1.);
}`
const fragment = /* glsl */`
precision highp float;
in vec3 vWorld; flat in vec4 vPos; flat in vec4 vColor;
uniform sampler2D uHeights; uniform vec4 uHeightMap; uniform int uSteps;
layout(location = 0) out vec4 oA; layout(location = 1) out vec4 oB;
void main() {
  vec3 l = vPos.xyz - vWorld;
  float d2 = dot(l, l), r = vPos.w;
  float edge = clamp(1. - d2 / max(r * r, 1e-4), 0., 1.);
  if (edge <= 0.) discard;
  float seen = 1.;
  for (int i = 1; i <= uSteps; i++) {
    float t = (float(i) - .5) / float(uSteps);
    vec3 p = vWorld + l * t;
    float top = texture(uHeights, (p.xz - uHeightMap.xy) * uHeightMap.zw).r * 20.;
    seen *= 1. - ramp(-.4, .5, top - p.y) * .8;
  }
  float fall = edge * edge / max(vColor.w + d2, 1e-3);
  vec3 c = vColor.rgb * fall * seen * 1.9;
  oA = vec4(c, 1.);
  oB = vec4(l / root(d2 + .01) * dot(c, vec3(.35, .5, .15)), 1.);
}`

export class LightField {
  constructor(renderer, tile, quality) {
    this.renderer = renderer
    this.tile = tile
    this.uniforms = {
      uFieldA: { value: null }, uFieldB: { value: null }, uField: { value: new THREE.Vector4() },
      uSlices: { value: new THREE.Vector3(.9, 4.2, 9) }
    }
    this.data = new Float32Array(MAX_LIGHTS * 3 * 8)
    const g = new THREE.InstancedBufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3))
    g.setIndex([0, 1, 2, 0, 2, 3])
    this.buffer = new THREE.InstancedInterleavedBuffer(this.data, 8)
    this.buffer.setUsage(THREE.DynamicDrawUsage)
    g.setAttribute('aPos', new THREE.InterleavedBufferAttribute(this.buffer, 4, 0))
    g.setAttribute('aColor', new THREE.InterleavedBufferAttribute(this.buffer, 4, 4))
    this.material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3, vertexShader: G.sure + 'precision highp float;' + vertex, fragmentShader: G.sure + fragment,
      uniforms: { uField: this.uniforms.uField, uSlices: this.uniforms.uSlices, uHeights: { value: null }, uHeightMap: { value: new THREE.Vector4() }, uSteps: { value: quality.fieldSteps } },
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, depthTest: false, depthWrite: false, side: THREE.DoubleSide, transparent: true
    })
    this.mesh = new THREE.Mesh(g, this.material)
    this.mesh.frustumCulled = false
    this.scene = new THREE.Scene()
    this.scene.add(this.mesh)
    this.camera = new THREE.Camera()
    this.count = 0
    this.texels = quality.fieldTexels
  }
  // Fits the field round a street plan, given its map of roof heights.
  fit({ texture, x, z, wide, tall }) {
    const t = this.tile
    this.uniforms.uField.value.set(x, z, 1 / wide, 1 / tall)
    this.material.uniforms.uHeights.value = texture
    this.material.uniforms.uHeightMap.value.set(x, z, 1 / wide, 1 / tall)
    this.target?.dispose()
    this.target = new THREE.WebGLRenderTarget(Math.round(wide / t * this.texels), Math.round(tall / t * this.texels) * 3, {
      count: 2, type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false
    })
    this.uniforms.uFieldA.value = this.target.textures[0]
    this.uniforms.uFieldB.value = this.target.textures[1]
  }
  begin() { this.count = 0; this.dim ??= 1 }
  add(x, y, z, radius, r, g, b, soft = 3) {
    if (this.count >= MAX_LIGHTS || r + g + b < .004) return
    for (let k = 0; k < 3; k++) {
      const i = (this.count * 3 + k) * 8, d = this.data
      d[i] = x; d[i + 1] = y; d[i + 2] = z; d[i + 3] = radius
      d[i + 4] = r * this.dim; d[i + 5] = g * this.dim; d[i + 6] = b * this.dim; d[i + 7] = soft
    }
    this.count++
  }
  render() {
    const r = this.renderer, old = r.getRenderTarget(), auto = r.autoClear
    this.mesh.geometry.instanceCount = this.count * 3
    this.buffer.clearUpdateRanges()
    this.buffer.addUpdateRange(0, this.count * 24)
    this.buffer.needsUpdate = true
    r.setRenderTarget(this.target)
    r.setClearColor(0, 0)
    r.autoClear = true
    r.render(this.scene, this.camera)
    r.autoClear = auto
    r.setRenderTarget(old)
  }
}
