// How five kinds of people would play, written as rules. No clocks and no files in here, so it
// runs in Node against the simulation and in a browser against the finished page.
import { K } from '../web/city.js'
export const BENDS = K.BENDS
import { tools } from '../web/layout.js'
export const id = Object.fromEntries(tools.map((t, i) => [t.key, i]))
const kindOf = (c, s) => c.pure('shape_kind', s)

// Bends a pattern by following it for `seconds`. Shaky hands add wobble.
export function bend(c, shape, gas, seconds, shake = 0) {
  const n = Math.round(seconds * 30)
  for (let i = 0; i <= n; i++) {
    c.call('guide_aim', shape, i / n, shake)
    for (let k = 0; k < 2; k++) { if (!c.call('bend_step', 1 / 60)) break }
  }
  for (let k = 0; k < 15; k++) c.call('bend_step', 1 / 60)
  return c.call('seal', gas, shape + 1)
}

// What each kind of player hangs on a shared peg, and would swap to.
export const taste = {
  magnet: 'STEADY ANNEAL COBALT TRIPLE RICH_NEON ROSE_MIX TIDE_MIX AFTERGLOW SONG COUPLES LETTERS LOYALTY SPECIAL WINDOWS TRACING FOREMAN TAP QUICK CIRCUIT STAGE TRAM_TWO HECKLER CHAIRS STREAMERS FOG_LAMPS TENANTS CANDLES LANTERNS SECOND_ARM',
  current: 'RIBBON PUMP PATTERN TWIN_TORCH RICH_GOLD EMBER_MIX VIOLET_MIX AFTERGLOW SONG BUS DANCERS ROAD SPECIAL BANDS CAM GANG ELECTRODES QUICK DYNAMO BILL TRAM_TWO HECKLER HATCH DRUM FOGHORN SIT_IN SPARE_FUSE UMBRELLAS SECOND_ARM',
  neighbour: 'RIBBON ANNEAL STAMP TWIN_TORCH RICH_ARGON ROSE_MIX TIDE_MIX PHOSPHOR SHOES DOGS LETTERS LOYALTY MARKET KITCHENS CAM KEEPERS ELECTRODES LONG_RELAY BRAKES BILL CONDUCTOR SHOULDER CHAIRS DRUM FOGHORN TENANTS SPARE_FUSE UMBRELLAS BOARD_OP',
  hands: 'STEADY PUMP COBALT TRIPLE RICH_NEON EMBER_MIX TIDE_MIX AFTERGLOW SONG COUPLES DANCERS ROAD SPECIAL WINDOWS TRACING FOREMAN TAP QUICK CIRCUIT BILL TRAM_TWO HECKLER HATCH STREAMERS FOGHORN TENANTS CANDLES LANTERNS BOARD_OP'
}
for (const k in taste) taste[k] = new Set(taste[k].split(' ').map(t => { if (id[t] === undefined) throw new Error(t); return id[t] }))

export const styles = {
  magnet: { build: 1, care: 4, think: 5, order: ['Torch', 'People', 'Shops', 'Gas', 'Grid', 'City', 'Crew'], signs: 8 },
  current: { build: 2, care: 3.2, think: 5, order: ['Grid', 'Gas', 'People', 'Torch', 'Crew', 'City', 'Shops'], signs: 40, chase: true },
  neighbour: { build: 3, care: 3, think: 5, order: ['Shops', 'Crew', 'Gas', 'People', 'Grid', 'Torch', 'City'], signs: 40 },
  hands: { build: 1, care: 5, think: 6, order: ['Torch', 'Gas', 'Shops', 'People', 'City', 'Grid'], signs: 40, noCrew: true, magnetLate: true },
  clumsy: { build: 3, care: 1.1, shake: 0.7, think: 14, order: null, signs: 40, random: true }
}

// Plays a whole campaign on city `c`. `hand` does the touching: here it calls the simulation
// directly; tests/browser.mjs swaps in one that clicks, taps and presses the real page.
export async function play(c, name, { seed = 5, limit = 5 * 3600, log = false, until = 99, onReady, spy, hand = {} } = {}) {
  const style = styles[name]
  let t = 0, rnd = seed * 7919 + 1
  const random = () => (rnd = rnd * 48271 % 2147483647) / 2147483647
  const drawerOf = i => ['Torch', 'Gas', 'People', 'Shops', 'Crew', 'Grid', 'City', 'Street'][Math.floor(i / 12)]
  const marks = [], bought = []
  const run = hand.run ? async s => { await hand.run(s); t += s } : s => { for (let k = 0; k < s * 30; k++) c.tick(1 / 30); t += s }
  const act = hand.act ?? ((...a) => c.call(...a))
  // Bends a pattern, or copies a signature, and hangs it. Returns the slot it was made in, from 1.
  const make = hand.make ?? (async (shape, gas, h, copy, keep) => {
    let slot = copy === undefined ? bend(c, shape, gas, style.care, style.shake) : c.call('press', copy, gas)
    if (copy !== undefined && !slot) return 0
    await run(copy === undefined ? style.care + 3 : 3)
    if (slot > 0 && c.call('hang', slot - 1, h) !== 1) { c.call('scrap', slot - 1); return 0 }
    if (slot > 0 && keep && c.rack[slot - 1].on) c.call('keep', c.bends - 1, slot - 1)
    return slot
  })
  const gases = () => [0, 1, 2, 3, 4, 5, 6].filter(g => c.call('can_fill', g))
  const openHook = () => {
    let best = -1, worth = 0
    for (let h = 0; h < c.hook_count; h++) { const w = c.call('hook_worth', h); if (w > worth) { worth = w; best = h } }
    return best
  }
  const shapeFor = gas => {
    const wild = style.random && random() < 0.4
    const list = [...Array(24).keys()].filter(s => (wild || kindOf(c, s) === gas) && c.call('enough_glass', s))
    return list[Math.floor(random() * list.length)] ?? 0
  }
  const ask = () => c.mode === 0 && !c.ready ? c.call('ask_kind', c.step) : 0
  let steps = [0]
  let district = 0, started = 0, firstBuy = 0, firstArm = 0
  while (t < limit) {
    // Buy whatever is wanted most and affordable, keeping enough back for the next sign.
    let list = [...Array(96).keys()].filter(i => c.call('tool_state', i) === 0)
    if (style.noCrew) list = list.filter(i => drawerOf(i) !== 'Crew')
    if (taste[name]) list = list.filter(i => !c.pure('tool_peg', i) || taste[name].has(i))
    const need = c.mode === 0 && c.call('ask_kind', c.step) === 5 ? c.call('ask_count', c.step) : ask() === K.ASK_TALL && !c.has(id.STOREY) ? id.STOREY : -1
    if (need >= 0) list = list.filter(i => i === need || c.coins > c.pure('tool_price', need) + c.pure('tool_price', i))
    if (list.length) {
      list.sort((a, b) => style.order ? (c.pure('tool_price', a) * (1 + style.order.indexOf(drawerOf(a)) * 0.25)) - (c.pure('tool_price', b) * (1 + style.order.indexOf(drawerOf(b)) * 0.25)) : 0)
      const pick = style.random ? list[Math.floor(random() * list.length)] : list[0]
      if (await act('buy', pick)) { bought.push([t, tools[pick].name]); if (!firstBuy) firstBuy = t; if (pick === id.ARM) firstArm = t; await run(2) }
    } else if (c.furthest > 0) for (const r of c.demand > c.supply * .9 ? [2, 1, 3] : [0, 1, 2, 3, 4]) if (c.coins > c.call('rank_price', r) * 1.5) { await act('buy_rank', r); break }
    if (c.furthest > 0 && c.build === 0) await act('build', style.build)
    if (c.build) for (let n = 0; n < 8; n++) if (c.call('node_state', c.build, n) === 0) await act('buy_node', n)
    // Answer a request, or fill the best empty hook.
    const cost = c.call('glass_cost'), full = [...Array(c.hook_count).keys()].filter(h => c.signs[h].on && c.hooks[h].kind !== 4).length
    const limitSigns = Math.min(style.signs, c.call('hang_limit'))
    const spare = c.supply - c.demand
    if (c.want_hook && c.coins >= cost + c.call('refill_cost')) {
      const h = c.want_hook - 1, s = c.signs[h]
      if (!s.on || s.shape !== c.want_shape + 1) {
        // At the limit, the least visited sign makes way.
        if (!s.on && full >= c.call('hang_limit')) { const quiet = [...Array(c.hook_count).keys()].filter(k => c.signs[k].on && c.hooks[k].kind !== 4).sort((a, b) => c.signs[a].visits - c.signs[b].visits)[0]; if (quiet !== undefined) await act('drop', quiet) }
        await make(c.want_shape, c.want_gas, h)
      } else await act('refill', h, c.want_gas)
    } else if (full < limitSigns && c.coins >= cost && (spare > 11 || full < 5)) {
      const h = openHook()
      if (h >= 0) {
        const gas = style.random ? gases()[Math.floor(random() * gases().length)] : c.call('missing_gas', h)
        // A signature can be pressed instead of bent afresh; most people do both.
        const copy = c.stamps[0].on && random() < 0.5 && c.furthest > 0 ? Math.floor(random() * 3) : -1
        if (copy < 0 || !c.stamps[copy].on) await make(shapeFor(gas), gas, h, undefined, c.bends > 1 && c.bends < 9); else await make(0, gas, h, copy)
        if (c.has(id.RELAY) && (style.chase || ask() === K.ASK_CHASE || ask() === K.ASK_WALK)) await chain(c, h, act)
      }
    } else if (c.supply < c.demand * 0.97) {
      const weak = [...Array(c.hook_count).keys()].filter(h => c.signs[h].on && c.signs[h].bright === 1 && c.hooks[h].kind !== 4).sort((a, b) => c.signs[a].visits - c.signs[b].visits)[0]
      if (weak !== undefined) await act('bright', weak, 0)
    } else if (spare > 25) {
      const dim = [...Array(c.hook_count).keys()].find(h => c.signs[h].on && c.signs[h].bright === 0 && c.hooks[h].kind !== 4)
      if (dim !== undefined) await act('bright', dim, 1)
    }
    if (c.has(id.RELAY) && (ask() === K.ASK_CHASE || ask() === K.ASK_WALK)) for (let h = 0; h < c.hook_count; h++) if (c.signs[h].on && !c.signs[h].link) await chain(c, h, act)
    for (let h = 0; h < c.hook_count; h++) if (c.signs[h].on && c.signs[h].wear > 0.6) { await act('wipe', h); await run(1) }
    if (c.rules & K.DRAWBRIDGE && !c.has(id.BRIDGEKEEPER)) await act('bridge', c.ferry <= 0 ? 1 : 0)
    if (style.noCrew === undefined && c.has(id.LADDER) === false) for (let s = 0; s < 8; s++) if (c.rack[s].on && c.coins > cost && spare > 11) { const h = openHook(); if (h >= 0 && full < limitSigns) await act('hang', s, h); break }
    // Signs move for free, so when the block wants more shops and there is no frame left, one
    // that has done its work goes to a dark door.
    const wanted = c.mode === 0 && !c.ready ? { 2: 1, 11: 2, 20: 3 }[c.call('ask_kind', c.step)] : 0
    if (wanted && full >= limitSigns) {
      const dark = [...Array(c.hook_count).keys()].find(h => [1, 3].includes(c.hooks[h].kind) && c.hooks[h].level < wanted && !c.signs[h].on)
      const from = [...Array(c.hook_count).keys()].filter(h => c.signs[h].on && c.hooks[h].kind !== 4 && c.hooks[h].level >= wanted).sort((a, b) => c.signs[a].visits - c.signs[b].visits)[0]
      if (dark !== undefined && from !== undefined) { await act('move', from, dark); await run(4) }
    }
    // Two lit signs near a white board break it. If there are no frames to spare, borrow some.
    if (c.mode === 0 && (ask() === K.ASK_BOARDS || c.district === 7)) {
      const b = [...Array(c.hook_count).keys()].find(h => c.hooks[h].kind === 4)
      if (b !== undefined) {
        const near = [...Array(c.hook_count).keys()].filter(h => c.hooks[h].kind !== 4 && c.call('steps', h, c.hooks[b].tile) <= 5), lit = near.filter(h => c.signs[h].on).length, dark = near.find(h => !c.signs[h].on)
        const from = [...Array(c.hook_count).keys()].filter(h => c.signs[h].on && c.hooks[h].kind !== 4 && !near.includes(h)).sort((a, b) => c.signs[a].visits - c.signs[b].visits)[0]
        if (lit < 3 && dark !== undefined && from !== undefined) { await act('move', from, dark); await run(4) }
      }
    }
    if (c.mode === 0 && c.call('ask_kind', c.step) === 10) {
      const k = [...Array(12).keys()].find(k => c.pylon_charge[k] < 45)
      if (k !== undefined) {
        const near = [...Array(c.hook_count).keys()].filter(h => c.hooks[h].kind !== 4).sort((a, b) => c.call('steps', a, Number(c.pylons[k])) - c.call('steps', b, Number(c.pylons[k])))
        if (!c.signs[near[0]].on) { const from = near.slice(4).filter(h => c.signs[h].on).at(-1); if (from !== undefined) await act('move', from, near[0]) }
      }
    }
    await habits(c, style, name, ask(), random, act)
    await run(style.think); await spy?.(c, t)
    while (steps.length < c.step + 1 && !c.ready) steps.push(t)
    if (c.ready && c.mode === 0) {
      marks.push({ district: c.district, minutes: (t - started) / 60, steps: [...steps.slice(1), t].map((v, i) => ((v - steps[i]) / 60).toFixed(1)).join('/'), at: t / 60, nights: c.nights, coins: c.earned, income: c.income, folk: c.folk_count, signs: full, tools: [...Array(96).keys()].filter(i => c.has(i)).length, supply: c.supply, demand: c.demand, regulars: c.regulars })
      if (log) console.log(name, JSON.stringify(marks.at(-1), (k, v) => typeof v === 'number' ? Math.round(v * 10) / 10 : v))
      await onReady?.(c)
      started = t; steps = [t]
      if (marks.length >= until) break
      if (c.district === 7) { await act('skyline'); await run(76); await act('lights_out'); break }
      await act('move_bench'); district = c.district
    }
  }
  return { c, t, marks, bought, firstBuy, firstArm }
}
// What this player does with a busker, a shop's fittings, a parade, fog, leases and a fuse.
async function habits(c, style, name, ask, random, act) {
  const hooks = [...Array(c.hook_count).keys()], up = hooks.filter(h => c.signs[h].on && c.hooks[h].kind !== 4)
  const can = rule => c.call('habit', rule)
  // By the busiest door, and moved now and then.
  const dull = ask === K.ASK_PYLONS ? [...Array(12).keys()].find(k => c.pylon_charge[k] < K.PYLON_FILL) : undefined
  if (dull !== undefined && can(K.BUSKERS)) await act('busker', hooks.find(h => c.hooks[h].tile === Number(c.pylons[dull])) ?? up[0])
  else if (can(K.BUSKERS) && up.length && (!c.busker || (style.think < 7 && random() < .02))) await act('busker', up.reduce((a, b) => c.signs[a].visits > c.signs[b].visits ? a : b))
  if (can(K.FITTINGS)) for (const h of up) if (c.hooks[h].kind === 1 && c.hooks[h].level >= 2 && !c.hooks[h].fit && c.coins > c.call('fit_cost') * 2) { await act('fit', h, { magnet: 2, current: 1, neighbour: 1 + h % 2, hands: 2 }[name] ?? 1 + Math.floor(random() * 2)); break }
  if (can(K.PARADES) && c.parade_rest <= 0 && c.has(id.RELAY) && (style.chase || ask === K.ASK_PARADED || (!style.noCrew && random() < .3))) {
    if (ask === K.ASK_PARADED) for (const h of up) if (!c.signs[h].link) await chain(c, h, act)
    const long = h => { let n = 1, at = h; while (c.signs[at].link && n < 9) { at = Number(c.signs[at].link) - 1; n++; if (at === h) break } return n }
    const from = up.filter(h => long(h) >= 3).sort((a, b) => c.call('parade_crowd', b) - c.call('parade_crowd', a))[0]
    if (from !== undefined) await act('parade', from)
  }
  // Nobody has a full night on a street that's missing a colour.
  // Even someone paying no attention gets round to the hint in the end.
  if (up.length > 5 && (!style.random || random() < .06)) for (const g of [0, 1, 2]) if (c.call('can_fill', g) && !up.some(h => c.signs[h].gas === g || c.signs[h].gas > 2)) { const n = g => up.filter(h => c.signs[h].gas === g).length, most = [0, 1, 2].sort((a, b) => n(b) - n(a))[0]; await act('refill', up.filter(h => c.signs[h].gas === most).at(-1), g); break }
  if (can(K.FUSEBOARD) && c.sag > .3 && !style.random) await act('fuse', (c.fuse + 1) % 3)
  if (can(K.FUSEBOARD) && style.random && random() < .2) await act('fuse', Math.floor(random() * 3))
  // A sign nobody stops at goes somewhere better before Halcyon has the corner.
  if (can(K.LEASES)) for (const h of up) if (c.signs[h].idle > c.call('lease_wait') * (style.random ? .9 : .6) && up.length > 6) {
    const to = hooks.filter(k => !c.signs[k].on && c.hooks[k].kind === 1).sort((a, b) => c.call('hook_worth', b) - c.call('hook_worth', a))[0]
    if (to !== undefined && random() < .7) await act('move', h, to); else await act('drop', h)
    break
  }
}
async function chain(c, h, act) {
  let best = -1, near = 99
  for (let i = 0; i < c.hook_count; i++) {
    if (i === h || !c.signs[i].on || c.signs[i].link || c.hooks[i].kind === 4) continue
    const d = c.call('steps', i, c.hooks[h].tile) + (c.signs[i].gas === c.signs[h].gas ? 3 : 0)
    if (d < near && d <= c.call('link_range')) { near = d; best = i }
  }
  if (best >= 0) await act('link', best, h)
}
