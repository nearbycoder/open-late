// Films the landing page's wall for the title card, one frame at a time, with its clocks in hand.
import { chromium } from 'playwright'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
export async function filmPage({ url, out, still, seconds, width, height, fps }) {
  const browser = await chromium.launch({ channel: 'chromium-headless-shell', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
  const page = await (await browser.newContext({ viewport: { width, height } })).newPage()
  await page.addInitScript(() => {
    let s = 11; Math.random = () => { s = s * 1664525 + 1013904223 >>> 0; return s / 4294967296 }
    let now = 1000, queue = []; const raf = requestAnimationFrame, real = setTimeout, moving = new Map(); performance.now = () => now
    window.requestAnimationFrame = f => { queue.push(f); return 0 }
    window.film = ms => {
      now += ms; const q = queue; queue = []; for (const f of q) f(now)
      for (const a of document.getAnimations()) { if (!moving.has(a)) { a.pause(); moving.set(a, 0) } const t = moving.get(a) + ms, end = a.effect.getComputedTiming().endTime; moving.set(a, t); if (t >= end) { a.finish(); moving.delete(a) } else a.currentTime = t }
      return new Promise(done => raf(() => real(done, 0)))
    }
  })
  await page.goto(url + '?tier=high')
  await page.addStyleTag({ content: `.bar,.what,.go,.bench,.caption,.ask{display:none!important} .words{bottom:auto!important;top:50%;translate:0 -50%;width:44vw!important} h1{font-size:12.2vw!important} .tag{font-size:2.9vw!important;margin-top:2.4vw!important;opacity:0;transition:opacity .7s} .lit .tag{opacity:1} body{overflow:hidden}` })
  for (let i = 0; i < 600 && !await page.evaluate(() => window.openWall); i++) await page.evaluate(() => film(16)), await page.waitForTimeout(20)
  const run = async (t, each) => { for (let i = 0, n = Math.round(t * fps); i < n; i++) { await page.evaluate(ms => film(ms), 1000 / fps); await each?.() } }
  // A sign round the corner, so there's somebody about to notice this one.
  await page.evaluate(() => { const w = openWall, c = w.city; for (const h of [2, 4]) { c.call('guide_aim', 3, 0, 0); for (let i = 0; i < 200; i++) { c.call('guide_aim', 3, Math.min(1, i / 150), 0); c.call('bend_step', 1 / 60) } c.call('hang', c.call('seal', h === 2 ? 1 : 2, 4) - 1, h) } w.world.signs.syncStrokes(c); for (let i = 0; i < 1500; i++) c.tick(1 / 30) })
  await run(1.6)
  const cdp = await page.context().newCDPSession(page), enc = still ? null : spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-pix_fmt', 'yuv420p', out + '.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] })
  const roll = t => run(t, async () => { if (!enc) return; const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 94, optimizeForSpeed: true }); if (!enc.stdin.write(Buffer.from(data, 'base64'))) await once(enc.stdin, 'drain') })
  await page.evaluate(() => openWall.guide(0)); await roll(2.9)
  await page.evaluate(() => document.body.classList.add('lit')); await roll(seconds - 2.9)
  if (still) await page.screenshot({ path: out + '.png' }); else { enc.stdin.end(); await once(enc, 'close') }
  await browser.close()
}
