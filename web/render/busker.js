// The busker: a fiddler on a crate, an open case, and a lantern. They set up wherever the
// player puts them, and the crowd that stops is the simulation's.
import * as THREE from 'three'
import { Batch } from './batch.js'
import { TILE as T } from './engine.js'
import { solid } from './materials.js'
import { layer as L } from './textures.js'
import { IRON } from './street.js'
import { constants as K } from '../layout.js'

const coat = { layer: L.leather, tint: [.30, .46, .34], scale: .6, rough: 1 }, skin = { layer: L.plaster, tint: [.80, .56, .42], scale: .3 }
const wood = { layer: L.wood, tint: [.95, .46, .20], scale: .8, rough: .5 }, dark = { layer: L.leather, tint: [.14, .12, .16], scale: .6 }
export class Busker {
  constructor(shared) {
    this.group = new THREE.Group(); this.group.visible = false
    const m = solid(shared), part = b => { const q = new THREE.Mesh(b.geometry(), m); q.userData.caster = false; this.group.add(q); return q }
    const set = new Batch()
    set.box(-.62, 0, -.4, .62, .34, .4, { layer: L.wood, tint: [.72, .52, .38], scale: .7 })
    // The case, open on the pavement, with the night's takings in it.
    set.box(-.75, 0, .75, .35, .13, 1.2, dark); set.box(-.7, .131, .8, .3, .14, 1.15, { layer: L.leather, tint: [.75, .12, .22], scale: .6 }, 't'); set.quad([-.75, .13, .75], [.35, .13, .75], [.35, .52, .60], [-.75, .52, .60], [0, .3, .95], { layer: L.leather, tint: [.6, .10, .18], scale: .6 })
    for (let k = 0; k < 9; k++) { const u = -.6 + (k * 37 % 80) / 100, d = .86 + (k * 53 % 24) / 100; set.tube([u, .14, d], [u, .155, d], .045, .045, { layer: L.tin, tint: [1, .75, .3], metal: .8, glow: .5 }, 8, true) }
    set.tube([1.05, 0, .1], [1.05, 1.5, .1], .035, .03, IRON, 6); set.box(.93, 1.42, -.02, 1.17, 1.74, .22, { layer: L.plaster, tint: [1, .66, .3], glow: 4 }, 'fblr'); set.box(.89, 1.74, -.06, 1.21, 1.8, .26, IRON, 'fblrtd')
    part(set)
    // The player.
    const b = this.body = new Batch()
    for (const s of [-1, 1]) { b.tube([s * .13, .34, 0], [s * .12, 1.15, 0], .10, .13, dark, 8); b.box(s * .13 - .08, .34, -.08, s * .13 + .08, .44, .2, dark) }
    b.tube([0, .92, 0], [0, 1.3, 0], .33, .25, coat, 12); b.tube([0, 1.3, 0], [0, 1.8, 0], .25, .25, coat, 12); b.tube([0, 1.8, 0], [0, 1.93, 0], .25, .09, coat, 12)
    b.tube([0, 1.9, 0], [0, 1.98, 0], .13, .13, { layer: L.leather, tint: [1, .66, .2], scale: .5 }, 10)
    b.tube([.03, 1.96, .02], [.03, 2.08, .02], .10, .16, skin, 12); b.tube([.03, 2.08, .02], [.03, 2.24, .02], .16, .15, skin, 12)
    b.tube([.03, 2.2, .02], [.03, 2.24, .02], .30, .30, dark, 14, true); b.tube([.03, 2.24, .02], [.03, 2.42, .02], .17, .15, dark, 14, true)
    // Fiddle under the chin, left arm along its neck.
    b.tube([-.10, 1.83, .18], [-.34, 1.80, .30], .10, .13, wood, 10, true); b.tube([-.34, 1.80, .30], [-.46, 1.79, .36], .13, .10, wood, 10, true); b.tube([-.44, 1.80, .36], [-.84, 1.80, .56], .025, .02, dark, 6)
    b.tube([-.24, 1.72, .02], [-.52, 1.52, .26], .085, .07, coat, 7); b.tube([-.52, 1.52, .26], [-.76, 1.76, .5], .07, .05, coat, 7); b.tube([-.76, 1.74, .5], [-.78, 1.84, .54], .055, .04, skin, 7, true)
    this.player = part(b)
    // The bowing arm swings from the shoulder.
    const a = new Batch()
    a.tube([0, 0, 0], [.20, -.16, .22], .085, .07, coat, 7); a.tube([.20, -.16, .22], [-.02, .02, .42], .07, .05, coat, 7); a.tube([-.02, .02, .42], [-.06, .04, .46], .05, .04, skin, 7, true); a.tube([-.04, .06, .45], [-.72, .12, .34], .012, .01, wood, 5)
    this.arm = part(a); this.arm.position.set(.25, 1.74, .02)
    this.group.scale.setScalar(1.14)
    this.time = 0
  }
  update(city, world, dt) {
    this.group.visible = city.busker > 0 && city.mode !== 1 && city.call('habit', K.BUSKERS) === 1
    if (!this.group.visible) return
    this.time += dt
    const at = city.busker - 1
    if (this.at !== at || this.street !== world.plan) {
      this.at = at; this.street = world.plan
      const s = world.street.shops.find(q => city.hooks[q.h].tile === at), x = (at % K.W + .5) * T, z = world.street.at(Math.floor(at / K.W) + .5)
      if (!s) this.group.position.set(x, .02, z)
      else if (s.post) this.group.position.set(s.x + 1.7, .15, s.z + .1)
      else if (!s.face) this.group.position.set(s.x + 2.35, .15, s.z + 1.5)
      else this.group.position.set(s.x + (s.face === 1 ? 1.2 : -1.2), .15, s.z + 2.3)
      this.group.rotation.y = s?.face === 1 ? .5 : s?.face === 2 ? -.5 : -.12
      world.glitter(this.group.position.x, 1.6, this.group.position.z, [1, .7, .35], 24)
    }
    const heard = Math.min(1, city.listening / 8), t = this.time * (3.6 + heard)
    this.arm.rotation.set(0, Math.sin(t) * .34, Math.sin(t * .5) * .08); this.player.rotation.z = Math.sin(t * .5) * .045; this.player.position.y = Math.abs(Math.sin(t * .5)) * .03 * heard
    const p = this.group.position, k = 1 + heard * .8
    world.engine.field.add(p.x + 1.1, 1.8, p.z + .5, 10, 6.5 * k, 3.9 * k, 1.5 * k, 1.6)
    // Notes that drift up while anyone is listening.
    if (city.listening && Math.random() < dt * 3 * heard) world.sparks.add({ x: p.x - .4, y: 2.3, z: p.z + .4, vx: (Math.random() - .5) * .7, vy: 1.1, vz: 0, rgb: [2, 1.5, .5], size: .05, life: 1.3, g: .3 })
  }
}
