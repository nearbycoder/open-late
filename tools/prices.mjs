// Turns a calibration run into the price table in sim/src/tools.blood. Within a district
// prices only climb, and each lands on a round number. Usage:
//   node tests/calibrate.mjs > run.txt && node tools/prices.mjs run.txt 1,1,1,1,1,1,1,1
import { readFileSync, writeFileSync } from 'node:fs'
import { tools } from '../web/layout.js'
const scale = (process.argv[3] ?? '1,1,1,1,1,1,1,1').split(',').map(Number)
const ids = Object.fromEntries(tools.map((t, i) => [t.key, i])), price = Array(84).fill(0), opens = Array(84).fill(0)
const round = x => { const p = 10 ** Math.max(0, Math.floor(Math.log10(x)) - 1); return Math.max(8, Math.round(x / p) * p) }
let d = -1
for (const line of readFileSync(process.argv[2], 'utf8').split('\n')) {
  if (/^d\d/.test(line)) d = Number(line[1])
  if (!line.startsWith('   ')) continue
  const row = line.trim().split(' ').map(s => s.split(':')).map(([k, v]) => [k, Number(v)])
  // A smooth climb through the middle of what was paid, in the order it was bought.
  const logs = row.map(r => Math.log(r[1])), fit = logs.map((_, i) => { const w = logs.map((v, j) => [v, Math.exp(-((i - j) ** 2) / 3)]); return w.reduce((s, [v, k]) => s + v * k, 0) / w.reduce((s, [, k]) => s + k, 0) })
  let last = 0
  row.forEach(([k], i) => { last = Math.max(last * 1.06, Math.exp(fit[i]) * scale[d]); price[ids[k]] = round(last); opens[ids[k]] = d })
}
for (const [a, b] of [['EMBER_MIX', 'ROSE_MIX'], ['VIOLET_MIX', 'TIDE_MIX']]) { price[ids[a]] = price[ids[b]]; opens[ids[a]] = opens[ids[b]] }
Object.assign(price, { [ids.STEADY]: 25, [ids.GOLD_GAS]: 60, [ids.WORD]: 130 }) // The opening minutes are set by hand.
const table = (list, f) => Array.from({ length: 7 }, (_, r) => '    ' + list.slice(r * 12, r * 12 + 12).map(f).join(', ') + ',').join('\n')
let s = readFileSync('sim/src/tools.blood', 'utf8')
s = s.replace(/const PRICE: \[f64; 84\] = \[[^\]]*\]/, 'const PRICE: [f64; 84] = [\n' + table(price, v => v.toFixed(1)) + '\n]').replace(/const OPENS: \[u64; 84\] = \[[^\]]*\]/, 'const OPENS: [u64; 84] = [\n' + table(opens, String) + '\n]')
s = s.replace('// Price in the money of that district.', '// Prices come from tests/calibrate.mjs: what an ordinary player holds when each is due.')
s = s.replace('(PRICE[tool] * wage(OPENS[tool])).floor()', 'PRICE[tool]')
writeFileSync('sim/src/tools.blood', s)
console.log('prices written', Math.min(...price), Math.max(...price))
