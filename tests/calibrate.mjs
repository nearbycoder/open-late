// Finds prices instead of guessing them. A steady, ordinary player buys tools in a natural
// order at the intervals the game ought to have, paying whatever they hold at the time.
// What they paid, averaged over the three builds, is what each tool should cost.
// usage: calibrate.mjs [minutes per district] [--write] puts the table into sim/src/tools.blood
import { newCity, bend, id, taste } from './player.mjs'
import { K } from '../web/city.js'
import { tools } from '../web/layout.js'
import { readFileSync, writeFileSync } from 'node:fs'
// One name stands for everything on the same peg.
const order = [
  ['STEADY', 'GOLD_GAS', 'WORD', 'ARM', 'OIL', 'TABLES', 'ARGON_GAS', 'FUSES', 'LONG', 'FRIEND', 'SHOES', 'LADDER', 'ELECTRODES', 'DOUBLE'],
  ['UMBRELLAS', 'HOODS', 'PUMP', 'POLISH', 'MANIFOLD', 'HANDBILLS', 'CHART', 'LANTERNS', 'PATTERN', 'CAM', 'HAT'],
  ['RELAY', 'RICH_NEON', 'STOREY', 'VAN', 'TIPS', 'PUDDLES', 'WINDOWS', 'STAGE', 'COPPER', 'FIDDLE', 'HATCH'],
  ['BUS', 'QUICK', 'TRAM_TWO', 'TWIN_TORCH', 'KEEPERS', 'ROSE_MIX', 'DYNAMO', 'DRUM'],
  ['BRIDGEKEEPER', 'FERRY_LAMPS', 'ROOFS', 'LOYALTY', 'DANCERS', 'FOG_LAMPS'],
  ['SHOULDER', 'BOARD_OP', 'SECOND_ARM', 'MARKET', 'PHOSPHOR', 'TENANTS'],
  ['PLATES', 'CAPACITORS', 'TIDE_MIX', 'HANDS', 'SPARE_FUSE'],
  ['FAMILIES', 'FAR_SHORE']
]
const minutes = (process.argv[2]?.match(/^\d/) ? process.argv[2] : '14,14,15,15,15,14,14,14').split(',').map(Number)
const all = []
for (const [build, style] of ['magnet', 'current', 'neighbour'].entries()) all.push(await evening(build + 1, style))
const price = tools.map((t, i) => { const v = all.map(p => p[i]).filter(Boolean), m = Math.exp(v.reduce((a, b) => a + Math.log(b), 0) / v.length), z = 10 ** Math.floor(Math.log10(m) - 1); return Math.round(m / z) * z })
if (process.argv.includes('--write')) {
  const file = new URL('../sim/src/tools.blood', import.meta.url), rows = Array.from({ length: 8 }, (_, r) => '    ' + price.slice(r * 12, r * 12 + 12).map(v => v.toFixed(1) + ',').join(' ')).join('\n')
  writeFileSync(file, readFileSync(file, 'utf8').replace(/(const PRICE: \[f64; 96\] = \[\n)[^\]]*(\n\])/, (_, a, b) => a + rows + b))
} else console.log(tools.map((t, i) => `${t.key} ${price[i].toPrecision(2)}`).join(', '))

async function evening(build, style) {
const paid = {}
const c = await newCity(11)
let t = 0
const run = s => { for (let k = 0; k < s * 30; k++) c.tick(1 / 30); t += s }
const mine = k => { const n = c.pure('tool_peg', id[k]); return n ? tools.findIndex((_, i) => c.pure('tool_peg', i) === n && taste[style].has(i)) : id[k] }
let r = 5
const random = () => (r = r * 48271 % 2147483647) / 2147483647
for (let d = 0; d < 8; d++) {
  const list = order[d], t0 = t, total = minutes[d] * 60
  let bought = 0, next = d ? 25 : 22, rankSpend = 0
  if (d && !c.build) c.call('build', build)
  while (t - t0 < total) {
    if (c.build) for (let n = 0; n < 8; n++) if (c.call('node_state', c.build, n) === 0) c.call('buy_node', n)
    if (bought < list.length && t - t0 >= next) {
      // Leave a third in hand for glass, as a person would.
      const price = c.coins * 0.7, i = mine(list[bought++])
      for (let k = 0; k < 96; k++) if (k === i || (c.pure('tool_peg', i) && c.pure('tool_peg', k) === c.pure('tool_peg', i))) paid[k] = price
      c.coins -= price; c.tools[i] = 1n
      const share = (bought / list.length)
      next = 22 + (total * 0.86 - 22) * Math.pow(share, 1.25)
    }
    // Later districts have fewer new tools, so money also goes into ranks.
    if (d && random() < 0.12) { const i = Math.floor(random() * 5); if (c.coins > c.call('rank_price', i) * 1.4) c.call('buy_rank', i) }
    const cost = c.call('glass_cost'), spare = c.supply - c.demand
    const full = [...Array(c.hook_count).keys()].filter(h => c.signs[h].on && c.hooks[h].kind !== 4).length
    if (c.coins * 0.5 >= cost && spare > 11 && full < c.call('hang_limit')) {
      let best = -1, worth = 0
      for (let h = 0; h < c.hook_count; h++) { const w = c.call('hook_worth', h); if (w > worth) { worth = w; best = h } }
      if (best >= 0) {
        const gas = c.call('missing_gas', best), shapes = [[0, 3, 8], [2, 7, 13], [1, 6, 19]][gas]
        const slot = bend(c, shapes[Math.floor(random() * 3)], gas, 3.2); run(6)
        if (slot === 99) c.call('scrap', 0); else if (slot) { c.call('hang', slot - 1, best); if (c.has(id.RELAY) && random() < .5) { for (let i = 0; i < c.hook_count; i++) if (i !== best && c.signs[i].on && !c.signs[i].link && c.hooks[i].kind !== 4 && c.call('steps', i, c.hooks[best].tile) < 6) { c.call('link', i, best); break } } }
      }
    }
    if (c.rules & K.DRAWBRIDGE && !c.has(id.BRIDGEKEEPER)) c.call('bridge', c.ferry <= 0 ? 1 : 0)
    for (let h = 0; h < c.hook_count; h++) if (c.signs[h].wear > .6) c.call('wipe', h)
    run(4)
    if (process.argv.includes('--log') && Math.floor((t - t0) / 120) !== Math.floor((t - t0 - 4) / 120)) console.log(`   ${((t - t0) / 60).toFixed(0)}m folk ${c.folk_count}/${c.call('figure', 10)} income ${c.income.toFixed(1)} nights ${c.nights} open ${c.opened} signs ${full} W ${c.demand.toFixed(0)}/${c.supply.toFixed(0)}`)
  }
  console.log(`${style} d${d} ${minutes[d]}m nights ${c.nights} open ${c.opened}/${[...Array(c.hook_count).keys()].filter(h => [1, 3].includes(c.hooks[h].kind)).length} walk ${c.best_walk} income ${c.income.toFixed(1)} earned ${c.earned.toExponential(2)} folk ${c.folk_count} ranks ${[...c.ranks].join()} regulars ${c.regulars_ever}`)
  if (d < 7) { c.ready = 1; c.call('move_bench') }
}
return paid
}
