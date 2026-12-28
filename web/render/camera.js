// One camera, two homes: over the slate, and above the street. It travels between them
// rather than cutting, and can be pushed about when it is outside.
import * as THREE from 'three'
import { TILE } from './engine.js'

const rad = Math.PI / 180, smooth = t => t * t * t * (t * (t * 6 - 15) + 10)
export class Camera {
  constructor(camera) {
    this.camera = camera
    this.mix = 1             // 1 at the bench, 0 outside
    this.goal = 1
    this.pan = new THREE.Vector2(); this.panTo = new THREE.Vector2()
    this.zoom = 1; this.zoomTo = 1
    this.shake = 0
    this.calm = false
    this.eye = new THREE.Vector3(); this.at = new THREE.Vector3()
    this.a = { eye: new THREE.Vector3(), at: new THREE.Vector3() }; this.b = { eye: new THREE.Vector3(), at: new THREE.Vector3() }
    this.pad = { left: 0, right: 0, top: 0, bottom: 0 }
    this.special = null     // the finale takes over from here
    this.lens = 34
    this.centre = 0
  }
  fit(street, bench) { this.street = street; this.bench = bench; this.panTo.set(0, 0); this.pan.set(0, 0); this.zoom = this.zoomTo = 1 }
  // How far out the street view sits, and how far it may be pushed.
  frame() {
    const s = this.street, half = 17 * rad, W = s.wide * TILE, aspect = this.camera.aspect, tall = s.near - s.far
    const across = W * .98 / (2 * Math.tan(half) * aspect), down = tall * .80 / (2 * Math.tan(half))
    // Wide screens show the whole district; tall ones show its height and slide sideways.
    const whole = Math.max(across, down), close = Math.min(across, down) * (aspect < 1 ? 1.06 : 1)
    const far = aspect < 1 ? Math.min(whole, close * 1.18) : whole * .93
    return { far, whole, W, tall, half, aspect }
  }
  limits() {
    const f = this.frame(), d = f.far / this.zoomTo, w = d * Math.tan(f.half) * f.aspect, h = d * Math.tan(f.half) / .74
    // On a short screen the corner panels cover brackets, so the street can be dragged out from under them.
    return [Math.max(this.short ? w * .6 : 0, f.W / 2 - w * .86), Math.max(this.short ? h * .7 : 0, f.tall / 2 - h * .72) + (this.zoomTo > 1.05 ? 6 : 0)]
  }
  move(dx, dz) { const [x, z] = this.limits(); this.panTo.set(THREE.MathUtils.clamp(this.panTo.x + dx, -x, x), THREE.MathUtils.clamp(this.panTo.y + dz, -z, z)) }
  // Never so far back that the street is lost in the haze, which a tall phone could otherwise manage.
  scale(k) { const f = this.frame(); this.zoomTo = THREE.MathUtils.clamp(this.zoomTo * k, Math.min(1, f.far / Math.min(f.whole * 1.02, Math.max(f.far, 130))), 3.4); this.move(0, 0) }
  focus(x, z, zoom) { if (zoom) this.zoomTo = zoom; const s = this.street; this.panTo.set(x - s.wide * TILE / 2, z - this.centre); this.move(0, 0) }
  metresPerPixel(height) { const f = this.frame(); return 2 * f.far / this.zoom * Math.tan(f.half) / height }
  update(dt, width, height) {
    this.short = height < 520
    const c = this.camera, s = this.street, g = this.bench.group.position, k = 1 - Math.exp(-dt * 7)
    const speed = this.calm ? 1.1 : .62
    this.mix += THREE.MathUtils.clamp(this.goal - this.mix, -dt * speed, dt * speed)
    this.pan.lerp(this.panTo, k); this.zoom += (this.zoomTo - this.zoom) * k
    const half = 17 * rad, aspect = c.aspect
    // At the bench. The slate has to fit across a phone and between the panels.
    const useW = 1 - (this.pad.left + this.pad.right) / width, useH = 1 - (this.pad.top + this.pad.bottom) / height
    const need = Math.max(1.98 / (2 * Math.tan(half) * aspect * useW), 2.02 / (2 * Math.tan(half) * useH))
    const pitch = 25 * rad
    this.a.at.set(g.x, g.y + 1.46, g.z - .18)
    this.a.eye.set(g.x, this.a.at.y + Math.sin(pitch) * need, this.a.at.z + Math.cos(pitch) * need)
    // Outside. The nearest pavement sits just above the dock, and any room to spare goes to the skyline.
    const f = this.frame(), slope = 42 * rad, low = Math.atan((height / 2 - this.pad.bottom + (this.pad.bottom - this.pad.top) * .3) / (height / 2) * Math.tan(half)), want = s.near - 1 - Math.cos(slope) * f.far + (1.5 + Math.sin(slope) * f.far) / Math.tan(slope + low)
    this.centre = this.placed === s.length ? this.centre + (want - this.centre) * k : want; this.placed = s.length
    const tilt = THREE.MathUtils.lerp(42, 35, THREE.MathUtils.clamp((this.zoom - 1) / 2, 0, 1)) * rad, d = f.far / this.zoom
    this.b.at.set(s.wide * TILE / 2 + this.pan.x, 1.5, this.centre + this.pan.y)
    this.b.eye.set(this.b.at.x, this.b.at.y + Math.sin(tilt) * d, this.b.at.z + Math.cos(tilt) * d)
    const t = smooth(1 - this.mix)
    this.eye.lerpVectors(this.a.eye, this.b.eye, t); this.at.lerpVectors(this.a.at, this.b.at, smooth(Math.min(1, (1 - this.mix) * 1.15)))
    // Rise over the parapet on the way out.
    this.eye.y += Math.sin(t * Math.PI) * 3
    if (this.special) this.special(this, dt)
    if (c.fov !== this.lens) { c.fov = this.lens; c.updateProjectionMatrix() }
    c.position.copy(this.eye)
    if (this.shake > .001) { this.shake *= Math.exp(-dt * 7); const q = performance.now() / 1000; c.position.x += Math.sin(q * 51) * this.shake; c.position.y += Math.sin(q * 43) * this.shake }
    c.up.set(0, 1, 0)
    c.lookAt(this.at)
    // Slide the picture so panels never cover what matters.
    const near = this.mix > .5 ? 1 : 0, free = this.special ? 0 : 1
    this.ox = (this.ox ?? 0) + ((this.pad.right - this.pad.left) / 2 * (near ? 1 : .8) * free - (this.ox ?? 0)) * k; this.oy = (this.oy ?? 0) + ((this.pad.bottom - this.pad.top) / 2 * (near ? 1 : .6) * free - (this.oy ?? 0)) * k
    c.setViewOffset(width, height, this.ox, this.oy, width, height)
  }
}
