// The landing page. One line drawn on a wall becomes the sign that stays with you down the
// page, the tab's icon, and the light you switch off at the bottom.
import { Wall } from './wall.js'
import { lines, people } from '../words.js'

const $ = q => document.querySelector(q), body = document.body, root = document.documentElement
const street = $('.street'), pad = $('.wall'), caption = $('.caption'), colours = ['#ff3d74', '#ffb02e', '#4aa8ff'], calm = matchMedia('(prefers-reduced-motion: reduce)').matches

// ---- the sign, wherever it goes
const FISH = 'M-.5 .3L-.15 -.02C.05 -.2 .3 -.25 .5 -.02C.3 .22 .05 .2 -.15 .02L-.5 -.3L-.42 0'
const path = p => { let d = ''; for (let i = 0; i < 64; i++) d += `${i ? 'L' : 'M'}${p[i * 2].toFixed(3)} ${(-p[i * 2 + 1]).toFixed(3)}`; return d }
let mine = FISH, gas = 0
function wear() {
  for (const e of document.querySelectorAll('.mark path, .yours path')) e.setAttribute('d', mine)
  root.style.setProperty('--gas', colours[gas])
  $('#icon').href = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-.66 -.66 1.32 1.32"><rect x="-.66" y="-.66" width="1.32" height="1.32" rx=".26" fill="#160c22"/><path d="${mine}" fill="none" stroke="${colours[gas]}" stroke-width=".13" stroke-linecap="round" stroke-linejoin="round"/><path d="${mine}" fill="none" stroke="#fff" stroke-width=".04" stroke-linecap="round" stroke-linejoin="round"/></svg>`)
}
for (const e of document.querySelectorAll('.mark path, .yours path')) e.setAttribute('d', mine)

// ---- what people say about it
const seen = ['A fish. Abel’s already got the pan out.', 'A moon. Maud says the kettle’s on.', 'A star. Inés says somebody’s going to have to dance under that.', 'A bowl of something. There’ll be a queue.', 'A heart. Well. Good for you.', 'A wave. The skipper sends his regards.', 'A bird. The Owl is trying not to take it personally.', 'A shoe. Mind the floor.', 'A cup. Two sugars, Maud says, and she’s not asking.', 'A cat. It’ll be fed by somebody within the hour.', 'A flower. That’s a lot of glass.', 'An umbrella. Bit late, but thank you.', 'A key. Nobody on this street has locked a door in years.', 'A bolt. The grid would like a word.', 'A spiral. Somebody’s going to walk into a lamp post.', 'A crown. Get you.', 'A house. Nobody’s in it. They’re all out here.', 'A note. The fiddler wants to know which one.', 'An arrow. They’ll go that way, you know. They always do.', 'A boat. Far shore, are you getting this?', 'A glass. The Glass Slipper’s been shut since the lights went. Not any more.', 'An eye. Now everybody’s looking back.', 'A butterfly. Dot’s mum could only do half of one.', 'A ring. Simple. You can see it from anywhere.']
let until = 0
function say(text, who, hold = 6.5) { caption.innerHTML = ''; if (who) { const b = document.createElement('b'); b.textContent = who; caption.append(b) } caption.append(text); until = performance.now() + hold * 1000 }

// ---- the radio. Off until somebody turns it on.
const radio = $('.radio'), sets = ['lit', 'start', 'c4', 'p1', 'g2', 'tape3', 'k2', 'r4', 'tape1']
let on = false, turn = 0, voice = null, rain = null
function play(key) {
  const [who, text] = lines[key]
  if (!on) return say(text, people[who])
  voice?.pause(); voice = new Audio(`play/sound/voice/${key}.mp3`); voice.volume = .9
  voice.onloadedmetadata = () => say(text, people[who], voice.duration + 1.2); voice.play().catch(() => say(text, people[who]))
}
radio.addEventListener('click', () => {
  // Every turn of the dial finds somebody else.
  if (on && voice && !voice.ended && !voice.paused) { on = false; voice.pause(); rain.pause() }
  else { on = true; rain ??= Object.assign(new Audio('play/sound/rain.mp3'), { loop: true, volume: .28 }); rain.play().catch(() => {}); play(sets[turn++ % sets.length]) }
  radio.setAttribute('aria-pressed', on); radio.querySelector('span').textContent = on ? 'Radio on' : 'Radio off'
})

// ---- the wall
let wall = null, walked = 0, opened = 0
function told(what, d) {
  if (what === 'bending') { street.dataset.state = 'bending'; $('.draw').textContent = 'Bending'; caption.textContent = '' }
  if (what === 'short') { street.dataset.state = 'dark'; $('.draw').textContent = 'Draw one for me'; say('Too short to hold gas. Keep going round.') }
  if (what === 'sealed') { street.dataset.state = 'sealed'; mine = path(d.stroke); gas = d.gas }
  if (what === 'lit') {
    street.dataset.state = 'lit'; wear(); body.classList.add('drawn'); root.style.setProperty('--lit', 1)
    $('.draw').textContent = 'Draw me another'; $('.gases').hidden = false
    try { localStorage.setItem('open-late:wall', JSON.stringify({ mine, gas })) } catch { /* It lasts as long as the tab, then. */ }
    if (on) { const hit = new Audio('play/sound/voice/lit.mp3'); if (d.n === 0) { voice?.pause(); voice = hit; hit.play().catch(() => {}) } }
    if (d.shape >= 0) say(seen[d.shape], 'The Night Owl')
    else say(d.n ? 'That one’s all yours. They’re coming over to look.' : lines.lit[1], 'The Night Owl')
  }
  if (what === 'gas') { gas = d.gas; wear(); say(['Neon. They’re hungry.', 'Gold. They’re dancing.', 'Argon. They’re sitting down.'][gas]) }
  if (what === 'visit' && ++walked === 1) say(lines.under[1], 'The Night Owl')
  if (what === 'open' && ++opened === 1) say(lines.open[1], people.abel)
}
const at = e => { const r = street.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
let line = null, flat = []
pad.addEventListener('pointerdown', e => { if (e.button) return; pad.setPointerCapture(e.pointerId); if (wall) wall.begin(...at(e)); else if (street.dataset.state === 'flat') { flat = [at(e)]; line = e.pointerId } })
pad.addEventListener('pointermove', e => { if (wall) { for (const q of e.getCoalescedEvents?.() ?? [e]) wall.move(...at(q)); wall.lean = calm ? 0 : e.clientX / innerWidth - .5 } else if (line === e.pointerId) flat.push(at(e)) })
for (const t of ['pointerup', 'pointercancel']) pad.addEventListener(t, () => { if (wall?.how === 'hand') wall.end(); else if (line !== null) { line = null; sketch() } })
let next = 0
$('.draw').addEventListener('click', () => { const pick = [0, 4, 9, 6, 15, 8, 16, 3][next++ % 8]; if (wall) wall.guide(pick); else if (street.dataset.state === 'flat') { told('lit', { shape: 0, n: 0 }) } })
$('.gases').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; for (const x of $('.gases').children) x.setAttribute('aria-pressed', x === b); if (wall) wall.fill(+b.dataset.gas); else told('gas', { gas: +b.dataset.gas }) })
// Without WebGL2 the wall is a painting, but the line still counts.
function sketch() {
  const xs = flat.map(p => p[0]), ys = flat.map(p => p[1]), size = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys))
  if (flat.length < 6 || size < 40) return told('short')
  const mx = (Math.max(...xs) + Math.min(...xs)) / 2, my = (Math.max(...ys) + Math.min(...ys)) / 2, p = []
  for (let i = 0; i < 64; i++) { const q = flat[Math.round(i / 63 * (flat.length - 1))]; p.push((q[0] - mx) / size, -(q[1] - my) / size) }
  told('sealed', { stroke: p, gas }); told('lit', { shape: -1, n: 0 })
}

let last = 0, seenNow = true
new IntersectionObserver(([e]) => { seenNow = e.isIntersecting }).observe(street)
function frame(t) {
  const dt = Math.min(.05, (t - last) / 1000 || .016); last = t
  if (wall && seenNow && !document.hidden) wall.update(dt)
  if (until && t > until) { until = 0; caption.textContent = '' }
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
const size = () => { const s = street.getBoundingClientRect(), r = pad.getBoundingClientRect(); wall?.resize([r.left - s.left, r.top - s.top, r.width, r.height]) }
addEventListener('resize', size)
const wake = () => Wall.open($('.street canvas'), new URL('play/', document.baseURI).href, told).then(w => {
  wall = w; size(); street.dataset.state = 'dark'; window.openWall = w
  const h = new Date().getHours()
  if (h >= 5 && h < 10) say('It’s light out where you are. This works better at night, but I’m not going anywhere.', 'The Night Owl', 9)
  else if (h >= 1 && h < 5) say('You’re up late. Good. So are we.', 'The Night Owl', 9)
}).catch(() => { street.dataset.state = 'flat' })
'requestIdleCallback' in window ? requestIdleCallback(wake, { timeout: 900 }) : setTimeout(wake, 200)

// ---- the time, which goes by as you read
const clock = $('.clock'), marks = [...document.querySelectorAll('.night li')]
function pass() {
  body.classList.toggle('down', scrollY > innerHeight * .7)
  const line = innerHeight * .6, stops = [[0, 21 * 60 + 20], ...marks.map(e => { const [h, m] = e.dataset.at.split(':').map(Number); return [e.getBoundingClientRect().top + scrollY - line, (h < 12 ? h + 24 : h) * 60 + m] }), [root.scrollHeight - innerHeight, 29 * 60 + 50]]
  let k = 0; while (k < stops.length - 2 && scrollY > stops[k + 1][0]) k++
  const [a, x] = stops[k], [b, y] = stops[k + 1], now = Math.round(x + (y - x) * Math.min(1, Math.max(0, (scrollY - a) / Math.max(1, b - a)))) % 1440
  clock.textContent = `${String(Math.floor(now / 60)).padStart(2, '0')}:${String(now % 60).padStart(2, '0')}`
}
addEventListener('scroll', pass, { passive: true }); addEventListener('resize', pass); pass()

// ---- morning
$('.off').addEventListener('click', () => {
  const d = $('.dawn'), out = d.classList.toggle('out')
  $('.dawn .line').hidden = out; $('.bye').hidden = !out; $('.off').textContent = out ? 'Or leave it on' : 'Switch it off'
  if (on) { voice?.pause(); voice = new Audio(`play/sound/voice/${out ? 'end' : 'lit'}.mp3`); voice.play().catch(() => {}) }
})

// ---- Halcyon would like a word, if you say its name. Any colour at all will see it off.
let typed = ''
addEventListener('keydown', e => {
  const h = $('.halcyon')
  if (!h.hidden) { h.hidden = true; say('We have noticed a decline in dwell time.', 'Halcyon Outdoor'); typed = ''; return }
  if (e.key.length === 1) typed = (typed + e.key.toLowerCase()).slice(-7)
  if (typed === 'halcyon') h.hidden = false
})
$('.halcyon').addEventListener('click', () => { $('.halcyon').hidden = true; say('We have noticed a decline in dwell time.', 'Halcyon Outdoor') })
try { const k = JSON.parse(localStorage.getItem('open-late:wall')); if (/^M[-\d. LM]+$/.test(k?.mine) && colours[k.gas]) { mine = k.mine; gas = k.gas; wear(); body.classList.add('drawn') } } catch { /* A first visit. */ }
console.log('%cHello. If you can read this, you’ve found the fuse board. Type halcyon on the page, if you dare.', 'color:#ffb347;font:16px sans-serif')
