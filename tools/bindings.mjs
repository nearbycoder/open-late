// Reads the Blood sources and writes web/layout.js: where every field of the City record
// sits in memory, the shared constants, and the words on each tool. The compiler's own
// idea of the record's size is checked against ours, so a drift fails the build.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'

const src = f => readFileSync('sim/src/' + f, 'utf8')
const width = { f64: 8, u64: 8, f32: 4, u32: 4, u8: 1 }
const records = {}, sizes = {}, aligns = {}
for (const [, name, body] of src('city.blood').matchAll(/@repr\(C\).*?\npub struct (\w+) \{([^]*?)\n\}/g)) {
  let at = 0, most = 1
  const fields = []
  for (const raw of body.split('\n')) {
    const line = raw.split('//')[0].trim()
    if (!line) continue
    const m = line.match(/^(\w+): \[?(\w+)(?:; (\d+)\])? = /)
    assert(m, 'Cannot read field: ' + line)
    const [, field, type, count] = m
    const align = width[type] ?? aligns[type], size = width[type] ?? sizes[type]
    assert(align, 'Unknown type in: ' + line)
    at = Math.ceil(at / align) * align
    fields.push([field, type, count ? Number(count) : 0, at])
    at += size * (count ? Number(count) : 1)
    most = Math.max(most, align)
  }
  records[name] = fields
  aligns[name] = most
  sizes[name] = Math.ceil(at / most) * most
}
const module = await WebAssembly.compile(readFileSync(process.argv[2]))
assert.deepEqual(WebAssembly.Module.imports(module), [], 'The simulation must not import anything')
const { exports } = await WebAssembly.instantiate(module, {})
exports.__wasm_call_ctors?.()
assert.equal(exports.game_size() >>> 0, sizes.City, 'Record layout differs from the compiler')

const all = readdirSync('sim/src').map(src).join('\n')
const constants = Object.fromEntries([...all.matchAll(/^pub const (\w+): (?:u64|u32|f64) = ([\d.]+)$/gm)].map(([, k, v]) => [k, Number(v)]))
const tools = [], charter = [], ranks = [], drawers = [], branches = []
let into = tools
for (const [, head, word, note, key, id] of src('tools.blood').matchAll(/^\/\/ (Drawer .+|Charter .+|Ranks.+)$|^\/\/\/ (.+?) \| (.+)\npub const (\w+): u64 = (\d+)$/gm)) {
  if (head) {
    const [name, line] = head.replace(/^(Drawer|Charter) /, '').split('|')
    if (head.startsWith('Drawer')) drawers.push({ name, line })
    else if (head.startsWith('Charter')) { branches.push({ name, line }); into = charter }
    else into = ranks
    continue
  }
  if (into === tools) assert.equal(Number(id), tools.length)
  into.push({ key, name: word, note })
}
assert.equal(tools.length, 84); assert.equal(charter.length, 24); assert.equal(ranks.length, 5)
assert.equal(new Set([...tools, ...charter, ...ranks].map(t => t.name)).size, 113, 'Two upgrades share a name')
const out = ['// Generated from the Blood sources by tools/bindings.mjs. Do not edit.']
for (const [k, v] of Object.entries({ records, sizes, constants, tools, charter, ranks, drawers, branches })) out.push(`export const ${k} = ${JSON.stringify(v, null, Array.isArray(v) ? 1 : 0)}`)
writeFileSync('web/layout.js', out.join('\n') + '\n')
console.log(`City is ${sizes.City} bytes; ${tools.length} tools, ${charter.length} charter nodes, ${ranks.length} ranks; no imports.`)
