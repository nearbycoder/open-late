// The wireless. One voice at a time, captions for every word, and it never stops play.
import { lines, people } from './words.js'
const LAST = new Set(['sky', 'boats', 'dawn', 'off', 'end'])
export class Radio {
  constructor(game) { this.game = game; this.queue = []; this.now = null; this.heard = new Set(); this.log = []; this.rest = 0 }
  // `once` lines are part of the story; the others are remarks, and only fill a silence.
  say(key, { again = false, remark = false, wait = 0, cut = false } = {}) {
    if (!lines[key] || (!again && this.heard.has(key))) return
    if ((this.game.city.mode === 1 || this.game.world.finale.holding) && !LAST.has(key)) return
    if (remark && (this.now || this.queue.length || this.rest > 0)) return
    this.heard.add(key)
    // Some things are worth stopping mid-sentence for.
    if (cut) { this.hush(); this.rest = 0 }
    this.queue.push({ key, wait })
  }
  hush() { this.queue = []; this.stop() }
  stop() { if (this.now) this.game.sound.hushVoice(); this.now = null; this.game.hud.caption(null) }
  update(dt) {
    this.rest = Math.max(0, this.rest - dt)
    if (this.now) {
      this.now.left -= dt
      if (this.now.left <= 0) { this.now = null; this.rest = 1; this.game.hud.caption(null) }
      return
    }
    const next = this.queue[0]
    if (!next) return
    if ((next.wait -= dt) > 0 || this.rest > .4) return
    this.queue.shift()
    const [who, text] = lines[next.key], read = 1.6 + text.length * .058
    const spoken = this.game.sound.voice(next.key)
    this.now = { ...next, left: Math.max(spoken ? spoken + .5 : 0, spoken ? 0 : read) || read }
    if (this.log.at(-1) !== next.key) this.log.push(next.key)
    this.game.hud.caption({ who, name: people[who], text, length: this.now.left })
  }
}
