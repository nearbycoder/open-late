import * as THREE from 'three'
import { Engine, TIERS } from './render/engine.js'
import { loadTextures } from './render/textures.js'
import { loadDot, Dot, skin } from './render/dot.js'
const q = new URLSearchParams(location.search)
const engine = new Engine(document.querySelector('canvas'), { ...TIERS.high, fogSteps: 0, ao: false })
const tex = await loadTextures('../tex/', 1024, 8)
engine.shared.uAlbedo.value = tex.albedo; engine.shared.uNormal.value = tex.normal
const mat = skin(engine.shared), geo = await loadDot('../dot.bin')
engine.field.fit({ texture: new THREE.DataTexture(new Uint8Array([0]), 1, 1, THREE.RedFormat), x: -20, z: -20, wide: 40, tall: 40 })
const list = [0, .7, 1.57, 3.14].map((a, i) => { const d = new Dot(geo, mat); d.root.position.set(q.get('face') ? (i ? 99 : 0) : -1.5 + i, 0, 0); d.root.rotation.y = q.get('face') ? Number(q.get('a') ?? .35) : a; if (q.get('pose')) { d.arms[0].target.set(-.12 + d.root.position.x, 1.05, .45); d.arms[1].target.set(.3 + d.root.position.x, 1.12, .4); d.leanTo = .25; d.look.set(0 + d.root.position.x, 1.0, .6) } else { d.arms[0].target.set(d.root.position.x - .3, .8, .1); d.arms[1].target.set(d.root.position.x + .3, .8, .1); d.arms.forEach(r => r.target.sub(d.root.position).applyAxisAngle(new THREE.Vector3(0, 1, 0), a).add(d.root.position)); d.look.set(Math.sin(a) * 5 + d.root.position.x, 1.7, Math.cos(a) * 5) } engine.scene.add(d.root); return d })
engine.shared.uFogDensity.value = 0
mat.uniforms.uKey.value.set(1.2, 2.6, 2.4); mat.uniforms.uKeyColor.value.set(7, 5.2, 3.4)
engine.resize(innerWidth, innerHeight, devicePixelRatio)
const c = engine.camera; if (q.get('face')) { c.fov = 20; c.position.set(0, 1.72, 1.5); c.lookAt(0, 1.64, 0) } else { c.position.set(0, 1.15, 4.6); c.lookAt(0, .97, 0) } c.updateProjectionMatrix()
engine.exposure = 1.3
function frame(t) { engine.shared.uTime.value = t / 1000; for (const d of list) d.update(1 / 60); engine.field.begin(); engine.render(); window.frames_ = (window.frames_ ?? 0) + 1; window.info = engine.renderer.info.render; requestAnimationFrame(frame) }
requestAnimationFrame(frame)
