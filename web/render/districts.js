// What makes one district look unlike the next: its roofs, walls, window light, street lamps,
// air, and the one thing you could describe to somebody who was lost.
import * as THREE from 'three'
import * as G from './glsl.js'
import { layer as L } from './textures.js'
import { TILE as T } from './engine.js'
import { constants as K } from '../layout.js'

const IRON = { layer: L.tar, tint: [.42, .4, .46], metal: .7, rough: .62, scale: .6 }
// A pane that lights once the street is awake enough, or (for most of them) never does.
const pane = (tint, k, share) => { k = (k % 1 + 1) % 1; return k < share ? { layer: L.plaster, tint, glow: -(.04 + k / share * .9), scale: .3 } : { layer: L.tin, tint: tint.map(v => .10 + v * .05), rough: .25, scale: .08 } }
const lit = (tint, glow = 2.4) => ({ layer: L.plaster, tint, glow, scale: .3 })
const brick = (...tint) => ({ layer: L.brick, tint, scale: .36 }), plaster = (...tint) => ({ layer: L.plaster, tint, scale: .2 }), tin = (...tint) => ({ layer: L.tin, tint, scale: .3, metal: .35 }), wood = (...tint) => ({ layer: L.wood, tint, scale: .4 })
const GOLD = { layer: L.plaster, tint: [.95, .62, .24], metal: .5, scale: .3 }

// roof: which builder below. tiles: its colours. window: the light behind the glass.
// lamp: post, colour, reach. air: fog colour, sky above, sky below, thickness, shadow tint.
export const LOOKS = [
  { name: 'terraces', roof: 'gable', tiles: [[.62, .46, .56], [.52, .44, .60], [.70, .46, .46]], walls: [brick(1.1, .74, .66), brick(1, .66, .72), brick(1.15, .86, .70)], window: [1, .56, .24], lamp: 'post', light: [1, .50, .17], air: [[.066, .030, .086], [.14, .095, .21], [.060, .034, .080]], lean: [1.03, .98, 1.05] },
  { name: 'market', roof: 'barrel', tiles: [[.22, .62, .56], [.26, .54, .46], [.34, .60, .42]], walls: [plaster(.42, .60, .56), plaster(.66, .52, .40), wood(.62, .46, .34)], window: [1, .62, .26], lamp: 'paper', light: [1, .34, .12], air: [[.018, .056, .070], [.060, .15, .165], [.020, .050, .062]], lean: [.95, 1.02, 1.03] },
  { name: 'theatres', roof: 'mansard', tiles: [[.44, .26, .34], [.34, .30, .42], [.52, .24, .28]], walls: [plaster(1.02, .72, .56), plaster(.94, .50, .46), plaster(1.05, .84, .66)], window: [1, .70, .36], lamp: 'globes', light: [1, .74, .42], air: [[.070, .024, .050], [.175, .085, .130], [.074, .032, .054]], lean: [1.04, .98, 1.0] },
  { name: 'railway', roof: 'saw', tiles: [[.62, .72, .80], [.72, .74, .74], [.54, .66, .72]], walls: [brick(.60, .62, .72), brick(.72, .64, .60), tin(.42, .50, .54)], window: [.74, 1, .74], lamp: 'arc', light: [.62, 1, .70], air: [[.030, .070, .080], [.105, .190, .210], [.044, .070, .082]], lean: [.96, 1.02, 1.0] },
  { name: 'wharves', roof: 'shed', tiles: [[.78, .30, .24], [.26, .42, .66], [.74, .70, .62], [.24, .50, .50]], walls: [wood(.80, .36, .28), wood(.34, .48, .68), wood(.84, .80, .72), wood(.36, .56, .54)], window: [1, .72, .38], lamp: 'wharf', light: [.62, .86, 1], air: [[.028, .046, .080], [.075, .120, .190], [.028, .042, .070]], lean: [.96, 1, 1.05] },
  { name: 'paragon', roof: 'deck', tiles: [[.86, .90, 1], [.78, .84, .94]], walls: [plaster(1.10, 1.14, 1.22), plaster(.92, .98, 1.08), plaster(1.2, 1.2, 1.24)], window: [.70, .88, 1.1], lamp: 'tube', light: [.78, .92, 1.1], air: [[.056, .066, .096], [.155, .180, .240], [.066, .076, .104]], lean: [.98, 1, 1.05] },
  { name: 'works', roof: 'saw', tiles: [[.40, .26, .24], [.46, .30, .24], [.34, .26, .28]], walls: [brick(.92, .46, .36), brick(.70, .40, .36), brick(.82, .52, .40)], window: [1, .38, .10], lamp: 'brazier', light: [1, .30, .06], air: [[.074, .028, .024], [.150, .078, .066], [.066, .030, .028]], lean: [1.08, .97, .93] }
]
const mix = (x, z) => Math.floor((Math.sin(x * 12.9 + z * 78.2) * 43758.5 % 1 + 1) % 1 * 7)
// The last district is the whole city, so it borrows a block from everywhere else.
export function lookAt(city, x, z) {
  if (city.mode === 3) return LOOKS[(city.plan_number + city.step) % 7]
  if (city.district < 7) return LOOKS[city.district]
  return LOOKS[mix(Math.floor(x / 5), Math.floor(z / 4))]
}
export function air(shared, city) {
  const a = city.mode !== 3 && city.district === 7 ? [[.040, .034, .092], [.105, .105, .215], [.040, .036, .080]] : lookAt(city, 0, 0).air, set = (u, v) => u.value.setRGB(...v)
  set(shared.uFogColor, a[0]); set(shared.uSkyUp, a[1]); set(shared.uSkyDown, a[2])
  return city.district === 7 ? [1, .99, 1.05] : lookAt(city, 0, 0).lean
}

// ---- roofs. Local axes: u along the front, d towards the camera, v up from the wall head.
// Laid in courses, each lapping the one below, so a sign across the road picks out the edges.
function courses(b, u0, u1, d0, v0, d1, v1, n, mat, pinch = 0) {
  const len = Math.hypot(d1 - d0, v1 - v0), south = d0 > d1, nv = Math.abs(d1 - d0) / len, nd = (v1 - v0) / len * (south ? 1 : -1), lap = .07
  for (let i = 0; i < n; i++) {
    const s = i / n, e = (i + 1) / n, at = (k, up) => [d0 + (d1 - d0) * k + nd * up, v0 + (v1 - v0) * k + nv * up], [a, p] = at(s, lap), [c, q] = at(e, 0), [f, g] = at(s, -.01), i0 = pinch * s, i1 = pinch * e, shade = { ...mat, tint: mat.tint.map(v => v * (.86 + (i * 7 % 5) * .07)) }
    if (south) { b.quad([u0 + i0, p, a], [u1 - i0, p, a], [u1 - i1, q, c], [u0 + i1, q, c], [0, nv, nd], shade); b.quad([u0 + i0, g, f], [u1 - i0, g, f], [u1 - i0, p, a], [u0 + i0, p, a], [0, 0, 1], shade, null, [.5, .5, 1, 1]) }
    else b.quad([u1 - i0, p, a], [u0 + i0, p, a], [u0 + i1, q, c], [u1 - i1, q, c], [0, nv, nd], shade)
  }
}
const roofs = {
  // Terraces: a ridge along the street, stacks and pots, the odd lit dormer.
  gable(b, w, D, tile, wall, r, look) {
    const rise = Math.min(2.3, D * .36), m = { layer: L.wood, tint: tile, scale: .55, rough: .8 }
    courses(b, -.12, w + .12, D + .3, -.12, D / 2, rise, 6, m); courses(b, -.12, w + .12, -.3, -.12, D / 2, rise, 4, m)
    b.quad([0, 0, 0], [0, 0, D], [0, rise, D / 2], [0, rise, D / 2], [-1, 0, 0], wall); b.quad([w, 0, D], [w, 0, 0], [w, rise, D / 2], [w, rise, D / 2], [1, 0, 0], wall)
    b.box(-.14, rise - .03, D / 2 - .13, w + .14, rise + .13, D / 2 + .13, { ...m, tint: tile.map(v => v * .7) }, 'fblrt')
    const stack = u => { b.box(u, rise - 1.1, D / 2 - .45, u + .85, rise + 1.15, D / 2 + .35, brick(.86, .56, .52)); b.box(u - .08, rise + 1.1, D / 2 - .53, u + .93, rise + 1.27, D / 2 + .43, { layer: L.sidewalk, tint: [.56, .48, .5] }, 'fblrtd'); for (const k of [.2, .62]) b.tube([u + k, rise + 1.27, D / 2 - .05], [u + k, rise + 1.75, D / 2 - .05], .14, .11, { layer: L.leather, tint: [.86, .42, .28] }, 7) }
    stack(.35); if (w > 9 && r > .4) stack(w - 1.3)
    if (r > .35) dormer(b, w * (r > .7 ? .5 : .32) + .2, D * .74, rise * .32, 1.2, look, r * 1.9 % 1, m, wall)
  },
  // The market: long tin vaults with a strip of glass along the crown.
  barrel(b, w, D, tile, wall, r, look) {
    const rise = 1.75, n = 8, m = { layer: L.tin, tint: tile, scale: .5, metal: .25, rough: .7 }, at = k => { const a = k / n * Math.PI; return [D / 2 + Math.cos(a) * (D / 2 + .1), Math.sin(a) * rise] }
    for (let k = 0; k < n; k++) {
      const [d0, v0] = at(k), [d1, v1] = at(k + 1), crown = k === 3 || k === 4, a = (k + .5) / n * Math.PI, N = [0, Math.sin(a), Math.cos(a) * .8], len = Math.hypot(N[1], N[2]), g = crown ? pane(look.window, r * 7.7, .45) : m
      b.quad([0, v0, d0], [w, v0, d0], [w, v1, d1], [0, v1, d1], N.map(v => v / len), g)
      for (let u = 0; u <= w + .01; u += w / Math.round(w / 1.5)) { const s = .05; b.quad([u - s, v0 + .05, d0 + N[2] * .06], [u + s, v0 + .05, d0 + N[2] * .06], [u + s, v1 + .05, d1 + N[2] * .06], [u - s, v1 + .05, d1 + N[2] * .06], N.map(v => v / len), { ...m, tint: tile.map(v => v * (crown ? .7 : 1.35)) }) }
    }
    for (const [u, s] of [[0, -1], [w, 1]]) for (let k = 0; k < n; k++) { const [d0, v0] = at(s < 0 ? k + 1 : k), [d1, v1] = at(s < 0 ? k : k + 1); b.quad([u, 0, d0], [u, 0, d1], [u, v1, d1], [u, v0, d0], [s, 0, 0], wall) }
    b.box(-.06, -.12, D, w + .06, .1, D + .3, { ...m, tint: [.86, .60, .30] }, 'fblrtd')
  },
  // Theatreland: steep slate skirts, gilt cresting, a lit window in every one.
  mansard(b, w, D, tile, wall, r, look) {
    const inset = 1.0, rise = 1.9, m = { layer: L.wood, tint: tile, scale: .7, rough: .7 }
    courses(b, 0, w, D, 0, D - inset, rise, 6, m, inset); courses(b, 0, w, 0, 0, inset, rise, 3, m, inset)
    b.quad([0, 0, 0], [0, 0, D], [inset, rise, D - inset], [inset, rise, inset], [-.88, .47, 0], m); b.quad([w, 0, D], [w, 0, 0], [w - inset, rise, inset], [w - inset, rise, D - inset], [.88, .47, 0], m)
    b.quad([inset, rise, D - inset], [w - inset, rise, D - inset], [w - inset, rise, inset], [inset, rise, inset], [0, 1, 0], { layer: L.sidewalk, tint: [.40, .32, .38], scale: .2 })
    b.box(-.12, -.16, D - .1, w + .12, .1, D + .22, GOLD, 'fblrtd'); b.box(inset - .05, rise, D - inset - .06, w - inset + .05, rise + .12, D - inset + .08, GOLD, 'fblrt')
    for (let u = inset; u < w - inset; u += .55) b.box(u, rise + .12, D - inset - .03, u + .1, rise + .46, D - inset + .03, GOLD, 'fblrt')
    for (let u = 1.6, k = 0; u < w - 1; u += 2.7, k++) dormer(b, u, D - .15, .25, 1.05, look, (r * 3.7 + k * .29) % 1, m, GOLD)
  },
  // Sheds with north lights: rows of tilted glass that glow when there's work on.
  saw(b, w, D, tile, wall, r, look) {
    const n = Math.max(2, Math.round(D / 2.9)), step = D / n, rise = 1.45, m = { layer: L.tin, tint: tile, scale: .45, metal: .2, rough: .8 }
    for (let k = 0; k < n; k++) {
      const s = D - k * step, e = s - step
      const on = (r * 5.3 + k * .37) % 1
      for (let u = 0; u < w - .1; u += 1.5) b.quad([u + .06, .2, s - .02], [u + 1.44, .2, s - .02], [u + 1.44, rise - .08, s - .30], [u + .06, rise - .08, s - .30], [0, .2, .98], pane(look.window.map(v => v * .7), on, .34))
      b.box(0, 0, s - .12, w, .2, s, wall, 'ft'); for (let u = 0; u <= w; u += 1.5) b.quad([u - .06, .2, s + .0], [u + .06, .2, s + .0], [u + .06, rise, s - .28], [u - .06, rise, s - .28], [0, .2, .98], IRON)
      courses(b, 0, w, e + .02, .02, s - .3, rise, 2, m); b.box(-.04, rise - .06, s - .42, w + .04, rise + .06, s - .22, { ...m, tint: tile.map(v => v * 1.3) }, 'fblrt')
      b.quad([0, 0, e], [0, 0, s], [0, rise, s - .3], [0, rise, s - .3], [-1, 0, 0], wall); b.quad([w, 0, s], [w, 0, e], [w, rise, s - .3], [w, rise, s - .3], [1, 0, 0], wall)
    }
  },
  // Wharf sheds: gable ends to the water, a hoist and a loading door in each.
  shed(b, w, D, tile, wall, r, look, frame) {
    const n = Math.max(1, Math.round(w / 7)), each = w / n
    for (let k = 0; k < n; k++) {
      const u = k * each, rise = each * .34, c = u + each / 2, m = { layer: L.tin, tint: tile, scale: .5, metal: .15, rough: .75 }
      // Turned a quarter, a slope down the side is a slope down the front.
      frame(Math.PI / 2, u, D); courses(b, -.35, D + .3, each + .2, -.1, each / 2, rise, 5, m); courses(b, -.35, D + .3, -.2, -.1, each / 2, rise, 5, m); frame()
      b.quad([u, 0, D], [u + each, 0, D], [c, rise, D], [c, rise, D], [0, 0, 1], wall); b.box(c - .5, rise * .22, D, c + .5, rise * .22 + .95, D + .05, lit(look.window, -(.1 + r * .8)), 'f'); b.box(c - .03, rise * .22, D, c + .03, rise * .22 + .95, D + .09, wood(.4, .3, .3), 'flr'); b.box(c - .5, rise * .22 + .44, D, c + .5, rise * .22 + .5, D + .09, wood(.4, .3, .3), 'ftd')
      b.box(c - .1, rise - .45, D, c + .1, rise - .25, D + 1.2, IRON, 'fblrtd'); b.tube([c, rise - .45, D + 1.05], [c, rise - 1.5, D + 1.05], .02, .02, IRON, 4)
    }
  },
  // Paragon Square: flat, white, spotless, and lit from inside like a fridge.
  deck(b, w, D, tile, wall, r, look) {
    const m = { layer: L.sidewalk, tint: tile.map(v => v * .74), scale: .16, rough: 1 }
    b.quad([0, .02, D], [w, .02, D], [w, .02, 0], [0, .02, 0], [0, 1, 0], m)
    for (const [a, c, e, f] of [[0, D - .3, w, D], [0, 0, w, .3], [0, 0, .3, D], [w - .3, 0, w, D]]) b.box(a, 0, c, e, .62, f, { ...wall, scale: .3 }, 'fblrt')
    b.box(.0, .62, D - .06, w, .68, D + .02, lit(look.window, .55), 'ft')
    const n = Math.floor(w / 2.6), rows = D > 6 ? 2 : 1
    if (r > .25) for (let k = 0; k < n; k++) for (let j = 0; j < rows; j++) { const u = (k + .5) * w / n - .8, d = (j + .5) * D / rows - .75; b.box(u, .02, d, u + 1.6, .34, d + 1.4, { ...wall, scale: .3 }, 'fblr'); b.quad([u + .1, .345, d + 1.3], [u + 1.5, .345, d + 1.3], [u + 1.5, .345, d + .1], [u + .1, .345, d + .1], [0, 1, 0], pane(look.window, r * 7 + k * .31 + j * .17, .42)) }
  }
}
function dormer(b, u, d, v, w, look, on, tile, trim) {
  const h = 1.25
  b.box(u, v, d - 1.4, u + w, v + h, d, trim, 'flr'); b.quad([u + .16, v + .15, d + .015], [u + w - .16, v + .15, d + .015], [u + w - .16, v + h - .12, d + .015], [u + .16, v + h - .12, d + .015], [0, 0, 1], on > .82 ? { layer: L.tin, tint: [.1, .12, .17], rough: .22, scale: .05 } : lit(look.window, -(.02 + on)))
  b.box(u + w / 2 - .03, v + .15, d, u + w / 2 + .03, v + h - .12, d + .05, wood(.34, .28, .3), 'flr')
  b.quad([u - .12, v + h, d + .16], [u + w / 2, v + h + .5, d + .16], [u + w / 2, v + h + .5, d - 1.5], [u - .12, v + h, d - 1.5], [-.64, .77, 0], tile); b.quad([u + w / 2, v + h + .5, d + .16], [u + w + .12, v + h, d + .16], [u + w + .12, v + h, d - 1.5], [u + w / 2, v + h + .5, d - 1.5], [.64, .77, 0], tile)
  b.quad([u - .1, v + h, d + .1], [u + w + .1, v + h, d + .1], [u + w / 2, v + h + .46, d + .1], [u + w / 2, v + h + .46, d + .1], [0, 0, 1], trim)
}
export function roof(b, look, x, y, z, w, D, r, wall) {
  const frame = (angle = 0, du = 0, dd = 0) => b.frame(x + du, y, z + dd, angle)
  frame(); roofs[look.roof](b, w, D, look.tiles[Math.floor(r * 997) % look.tiles.length], wall, r, look, frame); b.frame()
}

// ---- street lamps
export function lamp(b, look, x, z, south, lamps) {
  const [R, G, B] = look.light, put = (y, reach, k, dz = 0, dx = 0) => lamps.push([x + dx, y, z + dz, reach, R * k, G * k, B * k])
  if (look.lamp === 'post') { b.tube([x, 0, z], [x, 3.1, z], .07, .045, IRON, 6); b.box(x - .14, 3.05, z - .14, x + .14, 3.45, z + .14, lit(look.light, 3), 'fblr'); b.box(x - .2, 3.45, z - .2, x + .2, 3.55, z + .2, IRON); put(3.2, 10, 3) }
  if (look.lamp === 'globes') { b.tube([x, 0, z], [x, 3.6, z], .11, .06, { ...GOLD, tint: [.5, .34, .22] }, 8); b.tube([x, 0, z], [x, .5, z], .24, .14, GOLD, 8); for (const [u, v] of [[-.5, 3.2], [.5, 3.2], [0, 3.75]]) { b.tube([x, 3.0, z], [x + u, v - .1, z], .03, .03, GOLD, 5); ball(b, x + u, v + .12, z, .23, lit([1, .84, .58], 3.4)) } put(3.6, 12, 4.4) }
  if (look.lamp === 'arc') { b.tube([x, 0, z], [x, 5.6, z], .1, .06, IRON, 6); b.tube([x, 5.5, z], [x, 5.9, z + (south ? -1.4 : 1.4)], .045, .04, IRON, 5); b.tube([x, 5.7, z + (south ? -1.5 : 1.5)], [x, 5.45, z + (south ? -1.5 : 1.5)], .12, .34, IRON, 9); b.tube([x, 5.40, z + (south ? -1.5 : 1.5)], [x, 5.46, z + (south ? -1.5 : 1.5)], .3, .3, lit(look.light, 4), 9, true); put(4.8, 13, 3.8, south ? -1.5 : 1.5) }
  if (look.lamp === 'wharf') { b.tube([x, 0, z], [x, 2.6, z], .15, .12, wood(.5, .42, .38), 7, true); b.tube([x, 2.5, z], [x, 3.1, z + (south ? -.6 : .6)], .035, .035, IRON, 5); b.tube([x, 2.92, z + (south ? -.7 : .7)], [x, 3.12, z + (south ? -.7 : .7)], .28, .1, tin(.3, .5, .6), 9); ball(b, x, 2.86, z + (south ? -.7 : .7), .14, lit(look.light, 5)); put(2.7, 10, 3.4, south ? -.7 : .7) }
  if (look.lamp === 'tube') { b.box(x - .09, 0, z - .09, x + .09, 4.6, z + .09, plaster(.9, .94, 1)); b.box(x - .05, 1.2, z + .09, x + .05, 4.5, z + .13, lit(look.light, 4), 'flr'); put(3.2, 11, 4) }
  if (look.lamp === 'brazier') { for (const a of [0, 2.1, 4.2]) b.tube([x + Math.cos(a) * .3, 0, z + Math.sin(a) * .3], [x + Math.cos(a) * .2, .8, z + Math.sin(a) * .2], .03, .03, IRON, 4); b.tube([x, .62, z], [x, 1.02, z], .22, .36, { ...IRON, tint: [.5, .22, .14] }, 9); b.tube([x, .98, z], [x, 1.03, z], .32, .32, lit([1, .34, .06], 5), 9, true); for (const [u, h] of [[-.12, .3], [.1, .42], [0, .2]]) b.tube([x + u, 1.0, z + u * .4], [x + u * .6, 1.0 + h, z], .11, .01, lit([1, .5, .1], 6), 5); put(1.6, 10, 4.6) }
  if (look.lamp === 'paper') { for (const s of [0]) { void s; b.tube([x, 0, z], [x, 4.4, z], .08, .05, wood(.6, .3, .22), 6); b.box(x - .5, 4.2, z - .04, x + .5, 4.3, z + .04, wood(.6, .3, .22), 'fblrtd'); for (const u of [-.42, .42]) drum(b, x + u, 3.72, z, .24, .5, look.light) } put(3.6, 10, 3.4) }
}
function ball(b, x, y, z, r, mat, n = 5) { for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + k / n * Math.PI, e = -Math.PI / 2 + (k + 1) / n * Math.PI; b.tube([x, y + Math.sin(a) * r, z], [x, y + Math.sin(e) * r, z], Math.cos(a) * r + .001, Math.cos(e) * r + .001, mat, 10) } }
function drum(b, x, y, z, r, h, tint) { const m = lit(tint, 2.8); b.tube([x, y - h / 2, z], [x, y - h / 4, z], r * .5, r, m, 9); b.tube([x, y - h / 4, z], [x, y + h / 4, z], r, r, m, 9); b.tube([x, y + h / 4, z], [x, y + h / 2, z], r, r * .5, m, 9); b.tube([x, y + h / 2, z], [x, y + h / 2 + .08, z], r * .4, r * .4, IRON, 8, true) }
// Lines of paper lanterns, or flags, or cable, from one side of the street to the other.
export function overhead(b, look, x0, z0, x1, z1, y, lamps, k) {
  const N = 9, p = t => [x0 + (x1 - x0) * t, y - Math.sin(t * Math.PI) * 1.0, z0 + (z1 - z0) * t]
  for (let i = 0; i < N; i++) b.tube(p(i / N), p((i + 1) / N), .02, .02, IRON, 3)
  if (look.lamp === 'paper') { for (let i = 1; i < N; i++) { const [a, c, e] = p(i / N), t = i % 3 === 0 ? [1, .78, .34] : i % 3 === 1 ? [1, .26, .12] : [1, .46, .16]; drum(b, a, c - .3, e, .23, .46, t) } const m = p(.5); lamps.push([m[0], m[1] - .4, m[2], 11, 3.8, 1.5, .5]) }
  else if (look.lamp === 'globes') { for (let i = 1; i < N * 2; i++) { const [a, c, e] = p(i / N / 2); b.box(a - .06, c - .16, e - .06, a + .06, c - .03, e + .06, lit([1, .8, .5], 3.6), 'fblrd') } const m = p(.5); lamps.push([m[0], m[1], m[2], 10, 3, 2, .9]) }
  void k
}

// ---- landmarks. Each stands behind the last row of shops, or in the middle of its own district.
const lattice = (b, x, y0, z, y1, r0, r1, mat = IRON, step = 2.2) => {
  const n = Math.round((y1 - y0) / step), at = k => { const t = k / n; return [y0 + (y1 - y0) * t, r0 + (r1 - r0) * t] }, c = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  for (const [u, v] of c) b.tube([x + u * r0, y0, z + v * r0], [x + u * r1, y1, z + v * r1], .13, .08, mat, 5)
  for (let k = 0; k < n; k++) { const [y, r] = at(k), [Y, R] = at(k + 1); c.forEach(([u, v], i) => { const [p, q] = c[(i + 1) % 4]; b.tube([x + u * r, y, z + v * r], [x + p * R, Y, z + q * R], .045, .045, mat, 4); b.tube([x + u * R, Y, z + v * R], [x + p * R, Y, z + q * R], .045, .045, mat, 4) }) }
}
const dome = (b, x, y, z, r, mat, ribs, glow) => { const n = 7, m = 20; for (let k = 0; k < n; k++) { const a = k / n * Math.PI / 2, e = (k + 1) / n * Math.PI / 2; b.tube([x, y + Math.sin(a) * r * 1.05, z], [x, y + Math.sin(e) * r * 1.05, z], Math.cos(a) * r, Math.cos(e) * r + .01, glow && k < 6 ? glow : mat, m); for (let j = 0; j < ribs; j++) { const q = j / ribs * Math.PI * 2, c = Math.cos(q), s = Math.sin(q); b.tube([x + c * Math.cos(a) * r * 1.02, y + Math.sin(a) * r * 1.07, z + s * Math.cos(a) * r * 1.02], [x + c * Math.cos(e) * r * 1.02, y + Math.sin(e) * r * 1.07, z + s * Math.cos(e) * r * 1.02], .1, .1, mat, 4) } } }
const block = (b, x0, y0, z0, x1, y1, z1, mat, face, tint, pitch = 2.4, tall = 1.5) => {
  b.box(x0, y0, z0, x1, y1, z1, mat, 'fblrt')
  for (let v = y0 + 1, j = 0; v + tall < y1; v += pitch, j++) for (let u = x0 + .8, i = 0; u + 1.2 < x1; u += pitch, i++) b.quad([u, v, z1 + .03], [u + 1.2, v, z1 + .03], [u + 1.2, v + tall, z1 + .03], [u, v + tall, z1 + .03], [0, 0, 1], lit(tint, -(.02 + (i * 37 + j * 61 + face) % 97 / 97 * .95)))
}
export const landmarks = {
  // Harrow Street: the wireless mast, and the one lit window that never went out.
  mast(b, x, z, lamps) {
    block(b, x - 6, 0, z - 4, x + 6, 10, z + 4, brick(.9, .58, .6), 3, [1, .56, .24])
    b.box(x - 6.3, 10, z - 4.3, x + 6.3, 10.4, z + 4.3, { layer: L.sidewalk, tint: [.5, .44, .5] }, 'fblrtd')
    b.box(x - 2.4, 10.4, z - 1.5, x + 2.4, 13.2, z + 2.6, brick(1, .7, .62)); b.box(x - 1.9, 11.1, z + 2.6, x + 1.9, 12.7, z + 2.66, lit([1, .70, .30], 3.2), 'f'); for (const u of [-1.9, -.65, .6, 1.85]) b.box(x + u - .05, 11, z + 2.6, x + u + .05, 12.8, z + 2.74, wood(.3, .22, .24), 'flr')
    // Somebody at the desk, looking out.
    b.tube([x + .15, 11.1, z + 2.69], [x + .15, 11.75, z + 2.69], .34, .26, { layer: L.leather, tint: [.05, .03, .05] }, 8); ball(b, x + .15, 11.98, z + 2.69, .2, { layer: L.leather, tint: [.05, .03, .05] })
    b.box(x - 2.8, 13.2, z - 1.9, x + 2.8, 13.5, z + 3.1, tin(.5, .4, .5), 'fblrtd')
    lattice(b, x, 13.5, z, 33, 1.7, .25, { ...IRON, tint: [.78, .30, .30] })
    for (const [y, k] of [[20, 1], [26.5, 1], [33.2, 1.6]]) { ball(b, x, y, z + .3, .3 * k, lit([1, .10, .10], 6)); lamps.push([x, y, z + 1.5, 9, 5, .5, .5]) }
    for (const s of [-1, 1]) { b.tube([x, 30, z], [x + s * 15, 8, z - 2], .03, .03, IRON, 3); b.tube([x, 24, z], [x + s * 9, 9, z + 2], .03, .03, IRON, 3) }
    lamps.push([x, 12, z + 6, 15, 9, 5, 1.8])
  },
  // Lantern Arcade: the glass market hall.
  hall(b, x, z, lamps) {
    const green = tin(.24, .56, .48), glow = lit([1, .62, .26], 1.25)
    for (const s of [-1, 1]) { block(b, x + s * 12 - 5.5, 0, z - 4, x + s * 12 + 5.5, 8, z + 4, plaster(.44, .60, .54), 9, [1, .62, .26]); roof(b, LOOKS[1], x + s * 12 - 5.5, 8, z - 4, 11, 8, .3, plaster(.44, .60, .54)) }
    b.tube([x, 0, z], [x, 9.5, z], 7.2, 7.2, plaster(.52, .66, .58), 20); for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2; b.tube([x + Math.cos(a) * 7.3, 0, z + Math.sin(a) * 7.3], [x + Math.cos(a) * 7.3, 9.5, z + Math.sin(a) * 7.3], .22, .22, green, 5) }
    b.tube([x, 5.2, z], [x, 8.8, z], 7.26, 7.26, glow, 20); b.tube([x, 9.5, z], [x, 10.1, z], 7.7, 7.7, GOLD, 20)
    dome(b, x, 10.1, z, 7.1, green, 16, glow); b.tube([x, 17.4, z], [x, 19.8, z], 1.2, 1.1, glow, 10); b.tube([x, 19.8, z], [x, 21.6, z], 1.6, .08, green, 10); ball(b, x, 22, z, .45, lit([1, .3, .12], 5))
    lamps.push([x, 12, z + 9, 20, 13, 6.5, 2.4], [x, 21, z + 3, 10, 6, 2, .8])
  },
  // Theatre Mile: the Palace. Built over the middle theatre on the plan.
  palace(b, x, z, lamps, top) {
    const cream = plaster(1.15, .88, .68), wine = plaster(.62, .16, .22), W = 8.2, y = top
    b.box(x - W, 0, z - 9, x + W, y + 6.5, z - .6, cream, 'fblrt'); b.box(x - W - .4, y + 6.5, z - 9.3, x + W + .4, y + 7.1, z - .1, GOLD, 'fblrtd')
    for (let k = 0; k < 6; k++) { const u = x - W + 1 + k * (W * 2 - 2) / 5; b.tube([u, y + .6, z - .3], [u, y + 6.3, z - .3], .42, .36, cream, 12); b.box(u - .6, y + 6.1, z - .8, u + .6, y + 6.5, z + .2, GOLD, 'fblrtd'); b.box(u - .6, y + .2, z - .8, u + .6, y + .6, z + .2, GOLD, 'fblrtd') }
    for (let k = 0; k < 5; k++) { const u = x - W + 1 + (k + .5) * (W * 2 - 2) / 5; b.box(u - .75, y + 1, z - .6, u + .75, y + 4.4, z - .54, lit([1, .60, .26], 1.7), 'f'); for (let j = 0; j < 5; j++) { const a = j / 5 * Math.PI, e = (j + 1) / 5 * Math.PI; b.quad([u, y + 4.4, z - .54], [u + Math.cos(a) * .75, y + 4.4 + Math.sin(a) * .75, z - .54], [u + Math.cos(e) * .75, y + 4.4 + Math.sin(e) * .75, z - .54], [u, y + 4.4, z - .54], [0, 0, 1], lit([1, .60, .26], 1.7)) } b.box(u - .8, y + 1, z - .54, u - .5, y + 4.6, z - .46, wine, 'f'); b.box(u + .5, y + 1, z - .54, u + .8, y + 4.6, z - .46, wine, 'f') }
    // The pediment, and the two faces over the door: one glad, one sorry.
    b.quad([x - W, y + 7.1, z - .2], [x + W, y + 7.1, z - .2], [x, y + 10.6, z - .2], [x, y + 10.6, z - .2], [0, 0, 1], cream); for (const s of [-1, 1]) { b.tube([x + s * W, y + 7.2, z - .1], [x, y + 10.8, z - .1], .22, .22, GOLD, 6); mask(b, x + s * 1.25, y + 8.4, z - .05, s) }
    dome(b, x, y + 7.1, z - 5.4, 4.6, { ...GOLD, tint: [.42, .62, .52] }, 14); b.tube([x, y + 12, z - 5.4], [x, y + 13.8, z - 5.4], .9, .8, lit([1, .7, .34], 2.6), 10); b.tube([x, y + 13.8, z - 5.4], [x, y + 15.6, z - 5.4], 1.1, .05, GOLD, 10)
    for (const s of [-1, 1]) { b.box(x + s * (W + .9) - .55, y - 1.4, z - .7, x + s * (W + .9) + .55, y + 9.4, z + .2, wine); for (let k = 0; k < 13; k++) b.box(x + s * (W + .9) - .36, y - 1 + k * .78, z + .2, x + s * (W + .9) + .36, y - .5 + k * .78, z + .28, lit(k % 2 ? [1, .74, .34] : [1, .22, .26], 3), 'f'); lamps.push([x + s * (W + .9), y + 4, z + 2.2, 11, 7, 2.6, 1.6]) }
    for (let k = 0; k <= 22; k++) b.box(x - W + k * W / 11 - .08, y + 6.72, z - .1, x - W + k * W / 11 + .08, y + 6.9, z + .02, lit([1, .82, .5], 4), 'f')
    lamps.push([x - 4, y + 3, z + 3, 14, 10, 6.2, 2.8], [x + 4, y + 3, z + 3, 14, 10, 6.2, 2.8], [x, y + 9, z + 3, 12, 8, 5, 2.2])
  },
  // Tramway Cross: the station clock, and the gasholder behind it.
  station(b, x, z, lamps) {
    const slate = brick(.66, .68, .80), g = x + 21
    for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2, e = (k + 1) / 14 * Math.PI * 2, R = 10, p = [g + Math.cos(a) * R, z - 5 + Math.sin(a) * R], q = [g + Math.cos(e) * R, z - 5 + Math.sin(e) * R]; b.tube([p[0], 0, p[1]], [p[0], 19, p[1]], .3, .22, { ...IRON, tint: [.44, .62, .62] }, 6); for (const y of [6.4, 12.7, 19]) b.tube([p[0], y, p[1]], [q[0], y, q[1]], .14, .14, { ...IRON, tint: [.44, .62, .62] }, 4); for (const y of [6.4, 12.7]) { b.tube([p[0], y, p[1]], [q[0], y + 6.3, q[1]], .05, .05, IRON, 3); b.tube([q[0], y, q[1]], [p[0], y + 6.3, p[1]], .05, .05, IRON, 3) } if (k % 2 === 0) ball(b, p[0], 19.4, p[1], .22, lit([.5, 1, .6], 4)) }
    b.tube([g, 0, z - 5], [g, 10, z - 5], 9.3, 9.3, tin(.42, .56, .58), 26); for (let k = 0; k < 4; k++) b.tube([g, 10 + k * .5, z - 5], [g, 10.5 + k * .5, z - 5], 9.3 * Math.cos(k * .28), 9.3 * Math.cos((k + 1) * .28), tin(.46, .60, .62), 26); b.tube([g, 11.9, z - 5], [g, 12, z - 5], 4.1, .01, tin(.46, .60, .62), 26)
    block(b, x - 3, 0, z - 3, x + 3, 18, z + 3, slate, 5, [.74, 1, .74], 3.1, 1.8); b.box(x - 3.5, 18, z - 3.5, x + 3.5, 18.6, z + 3.5, { layer: L.sidewalk, tint: [.7, .74, .76] }, 'fblrtd'); b.box(x - 3, 18.6, z - 3, x + 3, 24, z + 3, slate)
    clock(b, x, 21.3, z + 3.05, 2.3); b.frame(x + 3.05, 0, z, Math.PI / 2); clock(b, 0, 21.3, 0, 2.3); b.frame()
    b.box(x - 3.4, 24, z - 3.4, x + 3.4, 24.6, z + 3.4, { layer: L.sidewalk, tint: [.7, .74, .76] }, 'fblrtd'); for (const [a, e, nx, nz] of [[[-3.2, 3.2], [3.2, 3.2], 0, 1], [[3.2, 3.2], [3.2, -3.2], 1, 0], [[3.2, -3.2], [-3.2, -3.2], 0, -1], [[-3.2, -3.2], [-3.2, 3.2], -1, 0]]) b.quad([x + a[0], 24.6, z + a[1]], [x + e[0], 24.6, z + e[1]], [x, 31, z], [x, 31, z], [nx * .9, .44, nz * .9], tin(.34, .52, .52))
    lamps.push([x, 21, z + 6, 15, 8, 11, 8], [x + 5, 21, z + 1, 11, 5, 7, 5], [g, 14, z + 7, 16, 3, 5, 3.6])
  },
  // The Docks: a lighthouse, and two cranes that haven't lifted anything in eleven years.
  harbour(b, x, z, lamps) {
    const white = plaster(1.1, 1.12, 1.16), red = plaster(.86, .20, .16)
    for (let k = 0; k < 6; k++) b.tube([x, k * 3.4, z], [x, (k + 1) * 3.4, z], 3.1 - k * .24, 3.1 - (k + 1) * .24, k % 2 ? red : white, 18)
    b.tube([x, 20.4, z], [x, 20.8, z], 2.5, 2.5, IRON, 16, true); for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; b.tube([x + Math.cos(a) * 2.3, 20.8, z + Math.sin(a) * 2.3], [x + Math.cos(a) * 2.3, 21.8, z + Math.sin(a) * 2.3], .04, .04, IRON, 4) } b.tube([x, 20.8, z], [x, 23.2, z], 1.35, 1.35, lit([.9, .96, 1], 5), 12); b.tube([x, 23.2, z], [x, 25, z], 1.8, .1, red, 14); ball(b, x, 25.2, z, .25, IRON)
    lamps.push([x, 22, z + 3, 18, 11, 13, 16])
    for (const [cx, s] of [[x - 17, 1], [x - 40, -1]]) {
      lattice(b, cx, 0, z + 1, 14, 2.4, 1.3, { ...IRON, tint: [.86, .56, .16] }); b.box(cx - 2, 14, z - .8, cx + 2, 16.6, z + 2.6, tin(.92, .58, .16)); b.box(cx - 1.4, 14.8, z + 2.6, cx + 1.4, 16.2, z + 2.66, lit([1, .72, .38], 1.8), 'f')
      const tip = [cx + s * 15, 27, z + 3]; for (const [u, v] of [[-.7, 0], [.7, 0], [0, 1.1]]) b.tube([cx + u * .4, 16.4 + v, z + 1 + u], [tip[0], tip[1] + v * .3, tip[2] + u * .3], .1, .07, { ...IRON, tint: [.86, .56, .16] }, 5)
      for (let k = 0; k < 11; k++) { const t = k / 11, e = (k + 1) / 11, q = (t, u, v) => [cx + (tip[0] - cx) * t, 16.4 + v * (1 - t * .7) + (tip[1] - 16.4) * t, z + 1 + u * (1 - t * .7) + 2 * t]; b.tube(q(t, -.7, 0), q(e, 0, 1.1), .045, .045, IRON, 3); b.tube(q(e, .7, 0), q(t, 0, 1.1), .045, .045, IRON, 3) }
      b.tube(tip, [tip[0], 12, tip[2]], .035, .035, IRON, 4); b.box(tip[0] - .35, 11.2, tip[2] - .35, tip[0] + .35, 12.1, tip[2] + .35, tin(.92, .58, .16)); b.tube([cx, 16.6, z], [cx - s * 1.5, 22, z], .1, .1, IRON, 5); b.tube([cx - s * 1.5, 22, z], tip, .035, .035, IRON, 3); ball(b, tip[0], tip[1] + .5, tip[2], .25, lit([1, .16, .1], 6)); lamps.push([tip[0], tip[1], tip[2] + 1, 8, 5, .8, .6], [cx, 15.5, z + 4.5, 11, 5, 3.4, 1.6])
    }
  },
  // Paragon Square: Halcyon House. Every light on, and nobody in it.
  tower(b, x, z, lamps) {
    const steel = plaster(1.0, 1.06, 1.16)
    b.box(x - 6, 0, z - 4, x + 6, 33, z + 4, steel, 'fblrt')
    for (let v = 1.4; v < 31.5; v += 2.1) { b.quad([x - 5.6, v, z + 4.03], [x + 5.6, v, z + 4.03], [x + 5.6, v + 1.35, z + 4.03], [x - 5.6, v + 1.35, z + 4.03], [0, 0, 1], lit([.70, .90, 1.15], .95)); b.quad([x + 6.03, v, z + 3.7], [x + 6.03, v, z - 3.7], [x + 6.03, v + 1.35, z - 3.7], [x + 6.03, v + 1.35, z + 3.7], [1, 0, 0], lit([.70, .90, 1.15], .7)); b.quad([x - 6.03, v, z - 3.7], [x - 6.03, v, z + 3.7], [x - 6.03, v + 1.35, z + 3.7], [x - 6.03, v + 1.35, z - 3.7], [-1, 0, 0], lit([.70, .90, 1.15], .7)) }
    for (let u = -5.6; u <= 5.7; u += 1.6) b.box(x + u - .09, 0, z + 4, x + u + .09, 33, z + 4.16, steel, 'flr')
    b.box(x - 6.5, 33, z - 4.5, x + 6.5, 33.7, z + 4.5, steel, 'fblrtd'); for (const u of [-5, 5]) b.box(x + u - .15, 33.7, z + 1.8, x + u + .15, 35.4, z + 2.1, steel); b.box(x - 6, 35, z + 1.7, x + 6, 40, z + 2.2, lit([.86, .95, 1.1], 1.7), 'fblrtd')
    for (const s of [-1, 1]) { block(b, x + s * 14 - 7, 0, z - 4, x + s * 14 + 7, 11, z + 4, plaster(1.05, 1.08, 1.14), 4, [.7, .88, 1.1], 2.2, 1.2); for (let k = 0; k < 8; k++) b.tube([x + s * 14 - 6.3 + k * 1.8, 0, z + 5], [x + s * 14 - 6.3 + k * 1.8, 9.6, z + 5], .42, .36, plaster(1.2, 1.2, 1.24), 12); b.box(x + s * 14 - 7.4, 9.6, z + 3.9, x + s * 14 + 7.4, 11.2, z + 5.9, plaster(1.2, 1.2, 1.24), 'fblrtd') }
    lamps.push([x, 9, z + 9, 20, 10, 13, 17], [x, 30, z + 8, 18, 8, 11, 15], [x - 14, 7, z + 8, 14, 5, 6.4, 8], [x + 14, 7, z + 8, 14, 5, 6.4, 8])
  },
  // Cinder Row: the powerhouse, in the middle of its own ring road.
  power(b, x, z, lamps, h, W = 14.6, D = 9) {
    const red = brick(.98, .46, .34), hot = lit([1, .42, .10], 2.2)
    for (let k = 0; k < 5; k++) { const u = x - W + (k + .5) * W * 2 / 5; b.box(u - 1.5, 1.2, z + D / 2 + .02, u + 1.5, h - 2.4, z + D / 2 + .08, hot, 'f'); for (let j = 0; j < 6; j++) { const a = j / 6 * Math.PI, e = (j + 1) / 6 * Math.PI; b.quad([u, h - 2.4, z + D / 2 + .08], [u + Math.cos(a) * 1.5, h - 2.4 + Math.sin(a) * 1.3, z + D / 2 + .08], [u + Math.cos(e) * 1.5, h - 2.4 + Math.sin(e) * 1.3, z + D / 2 + .08], [u, h - 2.4, z + D / 2 + .08], [0, 0, 1], hot) } for (const s of [-.75, 0, .75]) b.box(u + s - .06, 1.2, z + D / 2 + .08, u + s + .06, h - 1.3, z + D / 2 + .16, IRON, 'flr'); for (let v = 2.2; v < h - 2.4; v += 1.1) b.box(u - 1.5, v, z + D / 2 + .08, u + 1.5, v + .08, z + D / 2 + .15, IRON, 'ftd'); lamps.push([u, 2.4, z + D / 2 + 2.6, 12, 9, 3, .6]) }
    for (const u of [-.72, -.26, .26, .72]) {
      const c = x + u * W, y = 25
      b.box(c - 1.5, h, z - 2.4, c + 1.5, h + 1.6, z + .6, red); b.tube([c, h + 1.6, z - .9], [c, y, z - .9], 1.25, .86, red, 14); for (const k of [y - 2.4, y - 1.4]) b.tube([c, k, z - .9], [c, k + .5, z - .9], .98, .98, plaster(.95, .8, .7), 14)
      b.tube([c, y, z - .9], [c, y + .5, z - .9], 1.08, 1.02, red, 14); b.tube([c, y + .46, z - .9], [c, y + .5, z - .9], .8, .8, lit([1, .36, .08], 4), 12, true); lamps.push([c, y + 1.6, z - .2, 9, 7, 2.2, .5])
    }
  }
}
function mask(b, x, y, z, glad) { const m = GOLD, n = 14; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, e = (k + 1) / n * Math.PI * 2, q = t => [x + Math.cos(t) * .92, y + Math.sin(t) * 1.05 * (Math.sin(t) < 0 ? 1.15 : 1), z]; b.quad([x, y, z + .3], q(a), q(e), [x, y, z + .3], [0, 0, 1], m) } for (const s of [-1, 1]) b.box(x + s * .36 - .17, y + .18, z + .22, x + s * .36 + .17, y + .36, z + .32, lit([1, .5, .2], 2.4), 'f'); for (let k = 0; k < 6; k++) { const t = -.5 + k / 5; b.box(x + t * .9 - .1, y - .45 + (glad > 0 ? 1 : -1) * (t * t * 1.2 - .15), z + .2, x + t * .9 + .1, y - .28 + (glad > 0 ? 1 : -1) * (t * t * 1.2 - .15), z + .32, lit([1, .5, .2], 2.4), 'f') } }
function clock(b, x, y, z, r) {
  const face = lit([.9, 1, .84], 2.0), n = 24
  for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, e = (k + 1) / n * Math.PI * 2; b.quad([x, y, z], [x + Math.cos(a) * r, y + Math.sin(a) * r, z], [x + Math.cos(e) * r, y + Math.sin(e) * r, z], [x, y, z], [0, 0, 1], face); b.quad([x + Math.cos(a) * r, y + Math.sin(a) * r, z + .1], [x + Math.cos(a) * r * 1.12, y + Math.sin(a) * r * 1.12, z + .1], [x + Math.cos(e) * r * 1.12, y + Math.sin(e) * r * 1.12, z + .1], [x + Math.cos(e) * r, y + Math.sin(e) * r, z + .1], [0, 0, 1], IRON) }
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, s = Math.sin(a), c = Math.cos(a); b.tube([x + s * r * .8, y + c * r * .8, z + .06], [x + s * r * .94, y + c * r * .94, z + .06], .06, .06, IRON, 4) }
  // Quarter to two.
  b.tube([x, y, z + .1], [x + Math.sin(.92) * r * .5, y + Math.cos(.92) * r * .5, z + .1], .12, .06, IRON, 5); b.tube([x, y, z + .12], [x - r * .76, y, z + .12], .09, .05, IRON, 5)
}

// Shafts of light that turn: the theatre's searchlights and the lighthouse.
export class Beams {
  constructor(shared) {
    this.group = new THREE.Group()
    const g = new THREE.CylinderGeometry(1, .06, 1, 20, 1, true); g.translate(0, .5, 0)
    this.material = tint => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uTint: { value: new THREE.Vector3(...tint) } },
      vertexShader: G.sure + 'out vec3 vN, vV; out float vA; void main() { vec4 w = modelMatrix * vec4(position, 1.); vA = position.y; vN = unit(mat3(modelMatrix) * vec3(normal.x, 0., normal.z)); vV = unit(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: G.sure + 'in vec3 vN, vV; in float vA; out vec4 o; uniform vec3 uTint; void main() { float k = raise(abs(dot(unit(vN), unit(vV))), 1.6); o = vec4(uTint * k * raise(1. - vA, 1.7), 1.); }' })
    this.cone = g; void shared; this.list = []
  }
  clear() { this.group.clear(); this.list = [] }
  add(x, y, z, long, wide, tint, move) { const m = new THREE.Mesh(this.cone, this.material(tint)); m.position.set(x, y, z); m.scale.set(wide, long, wide); m.frustumCulled = false; m.userData.caster = false; this.group.add(m); this.list.push({ m, move }) }
  update(time) { for (const { m, move } of this.list) move(m, time) }
}
export { T, K }
