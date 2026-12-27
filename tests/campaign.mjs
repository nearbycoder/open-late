// The whole campaign, played by five kinds of person on the real rules. Checks that all of
// them reach the morning, how long it takes, how long anyone waits for a new idea, and
// whether the three builds are really different streets.
// Seeds differ: a slow evening on one is a quick one on the next, so the limits have room.
// usage: campaign.mjs [style,style]   each style runs in a process of its own
import { fork } from 'node:child_process'
import assert from 'node:assert/strict'
import { campaign, styles } from './player.mjs'
import { tools } from '../web/layout.js'
import { K } from '../web/city.js'

if (process.send) {
  const name = process.argv[2], fresh = [0]
  let where = 0, taught = false
  const r = await campaign(name, { seed: Number(process.argv[3]), spy(c, t) {
    if (c.district !== where) { where = c.district; taught = false; fresh.push(t) }
    if (where && !taught && c.step >= K.HABIT_STEP) { taught = true; fresh.push(t) }
  } })
  process.send({ name, minutes: r.t / 60, won: r.c.won, at: `district ${r.c.district} step ${r.c.step}`, first: r.firstBuy, arm: r.firstArm / 60, reset: r.marks[0]?.at, gap: Math.max(...fresh.slice(1).map((v, i) => v - fresh[i]), r.t - fresh.at(-1)) / 60, fresh: fresh.map(t => Math.round(t / 60)), owned: tools.map((_, i) => i).filter(i => r.c.has(i)), nodes: [...r.c.charter].map(Number).flatMap((v, i) => v ? [i] : []) }, () => process.exit(0))
} else {
  const names = process.argv[2]?.split(',') ?? Object.keys(styles), seed = process.argv[3] ?? '5'
  const all = await Promise.all(names.map(n => new Promise((done, fail) => fork(new URL(import.meta.url), [n, seed]).on('message', done).on('error', fail))))
  for (const r of all) console.log(`${r.name.padEnd(10)} ${(r.minutes / 60).toFixed(1)} h   first purchase ${r.first.toFixed(0)} s   first move ${r.reset.toFixed(0)} min   longest wait for a new rule ${r.gap.toFixed(0)} min   ${r.owned.length} tools   new rules at ${r.fresh.join(' ')}`)
  for (const r of all) {
    assert.equal(r.won, 1, `${r.name} never saw the morning: stuck in ${r.at}`)
    assert(r.minutes > 105 && r.minutes < 250, `${r.name} took ${r.minutes.toFixed(0)} minutes`)
    assert(r.first >= 8 && r.first <= 40, `${r.name} bought nothing until ${r.first.toFixed(0)} s`)
    assert(r.reset >= 6 && r.reset <= 20, `${r.name} first moved the bench at ${r.reset.toFixed(0)} min`)
    assert(r.gap <= 30, `${r.name} went ${r.gap.toFixed(0)} minutes without a new rule`)
  }
  const by = Object.fromEntries(all.map(r => [r.name, r]))
  for (const [a, b] of [['magnet', 'current'], ['current', 'neighbour'], ['neighbour', 'magnet']]) {
    if (!by[a] || !by[b]) continue
    const A = new Set(by[a].owned), B = new Set(by[b].owned), both = [...A].filter(i => B.has(i)).length, share = both / (A.size + B.size - both)
    console.log(`${a} and ${b} share ${(share * 100).toFixed(0)}% of their tools and ${by[a].nodes.filter(n => by[b].nodes.includes(n)).length} of their charter`)
    assert(share < .56, `${a} and ${b} end up with the same street`)
    assert(!by[a].nodes.some(n => by[b].nodes.includes(n)))
  }
  console.log('ok: campaign')
}
