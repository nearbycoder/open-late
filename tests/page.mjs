// The front page and the game's panels: accessibility, links, files, sizes and what they weigh.
// usage: [URL=…] [BROWSER=…] node tests/page.mjs      needs tools/serve.mjs, or a live site
import { chromium, firefox, webkit } from 'playwright'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
const site = process.env.URL ?? 'http://127.0.0.1:4617/', engine = process.env.BROWSER ?? 'chromium', axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')
const home = process.env.BROWSER_HOME, env = home ? { ...process.env, HOME: home, CFFIXED_USER_HOME: home } : process.env
const browser = await { chromium, firefox, webkit }[engine].launch(engine === 'chromium' ? { channel: 'chromium-headless-shell', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] } : { env })
let bad = 0
const fail = (...m) => { bad++; console.log('FAIL ', ...m) }
async function audit(page, where) {
  await page.addScriptTag({ content: axe })
  const r = await page.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }))
  for (const v of r.violations) for (const n of v.nodes.slice(0, 4)) fail(where, v.id, n.target.join(' '), (n.any[0]?.message ?? n.failureSummary).slice(0, 160))
}
// Nothing off the side, nothing too small to hit, nothing too small to read.
const measure = (page, where) => page.evaluate(() => {
  const out = [], seen = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width && r.height && s.visibility !== 'hidden' && s.opacity > .05 && e.offsetParent !== null }
  if (document.documentElement.scrollWidth > innerWidth + 1) out.push(`scrolls sideways: ${document.documentElement.scrollWidth} > ${innerWidth}`)
  for (const e of document.querySelectorAll('button, a[href], input, select')) if (seen(e) && !e.closest('p, .under, .links')) { const r = e.getBoundingClientRect(), l = e.closest('label')?.getBoundingClientRect(); if (Math.max(r.height, l?.height ?? 0) < 43.5 || Math.max(r.width, l?.width ?? 0) < 43.5) out.push(`small target ${e.className || e.dataset.f || e.textContent.trim().slice(0, 20)} ${r.width | 0}x${r.height | 0}`) }
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); for (let t; (t = walk.nextNode());) { const e = t.parentElement; if (t.textContent.trim() && seen(e) && !e.closest('svg, script, style')) { const z = parseFloat(getComputedStyle(e).fontSize); if (z < 12) out.push(`small text ${z}px "${t.textContent.trim().slice(0, 24)}"`) } }
  return [...new Set(out)]
}).then(l => l.slice(0, 8).forEach(m => fail(where, m)))
const errors = [], open = async (w, h, path, save) => {
  const context = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 900, isMobile: w < 900 && engine !== 'firefox' }), page = await context.newPage(); page.weight = 0
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => m.type() === 'error' && errors.push(m.text())); page.on('response', async r => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); if (!/mp4/.test(r.url())) page.weight += Number(r.headers()['content-length'] ?? (await r.body().catch(() => '')).length) })
  if (save) await page.addInitScript(s => localStorage.setItem('open-late:save', s), save)
  await page.goto(site + path); return page
}
const sizes = [[1440, 900], [1024, 768], [844, 390], [390, 844], [320, 640]]
await Promise.all(sizes.slice(0, engine === 'chromium' ? 5 : 4).map(async ([w, h]) => {
  const at = `${w}x${h}`, page = await open(w, h, '')
  await page.waitForFunction(() => document.querySelector('.street').dataset.state === 'dark', null, { timeout: 40000 }).catch(() => fail(at, 'the wall never woke:', 'state'))
  await measure(page, `front ${at}`); await page.locator('.draw').click(); await page.waitForFunction(() => document.querySelector('.street').dataset.state === 'lit', null, { timeout: 30000 }).catch(() => fail(at, 'the wall never lit'))
  await page.waitForTimeout(700); await measure(page, `front lit ${at}`); await audit(page, `front ${at}`)
  if (w === 1440) {
    console.log(`front page weighs ${(page.weight / 1e6).toFixed(1)} MB before anything is scrolled`)
    const links = await page.evaluate(() => [...document.querySelectorAll('[href], [src], [poster]')].flatMap(e => [e.href?.baseVal ?? e.href, e.src, e.poster]).filter(u => u && /^http/.test(u)))
    for (const u of new Set(links.map(u => u.split('#')[0]))) if (u.startsWith(site)) { const r = await page.request.fetch(u, { method: 'HEAD' }); if (!r.ok()) fail(r.status(), u) }
    const release = await (await page.request.get(site + 'release.json')).json(); for (const [k, v] of Object.entries(release)) for (const p of [v].flat()) if (/\/|\./.test(p) && !/[ ]|^http/.test(p)) { const r = await page.request.fetch(site + p, { method: 'HEAD' }); if (!r.ok()) fail('release.json', k, p, r.status()) }
    // The easter eggs.
    await page.keyboard.type('halcyon'); if (!await page.locator('.halcyon').isVisible()) fail('no billboard'); await page.keyboard.press('Escape'); if (await page.locator('.halcyon').isVisible()) fail('the billboard would not go')
    await page.locator('.off').click(); if (!await page.locator('.bye').isVisible()) fail('no goodbye'); if (!(await page.locator('#icon').getAttribute('href')).startsWith('data:')) fail('the icon is not the sign')
    await page.reload(); if (!await page.evaluate(() => document.body.classList.contains('drawn'))) fail('the sign was forgotten')
  }
  await page.context().close()
}))
const save = readFileSync('studio/saves/d3.json', 'utf8').replace('"at":0', `"at":${Date.now()}`)
await Promise.all(sizes.slice(0, engine === 'chromium' ? 5 : 4).map(async ([w, h]) => {
  const at = `${w}x${h}`, page = await open(w, h, 'play/', save); await page.waitForFunction(() => window.openLate, null, { timeout: 40000 }); await page.waitForTimeout(2500)
  if (w === 1440) console.log(`the game weighs ${(page.weight / 1e6).toFixed(1)} MB to the first frame`)
  await measure(page, `street ${at}`); await audit(page, `street ${at}`)
  for (const t of [0, 3, 8, 9]) { await page.evaluate(t => { const h = openLate.hud; if (h.panel !== 'tools') h.open('tools'); document.querySelector(`.panel.tools [data-f="t${t}"]`).click() }, t); await page.waitForTimeout(350); await measure(page, `tools ${t} ${at}`); if (t === 0 || t === 9) await audit(page, `tools ${t} ${at}`) }
  await page.evaluate(() => openLate.hud.open('menu')); await page.waitForTimeout(350)
  for (const name of ['Settings', 'How to', 'Radio', 'Save', 'About']) { await page.locator('.panel.menu .tabs button', { hasText: name }).click(); await page.waitForTimeout(250); await measure(page, `${name} ${at}`)
    if (name === 'How to') {
      const top = () => page.evaluate(() => document.querySelector('.menu .scroll').scrollTop), end = () => page.evaluate(() => { const s = document.querySelector('.menu .scroll'); return s.scrollHeight - s.clientHeight })
      for (let i = 0; i < 40; i++) await page.keyboard.press('ArrowDown'); await page.waitForTimeout(100); if (await end() > 4 && await top() < await end() - 3) fail(at, 'the arrows stop at', await top(), 'of', await end())
      for (let i = 0; i < 40; i++) await page.keyboard.press('ArrowUp'); await page.waitForTimeout(100); if (await top() > 2) fail(at, 'the arrows cannot get back up')
    }
    if (w !== 1024) await audit(page, `${name} ${at}`) }
  await page.context().close()
}))
for (const e of new Set(errors)) fail(e)
console.log(bad ? `${bad} faults` : `ok: ${engine}, ${site}`); await browser.close(); process.exit(bad ? 1 : 0)
