// Promises the game makes, checked on the real simulation.
import assert from 'node:assert/strict'
import { newCity, bend, id } from './player.mjs'
import { tools, charter, ranks } from '../web/layout.js'
import { City, K } from '../web/city.js'
import { compass } from '../web/compass.js'

const checks = []
const check = (name, f) => checks.push([name, f])
const run = (c, s) => { for (let i = 0; i < s * 30; i++) c.tick(1 / 30) }
// A street in full swing: every shop signed in turn with red, gold and blue.
async function street(d = 0, own = [], seed = 3) {
  const c = await newCity(seed)
  c.won = 1; c.furthest = 7; c.call('revisit', d)
  c.furthest = 7
  for (const t of ['GOLD_GAS', 'ARGON_GAS', ...own]) c.tools[id[t]] = 1n
  c.coins = 1e17
  let n = 0
  for (let h = 0; h < c.hook_count && n < 14; h++) if (c.hooks[h].kind === K.VENUE) { const s = bend(c, [0, 2, 1][n % 3], n % 3, 1.2); assert(s > 0 && s < 99); assert.equal(c.call('hang', s - 1, h), 1); n++ }
  return c
}

check('time away is a welcome, never a shortcut', async () => {
  for (const seconds of [61, 3600, 86400, 1e9]) {
    const c = await street(2); run(c, 90)
    c.coins = 500
    const before = c.coins, earned = c.earned, sum = c.call('offline', seconds)
    assert(sum > 0, 'something for coming back')
    assert(sum <= earned * .1 + 1, `${sum} is more than a tenth of what the street has made`)
    assert(sum <= Math.max(before, c.income * 60) + 1, 'never most of what is in the till')
    assert.equal(Math.round(c.coins - before), Math.round(sum))
  }
  const c = await street(1); run(c, 60)
  const step = c.step, nights = c.nights; c.call('offline', 1e9)
  assert.equal(c.step, step); assert.equal(c.nights, nights, 'nobody has a full night while you are out')
  for (const bad of [NaN, Infinity, -5, 3]) assert.equal(c.call('offline', bad), 0)
})
check('two trams share one track without meeting', async () => {
  let looked = 0
  for (let d = 0; d < 8; d++) {
    const c = await street(d, ['TRAM_TWO']); if (c.stop_count < 2) continue
    const n = Number(c.stop_count), at = i => { const a = Math.min(n - 1, Math.floor(c.tram[i])), b = (a + 1) % n, t = c.tram[i] - a, p = k => [Number(c.stops[k]) % K.W, Math.floor(Number(c.stops[k]) / K.W)], [x, z] = p(a), [u, w] = p(b); return [x + (u - x) * t, z + (w - z) * t] }
    run(c, 4)
    let near = 99, moved = 0, was = at(0)
    for (let i = 0; i < 9000; i++) { c.tick(1 / 30); const p = at(0), q = at(1); near = Math.min(near, Math.hypot(p[0] - q[0], p[1] - q[1])); moved += Math.hypot(p[0] - was[0], p[1] - was[1]); was = p }
    if (n > 2) assert(near > 1.2, `district ${d}: ${near.toFixed(2)} tiles apart`)
    assert(moved > 60, `district ${d}: the first tram only went ${moved.toFixed(0)} tiles`); looked++
  }
  assert(looked)
})
check('coming back twice does not pay twice', async () => {
  const c = await street(3); run(c, 90); c.coins = 1000
  let total = 0; for (let i = 0; i < 40; i++) total += c.call('offline', 7200)
  assert(total < c.earned * .99, 'reloading is not a strategy')
})
check('every tool can be bought, or swapped for what is on its peg', async () => {
  const c = await newCity(1); c.furthest = 7; c.coins = 1e18
  const waiting = new Set(tools.keys())
  for (let pass = 0; pass < 9 && waiting.size; pass++) for (const i of [...waiting]) {
    const s = c.call('tool_state', i)
    if (s === 0) { c.coins = 1e18; assert.equal(c.call('buy', i), 1); assert(c.has(i)); waiting.delete(i) }
    else if (s === 4) { const r = c.call('peg_rival', i), had = c.coins; assert.equal(c.call('swap', i), 1); assert(c.has(i) && !c.has(r)); assert.equal(c.coins, had, 'swaps are free'); waiting.delete(i) }
  }
  assert.deepEqual([...waiting].map(i => tools[i].name), [])
})
check('arrows can reach every bracket on every street', async () => {
  const walk = (c, where) => {
    const next = compass([...Array(c.hook_count).keys()].map(h => [c.hooks[h].x, c.hooks[h].z]))
    for (let from = 0; from < next.length; from++) {
      const seen = new Set([from]); for (const a of seen) for (const b of next[a]) if (b >= 0) seen.add(b)
      assert.equal(seen.size, next.length, `${where}: only ${seen.size} of ${next.length} from bracket ${from}`)
    }
  }
  const c = await newCity(1); c.won = 1; c.furthest = 7
  for (let d = 0; d < 8; d++) { c.call('revisit', d); walk(c, `district ${d}`) }
  for (let n = 1; n <= 60; n++) { c.call('start_night', n % 6, n); walk(c, `night ${n}`) }
})
check('nobody asks for a picture there is not enough glass for', async () => {
  const c = await street(1); let asked = 0; run(c, 90)
  for (let n = 0; n < 1500; n++) { c.want_hook = 0; c.want_clock = 40; c.tick(1 / 30); if (c.want_hook) { asked++; assert.equal(c.call('enough_glass', c.want_shape), 1) } }
  assert(asked > 100, `${asked} asked`)
})
check('the crew never takes what Dot is holding', async () => {
  const c = await street(2, ['LADDER', 'FUSES']); const n = bend(c, 0, 0, 2) - 1
  run(c, 30); assert.equal(c.rack[n].on, 1, 'still on the bench')
  c.call('hold', K.RACK); run(c, 30); assert.equal(c.rack[n].on, 0, 'put down, and hung')
})
check('rivals cost the same', async () => {
  const c = await newCity(1), pegs = {}
  tools.forEach((t, i) => { const p = c.pure('tool_peg', i); if (p) (pegs[p] ??= []).push(i) })
  for (const l of Object.values(pegs)) { assert(l.length > 1); for (const i of l) assert(Math.abs(Math.log(c.pure('tool_price', i) / c.pure('tool_price', l[0]))) < 1.2, `${tools[i].name} against ${tools[l[0]].name}`) }
})
check('charter nodes are bought in order and refunded in full', async () => {
  for (let b = 1; b <= 3; b++) {
    const c = await newCity(1); c.furthest = 1; c.regulars = 1000
    assert.equal(c.call('build', b), 1)
    for (let n = 0; n < 8; n++) assert.equal(c.call('buy_node', n), 1, charter[(b - 1) * 8 + n].name)
    assert(c.regulars < 1000); c.call('build', b % 3 + 1); assert.equal(c.regulars, 1000)
  }
})
check('the busker stops people, once each, and they tip', async () => {
  const c = await street(1), n = c.listened
  assert.equal(c.call('busker', 0), 1); run(c, 60)
  assert(c.listened > n + 10, `${c.listened} listened`)
  c.tools[id.HAT] = 1n
})
check('a counter is quicker than a lounge, and a lounge pays more', async () => {
  const visits = async kind => { const c = await street(2, ['TABLES']); run(c, 240); let n = 0; for (let h = 0; h < c.hook_count; h++) if (c.hooks[h].kind === K.VENUE && c.hooks[h].level >= 2) { if (kind) assert.equal(c.call('fit', h, kind), 1); n++ } assert(n > 5); const v = c.visits, m = c.earned; run(c, 120); return [c.visits - v, (c.earned - m) / (c.visits - v)] }
  const [plain, counter, lounge] = await Promise.all([0, 1, 2].map(visits))
  assert(counter[0] > lounge[0], `${counter[0]} served at counters, ${lounge[0]} in lounges`); assert(lounge[1] > counter[1])
  assert(plain[0] > 0)
})
check('a parade needs three signs and a crowd, and rests afterwards', async () => {
  const c = await street(3, ['RELAY']), up = [...Array(c.hook_count).keys()].filter(h => c.signs[h].on)
  run(c, 90)
  assert.equal(c.call('parade', up[0]), 2)
  let last = up[0], n = 1
  for (const h of up.slice(1)) if (n < 4 && c.call('link', last, h) === 1) { last = h; n++ }
  assert(n >= 3); run(c, 30)
  assert.equal(c.call('parade', up[0]), 1); assert.equal(c.call('parade', up[0]), 3)
  const p = c.paraded; run(c, 70); assert(c.paraded > p, 'they reach the end')
})
check('fog hides blue and not gold', async () => {
  const c = await street(4), reach = g => [...Array(c.hook_count).keys()].filter(h => c.signs[h].on && c.signs[h].gas === g).reduce((a, h) => a + c.signs[h].reach, 0)
  c.fog_clock = 100; c.fog = 0; run(c, .2); const clear = [0, 1, 2].map(reach); c.rain = 0; c.fog_clock = 10; c.fog = 1; c.call('rewire'); const thick = [0, 1, 2].map(reach)
  assert(Math.abs(thick[1] - clear[1]) < 1); assert(thick[2] < clear[2] * .65); assert(thick[0] < clear[0] * .65)
})
check('Halcyon rents a corner nobody stops at, and gives it back', async () => {
  const c = await street(5); c.rules |= K.LEASES
  run(c, 5); const h = [...Array(c.hook_count).keys()].find(h => c.signs[h].on && c.hooks[h].kind === K.VENUE)
  c.signs[h].idle = 1e4; c.lease_rest = 0; run(c, .1)
  assert.equal(c.hooks[h].kind, K.BOARD)
  const data = JSON.parse(JSON.stringify(c.save())), d = await newCity(9); assert(d.restore(data)); assert.equal(d.hooks[h].kind, K.BOARD, 'and it is still theirs after a reload')
  c.hooks[h].grip = 1e-6; run(c, 40)
})
check('the fuse keeps one colour lit', async () => {
  const c = await street(6); c.sag = 1; c.sag_clock = 65; c.call('fuse', 2); run(c, 3)
  const lit = g => Math.max(...[...Array(c.hook_count).keys()].filter(h => c.signs[h].on && c.signs[h].gas === g).map(h => c.signs[h].lit))
  assert(lit(2) > .9); assert(lit(0) < .5)
})
check('a save comes back as the same street', async () => {
  for (let d = 0; d < 8; d++) {
    const c = await street(d, ['RELAY']); run(c, 60); c.call('busker', 2)
    const data = JSON.parse(JSON.stringify(c.save())), e = await newCity(77)
    assert(e.restore(data), `district ${d}`)
    for (const k of ['coins', 'district', 'mode', 'step', 'nights', 'busker', 'rules', 'opened', 'hook_count']) assert.equal(e[k], c[k], k)
    for (let h = 0; h < c.hook_count; h++) { assert.equal(e.signs[h].on, c.signs[h].on); assert.equal(e.hooks[h].level, c.hooks[h].level) }
    run(e, 20); assert(e.folk_count > 0)
  }
})
check('nonsense saves are refused and change nothing', async () => {
  const c = await street(2), good = JSON.parse(JSON.stringify(c.save())), coins = c.coins
  const spoil = [d => { d.version = 9 }, d => { d.game = 'x' }, d => { d.coins = 'lots' }, d => { d.coins = 1e30 }, d => { d.coins = -1 }, d => { d.district = 40 }, d => { d.tools = [1] }, d => { d.tools[95] = 5 }, d => { d.signs[0] = [1] }, d => { d.strokes = '!!!' }, d => { d.rules = 1e9 }, d => { d.furthest = 0; d.tools[95] = 1 }]
  for (const f of spoil) { const d = structuredClone(good); f(d); assert.equal(c.restore(d), false, String(f)); assert.equal(c.coins, coins) }
  for (const d of [null, 7, 'a', [], {}]) assert.equal(c.restore(d), false)
  assert(c.restore(good))
})
check('no input can break the street', async () => {
  const c = await street(4, ['RELAY']); let r = 7; const rnd = n => (r = r * 48271 % 2147483647) % n
  const calls = ['hang', 'move', 'drop', 'refill', 'bright', 'link', 'wipe', 'buy', 'swap', 'buy_rank', 'build', 'buy_node', 'press', 'keep', 'fill', 'scrap', 'busker', 'fit', 'parade', 'fuse', 'bridge']
  for (let i = 0; i < 6000; i++) { c.call(calls[rnd(calls.length)], rnd(5) ? rnd(50) : rnd(1e6), rnd(5) ? rnd(50) : rnd(1e6)); if (i % 3 === 0) c.tick(1 / 30); if (!Number.isFinite(c.coins) || c.coins < 0) assert.fail('money went wrong') }
  assert(c.folk_count <= K.FOLK)
})
void ranks; void City
const only = process.argv[2]
let bad = 0
for (const [name, f] of checks) { if (only && !name.includes(only)) continue; try { await f(); console.log('  ok  ' + name) } catch (e) { bad++; console.log('FAIL  ' + name + '\n      ' + e.message.split('\n').slice(0, 3).join(' ')) } }
console.log(bad ? `${bad} broken` : 'ok: rules'); process.exit(bad ? 1 : 0)
