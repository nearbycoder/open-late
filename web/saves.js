// Two slots, written in turn, so a crash mid-write still leaves the one before.
const KEYS = ['open-late:save', 'open-late:save-b']
export class Saves {
  constructor(game) { this.game = game; this.turn = 0; this.broken = false }
  pack() { const g = this.game; return JSON.stringify({ at: Date.now(), city: g.city.save(), heard: [...g.radio.heard], log: g.radio.log.slice(-80), seen: g.seen }) }
  keep() {
    if (this.off) return false
    try { localStorage.setItem(KEYS[this.turn], this.pack()); this.turn ^= 1; this.last = Date.now(); this.broken = false; return true } catch { this.broken = true; return false }
  }
  // The newest slot that the simulation accepts. Returns seconds away, or -1 for a new game.
  load() {
    let found = []
    for (const [i, key] of KEYS.entries()) { try { const d = JSON.parse(localStorage.getItem(key)); if (d?.city) found.push({ ...d, slot: i }) } catch { /* Skip it. */ } }
    found.sort((a, b) => (b.at || 0) - (a.at || 0))
    for (const d of found) if (this.apply(d)) { this.turn = d.slot ^ 1; return Math.max(0, (Date.now() - d.at) / 1000) || 0 }
    return -1
  }
  apply(d) {
    if (!d || typeof d !== 'object' || !this.game.city.restore(d.city)) return false
    this.game.radio.heard = new Set(Array.isArray(d.heard) ? d.heard.filter(k => typeof k === 'string') : [])
    this.game.radio.log = Array.isArray(d.log) ? d.log.filter(k => typeof k === 'string') : []
    this.game.seen = d.seen && typeof d.seen === 'object' ? { ...d.seen } : {}
    return true
  }
  // A save as text, for moving between browsers. A checksum catches a bad paste.
  export() { const body = btoa(unescape(encodeURIComponent(this.pack()))); return `OPENLATE1.${sum(body)}.${body}` }
  import(text) {
    const [mark, check, body] = String(text).trim().split('.')
    if (mark !== 'OPENLATE1' || !body || sum(body) !== check) return false
    try { return this.apply(JSON.parse(decodeURIComponent(escape(atob(body))))) } catch { return false }
  }
  wipe() { this.off = true; for (const k of KEYS) try { localStorage.removeItem(k) } catch { /* Nothing kept. */ } }
}
const sum = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36) }
