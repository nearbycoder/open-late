// Out in the street: picking a hook, hanging a sign on it, and looking after what's up.
import { K } from './city.js'
import { compass, wayOf } from './compass.js'
import { gases, money } from './words.js'

export class Outside {
  constructor(game) { this.game = game; this.hand = -1; this.pick = -1; this.doing = null; this.over = -1; this.cursor = -1; this.asked = 0; this.looking = -1 }
  get city() { return this.game.city }
  spot(h) { return this.game.world.spot(h) }
  empty(h) { const c = this.city; return h < c.hook_count && !c.signs[h].on && !(c.hooks[h].kind === K.BOARD && c.hooks[h].grip > 0) }
  best() { const c = this.city; let best = -1, worth = 0; for (let h = 0; h < c.hook_count; h++) { if (!this.empty(h)) continue; const w = c.call('hook_worth', h); if (w > worth) { worth = w; best = h } } return best }
  firstOnRack() { return this.game.hud.piles()[0]?.i ?? -1 }
  take(slot) { this.clear(); this.hand = this.city.rack[slot]?.on ? slot : -1; this.city.call('hold', slot); this.game.hud.stale = true }
  clear() { if (this.hand >= 0) this.city.call('hold', K.RACK); this.hand = this.pick = -1; this.doing = null; this.game.hud.card(-1) }
  // Everything a tap on a hook can mean, in the order people expect.
  choose(h) {
    const c = this.city, g = this.game
    if (h < 0) return this.back()
    this.cursor = h
    if (this.doing) return this.finish(h)
    const board = c.hooks[h].kind === K.BOARD && c.hooks[h].grip > 0
    if (this.hand >= 0 && !board) return this.hang(this.hand, h)
    if (c.signs[h].on && !board && c.signs[h].wear > .3) { c.call('wipe', h); g.sound.play('wipe'); g.world.puff(h, [.5, .7, 1]); return }
    if (this.empty(h)) {
      if (this.pick === h) return g.bendFor(h)
      if (this.firstOnRack() < 0) return g.bendFor(h)
    }
    this.pick = h; g.sound.play('tick'); g.hud.card(h)
  }
  hang(slot, h) {
    const c = this.city, g = this.game, gas = c.rack[slot].gas, cost = c.call('glass_cost'), got = c.call('hang', slot, h)
    if (got === 1) {
      this.clear(); this.cursor = h
      g.seen.hung = (g.seen.hung ?? 0) + 1
      g.world.signs.syncStrokes(c)
      g.sound.play('whoosh')
      g.world.carry(slot, h, gas, () => { g.world.strike(h); g.sound.play('strike', { hook: h, gas }); g.world.burst(h, gas) })
      if (cost) g.hud.spend(cost)
      return true
    }
    g.sound.play('no')
    g.hud.toast(got === 2 ? `Glass for the next sign costs ${money(cost)}. It can wait on the rack.` : got === 3 ? `Only ${c.call('hang_limit')} signs can hang here. Choose one to swap it.` : 'It won’t hang there.')
    return false
  }
  start(what, h) { this.doing = { what, from: h }; this.pick = -1; this.game.hud.card(-1); this.game.hud.stale = true }
  finish(h) {
    const c = this.city, g = this.game, { what, from } = this.doing
    if (h === from) return this.back()
    if (what === 'move') {
      if (c.call('move', from, h) === 1) { g.world.signs.syncStrokes(c); g.world.strike(h); g.sound.play('strike', { hook: h, gas: c.signs[h].gas }); this.doing = null; this.cursor = h; g.hud.stale = true } else g.sound.play('no')
      return
    }
    const got = c.call('link', from, h)
    if (got === 1) { g.sound.play('link', { rate: 1 + Math.min(12, this.asked++) * .06 }); this.doing.from = h; g.hud.stale = true; if (!c.signs[from].link) this.doing = null }
    else { g.sound.play('no'); g.hud.toast(got === 2 ? `Too far. A crowd can be thrown ${c.call('link_range')} tiles.` : got === 3 ? 'That would close the loop.' : 'There has to be a sign at both ends.') }
  }
  back() {
    if (this.doing || this.hand >= 0 || this.pick >= 0) { this.clear(); this.game.hud.stale = true; return true }
    return false
  }
  // Arrow keys and D-pad. The map of what leads where is made once for each street.
  toward(at, dx, dy) {
    const w = this.game.world, shops = w.street.shops
    if (this.mapped !== shops) { this.mapped = shops; this.map = compass(shops.map(s => [s.x / 6, s.z / 6])) }
    const k = shops.findIndex(s => s.h === at)
    if (k >= 0) { const n = this.map[k][wayOf(dx, dy)]; return n < 0 ? -1 : shops[n].h }
    const near = shops.map(s => { const [x, y] = w.screen(...s.sign); return Math.hypot(x - w.width / 2, y - w.height / 2) })
    return shops[near.indexOf(Math.min(...near))].h
  }
  step(dx, dy) {
    const w = this.game.world, best = this.toward(this.cursor, dx, dy)
    // Past the last hook are the buttons along the top and bottom.
    if (best < 0) return dy && this.game.hud.enter(dy)
    this.cursor = this.over = best
    this.game.sound.play('tick')
    if (this.pick >= 0) { this.pick = best; this.game.hud.card(this.empty(best) && this.firstOnRack() < 0 ? -1 : best) }
    const [x, y] = w.screen(...this.spot(best).sign)
    if (x < w.width * .16 || x > w.width * .84 || y < w.height * .2 || y > w.height * .8) w.camera.focus(this.spot(best).x, this.spot(best).z)
  }
  update() {
    const c = this.city, w = this.game.world, m = w.markers, keys = ['keys', 'pad'].includes(this.game.device)
    if (this.hand >= 0 && !c.rack[this.hand].on) this.hand = -1
    m.begin()
    const out = this.game.where === 'street' && c.mode !== 1 && !this.game.photo, look = this.over >= 0 ? this.over : this.pick >= 0 ? this.pick : keys ? this.cursor : -1
    this.looking = out && look >= 0 && c.signs[look].on ? look : -1
    if (out) {
      const placing = this.hand >= 0 || this.doing?.what === 'move', best = placing || c.coins >= c.call('glass_cost') ? this.best() : -1
      for (const s of w.street.shops) {
        const h = s.h, [x, y, z] = s.sign, r = s.post ? .9 : 1.25
        if (this.doing?.what === 'link') { if (c.signs[h].on && c.hooks[h].kind !== K.BOARD) m.put(x, y, z, r * 1.5, h === this.doing.from ? [1, .85, .4] : [.7, .75, 1], h === this.doing.from ? 3 : 1) }
        else if (this.empty(h)) m.put(x, y, z, h === best ? r * 1.35 : r, h === best ? [1, .82, .42] : placing ? [1, .92, .74] : [.62, .56, .60], h === best ? 2 : 1)
        else if (placing && c.hooks[h].kind !== K.BOARD) m.put(x, y, z, r * 1.5, [.62, .56, .60], 1)
        if (h === this.pick || (keys && h === this.cursor) || h === this.doing?.from) m.put(x, y, z, r * 1.7, [1, .88, .55], 3)
      }
    }
    m.end(w.view.near)
    w.wires.update(c, w.street, this.doing?.what === 'link' ? null : this.looking >= 0 ? w.chain(c, this.looking) : [], this.doing?.what === 'link' && this.over >= 0 && this.over !== this.doing.from && c.signs[this.over]?.on ? [this.doing.from, this.over] : null)
    // Who would see it from here.
    if (!out || look < 0) w.reach.show(c, null)
    else if (this.hand >= 0 && !(c.hooks[look].kind === K.BOARD && c.hooks[look].grip > 0)) w.reach.show(c, look, c.call('sign_reach', this.hand), c.rack[this.hand].gas)
    else if (this.doing?.what === 'move') w.reach.show(c, look, c.signs[this.doing.from].reach, c.signs[this.doing.from].gas)
    else if (c.signs[look].on) w.reach.show(c, look, c.signs[look].reach, c.signs[look].gas)
    else w.reach.show(c, null)
  }
}
export const gasName = g => gases[g].name
