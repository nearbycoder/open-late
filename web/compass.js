// Which bracket each arrow leads to, worked out once for a street. The nearest one that way,
// as anybody would expect, and then a few extra paths so that no bracket is ever out of reach.
const WAYS = [[1, 0], [-1, 0], [0, 1], [0, -1]], BACK = [1, 0, 3, 2]
export function compass(points) {
  const all = points.map((_, i) => i), next = all.map(a => WAYS.map(([dx, dy]) => {
    let best = -1, cost = 1e9
    for (const b of all) {
      const x = points[b][0] - points[a][0], y = points[b][1] - points[a][1], along = x * dx + y * dy, off = Math.abs(x * dy - y * dx)
      if (b === a || along < .4) continue
      const k = along + off * 2.2
      if (k < cost) { cost = k; best = b }
    }
    return best
  }))
  const reach = from => { const seen = new Set([from]); for (const a of seen) for (const b of next[a]) if (b >= 0) seen.add(b); return seen }
  for (let tries = 0; tries < 300; tries++) {
    const inside = reach(0), lost = all.find(i => !inside.has(i)) ?? all.find(i => !reach(i).has(0))
    if (lost === undefined) break
    // Tie it to its nearest neighbour on the other side, both ways, if possible where nothing led before.
    const [near, far] = inside.has(lost) ? [reach(lost), i => !near.has(i)] : [inside, i => near.has(i)]
    let pick = null, cost = 1e9
    for (const b of all.filter(far)) {
      const x = points[lost][0] - points[b][0], y = points[lost][1] - points[b][1]
      for (const d of [0, 1, 2, 3]) {
        const along = x * WAYS[d][0] + y * WAYS[d][1]
        if (along <= 0) continue
        const k = Math.hypot(x, y) + (Math.hypot(x, y) - along) * 2 + (next[b][d] >= 0 ? 3 : 0) + (next[lost][BACK[d]] >= 0 ? 2 : 0) + tries * .2 * ((b * 7 + d * 3 + tries) % 5)
        if (k < cost) { cost = k; pick = [b, d] }
      }
    }
    if (!pick) break
    const [b, d] = pick, was = next[b][d]
    next[b][d] = lost; next[lost][BACK[d]] = b
    if (next[lost][d] < 0 && was !== lost) next[lost][d] = was
  }
  return next
}
export const wayOf = (dx, dy) => WAYS.findIndex(([x, y]) => x === dx && y === dy)
