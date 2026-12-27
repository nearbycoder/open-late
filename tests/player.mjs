// A player made of rules. It bends, hangs, buys and moves through the same calls the
// page makes, at a human's pace, and never touches the simulation's memory.
import { readFileSync } from 'node:fs'
import { City } from '../web/city.js'
import { play, styles } from './strategy.mjs'
export { bend, styles, taste, id } from './strategy.mjs'

const wasm = readFileSync(new URL('../docs/play/game.wasm', import.meta.url))
export async function newCity(seed = 1) {
  const c = await City.load(wasm)
  c.call('new', seed)
  return c
}
export const campaign = async (name, opts = {}) => play(await newCity(opts.seed ?? 5), name, opts)
if (process.argv[1]?.endsWith('player.mjs')) {
  const names = process.argv[2] ? process.argv[2].split(',') : Object.keys(styles)
  for (const n of names) {
    const wall = Date.now(), r = await campaign(n, { log: true, until: Number(process.argv[3] || 99), limit: Number(process.argv[4] || 5) * 3600 })
    console.log(`${n}: ${(r.t / 60).toFixed(1)} min, won ${r.c.won}, stuck at d${r.c.district} step ${r.c.step} (${r.c.call('progress', r.c.step)}/${r.c.call('ask_count', r.c.step)}), first buy ${r.firstBuy.toFixed(0)}s, arm ${(r.firstArm / 60).toFixed(1)}m, ${((Date.now() - wall) / 1000).toFixed(1)}s wall`)
  }
}
