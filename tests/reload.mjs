// Loads a save from every part of the story, at every quality, and checks that there is a picture to see
// and nothing went wrong. usage: reload.mjs [tier …]     needs tools/serve.mjs, or URL=… for another address
import { chromium, webkit, firefox } from 'playwright'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const url = process.env.URL ?? 'http://127.0.0.1:4617/', engine = process.env.BROWSER ?? 'chromium', tiers = process.argv.slice(2).length ? process.argv.slice(2) : ['high', 'medium', 'low'], shots = process.env.SHOTS
const b = await (engine === 'chromium' ? chromium.launch({ channel: 'chromium-headless-shell', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }) : { webkit, firefox }[engine].launch(process.env.BROWSER_HOME ? { env: { ...process.env, HOME: resolve(process.env.BROWSER_HOME), CFFIXED_USER_HOME: resolve(process.env.BROWSER_HOME) } } : {}))
const ink = await b.newPage(), wrong = []
// How bright, and how much there is to see.
const look = png => ink.evaluate(async src => {
  const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'), W = c.width = 96, H = c.height = 54, x = c.getContext('2d'); x.drawImage(i, 0, 0, W, H)
  const d = x.getImageData(0, 0, W, H).data, v = Array.from({ length: W * H }, (_, k) => d[k * 4] * .2126 + d[k * 4 + 1] * .7152 + d[k * 4 + 2] * .0722), m = v.reduce((a, b) => a + b) / v.length
  return [m, Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length)].map(n => +n.toFixed(1))
}, 'data:image/png;base64,' + png.toString('base64'))
// Words that run out of the box they sit in, or off the screen.
const cut = p => p.evaluate(() => {
  const out = [], walk = document.createTreeWalker(document.querySelector('#hud'), NodeFilter.SHOW_TEXT)
  for (let t; (t = walk.nextNode());) {
    const e = t.parentElement; if (!t.textContent.trim() || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || e.closest('.floats, .pins, .toasts') || e.closest('[aria-live]') && e.closest('[aria-live]').getBoundingClientRect().width < 3) continue
    const r = document.createRange(); r.selectNodeContents(t); const q = r.getBoundingClientRect(); if (!q.width) continue
    let rolls = false
    for (let a = e; a && a.id !== 'hud'; a = a.parentElement) { const s = getComputedStyle(a), b = a.getBoundingClientRect(); if (/auto|scroll/.test(s.overflowX + s.overflowY)) { rolls = true; break } if (s.overflowX !== 'visible' && (q.right > b.right + 1 || q.left < b.left - 1 || q.bottom > b.bottom + 2)) { out.push(t.textContent.trim().slice(0, 40)); break } }
    if (!rolls && (q.right > innerWidth + 1 || q.left < -1)) out.push('off screen: ' + t.textContent.trim().slice(0, 40))
  }
  return [...new Set(out)]
})
async function visit(name, tier, [width, height], extra = {}) {
  const tag = [name, tier, width, extra.dawn ?? extra.revisit ?? '', extra.calm ? 'calm' : ''].join(' '), ctx = await b.newContext({ viewport: { width, height }, reducedMotion: extra.calm ? 'reduce' : 'no-preference' }), p = await ctx.newPage(), say = m => { wrong.push(tag + ': ' + m); console.log('WRONG', tag, m) }
  p.on('pageerror', e => say(e.message)); p.on('console', m => { if (m.type() === 'error') say(m.text().slice(0, 200)) })
  const save = readFileSync(new URL(`../studio/saves/${name}.json`, import.meta.url), 'utf8').replace('"at":0', `"at":${Date.now()}`)
  await p.addInitScript(s => { if (!sessionStorage.been) { sessionStorage.been = 1; localStorage.setItem('open-late:save', s) } }, save)
  await p.goto(`${url}play/?tier=${tier}`, { waitUntil: 'load' }); await p.waitForFunction(() => window.openLate, null, { timeout: 60000 })
  if (extra.dawn !== undefined) { // Half way through the last night, then the page is loaded again.
    await p.evaluate(t => { openLate.city.call('skyline'); openLate.city.dawn = t; openLate.store?.() ?? openLate.save?.() }, extra.dawn)
    await p.evaluate(() => dispatchEvent(new Event('pagehide'))); await p.reload(); await p.waitForFunction(() => window.openLate, null, { timeout: 60000 })
    const m = await p.evaluate(() => [openLate.city.mode, openLate.city.dawn]); if (m[0] !== 1 || Math.abs(m[1] - extra.dawn) > 8) say('came back to ' + m)
  }
  if (extra.revisit !== undefined) await p.evaluate(d => openLate.revisit(d), extra.revisit)
  await p.waitForTimeout(extra.revisit !== undefined ? 4500 : 2500)
  if (extra.dawn === undefined) {
    for (const w of [width, 320, 844]) { // the words, at this size and two awkward ones, with the board shut and open
      await p.setViewportSize({ width: w, height: w === 844 ? 390 : height }); await p.waitForTimeout(350); for (const c of await cut(p)) say(`cut off at ${w}: ${c}`)
      await p.keyboard.press('t'); await p.waitForTimeout(350); for (const c of await cut(p)) say(`cut off on the board at ${w}: ${c}`); await p.keyboard.press('Escape')
    }
    await p.setViewportSize({ width, height }); await p.waitForTimeout(600)
  }
  await p.addStyleTag({ content: '#hud{visibility:hidden!important}' })
  const png = await p.screenshot(shots ? { path: `${shots}/${tag.trim().replaceAll(' ', '-')}.png` } : {}), [m, sd] = await look(png)
  if (m < 6 || sd < 5) say(`nothing to see: brightness ${m}, contrast ${sd}`)
  await ctx.close(); return `${tag.trim()} ${m}/${sd}`
}
const jobs = [], only = process.env.ONLY
for (const tier of tiers) for (const n of ['d0', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'won']) jobs.push([n, tier, n === 'd7' || n === 'won' || tier === 'high' ? [1280, 720] : [390, 844]])
for (const dawn of [2, 18, 40, 55, 70]) jobs.push(['d7', tiers[0], [1280, 720], { dawn }], ['d7', tiers.at(-1), [390, 844], { dawn, calm: true }])
for (const revisit of [0, 3, 7]) jobs.push(['won', tiers[0], [1280, 720], { revisit }])
if (only) jobs.splice(0, jobs.length, ...jobs.filter(j => only.split(',').includes(j[0])))
const seen = []; await Promise.all([1, 2, 3].map(async () => { for (let j; (j = jobs.shift());) seen.push(await visit(...j)) }))
console.log(engine, seen.join(' | ')); console.log(wrong.length ? wrong.length + ' wrong' : 'ok'); await b.close(); assert.equal(wrong.length, 0)
