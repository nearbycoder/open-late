// The whole campaign on the finished page, from the first frame to the credits, by somebody
// who can only use one thing: a mouse, a finger, the keyboard or a controller. The decisions
// come from tests/strategy.mjs; every one of them is carried out with real browser input
// events, and nothing is changed behind the page's back. Waiting is played at speed.
// The controller is a stand-in for navigator.getGamepads, since browsers offer no real one.
// usage: browser.mjs mouse|touch|keys|pad [style] [seed] [until] [WxH]   needs tools/serve.mjs
import { build } from 'esbuild'
import { chromium, firefox, webkit } from 'playwright'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'

const [way = 'mouse', style = 'current', seed = 5, until = 99, size = way === 'touch' ? '390x844' : '1280x720'] = process.argv.slice(2)
const [w, h] = size.split('x').map(Number), url = process.env.URL ?? 'http://127.0.0.1:4617/play/', out = '.work/run', engine = process.env.BROWSER ?? 'chromium'
mkdirSync(out, { recursive: true })
const { outputFiles: [bundle] } = await build({ entryPoints: ['tests/strategy.mjs'], bundle: true, write: false, format: 'iife', globalName: 'strategy' })
const browser = await (engine === 'chromium' ? chromium.launch({ channel: 'chromium-headless-shell', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-gpu-vsync', '--disable-frame-rate-limit'] }) : { firefox, webkit }[engine].launch({ env: process.env.BROWSER_HOME ? { ...process.env, HOME: process.env.BROWSER_HOME, CFFIXED_USER_HOME: process.env.BROWSER_HOME } : process.env }))
const context = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: way === 'touch', isMobile: way === 'touch' && engine !== 'firefox' })
const page = await context.newPage(), errors = [], count = {}
page.setDefaultTimeout(8000)
page.on('pageerror', e => { errors.push(e.message); console.log(way, 'ERROR', e.stack.slice(0, 600)) })
page.on('console', m => { if (m.type() === 'error') { errors.push(m.text()); console.log(way, 'console', m.text().slice(0, 300)) } })
await page.addInitScript(seed => { let r = seed * 7919 + 1; Math.random = () => (r = r * 48271 % 2147483647) / 2147483647 }, +seed)
await page.addInitScript(() => { window.stick = { connected: false, mapping: 'standard', id: 'stand-in', index: 0, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) }; Object.defineProperty(navigator, 'getGamepads', { value: () => [window.stick.connected ? window.stick : null] }) })
await page.goto(`${url}?tier=${process.env.TIER ?? "low"}`)
await page.waitForFunction(() => window.openLate)
await page.waitForTimeout(1300) // the curtain goes up
await page.addScriptTag({ content: bundle.text })

// The page's clock is ours, so a slow machine plays the same game as a fast one.
await page.evaluate(() => {
  const g = openLate; g.frame = () => {}
  window.pass = (s, look = true) => { const n = Math.max(1, Math.round(s * 30)); for (let i = 0; i < n; i++) g.step(1 / 30, look === 'every' || look && i > n - 3) }
  // Where to touch a bracket, or how far to drag the street first.
  window.aim = h => {
    const w = g.world, s = w.spot(h), [x, y] = w.screen(...s.sign), clear = (x, y) => x > 8 && y > 8 && x < innerWidth - 8 && y < innerHeight - 8 && document.elementFromPoint(x, y)?.tagName === 'CANVAS' && w.hookAt(x, y, g.city) === h
    for (const [a, b] of [[0, 0], [0, -12], [0, 12], [-14, 0], [14, 0], [-22, -10], [22, -10], [0, 30], [-22, 26], [22, 26]]) if (clear(x + a, y + b)) return { x: x + a, y: y + b }
    return { drag: [innerWidth * .5 - x, innerHeight * .46 - y] }
  }
  // The shortest way to something with four arrows, given what each arrow would do.
  window.route = (from, to, next) => {
    const seen = new Map([[from, null]]), line = [from]
    for (const at of line) {
      if (at === to) { let k = at, first = null; while (seen.get(k)) { first = seen.get(k)[1]; k = seen.get(k)[0] } return first }
      for (const d of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = next(at, d); if (n !== null && n !== undefined && n !== -1 && !seen.has(n)) { seen.set(n, [at, d]); line.push(n) } }
    }
  }
})
const cdp = way === 'touch' && engine === 'chromium' ? await context.newCDPSession(page) : null
const pass = (s, look) => page.evaluate(([s, look]) => pass(s, look), [s, look]), tally = k => { count[k] = (count[k] ?? 0) + 1 }
const finger = (type, ...at) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: at.map(([x, y], id) => ({ x, y, id })) })
const keyOf = { '1,0': 'ArrowRight', '-1,0': 'ArrowLeft', '0,1': 'ArrowDown', '0,-1': 'ArrowUp' }, buttonOf = { '1,0': 15, '-1,0': 14, '0,1': 13, '0,-1': 12 }
async function press(key, button) {
  tally(way === 'pad' ? 'buttons' : 'keys')
  if (way === 'keys') await page.keyboard.press(key), await pass(.034)
  else await page.evaluate(b => { stick.connected = true; stick.buttons[b] = { pressed: true, value: 1 }; pass(.034); stick.buttons[b] = { pressed: false, value: 0 }; pass(.034) }, button)
}
const arrow = d => press(keyOf[d], buttonOf[d]), yes = () => press('Enter', 0), back = () => press('Escape', 1)
const directional = way === 'keys' || way === 'pad'
// A tap turns into a click a little later, when the browser has made up its mind.
async function tapped(x, y) {
  await page.evaluate(() => { window.landed = new Promise(done => { addEventListener('click', () => done(1), { once: true, capture: true }); setTimeout(done, 120) }) })
  await finger('touchStart', [x, y]); await finger('touchEnd'); await page.evaluate(() => window.landed)
}
async function tap(x, y) { tally('taps'); if (way === 'touch') cdp ? await tapped(x, y) : await page.touchscreen.tap(x, y); else await page.mouse.click(x, y); await pass(.05) }
async function drag(from, to) {
  tally('drags')
  const at = k => [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k]
  if (cdp) { await finger('touchStart', from); for (let k = 1; k <= 6; k++) await finger('touchMove', at(k / 6)); await finger('touchEnd') } else { await page.mouse.move(...from); await page.mouse.down(); await page.mouse.move(...to, { steps: 6 }); await page.mouse.up() }
  await pass(.7)
}
// Presses a button on screen: taps it, or walks the focus to it and presses that.
async function push(css) {
  await pass(.12)
  if (!directional) { const at = await page.evaluate(css => { const e = document.querySelector(css); if (!e?.offsetParent) return; e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, top = document.elementFromPoint(x, y); return e.contains(top) ? [x, y] : `under ${top?.className || top?.tagName}` }, css); assert(Array.isArray(at), `${css} is ${at ?? 'not on screen'}`); return tap(...at) }
  for (let n = 0; n < 60; n++) {
    const d = await page.evaluate(css => {
      const hud = openLate.hud, to = document.querySelector(css), all = hud.focusable(), a = document.activeElement
      if (a === to) return 'here'
      if (!all.includes(to)) return 'gone'
      if (!all.includes(a)) return [0, 1]
      return route(a, to, (e, d) => hud.toward(all, e, ...d))
    }, css)
    if (d === 'here') return yes()
    assert(d && d !== 'gone', `${way} can't get to ${css}`)
    await arrow(d)
  }
  assert.fail(`${way} never got to ${css}`)
}
// Chooses a bracket in the street.
async function hook(h) {
  if (directional) {
    for (let n = 0; n < 60; n++) {
      const d = await page.evaluate(h => { const o = openLate.outside; if (openLate.hud.focused()) return 'out'; return o.cursor === h ? 'here' : route(o.cursor, h, (at, d) => o.toward(at, ...d)) }, h)
      if (d === 'here') return yes()
      if (d === 'out') { await back(); continue }
      assert(d, `${way} can't get to bracket ${h}`)
      await arrow(d)
    }
    assert.fail(`${way} never got to bracket ${h}`)
  }
  for (let n = 0; n < 24; n++) {
    const a = await page.evaluate(h => aim(h), h)
    if (a.x !== undefined) return tap(a.x, a.y)
    const [dx, dy] = a.drag.map((v, i) => Math.max(-[w, h_][i] * .3, Math.min([w, h_][i] * .3, v)))
    const far = Math.abs(a.drag[0]) > w * .7 || Math.abs(a.drag[1]) > h_ * .7
    if (Math.hypot(dx, dy) < 40 || far && n < 3) { // too crowded: go in closer. Too far: step back.
      tally('zooms')
      const s = far ? -1 : 1
      if (cdp) { const m = [w / 2, h_ * .45]; await finger('touchStart', [m[0] - 80, m[1]], [m[0] + 80, m[1]]); for (let k = 1; k <= 5; k++) await finger('touchMove', [m[0] - 80 - s * k * 9, m[1]], [m[0] + 80 + s * k * 9, m[1]]); await finger('touchEnd'); await pass(.7) } else { await page.mouse.move(w / 2, h_ * .45); await page.mouse.wheel(0, -260 * s); await pass(.7) }
      continue
    }
    const from = await page.evaluate(([dx, dy]) => { for (let k = 0; k < 60; k++) { const x = innerWidth * (.3 + .4 * (k % 8) / 8), y = innerHeight * (.3 + .3 * (k >> 3) / 8); if (document.elementFromPoint(x, y)?.tagName === 'CANVAS' && x + dx > 4 && y + dy > 4 && x + dx < innerWidth - 4 && y + dy < innerHeight - 4) return [x, y] } return [innerWidth / 2, innerHeight * .45] }, [dx, dy])
    await drag(from, [from[0] + dx, from[1] + dy])
  }
  const why = await page.evaluate(h => ({ ...aim(h), screen: openLate.world.screen(...openLate.world.spot(h).sign), panel: openLate.hud.panel, where: openLate.where }), h)
  assert.fail(`${way} can't touch bracket ${h}: ${JSON.stringify(why)}`)
}
const h_ = h
const ask = (f, ...a) => page.evaluate(([f, a]) => eval(`(${f})`)(openLate, ...a), [String(f), a])
const busy = () => ask((g, arrows) => !!g.hud.panel || g.outside.pick >= 0 || g.outside.hand >= 0 || !!g.outside.doing || arrows && g.hud.focused(), directional)
const settle = async () => { await page.waitForFunction(() => !document.querySelector('.curtain.down'), null, { timeout: 20000 }); for (let i = 0; i < 5 && await busy(); i++) await close() }
async function close() {
  if (directional) return back()
  const e = await ask(g => g.hud.panel === 'tools' ? (document.querySelector('.panel.tools .x').offsetParent ? '.panel.tools .x' : '.toolbtn') : g.hud.panel ? '.panel.menu .x' : g.outside.pick >= 0 ? '.card .x' : '.say .link')
  await push(e)
}
async function street() { await page.waitForFunction(() => !document.querySelector('.curtain.down'), null, { timeout: 20000 }); if (await ask(g => g.where === 'bench')) { directional ? await press('KeyB', 2) : await push('.dock [data-do=street]'); await pass(1.2) } }
// A bracket's card. A tap can clean a dusty sign first, or go straight to the bench.
async function card(h) { await street(); await settle(); for (let i = 0; i < 3; i++) { await hook(h); if (await ask(g => g.outside.pick) === h) return; if (await ask(g => g.where === 'bench')) return 'bench' } assert.fail(`no card for ${h}`) }
async function board(tab) {
  await street()
  if (await ask(g => g.hud.panel) !== 'tools') { await settle(); directional ? await press('KeyT', 3) : await push('.toolbtn') }
  await push(`.panel.tools [data-f="t${tab}"]`)
}
const doing = {
  async buy(i) { await board(Math.floor(i / 12)); await push(`[data-f="k${i}"]`); if (!await ask((g, i) => g.city.has(i), i)) await push(`.buy[data-n="${i}"]`); await page.waitForTimeout(w < 700 || h_ < 500 ? 700 : 0); await settle() },
  async buy_rank(r) { await board(8); await push(`[data-f="rk${r}"]`); await settle() },
  async build(b) { await board(9); await push(`[data-f="b${b - 1}"]`); await settle() },
  async buy_node(n) { await board(9); await push(`[data-f="n${n}"]`); await settle() },
  async drop(h) { if (!await ask((g, h) => g.city.signs[h].on, h)) return; await card(h); await push('.card [data-f=cd]') },
  async refill(h, gas) { await card(h); await push(`.card [data-f=cg${gas}]`); await settle() },
  async bright(h, v) { await card(h); await push(`.card [data-f=cb${v}]`); await settle() },
  async move(a, b) { await card(a); await push('.card [data-f=cm]'); await hook(b) },
  async link(a, b) { await card(a); await push('.card [data-f=cl]'); await hook(b); await settle() },
  async wipe(h) { await street(); await settle(); await hook(h); await settle() },
  async busker(h) { await card(h); if (await page.locator('.card [data-f=vb]:not([disabled])').count()) await push('.card [data-f=vb]'); await settle() },
  async parade(h) { await card(h); await push('.card [data-f=vp]'); await settle() },
  async fit(h, k) { await card(h); await push(`.card [data-f=ft${k - 1}]`); await settle() },
  async bridge(up) { if (await ask(g => g.city.bridge_up) === up) return; await street(); await settle(); directional ? await press('KeyR', 11) : await push('.dock [data-do=bridge]') },
  async fuse(n) { await street(); await settle(); if (directional) { for (let i = 0; i < 3 && await ask(g => g.city.fuse) !== n; i++) await press('KeyF', 10) } else await push(`.fuse [data-n="${n}"]`) },
  async scrap() {},
  async hang(s, h) { await street(); await settle(); if (directional) { for (let i = 0; i < 8 && await ask(g => g.outside.hand) !== s; i++) await press('KeyE', 5) } else await push(`.dock [data-f=r${s}]`); if (await ask(g => g.outside.hand) !== s) return settle(); await hook(h); await settle() },
  async move_bench() { await onward(); await page.waitForTimeout(2800); await pass(2, true) },
  async skyline() { await shot('sky0'); await onward(); await pass(1) },
  async lights_out() { await shot('sky2'); await onward(); await pass(1) }
}
// The gold button at the top.
async function onward() {
  await street(); await settle(); await pass(.3)
  if (way === 'keys') return press('KeyN')
  if (way !== 'pad') return push('.go')
  for (let n = 0; n < 40 && !await ask(() => document.activeElement?.classList.contains('go')); n++) await press('', 12)
  await yes()
}
async function make(shape, gas, h, copy, keep) {
  const before = await ask(g => g.city.bends + g.city.glass)
  if (!await ask((g, h) => g.where === 'bench' && g.bending.state === 'idle' && g.bending.target === h, h)) {
    // The crew may have filled the last frame since the choice was made. A person would look again, and so does this.
    if (await ask((g, h) => { const c = g.city; return !c.signs[h].on && [...Array(c.hook_count).keys()].filter(k => c.signs[k].on && c.hooks[k].kind !== 4).length >= c.call('hang_limit') }, h)) return 0
    if (await card(h) !== 'bench') await push('.card [data-f=cn]')
  }
  // Nobody draws until the slate has stopped moving.
  for (let i = 0; i < 30 && await ask(g => g.world.camera.mix) < .99; i++) await pass(.1)
  await pass(.2)
  const pattern = copy === undefined ? `p${shape}` : `c${copy}`
  if (directional) {
    for (let i = 0; i < 8 && await ask(g => g.bending.gas) !== gas; i++) await arrow([0, 1])
    const want = copy === undefined ? shape : 100 + copy
    for (let i = 0; i < 40 && await ask(g => g.bending.shape) !== want; i++) await arrow([1, 0])
    await yes()
    if (copy === undefined) for (let i = 0; i < 400 && await ask(g => g.bending.state) === 'bending'; i++) {
      // Presses as each ring closes, a little early or late like anybody.
      const late = strayed(); await page.evaluate(late => { const b = openLate.bending; let n = 0; while (b.state === 'bending' && b.beat < 99 && b.along < (b.beat + .5) / strategy.BENDS + late && n++ < 90) pass(.034, false) }, late)
      await yes()
    }
  } else {
    if (await ask(g => g.bending.gas) !== gas) await push(`.dock [data-f=g${gas}]`)
    await push(`.dock [data-f=${pattern}]`)
    if (copy === undefined) await stroke()
  }
  for (let i = 0; i < 20 && !['sealed', 'lit'].includes(await ask(g => g.bending.state)); i++) await pass(.2)
  if (keep && await page.locator('.dock [data-do=keep]').count() && !directional) await push('.dock [data-do=keep]')
  await pass(.4)
  if (await ask(g => g.bending.state) === 'sealed') directional ? await yes() : await push('.dock .switch')
  await pass(3.4)
  if (process.env.TRACE) console.log(way, '  made', shape, 'for', h, await ask((g, h) => JSON.stringify([g.where, g.bending.state, g.bending.target, g.city.signs[h].on, g.city.signs[h].shape - 1, g.city.signs[h].gas, [...Array(8).keys()].map(i => g.city.rack[i].on ? g.city.rack[i].shape - 1 : '-').join('')]), h))
  if (await ask(g => g.where === 'bench')) await street()
  await settle()
  return await ask(g => g.city.bends + g.city.glass) > before ? 1 : 0
}
let stray = 1
const strayed = () => (stray = stray * 48271 % 2147483647, (stray / 2147483647 - .5) * .02)
// Follows the chalk in one go, with a small wobble.
async function stroke() {
  tally('strokes')
  const pts = await ask(g => { const o = g.bending.path, w = g.world, out = []; for (let i = 0; i < 64; i++) { const v = w.bench.world(o[i * 2] * 1.9, o[i * 2 + 1] * 1.9); out.push(w.screen(v.x, v.y, v.z).slice(0, 2)) } return out })
  cdp ? await finger('touchStart', pts[0]) : (await page.mouse.move(...pts[0]), await page.mouse.down())
  for (let i = 2; i < 64; i = i === 62 ? 63 : i + 2) { const p = [pts[i][0] + strayed() * 90, pts[i][1] + strayed() * 90]; cdp ? await finger('touchMove', p) : await page.mouse.move(...p); await pass(.1, false) }
  await pass(.2)
  cdp ? await finger('touchEnd') : await page.mouse.up()
  await pass(.1)
}
let n = 0
const shot = async name => { await pass(.1); await page.screenshot({ path: `${out}/${way}-${name}.png` }) }
const fails = []
await page.exposeFunction('touch', async (what, a) => {
  if (process.env.TRACE) console.log(way, what, a.join())
  n++
  try { if (what === 'make') return await make(...a.map(v => v ?? undefined)); assert(doing[what], what); await doing[what](...a); return 1 }
  catch (e) { fails.push(`${what}(${a}): ${e.message.split('\n')[0]}`); console.log(way, 'FAILED', fails.at(-1), await ask(g => JSON.stringify({ where: g.where, pick: g.outside.pick, hand: g.outside.hand, doing: g.outside.doing, cursor: g.outside.cursor, card: document.querySelector('.card')?.innerText.slice(0, 160), hidden: document.querySelector('.card')?.hidden, panel: g.hud.panel, device: g.device, focus: document.activeElement?.dataset?.f, can: g.hud.focusable().map(e => e.dataset.f ?? e.className).slice(0, 30) }))); await shot('fail' + fails.length); if (fails.length > 12) process.exit(1); await settle().catch(() => {}); return 0 }
})
await page.exposeFunction('told', async (what, m) => {
  if (what === 'ready') console.log(`${way} ${(m.t / 60).toFixed(0)} min  district ${m.district} done  ${n} actions  ${(performance.now() / 1000).toFixed(0)} s here`)
  await shot(`${what}${m.district}`)
})
await pass(1); await shot('start')
const end = await page.evaluate(async ([style, seed, until]) => {
  const c = openLate.city, now = { t: 0 }
  const r = await strategy.play(c, style, { seed, until, limit: 6 * 3600, spy: async (_, t) => { now.t = t; if (c.step === 3 && now.seen !== c.district) { now.seen = c.district; await told('mid', { district: c.district, t }) } }, onReady: () => told('ready', { district: c.district, t: now.t }),
    hand: { act: (what, ...a) => touch(what, a.map(Number)), make: (...a) => touch('make', a.map(v => v === undefined ? null : typeof v === 'boolean' ? v : Number(v))), run: async s => { for (; s > 0; s -= 10) { pass(Math.min(10, s), openLate.city.mode === 1 ? 'every' : true); if (openLate.city.mode === 1 && s < 50 && s > 40) await told('dawn', { district: 1 }); await new Promise(f => setTimeout(f)) } } } })
  return { won: c.won, minutes: r.t / 60, district: c.district, step: c.step, bends: c.bends, glass: c.glass, first: r.firstBuy }
}, [style, +seed, +until])
if (+until > 8) { await pass(9, 'every'); await page.waitForTimeout(300); await shot('credits'); assert(await page.locator('.panel.credits').isVisible(), 'No credits') }
console.log(way, engine, process.env.TIER ?? "low", size, style, JSON.stringify(end), JSON.stringify(count), `${fails.length} refused, ${errors.length} errors, ${(performance.now() / 1000).toFixed(0)} s`)
await browser.close()
assert.equal(errors.length, 0); assert.equal(fails.length, 0); if (+until > 8) assert.equal(end.won, 1)
