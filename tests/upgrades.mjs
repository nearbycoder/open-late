// Every upgrade does what its label says. Each claim takes one street, copies it, gives one
// of the copies the upgrade, plays both for the same time and compares a number that a
// player would notice.
import assert from 'node:assert/strict'
import { newCity, bend, id } from './player.mjs'
import { tools, charter, ranks, sizes } from '../web/layout.js'
import { K } from '../web/city.js'

const all = c => [...Array(c.hook_count).keys()], up = c => all(c).filter(h => c.signs[h].on && c.hooks[h].kind !== K.BOARD), venues = c => all(c).filter(h => c.hooks[h].kind === K.VENUE)
const sum = l => l.reduce((a, b) => a + b, 0), mean = l => sum(l) / Math.max(1, l.length)
// A street with `signs` lit shops in red, gold and blue, run until it is busy.
async function street({ d = 2, own = [], signs = 12, warm = 60, gas = i => i % 3, seed = 3, shape = i => [0, 2, 1][i % 3], hooks = venues, edit } = {}) {
  const c = await newCity(seed); c.won = 1; c.furthest = 7; c.call('revisit', d); c.furthest = 7
  for (const t of ['GOLD_GAS', 'ARGON_GAS', ...own]) c.tools[id[t]] = 1n
  c.coins = 1e17; let n = 0
  for (const h of hooks(c).slice(0, signs)) { const s = bend(c, shape(n), gas(n), 1.5); assert.equal(c.call('hang', s - 1, h), 1); n++ }
  c.made = 0; for (let i = 0; i < warm * 30; i++) c.tick(1 / 30)
  edit?.(c); c.call('hold', K.RACK)
  return c
}
async function copy(c) { const f = await newCity(1); new Uint8Array(f.wasm.memory.buffer, f.at, sizes.City).set(new Uint8Array(c.wasm.memory.buffer, c.at, sizes.City)); return f }
// Runs a street and listens to what it says.
function live(c, seconds, each) {
  const heard = {}; let at = c.serial
  for (let i = 0; i < seconds * 30; i++) { each?.(c); c.tick(1 / 30); for (; at < c.serial; at++) { const s = c.signals[at % 64]; (heard[s.kind] ??= []).push({ v: s.value, h: s.which }) } }
  const at_ = k => heard[k] ?? []
  // Payments over a counter say which hook they came from; the rest are from the street.
  return { c, n: k => at_(k).length, v: k => at_(k).map(s => s.v), paid: f => at_(K.EV_VISIT).filter(s => s.h < 200 && (!f || f(s.h % 100, s.h >= 100))).map(s => s.v), tag: t => at_(K.EV_VISIT).filter(s => s.h === t).map(s => s.v), all: at_ }
}
const fast = (c, s = 2) => bend(c, s, 0, .8), slot = r => r - 1
const lure = (f = () => true) => ({ c }) => sum(up(c).filter(h => f(c.signs[h], c.hooks[h])).map(h => c.signs[h].lure)), reach = ({ c }) => mean(up(c).map(h => c.signs[h].reach)), watts = ({ c }) => c.demand
const paid = f => r => mean(r.paid(f && (h => f(r.c.signs[h], r.c.hooks[h])))), folk = ({ c }) => c.folk_count, arrivals = r => sum(r.v(K.EV_ARRIVE)), visits = r => r.n(K.EV_VISIT)
const levels = ({ c }) => Math.max(...all(c).map(h => c.hooks[h].level)), chained = c => { const l = up(c); for (let i = 0; i + 1 < l.length; i++) c.call('link', l[i], l[i + 1]) }
const chase = { d: 3, own: ['RELAY'], edit: chained, warm: 60 }, wet = { each: c => { c.rain = 1; c.storm = 30 } }, sag = c => { c.sag = 1; c.sag_clock = 30 }
const parade = c => { if (c.parade_rest <= 0) for (const h of up(c)) if (c.call('parade', h) === 1) break }
const fold = { d: 3, own: ['RELAY'], warm: 80, edit: c => { const l = up(c); let last = l[0], n = 1; for (const h of l.slice(1)) if (n < 5 && c.call('link', last, h) === 1) { last = h; n++ } } }
const wide = { d: 3, signs: 15, warm: 60 }, open = c => all(c).filter(h => c.hooks[h].kind !== K.BOARD)
const ring = { d: 3, own: ['RELAY', 'WORD'], warm: 60, signs: 16, edit: c => { let at = up(c)[0]; const left = new Set(up(c)); left.delete(at); for (;;) { const to = [...left].sort((a, b) => c.call('steps', a, c.hooks[at].tile) - c.call('steps', b, c.hooks[at].tile)).find(h => c.call('link', at, h) === 1); if (to === undefined) break; left.delete(to); at = to } } }
const theatres = c => [...all(c).filter(h => c.hooks[h].kind === K.THEATRE), ...venues(c)], posts = c => [...all(c).filter(h => c.hooks[h].kind === K.POST).slice(0, 6), ...venues(c)]
const x = v => [v * .985, v * 1.015], more = v => [v, 1e9], less = v => [0, v]
// name: [what to measure, how the upgraded street should compare, the street, seconds]
const claims = {
  RIBBON: [({ c }) => { const s = slot(fast(c)); return c.rack[s].clean }, more(1.05)],
  STEADY: [({ c }) => c.rack[slot(bend(c, 0, 0, 4, .25))].clean, more(1.05)],
  LONG: [({ c }) => reach({ c }), ({ a, b }) => Math.abs(b - a - 2) < .05],
  DOUBLE: [lure(), x(1.6)], TRIPLE: [lure(), x(1.6)],
  PUMP: [lure(), x(2), { edit: c => up(c).forEach(h => { c.signs[h].age = 5 }) }],
  PATTERN: [lure(), x(2 / 1.4)],
  ANNEAL: [lure(), x(1.6), { edit: c => up(c).forEach(h => { c.signs[h].age = 500 }) }],
  COBALT: [paid(), x(2), { edit: c => up(c).forEach(h => { c.signs[h].clean = .95 }) }, 60],
  TWIN_TORCH: [({ c }) => { bend(c, 0, 0, 2); return [...Array(8)].filter((_, i) => c.rack[i].on).length }, x(2)],
  STAMP: [lure(), more(1.4), { edit: c => up(c).forEach(h => { c.signs[h].stamp = 1 }) }],
  HANDS: [lure(), more(1.2), { edit: c => up(c).forEach(h => { c.signs[h].clean = .4 }) }],
  ...Object.fromEntries(['GOLD_GAS', 'ARGON_GAS', 'ROSE_MIX', 'EMBER_MIX', 'TIDE_MIX', 'VIOLET_MIX'].map((k, i) => [k, [({ c }) => 1 + c.call('can_fill', i + 1), x(2)]])),
  MANIFOLD: [({ c }) => 1 + c.call('refill_cost'), less(.1)],
  RICH_NEON: [paid(s => s.gas === 0), x(2), { gas: () => 0, shape: () => 0 }, 40], RICH_GOLD: [lure(s => s.gas === 1), x(1.5)],
  RICH_ARGON: [visits, more(1.06), {}, 200],
  PHOSPHOR: [({ c }) => c.share, more(1.4), { edit: c => up(c).forEach(h => { c.signs[h].length = 80 }) }, 6],
  AFTERGLOW: [paid(), more(1.05), {}, 90],
  WORD: [arrivals, more(1.25), { signs: 4, warm: 10 }, 60], FRIEND: [arrivals, more(1.15), { signs: 4, warm: 10 }, 60], FAMILIES: [arrivals, more(1.4), { signs: 4, warm: 10 }, 60],
  SHOES: [visits, more(1.05), {}, 200],
  HANDBILLS: [({ c }) => sum([...c.gate_pull]), more(1.02), { signs: 6 }, 1],
  UMBRELLAS: [visits, more(1.02), { d: 1 }, 120, wet.each],
  BUS: [visits, more(1.05), {}, 200], SONG: [r => r.way, [1.25, 1.36], {}, 10],
  COUPLES: [paid(), more(1.05), { own: ['FRIEND', 'FAMILIES'] }, 90],
  DOGS: [visits, more(1.05), {}, 200], DANCERS: [r => 1 + r.tag(253).length, more(5), {}, 60],
  LETTERS: [({ c }) => c.call('regulars_due'), [1.35, 1.6], { edit: c => { c.nights = 900 } }],
  OIL: [({ c }) => c.opened, more(1.2), { warm: 0 }, 14], TABLES: [({ c }) => mean(venues(c).map(h => c.call('seats', h))), ({ a, b }) => b - a === 6],
  TIPS: [r => mean(r.paid((h, tuned) => tuned)), x(1.5), {}, 60],
  STOREY: [levels, x(1.5), { edit: c => up(c).forEach(h => { c.hooks[h].patrons = 90 }) }, 60], ROOFS: [levels, x(4 / 3), { own: ['STOREY'], edit: c => up(c).forEach(h => { c.hooks[h].patrons = 200 }) }, 90],
  WINDOWS: [reach, ({ a, b }) => b - a > 1.2 && b - a <= 2.01], KITCHENS: [paid(), more(1.1), {}, 60],
  BANDS: [lure((s, h) => s.gas === 1 && h.level >= 2), x(1.6), { warm: 200 }], LOYALTY: [visits, more(1.05), {}, 200],
  MARKET: [paid((_, h) => h.kind === K.POST), x(4), { hooks: posts }, 60], SPECIAL: [paid(), more(1.4), {}, 60], ROAD: [r => 1 + r.tag(254).length, more(10), {}, 60],
  ARM: [r => 1 + r.n(K.EV_ARM), more(2), { edit: c => c.call('keep', 0, slot(bend(c, 0, 0, 2))) }, 30],
  LADDER: [({ c }) => up(c).length, more(1.05), { signs: 5, own: ['FUSES'], edit: c => bend(c, 0, 0, 2) }, 20],
  CAM: [r => r.n(K.EV_ARM), more(1.9), { own: ['ARM'], signs: 4, edit: c => c.call('keep', 0, slot(bend(c, 0, 0, 2))) }, 46, c => { for (let i = 0; i < 4; i++) c.call('scrap', i) }],
  CHART: [({ c }) => 1 + c.signs[c.crew_hook].gas, more(2), { own: ['LADDER'], signs: 4, gas: () => 0, edit: c => { c.crew = 0; bend(c, 0, 0, 2) } }, 8],
  POLISH: [({ c }) => .01 + mean(up(c).map(h => c.signs[h].wear)), less(.5), {}, 60, wet.each],
  TRACING: [({ c }) => Math.max(...[...Array(4)].map((_, i) => c.rack[i].clean)), more(1.25), { own: ['ARM'], edit: c => { c.call('keep', 0, slot(bend(c, 0, 0, 3))); for (let i = 0; i < 4; i++) c.call('scrap', i); c.arm = 0 } }, 24],
  KEEPERS: [r => 1 + r.n(K.EV_KEEPER), more(2), { signs: 6, warm: 200, edit: c => { c.stamps[0].on || c.call('keep', 0, slot(bend(c, 0, 0, 2))) } }, 60],
  FOREMAN: [r => 1 + r.n(K.EV_CREW), more(2), { own: ['LADDER'], signs: 48, hooks: all, edit: c => { up(c).forEach(h => { c.signs[h].clean = .4 }); bend(c, 0, 0, 3) } }, 20],
  VAN: [({ c }) => c.call('rack_room'), x(2)],
  GANG: [({ c }) => 1 + up(c).filter(h => c.signs[h].link).length, more(2), { own: ['LADDER', 'RELAY', 'FUSES'], signs: 5, edit: c => bend(c, 0, 0, 2) }, 12],
  SECOND_ARM: [r => r.n(K.EV_ARM), x(2), { own: ['ARM', 'VAN'], edit: c => { for (const k of [0, 1]) c.call('keep', k, slot(bend(c, k, 0, 2))); for (let i = 0; i < 8; i++) c.call('scrap', i); c.arm = 0 } }, 30],
  BOARD_OP: [({ c }) => 1 + up(c).filter(h => c.signs[h].bright !== 1).length, more(2), { warm: 5, edit: c => up(c).forEach(h => { c.signs[h].length = 60 }) }, 20],
  FUSES: [({ c }) => c.supply, ({ a, b }) => Math.abs(b - a - 40) < .1], ELECTRODES: [watts, x(.75)],
  TAP: [({ c }) => { const h = up(c)[0]; c.call('bright', h, 2); return c.signs[h].lure }, x(1.6)],
  COPPER: [({ c }) => c.supply - c.footfall, x(1.6)], RELAY: [({ c }) => 1 + c.call('link', up(c)[0], up(c)[1]), x(2)],
  QUICK: [r => r.fast, [1.2, 1.5], chase, 20], LONG_RELAY: [paid(), more(1.05), chase, 60],
  CAPACITORS: [({ c }) => c.supply, more(1.15), { edit: c => { sag(c); c.footfall = 0 } }], PLATES: [({ c }) => c.footfall, [1.6, 2.4], {}, 20], DYNAMO: [({ c }) => c.footfall, more(1.2), {}, 20],
  BRAKES: [({ c }) => 1 + c.made, more(10), { d: 3 }, 60], CIRCUIT: [lure(), more(1.3), { signs: 4 }, .5],
  HOODS: [reach, ({ a, b }) => b - a > 1.5, { edit: c => { c.rain = 1 } }], PUDDLES: [reach, ({ a, b }) => b - a > 4, { edit: c => { c.rain = 1 } }],
  LANTERNS: [arrivals, more(1.2), { signs: 4, warm: 10 }, 60, wet.each],
  STAGE: [r => sum(r.v(K.EV_SHOW)), x(2), { hooks: theatres, warm: 90 }, 90], BILL: [r => r.n(K.EV_SHOW), more(1.7), { hooks: theatres, warm: 90 }, 170],
  TRAM_TWO: [r => r.n(K.EV_TRAM), more(1.4), wide, 200], CONDUCTOR: [r => r.paid((h, t) => t).length / r.paid().length, more(1.003), wide, 300],
  BRIDGEKEEPER: [({ c }) => 1 + c.ferry_load, more(2), { d: 4, warm: 5 }, 90],
  FERRY_LAMPS: [r => Math.max(...r.all(K.EV_ARRIVE).filter(s => s.h === 1).map(s => s.v)), x(2), { d: 4, own: ['BRIDGEKEEPER'], warm: 5 }, 90],
  FAR_SHORE: [({ c }) => c.ferry_load, more(1.6), { d: 4, own: ['BRIDGEKEEPER'], warm: 5 }, 170],
  SHOULDER: [visits, more(1.005), { d: 5, signs: 6 }, 200], HECKLER: [({ c }) => sum(all(c).map(h => c.hooks[h].grip)), less(.9), { d: 5, signs: 16, warm: 5, hooks: open }, 10],
  HAT: [r => mean(r.tag(252)), x(3), { d: 1, edit: c => c.call('busker', up(c)[0]) }, 60], FIDDLE: [({ c }) => c.listened, more(1.2), { d: 1, signs: 8, edit: c => c.call('busker', up(c)[1]) }, 60],
  HATCH: [visits, more(1.02), { edit: c => up(c).forEach(h => { c.hooks[h].level = 2; c.call('fit', h, 1) }), own: ['TABLES'], warm: 100 }, 120],
  CHAIRS: [({ c }) => mean([...c.extra].filter((_, i) => c.state[i])), more(1.5), { edit: c => up(c).forEach(h => { c.hooks[h].level = 2; c.call('fit', h, 2) }) }, 60],
  DRUM: [({ c }) => c.call('parade_crowd', up(c)[0]), more(1.2), fold], STREAMERS: [r => mean(r.tag(251)), [1.7, 2.3], fold, 60, parade],
  FOG_LAMPS: [reach, more(1.25), { d: 4, gas: () => 2, edit: c => { c.fog = 1; c.rain = 0; c.call('rewire') } }],
  FOGHORN: [({ c }) => c.ferry, less(.6), { d: 4, warm: 5, edit: c => { c.ferry = 30 } }, 12, c => { c.fog = 1; c.fog_clock = 20 }],
  TENANTS: [({ c }) => c.call('lease_wait'), x(2)],
  SIT_IN: [({ c }) => 1 + c.hooks[c.test].level, more(2.9), { d: 5, signs: 16, hooks: open, warm: 5 }, 40, c => { c.test ??= all(c).find(h => c.hooks[h].kind === K.BOARD); if (!c.cut) { c.hooks[c.test].grip = .004; c.cut = 1 } }],
  SPARE_FUSE: [({ c }) => mean(up(c).map(h => c.signs[h].lit)), more(1.2), { d: 6, signs: 15, edit: c => { up(c).forEach(h => { c.signs[h].length = 40 }) } }, 5, sag],
  CANDLES: [paid(), x(2), { d: 6 }, 30, sag]
}
const at = b => ({ own: ['RELAY'], ...b })
const nodes = {
  M_BIG: [lure(), x(3)], M_GRAVITY: [lure(), more(1.05)], M_ROOM: [({ c }) => c.call('seats', up(c)[0]), [2.3, 2.6]], M_BEACON: [reach, ({ a, b }) => Math.abs(b - a - 5) < .05], M_ENCORE: [paid(), more(1.02), {}, 60],
  M_LANDMARK: [visits, more(1.02), { signs: 5, edit: c => up(c).forEach(h => { c.signs[h].visits = 60 }) }, 120], M_SPECTACLE: [({ c }) => Math.max(...up(c).map(h => c.signs[h].reach)), more(4)], M_MONUMENT: [paid(), more(1.05), {}, 60],
  C_RUNNING: [r => r.paid((h, t) => t).length / r.paid().length, more(1.05), chase, 90], C_MOMENTUM: [paid(), more(1.08), chase, 60], C_SLIPSTREAM: [r => sum([...r.c.chased].map(v => v ? 1 : 0)), more(1.1), chase, 40],
  C_FUSE: [({ c }) => c.call('link_range'), more(6)], C_ROUND: [({ c }) => 1 + (c.call('link', up(c)[1], up(c)[0]) === 1), x(2), { own: ['RELAY'], edit: c => c.call('link', up(c)[0], up(c)[1]) }],
  C_DYNAMO: [({ c }) => c.footfall, more(1.15), chase, 20], C_AFTERIMAGE: [lure(s => s.link), x(1.8), chase], C_LAST: [r => 1 + r.n(K.EV_JACKPOT), more(5), ring, 120],
  N_COMPANY: [lure(), more(1.1)], N_SMALL: [({ c }) => c.call('glass_cost'), x(.5)], N_FENCE: [r => 1 + r.n(K.EV_KEEPER), more(2), { signs: 5, warm: 20, edit: c => c.call('keep', 0, slot(bend(c, 0, 0, 2))) }, 40],
  N_POTLUCK: [({ c }) => c.opened, more(1.05), { warm: 0 }, 25], N_PARTY: [r => mean(r.v(K.EV_NIGHT)), more(2), {}, 90], N_USUAL: [visits, more(1.01), { signs: 5 }, 200], N_STRING: [watts, less(.97)], N_KNOWS: [paid(), more(1.2), {}, 60]
}
const rank = {
  R_PULL: [lure(), x(1.2)], R_PAY: [paid(), x(1.25), {}, 30], R_POWER: [({ c }) => c.supply, x(1.15)], R_CROWD: [arrivals, more(1.05), { signs: 4, warm: 10 }, 90], R_REACH: [reach, ({ a, b }) => Math.abs(b - a - .5) < .05]
}
// How far people really walk: a stand-in for watching them.
function steps(c, seconds, each) { let way = 0; const r = { c, quick: 0, quicks: 0 }; const px = [...c.px], pz = [...c.pz]; for (let i = 0; i < seconds * 30; i++) { each?.(c); c.tick(1 / 30); for (let k = 0; k < K.FOLK; k++) { if (c.state[k] === K.WALKING) { const d = Math.hypot(c.px[k] - px[k], c.pz[k] - pz[k]); if (d < 1) { if (c.chased[k]) { r.quick += d; r.quicks++ } way += d; r.n_ = (r.n_ ?? 0) + (d > 0 ? 1 : 0) } } px[k] = c.px[k]; pz[k] = c.pz[k] } } r.way = way / r.n_; r.fast = r.quick / Math.max(1, r.quicks); return r }
async function prove(key, give, [metric, want, where = {}, seconds = 0, each]) {
  const base = await street(where), seen = []
  for (const on of [false, true]) {
    const c = await copy(base); if (on) give(c)
    c.call('rewire')
    const r = ['SONG', 'QUICK'].includes(key) ? steps(c, seconds, each) : live(c, seconds, each)
    seen.push(metric(r))
  }
  const [a, b] = seen
  assert(Number.isFinite(a) && Number.isFinite(b), `measured ${a} and ${b}`)
  if (typeof want === 'function') assert(want({ a, b }), `went from ${a.toFixed(3)} to ${b.toFixed(3)}`)
  else assert(b / a >= want[0] && b / a <= want[1], `went from ${a.toFixed(3)} to ${b.toFixed(3)}, times ${(b / a).toFixed(2)}; it should be ${want[1] > 1e8 ? `at least ${want[0]}` : want.map(v => v.toFixed(2)).join(' to ')}`)
}
const list = [
  ...tools.map((t, i) => [t, claims[t.key], c => { c.tools[i] = 1n }, t.key]),
  ...charter.map((t, i) => [t, nodes[t.key], c => { c.build = Math.floor(i / 8) + 1; c.charter[i] = 1n }, t.key]),
  ...ranks.map((t, i) => [t, rank[t.key], c => { c.ranks[i] = 1n }, t.key])
]
let broken = 0
for (const [t, claim, give, key] of list) {
  if (process.argv[2] && !process.argv[2].split(',').includes(key)) continue
  // New gas is only new to a street that hasn't got it.
  const fresh = key === 'GOLD_GAS' || key === 'ARGON_GAS'
  try { assert(claim, 'no claim'); await prove(key, give, fresh ? [claim[0], claim[1], { edit: c => { c.tools[id[key]] = 0n } }] : claim) }
  catch (e) { broken++; console.log(`FAIL  ${key.padEnd(12)} ${t.name}: ${t.note}\n      ${e.message.split('\n')[0]}`) }
}
console.log(broken ? `${broken} of ${list.length} broken` : `ok: all ${list.length} upgrades do what they say`)
process.exit(broken ? 1 : 0)
