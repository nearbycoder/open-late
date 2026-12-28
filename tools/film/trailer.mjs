// The trailer's shots, all filmed from the running game. Each is a save, a camera and a length.
// usage: node tools/film/trailer.mjs stills|shots SAVES_DIR OUT_DIR [shot …]     needs tools/serve.mjs
// then tools/film/cut.py joins them and lays the music, narration and effects underneath.
import { film } from './rig.mjs'
import { filmPage } from './page.mjs'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
const [mode, saves, out, ...only] = process.argv.slice(2), site = process.env.URL ?? 'http://127.0.0.1:4617/', still = mode === 'stills'
const BAR = 60 / 104 * 4   // the score's bar; every cut lands on one
// A camera on rails, in metres from a bracket: from here to there, looking at this, then at that.
const rail = (hook, from, to, look, look2 = look, lens = 34, near = .3) => ({ hook, from, to, look, look2, lens, near })
export const shots = {
  dark: { from: 0, bars: 2.75, save: null, wait: 2, rail: rail(3, [-9, 1.6, 9], [-6.6, 1.7, 9], [2, 2.6, 0], [3, 2.7, 0], 38) },
  bend: { from: 2.75, bars: 5.25, save: null, wait: 1.6, act: 'bend' },
  red: { from: 8, bars: 1.15, save: 'd0', wait: 9, rail: rail(3, [-1.6, 1.9, 13], [-.4, 2, 12.4], [.4, 3.3, 0], [.2, 3.4, 0], 40, 7) },
  blue: { from: 9.15, bars: 1.2, save: 'd0', wait: 11, rail: rail(4, [1.6, 1.9, 13], [.5, 2, 12.4], [-.4, 3.3, 0], [-.2, 3.4, 0], 40, 7) },
  gold: { from: 10.35, bars: 1.65, save: 'd0', wait: 13, rail: rail(2, [-2.4, 2, 13.6], [.4, 2.2, 13], [.6, 3.3, 0], [0, 3.4, 0], 38, 7.4) },
  corner: { from: 12, bars: 1.1, save: 'd0', wait: 7, rail: rail(5, [-9, 1.8, 10.5], [-7.6, 1.85, 10], [1, 3.7, 0], [1.4, 3.8, 0], 46, 3) },
  parade: { from: 13.1, bars: 1.9, save: 'd2', wait: 14, act: 'parade', hud: true, zoom: 1.45, pan: [-14, -6], pan2: [-7, -6] },
  tram: { from: 15, bars: 1.15, save: 'd3', wait: 6, until: 'w.traffic.cars[0].position.x < 38 && w.traffic.cars[0].position.z < 33 && w.traffic.cars[0].position.z > 26', act: 'tram' },
  ferry: { from: 16.15, bars: 0.85, save: 'd4', wait: 6, until: 'w.traffic.ferry.visible && w.traffic.ferry.position.x > 2 && w.traffic.ferry.position.x < 30', act: 'ferry' },
  queue: { from: 17, bars: 1, pace: .4, save: 'd4', wait: 26.5, rail: rail(5, [-17, 6.2, 3.5], [-18, 6.5, 4.4], [-37, .8, -5], [-37, .9, -5], 40, 3) },
  hang: { from: 18, bars: 1.5, save: 'd1', wait: 6, hud: true, act: 'hang' },
  square: { from: 19.5, bars: 1.25, save: 'd5', wait: 12, zoom: 1.35, pan: [4, -4], pan2: [-4, -2] },
  works: { from: 20.75, bars: 1.25, save: 'd6', wait: 12, zoom: 1.18, pan: [6, 0], pan2: [0, -2] },
  crowd: { from: 22, bars: 2.25, pace: .35, save: 'd2', wait: 20.6, rail: rail(12, [-10, 3.7, 13.5], [-6.5, 3.5, 12.6], [2, 2.6, -1], [3, 2.8, -1], 36, 8.6) },
  title: { from: 24.25, bars: 3.75, page: true },
}
mkdirSync(out, { recursive: true })
const HIDE = '#hud{visibility:hidden!important}'
async function shoot(name) {
  const s = shots[name], length = s.bars * BAR, size = still ? { width: 960, height: 540, fps: 30 } : { width: 1920, height: 1080, fps: 30 }
  if (s.page) return filmPage({ url: site, out: `${out}/${name}`, still, seconds: length, ...size })
  const save = s.save && readFileSync(`${saves}/${s.save}.json`, 'utf8').replace('"at":0', `"at":${Date.now()}`)
  const r = await film({ url: site + 'play/', out: still ? null : `${out}/${name}.mp4`, log: still ? null : `${out}/${name}.json`, save, hide: s.hud || s.act === 'bend' ? '.radio,.toast,.float{display:none!important}' : HIDE, crf: 14, ...size })
  if (s.rail || s.act === 'tram' || s.act === 'ferry') await r.do(([v, act]) => {
    const g = openLate, w = g.world, c = w.camera; window.along = 0; w.steady = false
    const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t)
    c.mix = c.goal = 0; g.outside.pick = -1
    if (g.where !== 'street') g.where = 'street'
    const near = v => { const k = w.engine.camera; if (k.near !== v) { k.near = v; k.updateProjectionMatrix() } }
    g.photo = true; c.special = cam => {
      const t = window.along
      if (v) { const s = w.spot(v.hook), e = mix(v.from, v.to, t), a = mix(v.look, v.look2, t); cam.lens = v.lens; near(v.near); cam.eye.set(s.x + e[0], e[1], s.z + e[2]); cam.at.set(s.x + a[0], a[1], s.z + a[2]) }
      if (act === 'tram') { const m = w.traffic.cars[0].position; near(1); cam.lens = 44; cam.eye.set(24.4 + t, 10.6, 31); cam.at.set(m.x * .5 + 17, 4.6, m.z * .5 + 9) }
      if (act === 'ferry') { const m = w.traffic.ferry.position; near(1); cam.lens = 44; cam.eye.set(43.6 - 1.4 * t, 4.4, 26); cam.at.set(m.x * .6 + 12, .9, 21.6) }
    }
  }, [s.rail ?? null, s.act ?? ''])
  await r.skip(s.wait ?? 0)
  // Some things come round when they come round: wait for this one.
  if (s.until) for (let i = 0; i < 900 && !await r.do(`(w => ${s.until})(openLate.world)`); i++) await r.skip(1 / 15, 1000 / 30)
  const go = async (seconds, each) => { if (!still) return r.roll(seconds, each, s.pace); await r.skip(seconds * .55); if (each) await each(.55); await r.skip(.1) }
  if (s.act === 'bend') {
    if (still) { await r.skip(1); await r.still(`${out}/${name}.png`); return r.cut() }
    await r.roll(1); await r.bend(4.75); await r.roll(.65); await r.page.click('.switch'); await r.roll(length - 6.4)
    return r.cut()
  }
  if (s.zoom) await r.do(([z, [x, y]]) => { const c = openLate.world.camera; c.scale(z); c.move(x, y); c.zoom = c.zoomTo; c.pan.copy(c.panTo) }, [s.zoom, s.pan])
  if (s.act === 'parade') await r.do(() => { const g = openLate, c = g.city; let best = 0, n = 0; for (let h = 0; h < c.hook_count; h++) { const k = g.world.chain(c, h).length; if (k > n) { n = k; best = h } } window.chain = [best, n] })
  if (s.act === 'hang') {
    // Takes a sign off the rack and hangs it on the brightest empty bracket.
    await r.do(() => { const g = openLate, c = g.city; let h = [...Array(c.hook_count).keys()].filter(h => c.signs[h].on).sort((a, b) => c.signs[a].visits - c.signs[b].visits)[0]; window.bare = h; c.call('drop', h) })
    await r.skip(2); await r.do(() => { openLate.outside.choose(window.bare) })
  }
  let moved = 0
  await go(length, async f => {
    await r.do(f => { window.along = f }, f)
    if (s.pan2 && f > moved) { const dx = (s.pan2[0] - s.pan[0]) * (f - moved), dy = (s.pan2[1] - s.pan[1]) * (f - moved); moved = f; await r.do(([x, y]) => openLate.world.camera.move(x, y), [dx, dy]) }
  })
  if (still) await r.still(`${out}/${name}.png`)
  return r.cut()
}
const names = Object.keys(shots).filter(n => !only.length || only.includes(n)), T = Date.now()
// Three at a time.
await Promise.all(Array.from({ length: 3 }, async () => { for (let n; (n = names.shift());) { await shoot(n).catch(e => { console.error(n, e.message.split('\n')[0]); process.exitCode = 1 }); console.log(n, ((Date.now() - T) / 1000).toFixed(0) + ' s') } }))
writeFileSync(`${out}/shots.json`, JSON.stringify({ bar: BAR, shots: Object.fromEntries(Object.entries(shots).map(([k, s]) => [k, { from: s.from * BAR, seconds: s.bars * BAR }])) }))
