import * as THREE from 'three'
import { City, K } from './city.js'
import { Engine, TIERS, TILE } from './render/engine.js'
import { loadTextures } from './render/textures.js'
import { Street } from './render/street.js'
import { Signs } from './render/signs.js'
import { Folk } from './render/folk.js'
import { Bench } from './render/bench.js'
import { Camera } from './render/camera.js'
const q = new URLSearchParams(location.search), canvas = document.querySelector('canvas')
const city = await City.load(fetch('../game.wasm'))
city.call('new', 5); const D = Number(q.get('D') ?? 0); if (D) { city.won = 1; city.furthest = 7; city.call('revisit', D) }
const engine = new Engine(canvas, TIERS[q.get('tier') ?? 'high'])
const tex = await loadTextures('../tex/', 1024, 8)
engine.shared.uAlbedo.value = tex.albedo; engine.shared.uNormal.value = tex.normal
const street = new Street(engine.shared), signs = new Signs(engine.shared)
const folk = new Folk(engine.shared, engine.tier.folkDetail); engine.mirrorHidden.push(folk.shade)
engine.scene.add(street.group, signs.group, folk.group)
engine.field.fit(street.build(city))
engine.mirrorHidden.push(street.floorMesh)
const bench = await Bench.load(engine.shared, '../dot.bin'); engine.scene.add(bench.group); bench.place(street.shopX, street.roofY, street.shopZ)
const cam = new Camera(engine.camera); cam.fit(street, bench); cam.mix = cam.goal = Number(q.get('mix') ?? 0)
const shapes = [0, 1, 2, 3, 4, 5, 6, 7, 8]
for (let k = 0; k < Number(q.get('n') ?? 6); k++) { const h = k * 2 % city.hook_count, g = k % 3; city.stroke(h).set(city.outline(shapes[k % 9])); Object.assign(city.signs[h], { on: 1, gas: g, lit: 1, clean: .9, length: 3 }); Object.assign(city.hooks[h], { open: 1, trade: g + 1, level: 1 + k % 4, inside: 4 }) }
signs.syncStrokes(city)
city.call('restore'); for (let i = 0; i < 60 * Number(q.get('warm') ?? 60); i++) city.tick(1 / 30)
engine.resize(innerWidth, innerHeight, devicePixelRatio)
const mid = new THREE.Vector3(city.wide / 2 * TILE, 0, street.length / 2)
engine.castShadow(mid, 90)
const at = (q.get('at') ?? '').split(',').map(Number), tx = at.length > 1 ? at[0] * TILE : mid.x, tz = at.length > 1 ? street.at(at[1]) : mid.z, dist = Number(q.get('d') ?? 70), pitch = Number(q.get('p') ?? 50) * Math.PI / 180
engine.camera.position.set(tx, Math.sin(pitch) * dist, tz + Math.cos(pitch) * dist); engine.camera.lookAt(tx, 0, tz)
function frame(t) {
  engine.shared.uTime.value = t / 1000
  city.tick(1 / 60); folk.update(city, street, 1 / 60)
  engine.field.begin()
  bench.readTube(city); bench.update(city, 1 / 60, { near: cam.mix, ghost: q.has('bend'), done: Number(q.get('part') ?? .7) }, engine.field); if (!q.has('d')) cam.update(1 / 60, innerWidth, innerHeight)
  street.update(city, 1, engine.field, false)
  signs.update(city, street, engine.field, { layers: 1, big: 1, wake: () => 1 })
  engine.render()
  window.frames_ = (window.frames_ ?? 0) + 1
  window.info = { ...engine.renderer.info.render }
  requestAnimationFrame(frame)
}
if (q.has('bend')) { const sh = Number(q.get('bend')), part = Number(q.get('part') ?? .7); bench.setGhost(city.outline(sh)); for (let i = 0; i <= 90; i++) { city.call('guide_aim', sh, i / 90 * part, 0); city.call('bend_step', 1 / 30) } }
requestAnimationFrame(frame)
window.lab = { city, engine, street, signs, THREE }
