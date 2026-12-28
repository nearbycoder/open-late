// Owns the WebGL renderer and the order of passes: light field, shadow, mirror, scene,
// fog, bloom, and the final grade.
import * as THREE from 'three'
import { LightField } from './lights.js'
import * as G from './glsl.js'

export const TILE = 6
export const TIERS = {
  low: { name: 'low', scale: .8, maxPixels: 1.0e6, msaa: 0, mirror: .34, fieldTexels: 3, fieldSteps: 6, fogSteps: 0, bloom: 4, rain: 500, shadow: 1024, ao: false, folkDetail: 0 },
  medium: { name: 'medium', scale: 1, maxPixels: 2.1e6, msaa: 2, mirror: .5, fieldTexels: 4, fieldSteps: 9, fogSteps: 10, bloom: 5, rain: 1400, shadow: 2048, ao: false, folkDetail: 1 },
  high: { name: 'high', scale: 1.5, maxPixels: 4.6e6, msaa: 4, mirror: .6, fieldTexels: 5, fieldSteps: 12, fogSteps: 18, bloom: 6, rain: 2600, shadow: 4096, ao: true, folkDetail: 1 }
}
const quad = /* glsl */`in vec3 position; out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`
const half = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false }

// These passes are smaller than the picture, so their pixels land on the corner between four depths.
// Which of the four gets read must not be left to rounding: that draws stripes on flat ground.
const texel = /* glsl */`vec2 texel(sampler2D t, vec2 u) { vec2 s = vec2(textureSize(t, 0)); return (floor(u * s + .25) + .5) / s; }`
export class Engine {
  constructor(canvas, tier) {
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false, preserveDrawingBuffer: false })
    if (!gl) throw new Error('webgl2')
    this.renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: false })
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace
    this.renderer.toneMapping = THREE.NoToneMapping
    this.renderer.autoClear = true
    this.renderer.info.autoReset = false
    this.floatTargets = !!gl.getExtension('EXT_color_buffer_float') || !!gl.getExtension('EXT_color_buffer_half_float')
    this.canvas = canvas
    this.scene = new THREE.Scene()
    this.scene.matrixWorldAutoUpdate = true
    this.camera = new THREE.PerspectiveCamera(34, 1, .3, 420)
    this.mirrorCamera = new THREE.PerspectiveCamera()
    this.shadowCamera = new THREE.OrthographicCamera(-60, 60, 60, -60, 1, 260)
    this.tier = tier
    this.field = new LightField(this.renderer, TILE, tier)
    // Uniforms every material in the scene shares.
    this.shared = {
      ...this.field.uniforms,
      uTime: { value: 0 }, uRain: { value: .25 }, uWet: { value: 1 },
      uSunDir: { value: new THREE.Vector3(-.4, .8, .3).normalize() }, uSunColor: { value: new THREE.Color(.20, .19, .36) },
      uAwake: { value: 0 },
      uSkyUp: { value: new THREE.Color(.13, .095, .22) }, uSkyDown: { value: new THREE.Color(.055, .034, .085) },
      uFogColor: { value: new THREE.Color(.060, .030, .092) }, uFogDensity: { value: .0055 }, uSunHaze: { value: new THREE.Color(0, 0, 0) }, uFogTop: { value: 13 },
      uShadow: { value: null }, uShadowMatrix: { value: new THREE.Matrix4() }, uShadowOn: { value: 0 },
      uMirror: { value: null }, uMirrorMatrix: { value: new THREE.Matrix4() }, uScreen: { value: new THREE.Vector2(1, 1) },
      uAlbedo: { value: null }, uNormal: { value: null }, uClip: { value: 0 }
    }
    this.mirrorHidden = []
    this.shadowDirty = true
    this.exposure = 1.5
    this.flash = 0
    this.passScene = new THREE.Scene()
    this.passCamera = new THREE.Camera()
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3))
    this.passMesh = new THREE.Mesh(g)
    this.passMesh.frustumCulled = false
    this.passScene.add(this.passMesh)
    this.build()
  }
  pass(fragment, uniforms, extra = {}) {
    return new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: G.sure + 'precision highp float;' + quad, fragmentShader: G.sure + 'precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 o;' + fragment, uniforms, depthTest: false, depthWrite: false, ...extra })
  }
  run(material, target) {
    this.passMesh.material = material
    this.renderer.setRenderTarget(target)
    this.renderer.render(this.passScene, this.passCamera)
  }
  build() {
    this.down = this.pass(/* glsl */`
      uniform sampler2D uTex; uniform vec2 uPx; uniform float uFirst;
      vec3 get(vec2 u) { vec3 c = min(texture(uTex, u).rgb, vec3(24.)); if (uFirst > .5) { float l = max(c.r, max(c.g, c.b)); c *= ramp(.55, 1.7, l); } return c; }
      void main() {
        vec3 c = get(vUv) * 4.;
        c += get(vUv + uPx * vec2(-1, -1)) + get(vUv + uPx * vec2(1, -1)) + get(vUv + uPx * vec2(-1, 1)) + get(vUv + uPx);
        c += (get(vUv + uPx * vec2(-2, 0)) + get(vUv + uPx * vec2(2, 0)) + get(vUv + uPx * vec2(0, 2)) + get(vUv + uPx * vec2(0, -2))) * .5;
        o = vec4(c / 10., 1.);
      }`, { uTex: { value: null }, uPx: { value: new THREE.Vector2() }, uFirst: { value: 0 } })
    this.up = this.pass(/* glsl */`
      uniform sampler2D uTex; uniform vec2 uPx; uniform float uGain;
      void main() {
        vec3 c = texture(uTex, vUv).rgb * 4.;
        c += (texture(uTex, vUv + uPx * vec2(1, 0)).rgb + texture(uTex, vUv - uPx * vec2(1, 0)).rgb + texture(uTex, vUv + uPx * vec2(0, 1)).rgb + texture(uTex, vUv - uPx * vec2(0, 1)).rgb) * 2.;
        c += texture(uTex, vUv + uPx).rgb + texture(uTex, vUv - uPx).rgb + texture(uTex, vUv + uPx * vec2(1, -1)).rgb + texture(uTex, vUv + uPx * vec2(-1, 1)).rgb;
        o = vec4(c / 16. * uGain, 1.);
      }`, { uTex: { value: null }, uPx: { value: new THREE.Vector2() }, uGain: { value: 1 } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true })
    // Fog marches from the eye to whatever is there, reading the light field as it goes.
    this.fog = this.pass(G.noise + G.field + texel + /* glsl */`
      uniform sampler2D uDepth; uniform mat4 uUnproject; uniform vec3 uEye; uniform float uTime, uThick; uniform int uSteps; uniform vec3 uSkyUp;
      void main() {
        vec2 at = texel(uDepth, vUv); float d = textureLod(uDepth, at, 0.).r;
        vec4 w = uUnproject * vec4(at * 2. - 1., d * 2. - 1., 1.); w /= w.w;
        vec3 ray = w.xyz - uEye; float len = length(ray); ray /= max(len, 1e-3);
        // Start where the ray dips below the top of the fog.
        float top = 11., a = 0., b = len;
        if (uEye.y > top) { if (ray.y > -.01) { o = vec4(0, 0, 0, 1); return; } a = (top - uEye.y) / ray.y; }
        b = min(b, a + 90.); if (a >= b) { o = vec4(0, 0, 0, 1); return; }
        float dt = (b - a) / float(uSteps), t = a + dt * fract(hash21(gl_FragCoord.xy) + uTime * .618);
        vec3 sum = vec3(0.); float pass = 1.;
        for (int i = 0; i < uSteps; i++) {
          vec3 p = uEye + ray * t; vec3 rgb, dir; readField(p, rgb, dir);
          float n = vnoise3(p * .16 + vec3(uTime * .12, -uTime * .03, uTime * .05)) * .7 + vnoise3(p * .5 - uTime * .08) * .3;
          float dens = uThick * ramp(top, 1., p.y) * (.25 + 1.5 * n * n);
          sum += pass * (rgb * .30 + uSkyUp * .4) * dens * dt; pass *= exp(-dens * dt * .55); t += dt;
        }
        o = vec4(sum, pass);
      }`, { ...pick(this.shared, 'uFieldA', 'uFieldB', 'uField', 'uSlices', 'uTime', 'uSkyUp'), uDepth: { value: null }, uUnproject: { value: new THREE.Matrix4() }, uEye: { value: new THREE.Vector3() }, uThick: { value: .026 }, uSteps: { value: this.tier.fogSteps } })
    this.blurFog = this.pass(/* glsl */`uniform sampler2D uTex; uniform vec2 uPx;
      void main() { vec4 c = vec4(0.); float n = 0.; for (int x = -1; x <= 2; x++) for (int y = -1; y <= 2; y++) { c += texture(uTex, vUv + (vec2(x, y) - .5) * uPx); n++; } o = c / n; }`, { uTex: { value: null }, uPx: { value: new THREE.Vector2() } })
    this.aoPass = this.pass(G.noise + texel + /* glsl */`
      uniform sampler2D uDepth; uniform vec2 uPx; uniform vec2 uClipRange; uniform float uSpread;
      float lin(vec2 u) { float z = textureLod(uDepth, u, 0.).r * 2. - 1.; return 2. * uClipRange.x * uClipRange.y / (uClipRange.y + uClipRange.x - z * (uClipRange.y - uClipRange.x)); }
      void main() {
        vec2 at = texel(uDepth, vUv), size = vec2(textureSize(uDepth, 0)); float z = lin(at), occ = 0.; float a = hash21(gl_FragCoord.xy) * 6.283;
        for (int i = 0; i < 10; i++) {
          float r = (float(i) + .6) / 10.; float t = a + float(i) * 2.4;
          vec2 off = vec2(cos(t), sin(t)) * r * uSpread / max(z, 1e-3); off.x *= uPx.x / uPx.y;
          // Whole texels, so the two are exactly opposite. Past the edge of the picture there is nothing to read.
          off = floor(off * size + .5) / size; vec2 far = abs(at - .5) + abs(off); if (max(far.x, far.y) > .5) continue;
          float zz = lin(at + off), z2 = lin(at - off);
          // Compare against the plane through opposite samples, so flat ground stays clean.
          float dz = z - min(zz, z2), lean = z - (zz + z2) * .5;
          occ += ramp(.06, .5, lean) * ramp(3., .6, dz);
        }
        o = vec4(vec3(1. - occ / 10. * 1.5), 1.);
      }`, { uDepth: { value: null }, uPx: { value: new THREE.Vector2() }, uClipRange: { value: new THREE.Vector2() }, uSpread: { value: 1.6 } })
    this.final = this.pass(G.noise + /* glsl */`
      uniform sampler2D uTex, uBloom, uFog, uAo; uniform vec2 uPx; uniform float uExposure, uBloomGain, uTime, uHasFog, uHasAo, uGrain, uVignette, uFade, uWarm; uniform vec3 uLean;
      vec3 aces(vec3 x) {
        x = mat3(.59719, .076, .0284, .35458, .90834, .13383, .04823, .01566, .83777) * x;
        x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .432951) + .238081);
        return clamp(mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * x, 0., 1.);
      }
      void main() {
        vec2 c = vUv - .5;
        vec3 col = texture(uTex, vUv).rgb;
        if (uHasAo > .5) { float l = max(col.r, max(col.g, col.b)); float ao = (texture(uAo, vUv + uPx).r + texture(uAo, vUv - uPx).r + texture(uAo, vUv + uPx * vec2(1, -1)).r + texture(uAo, vUv - uPx * vec2(1, -1)).r) * .25; col *= mix(ao, 1., ramp(.25, 1.2, l)); }
        if (uHasFog > .5) { vec4 f = texture(uFog, vUv); col = col * f.a + f.rgb; }
        col += texture(uBloom, vUv).rgb * uBloomGain;
        col *= uExposure * (1. - uVignette * ramp(.25, .95, length(c * vec2(1.05, 1.15))));
        col = max(mix(vec3(dot(col, vec3(.3, .5, .2))), col, 1.28), 0.);
        col = aces(col);
        col = raise(col, vec3(1. / 2.2));
        // Shadows lean the way the district's air does; highlights stay clean.
        col = mix(col, col * uLean, (1. - ramp(0., .5, dot(col, vec3(.33)))) * (1. - uWarm));
        col += (hash21(gl_FragCoord.xy + fract(uTime) * 91.7) - .5) * uGrain;
        o = vec4(col * (1. - uFade), 1.);
      }`, { uTex: { value: null }, uBloom: { value: null }, uFog: { value: null }, uAo: { value: null }, uPx: { value: new THREE.Vector2() }, uExposure: { value: 1 }, uBloomGain: { value: .16 }, uTime: this.shared.uTime, uHasFog: { value: 0 }, uHasAo: { value: 0 }, uGrain: { value: .028 }, uVignette: { value: .5 }, uFade: { value: 0 }, uWarm: { value: 0 }, uLean: { value: new THREE.Vector3(1.02, .985, 1.045) } })
    this.depthMaterial = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: G.sure + 'void main() { vec4 p = vec4(position, 1.); gl_Position = projectionMatrix * modelViewMatrix * p; }', fragmentShader: G.sure + 'out vec4 o; void main() { o = vec4(1.); }', side: THREE.DoubleSide })
  }
  haze(k) { this.fog.uniforms.uThick.value = .026 + k * .030; this.shared.uFogDensity.value = .0055 + k * .0045 }
  // Fewer pixels, for a machine that is struggling. Half the usual width is the floor.
  ease() { this.dynamic = Math.max(.5, (this.dynamic ?? 1) * .84) }
  resize(width, height, ratio) {
    const t = this.tier
    let s = Math.min(ratio, t.scale)
    const px = width * height * s * s
    if (px > t.maxPixels) s *= Math.sqrt(t.maxPixels / px)
    s *= this.dynamic ?? 1
    const w = Math.max(2, Math.round(width * s)), h = Math.max(2, Math.round(height * s))
    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()
    if (w === this.w && h === this.h) return
    this.w = w; this.h = h
    this.renderer.setSize(w, h, false)
    this.shared.uScreen.value.set(w, h)
    for (const k of ['main', 'mirror', 'fogTarget', 'fogBlurred', 'ao']) this[k]?.dispose()
    this.chain?.forEach(c => c.dispose())
    this.main = new THREE.WebGLRenderTarget(w, h, { ...half, depthBuffer: true, samples: t.msaa, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) })
    const mw = Math.max(2, Math.round(w * t.mirror)), mh = Math.max(2, Math.round(h * t.mirror))
    this.mirror = new THREE.WebGLRenderTarget(mw, mh, { ...half, depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter })
    this.shared.uMirror.value = this.mirror.texture
    if (t.fogSteps) {
      const fw = Math.round(w / 4), fh = Math.round(h / 4)
      this.fogTarget = new THREE.WebGLRenderTarget(fw, fh, half)
      this.fogBlurred = new THREE.WebGLRenderTarget(fw, fh, half)
    }
    if (t.ao) this.ao = new THREE.WebGLRenderTarget(Math.round(w / 2), Math.round(h / 2), { ...half, type: THREE.UnsignedByteType })
    this.chain = []
    for (let i = 0, bw = w >> 1, bh = h >> 1; i < t.bloom && bw > 4 && bh > 4; i++, bw >>= 1, bh >>= 1) this.chain.push(new THREE.WebGLRenderTarget(bw, bh, half))
  }
  // The sun's shadow only changes with the plan or the hour, so it is drawn on demand.
  castShadow(center, reach) {
    this.shadowTarget ??= new THREE.WebGLRenderTarget(this.tier.shadow, this.tier.shadow, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(this.tier.shadow, this.tier.shadow, THREE.UnsignedIntType) })
    const c = this.shadowCamera
    c.left = c.bottom = -reach; c.right = c.top = reach
    c.position.copy(center).addScaledVector(this.shared.uSunDir.value, 120)
    c.up.set(0, 1, 0)
    c.lookAt(center)
    c.updateProjectionMatrix()
    c.updateMatrixWorld()
    const hidden = []
    this.scene.traverse(o => { if (o.isMesh && !o.userData.caster && o.visible) { o.visible = false; hidden.push(o) } })
    this.scene.overrideMaterial = this.depthMaterial
    this.renderer.setRenderTarget(this.shadowTarget)
    this.renderer.setClearColor(0xffffff, 1)
    this.renderer.render(this.scene, c)
    this.scene.overrideMaterial = null
    hidden.forEach(o => { o.visible = true })
    this.shared.uShadow.value = this.shadowTarget.depthTexture
    this.shared.uShadowMatrix.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse)
    this.shared.uShadowOn.value = 1
  }
  drawMirror() {
    const c = this.camera, m = this.mirrorCamera
    c.updateMatrixWorld()
    // Reflect the camera in the street. Flipping two axes of the view keeps winding intact.
    const flip = new THREE.Matrix4().makeScale(1, -1, 1)
    m.matrixAutoUpdate = false
    m.matrixWorldAutoUpdate = false
    m.projectionMatrix.copy(c.projectionMatrix)
    m.projectionMatrixInverse.copy(c.projectionMatrixInverse)
    m.matrixWorld.multiplyMatrices(flip, c.matrixWorld).multiply(flip)
    m.matrixWorldInverse.copy(m.matrixWorld).invert()
    this.shared.uMirrorMatrix.value.multiplyMatrices(m.projectionMatrix, m.matrixWorldInverse)
    const hidden = this.mirrorHidden.filter(o => o.visible)
    hidden.forEach(o => { o.visible = false })
    this.shared.uClip.value = 1
    this.renderer.setRenderTarget(this.mirror)
    this.renderer.setClearColor(this.shared.uFogColor.value, 1)
    this.renderer.render(this.scene, m)
    this.shared.uClip.value = 0
    hidden.forEach(o => { o.visible = true })
  }
  render() {
    const r = this.renderer, t = this.tier
    r.info.reset()
    this.field.render()
    this.drawMirror()
    r.setRenderTarget(this.main)
    r.setClearColor(this.shared.uFogColor.value, 1)
    r.render(this.scene, this.camera)
    const f = this.final.uniforms
    if (this.fogTarget) {
      const u = this.fog.uniforms
      u.uDepth.value = this.main.depthTexture
      u.uUnproject.value.multiplyMatrices(this.camera.matrixWorld, this.camera.projectionMatrixInverse)
      u.uEye.value.copy(this.camera.position)
      this.run(this.fog, this.fogTarget)
      this.blurFog.uniforms.uTex.value = this.fogTarget.texture
      this.blurFog.uniforms.uPx.value.set(1 / this.fogTarget.width, 1 / this.fogTarget.height)
      this.run(this.blurFog, this.fogBlurred)
      f.uFog.value = this.fogBlurred.texture
    }
    f.uHasFog.value = this.fogTarget ? 1 : 0
    if (this.ao) {
      const u = this.aoPass.uniforms
      u.uDepth.value = this.main.depthTexture
      u.uPx.value.set(1 / this.w, 1 / this.h)
      u.uClipRange.value.set(this.camera.near, this.camera.far)
      this.run(this.aoPass, this.ao)
      f.uAo.value = this.ao.texture
    }
    f.uHasAo.value = this.ao ? 1 : 0
    let from = this.main.texture, fw = this.w, fh = this.h
    this.chain.forEach((c, i) => {
      this.down.uniforms.uTex.value = from
      this.down.uniforms.uPx.value.set(1 / fw, 1 / fh)
      this.down.uniforms.uFirst.value = i ? 0 : 1
      this.run(this.down, c)
      from = c.texture; fw = c.width; fh = c.height
    })
    const auto = r.autoClear
    r.autoClear = false
    for (let i = this.chain.length - 1; i > 0; i--) {
      this.up.uniforms.uTex.value = this.chain[i].texture
      this.up.uniforms.uPx.value.set(1 / this.chain[i].width, 1 / this.chain[i].height)
      this.run(this.up, this.chain[i - 1])
    }
    r.autoClear = auto
    f.uTex.value = this.main.texture
    f.uBloom.value = this.chain[0].texture
    f.uPx.value.set(1 / this.w, 1 / this.h)
    f.uExposure.value = this.exposure
    this.run(this.final, null)
  }
}
export const pick = (o, ...keys) => Object.fromEntries(keys.map(k => [k, o[k]]))
