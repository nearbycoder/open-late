// Films the game one frame at a time, so a slow computer makes the same picture as a fast
// one. Time is ours: the page's clocks only move when a frame is taken.
import { chromium } from 'playwright'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { writeFileSync } from 'node:fs'

export async function film({ url, out, width = 1920, height = 1080, fps = 60, quality = 94, save = null, seed = 7, hide = '', log = null, crf = 16 }) {
  const browser = await chromium.launch({ channel: 'chromium-headless-shell', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
  const page = await (await browser.newContext({ viewport: { width, height } })).newPage()
  page.on('pageerror', e => { console.error('page:', e.message); process.exitCode = 1 })
  await page.addInitScript(({ save, seed }) => {
    let s = seed; Math.random = () => { s = s * 1664525 + 1013904223 >>> 0; return s / 4294967296 }
    let now = 1000; performance.now = () => now
    if (save) { localStorage.clear(); localStorage.setItem('open-late:save', save) }
    const later = [], real = setTimeout, moving = new Map()
    window.film = {
      sounds: [], frame: 0,
      // Once the game is running, its timers follow the film too.
      take() { window.setTimeout = (f, ms = 0) => { later.push([now + ms, f]); return 0 }; openLate.last = now; const s = openLate.sound, play = s.play, coin = s.coin; s.play = function (name, o) { film.sounds.push([film.frame, name, o ?? {}]); return play.call(this, name, o) }; s.coin = function (h, tuned) { film.sounds.push([film.frame, tuned ? 'tuned' : 'coin', { hook: h }]); return coin.call(this, h, tuned) } },
      step(ms) {
        now += ms; film.frame++
        for (let i = 0; i < later.length; i++) if (later[i][0] <= now) { const [[, f]] = later.splice(i--, 1); f() }
        openLate.frame(now)
        for (const a of document.getAnimations()) {
          if (!moving.has(a)) { a.pause(); moving.set(a, 0) }
          const t = moving.get(a) + ms, end = a.effect.getComputedTiming().endTime
          moving.set(a, t); if (t >= end) { a.finish(); moving.delete(a) } else a.currentTime = t
        }
        return new Promise(done => requestAnimationFrame(() => real(done, 0)))
      },
    }
  }, { save, seed })
  await page.goto(url + (url.includes('?') ? '&' : '?') + 'hold&tier=high')
  await page.waitForFunction(() => window.openLate, null, { timeout: 60000 })
  if (hide) await page.addStyleTag({ content: hide })
  await page.evaluate(() => film.take())
  const cdp = await page.context().newCDPSession(page)
  const enc = out ? spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] }) : null
  let frames = 0, began = null
  const rig = {
    page, fps,
    get seconds() { return frames / fps },
    // Runs for a while. `each` gets 0..1 and may move the hand.
    // A pace under 1 is slow motion.
    async roll(seconds, each, pace = 1) {
      began ??= await page.evaluate(() => film.frame)
      for (let i = 0, n = Math.round(seconds * fps); i < n; i++) {
        if (each) await each((i + 1) / n)
        await page.evaluate(ms => film.step(ms), 1000 / fps * pace)
        frames++
        if (!enc) continue
        const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality, optimizeForSpeed: true })
        if (!enc.stdin.write(Buffer.from(data, 'base64'))) await once(enc.stdin, 'drain')
      }
    },
    // Lets time pass without filming it.
    skip: (seconds, ms = 1000 / 30) => page.evaluate(async ([n, ms]) => { for (let i = 0; i < n; i++) await film.step(ms) }, [Math.round(seconds * 1000 / ms), ms]),
    do: (f, arg) => page.evaluate(f, arg),
    // Follows the chalk, as a hand would.
    async bend(seconds) {
      const pts = await page.evaluate(() => { const g = openLate, o = g.bending.path; return Array.from({ length: 64 }, (_, i) => { const v = g.world.bench.world(o[i * 2] * 1.9, o[i * 2 + 1] * 1.9); return g.world.screen(v.x, v.y, v.z).slice(0, 2) }) })
      const at = f => { const k = Math.min(62.999, f * 63), i = Math.floor(k), t = k - i; return [pts[i][0] * (1 - t) + pts[i + 1][0] * t, pts[i][1] * (1 - t) + pts[i + 1][1] * t] }
      await page.mouse.move(...at(0)); await page.mouse.down()
      await rig.roll(seconds, f => page.mouse.move(...at(f * f * (3 - 2 * f) * .35 + f * .65)))
      await page.mouse.up()
    },
    async still(path) { await page.screenshot({ path }) },
    async cut() {
      const sounds = await page.evaluate(() => film.sounds)
      if (log) writeFileSync(log, JSON.stringify({ fps, seconds: frames / fps, began: began ?? 0, sounds }))
      if (enc) { enc.stdin.end(); await once(enc, 'close') }
      await browser.close()
      return sounds
    },
  }
  return rig
}
