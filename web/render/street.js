// Builds a district from its street plan: buildings with parapets and rooftop clutter, shop
// fronts, pavements, arcades, canals and the dark city beyond the edge of the map.
import * as THREE from 'three'
import { Batch } from './batch.js'
import { TILE } from './engine.js'
import { layer as L } from './textures.js'
import { solid, ground, interior } from './materials.js'
import { constants as K } from '../layout.js'
import { lookAt, roof, lamp, overhead, landmarks, Beams } from './districts.js'

const W = K.W, T = TILE
export const MARGIN = 6
const MARGIN_LIGHT = 16
const hash = (x, z, k = 0) => { let h = Math.imul(x * 374761393 + z * 668265263 + k * 1274126177 | 0, 1103515245); h ^= h >>> 13; h = Math.imul(h, 1540483477); return ((h ^ h >>> 15) >>> 0) / 4294967296 }
export const isStreet = t => t === K.STREET || t === K.ARCADE || t === K.STOP || t === K.GATE || t === K.FERRY || t === K.BRIDGE
const GASES = [[1, .075, .20], [1, .50, .045], [.09, .42, 1], [1, .16, .62], [1, .26, .04], [.10, .95, .62], [.52, .13, 1]]
export const gasColor = g => GASES[g]

export class Street {
  constructor(shared, quality) {
    this.shared = shared
    this.quality = quality
    this.group = new THREE.Group()
    this.solid = solid(shared)
    this.ground = ground(shared)
    this.inside = interior(shared)
    this.lamps = []
    this.beams = new Beams(shared)
  }
  tile(x, z) { return x < 0 || z < 0 || x >= this.wide || z >= this.tall ? -1 : this.city.tiles[z * W + x] }
  // Rows with a street running along them are drawn deeper than rows of buildings, so the
  // roofs in front hide less pavement. The simulation neither knows nor cares.
  lay() {
    const PAD = this.pad = 12
    this.edges = [0]
    const deep = z => {
      if (z < 0 || z >= this.tall) return 6
      let n = 0
      for (let x = 0; x < this.wide; x++) if (isStreet(this.tile(x, z))) n++
      return n > this.wide * .4 ? 8.6 : this.tile(0, z) === K.WATER ? 7 : z === this.tall - 1 ? 6.4 : 5
    }
    for (let z = -PAD; z < this.tall + PAD; z++) this.edges.push(this.edges.at(-1) + deep(z))
    const zero = this.edges[PAD]
    this.edges = this.edges.map(v => v - zero)
    this.length = this.edges[PAD + this.tall]
  }
  // World z of a position in tiles.
  at(z) { const k = z + this.pad, i = Math.max(0, Math.min(this.edges.length - 2, Math.floor(k))); return this.edges[i] + (this.edges[i + 1] - this.edges[i]) * (k - i) }
  tileAt(wz) { const e = this.edges; let i = 0; while (i < e.length - 2 && e[i + 1] <= wz + 1e-4) i++; return i - this.pad + (wz - e[i]) / (e[i + 1] - e[i]) }
  deep(z) { return this.edges[z + this.pad + 1] - this.edges[z + this.pad] }
  // Tramway Cross has a rail yard in the middle: any block with no street beside it.
  yard(x, z) {
    if (this.city.district !== 3 || this.city.mode === 3 || this.tile(x, z) !== K.WALL || z < 1 || z >= this.tall - 1 || x < 1 || x >= this.wide - 1) return false
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) if (isStreet(this.tile(x + i, z + j)) || this.tile(x + i, z + j) === K.SHOP) return false
    return true
  }
  tracks(x, z) {
    const X = x * T, Z = this.at(z), D = this.deep(z), b = this.walls.frame(), r = hash(x, z, 61), steel = { ...IRON, tint: [.8, .8, .86], rough: .35 }
    this.floor.frame().quad([X, 0, Z + D], [X + T, 0, Z + D], [X + T, 0, Z], [X, 0, Z], [0, 1, 0], { layer: L.tar, tint: [.9, .84, .86], scale: .2 })
    for (const c of D > 7 ? [1.6, 4.4, 7.2] : [1.3, 3.8]) {
      for (let k = 0; k < 7; k++) b.box(X + k * T / 7 + .1, 0, Z + c - .85, X + k * T / 7 + .5, .08, Z + c + .85, { layer: L.wood, tint: [.42, .36, .36], scale: .5 }, 'fblrt')
      for (const s of [-.52, .52]) b.box(X, .08, Z + c + s - .05, X + T, .2, Z + c + s + .05, steel, 'fbt')
    }
    // Wagons nobody has moved, and signals nobody has turned off.
    if (r < .34) { const c = Z + 1.3, w = { layer: r < .17 ? L.wood : L.tin, tint: r < .1 ? [.75, .34, .28] : r < .22 ? [.42, .5, .5] : [.62, .5, .34], scale: .3 }; b.box(X + .3, .55, c - .85, X + 5.2, 2.5, c + .85, w); b.box(X + .2, 2.5, c - .95, X + 5.3, 2.62, c + .95, { layer: L.tin, tint: [.5, .46, .5], metal: .4, scale: .4 }, 'fblrt'); for (const u of [1.2, 4.3]) b.tube([X + u, .4, c - .7], [X + u, .4, c + .7], .3, .3, IRON, 9) }
    if (r > .62) { const u = X + 5.3, c = Z + D * .52, go = r > .84 ? [.12, 1, .5] : [1, .12, .08]; b.tube([u, 0, c], [u, 3, c], .06, .05, IRON, 5); b.box(u - .2, 2.5, c - .12, u + .2, 3.3, c + .1, IRON); b.box(u - .1, 2.95, c + .1, u + .1, 3.15, c + .16, { layer: L.plaster, tint: go, glow: 5 }, 'f'); this.lamps.push([u, 2.6, c + .8, 7, ...go.map(v => v * 1.8)]) }
    if (r > .44 && r < .62) { const u = X + 3, c = Z + D * .5; b.tube([u, 0, c], [u, 4.4, c], .08, .05, IRON, 6); b.box(u - .7, 4.3, c - .1, u + .7, 4.4, c + .1, IRON); for (const s of [-.6, .6]) b.box(u + s - .14, 4.08, c - .14, u + s + .14, 4.3, c + .14, { layer: L.plaster, tint: [.8, .9, 1], glow: 3 }, 'fblrd'); this.lamps.push([u, 4, c, 11, 1.5, 1.7, 2.1]) }
  }
  // Dot's roof is flat in the middle, where the bench stands. The rest of the block is roofed.
  bare(x) { return Math.abs((x + .5) * T - this.shopX) < 9.1 }
  height(x, z) {
    const t = this.tile(x, z)
    if (isStreet(t) || t === K.WATER || this.yard(x, z)) return 0
    return this.heights.get(x + ',' + z) ?? 0
  }
  build(city) {
    this.city = city
    this.wide = city.wide; this.tall = city.tall
    this.group.traverse(o => o.geometry?.dispose())
    this.group.clear()
    this.lamps = []
    this.shops = []
    this.beams.clear(); this.group.add(this.beams.group)
    this.lay()
    // Dot's roof: the one low building at the front, in the middle.
    let last = 1
    for (let z = 0; z < this.tall; z++) for (let x = 0; x < this.wide; x++) if (isStreet(this.tile(x, z))) last = Math.max(last, z)
    this.near = this.at(last + 1) + 1.2; this.far = this.at(1) - 5.5
    const own = []
    for (let x = 0; x < this.wide; x++) if (this.tile(x, this.tall - 1) === K.SHOP) own.push(x)
    this.shopX = (own[0] + own.at(-1) + 1) / 2 * T; this.shopZ = this.at(this.tall - 1) + 2.6; this.roofY = 4.2; this.shopHalf = own.length * T / 2
    this.plan()
    const walls = this.walls = new Batch(), floor = this.floor = new Batch()
    for (let z = 0; z < this.tall; z++) for (let x = 0; x < this.wide; x++) {
      const t = this.tile(x, z)
      if (isStreet(t)) this.pavement(x, z, t)
      else if (t === K.WATER) this.canal(x, z)
      else if (this.yard(x, z)) this.tracks(x, z)
      else this.building(x, z, t)
    }
    this.roofs()
    this.fronts()
    this.landmark()
    this.beyond()
    const add = (batch, material, caster) => {
      if (batch.empty) return null
      const m = new THREE.Mesh(batch.geometry(), material)
      m.userData.caster = caster
      m.matrixAutoUpdate = false
      this.group.add(m)
      return m
    }
    add(walls, this.solid, true)
    this.floorMesh = add(floor, this.ground, false)
    // Where each corner of the ground is in tiles, for anything drawn along the streets.
    const g = this.floorMesh.geometry, p = g.attributes.position, tile = new Float32Array(p.count * 2)
    for (let i = 0; i < p.count; i++) { tile[i * 2] = p.getX(i) / T; tile[i * 2 + 1] = this.tileAt(p.getZ(i)) }
    g.setAttribute('aTile', new THREE.BufferAttribute(tile, 2))
    return this.heightMap()
  }
  // Decide heights first: anything standing just south of a street stays low, so the camera
  // can always see the pavement behind it.
  plan() {
    this.heights = new Map()
    this.kinds = new Map()
    const c = this.city, shopAt = new Map()
    for (let h = 0; h < c.hook_count; h++) if (c.hooks[h].kind !== K.POST) shopAt.set(c.hooks[h].house, h)
    for (let z = 0; z < this.tall; z++) for (let x = 0; x < this.wide; x++) {
      const t = this.tile(x, z)
      if (isStreet(t) || t === K.WATER) continue
      const behind = isStreet(this.tile(x, z - 1)), lot = Math.floor(x / 2), r = hash(lot, z, 1)
      let h = behind ? 2.7 + r * .5 : 5.0 + r * 2.4
      if (z === 0) h = 5.6 + r * 2.6
      if (z >= this.tall - 1) h = 2.4 + r * .5
      if (t === K.SHOP) h = this.bare(x) ? 4.2 : 2.9
      const hook = shopAt.get(z * W + x)
      if (hook !== undefined && c.hooks[hook].face === 0) h = behind ? 3.9 : 7.6
      if (hook !== undefined && c.hooks[hook].kind === K.THEATRE) h = behind ? 5 : 9.2
      if (c.district === 6 && c.mode !== 3 && x > 7 && x < 13 && z > 2 && z < 6) h = 7.6
      this.heights.set(x + ',' + z, h)
    }
  }
  // Roof heights on an even grid over the ground, for the light field to march through.
  heightMap() {
    const cell = 1, m = MARGIN_LIGHT, w = Math.ceil((this.wide * T + m * 2) / cell), h = Math.ceil((this.length + m * 2) / cell), data = new Uint8Array(w * h)
    let row = -this.pad
    for (let j = 0; j < h; j++) {
      const wz = (j + .5) * cell - m
      while (this.edges[row + this.pad + 1] < wz) row++
      for (let i = 0; i < w; i++) {
        const x = Math.floor(((i + .5) * cell - m) / T)
        data[j * w + i] = Math.min(255, (this.tile(x, row) >= 0 ? this.height(x, row) : 6) / 20 * 255)
      }
    }
    this.heightTexture?.dispose()
    const t = this.heightTexture = new THREE.DataTexture(data, w, h, THREE.RedFormat, THREE.UnsignedByteType)
    t.unpackAlignment = 1
    t.magFilter = t.minFilter = THREE.LinearFilter
    t.needsUpdate = true
    return { texture: t, x: -m, z: -m, wide: w * cell, tall: h * cell }
  }
  pavement(x, z, t) {
    if (t === K.BRIDGE) return this.canal(x, z, true)
    const f = this.floor.frame(), X = x * T, Z = this.at(z), D = this.deep(z)
    const wall = (dx, dz) => { const q = this.tile(x + dx, z + dz); return q !== -1 && !isStreet(q) && q !== K.WATER }
    const n = wall(0, -1), s = wall(0, 1), w = wall(-1, 0), e = wall(1, 0)
    const ao = (a, b) => (a && b ? .45 : a || b ? .6 : 1)
    const road = t === K.ARCADE ? { layer: L.sidewalk, tint: [.72, .68, .66], scale: .22 } : { layer: L.asphalt, scale: .115 }
    f.quad([X, 0, Z + D], [X + T, 0, Z + D], [X + T, 0, Z], [X, 0, Z], [0, 1, 0], road, null, [ao(s, w), ao(s, e), ao(n, e), ao(n, w)].map(v => .4 + v * .6))
    // Kerbs along every wall.
    const P = 1.15, H = .13, slab = { layer: L.sidewalk, tint: [.85, .82, .86], scale: .24 }
    const strip = (x0, z0, x1, z1) => {
      const k = [.55, .55, .55, .55]
      f.quad([x0, H, z1], [x1, H, z1], [x1, H, z0], [x0, H, z0], [0, 1, 0], slab, null, x1 - x0 > z1 - z0 ? (z0 === Z ? [.95, .95, .5, .5] : [.5, .5, .95, .95]) : (x0 === X ? [.5, .95, .95, .5] : [.95, .5, .5, .95]))
      this.walls.frame().box(x0, 0, z0, x1, H, z1, { layer: L.sidewalk, tint: [.6, .58, .62], scale: .24 }, 'fblr')
      void k
    }
    if (n) strip(X, Z, X + T, Z + P)
    if (s) strip(X, Z + D - P, X + T, Z + D)
    if (w) strip(X, Z + (n ? P : 0), X + P, Z + D - (s ? P : 0))
    if (e) strip(X + T - P, Z + (n ? P : 0), X + T, Z + D - (s ? P : 0))
    if (t === K.ARCADE) this.arcade(X, Z, x, D)
    const r = hash(x, z, 5), b = this.walls.frame()
    if (r < .3 && t === K.STREET) {
      // A manhole, flush but for its rim.
      b.tube([X + 2.2 + r * 4, 0, Z + 3 + r], [X + 2.2 + r * 4, .035, Z + 3 + r], .48, .46, { layer: L.tin, tint: [.35, .34, .36], metal: .8, rough: .8 }, 14, true)
    }
    // Street lamps: always lit, always dim. Somebody forgot to turn them off.
    if (r > .56 && (n || s) && x % 2 === 0) lamp(b, lookAt(this.city, x, z), X + .5, n ? Z + P - .1 : Z + D - P + .1, !n, this.lamps)
    // Strings of lanterns from roof to roof, clear of the brackets.
    const look = lookAt(this.city, x, z), every = look.lamp === 'paper' ? 2 : look.lamp === 'globes' ? 3 : 0
    if (every && t === K.STREET && x % every === 1 && z > 0 && this.tile(x, z - 1) !== -1 && !isStreet(this.tile(x, z - 1)) && !isStreet(this.tile(x, z + 1))) overhead(b, look, X, Z + .1, X + 1.5, Z + D - .1, 5.6, this.lamps, r)
    if (t === K.STOP) this.stop(X, Z, D)
    if (t === K.FERRY) this.pier(X, Z, x, D)
  }
  arcade(X, Z, x, D) {
    // Glass and iron overhead: dry underneath, and see-through from above.
    const b = this.walls.frame()
    for (const u of [0, T / 2, T]) b.box(X + u - .05, 4.0, Z, X + u + .05, 4.14, Z + D, IRON, 'lrtd')
    for (const v of [.15, D - .15]) b.box(X, 4.0, Z + v - .06, X + T, 4.18, Z + v + .06, IRON)
    for (const [u, v] of [[.2, .25], [.2, D - .25]]) if (x % 2 === 0) b.tube([X + u, 0, Z + v], [X + u, 4, Z + v], .09, .07, { ...IRON, tint: [.22, .28, .3] }, 8)
    for (let k = 0; k < 3; k++) { const u = X + 1 + k * 2; b.box(u - .12, 3.45, Z + D / 2 - .12, u + .12, 3.72, Z + D / 2 + .12, { layer: L.plaster, tint: [1, .5, .22], glow: 1.6 }, 'fblrd'); b.box(u - .01, 3.72, Z + D / 2 - .01, u + .01, 4, Z + D / 2 + .01, IRON) }
    this.lamps.push([X + T / 2, 3.5, Z + D / 2, 7, 1.5, .7, .3])
  }
  stop(X, Z, D) {
    const b = this.walls.frame()
    b.box(X + .4, 0, Z + .3, X + .55, 5.2, Z + .45, IRON); b.box(X + T - .55, 0, Z + .3, X + T - .4, 5.2, Z + .45, IRON)
    b.box(X, 5.1, Z + .1, X + T, 5.25, Z + 2.6, { layer: L.tin, tint: [.5, .42, .34], metal: .5, scale: .3 })
    b.box(X + 1.4, .5, Z + .5, X + T - 1.4, .6, Z + 1, { layer: L.wood, scale: .5 })
    b.box(X + 1.2, 4.86, Z + 2.4, X + T - 1.2, 5.06, Z + 2.5, { layer: L.plaster, tint: [1, .72, .3], glow: 1.9 }, 'fd')
    this.lamps.push([X + T / 2, 4.6, Z + 2.2, 9, 2.4, 1.5, .6])
  }
  pier(X, Z, x, D) {
    const b = this.walls.frame(), side = x === 0 ? -1 : 1, ex = x === 0 ? X - 5 : X + T
    b.box(ex, -.25, Z + 1, ex + 5, .02, Z + D - 1, { layer: L.wood, tint: [.6, .5, .45], scale: .3 })
    for (const u of [.3, 2.5, 4.7]) for (const v of [1.1, D - 1.1]) b.tube([ex + u, -1.6, Z + v], [ex + u, .7, Z + v], .14, .12, { layer: L.wood, tint: [.4, .34, .3], scale: .6 }, 7, true)
    this.lamps.push([ex + (side < 0 ? .5 : 4.5), 1.6, Z + 1.2, 8, 2.2, 1.1, .4])
  }
  canal(x, z, open) {
    const f = this.floor.frame(), X = x * T, Z = this.at(z), D = this.deep(z)
    f.quad([X, -1.1, Z + D], [X + T, -1.1, Z + D], [X + T, -1.1, Z], [X, -1.1, Z], [0, 1, 0], { layer: L.tar, glow: 1 })
    const b = this.walls.frame(), stone = { layer: L.brick, tint: [.55, .52, .56], scale: .36 }
    if (this.tile(x, z - 1) !== K.WATER && this.tile(x, z - 1) !== K.BRIDGE) { b.quad([X, -1.6, Z], [X + T, -1.6, Z], [X + T, 0, Z], [X, 0, Z], [0, 0, 1], stone); if (!open) this.railing(X, Z - .15, X + T, Z - .15) }
    if (this.tile(x, z + 1) !== K.WATER && this.tile(x, z + 1) !== K.BRIDGE) { b.quad([X + T, -1.6, Z + D], [X, -1.6, Z + D], [X, 0, Z + D], [X + T, 0, Z + D], [0, 0, -1], stone); if (!open) this.railing(X, Z + D + .15, X + T, Z + D + .15) }
  }
  railing(x0, z0, x1, z1) {
    const b = this.walls.frame()
    for (const y of [.55, 1.0]) b.tube([x0, y, z0], [x1, y, z1], .04, .04, IRON, 5)
    for (let k = 0; k <= 3; k++) b.tube([x0 + (x1 - x0) * k / 3, 0, z0], [x0 + (x1 - x0) * k / 3, 1.05, z0], .05, .05, IRON, 5)
  }
  building(x, z, t) {
    const X = x * T, Z = this.at(z), D = this.deep(z), h = this.height(x, z), b = this.walls.frame()
    const lot = Math.floor(x / 2), r = hash(lot, z, 2), r2 = hash(x, z, 3)
    const look = lookAt(this.city, x, z), skin = this.skin(x, z), flat = t === K.SHOP && this.bare(x)
    void r
    const sides = [[0, 1, 0, X, Z + D], [0, -1, Math.PI, X + T, Z], [1, 0, Math.PI / 2, X + T, Z + D], [-1, 0, -Math.PI / 2, X, Z]]
    for (const [dx, dz, angle, ox, oz] of sides) {
      const other = this.height(x + dx, z + dz), edge = this.tile(x + dx, z + dz)
      if (other >= h) continue
      const base = edge === -1 ? 0 : other
      b.frame(ox, 0, oz, angle, dx ? D / T : 1)
      b.quad([0, base, 0], [T, base, 0], [T, h, 0], [0, h, 0], [0, 0, 1], skin, null, [.5, .5, 1, 1])
      // Parapet, with a stone cap that catches the light.
      if (flat) {
        const P = .55
        b.quad([0, h, 0], [T, h, 0], [T, h + P, 0], [0, h + P, 0], [0, 0, 1], skin)
        b.quad([T, h, -.32], [0, h, -.32], [0, h + P, -.32], [T, h + P, -.32], [0, 0, -1], skin, null, [.5, .5, .9, .9])
        b.box(-.05, h + P, -.4, T + .05, h + P + .14, .1, { layer: L.sidewalk, tint: [.5, .46, .52], scale: .3 }, 'fblrtd')
      }
      this.pane = look.window
      if (isStreet(edge) && t !== K.HOUSE) this.sideWall(b, h, r2, dz === 1)
      else if (isStreet(edge) && dz !== 1) this.sideWall(b, h, r2, false)
      else if (h - base > 2.6 && hash(x, z, dx * 3 + dz + 9) > .5) this.windowAt(b, 1.4, base + 1.1, hash(x, z, 31 + dx) * .98 + .01)
    }
    b.frame()
    if (flat) b.quad([X, h, Z + D], [X + T, h, Z + D], [X + T, h, Z], [X, h, Z], [0, 1, 0], { layer: L.tar, scale: .16, tint: [.95, .92, 1.05], shift: r2 })
  }
  skin(x, z) { const w = lookAt(this.city, x, z).walls, lot = Math.floor(x / 2); return { ...w[Math.floor(hash(lot, z, 7) * w.length)], shift: hash(lot, z, 9) * 3 } }
  // One roof for each stretch of a row that stands at the same height.
  roofs() {
    const b = this.walls
    for (let z = 0; z < this.tall; z++) for (let x = 0; x < this.wide;) {
      const h = this.height(x, z), t = this.tile(x, z), look = lookAt(this.city, x, z)
      let e = x + 1
      const flat = e => this.tile(e, z) === K.SHOP && this.bare(e)
      if (h > 0 && !flat(x)) { while (e < this.wide && e - x < 4 && !flat(e) && Math.abs(this.height(e, z) - h) < .001 && lookAt(this.city, e, z) === look) e++; roof(b, look, x * T, h, this.at(z), (e - x) * T, this.deep(z), hash(x, z, 23), this.skin(x, z)) }
      x = e
    }
  }
  // The thing you could describe to somebody who was lost.
  landmark() {
    const c = this.city, b = this.walls, at = z => this.at(z)
    if (c.mode === 3) return
    const put = (name, x, y, z, s, ...more) => { const lamps = []; b.root(x, y, z, s); landmarks[name](b, 0, 0, lamps, ...more); b.unroot(); for (const l of lamps) this.lamps.push([x + l[0] * s, y + l[1] * s, z + l[2] * s, l[3] * Math.max(.8, s), ...l.slice(4).map(v => v * s)]) }
    const beam = (x, y, z, long, wide, tint, move) => this.beams.add(x, y, z, long, wide, tint, move)
    const theatre = this.shops.find(s => s.theatre && Math.abs(s.x / T - 9.5) < 1)
    if (c.district === 0) put('mast', 6.5 * T, 1.0, at(1) + 1, .64)
    if (c.district === 1) put('hall', 7.5 * T, .3, at(1) - .5, .74)
    if (c.district === 2 && theatre) {
      put('palace', theatre.x, 0, theatre.z, 1, theatre.H)
      for (const s of [-1, 1]) beam(theatre.x + s * 7, theatre.H + 7, theatre.z - 4, 46, 5, [.34, .27, .17], (m, t) => m.rotation.set(-.35 + Math.sin(t * .21 + s) * .22, 0, -s * .28 + Math.sin(t * .16 + s * 2) * .42))
    }
    if (c.district === 3) put('station', 7.2 * T, 0, at(1) - .5, .66)
    if (c.district === 4) { const x = 17.9 * T, z = at(1) - 1; put('harbour', x, 0, z, .74); for (const s of [0, Math.PI]) beam(x, 16.3, z, 74, 6, [.20, .27, .34], (m, t) => { m.rotation.order = 'YXZ'; m.rotation.set(Math.PI / 2 - .02, t * .32 + s, 0) }) }
    if (c.district === 5) put('tower', 11 * T, 0, at(1) - 2.5, .66)
    if (c.district === 6) { const z0 = at(3), z1 = at(6); put('power', 10.5 * T, 0, (z0 + z1) / 2, 1, 7.6, 14.6, z1 - z0) }
    if (c.district === 7) { put('mast', 9.5 * T, 1.0, at(1), .6); put('hall', 17.5 * T, .3, at(1) - .5, .6); put('station', 2 * T, 0, at(1) - 1.5, .5) }
  }
  windowAt(b, u, v, lit, w = 1.15, h = 1.5) {
    const frame = { layer: L.wood, tint: [.36, .33, .36], scale: .8 }
    const glass = lit ? { layer: L.plaster, tint: lit > .95 ? [.42, .62, 1] : (this.pane ?? [1, .56, .24]).map((v, i) => v * (i ? .92 + lit * .16 : 1)), glow: -lit, scale: .3 } : { layer: L.tin, tint: [.10, .12, .17], rough: .22, scale: .05 }
    b.quad([u, v, .015], [u + w, v, .015], [u + w, v + h, .015], [u, v + h, .015], [0, 0, 1], glass)
    b.box(u - .08, v - .08, 0, u, v + h + .08, .09, frame); b.box(u + w, v - .08, 0, u + w + .08, v + h + .08, .09, frame)
    b.box(u, v + h, 0, u + w, v + h + .09, .09, frame); b.box(u + w / 2 - .025, v, 0, u + w / 2 + .025, v + h, .05, frame, 'flr'); b.box(u, v + h * .55, 0, u + w, v + h * .55 + .05, .05, frame, 'ftd')
    b.box(u - .16, v - .2, 0, u + w + .16, v - .07, .2, { layer: L.sidewalk, tint: [.6, .56, .6], scale: .4 })
  }
  // Blank frontage: windows, a drainpipe, a boarded door, a rolled shutter.
  sideWall(b, h, r, south) {
    const lit = k => { const v = hash(Math.floor(r * 997), k, 4); return v > .86 ? 0 : .02 + v * 1.1 }
    if (h > 5) { this.windowAt(b, 1.0, 3.5, lit(1)); this.windowAt(b, 3.7, 3.5, lit(2)) }
    if (r < .4) {
      b.box(1.1, .1, 0, 3.9, 2.7, .05, { layer: L.tin, tint: [.42, .4, .46], metal: .6, scale: .55 }, 'f', .6)
      b.box(.95, 2.7, 0, 4.05, 3.0, .28, { layer: L.tin, tint: [.3, .28, .33], metal: .5 }, 'fblrtd')
    } else if (r < .7) { this.windowAt(b, 1.1, 1.0, lit(3), 1.3, 1.4); this.windowAt(b, 3.6, 1.0, lit(4), 1.3, 1.4) } else {
      b.box(2.2, .1, 0, 3.4, 2.4, .06, { layer: L.wood, tint: [.42, .3, .32], scale: .45 }, 'f', .6)
      b.box(2.05, .1, 0, 2.2, 2.55, .12, { layer: L.wood, tint: [.3, .26, .3] }); b.box(3.4, .1, 0, 3.55, 2.55, .12, { layer: L.wood, tint: [.3, .26, .3] }); b.box(2.05, 2.4, 0, 3.55, 2.55, .14, { layer: L.wood, tint: [.3, .26, .3] })
    }
    b.tube([5.55, .1, .12], [5.55, h + .2, .12], .09, .09, { layer: L.tin, tint: [.4, .36, .38], metal: .7 }, 6)
    for (const y of [1.4, 3.4]) if (y < h) b.box(5.42, y, 0, 5.68, y + .1, .22, IRON)
    if (south && r > .5) { b.box(.3, h - 1.2, 0, 1.2, h - .5, .5, { layer: L.tin, tint: [.6, .6, .62], metal: .5, scale: .8 }); b.tube([.75, h - .85, .5], [.75, h - .85, .53], .28, .28, { ...IRON, tint: [.1, .1, .1] }, 10, true) }
  }
  // Shop fronts. Parts that move or change colour are instanced; see `update`.
  fronts() {
    const c = this.city, b = this.walls
    const order = [...Array(c.hook_count).keys()].sort((p, q) => (c.hooks[p].kind === K.POST) - (c.hooks[q].kind === K.POST))
    for (const h of order) {
      const hook = c.hooks[h], x = hook.house % W, z = Math.floor(hook.house / W)
      if (hook.kind === K.POST) { this.post(h, x, z); continue }
      const angle = [0, Math.PI / 2, -Math.PI / 2][hook.face]
      const cx = (x + .5) * T + (hook.face === 1 ? T / 2 : hook.face === 2 ? -T / 2 : 0), cz = hook.face === 0 ? this.at(z + 1) : this.at(z + .5)
      const H = this.height(x, z), wide = hook.kind === K.THEATRE ? 4.9 : 4.2, theatre = hook.kind === K.THEATRE
      const shop = { h, x: cx, z: cz, angle, H, wide, tall: theatre ? 3.5 : 3.05, theatre, board: false, face: hook.face, house: [(x + .5) * T, this.at(z + (hook.face ? .5 : 1))], y: 0 }
      b.frame(cx, 0, cz, angle)
      const w = wide / 2, wood = { layer: L.wood, tint: [.42, .3, .32], scale: .6 }, stone = { layer: L.sidewalk, tint: [.52, .47, .53], scale: .3 }
      // The opening: jambs, a sill and a lintel thick enough to cast a shadow.
      b.box(-w - .3, .1, 0, -w, shop.tall + .3, .3, wood); b.box(w, .1, 0, w + .3, shop.tall + .3, .3, wood)
      b.box(-w - .3, shop.tall + .1, 0, w + .3, shop.tall + .62, .42, wood, 'fblrtd')
      b.box(-w, .1, 0, w, .42, .24, stone)
      b.box(-w - .42, shop.tall + .62, 0, w + .42, shop.tall + .74, .52, stone, 'fblrtd')
      for (const s of [-1, 1]) { b.box(s * (w + .15) - .05, 2.05, .3, s * (w + .15) + .05, 2.12, .62, IRON); b.box(s * (w + .15) - .02, 1.95, .54, s * (w + .15) + .02, 2.1, .58, IRON) }
      // Where the sign hangs.
      const signY = theatre ? 7 : hook.face === 0 ? H > 6 ? 5.75 : H + 1.75 : 4.6
      // Two brackets facing each other over a lane: smaller, and one hung higher than the other.
      const facing = hook.face > 0 && [...Array(c.hook_count).keys()].some(k => c.hooks[k].face && c.hooks[k].face !== hook.face && c.hooks[k].kind !== K.POST && c.hooks[k].house === hook.house + (hook.face === 1 ? 2 : -2))
      shop.size = facing ? 2.15 : undefined
      shop.sign = hook.face === 0 ? [cx, signY, cz + .5] : [cx + (hook.face === 1 ? 1 : -1) * (facing ? 1.35 : 1.85), signY + (facing && hook.face === 2 ? .9 : 0), cz + .2]
      if (hook.face === 0 && H <= 6) {
        // A steel frame on the roof edge.
        for (const s of [-1.5, 1.5]) { b.box(s - .06, H, .14, s + .06, H + 3.5, .26, IRON); b.tube([s, H + 2.6, .2], [s, H + .5, -1.6], .045, .045, IRON, 5) }
        for (const y of [.35, 3.4]) b.box(-1.56, H + y, .15, 1.56, H + y + .1, .25, IRON)
      } else if (hook.face === 0) {
        for (const s of [-1, 1]) for (const y of [-.7, .7]) b.tube([s * 1.2, signY + y, 0], [s * 1.2, signY + y, .42], .035, .035, IRON, 5)
        b.box(-w - .3, H - .75, 0, w + .3, H - .55, .16, stone, 'fblrtd')
      } else {
        const s = hook.face === 1 ? 1 : -1
        b.frame()
        b.box(Math.min(cx, cx + s * (facing ? 2.6 : 3.6)), signY + 1.62, cz + .05, Math.max(cx, cx + s * (facing ? 2.6 : 3.6)), signY + 1.74, cz + .17, IRON, 'fblrtd')
        b.tube([cx, signY + 2.5, cz + .11], [cx + s * 2.8, signY + 1.7, cz + .11], .03, .03, IRON, 4)
        for (const u of [.8, 2.9]) b.tube([cx + s * u, signY + 1.62, cz + .11], [cx + s * u, signY + 1.2, cz + .13], .02, .02, IRON, 4)
      }
      if (theatre) this.marquee(b.frame(cx, 0, cz, angle), shop)
      shop.hung = shop.sign
      this.shops.push(shop)
      if (hook.kind === K.BOARD) this.lease(h, true)
    }
    this.instances()
  }
  post(h, x, z) {
    const b = this.walls.frame(), hook = this.city.hooks[h], pz = this.at(z) + .95
    // Stand the post wherever its sign covers nobody else's, as the camera sees it.
    const seen = (X, Y, Z) => [X, Y * .74 - Z * .67], room = X => { const [u, v] = seen(X + .15, 3.35, pz); return Math.min(...this.shops.map(s => { const [p, q] = seen(...s.sign); return Math.hypot(u - p, (v - q) * 1.1) }), 9) }
    const free = X => { const t = Math.floor(X / T); return isStreet(this.tile(t, z)) && t === Math.floor(hook.x) || X % T < .01 && isStreet(this.tile(t, z)) && isStreet(this.tile(t - 1, z)) }
    const px = [0, 2.2, -1.6, 3, -3].map(d => hook.x * T + d).filter(free).reduce((a, e) => room(e) > room(a) + .3 && room(a) < 3.1 ? e : a, hook.x * T)
    b.tube([px - 1.2, 0, pz], [px - 1.2, 4.9, pz], .11, .08, IRON, 8); b.tube([px - 1.2, 0, pz], [px - 1.2, .5, pz], .2, .15, IRON, 8)
    b.box(px - 1.25, 4.75, pz - .05, px + 1.35, 4.85, pz + .05, IRON, 'fblrtd'); b.tube([px - 1.2, 3.9, pz], [px - .2, 4.75, pz], .035, .035, IRON, 4)
    for (const u of [-.6, 1]) b.tube([px + u, 4.75, pz], [px + u, 4.4, pz + .02], .018, .018, IRON, 4)
    this.shops.push({ h, x: px, z: pz, post: true, angle: 0, H: 0, sign: [px + .15, 3.35, pz + .08] })
  }
  marquee(b, s) {
    const w = s.wide / 2 + .5, gold = { layer: L.plaster, tint: [.85, .55, .25], metal: .5, scale: .3 }, y = s.tall + .8
    b.box(-w, y, 0, w, y + .75, 1.9, { layer: L.plaster, tint: [.5, .1, .16], scale: .3 }, 'fblrtd'); b.box(-w - .08, y + .75, 0, w + .08, y + .9, 2, gold, 'fblrtd'); b.box(-w - .08, y - .1, 0, w + .08, y, 2, gold, 'fblrtd')
    for (let k = 0; k <= 11; k++) b.box(-w + k * w / 5.5 - .06, y + .3, 1.9, -w + k * w / 5.5 + .06, y + .42, 2, { layer: L.plaster, tint: [1, .7, .3], glow: 2.6 }, 'f')
    for (const u of [-w + .2, w - .2]) { b.box(u - .25, .1, .2, u + .25, y, .6, gold); b.box(u - .22, y + .9, 0, u + .22, s.H + .8, .3, { layer: L.plaster, tint: [.42, .14, .2] }); b.box(u - .06, y + 1.1, .3, u + .06, s.H + .5, .36, { layer: L.plaster, tint: [1, .24, .16], glow: 1.5 }, 'f') }
    // A stepped crown over the door.
    for (let k = 0; k < 4; k++) b.box(-1.9 + k * .45, s.H + k * .42, -.5, 1.9 - k * .45, s.H + .42 + k * .42, .25, k % 2 ? gold : { layer: L.plaster, tint: [.46, .3, .36] })
    this.lamps.push([s.x + Math.sin(s.angle) * 2.4, y + .2, s.z + Math.cos(s.angle) * 2.4, 11, 5, 2.6, .9])
  }
  // Halcyon's scaffold, which can go up on any roof, and come down again.
  scaffold() {
    const b = new Batch(), y = 1.4, steel = { layer: L.tin, tint: [.7, .72, .78], metal: .7, scale: .4 }
    for (const u of [-2.6, -.9, .9, 2.6]) { b.box(u - .07, 0, -.6, u + .07, y + 4.1, -.46, steel); b.tube([u, y + 2.4, -.5], [u, 0, -2.2], .05, .05, steel, 4) }
    b.box(-3.0, y - .16, -.45, 3.0, y, .12, steel, 'fblrtd'); b.box(-3.0, y + 3.9, -.45, 3.0, y + 4.06, .12, steel, 'fblrtd')
    for (const u of [-2, 0, 2]) b.box(u - .25, y + 4.1, .5, u + .25, y + 4.25, .9, steel, 'fblrtd')
    return b.geometry()
  }
  lease(h, on) {
    const s = this.shops.find(q => q.h === h); if (!s) return
    s.board = on
    s.sign = on ? [s.house[0], s.H + 3.35, s.house[1] + .05] : s.hung
    this.boarded = true
  }
  instances() {
    const shops = this.shops.filter(s => !s.post), n = shops.length
    this.fronted = shops
    const matrix = (s, u, v, d) => new THREE.Matrix4().makeRotationY(s.angle).setPosition(s.x + u * Math.cos(s.angle) + d * Math.sin(s.angle), v, s.z - u * Math.sin(s.angle) + d * Math.cos(s.angle))
    // Rooms behind the glass.
    const room = new THREE.InstancedBufferGeometry()
    room.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0]), 3))
    room.setIndex([0, 1, 2, 0, 2, 3])
    this.shopData = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4)
    this.shopData.setUsage(THREE.DynamicDrawUsage)
    room.setAttribute('aShop', this.shopData)
    room.setAttribute('aSize', new THREE.InstancedBufferAttribute(new Float32Array(shops.flatMap(s => [s.wide, s.tall])), 2))
    this.rooms = new THREE.InstancedMesh(room, this.inside, n)
    // Upstairs rooms appear when a shop grows.
    const shutter = new Batch()
    for (let k = 0; k < 13; k++) { const v = k / 13; shutter.quad([-.5, v, .0], [.5, v, .0], [.5, v + .058, .035], [-.5, v + .058, .035], [0, -.45, .9], { layer: L.tin, tint: [.62, .6, .7], metal: .55, scale: 1.3 }); shutter.quad([-.5, v + .058, .035], [.5, v + .058, .035], [.5, v + 1 / 13, 0], [-.5, v + 1 / 13, 0], [0, .6, .8], { layer: L.tin, tint: [.5, .48, .58], metal: .55, scale: 1.3 }) }
    shutter.box(-.5, -.02, -.01, .5, .03, .06, { ...IRON, tint: [.3, .3, .34] })
    this.shutters = new THREE.InstancedMesh(shutter.geometry(), this.solid, n)
    // Striped awnings, coloured by trade.
    const awn = new Batch(), stripes = 8
    for (let k = 0; k < stripes; k++) {
      const a = -.5 + k / stripes, e = a + 1 / stripes, m = { layer: L.leather, tint: k % 2 ? [.95, .9, .86] : [1, 1, 1], scale: .5 }, dark = k % 2 ? .55 : 1
      m.tint = m.tint.map(v => v * dark * 1.5)
      awn.quad([a, 0, .8], [e, 0, .8], [e, .5, 0], [a, .5, 0], [0, .85, .53], m)
      awn.quad([e, 0, .8], [a, 0, .8], [a, .5, 0], [e, .5, 0], [0, -.85, -.53], { ...m, tint: m.tint.map(v => v * .8) }, null, [.8, .8, .5, .5])
      awn.quad([a, -.2, .82], [e, -.2, .82], [e, 0, .8], [a, 0, .8], [0, 0, 1], m)
    }
    this.awnings = new THREE.InstancedMesh(awn.geometry(), this.solid, n)
    this.awnings.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(.15), 3)
    // Paper lanterns either side of the door.
    const lan = new Batch()
    const paper = { layer: L.plaster, tint: [1, .66, .34], glow: 2.4, scale: .5 }
    lan.tube([0, -.26, 0], [0, -.1, 0], .1, .24, paper, 10); lan.tube([0, -.1, 0], [0, .1, 0], .24, .24, paper, 10); lan.tube([0, .1, 0], [0, .26, 0], .24, .1, paper, 10, true)
    this.lanterns = new THREE.InstancedMesh(lan.geometry(), this.solid, n * 2)
    this.lanterns.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 6).fill(.1), 3)
    // Pavement tables: a round top, two stools and a candle.
    const tab = new Batch(), oak = { layer: L.wood, tint: [.8, .6, .5], scale: .8 }
    tab.tube([0, .1, 0], [0, .78, 0], .05, .05, IRON, 6); tab.tube([0, .78, 0], [0, .84, 0], .44, .44, oak, 14, true); tab.tube([0, .1, 0], [0, .14, 0], .26, .22, IRON, 10, true)
    for (const s of [-1, 1]) { tab.tube([s * .78, .1, .1], [s * .78, .52, .1], .04, .04, IRON, 5); tab.tube([s * .78, .52, .1], [s * .78, .58, .1], .22, .22, oak, 10, true) }
    tab.tube([0, .84, 0], [0, .98, 0], .035, .035, { layer: L.plaster, tint: [1, .7, .35], glow: 3 }, 6, true)
    this.tables = new THREE.InstancedMesh(tab.geometry(), this.solid, n * 2)
    // Upstairs: lit bay windows, then a roof garden.
    const up = new Batch(), bay = { layer: L.plaster, tint: [1, .60, .26], glow: 1.15, scale: .4 }
    for (const s of [-1.35, 0, 1.35]) { up.quad([s - .42, 0, .1], [s + .42, 0, .1], [s + .42, 1.25, .1], [s - .42, 1.25, .1], [0, 0, 1], bay); for (const e of [-.42, 0, .42]) up.box(s + e - .03, 0, .1, s + e + .03, 1.25, .16, { layer: L.wood, tint: [.3, .22, .25] }); up.box(s - .5, -.1, 0, s + .5, 0, .3, { layer: L.sidewalk, tint: [.6, .55, .6] }); up.box(s - .45, -.02, .16, s + .45, .16, .36, { layer: L.wood, tint: [.4, .28, .25] }); for (let k = 0; k < 6; k++) up.box(s - .38 + k * .14, .14, .18, s - .3 + k * .14, .3 + (k * 37 % 5) * .03, .3, { layer: L.leather, tint: [.35, .95, .4], rough: 1 }) }
    this.upstairs = new THREE.InstancedMesh(up.geometry(), this.solid, n)
    const garden = new Batch()
    for (const [u, d, s] of [[-1.9, -1.4, 1], [1.8, -1.2, 1.2], [.2, -2.8, .9]]) { garden.box(u - .4, 0, d - .4, u + .4, .5, d + .4, { layer: L.wood, tint: [.5, .36, .3] }); garden.tube([u, .5, d], [u, 1.3 * s, d], .06, .04, { layer: L.wood, tint: [.4, .3, .25] }, 5); for (let k = 0; k < 9; k++) { const a = k * 2.4, r = .34 * s; garden.tube([u + Math.cos(a) * r, 1.1 * s + k * .1, d + Math.sin(a) * r], [u + Math.cos(a) * r * .5, 1.6 * s + k * .1, d + Math.sin(a) * r * .5], .34 * s, .08, { layer: L.leather, tint: [.3, .8, .36], rough: 1.2 }, 6, true) } }
    for (let k = 0; k < 9; k++) { const u = -2.6 + k * .65; garden.box(u - .07, 2.35 - Math.sin(k / 8 * 3.14) * .35, -.55, u + .07, 2.5 - Math.sin(k / 8 * 3.14) * .35, -.42, { layer: L.plaster, tint: [1, .7, .35], glow: 2.6 }, 'fblrt') }
    garden.box(-2.7, 0, -.55, -2.62, 2.6, -.47, IRON); garden.box(2.62, 0, -.55, 2.7, 2.6, -.47, IRON)
    this.gardens = new THREE.InstancedMesh(garden.geometry(), this.solid, n)
    this.scaffolds = new THREE.InstancedMesh(this.scaffold(), this.solid, 8); this.boarded = true
    // A counter: a shelf across the front, a bell on it, and somewhere to queue.
    const bar = new Batch(), brass = { layer: L.tin, tint: [1, .72, .3], metal: .8, rough: .4 }
    bar.box(-1.75, .1, 1.0, 1.75, 1.02, 1.3, { layer: L.wood, tint: [.75, .32, .26], scale: .5 }); bar.box(-1.9, 1.02, .9, 1.9, 1.12, 1.5, { layer: L.wood, tint: [.95, .7, .5], scale: .6 }, 'fblrtd'); bar.tube([-1.2, 1.12, 1.2], [-1.2, 1.26, 1.2], .13, .03, brass, 10, true)
    for (const u of [-.5, .2, .9]) { bar.tube([u, 1.12, 1.2], [u, 1.24, 1.2], .13, .18, { layer: L.plaster, tint: [.9, .9, .85] }, 10); bar.tube([u, 1.22, 1.2], [u, 1.25, 1.2], .15, .15, { layer: L.plaster, tint: [1, .6, .25], glow: 1.2 }, 10, true) }
    for (const u of [-1.6, 1.6]) { bar.tube([u, 1.1, 1.0], [u, 2.2, 1.0], .035, .035, brass, 6); bar.tube([u, 2.0, 1.0], [u, 2.2, 1.0], .2, .06, { layer: L.plaster, tint: [1, .7, .34], glow: 3.4 }, 10) }
    this.counters = new THREE.InstancedMesh(bar.geometry(), this.solid, n)
    // A lounge: a rug, two deep chairs and a standard lamp.
    const den = new Batch(), plush = { layer: L.leather, tint: [.35, .5, .95], rough: .9, scale: .6 }
    den.box(-1.9, .1, .75, 1.9, .15, 2.15, { layer: L.leather, tint: [.75, .2, .28], scale: .5 }, 'fblrt'); den.box(-1.75, .15, .9, 1.75, .165, 2.0, { layer: L.leather, tint: [.95, .7, .4], scale: .5 }, 't')
    for (const u of [-1.15, 1.15]) { den.box(u - .5, .2, 1.05, u + .5, .58, 1.85, plush, 'fblrt'); den.box(u - .5, .58, 1.0, u + .5, 1.2, 1.22, plush, 'fblrt'); for (const e of [-.5, .38]) den.box(u + e, .55, 1.05, u + e + .12, .8, 1.8, { ...plush, tint: [.28, .4, .8] }, 'fblrt') }
    den.tube([0, .15, 1.15], [0, 1.9, 1.15], .035, .03, brass, 6); den.tube([0, .15, 1.15], [0, .2, 1.15], .2, .18, brass, 10, true); den.tube([0, 1.75, 1.15], [0, 2.15, 1.15], .36, .2, { layer: L.plaster, tint: [1, .62, .34], glow: 2.8 }, 12)
    this.lounges = new THREE.InstancedMesh(den.geometry(), this.solid, n)
    shops.forEach((s, i) => {
      this.rooms.setMatrixAt(i, matrix(s, 0, .42, .06))
      this.awnings.setMatrixAt(i, matrix(s, 0, s.tall + (s.theatre ? -9 : .02), .42).scale(new THREE.Vector3(s.wide + .5, 1, 1)))
      for (const [k, e] of [-1, 1].entries()) this.lanterns.setMatrixAt(i * 2 + k, matrix(s, e * (s.wide / 2 + .15), 1.72, .58))
      s.matrix = matrix
    })
    for (const m of [this.rooms, this.shutters, this.awnings, this.lanterns, this.tables, this.upstairs, this.gardens, this.counters, this.lounges, this.scaffolds]) {
      m.frustumCulled = false
      m.userData.caster = m === this.awnings || m === this.shutters
      this.group.add(m)
    }
    this.last = shops.map(() => '')
    this.colors = shops.map(() => [.12, .11, .14])
  }
  // Moves shutters, tints awnings and seats customers, from what the simulation says.
  update(city, dt, lights, tables) {
    const gone = new THREE.Matrix4().makeScale(0, 0, 0), d = this.shopData.array
    let moved = false
    this.fronted.forEach((s, i) => {
      const hook = city.hooks[s.h], sign = city.signs[s.h], open = hook.kind === K.BOARD ? 0 : hook.open, trade = hook.trade
      const room = Math.max(1, city.call('seats', s.h))
      const people = Math.min(1, hook.inside / Math.min(room, 14))
      d[i * 4] = open; d[i * 4 + 1] = trade; d[i * 4 + 2] += (people - d[i * 4 + 2]) * Math.min(1, dt * 2); d[i * 4 + 3] = (s.h * .618) % 1
      const key = `${open.toFixed(2)} ${trade} ${hook.level} ${tables} ${hook.fit}`
      const want = trade > 0 && open > 0 ? GASES[trade - 1].map(v => .16 + v * .75) : [.12, .11, .14], at = this.colors[i]
      for (let k = 0; k < 3; k++) at[k] += (want[k] - at[k]) * Math.min(1, dt * 2)
      this.awnings.instanceColor.setXYZ(i, ...at)
      const glow = Math.max(.06, open)
      for (const k of [0, 1]) this.lanterns.instanceColor.setXYZ(i * 2 + k, glow, glow, glow)
      if (key !== this.last[i]) {
        this.last[i] = key
        moved = true
        // The shutter rolls up into its box: shorter, and higher.
        const down = 1 - open * .93
        this.shutters.setMatrixAt(i, s.matrix(s, 0, .42 + s.tall * (1 - down), .12).scale(new THREE.Vector3(s.wide, s.tall * down, 1)))
        for (const k of [0, 1]) this.tables.setMatrixAt(i * 2 + k, open >= 1 && !s.theatre && !hook.fit && (hook.level >= 2 || (tables && k === 0)) ? s.matrix(s, k ? 1.35 : -1.35, .04, 1.65) : gone)
        this.counters.setMatrixAt(i, hook.fit === 1 && open > .5 ? s.matrix(s, 0, 0, 0) : gone); this.lounges.setMatrixAt(i, hook.fit === 2 && open > .5 ? s.matrix(s, 0, 0, .5) : gone)
        const upper = s.H > 6 ? null : s.H + .2
        this.upstairs.setMatrixAt(i, hook.level >= 3 ? (upper === null ? s.matrix(s, 0, 5.9 > s.H - 1.4 ? s.H - 1.75 : 5.9, .02).scale(new THREE.Vector3(1, .8, 1)) : s.matrix(s, 0, 3.0, .02).scale(new THREE.Vector3(1, .45, 1))) : gone)
        this.gardens.setMatrixAt(i, hook.level >= 4 ? s.matrix(s, 0, s.H, 0) : gone)
      }
      if (open > .02) {
        const e = Math.sin(s.angle), f = Math.cos(s.angle), warm = open * (.75 + .25 * hook.level) * 5
        lights.add(s.x + e * 1.4, 1.5, s.z + f * 1.4, 9, warm, warm * .52, warm * .2, 2.4)
        if (hook.level >= 3) lights.add(s.x + e, s.H - .5, s.z + f, 7, 2.6, 1.4, .55, 2)
      }
      void sign
    })
    if (this.boarded) {
      this.boarded = false
      const up = this.shops.filter(s => s.board).slice(0, 8)
      up.forEach((s, i) => this.scaffolds.setMatrixAt(i, new THREE.Matrix4().setPosition(s.house[0], s.H, s.house[1])))
      this.scaffolds.count = up.length; this.scaffolds.instanceMatrix.needsUpdate = true
    }
    this.shopData.needsUpdate = true
    this.awnings.instanceColor.needsUpdate = this.lanterns.instanceColor.needsUpdate = true
    if (moved) for (const m of [this.shutters, this.tables, this.upstairs, this.gardens, this.counters, this.lounges]) m.instanceMatrix.needsUpdate = true
    for (const l of this.lamps) lights.add(...l, 2)
  }
  // Open water south of the last district, all the way to the far shore.
  sea(b, f) {
    const Z = this.length, stone = { layer: L.brick, tint: [.55, .52, .56], scale: .36 }, x0 = -40 * T, x1 = (this.wide + 40) * T
    for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) { const a = x0 + (x1 - x0) * i / 12, e = x0 + (x1 - x0) * (i + 1) / 12, c = Z + 4 + j * 40; f.quad([a, -1.1, c + 40], [e, -1.1, c + 40], [e, -1.1, c], [a, -1.1, c], [0, 1, 0], { layer: L.tar, glow: 1 }) }
    b.box(x0, -2, Z, x1, .02, Z + 4, { layer: L.sidewalk, tint: [.6, .56, .62], scale: .24 }, 'ft'); void stone
    for (let k = -8; k < this.wide + 8; k++) { b.tube([k * T + 1, 0, Z + 3.5], [k * T + 1, .75, Z + 3.5], .2, .16, IRON, 8, true); if (k % 3 === 0) { const u = k * T + 4; b.tube([u, 0, Z + 3], [u, 3.6, Z + 3], .08, .05, IRON, 6); b.box(u - .16, 3.5, Z + 2.84, u + .16, 3.9, Z + 3.16, { layer: L.plaster, tint: [1, .55, .2], glow: 2.6 }, 'fblr'); if (k >= 0 && k < this.wide) this.lamps.push([u, 3.6, Z + 3, 9, 2.4, 1.2, .4]) } }
  }
  // The rest of the city: too far to visit, close enough to feel dark.
  beyond() {
    const b = this.walls.frame(), M = MARGIN, f = this.floor.frame()
    const sea = this.city.pylon_count > 0
    if (sea) this.sea(b, f)
    for (let z = -M - 4; z < (sea ? this.tall : this.tall + 3); z++) for (let x = -M - 3; x < this.wide + M + 3; x++) {
      if (x >= 0 && x < this.wide && z >= 0 && z < this.tall) continue
      const X = x * T, Z = this.at(z), D = this.deep(z)
      const edge = z >= 0 && z < this.tall ? this.tile(x < 0 ? 0 : this.wide - 1, z) : -1
      if (edge === K.WATER || edge === K.FERRY) { f.quad([X, -1.1, Z + D], [X + T, -1.1, Z + D], [X + T, -1.1, Z], [X, -1.1, Z], [0, 1, 0], { layer: L.tar, glow: 1 }); continue }
      if (edge === K.GATE || (x >= -1 && x <= this.wide && edge !== -1 && isStreet(edge))) { f.quad([X, 0, Z + D], [X + T, 0, Z + D], [X + T, 0, Z], [X, 0, Z], [0, 1, 0], { layer: L.asphalt, scale: .115 }); continue }
      const far = z < 0 ? -z : 0, r = hash(x >> 1, z, 41), r2 = hash(x, z, 42)
      if (r2 < .12 && far > 1) continue
      let h = far ? 5 + r * 5 + Math.min(far, 7) * r * 2.4 : z >= this.tall ? 1.6 + r * 1.4 : 4 + r * 4
      if (far > 3 && r > .8) h += 9
      const bx = Math.max(0, Math.min(this.wide - 1, x)), bz = Math.max(0, Math.min(this.tall - 1, z)), look = lookAt(this.city, bx, bz), base = look.walls[Math.floor(r * 2.99)], skin = { ...base, tint: base.tint.map(v => v * .72), shift: r * 5 }
      b.quad([X, 0, Z + D], [X + T, 0, Z + D], [X + T, h, Z + D], [X, h, Z + D], [0, 0, 1], skin, null, [.35, .35, 1, 1])
      b.quad([X, 0, Z], [X, 0, Z + D], [X, h, Z + D], [X, h, Z], [-1, 0, 0], skin, null, [.35, .35, 1, 1]); b.quad([X + T, 0, Z + D], [X + T, 0, Z], [X + T, h, Z], [X + T, h, Z + D], [1, 0, 0], skin, null, [.35, .35, 1, 1])
      roof(b, look, X, h, Z, T, D, r2, skin)
      if (far) for (let v = 1.6; v < h - 1.4; v += 2.5) for (const u of [.9, 3.6]) {
        const lit = hash(x * 7 + u, z, Math.round(v * 3)) > .93
        b.quad([X + u, v, Z + D + .03], [X + u + 1.3, v, Z + D + .03], [X + u + 1.3, v + 1.4, Z + D + .03], [X + u, v + 1.4, Z + D + .03], [0, 0, 1], lit ? { layer: L.plaster, tint: look.window, glow: .8 } : { layer: L.tin, tint: [.09, .10, .15], rough: .3, scale: .05 })
      }
    }
  }
}
export const IRON = { layer: L.tar, tint: [.42, .4, .46], metal: .7, rough: .62, scale: .6 }
