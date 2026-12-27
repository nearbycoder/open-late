// Gathers thousands of small boxes, sheets and pipes into one mesh. Every piece carries its
// own material layer, tint, roughness and baked corner shading.
import * as THREE from 'three'

export class Batch {
  constructor() { this.p = []; this.n = []; this.u = []; this.m = []; this.t = []; this.i = []; this.frame() }
  // Local axes: u to the right, v up, d outwards. Angle 0 faces south, towards the camera.
  frame(x = 0, y = 0, z = 0, angle = 0, wide = 1, deep = 1) {
    this.w = wide; this.d = deep
    this.o = [x, y, z]
    this.c = Math.cos(angle); this.s = Math.sin(angle)
    return this
  }
  // Everything until `unroot` is built at the origin, then moved and scaled as one.
  root(x, y, z, scale) { this.r = [x, y, z, scale]; return this.frame() }
  unroot() { this.r = null; return this.frame() }
  place(u, v, d) { u *= this.w; d *= this.d; const x = this.o[0] + u * this.c + d * this.s, y = this.o[1] + v, z = this.o[2] - u * this.s + d * this.c, r = this.r; return r ? [r[0] + x * r[3], r[1] + y * r[3], r[2] + z * r[3]] : [x, y, z] }
  turn(u, v, d) { return [u * this.c + d * this.s, v, -u * this.s + d * this.c] }
  // mat: { layer, tint: [r, g, b], rough, metal, glow, scale }
  quad(a, b, c, d, n, mat, uv, ao = [1, 1, 1, 1]) {
    const k = this.p.length / 3, N = this.turn(...n), s = mat.scale ?? .4
    const pts = [a, b, c, d]
    pts.forEach((q, j) => {
      this.p.push(...this.place(...q))
      this.n.push(...N)
      const w = uv ? uv[j] : Math.abs(n[1]) > .7 ? [q[0], q[2]] : Math.abs(n[0]) > .7 ? [q[2], q[1]] : [q[0], q[1]]
      this.u.push(w[0] * s + (mat.shift ?? 0), w[1] * s + (mat.shift ?? 0) * .37)
      this.m.push(mat.layer ?? 0, mat.rough ?? 1, mat.metal ?? 0, mat.glow ?? 0)
      const t = mat.tint ?? [1, 1, 1]
      this.t.push(t[0], t[1], t[2], ao[j])
    })
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3)
    return this
  }
  // faces: any of 'f b l r t d' (front, back, left, right, top, down)
  box(u0, v0, d0, u1, v1, d1, mat, faces = 'fblrt', ground = 1) {
    const g = ground, A = [g, g, 1, 1]
    if (faces.includes('f')) this.quad([u0, v0, d1], [u1, v0, d1], [u1, v1, d1], [u0, v1, d1], [0, 0, 1], mat, null, A)
    if (faces.includes('b')) this.quad([u1, v0, d0], [u0, v0, d0], [u0, v1, d0], [u1, v1, d0], [0, 0, -1], mat, null, A)
    if (faces.includes('l')) this.quad([u0, v0, d0], [u0, v0, d1], [u0, v1, d1], [u0, v1, d0], [-1, 0, 0], mat, null, A)
    if (faces.includes('r')) this.quad([u1, v0, d1], [u1, v0, d0], [u1, v1, d0], [u1, v1, d1], [1, 0, 0], mat, null, A)
    if (faces.includes('t')) this.quad([u0, v1, d1], [u1, v1, d1], [u1, v1, d0], [u0, v1, d0], [0, 1, 0], mat)
    if (faces.includes('d')) this.quad([u0, v0, d0], [u1, v0, d0], [u1, v0, d1], [u0, v0, d1], [0, -1, 0], mat, null, [.6, .6, .6, .6])
    return this
  }
  // A round post, pipe or tank between two local points.
  tube(a, b, r0, r1, mat, sides = 8, cap = false) {
    const ax = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], len = Math.hypot(...ax), z = ax.map(v => v / len)
    const t = Math.abs(z[1]) > .9 ? [1, 0, 0] : [0, 1, 0]
    const x = norm(cross(t, z)), y = cross(z, x)
    const ring = (c, r, k) => { const q = k / sides * Math.PI * 2, s = Math.sin(q), e = Math.cos(q); return [c[0] + (x[0] * e + y[0] * s) * r, c[1] + (x[1] * e + y[1] * s) * r, c[2] + (x[2] * e + y[2] * s) * r] }
    for (let k = 0; k < sides; k++) {
      const q0 = k / sides * Math.PI * 2, q1 = (k + 1) / sides * Math.PI * 2
      const base = this.p.length / 3
      for (const [c, r, v, q] of [[a, r0, 0, q0], [a, r0, 0, q1], [b, r1, len, q1], [b, r1, len, q0]]) {
        const s = Math.sin(q), e = Math.cos(q), n = [x[0] * e + y[0] * s, x[1] * e + y[1] * s, x[2] * e + y[2] * s]
        this.p.push(...this.place(c[0] + n[0] * r, c[1] + n[1] * r, c[2] + n[2] * r))
        this.n.push(...this.turn(...n))
        this.u.push(q / 6.283 * Math.max(1, Math.round(r * 8)) * .5, v * (mat.scale ?? .4))
        this.m.push(mat.layer ?? 0, mat.rough ?? 1, mat.metal ?? 0, mat.glow ?? 0)
        const w = mat.tint ?? [1, 1, 1]
        this.t.push(w[0], w[1], w[2], 1)
      }
      this.i.push(base, base + 1, base + 2, base, base + 2, base + 3)
      if (cap) { const n = [z[0], z[1], z[2]]; this.quad(ring(b, r1, k), ring(b, r1, k + 1), b, b, n, mat) }
    }
    return this
  }
  get empty() { return !this.i.length }
  geometry() {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.p), 3))
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(this.n), 3))
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(this.u), 2))
    g.setAttribute('aMat', new THREE.BufferAttribute(new Float32Array(this.m), 4))
    g.setAttribute('aTint', new THREE.BufferAttribute(new Float32Array(this.t), 4))
    g.setIndex(this.p.length / 3 > 65535 ? new THREE.BufferAttribute(new Uint32Array(this.i), 1) : new THREE.BufferAttribute(new Uint16Array(this.i), 1))
    g.computeBoundingSphere()
    return g
  }
}
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const norm = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l) }
