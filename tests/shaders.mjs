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
  // How finely a texture is read is said once, in `sure`, and nobody says less.
  text.split('\n').forEach((l, i) => { if (/\b(lowp|mediump)\b/.test(l)) out.push(`${where}:${i + 1} reads or counts too coarsely: ${l.trim().slice(0, 60)}`) })
  // A smoothed corner is worked out just outside its triangle, so a value handed across the triangle can come
  // back past its end. One minus that is below nothing, and draws black: hold it at nothing.
  for (const m of text.matchAll(/fragmentShader:([\s\S]*?)(?=vertexShader:|fragmentShader:|$)/g)) for (const l of loose(m[1])) out.push(`${where} can fall below nothing: ${l}`)
  return out
}
const held = /(?<!\w)(max|clamp|ramp|raise|root|unit|fract|step|sin|cos|vnoise|freckle|texture|readField|tube|shadeSurface)$/
// The names of the calls each place in a line sits inside.
function calls(s) { const at = [], open = []; for (let i = 0; i < s.length; i++) { if (s[i] === '(') open.push(held.test(s.slice(Math.max(0, i - 14), i))); at.push(open.some(Boolean)); if (s[i] === ')') open.pop() } return at }
function loose(s) {
  const out = [], names = new Set([...s.matchAll(/(flat )?\bin (?:float|vec[234]) ([^;]+);/g)].filter(m => !m[1]).flatMap(m => m[2].split(',').map(n => n.trim())))
  if (!names.size) return out
  const uses = e => { const safe = calls(e); return [...e.matchAll(/(?<![.\w])[a-zA-Z_]\w*/g)].some(m => names.has(m[0]) && !safe[m.index]) }
  for (const line of s.split(';')) {
    const safe = calls(line)
    for (const m of line.matchAll(/(?<![\w.])1\.0? - /g)) { let i = m.index + m[0].length, d = 0; const from = i; for (; i < line.length; i++) { const c = line[i]; if (c === '(') d++; else if (c === ')' && d-- === 0) break; else if (d === 0 && (c === ',' || / [+-] /.test(line.slice(i, i + 3)))) break } if (!safe[m.index] && uses(line.slice(from, i))) out.push(line.slice(m.index, m.index + 50).trim()) }
    // Whatever is made from one is as loose as it is.
    if (/\b(float|vec[234]) /.test(line)) for (const m of line.matchAll(/(?:\b(?:float|vec[234])|,) (\w+) = /g)) { let i = m.index + m[0].length, d = 0; const from = i; for (; i < line.length; i++) { const c = line[i]; if (c === '(') d++; else if (c === ')') d--; else if (c === ',' && d === 0) break } if (uses(line.slice(from, i))) names.add(m[1]) }
  }
  return out
}
// The look-out has to be able to see one.
assert.equal(faults("fragmentShader: G.sure + 'float a = pow(1. - f, 3.);'", 'x').length, 1); assert.equal(faults("vertexShader: 'void main() {}'", 'x').length, 1); assert.equal(faults("const a = Math.pow(2, 3), v = w.normalize()", 'x').length, 0)
assert.equal(faults('uniform mediump sampler2D uDepth;', 'x').length, 1)
for (const [body, n] of [['float d = abs(vU.y); o = vec4(vC.rgb, (1. - d * d) * mix(.45, .95, uShow));', 1], ['o = vec4(vC.rgb * (1. - abs(vU.y)) * (1. - abs(vU.x)), 1.);', 2], ['float d = abs(vU.y); o = vec4(vC.rgb, max(0., 1. - d * d) * mix(.45, .95, uShow));', 0], ['float p = fract(vU.x); o = vec4(1. - p);', 0], ['vec3 n = unit(vN); o = vec4(raise(1. - n.y, 2.));', 0]])
  assert.equal(faults(`fragmentShader: G.sure + 'in vec2 vU; in vec4 vC; in vec3 vN; out vec4 o; void main() { ${body} }'`, 'x').length, n, body)
const chunk = /export const sure = [^`]*`([^`]*)`/.exec(readFileSync('web/render/glsl.js', 'utf8'))[1]
for (const t of ['float', 'sampler2D', 'sampler2DArray', 'sampler2DShadow']) assert(chunk.includes(`precision highp ${t};`), `sure doesn't set ${t}`)
const all = files('web').filter(f => !f.endsWith('layout.js')), bad = all.flatMap(f => faults(readFileSync(f, 'utf8'), f)), shaders = all.reduce((n, f) => n + (readFileSync(f, 'utf8').match(/(vertexShader|fragmentShader):/g)?.length ?? 0), 0)
console.log(bad.join('\n') || `ok: ${shaders} shaders, nothing undefined and nothing below nothing`); assert.equal(bad.length, 0)
