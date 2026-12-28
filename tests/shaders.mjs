// Shader sums that the language leaves undefined, looked for in the text of every shader. A Mac forgives
// them; Vulkan and Direct3D may not, and one bad pixel spreads through the bloom. Everything has to go
// through the chunk called `sure`, so any built-in called outside it is a fault.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'
const files = d => readdirSync(d).flatMap(f => statSync(join(d, f)).isDirectory() ? files(join(d, f)) : f.endsWith('.js') ? [join(d, f)] : [])
const banned = /(?<![.\w])(pow|smoothstep|normalize|sqrt|log2?|acos|asin|atan|inversesqrt)\s*\(/g
export function faults(text, where) {
  const out = [], whole = text
  text = text.replace(/export const sure = [^`]*`[^`]*`/, m => m.replace(/[^\n]/g, ' '))
  text.split('\n').forEach((l, i) => { if (/^\s*(\/\/|\*|import)/.test(l)) return; for (const m of l.matchAll(banned)) if (!(m[1] === 'inversesqrt' && /^inversesqrt\(max\(/.test(l.slice(m.index)))) out.push(`${where}:${i + 1} ${m[1]}( … ${l.slice(m.index, m.index + 50)}`) })
  for (const m of whole.matchAll(/(vertexShader|fragmentShader):\s*(.{0,24})/g)) if (!/^(G\.)?sure \+/.test(m[2])) out.push(`${where} ${m[1]} doesn't start with sure: ${m[2]}`)
  return out
}
// The look-out has to be able to see one.
assert.equal(faults("fragmentShader: G.sure + 'float a = pow(1. - f, 3.);'", 'x').length, 1); assert.equal(faults("vertexShader: 'void main() {}'", 'x').length, 1); assert.equal(faults("const a = Math.pow(2, 3), v = w.normalize()", 'x').length, 0)
const all = files('web').filter(f => !f.endsWith('layout.js')), bad = all.flatMap(f => faults(readFileSync(f, 'utf8'), f)), shaders = all.reduce((n, f) => n + (readFileSync(f, 'utf8').match(/(vertexShader|fragmentShader):/g)?.length ?? 0), 0)
console.log(bad.join('\n') || `ok: ${shaders} shaders, nothing undefined`); assert.equal(bad.length, 0)
