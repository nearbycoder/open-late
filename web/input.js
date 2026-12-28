// Fingers, mouse, keys and pads, all turned into the same handful of actions.
export class Input {
  constructor(game, canvas) {
    this.game = game; this.canvas = canvas; this.touches = new Map(); this.keys = new Set(); this.pad = { was: [], idle: 0 }
    canvas.addEventListener('pointerdown', e => this.down(e)); canvas.addEventListener('pointermove', e => this.move(e))
    for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, e => this.up(e, t === 'pointercancel'))
    // A card can open under the finger that asked for it. The late click that follows a tap must not press it.
    canvas.addEventListener('touchend', e => { if (e.cancelable) e.preventDefault() }, { passive: false })
    canvas.addEventListener('pointerleave', () => { game.outside.over = -1 })
    canvas.addEventListener('contextmenu', e => e.preventDefault())
    canvas.addEventListener('wheel', e => { e.preventDefault(); if (game.where === 'street') game.world.camera.scale(Math.exp(-e.deltaY * (e.ctrlKey ? .008 : .0016))) }, { passive: false })
    addEventListener('keydown', e => this.key(e)); addEventListener('keyup', e => this.keys.delete(e.code)); addEventListener('blur', () => this.keys.clear())
    addEventListener('pointerdown', e => game.setDevice(e.pointerType === 'touch' ? 'touch' : 'mouse'), true)
    addEventListener('gamepadconnected', () => game.setDevice('pad'))
    addEventListener('gamepaddisconnected', () => { if (game.device === 'pad') { game.setDevice('mouse'); game.hud.open('menu'); game.hud.toast('The controller has gone. The street will wait.') } })
  }
  bench(e) { const r = this.game.world.ray(e.clientX, e.clientY); return this.game.world.bench.pick(r) }
  down(e) {
    const g = this.game
    if (e.button > 0) return
    this.canvas.setPointerCapture?.(e.pointerId)
    g.sound.unlock()
    if (g.hud.panel && g.hud.modal()) return g.hud.close()
    this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), moved: false })
    if (g.photo) return
    if (g.where === 'bench') { if (this.touches.size === 1) g.bending.down(...this.bench(e), e.pointerType === 'touch') }
    if (this.touches.size === 2) this.spread = this.gap()
  }
  gap() { const [a, b] = [...this.touches.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } }
  move(e) {
    const g = this.game, p = this.touches.get(e.pointerId)
    if (e.pointerType === 'mouse' && g.device !== 'mouse' && Math.abs(e.movementX) + Math.abs(e.movementY) > 2) g.setDevice('mouse')
    if (g.where === 'bench' && !g.photo) {
      if (this.touches.size < 2) for (const q of e.getCoalescedEvents?.().slice(-6) ?? [e]) g.bending.move(...this.bench(q))
      return
    }
    if (!p) { if (e.pointerType === 'mouse') g.outside.over = g.world.hookAt(e.clientX, e.clientY, g.city); return }
    const dx = e.clientX - p.x, dy = e.clientY - p.y
    p.x = e.clientX; p.y = e.clientY
    if (Math.hypot(p.x - p.sx, p.y - p.sy) > (e.pointerType === 'touch' ? 10 : 5)) p.moved = true
    const cam = g.world.camera, m = cam.metresPerPixel(g.world.height)
    if (this.touches.size === 2) { const n = this.gap(), o = this.spread; cam.scale(n.d / Math.max(20, o.d)); cam.move((o.x - n.x) * m, (o.y - n.y) * m / .75); this.spread = n; for (const q of this.touches.values()) q.moved = true }
    else if (p.moved) { cam.move(-dx * m, -dy * m / .75); g.outside.over = -1 }
  }
  up(e, lost) {
    const g = this.game, p = this.touches.get(e.pointerId)
    this.touches.delete(e.pointerId)
    if (!p) return
    if (g.photo) { if (!p.moved && !lost) g.hud.photo(false); return }
    if (g.where === 'bench') return g.bending.up()
    if (g.world.finale.holding) { if (!p.moved && !lost) g.bell(e.clientX, e.clientY); return }
    if (!p.moved && !lost) g.outside.choose(g.world.hookAt(e.clientX, e.clientY, g.city, e.pointerType === 'touch' ? 44 : 30))
    if (e.pointerType === 'touch') g.outside.over = -1
  }
  key(e) {
    const g = this.game, typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName), slider = document.activeElement?.type === 'range'
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (typing && !slider && !(document.activeElement.type === 'checkbox') && e.code !== 'Escape') return
    g.setDevice('keys'); g.sound.unlock()
    const arrow = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], KeyA: [-1, 0], KeyD: [1, 0], KeyW: [0, -1], KeyS: [0, 1] }[e.code]
    this.keys.add(e.code)
    if (arrow) { if (slider && arrow[0]) return; if (g.bending.how === 'steer' && g.bending.state === 'bending') { e.preventDefault(); return } e.preventDefault(); if (!e.repeat || g.hud.panel) this.go(...arrow); return }
    if (e.repeat) return
    if (e.code === 'Enter' || e.code === 'Space') { if (document.activeElement && document.activeElement !== document.body && document.activeElement !== this.canvas) return; e.preventDefault(); return this.confirm() }
    const act = { Escape: () => this.cancel(), KeyB: () => g.toggleBench(), KeyT: () => g.hud.toggle('tools'), KeyP: () => g.hud.photo(!g.photo), KeyM: () => g.hud.mute(), KeyR: () => g.bridge(), KeyF: () => g.nextFuse(), KeyN: () => g.hud.onward(), KeyO: () => g.hud.toggle('menu'), KeyQ: () => g.hud.turn(-1), KeyE: () => g.hud.turn(1), Equal: () => g.world.camera.scale(1.25), Minus: () => g.world.camera.scale(.8) }[e.code]
    if (act) { e.preventDefault(); act() }
    const n = /^Digit([1-7])$/.exec(e.code); if (n && g.where === 'bench') g.bending.fill(Number(n[1]) - 1)
    else if (n && g.where === 'street') { const p = g.hud.piles()[Number(n[1]) - 1]; if (p) g.hud.rack(p.i) }
  }
  // A direction: through a panel's buttons, the patterns on the bench, or hooks in the street.
  go(dx, dy) {
    const g = this.game
    if (g.photo) return g.world.camera.move(dx * 3, dy * 3)
    if (g.world.finale.holding && !g.hud.panel) return
    if (g.hud.panel || g.hud.focused()) return g.hud.focus(dx, dy)
    if (g.where === 'bench') { if (dy) g.hud.nextGas(dy); else g.hud.nextPattern(dx) } else g.outside.step(dx, dy)
  }
  confirm() {
    const g = this.game
    if (g.photo) return g.hud.photo(false)
    if (document.activeElement?.click && document.activeElement !== document.body && document.activeElement !== this.canvas) return document.activeElement.click()
    if (g.world.finale.holding) return g.city.dawn < 74.9 ? g.bell() : document.querySelector('.go')?.click()
    if (g.where === 'bench') g.bending.press(); else if (g.outside.cursor >= 0) g.outside.choose(g.outside.cursor); else g.outside.step(1, 0)
  }
  cancel() {
    const g = this.game
    if (g.photo) return g.hud.photo(false)
    if (g.hud.panel) return g.hud.close()
    if (g.hud.focused()) return document.activeElement.blur()
    if (g.where === 'bench') { if (g.bending.state === 'bending') g.bending.reset(); else if (g.bending.state === 'idle') g.go('street'); return }
    if (!g.outside.back()) g.hud.open('menu')
  }
  update(dt) {
    const g = this.game, steer = [0, 0], k = c => this.keys.has(c) ? 1 : 0
    steer[0] += k('ArrowRight') + k('KeyD') - k('ArrowLeft') - k('KeyA'); steer[1] += k('ArrowUp') + k('KeyW') - k('ArrowDown') - k('KeyS')
    const pad = [...navigator.getGamepads?.() ?? []].find(p => p?.connected && p.mapping === 'standard')
    if (pad) {
      const b = pad.buttons.map(x => x.pressed), was = this.pad.was, hit = i => b[i] && !was[i], dead = v => Math.abs(v) < .22 ? 0 : v, [lx, ly, rx, ry] = pad.axes.map(dead)
      if (b.some(Boolean) || lx || ly || rx || ry) { g.setDevice('pad'); if (b.some(Boolean)) g.sound.unlock() }
      const steering = g.bending.state === 'bending' && g.bending.how === 'steer'
      if (hit(0)) this.confirm(); if (hit(1)) this.cancel(); if (hit(2)) g.toggleBench(); if (hit(3)) g.hud.toggle('tools'); if (hit(9)) g.hud.toggle('menu'); if (hit(8)) g.hud.photo(!g.photo); if (hit(4)) g.hud.turn(-1); if (hit(5)) g.hud.turn(1); if (hit(11)) g.bridge(); if (hit(10)) g.nextFuse()
      let dx = (b[15] ? 1 : 0) - (b[14] ? 1 : 0), dy = (b[13] ? 1 : 0) - (b[12] ? 1 : 0)
      if (!steering && !dx && !dy && Math.hypot(lx, ly) > .55) { if (Math.abs(lx) > Math.abs(ly)) dx = Math.sign(lx); else dy = Math.sign(ly) }
      if (dx || dy) { this.pad.idle -= dt; const same = this.pad.dir === `${dx}${dy}`; if (!same || this.pad.idle <= 0) { this.go(dx, dy); this.pad.idle = same ? .13 : .36; this.pad.dir = `${dx}${dy}` } } else this.pad.dir = ''
      steer[0] += lx; steer[1] -= ly
      if (g.where === 'street' && !g.hud.panel) { if (rx || ry) g.world.camera.move(rx * dt * 34, ry * dt * 40); const z = pad.buttons[7].value - pad.buttons[6].value; if (Math.abs(z) > .1) g.world.camera.scale(Math.exp(z * dt * 1.8)) }
      this.pad.was = b
    }
    if (steer[0] || steer[1]) g.bending.steer(steer[0] * dt * 1.9, steer[1] * dt * 1.9)
  }
}
