// Every still on the landing page, taken from the running game. usage: pictures.mjs SAVES_DIR OUT_DIR [name …]
import { film } from './rig.mjs'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
const [saves, out, ...only] = process.argv.slice(2), url = (process.env.URL ?? 'http://127.0.0.1:4617/') + 'play/'
const HIDE = '#hud{visibility:hidden!important}', CALM = '.radio,.toast,.float{display:none!important}'
const eye = (hook, from, to, lens = 40, near = 7) => ({ hook, from, to, lens, near })
const pictures = {
  '1-bench': { save: null, bend: .62 },
  '2-harrow': { save: 'd0', wait: 16, hud: true, zoom: 1.25, pan: [0, -3] },
  '3-arcade': { save: 'd1', wait: 16, hud: true, zoom: 1.2, pan: [0, -2] },
  '4-tramway': { save: 'd3', wait: 16, hud: true, zoom: 1.25, pan: [-4, -2] },
  '5-docks': { save: 'd4', wait: 29, eye: eye(5, [-17.6, 6.3, 3.9], [-37, .8, -5], 40, 3) },
  '6-paragon': { save: 'm5', wait: 8, hud: true, zoom: 1.15, pan: [0, -2] },
  crowd: { save: 'd2', wait: 21.5, eye: eye(12, [-8.6, 1.8, 10.2], [2.6, 2.7, -1], 36, 5.8) },
  harrow: { save: 'd0', wait: 10, eye: eye(3, [-.6, 2, 12.6], [.3, 3.4, 0], 42) },
}
mkdirSync(out + '/shots', { recursive: true })
// The browser that took the picture also shrinks and packs it.
const pack = async (page, png, to, w, q) => { const b = await page.evaluate(async ([src, w, type, q]) => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * i.height / i.width); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, c.width, c.height); return c.toDataURL(type, q) }, ['data:image/png;base64,' + png.toString('base64'), w, to.endsWith('.webp') ? 'image/webp' : 'image/jpeg', q]); writeFileSync(to, Buffer.from(b.split(',')[1], 'base64')) }
async function take(name) {
  const p = pictures[name]
  const r = await film({ url, out: null, width: 1920, height: 1080, save: p.save && readFileSync(`${saves}/${p.save}.json`, 'utf8').replace('"at":0', `"at":${Date.now()}`), hide: p.eye ? HIDE : CALM })
  if (p.eye) await r.do(({ hook, from, to, lens, near }) => { const g = openLate, w = g.world, c = w.camera; g.photo = true; g.where = 'street'; c.mix = c.goal = 0; c.special = cam => { const s = w.spot(hook), k = w.engine.camera; if (k.near !== near) { k.near = near; k.updateProjectionMatrix() } cam.lens = lens; cam.eye.set(s.x + from[0], from[1], s.z + from[2]); cam.at.set(s.x + to[0], to[1], s.z + to[2]) } }, p.eye)
  await r.skip(p.wait ?? 1.6)
  if (p.zoom) { await r.do(([z, x, y]) => { const c = openLate.world.camera; c.scale(z); c.move(x, y) }, [p.zoom, ...p.pan]); await r.skip(1.2) }
  if (p.bend) {
    const pts = await r.do(() => { const g = openLate, o = g.bending.path; return Array.from({ length: 64 }, (_, i) => { const v = g.world.bench.world(o[i * 2] * 1.9, o[i * 2 + 1] * 1.9); return g.world.screen(v.x, v.y, v.z).slice(0, 2) }) })
    await r.page.mouse.move(...pts[0]); await r.page.mouse.down(); for (let i = 1; i < 64 * p.bend; i++) { await r.page.mouse.move(...pts[i]); await r.skip(.1) }
  }
  const png = await r.page.screenshot()
  if (/^\d/.test(name)) await pack(r.page, png, `${out}/shots/${name}.webp`, 1600, .84)
  if (name === 'crowd') { await pack(r.page, png, `${out}/poster.jpg`, 1600, .84); await pack(r.page, png, `${out}/cover.jpg`, 1280, .86) }
  if (name === 'harrow') await pack(r.page, png, `${out}/wall.webp`, 1600, .72)
  await r.cut()
}
const names = Object.keys(pictures).filter(n => !only.length || only.includes(n))
await Promise.all([0, 1].map(async () => { for (let n; (n = names.shift());) await take(n) }))
