// A window on to the simulation's memory. Nothing in here decides anything: it reads the
// City record through typed arrays and passes the player's actions to the wasm exports.
import { records, sizes, constants as K } from './layout.js'

const kinds = { f64: [Float64Array, 8], u64: [BigUint64Array, 8], f32: [Float32Array, 4], u32: [Uint32Array, 4], u8: [Uint8Array, 1] }

// Gives an object live getters for each field of a record at an address.
function view(city, name, base) {
  const o = {}
  for (const [field, type, count, at] of records[name]) {
    if (count) continue
    const slot = (base + at) / 8
    if (type === 'f64') Object.defineProperty(o, field, { get: () => city.f64[slot], set: v => { city.f64[slot] = v }, enumerable: true })
    else Object.defineProperty(o, field, { get: () => Number(city.u64[slot]), set: v => { city.u64[slot] = BigInt(v) }, enumerable: true })
  }
  return o
}

export class City {
  static async load(source) {
    const { instance } = source instanceof ArrayBuffer || ArrayBuffer.isView(source)
      ? await WebAssembly.instantiate(source, {})
      : await WebAssembly.instantiateStreaming(source, {}).catch(async () => WebAssembly.instantiate(await (await source).clone().arrayBuffer(), {}))
    return new City(instance.exports)
  }
  constructor(wasm) {
    this.wasm = wasm
    wasm.__wasm_call_ctors?.()
    this.at = wasm.blood_alloc(sizes.City, 16) >>> 0
    this.spare = wasm.blood_alloc(sizes.City, 16) >>> 0
    this.scratch = wasm.blood_alloc(1024, 16) >>> 0
    this.views()
    new Uint8Array(wasm.memory.buffer, this.at, sizes.City).fill(0)
    Object.defineProperties(this, Object.getOwnPropertyDescriptors(view(this, 'City', this.at)))
    for (const [field, type, count, at] of records.City) {
      if (!count) continue
      if (sizes[type]) this[field] = Array.from({ length: count }, (_, i) => view(this, type, this.at + at + i * sizes[type]))
    }
    this.outlines = new Map()
  }
  // Typed arrays go stale if wasm memory grows, so they are rebuilt whenever it has.
  views() {
    const buffer = this.wasm.memory.buffer
    if (this.buffer === buffer) return
    this.buffer = buffer
    this.f64 = new Float64Array(buffer)
    this.u64 = new BigUint64Array(buffer)
    for (const [field, type, count, at] of records.City) {
      if (count && kinds[type]) this[field] = new kinds[type][0](buffer, this.at + at, count)
    }
  }
  call(name, ...args) {
    const types = arity[name] ?? ''
    const out = this.wasm['game_' + name](this.at, ...args.map((a, i) => types[i] === 'f' ? a : BigInt(a)))
    this.views()
    return typeof out === 'bigint' ? Number(out) : out
  }
  pure(name, ...args) {
    const out = this.wasm['game_' + name](...args.map(a => BigInt(a)))
    return typeof out === 'number' ? out : Number(out)
  }
  tick(dt) { this.wasm.game_step(this.at, dt); this.views() }
  has(tool) { return this.tools[tool] === 1n }
  outline(shape) {
    if (!this.outlines.has(shape)) {
      this.wasm.game_outline(BigInt(shape), this.scratch, 128)
      this.views()
      this.outlines.set(shape, new Float32Array(this.buffer, this.scratch, 128).slice())
    }
    return this.outlines.get(shape)
  }
  stroke(index) { return this.strokes.subarray(index * 128, index * 128 + 128) }
  // What the headline figures would be if `change` were made, tried on a copy.
  figures(list, change) {
    const bytes = new Uint8Array(this.buffer)
    bytes.copyWithin(this.spare, this.at, this.at + sizes.City)
    const read = at => list.map(i => this.wasm.game_figure(at, BigInt(i)))
    this.wasm.game_rewire(this.spare)
    const before = read(this.spare)
    change(this.spare, new BigUint64Array(this.buffer, this.spare, sizes.City / 8))
    return list.map((id, i) => ({ id, before: before[i], after: read(this.spare)[i] }))
  }
  offset(field) { return records.City.find(r => r[0] === field)[3] }

  // Saves hold the stored fields by name; anything the simulation can work out is left out.
  save() {
    const out = { game: 'open-late', version: 1 }
    for (const [field, type, count] of records.City) {
      if (skipped.has(field)) continue
      if (sizes[type]) out[field] = this[field].map(r => Object.values(r))
      else if (field === 'strokes') out[field] = pack(this.strokes)
      else out[field] = count ? Array.from(this[field], Number) : this[field]
    }
    return out
  }
  // Loads into the spare record first, so a bad save can never damage a good city.
  restore(data) {
    if (!data || data.game !== 'open-late' || data.version !== 1) return false
    const keep = new Uint8Array(this.buffer, this.at, sizes.City).slice()
    const undo = () => { new Uint8Array(this.wasm.memory.buffer, this.at, sizes.City).set(keep); this.views(); return false }
    new Uint8Array(this.buffer, this.at, sizes.City).fill(0)
    try {
      for (const [field, type, count] of records.City) {
        if (skipped.has(field) || !(field in data)) continue
        const value = data[field]
        if (sizes[type]) {
          const keys = records[type].map(r => r[0])
          if (!Array.isArray(value) || value.length !== count) return undo()
          value.forEach((row, i) => { if (row.length !== keys.length) throw Error('row'); keys.forEach((k, j) => { this[field][i][k] = number(row[j], records[type][j][1]) }) })
        } else if (field === 'strokes') unpack(value, this.strokes)
        else if (count) {
          if (!Array.isArray(value) || value.length !== count) return undo()
          const big = type === 'u64'
          value.forEach((v, i) => { this[field][i] = big ? BigInt(number(v, type)) : number(v, type) })
        } else this[field] = number(value, type)
      }
    } catch { return undo() }
    return this.call('restore') === 1 || undo()
  }
}
const number = (v, type) => {
  if (typeof v !== 'number' || !Number.isFinite(v) || (type !== 'f64' && type !== 'f32' && (!Number.isSafeInteger(v) || v < 0))) throw Error('number')
  return v
}
// Outlines are stored as 12-bit pairs in base 64: a tenth of the size and finer than a pixel.
function pack(a) {
  let s = ''
  for (let i = 0; i < a.length; i += 2) {
    const n = (Math.round((a[i] + 1) * 2047) << 12) | Math.round((a[i + 1] + 1) * 2047)
    s += String.fromCharCode(n >> 16 & 255, n >> 8 & 255, n & 255)
  }
  return btoa(s)
}
function unpack(text, a) {
  const s = atob(text)
  if (s.length !== a.length / 2 * 3) throw Error('strokes')
  for (let i = 0; i < a.length / 2; i++) {
    const n = s.charCodeAt(i * 3) << 16 | s.charCodeAt(i * 3 + 1) << 8 | s.charCodeAt(i * 3 + 2)
    a[i * 2] = (n >> 12) / 2047 - 1
    a[i * 2 + 1] = (n & 4095) / 2047 - 1
  }
}
const skipped = new Set(['signals', 'raw_x', 'raw_y', 'raw_heat', 'raw_strain', 'px', 'pz', 'vx', 'vz', 'stride', 'timer', 'lane', 'state', 'want', 'goal', 'next', 'walk', 'streak', 'tastes', 'look', 'hop', 'chased', 'seen', 'head', 'after', 'tiles', 'steps', 'gates', 'stops', 'pylons', 'gate_clock', 'gate_pull', 'folk_count', 'bending', 'dots', 'serial', 'tram_load'])
// Which arguments are floating point, for exports where that isn't "none of them".
const arity = { bend_start: 'ff', bend_aim: 'ff', bend_step: 'f', guide_aim: 'uff', step: 'f', offline: 'f' }
export { K }
