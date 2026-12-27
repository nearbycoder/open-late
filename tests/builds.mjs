// Are the builds real? Plays the campaign three ways and measures how much of what each
// player ends up with is the same.
import { campaign } from './player.mjs'
import { tools, charter } from '../web/layout.js'
export async function overlap() {
  const ends = {}
  for (const style of ['magnet', 'current', 'neighbour']) {
    const { c } = await campaign(style)
    if (!c.won) throw new Error(`${style} never finished`)
    ends[style] = { tools: new Set(tools.map((_, i) => i).filter(i => c.has(i))), nodes: charter.filter((_, i) => c.charter[i]).length, offered: tools.filter((_, i) => c.pure('tool_peg', i)).length }
  }
  const pairs = [['magnet', 'current'], ['current', 'neighbour'], ['neighbour', 'magnet']].map(([a, b]) => { const A = ends[a].tools, B = ends[b].tools, both = [...A].filter(i => B.has(i)).length; return { pair: `${a}/${b}`, share: both / (A.size + B.size - both) } })
  return { ends, pairs }
}
if (process.argv[1]?.endsWith('builds.mjs')) { const { ends, pairs } = await overlap(); for (const [k, e] of Object.entries(ends)) console.log(k, e.tools.size, 'tools on the wall,', e.nodes, 'charter nodes'); for (const p of pairs) console.log(p.pair, `${(p.share * 100).toFixed(0)}% in common`) }
