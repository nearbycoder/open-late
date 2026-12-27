// A player made of rules. It bends, hangs, buys and moves through the same calls the
// page makes, at a human's pace, and never touches the simulation's memory.
import { readFileSync } from 'node:fs'
import { City, K } from '../web/city.js'
import { tools } from '../web/layout.js'

const wasm = readFileSync(new URL('../docs/play/game.wasm', import.meta.url))
export const id = Object.fromEntries(tools.map((t, i) => [t.key, i]))
export async function newCity(seed = 1) {
  const c = await City.load(wasm)
  c.call('new', seed)
  return c
}
const kindOf = (c, s) => c.pure('shape_kind', s)

// Bends a pattern by following it for `seconds`. Shaky hands add wobble.
export function bend(c, shape, gas, seconds, shake = 0) {
  const n = Math.round(seconds * 30)
  for (let i = 0; i <= n; i++) {
    c.call('guide_aim', shape, i / n, shake)
    for (let k = 0; k < 2; k++) { if (!c.call('bend_step', 1 / 60)) break }
  }
  for (let k = 0; k < 15; k++) c.call('bend_step', 1 / 60)
  return c.call('seal', gas)
}

// What each kind of player hangs on a shared peg, and would swap to.
export const taste = {
  magnet: 'STEADY ANNEAL COBALT TRIPLE RICH_NEON ROSE_MIX TIDE_MIX AFTERGLOW SHOES COUPLES LETTERS LOYALTY SPECIAL WINDOWS TRACING FOREMAN TAP LONG_RELAY CIRCUIT STAGE CONDUCTOR SHOULDER',
  current: 'RIBBON PUMP PATTERN TWIN_TORCH RICH_GOLD EMBER_MIX VIOLET_MIX AFTERGLOW SONG BUS DANCERS ROAD MARKET BANDS CAM GANG ELECTRODES QUICK DYNAMO BILL TRAM_TWO HECKLER',
  neighbour: 'STEADY ANNEAL STAMP TWIN_TORCH RICH_ARGON ROSE_MIX TIDE_MIX PHOSPHOR SHOES DOGS LETTERS LOYALTY MARKET KITCHENS CAM KEEPERS ELECTRODES LONG_RELAY BRAKES STAGE CONDUCTOR SHOULDER',
  hands: 'STEADY PUMP COBALT TRIPLE RICH_NEON EMBER_MIX TIDE_MIX AFTERGLOW SONG COUPLES DANCERS ROAD SPECIAL WINDOWS TRACING FOREMAN TAP QUICK CIRCUIT BILL TRAM_TWO HECKLER'
}
for (const k in taste) taste[k] = new Set(taste[k].split(' ').map(t => { if (id[t] === undefined) throw new Error(t); return id[t] }))

export const styles = {
  magnet: { build: 1, care: 4, think: 5, order: ['Torch', 'People', 'Shops', 'Gas', 'Grid', 'City', 'Crew'], signs: 8 },
  current: { build: 2, care: 3.2, think: 5, order: ['Grid', 'Gas', 'People', 'Torch', 'Crew', 'City', 'Shops'], signs: 40, chase: true },
  neighbour: { build: 3, care: 3, think: 5, order: ['Shops', 'Crew', 'Gas', 'People', 'Grid', 'Torch', 'City'], signs: 40 },
  hands: { build: 1, care: 5, think: 6, order: ['Torch', 'Gas', 'Shops', 'People', 'City', 'Grid'], signs: 40, noCrew: true, magnetLate: true },
  clumsy: { build: 3, care: 1.1, shake: 0.7, think: 14, order: null, signs: 40, random: true }
}

export async function campaign(name, { seed = 5, limit = 5 * 3600, log = false, until = 99, onReady } = {}) {
  const style = styles[name], c = await newCity(seed)
  let t = 0, rnd = seed * 7919 + 1
  const random = () => (rnd = rnd * 48271 % 2147483647) / 2147483647
  const drawerOf = i => ['Torch', 'Gas', 'People', 'Shops', 'Crew', 'Grid', 'City'][Math.floor(i / 12)]
  const marks = [], bought = []
  const run = s => { for (let k = 0; k < s * 30; k++) c.tick(1 / 30); t += s }
  const gases = () => [0, 1, 2, 3, 4, 5, 6].filter(g => c.call('can_fill', g))
  const openHook = () => {
    let best = -1, worth = 0
    for (let h = 0; h < c.hook_count; h++) { const w = c.call('hook_worth', h); if (w > worth) { worth = w; best = h } }
    return best
  }
  const shapeFor = gas => {
    const wild = style.random && random() < 0.4
    const list = [...Array(24).keys()].filter(s => (wild || kindOf(c, s) === gas) && (c.has(id.LONG) || ![10, 22].includes(s)))
    return list[Math.floor(random() * list.length)] ?? 0
  }
  let steps = [0]
  let district = 0, started = 0, firstBuy = 0, firstArm = 0
  while (t < limit) {
    // Buy whatever is wanted most and affordable, keeping enough back for the next sign.
    let list = [...Array(84).keys()].filter(i => c.call('tool_state', i) === 0)
    if (style.noCrew) list = list.filter(i => drawerOf(i) !== 'Crew')
    if (taste[name]) list = list.filter(i => !c.pure('tool_peg', i) || taste[name].has(i))
    const need = c.mode === 0 && c.call('ask_kind', c.step) === 5 ? c.call('ask_count', c.step) : -1
    if (need >= 0) list = list.filter(i => i === need || c.coins > c.pure('tool_price', need) + c.pure('tool_price', i))
    if (list.length) {
      list.sort((a, b) => style.order ? (c.pure('tool_price', a) * (1 + style.order.indexOf(drawerOf(a)) * 0.25)) - (c.pure('tool_price', b) * (1 + style.order.indexOf(drawerOf(b)) * 0.25)) : 0)
      const pick = style.random ? list[Math.floor(random() * list.length)] : list[0]
      if (c.call('buy', pick)) { bought.push([t, tools[pick].name]); if (!firstBuy) firstBuy = t; if (pick === id.ARM) firstArm = t; run(2) }
    } else if (c.furthest > 0) for (let r = 0; r < 5; r++) if (c.coins > c.call('rank_price', r) * 1.5) { c.call('buy_rank', r); break }
    if (c.furthest > 0 && c.build === 0) c.call('build', style.build)
    if (c.build) for (let n = 0; n < 8; n++) if (c.call('node_state', c.build, n) === 0) c.call('buy_node', n)
    // Answer a request, or fill the best empty hook.
    const cost = c.call('glass_cost'), full = [...Array(c.hook_count).keys()].filter(h => c.signs[h].on && c.hooks[h].kind !== 4).length
    const limitSigns = Math.min(style.signs, c.call('hang_limit'))
    const spare = c.supply - c.demand
    if (c.want_hook && c.coins >= cost + c.call('refill_cost')) {
      const h = c.want_hook - 1, s = c.signs[h]
      if (!s.on || s.shape !== c.want_shape + 1) {
        const slot = bend(c, c.want_shape, c.want_gas, style.care, style.shake); run(style.care + 3)
        // At the limit, the least visited sign makes way.
        if (!s.on && full >= c.call('hang_limit')) { const quiet = [...Array(c.hook_count).keys()].filter(k => c.signs[k].on && c.hooks[k].kind !== 4).sort((a, b) => c.signs[a].visits - c.signs[b].visits)[0]; if (quiet !== undefined) c.call('drop', quiet) }
        if (slot > 0 && slot < 99) { if (c.call('hang', slot - 1, h) !== 1) c.call('scrap', slot - 1) }
        else if (slot === 99) c.call('scrap', 0)
      } else c.call('refill', h, c.want_gas)
    } else if (full < limitSigns && c.coins >= cost && (spare > 11 || full < 5)) {
      const h = openHook()
      if (h >= 0) {
        const gas = style.random ? gases()[Math.floor(random() * gases().length)] : c.call('missing_gas', h)
        // A signature can be pressed instead of bent afresh; most people do both.
        let slot = c.stamps[0].on && random() < 0.5 && c.furthest > 0 ? c.call('press', Math.floor(random() * 3) % 8, gas) : 0
        if (!slot) { slot = bend(c, shapeFor(gas), gas, style.care, style.shake); run(style.care + 3) } else run(3)
        if (slot === 99) c.call('scrap', 0)
        else if (slot > 0) { if (c.call('hang', slot - 1, h) !== 1) c.call('scrap', slot - 1); if (c.bends < 9 && c.bends > 1) c.call('keep', c.bends - 1, slot - 1) }
        if (c.has(id.RELAY) && (style.chase || (c.call('ask_kind', c.step) === 6))) chain(c, h)
      }
    } else if (c.supply < c.demand * 0.97) {
      const weak = [...Array(c.hook_count).keys()].filter(h => c.signs[h].on && c.signs[h].bright === 1 && c.hooks[h].kind !== 4).sort((a, b) => c.signs[a].visits - c.signs[b].visits)[0]
      if (weak !== undefined) c.call('bright', weak, 0)
    } else if (spare > 25) {
      const dim = [...Array(c.hook_count).keys()].find(h => c.signs[h].on && c.signs[h].bright === 0 && c.hooks[h].kind !== 4)
      if (dim !== undefined) c.call('bright', dim, 1)
    }
    if (c.has(id.RELAY) && c.mode === 0 && c.call('ask_kind', c.step) === 6) for (let h = 0; h < c.hook_count; h++) if (c.signs[h].on && !c.signs[h].link) chain(c, h)
    for (let h = 0; h < c.hook_count; h++) if (c.signs[h].on && c.signs[h].wear > 0.6) { c.call('wipe', h); run(1) }
    if (c.rules & K.DRAWBRIDGE && !c.has(id.BRIDGEKEEPER)) c.call('bridge', c.ferry <= 0 ? 1 : 0)
    if (style.noCrew === undefined && c.has(id.LADDER) === false) for (let s = 0; s < 8; s++) if (c.rack[s].on && c.coins > cost && spare > 11) { const h = openHook(); if (h >= 0 && full < limitSigns) c.call('hang', s, h); break }
    // Signs move for free, so when the block wants more shops and there is no frame left, one
    // that has done its work goes to a dark door.
    const wanted = c.mode === 0 && !c.ready ? { 2: 1, 11: 2 }[c.call('ask_kind', c.step)] : 0
    if (wanted && full >= limitSigns) {
      const dark = [...Array(c.hook_count).keys()].find(h => [1, 3].includes(c.hooks[h].kind) && c.hooks[h].level < wanted && !c.signs[h].on)
      const from = [...Array(c.hook_count).keys()].filter(h => c.signs[h].on && c.hooks[h].kind !== 4 && c.hooks[h].level >= wanted).sort((a, b) => c.signs[a].visits - c.signs[b].visits)[0]
      if (dark !== undefined && from !== undefined) { c.call('move', from, dark); run(4) }
    }
    // Two lit signs near a white board break it. If there are no frames to spare, borrow some.
    if (c.mode === 0 && !c.ready && c.call('ask_kind', c.step) === 7) {
      const b = [...Array(c.hook_count).keys()].find(h => c.hooks[h].kind === 4)
      if (b !== undefined) {
        const near = [...Array(c.hook_count).keys()].filter(h => c.hooks[h].kind !== 4 && c.call('steps', h, c.hooks[b].tile) <= 5), lit = near.filter(h => c.signs[h].on).length, dark = near.find(h => !c.signs[h].on)
        const from = [...Array(c.hook_count).keys()].filter(h => c.signs[h].on && c.hooks[h].kind !== 4 && !near.includes(h)).sort((a, b) => c.signs[a].visits - c.signs[b].visits)[0]
        if (lit < 3 && dark !== undefined && from !== undefined) { c.call('move', from, dark); run(4) }
      }
    }
    if (c.mode === 0 && c.call('ask_kind', c.step) === 10) {
      const k = [...Array(12).keys()].find(k => c.pylon_charge[k] < 45)
      if (k !== undefined) {
        const near = [...Array(c.hook_count).keys()].filter(h => c.hooks[h].kind !== 4).sort((a, b) => c.call('steps', a, Number(c.pylons[k])) - c.call('steps', b, Number(c.pylons[k])))
        if (!c.signs[near[0]].on) { const from = near.slice(4).filter(h => c.signs[h].on).at(-1); if (from !== undefined) c.call('move', from, near[0]) }
      }
    }
    run(style.think)
    while (steps.length < c.step + 1 && !c.ready) steps.push(t)
    if (c.ready && c.mode === 0) {
      marks.push({ district: c.district, minutes: (t - started) / 60, steps: [...steps.slice(1), t].map((v, i) => ((v - steps[i]) / 60).toFixed(1)).join('/'), at: t / 60, nights: c.nights, coins: c.earned, income: c.income, folk: c.folk_count, signs: full, tools: [...Array(84).keys()].filter(i => c.has(i)).length, supply: c.supply, demand: c.demand, regulars: c.regulars })
      if (log) console.log(name, JSON.stringify(marks.at(-1), (k, v) => typeof v === 'number' ? Math.round(v * 10) / 10 : v))
      onReady?.(c)
      started = t; steps = [t]
      if (marks.length >= until) break
      if (c.district === 7) { c.call('skyline'); run(76); c.call('lights_out'); break }
      c.call('move_bench'); district = c.district
    }
  }
  return { c, t, marks, bought, firstBuy, firstArm }
}
function chain(c, h) {
  let best = -1, near = 99
  for (let i = 0; i < c.hook_count; i++) {
    if (i === h || !c.signs[i].on || c.signs[i].link || c.hooks[i].kind === 4) continue
    const d = c.call('steps', i, c.hooks[h].tile) + (c.signs[i].gas === c.signs[h].gas ? 3 : 0)
    if (d < near && d <= c.call('link_range')) { near = d; best = i }
  }
  if (best >= 0) c.call('link', best, h)
}
if (process.argv[1]?.endsWith('player.mjs')) {
  const names = process.argv[2] ? process.argv[2].split(',') : Object.keys(styles)
  for (const n of names) {
    const wall = Date.now(), r = await campaign(n, { log: true, until: Number(process.argv[3] || 99), limit: Number(process.argv[4] || 5) * 3600 })
    console.log(`${n}: ${(r.t / 60).toFixed(1)} min, won ${r.c.won}, stuck at d${r.c.district} step ${r.c.step} (${r.c.call('progress', r.c.step)}/${r.c.call('ask_count', r.c.step)}), first buy ${r.firstBuy.toFixed(0)}s, arm ${(r.firstArm / 60).toFixed(1)}m, ${((Date.now() - wall) / 1000).toFixed(1)}s wall`)
  }
}
