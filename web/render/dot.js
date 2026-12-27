// Dot: loads the sculpted pieces, hangs them on a small skeleton and moves it. Arms are
// solved from where the hands need to be, so the gloves really do follow the glass.
import * as THREE from 'three'
import * as G from './glsl.js'

export async function loadDot(url) {
  const data = await (await fetch(url)).arrayBuffer(), size = new DataView(data).getUint32(0, true)
  const { parts } = JSON.parse(new TextDecoder().decode(new Uint8Array(data, 4, size))), out = {}
  for (const p of parts) {
    const at = 4 + size + p.at, g = new THREE.BufferGeometry(), stride = 16
    const pos = new Float32Array(p.vertices * 3), nor = new Int8Array(p.vertices * 3), mat = new Uint8Array(p.vertices * 2), rgb = new Uint8Array(p.vertices * 3), v = new DataView(data, at, p.vertices * stride)
    for (let i = 0; i < p.vertices; i++) {
      for (let k = 0; k < 3; k++) { pos[i * 3 + k] = v.getUint16(i * stride + k * 2, true) * p.scale + p.low[k]; nor[i * 3 + k] = v.getInt8(i * stride + 8 + k); rgb[i * 3 + k] = v.getUint8(i * stride + 12 + k) }
      mat[i * 2] = v.getUint8(i * stride + 6); mat[i * 2 + 1] = v.getUint8(i * stride + 7)
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 3, true))
    g.setAttribute('aRgb', new THREE.BufferAttribute(rgb, 3, true))
    g.setAttribute('aStuff', new THREE.BufferAttribute(mat, 2))
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(data.slice(at + p.vertices * stride, at + p.vertices * stride + p.indices * 2)), 1))
    out[p.name] = g
  }
  return out
}
export function skin(shared) {
  return new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3,
    uniforms: { ...shared, uKey: { value: new THREE.Vector3() }, uKeyColor: { value: new THREE.Color(0, 0, 0) }, uRim: { value: new THREE.Color(1, .15, .42) }, uBounce: { value: new THREE.Color(0, 0, 0) }, uFlame: { value: new THREE.Vector4(0, 0, 0, 0) }, uCrease: { value: 1 } },
    vertexShader: /* glsl */`in vec3 aRgb; in vec2 aStuff; out vec3 vP, vN, vL, vM, vC; flat out float vStuff; out float vRough;
      void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; vL = position; vM = normal; vC = aRgb * aRgb; vStuff = aStuff.x; vRough = aStuff.y / 255.; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: 'precision highp float; precision highp sampler2DArray;' + G.noise + G.field + G.sky + G.texset + G.shade + /* glsl */`
      in vec3 vP, vN, vL, vM, vC; flat in float vStuff; in float vRough; out vec4 o;
      uniform vec3 uKey, uKeyColor, uRim, uBounce; uniform vec4 uFlame; uniform float uClip, uCrease;
      vec3 tri(sampler2DArray t, float layer, float s) { vec3 w = pow(abs(vM), vec3(4.)); w /= w.x + w.y + w.z; return texture(t, vec3(vL.zy * s, layer)).rgb * w.x + texture(t, vec3(vL.xz * s, layer)).rgb * w.y + texture(t, vec3(vL.xy * s, layer)).rgb * w.z; }
      // One lamp close enough to have a position: soft at the edge of the shadow, and warm
      // where it passes through skin.
      vec3 lamp(vec3 p, vec3 n, vec3 v, vec3 at, vec3 rgb, vec3 albedo, float rough, float metal, float soft) {
        vec3 l = at - p; float d2 = dot(l, l); l /= sqrt(d2); float nl = dot(n, l);
        vec3 wrap = mix(vec3(max(nl, 0.)), pow(clamp((nl + vec3(.45, .22, .16)) / (1. + vec3(.45, .22, .16)), 0., 1.), vec3(1.4)), soft);
        vec3 h = normalize(l + v), f0 = mix(vec3(.04), albedo, metal); float a = max(rough * rough, .015);
        vec3 fr = f0 + (1. - f0) * pow(1. - max(dot(v, h), 0.), 5.);
        return rgb / (.35 + d2) * (albedo * (1. - metal) * wrap + min(fr * ggx(max(dot(n, h), 0.), a) * .25, vec3(5.)) * max(nl, 0.));
      }
      float freckle(vec2 p) { vec2 i = floor(p), f = fract(p) - .5; float h = hash21(i); return step(.55, h) * smoothstep(.30, .12, length(f - (vec2(hash21(i + 7.), hash21(i + 13.)) - .5) * .5)); }
      void main() {
        if (uClip > .5 && vP.y < 0.) discard;
        vec3 v = normalize(cameraPosition - vP), n = normalize(vN), c = vC; float rough = vRough, metal = 0., soft = 0., glow = 0.; int m = int(vStuff + .5);
        if (m == 0 || m == 10) { soft = 1.; c *= .95 + .1 * vnoise3(vL * 900.); if (m == 0 && vL.z > .045) c *= 1. - .34 * freckle(vL.xy * 210.) * smoothstep(.034, .012, abs(vL.y + .016)) * smoothstep(.075, .03, abs(vL.x)); n = normalize(n + (vec3(vnoise3(vL * 700.), vnoise3(vL * 700. + 9.), vnoise3(vL * 700. + 19.)) - .5) * .10); }
        else if (m == 1) { // hair: long streaks and a sheen that slides across them
          float s = vnoise3(vL * vec3(260., 40., 260.)) * .6 + vnoise3(vL * vec3(520., 70., 520.)) * .4; c *= .55 + s * .95; rough = .30 + s * .25; soft = .4;
        } else if (m == 2 || m == 7) { // knit, or twill
          float k = m == 2 ? 1500. : 1250.; vec2 q = abs(vM.x) > .7 ? vL.zy : vL.xy; float w = m == 2 ? sin(q.x * k) * sin(q.y * k * 1.2) : sin((q.x + q.y) * k); n = normalize(n + vec3(w * .05, sin(q.y * k) * .04, 0.)); c *= .90 + .05 * w + .16 * vnoise3(vL * 38.);
        } else if (m == 3 || m == 6) { vec3 t = tri(uAlbedo, 7., m == 3 ? 3.2 : 5.); vec3 b = tri(uNormal, 7., m == 3 ? 3.2 : 5.); float g = dot(t, vec3(.33)); c *= m == 3 ? .55 + g * 3.0 : .75 + g * 1.4; n = normalize(n + (vec3(b.xy, b.y) * 2. - 1.) * .55); rough = clamp(b.z * .85, .28, 1.); }
        else if (m == 4) { metal = 1.; rough = .26 + .25 * vnoise3(vL * 160.); c *= .75 + .4 * vnoise3(vL * 90.); }
        else if (m == 5) { // an amber lens, with half-lowered eyes just visible behind it
          vec2 e = vL.xy; float r = length(e) / .0262, arc = .0070 * (1. - pow(abs(e.x) / .0175, 2.));
          float lid = smoothstep(.002, -.001, e.y - arc * .55) * smoothstep(-.0075, -.0045, e.y + .0065 * pow(abs(e.x) / .0175, 2.)) * step(abs(e.x), .0175);
          float lash = smoothstep(.0021, .0006, abs(e.y - arc * .6)) * step(abs(e.x), .0185), iris = smoothstep(.0062, .0048, length(e - vec2(0., .0004))) * lid;
          vec3 g = mix(vec3(1., .36, .035), vec3(.78, .17, .02), smoothstep(.2, 1., r));
          g *= 1. + .35 * lid; g = mix(g, vec3(.20, .035, .01), max(iris * .75, lash * .8)); c = g; rough = .07; glow = .20 + .22 * smoothstep(1., 0., r + e.y * 22.); }
        else if (m == 9) { glow = 1.1; rough = .12; }
        vec3 rgb, dir; readField(vP + n * .5, rgb, dir);
        vec3 r = shadeSurface(vP, n, n, v, c, rough, metal, .9) * vec3(1.);
        r += lamp(vP, n, v, uKey, uKeyColor, c, rough, metal, soft);
        r += lamp(vP, n, v, uFlame.xyz, vec3(1., .55, .25) * uFlame.w, c, rough, metal, soft);
        r += uBounce * c * (.35 + .65 * max(dot(n, vec3(0., -.5, .86)), 0.));
        float f = pow(1. - max(dot(n, v), 0.), 3.2) * smoothstep(-.35, .7, dot(n, normalize(vec3(-.5, .45, -.75))) );
        r += uRim * f * (m == 1 ? 1.5 : .85);
        r += c * glow + (m == 5 ? (rgb * .5 + uRim * .10 + uSkyUp * 3.) * pow(1. - max(dot(n, v), 0.), 2.) : vec3(0.));
        o = vec4(fogged(r, vP), 1.);
      }`
  })
}
// The amber lenses: shallow domes set into the brass.
function lenses(material) {
  return [-1, 1].map(s => {
    const g = new THREE.SphereGeometry(.0365, 28, 10, 0, Math.PI * 2, 0, .80); g.rotateX(Math.PI / 2); g.translate(0, 0, -.0255); g.scale(1, 1, .7)
    const n = g.attributes.position.count
    g.setAttribute('aRgb', new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3))
    g.setAttribute('aStuff', new THREE.BufferAttribute(new Float32Array(n * 2).map((_, i) => i % 2 ? 23 : 5), 2))
    const m = new THREE.Mesh(g, material); m.position.set(s * .0385, .012, .1025); m.rotation.set(4 * Math.PI / 180, s * 16 * Math.PI / 180, 0, 'YXZ')
    return m
  })
}
const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3(), m1 = new THREE.Matrix4(), q1 = new THREE.Quaternion(), DOWN = new THREE.Vector3(0, -1, 0)
export class Dot {
  constructor(geometry, material) {
    const mesh = g => { const m = new THREE.Mesh(geometry[g], material); m.userData.caster = false; return m }
    this.material = material
    this.root = new THREE.Group()
    this.hips = new THREE.Group(); this.hips.position.y = .985
    this.waist = new THREE.Group(); this.neck = new THREE.Group(); this.neck.position.set(0, .625, -.014); this.bun = new THREE.Group(); this.bun.position.set(0, .135, -.085)
    this.root.add(this.hips); this.hips.add(mesh('legs'), this.waist); this.waist.add(mesh('torso'), this.neck)
    this.head = new THREE.Group(); this.head.position.y = .065; this.head.scale.setScalar(1.12); this.neck.add(this.head); this.head.add(mesh('head'), this.bun, ...lenses(material)); this.bun.add(mesh('bun'))
    // side: +1 is Dot's left (our right when facing us).
    this.arms = [-1, 1].map(side => {
      const shoulder = new THREE.Group(), elbow = new THREE.Group(), wrist = new THREE.Group()
      shoulder.position.set(side * .158, .428, -.012); elbow.position.y = -.27; wrist.position.y = -.25
      const h = mesh('hand'); if (side > 0) h.scale.x = -1
      shoulder.add(mesh('upper'), elbow); elbow.add(mesh('fore'), wrist); wrist.add(h); this.waist.add(shoulder)
      return { side, shoulder, elbow, wrist, target: new THREE.Vector3(side * .3, .9, .3), grip: new THREE.Quaternion(), at: new THREE.Vector3(side * .3, .9, .3) }
    })
    this.look = new THREE.Vector3(0, 1.2, 2); this.gaze = this.look.clone()
    this.sway = new THREE.Vector3(); this.swing = new THREE.Vector3(); this.last = new THREE.Vector3()
    this.lean = 0; this.leanTo = 0; this.nod = 0; this.t = 0
  }
  // hands: world-space targets for the grip; look: a world point.
  update(dt) {
    this.t += dt
    const t = this.t, ease = k => 1 - Math.exp(-dt * k)
    this.lean += (this.leanTo - this.lean) * ease(5)
    this.gaze.lerp(this.look, ease(7))
    const breath = Math.sin(t * 1.5) * .006
    this.waist.rotation.set(this.lean + breath, 0, Math.sin(t * .7) * .008)
    this.root.updateMatrixWorld(true)
    // Turn a little of the body, and most of the head, towards what matters.
    this.waist.worldToLocal(v1.copy(this.gaze)); v1.sub(this.neck.position)
    const yaw = Math.atan2(v1.x, v1.z), pitch = Math.atan2(-v1.y + .06, Math.hypot(v1.x, v1.z))
    this.waist.rotation.y = THREE.MathUtils.clamp(yaw, -1, 1) * .22
    this.neck.rotation.set(THREE.MathUtils.clamp(pitch, -.5, .75) * .26, THREE.MathUtils.clamp(yaw, -1.1, 1.1) * .3, 0, 'YXZ')
    this.head.rotation.set(THREE.MathUtils.clamp(pitch, -.5, .75) * .34 + this.nod, THREE.MathUtils.clamp(yaw, -1.1, 1.1) * .42, Math.sin(t * .9) * .015 + yaw * -.06, 'YXZ')
    this.root.updateMatrixWorld(true)
    // The bun lags behind the head on a spring.
    this.bun.getWorldPosition(v1); if (this.last.lengthSq() === 0) this.last.copy(v1)
    v2.copy(v1).sub(this.last).divideScalar(Math.max(dt, .004)); this.last.copy(v1)
    this.swing.addScaledVector(this.sway, -70 * dt).addScaledVector(v2, -dt * 6).multiplyScalar(Math.exp(-dt * 6)); this.sway.addScaledVector(this.swing, dt).clampLength(0, .35)
    this.bun.rotation.set(-this.sway.z + Math.sin(t * 1.5) * .01, 0, this.sway.x)
    for (const a of this.arms) this.reach(a, ease(16))
    this.root.updateMatrixWorld(true)
  }
  // Two bones and a hand: aim the elbow outwards and down.
  reach(a, k) {
    a.at.lerp(a.target, k)
    const s = this.root.scale.x, up = .27, low = .25
    this.waist.worldToLocal(v1.copy(a.at)).sub(a.shoulder.position)
    // The grip sits below the wrist, so aim the wrist short of it.
    const grip = .088, dist = Math.min(v1.length(), up + low + grip - .004)
    const full = low + grip * .9, d = THREE.MathUtils.clamp(dist, Math.abs(up - full) + .01, up + full - .002)
    const dir = v1.normalize(), cosA = (up * up + d * d - full * full) / (2 * up * d), A = Math.acos(THREE.MathUtils.clamp(cosA, -1, 1))
    const pole = v2.set(a.side * .8, this.over ? .42 : -.75, this.over ? .1 : -.35).normalize(), axis = v3.crossVectors(dir, pole).normalize()
    const upper = dir.clone().applyAxisAngle(axis, A), elbow = upper.clone().multiplyScalar(up), lower = dir.clone().multiplyScalar(d).sub(elbow).normalize()
    this.aim(a.shoulder, upper, axis)
    q1.copy(a.shoulder.quaternion).invert()
    this.aim(a.elbow, lower.applyQuaternion(q1), axis.clone().applyQuaternion(q1))
    a.wrist.quaternion.slerp(a.grip, k)
    void s
  }
  // Rotates a bone so its -y runs along `dir` and its x stays near `side`.
  aim(bone, dir, side) {
    const y = dir.clone().negate(), x = side.clone().addScaledVector(y, -side.dot(y)).normalize(), z = new THREE.Vector3().crossVectors(x, y)
    bone.quaternion.setFromRotationMatrix(m1.makeBasis(x, y, z))
  }
}
