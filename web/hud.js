// Everything on the glass in front of the street: the purse, the goal, the rack, the tool
// board and the menu. It reads the city and asks the game to act; it never does sums that matter.
import { K } from './city.js'
import { tools, ranks, drawers, branches, charter } from './layout.js'
import { svg, ui, iconOf, outline } from './icons.js'
import { credits, shapes, gases, trades, levels, places, asks, hints, nights, figures, money, time, people, lines, fits, wants, refusals } from './words.js'
import { colourOf, COPY } from './bending.js'

const $ = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild }
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const COFFEE = 'https://buymeacoffee.com/nearbycoder', SOURCE = 'https://github.com/nearbycoder/open-late'
const drawerOf = i => Math.floor(i / 12)

export class Hud {
  constructor(game, root) {
    this.game = game; this.root = root
    this.panel = null; this.tab = 0; this.chosen = -1; this.page = 'settings'; this.pickHook = -1
    this.stale = true; this.clock = 0; this.shown = {}; this.pool = []; this.pins = new Map()
    root.innerHTML = `
      <div class="pins" aria-hidden="true"></div><div class="floats" aria-hidden="true"></div>
      <header>
        <button class="till" data-do="more" aria-expanded="false">
          <span class="coins">${svg(ui.coin)}<b data-k="coins">0</b><em data-k="income"></em>${svg(ui.more, 'chevron')}</span>
          <span class="power" data-k="powerbox">${svg(ui.bolt)}<span class="bar"><i data-k="draw"></i></span><span data-k="watts"></span></span>
          <span class="aim"><span data-k="ask"></span><span class="bar"><i data-k="askbar"></i></span></span>
        </button>
        <p class="hint" data-k="hint"></p>
        <section class="more" data-k="more" aria-label="More about the street" hidden></section>
        <div class="fuse" role="group" aria-label="Which colour keeps its light in a brownout" data-k="fusebox" hidden>${svg(ui.fuse)}${gases.slice(0, 3).map((g, i) => `<button data-do="fuse" data-n="${i}" style="--c:${g.color}" aria-label="${wants[i]}">${svg(ui.wants[i])}</button>`).join('')}</div>
        <p class="weather" data-k="weather" hidden></p>
        <button class="go" data-do="move" data-k="movebtn" hidden></button>
      </header>
      <p class="unseen" data-k="told" aria-live="polite"></p>
      <nav class="corner" aria-label="Game">
        <button data-do="photo" aria-label="Photo mode">${svg(ui.photo)}</button><button data-do="mute" aria-label="Sound" data-k="mutebtn">${svg(ui.sound)}</button><button data-do="menu" aria-label="Menu">${svg(ui.menu)}</button>
      </nav>
      <p class="radio" role="status" aria-live="polite" hidden>${svg(ui.radio)}<span><b></b><q></q></span></p>
      <p class="verdict" aria-live="polite" hidden></p>
      <div class="beat" hidden aria-hidden="true"><i></i></div>
      <div class="toasts" role="status" aria-live="polite"></div>
      <div class="dock"></div>
      <aside class="card" aria-label="Sign" hidden></aside>
      <aside class="panel tools" role="dialog" aria-label="Tool board" hidden></aside>
      <aside class="panel menu" role="dialog" aria-label="Menu" hidden></aside>
      <div class="curtain" aria-live="assertive"><h1></h1><p></p></div>`
    this.el = {}
    for (const e of root.querySelectorAll('[data-k]')) this.el[e.dataset.k] = e
    for (const c of ['radio', 'verdict', 'beat', 'toasts', 'dock', 'card', 'tools', 'menu', 'curtain', 'pins', 'floats', 'corner', 'till']) this[c + 'El'] = root.querySelector('.' + c)
    root.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (b && !b.disabled) { this.game.sound.unlock(); this.act(b.dataset.do, b.dataset.n === undefined ? undefined : Number(b.dataset.n), b) } })
    root.addEventListener('input', e => { const n = e.target.dataset.set; if (n) this.game.set(n, e.target.type === 'checkbox' ? e.target.checked : e.target.type === 'range' ? Number(e.target.value) : e.target.value) })
    root.addEventListener('pointerover', e => { const b = e.target.closest?.('[data-peek]'); if (b && e.pointerType === 'mouse') this.game.outside.over = Number(b.dataset.peek) })
  }
  text(k, v) { if (this.shown[k] !== v) { this.shown[k] = v; this.el[k].textContent = v } }
  html(k, v) { if (this.shown[k] !== v) { this.shown[k] = v; this.el[k].innerHTML = v } }
  width(k, v) { const w = Math.round(Math.max(0, Math.min(1, v)) * 200) / 2; if (this.shown[k] !== w) { this.shown[k] = w; this.el[k].style.width = w + '%' } }
  hide(e, on) { if (e.hidden !== on) e.hidden = on }

  act(what, n, el) {
    const g = this.game, c = g.city, o = g.outside
    const list = {
      more: () => { this.opened = !this.opened; g.sound.play('tick'); this.stale = true }, fuse: () => { if (c.call('fuse', n)) { g.sound.play('switch', { gain: .7 }); this.stale = true } }, busker: () => this.busker(n), parade: () => this.parade(n), fit: () => this.fit(this.pickHook, n), photo: () => this.photo(!g.photo), mute: () => this.mute(), menu: () => this.toggle('menu'), tools: () => this.toggle('tools'), close: () => this.close(),
      bench: () => g.toggleBench(), street: () => g.go('street'), rack: () => this.rack(n), scrap: () => { c.call('scrap', n); o.clear(); g.sound.play('crack', { gain: .5 }); this.stale = true },
      shape: () => { g.bending.choose(n); g.sound.play('tick') }, gas: () => g.bending.fill(n), press: () => g.bending.press(), redo: () => { const s = g.bending.slot; g.bending.reset(); if (s >= 0) c.call('scrap', s); g.sound.play('crack', { gain: .4 }) },
      again: () => g.bending.copy(n), keep: () => g.bending.keep(), bridge: () => g.bridge(), move: () => c.district === 7 ? g.skyline() : g.moveOn(), off: () => g.lightsOut(), done: () => { o.clear(); this.stale = true },
      tab: () => { this.tab = n; this.chosen = -1; g.sound.play('tick'); this.draw(true) }, tool: () => this.pick(n, el), buy: () => this.buy(n), swap: () => this.swap(n),
      rank: () => { if (c.call('buy_rank', n)) { g.sound.play('buy'); this.draw(true) } else g.sound.play('no') }, plan: () => { if (c.call('build', n)) { g.sound.play('buy'); g.world.signs.syncStrokes(c); this.draw(true) } }, node: () => { if (c.call('buy_node', n)) { g.sound.play('buy'); g.world.signs.syncStrokes(c); this.draw(true) } else g.sound.play('no') },
      page: () => { if (this.page === 'credits') g.world.finale.release(); this.page = el.dataset.p; this.draw(true) }, play: () => { g.radio.hush(); g.radio.say(el.dataset.p, { again: true }) }, night: () => g.startNight(n, Number(this.menuEl.querySelector('[name=number]')?.value) || 1), visit: () => g.revisit(n),
      'export': () => this.exportSave(), 'import': () => this.importSave(), reset: () => { if (this.sure) g.reset(); else { this.sure = true; el.textContent = 'Press again to clear everything' } }, copy: () => this.exportSave(true),
      cmove: () => o.start('move', n), clink: () => o.start('link', n), cdrop: () => { if (c.call('drop', n)) { g.sound.play('crack', { gain: .5 }); g.world.puff(n, [.8, .8, 1]); o.clear() } }, cbend: () => g.bendFor(n), chang: () => o.hang(Number(el.dataset.s), n), cgas: () => this.regas(this.pickHook, n), cbright: () => { c.call('bright', this.pickHook, n); g.sound.play('tick'); this.card(this.pickHook) },
      arm: () => { c.arm_on = c.arm_on ? 0 : 1; this.draw(true) }, crew: () => { c.crew_on = c.crew_on ? 0 : 1; this.draw(true) }
    }
    list[what]?.()
  }

  // ---- numbers, ten times a second
  update(dt) {
    this.clock -= dt
    const g = this.game, c = g.city
    this.floatsTick(dt); this.pinsTick()
    if (this.verdictFor > 0 && (this.verdictFor -= dt) <= 0) this.hide(this.verdictEl, true)
    this.beatTick()
    if (this.clock > 0 && !this.stale) return
    this.clock = .1
    const slim = innerWidth < 900   // the header is one narrow column there
    this.text('coins', money(c.coins)); this.text('income', c.income > .05 ? `+${money(c.income * 60)}${slim ? '/min' : ' a minute'}` : '')
    const short = c.demand > c.supply * 1.005
    this.width('draw', c.demand / Math.max(1, c.supply))
    this.text('watts', short && !slim ? `needs ${Math.round(c.demand)}, has ${Math.round(c.supply)} W` : `${Math.round(c.demand)} of ${Math.round(c.supply)} W${slim ? '' : ' used'}`)
    this.el.powerbox.classList.toggle('low', short); this.el.powerbox.classList.toggle('near', !short && c.demand > c.supply * .85); this.el.powerbox.classList.toggle('sag', c.sag > .2)
    const board = c.mode !== 1 && c.call('habit', K.FUSEBOARD)
    this.hide(this.el.fusebox, !board)
    if (board && this.shown.fuse !== c.fuse) { this.shown.fuse = c.fuse; this.el.fusebox.querySelectorAll('button').forEach((b, i) => { b.classList.toggle('on', i === c.fuse); b.setAttribute('aria-pressed', i === c.fuse) }) }
    const sky = c.mode === 1 ? '' : c.sag > .3 ? board ? `Brownout. ${wants[c.fuse]} keeps its light.` : 'Brownout. Every sign is dimmer.' : c.fog >= .4 ? 'Fog. Only gold carries.' : ''
    this.hide(this.el.weather, !sky); this.text('weather', sky)
    this.goal()
    const key = this.key()
    if (key !== this.lastKey || this.stale) { this.lastKey = key; this.dock(); if (this.panel) this.draw(); if (this.pickHook >= 0) this.card(this.pickHook) }
    this.stale = false
    document.body.dataset.where = g.where; document.body.dataset.mode = g.world.finale.holding ? 1 : c.mode
    if (c.mode === 2 && g.world.finale.holding && g.world.finale.off > 6.5 && this.panel !== 'menu') { this.page = 'credits'; this.open('menu') }
  }
  // What the drawn parts depend on. They are only rebuilt when this changes.
  key() {
    const c = this.game.city, b = this.game.bending
    let s = `${this.game.where}${b.state}${b.how}${b.shape}${b.gas}${this.game.outside.hand}${this.game.outside.doing?.what}${this.game.outside.doing?.from}|${c.district}${c.mode}${c.ready}${c.build}${c.regulars}${c.bridge_up}${c.want_hook}|`
    for (let i = 0; i < K.RACK; i++) s += c.rack[i].on ? c.rack[i].gas : '-'
    s += c.coins >= c.call('glass_cost') ? 'y' : 'n'
    if (this.pickHook >= 0) { const h = c.hooks[this.pickHook], n = c.signs[this.pickHook]; s += `${h.level}${h.inside}${n.on}${n.gas}${n.bright}${n.visits}${h.trade}${h.fit}${n.link}${c.busker}${Math.ceil(c.parade_rest / 5)}${c.call('habit', K.FITTINGS) && c.coins >= c.call('fit_cost')}${h.level > 1}` }
    let ready = 0
    for (let i = 0; i < K.TOOLS; i++) { const t = c.call('tool_state', i); if (t === 0) ready++; if (this.panel === 'tools') s += t }
    this.readyCount = ready
    if (this.panel === 'tools') for (let i = 0; i < 5; i++) s += c.coins >= c.call('rank_price', i) ? 1 : 0
    return s + ready
  }
  // The one thing to do next. Its hint shows itself for a while, then waits behind the panel.
  goal() {
    const g = this.game, c = g.city, d = places[c.district], b = this.el.movebtn
    let title = d.name, ask = '', at = 0, hint = '', go = ''
    const button = (what, text) => { b.dataset.do = what; go = text }
    if (c.mode === 3) { const n = nights[c.step], want = c.pure('night_goal', c.step); title = `${n.name}, night ${c.plan_number}`; ask = c.ready ? 'Lit. Stay as long as you like.' : `${c.nights} of ${want} full nights`; at = c.nights / want; hint = n.rule }
    else if (c.mode === 1) { title = 'The Whole City'; const up = c.dawn >= K.DAWN_LENGTH; ask = up ? 'The sun is up, and everybody is still outside.' : 'It’s lit.'; at = c.dawn / K.DAWN_LENGTH; if (up) button('off', 'Switch it off') }
    else if (c.mode === 2) { ask = 'Open late.'; at = 1; hint = 'Any district, or a new night, from the menu.' }
    else if (c.ready) {
      at = 1
      if (c.district === 7) { ask = 'Every length is lit. They’re all watching.'; button('move', 'Throw the big switch') }
      else { ask = `${d.name} is open.`; hint = `${c.call('regulars_due')} regulars will come with you. ${c.call('regulars_next').toLocaleString('en-GB')} more full nights would make it ${c.call('regulars_due') + 1}.`; button('move', `Take the bench to ${places[c.district + 1].name}`) }
    } else {
      const kind = c.call('ask_kind', c.step), n = c.call('ask_count', c.step), have = kind === 5 ? (c.has(n) ? 1 : 0) : c.call('progress', c.step), whole = kind === 5 ? 1 : n
      ask = asks[kind](n.toLocaleString('en-GB'), tools[n]?.name) + (whole > 1 ? ` · ${Math.min(have, whole).toLocaleString('en-GB')}` : '')
      at = kind === 5 && !have ? c.coins / c.pure('tool_price', n) : have / whole
      hint = kind === 1 && g.device === 'keys' ? 'Press Enter, then again on each beat.' : kind === 1 && g.device === 'pad' ? 'Press the lower button, then again on each beat.' : kind === 5 ? `It’s in ${drawers[drawerOf(n)].name} on the tool board: ${money(c.pure('tool_price', n))}.` : this.advice(kind)
    }
    const step = `${c.mode} ${c.district} ${c.step} ${c.ready}`
    if (step !== this.step) { this.step = step; this.fresh = 14; this.text('told', `${title}. ${ask} ${hint}`) }
    this.fresh -= .1
    this.text('ask', ask); this.width('askbar', at)
    const open = this.opened || (c.mode === 0 && c.district === 0 && c.step < 2) || this.fresh > 0 || c.share < .9 || (c.ready && c.mode === 0)
    this.text('hint', hint); this.hide(this.el.hint, !open || !hint)
    if (go && g.device === 'keys') go += ' <kbd>N</kbd>'
    if (go && g.device === 'pad') hint = `${hint} The gold button is up past the top row.`.trim()
    this.hide(b, !go); if (go) this.html('movebtn', go)
    this.hide(this.el.more, !this.opened)
    if (this.shown.opened !== this.opened) { this.shown.opened = this.opened; this.tillEl.setAttribute('aria-expanded', !!this.opened) }
    if (this.opened) this.html('more', this.about(title))
  }
  // Behind the panel: where this is, where the power comes from, and who is about.
  about(title) {
    const c = this.game.city, feet = Math.min(c.footfall * (1 + .15 * Number(c.ranks[2])), c.supply), steps = c.pure('steps_in', c.district)
    const watts = c.truth ? `${Math.round(feet)} W of the power comes from people walking.` : feet > 14 ? `That’s ${Math.round(feet)} W more than the grid gives. Odd.` : 'The grid gives what it gives.'
    return `<h2>${title}</h2>${c.mode === 0 && !c.ready ? `<p>${c.step + 1} of ${steps} things to do here. ${places[c.district].rule}</p>` : ''}<p>${watts}${c.share < .98 ? ` Every sign is at ${Math.round(c.share * 100)}%.` : ''}</p><p>${c.folk_count} people out, ${c.nights.toLocaleString('en-GB')} full nights${c.regulars_ever ? `, ${c.regulars} regulars` : ''}.</p>`
  }
  // The hint under a goal gives way to whatever is actually holding things up.
  advice(kind) {
    const c = this.game.city
    let up = 0, dark = 0
    for (let h = 0; h < c.hook_count; h++) { if (c.signs[h].on && c.hooks[h].kind !== K.BOARD) up++; else if (c.hooks[h].kind === K.VENUE) dark++ }
    if (kind === 1) return hints[1]
    if (kind === 2 && c.coins >= c.call('glass_cost') && dark && c.share > .97) {
      // The first one has to have landed, and been looked at.
      if (up < 2 && (this.game.world.fly || c.opened === 0 && c.visits < 1)) return 'People walk towards light they like. Watch.'
      return up < 2 ? 'You have glass for another sign. Choose an empty bracket.' : hints[2]
    }
    if (c.share < .9) return 'The grid is stretched. Dim a sign, take one down, or buy power.'
    // People after a full night need all three colours. Say which one this street hasn't got.
    if (kind === 3 && up > 3) {
      const have = [0, 0, 0]
      for (let h = 0; h < c.hook_count; h++) { const s = c.signs[h]; if (s.on && c.hooks[h].kind !== K.BOARD) { const bits = [1, 2, 4, 5, 3, 6, 7][s.gas]; for (let g = 0; g < 3; g++) if (bits & 1 << g) have[g]++ } }
      const g = have.indexOf(0)
      if (g >= 0) return c.call('can_fill', g) ? `There’s no ${gases[g].name.toLowerCase()} on the street, so nobody gets ${['fed', 'a dance', 'a rest'][g]}. Choose a sign to change its gas.` : `Nobody can get ${['fed', 'a dance', 'a rest'][g]} yet. ${gases[g].name} is on the tool board, under Gas.`
    }
    return hints[kind]
  }

  // ---- the strip along the bottom
  dock() {
    const g = this.game, c = g.city, b = g.bending
    document.body.dataset.bench = b.state
    if (g.photo) { this.dockEl.innerHTML = ''; return }
    const key = document.activeElement?.closest?.('.dock') && document.activeElement.dataset.f
    let h = ''
    if (g.where === 'bench') {
      const gas = gases.map((q, i) => c.call('can_fill', i) ? `<button data-do="gas" data-n="${i}" data-f="g${i}" class="gas${b.gas === i ? ' on' : ''}" style="--c:${q.color}" aria-pressed="${b.gas === i}"><i></i><b>${q.name}</b><small>${q.says}</small></button>` : '').join('')
      if (b.state === 'sealed' || b.state === 'lit') h = `<div class="bar bench"><div class="gases">${gas}</div><button class="switch${b.state === 'lit' ? ' thrown' : ''}" data-do="press" data-f="sw"><i></i><b>Throw the switch</b></button><button class="plain" data-do="redo" data-f="rd">Start again</button>${c.furthest > 0 && c.rack[b.slot]?.on && !c.rack[b.slot].stamp ? '<button class="plain" data-do="keep" data-f="kp">Keep the shape</button>' : ''}</div>`
      else {
        const own = b.signatures().map(k => { const s = c.stamps[k], n = s.shape ? shapes[s.shape - 1].toLowerCase() : 'shape you drew'; return `<button data-do="again" data-n="${k}" data-f="c${k}" class="pat own${b.shape === COPY + k ? ' on' : ''}" aria-label="Copy your ${n}">${outline(c.stroke(K.HOOKS + K.RACK + k))}<small>copy</small></button>` }).join('')
        const pat = own + [-1, ...b.patterns()].map(s => s < 0 ? `<button data-do="shape" data-n="-1" data-f="p-1" class="pat${b.shape < 0 ? ' on' : ''}" aria-pressed="${b.shape < 0}" aria-label="Your own shape">${svg(ui.bend)}</button>` : `<button data-do="shape" data-n="${s}" data-f="p${s}" class="pat${b.shape === s ? ' on' : ''}${c.shapes[s] ? ' made' : ''}" aria-pressed="${b.shape === s}" aria-label="${shapes[s]}">${outline(c.outline(s))}</button>`).join('')
        const say = b.state === 'bending' ? { hand: 'All in one go. Let go to seal it.', follow: 'Follow the chalk. Click to seal it.', guide: `Press as each ring closes.`, steer: 'Steer the flame. Press again to seal it.' }[b.how] : b.shape >= COPY ? 'One of yours. A copy comes out a little less clean.' : b.shape < 0 ? 'Draw anything. One line, no lifting.' : { touch: 'Drag along the chalk, or tap to be guided.', mouse: 'Drag along the chalk in one go.', keys: 'Enter to start, then press on each beat. Arrows choose.', pad: 'Press to start, then press on each beat.' }[g.device]
        h = `<p class="say">${say}</p><div class="bar bench"><div class="gases">${gas}</div><div class="pats" ${b.state === 'bending' ? 'inert' : ''}>${pat}</div>${c.bends ? `<button class="plain" data-do="street" data-f="st">${svg(ui.street)}<b>Street</b></button>` : ''}</div>`
      }
    } else if (c.mode === 1) h = ''
    else {
      const room = c.call('rack_room'), o = g.outside, cost = c.call('glass_cost')
      const piles = this.piles(), held = piles.find(p => p.all.includes(o.hand)), used = piles.reduce((n, p) => n + p.all.length, 0)
      const rack = piles.map(({ i, all }) => { const s = c.rack[i], name = `${s.shape ? shapes[s.shape - 1] : 'Your own shape'} in ${gases[s.gas].name}`; return `<button data-do="rack" data-n="${i}" data-f="r${i}" class="slot${held?.i === i ? ' on' : ''}" style="--c:${colourOf(s.gas)}" aria-pressed="${held?.i === i}" aria-label="${name}${all.length > 1 ? `, ${all.length} of them` : ''}">${outline(c.stroke(K.HOOKS + i))}${all.length > 1 ? `<i>×${all.length}</i>` : ''}</button>` }).join('') + (used < room ? `<span class="slot free" aria-hidden="true">${room - used}<small>free</small></span>` : '')
      const say = o.doing ? (o.doing.what === 'move' ? 'Move it where?' : 'Join it to which sign? Keep going for a longer chase.') : o.hand >= 0 ? (cost > c.coins ? `Glass costs ${money(cost)}. Nearly.` : `Hang it where?${cost ? ` ${money(cost)}` : ''}`) : ''
      h = `${say ? `<p class="say">${say} <button class="link" data-do="done" data-f="dn">Never mind</button></p>` : ''}<div class="bar"><div class="rack" aria-label="Rack">${rack}</div><button class="main" data-do="bench" data-f="bn">${svg(ui.bend)}<b>Bend</b><small>${cost ? `glass ${money(cost)}` : 'glass is free'}</small></button>${c.rules & K.DRAWBRIDGE && !c.has(K.BRIDGEKEEPER) ? `<button class="plain" data-do="bridge" data-f="br">${svg(ui.bridge)}<b>${c.bridge_up ? 'Lower' : 'Raise'}</b></button>` : ''}<button class="plain toolbtn${this.readyCount ? ' hot' : ''}" data-do="tools" data-f="tl" aria-expanded="${this.panel === 'tools'}">${svg(ui.tools)}<b>Tools</b>${this.readyCount ? `<i>${this.readyCount}</i>` : ''}</button></div>`
    }
    this.dockEl.innerHTML = h
    if (key) this.dockEl.querySelector(`[data-f="${key}"]`)?.focus()
    for (const e of this.dockEl.querySelectorAll('.pat.on, .gas.on')) e.scrollIntoView({ block: 'nearest', inline: 'center' })
    this.pads()
  }
  // Tells the camera how much of the window is covered.
  pads() {
    const p = this.game.world.camera.pad, w = innerWidth, h = innerHeight, tall = h > w, dock = this.dockEl.getBoundingClientRect().height
    p.bottom = Math.min(h * .45, dock + 8); p.top = tall ? Math.min(h * .25, this.tillEl.getBoundingClientRect().bottom) : 20
    p.left = 0; p.right = this.panel === 'tools' && !tall && w > 900 ? 400 : 0
    if (this.panel === 'tools' && tall) p.bottom = h * .5
  }
  // The same picture in the same gas is one pile, and the cleanest of them goes up first.
  piles() {
    const c = this.game.city, list = new Map()
    for (let i = 0; i < K.RACK; i++) {
      const s = c.rack[i]
      if (!s.on) continue
      const key = `${s.gas} ${s.shape || [...c.stroke(K.HOOKS + i).slice(0, 24)].map(v => v.toFixed(2))}`
      list.has(key) ? list.get(key).push(i) : list.set(key, [i])
    }
    return [...list.values()].map(all => ({ all, i: all.reduce((a, b) => c.rack[b].clean > c.rack[a].clean ? b : a) }))
  }
  nextPattern(d) { const b = this.game.bending, l = [...b.signatures().map(k => COPY + k), -1, ...b.patterns()]; b.choose(l[(l.indexOf(b.shape) + d + l.length) % l.length]); this.game.sound.play('tick') }
  nextGas(d) { const b = this.game.bending, l = gases.map((_, i) => i).filter(i => this.game.city.call('can_fill', i)); if (l.length > 1) b.fill(l[(l.indexOf(b.gas) + d + l.length) % l.length]) }
  rack(i) { const o = this.game.outside, c = this.game.city; if (!c.rack[i]?.on) return; o.hand === i ? o.clear() : o.take(i); this.game.sound.play('tick'); this.stale = true }

  // ---- a sign, a shop or an empty bracket
  card(h) {
    const c = this.game.city, el = this.cardEl
    this.pickHook = h; this.hide(el, h < 0)
    if (h < 0) { el.innerHTML = ''; this.cardKey = ''; return }
    const k = c.hooks[h], s = c.signs[h], key = document.activeElement?.closest?.('.card') && document.activeElement.dataset.f
    let html = ''
    const place = k.kind === K.POST ? 'Signpost' : k.kind === K.THEATRE ? 'Theatre' : k.kind === K.BOARD ? 'Halcyon board' : k.level ? `${trades[k.trade] ?? 'Shop'}, ${levels[k.level]}` : 'Shut for eleven years'
    const seats = k.kind === K.VENUE && k.level ? `<p>${k.inside} of ${c.call('seats', h)} seats taken${k.waiting ? `, ${k.waiting} at the door` : ''}</p>` : k.kind === K.VENUE ? `<p>${c.has(K.OIL) ? 'One person' : 'Three people'} at the door will open it.</p>` : k.kind === K.THEATRE ? '<p>A full house comes out all at once. Have something close by.</p>' : ''
    if (k.kind === K.BOARD && k.grip > 0) html = `<h3>${place}</h3><p>It holds people still, and they spend nothing. ${Math.round(k.grip * 100)}% grip.</p><p>Two bright signs within five tiles wear it down. Then the bracket is yours.</p>`
    else if (s.on) {
      const name = s.shape ? shapes[s.shape - 1] : 'Your own shape', can = gases.map((q, i) => c.call('can_fill', i) ? `<button class="dot${s.gas === i ? ' on' : ''}" style="--c:${q.color}" data-do="cgas" data-n="${i}" data-f="cg${i}" aria-label="${q.name}: ${q.says}" aria-pressed="${s.gas === i}"></button>` : '').join('')
      const cost = c.call('refill_cost'), chase = this.game.world.chain(c, h), where = chase.indexOf(h), next = s.link ? s.link - 1 : -1
      const joined = chase.length > 1 ? `<p>${['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth'][where] ?? `Number ${where + 1}`} of ${chase.length} in a chase.${next >= 0 ? ` It sends people on to the ${this.nameOf(next)}.` : ' People stop running here.'}</p>` : ''
      const room = c.call('habit', K.FITTINGS) && k.kind === K.VENUE && k.level >= 2 ? `<div class="row" role="group" aria-label="Fit it out as"><span>Fit out</span>${fits.map((f, i) => `<button class="step${k.fit === i + 1 ? ' on' : ''}" data-do="fit" data-n="${i + 1}" data-f="ft${i}" aria-pressed="${k.fit === i + 1}" ${k.fit !== i + 1 && c.coins < c.call('fit_cost') ? 'aria-disabled="true"' : ''}>${svg(i ? ui.lounge : ui.counter)}${f.name}</button>`).join('')}</div><p class="small">${k.fit ? fits[k.fit - 1].says : `A counter is quick and cheap. A lounge is slow, and pays. ${money(c.call('fit_cost'))} either way.`}</p>` : ''
      html = `<h3 style="--c:${colourOf(s.gas)}">${outline(c.stroke(h))}<span>${name} in ${gases[s.gas].name}<small>${place}</small></span></h3>${seats}
        <p>${Math.round(s.clean * 100)}% clean · pull ${s.lure.toFixed(0)} · seen from ${s.reach.toFixed(0)} tiles · ${Math.round(s.watts)} W</p>${joined}
        <div class="row" role="group" aria-label="Gas"><span>Gas${cost ? ` · ${money(cost)}` : ''}</span>${can}</div>
        <div class="row" role="group" aria-label="Brightness"><span>Bright</span>${[0, 1, 2].map(v => v < 2 || c.has(K.TAP) ? `<button class="step${s.bright === v ? ' on' : ''}" data-do="cbright" data-n="${v}" data-f="cb${v}" aria-pressed="${s.bright === v}">${['Dim', 'Normal', 'Bright'][v]}</button>` : '').join('')}</div>${room}
        <div class="acts"><button data-do="cmove" data-n="${h}" data-f="cm">${svg(ui.move)}Move</button>${c.has(K.RELAY) ? `<button data-do="clink" data-n="${h}" data-f="cl">${svg(ui.link)}${s.link ? 'Joined' : 'Join'}</button>` : ''}<button data-do="cbend" data-n="${h}" data-f="cn">${svg(ui.bend)}Replace</button><button data-do="cdrop" data-n="${h}" data-f="cd">${svg(ui.bin)}Take down</button>${this.verbs(h, chase.length)}</div>`
    } else {
      const on = this.piles().map(({ i }) => `<button class="slot" style="--c:${colourOf(c.rack[i].gas)}" data-do="chang" data-n="${h}" data-s="${i}" data-f="ch${i}" aria-label="Hang ${c.rack[i].shape ? shapes[c.rack[i].shape - 1] : 'your own shape'} here">${outline(c.stroke(K.HOOKS + i))}</button>`).join('')
      const g = c.call('missing_gas', h), want = c.want_hook === h + 1
      html = `<h3><span>Empty bracket<small>${place}</small></span></h3>${want ? `<p>They’re asking for a ${shapes[c.want_shape].toLowerCase()} in ${gases[c.want_gas].name.toLowerCase()}.</p>` : `<p>People passing here want <b style="color:${colourOf(g)}">${gases[g].name.toLowerCase()}</b>: ${gases[g].says}.</p>`}${on ? `<div class="row"><span>Hang</span>${on}</div>` : ''}<div class="acts"><button data-do="cbend" data-n="${h}" data-f="cn">${svg(ui.bend)}Bend one for here</button>${this.verbs(h, 0)}</div>`
    }
    html += `<button class="x" data-do="done" data-f="cx" aria-label="Close">${svg(ui.close)}</button>`
    if (html === this.cardKey) return
    this.cardKey = html; el.innerHTML = html
    // The crew can take the very sign being chosen: the choice then falls to the next button, never to the street behind.
    if (key) (el.querySelector(`[data-f="${key}"]`) ?? el.querySelector('button'))?.focus()
    else if (['keys', 'pad'].includes(this.game.device)) el.querySelector('button')?.focus()
  }
  nameOf(h) { const s = this.game.city.signs[h]; return `${s.shape ? shapes[s.shape - 1].toLowerCase() : 'sign you drew'} in ${gases[s.gas].name.toLowerCase()}` }
  // What the street has learnt to do at a sign.
  verbs(h, chase) {
    const c = this.game.city, here = c.busker === c.hooks[h].tile + 1
    let out = c.call('habit', K.BUSKERS) ? `<button data-do="busker" data-n="${h}" data-f="vb" ${here ? 'disabled' : ''}>${svg(ui.busker)}${here ? 'Busker’s here' : 'Busker here'}</button>` : ''
    if (chase > 1 && c.call('habit', K.PARADES)) out += `<button data-do="parade" data-n="${h}" data-f="vp" ${c.parade_rest > 0 || chase < 3 ? 'aria-disabled="true"' : ''}>${svg(ui.parade)}${c.parade_rest > 0 ? `Parade in ${Math.ceil(c.parade_rest / 5) * 5} s` : 'Parade'}</button>`
    return out
  }
  busker(h) { const g = this.game; if (g.city.call('busker', h)) { g.sound.play('fiddle', { hook: h }); g.outside.clear() } this.stale = true }
  parade(h) {
    const g = this.game, got = g.city.call('parade', h)
    if (got === 1) g.outside.clear(); else { g.sound.play('no'); if (refusals[got]) this.toast(refusals[got]) }
    this.stale = true
  }
  fit(h, kind) {
    const g = this.game, got = g.city.call('fit', h, kind)
    if (got === 2) { g.sound.play('no'); this.toast(`Fitting out a shop costs ${money(g.city.call('fit_cost'))}.`) } else if (got === 1) { g.sound.play('fit', { hook: h }); g.world.glitterAt(h) }
    this.stale = true
  }
  regas(h, gas) {
    const g = this.game, got = g.city.call('refill', h, gas)
    if (got === 1) { g.sound.play('gas'); g.world.strike(h); g.sound.play('strike', { hook: h, gas, gain: .5 }) } else if (got === 2) { g.sound.play('no'); this.toast(`Refilling costs ${money(g.city.call('refill_cost'))}.`) }
    this.card(h)
  }

  // ---- panels
  modal() { return this.panel === 'menu' || innerWidth < 900 }
  toggle(p) { this.panel === p ? this.close() : this.open(p) }
  open(p) {
    const g = this.game
    if (g.photo || (p === 'tools' && g.city.mode === 1)) return
    if (g.where === 'bench' && p === 'tools') { if (g.bending.state !== 'idle') return; g.go('street') }
    if (g.bending.state === 'bending') g.bending.reset()
    g.outside.clear(); this.panel = p; this.sure = false; document.body.dataset.panel = p
    this.hide(this.toolsEl, p !== 'tools'); this.hide(this.menuEl, p !== 'menu')
    this.back = document.activeElement
    if (p === 'tools' && this.chosen < 0) this.suggest()
    g.sound.play('drawer'); this.draw(true); this.stale = true; this.pads()
    const el = p === 'tools' ? this.toolsEl : this.menuEl
    if (g.device === 'keys' || g.device === 'pad') (el.querySelector('.peg.on, .on, button') ?? el).focus()
  }
  close() { if (!this.panel) return; if (this.page === 'credits') { this.page = 'settings'; this.game.world.finale.release() } this.panel = null; document.body.dataset.panel = ''; this.hide(this.toolsEl, true); this.hide(this.menuEl, true); this.game.sound.play('drawer', { rate: .85 }); this.stale = true; this.pads(); if (this.game.device === 'keys' || this.game.device === 'pad') document.activeElement?.blur?.() }
  // Opens the board at the thing most worth having next.
  suggest() {
    const c = this.game.city, list = [...Array(K.TOOLS).keys()].map(i => ({ i, s: c.call('tool_state', i), p: c.pure('tool_price', i) })).filter(t => t.s === 0 || t.s === 2).sort((a, b) => a.p - b.p)
    const need = c.mode === 0 && !c.ready && c.call('ask_kind', c.step) === 5 ? c.call('ask_count', c.step) : -1, best = list.find(t => t.i === need) ?? list[0]
    if (best) { this.tab = drawerOf(best.i); this.chosen = best.i }
  }
  turn(d) {
    if (this.panel === 'tools') { const n = this.tabs().length; this.tab = (this.tab + d + n) % n; this.chosen = -1; this.draw(true); this.toolsEl.querySelector('.peg, .rank, .plan')?.focus() }
    else if (this.panel === 'menu') { const l = this.pages().map(p => p[0]); this.page = l[(l.indexOf(this.page) + d + l.length) % l.length]; this.draw(true); this.menuEl.querySelector('.tabs .on')?.focus() }
    else if (this.game.where === 'bench') this.nextGas(d)
    else { const l = this.piles().map(p => p.i); if (l.length) this.rack(l[(l.indexOf(this.game.outside.hand) + d + l.length) % l.length]) }
  }
  tabs() { const t = drawers.map(d => ({ name: d.name, icon: ui.drawers[d.name] })); if (this.game.city.furthest > 0) t.push({ name: 'Stock', icon: ui.ranks }, { name: 'Regulars', icon: ui.charter }); return t }
  draw(force) {
    const el = this.panel === 'tools' ? this.toolsEl : this.menuEl, key = document.activeElement && el.contains(document.activeElement) ? document.activeElement.dataset.f : null, at = el.querySelector('.scroll')?.scrollTop ?? 0
    const html = this.panel === 'tools' ? this.drawTools() : this.page === 'credits' ? this.drawCredits() : this.drawMenu()
    this.menuEl.classList.toggle('credits', this.page === 'credits')
    if (!force && html === this.lastHtml) return
    if (!force && this.panel === 'menu') return
    this.lastHtml = html; el.innerHTML = html
    const s = el.querySelector('.scroll'); if (s) s.scrollTop = at
    if (key) (el.querySelector(`[data-f="${key}"]:not([disabled])`) ?? el.querySelector('.peg.on') ?? el.querySelector('button'))?.focus({ preventScroll: true })
  }
  drawTools() {
    const c = this.game.city, tabs = this.tabs(), ready = tabs.map(() => false)
    for (let i = 0; i < K.TOOLS; i++) if (c.call('tool_state', i) === 0) ready[drawerOf(i)] = true
    let html = `<div class="tabs" role="tablist">${tabs.map((t, i) => `<button role="tab" aria-selected="${i === this.tab}" class="${i === this.tab ? 'on' : ''}${ready[i] ? ' hot' : ''}" data-do="tab" data-n="${i}" data-f="t${i}">${svg(t.icon)}<b>${t.name}</b></button>`).join('')}</div><button class="x" data-do="close" data-f="x" aria-label="Close">${svg(ui.close)}</button>`
    if (this.tab < drawers.length) {
      html += `<p class="line">${drawers[this.tab].line}</p><div class="scroll board">`
      const peg = i => {
        const s = c.call('tool_state', i), t = tools[i], later = s === 5
        return `<button class="peg s${s}${this.chosen === i ? ' on' : ''}" data-do="tool" data-n="${i}" data-f="k${i}">${svg(iconOf(t.key))}<b>${later ? '?' : t.name}</b><small>${s === 1 ? 'Yours' : later ? places[c.pure('tool_opens', i)].name : s === 3 ? 'Not yet' : s === 4 ? 'Swap, free' : money(c.pure('tool_price', i))}</small></button>`
      }
      const done = new Set()
      for (let i = this.tab * 12; i < this.tab * 12 + 12; i++) {
        const n = c.pure('tool_peg', i)
        if (!n) { html += peg(i); continue }
        if (done.has(n)) continue
        done.add(n)
        const set = this.rivals(i)
        html += `<div class="either n${set.length}" role="group" aria-label="One of these, swapped for free">${set.map(peg).join('<i>or</i>')}</div>`
      }
      html += '</div>' + this.ticket()
    } else if (this.tab === drawers.length) {
      html += `<p class="line">Bought again and again</p><div class="scroll list">${ranks.map((r, i) => { const p = c.call('rank_price', i), f = this.changes(a => { a.ranks[i]++ }); return `<button class="rank${c.coins >= p ? ' can' : ''}" data-do="rank" data-n="${i}" data-f="rk${i}"><b>${r.name}</b> <em>×${c.ranks[i]}</em><span>${r.note}</span>${f}<i>${money(p)}</i></button>` }).join('')}</div>`
    } else html += this.plans()
    return html
  }
  // What a purchase would do to the numbers on this street, tried on a copy of the city.
  changes(edit) {
    const c = this.game.city, ids = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]
    const got = c.figures(ids, (at, a) => {
      const field = name => { const o = c.offset(name) / 8; return new Proxy({}, { get: (_, i) => Number(a[o + Number(i)]), set: (_, i, v) => { a[o + Number(i)] = BigInt(v); return true } }) }
      edit({ tools: field('tools'), ranks: field('ranks'), charter: field('charter') })
      c.wasm.game_rewire(at)
    }).filter(f => Math.abs(f.after - f.before) > Math.max(.004, Math.abs(f.before) * .006)).slice(0, 3)
    return got.length ? `<span class="fig">${got.map(f => { const [n, say] = figures[f.id]; const a = say(f.before), b = say(f.after); return a === b ? '' : `<span>${n} <s>${a}</s> → <strong>${b}</strong></span>` }).join('')}</span>` : ''
  }
  ticket() {
    const c = this.game.city, i = this.chosen
    if (i < 0 || drawerOf(i) !== this.tab) return '<div class="ticket none"><p>Pick something off the board to see what it does.</p></div>'
    const t = tools[i], s = c.call('tool_state', i), p = c.pure('tool_price', i), needs = c.pure('tool_needs', i), rival = c.call('peg_rival', i), set = this.rivals(i).filter(k => k !== i)
    if (s === 5) return `<div class="ticket"><h3>Later</h3><p>This one goes on sale in ${places[c.pure('tool_opens', i)].name}.</p></div>`
    const wait = s === 2 && c.income > 0 ? (p - c.coins) / c.income : 0
    const act = s === 0 ? `<button class="buy" data-do="buy" data-n="${i}" data-f="buy">Buy<b>${money(p)}</b></button>` : s === 2 ? `<button class="buy" disabled data-f="buy">${money(p)}<b>${wait ? `about ${time(wait)}` : 'not yet'}</b></button>` : s === 3 ? `<p class="need">Needs ${tools[needs].name} first.</p>` : s === 4 ? `<button class="buy" data-do="swap" data-n="${i}" data-f="buy">Hang it instead of ${tools[rival].name}<b>free</b></button>` : this.owned(i)
    return `<div class="ticket s${s}">${svg(iconOf(t.key))}<h3>${t.name}</h3><p>${t.note}${set.length && s !== 1 && s !== 4 ? ` <em>Shares a peg with ${set.map(k => tools[k].name).join(' and ')}. Swap whenever you like.</em>` : ''}</p>${s === 0 || s === 2 || s === 4 ? this.changes(a => { a.tools[i] = 1; if (s === 4) a.tools[rival] = 0 }) : ''}${act}</div>`
  }
  rivals(i) { const c = this.game.city, n = c.pure('tool_peg', i); return n ? tools.map((_, k) => k).filter(k => c.pure('tool_peg', k) === n) : [i] }
  owned(i) {
    const c = this.game.city
    if (i === K.ARM) return `<p class="need"><button data-do="arm" data-f="buy" class="step on">${c.arm_on ? 'Running. Rest it' : 'Resting. Start it'}</button></p>`
    if (i === K.LADDER) return `<p class="need"><button data-do="crew" data-f="buy" class="step on">${c.crew_on ? 'Working. Send them for tea' : 'At tea. Call them back'}</button></p>`
    const set = this.rivals(i).filter(k => k !== i)
    return `<p class="need">On the wall, and working.${set.length ? ` ${set.map(k => tools[k].name).join(' or ')} can have the peg for nothing.` : ''}</p>`
  }
  plans() {
    const c = this.game.city
    let html = `<p class="line">${c.regulars} regulars know your name. ${c.build ? 'Changing your mind is free.' : 'What kind of street will it be?'}</p><div class="scroll plans"><div class="picks">${branches.map((b, i) => `<button class="plan${c.build === i + 1 ? ' on' : ''}" data-do="plan" data-n="${i + 1}" data-f="b${i}" aria-pressed="${c.build === i + 1}"><b>${b.name}</b><span>${b.line}</span></button>`).join('')}</div>`
    if (c.build) for (let n = 0; n < 8; n++) { const k = (c.build - 1) * 8 + n, s = c.call('node_state', c.build, n), t = charter[k]; html += `<button class="node s${s}" data-do="node" data-n="${n}" data-f="n${n}" ${s === 0 ? '' : 'aria-disabled="true"'}><b>${t.name}</b><span>${t.note}</span><i>${s === 1 ? 'Yours' : `${c.pure('node_price', n)} regulars`}</i></button>` }
    return html + '</div>'
  }
  pick(i, el) {
    const c = this.game.city
    if (this.chosen === i && c.call('tool_state', i) === 0) return this.buy(i)
    this.chosen = i; this.game.sound.play('tick'); this.draw(true)
    if ((this.game.device === 'keys' || this.game.device === 'pad') && c.call('tool_state', i) === 0) this.toolsEl.querySelector('.buy')?.focus()
  }
  buy(i) {
    const g = this.game, c = g.city
    if (c.call('buy', i) !== 1) { g.sound.play('no'); return }
    g.sound.play('buy'); this.flash = i; g.bought(i)
    this.draw(true); this.stale = true
    const peg = this.toolsEl.querySelector(`[data-f="k${i}"]`); peg?.classList.add('new')
    if (g.device === 'keys' || g.device === 'pad') peg?.focus()
    // On a small screen the board gets out of the way, so what was bought can be seen working.
    if (innerWidth < 700 || innerHeight < 500) setTimeout(() => { if (this.panel === 'tools' && this.chosen === i) this.close() }, 650)
  }
  swap(i) {
    const g = this.game
    if (g.city.call('swap', i) !== 1) { g.sound.play('no'); return }
    g.sound.play('buy'); g.bought(i); this.draw(true); this.stale = true
    this.toolsEl.querySelector(`[data-f="k${i}"]`)?.classList.add('new')
  }

  pages() { const p = [['settings', 'Settings'], ['help', 'How to'], ['radio', 'Radio'], ['save', 'Save'], ['about', 'About']]; if (this.game.city.won) p.unshift(['nights', 'Nights']); return p }
  drawMenu() {
    const g = this.game, c = g.city, s = g.settings
    const slide = (k, n) => `<label class="set"><span>${n}</span><input type="range" min="0" max="1" step=".05" value="${s[k]}" data-set="${k}" data-f="s-${k}"></label>`, flip = (k, n, note = '') => `<label class="set"><span>${n}${note ? `<small>${note}</small>` : ''}</span><input type="checkbox" ${s[k] ? 'checked' : ''} data-set="${k}" data-f="s-${k}"></label>`
    const choice = (k, n, list) => `<label class="set"><span>${n}</span><select data-set="${k}" data-f="s-${k}">${list.map(([v, t]) => `<option value="${v}" ${s[k] === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`
    let html = `<h2>Open Late</h2><button class="x" data-do="close" data-f="x" aria-label="Close">${svg(ui.close)}</button><div class="tabs words" role="tablist">${this.pages().map(([k, n]) => `<button role="tab" aria-selected="${this.page === k}" class="${this.page === k ? 'on' : ''}" data-do="page" data-p="${k}" data-f="pg-${k}">${n}</button>`).join('')}</div><div class="scroll"${this.page === 'help' ? ' tabindex="0" role="region" aria-label="How to play"' : ''}>`
    if (this.page === 'settings') html += slide('music', 'Music') + slide('effects', 'Effects') + slide('voice', 'Voices') + flip('muted', 'Mute everything') + flip('captions', 'Captions')
      + choice('bend', 'Bending', [['hand', 'By hand'], ['guide', 'Guided: press on the beat']]) + flip('easy', 'Easy bends', 'A guided bend is clean even if you miss the beat.') + flip('wants', 'Pictures over heads', 'A bowl, a star or a moon for what each person wants.')
      + flip('motion', 'Camera and screen motion') + flip('steady', 'Steady lights', 'Signs fade up instead of flickering, and chases hold still.') + flip('contrast', 'High contrast panels') + flip('big', 'Larger text') + choice('quality', 'Picture', [['auto', `Automatic (${g.tier})`], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High']])
    if (this.page === 'help') html += `<h3>What to do</h3><p>Bend a tube, throw the switch, hang it. People walk towards light they like, spend when they get there, and look for the next thing.</p><ul class="wants"><li style="--c:${gases[0].color}">Neon feeds the hungry</li><li style="--c:${gases[1].color}">Gold gets them dancing</li><li style="--c:${gases[2].color}">Argon gives them a rest</li></ul><p>All three in one walk is a full night. Those people come back with you to the next street.</p><p>Every sign draws power. Watch the bar at the top.</p>
      <h3>Keys</h3><dl><dt>Arrows, WASD</dt><dd>choose</dd><dt>Enter, Space</dt><dd>do it, bend on the beat</dd><dt>Esc</dt><dd>back</dd><dt>B</dt><dd>bench or street</dd><dt>T</dt><dd>tool board</dd><dt>Q, E</dt><dd>next tab, gas or sign</dd><dt>1 to 7</dt><dd>gas at the bench, rack in the street</dd><dt>+ and −</dt><dd>zoom</dd><dt>R</dt><dd>bridge</dd><dt>F</dt><dd>choose the fuse</dd><dt>N</dt><dd>the gold button, when there is one</dd><dt>P</dt><dd>photo</dd><dt>M</dt><dd>mute</dd></dl>
      <h3>Controller</h3><dl><dt>Stick, D-pad</dt><dd>choose</dd><dt>Bottom button</dt><dd>do it, bend on the beat</dd><dt>Right button</dt><dd>back</dd><dt>Left button</dt><dd>bench or street</dd><dt>Top button</dt><dd>tool board</dd><dt>Bumpers</dt><dd>next tab, gas or sign</dd><dt>Triggers</dt><dd>zoom</dd><dt>Right stick</dt><dd>look around, press for the bridge</dd><dt>Left stick, pressed</dt><dd>choose the fuse</dd><dt>Start</dt><dd>menu</dd></dl>`
    if (this.page === 'radio') html += (g.radio.log.length ? `<ol class="log">${[...g.radio.log].reverse().map(k => `<li><button data-do="play" data-p="${k}" data-f="l-${k}" aria-label="Play again">${svg(ui.radio)}</button><p><b>${people[lines[k][0]]}</b>${lines[k][1]}</p></li>`).join('')}</ol>` : '<p>Nothing yet.</p>')
    if (this.page === 'save') html += `<p>The street is saved in this browser every few seconds.${g.saves.broken ? ' <strong>This browser won’t let it be, so copy your save before you close the tab.</strong>' : ''}</p><div class="acts"><button data-do="export" data-f="ex">Download save</button><button data-do="copy" data-f="cp">Copy as text</button></div><label class="paste">Bring one back<textarea rows="3" spellcheck="false" aria-label="Paste a save here"></textarea></label><div class="acts"><button data-do="import" data-f="im">Load pasted save</button></div><hr><div class="acts"><button data-do="reset" data-f="rs">Start from nothing</button></div>`
    if (this.page === 'about') html += `<p><b>Open Late</b> is free, with no adverts, no sign-in and nothing watching you.</p><p>The city is simulated in <a href="https://blood-lang.org" target="_blank" rel="noopener">Blood</a>, compiled to WebAssembly.</p><p>Pictures, music, voices and much of the code were made with AI tools. The credits say which.</p><div class="acts"><a href="${SOURCE}" target="_blank" rel="noopener" data-f="a1">Source</a><a href="../" data-f="a2">Home page</a><a href="${COFFEE}" target="_blank" rel="noopener" data-f="a3">Buy me a coffee</a></div>`
    if (this.page === 'nights') html += `<p>${c.regulars_ever} regulars so far. ${bits(c.medals)} of 6 nights lit.</p><label class="set"><span>Night number<small>Same number, same street, for anyone.</small></span><input name="number" type="number" min="1" max="9999" value="${this.number ??= 1 + new Date().getDate() * 31 % 997}" data-f="num"></label>${nights.map((n, i) => `<button class="node s${c.medals & 1 << i ? 1 : 0}" data-do="night" data-n="${i}" data-f="ni${i}"><b>${n.name}</b><span>${n.rule}</span><i>${c.medals & 1 << i ? 'Lit' : `${c.pure('night_goal', i)} full nights`}</i></button>`).join('')}<h3>Go back to</h3><div class="acts">${places.map((p, i) => `<button data-do="visit" data-n="${i}" data-f="vi${i}">${p.name}</button>`).join('')}</div>`
    return html + '</div>'
  }
  // The end: the first shape they ever bent, what came of it, and who made it.
  drawCredits() {
    const c = this.game.city, n = v => Number(v).toLocaleString('en-GB'), first = c.stamps[0]
    return `<h2>Open Late</h2><button class="x" data-do="close" data-f="x" aria-label="Close">${svg(ui.close)}</button><div class="scroll"><div class="first" style="--c:${colourOf(first.gas)}">${outline(c.stroke(K.HOOKS + K.RACK))}</div><p class="lead">You drew this on the first night. ${n(c.nights_ever)} full nights later, everybody on this side of the water has seen it, and most of the other side.</p>
      ${credits.map(([h, list]) => `<h3>${h}</h3>${list.map(t => `<p>${t}</p>`).join('')}`).join('')}<p class="lead">Thank you for staying up.</p></div>
      <div class="acts"><button class="yes" data-do="close" data-f="cs">Stay for the morning</button><button data-do="page" data-p="nights" data-f="cn">Light another street</button><a href="${COFFEE}" target="_blank" rel="noopener" data-f="cc">Buy me a coffee</a></div>`
  }
  exportSave(copy) {
    const text = this.game.saves.export()
    if (copy) { navigator.clipboard?.writeText(text).then(() => this.toast('Copied.'), () => { this.menuEl.querySelector('textarea').value = text; this.toast('Copy it from the box.') }); return }
    const a = $(`<a download="open-late-save.txt"></a>`); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }
  importSave() {
    const g = this.game, text = this.menuEl.querySelector('textarea').value
    if (!text.trim()) return this.toast('Paste a save first.')
    if (g.saves.import(text)) { g.arrive(true); g.saves.keep(); this.close(); this.toast('That’s your street.') } else { g.sound.play('no'); this.toast('That isn’t a whole save. Nothing has changed.') }
  }
  // Moves focus through whatever is open, the way it looks.
  focused() { const a = document.activeElement; return a && a !== document.body && this.root.contains(a) && !a.closest('.dock') || (a?.closest?.('.dock') && this.game.device !== 'mouse' && this.game.device !== 'touch') }
  focusable() {
    const area = this.panel ? (this.panel === 'tools' ? this.toolsEl : this.menuEl) : this.pickHook >= 0 ? this.cardEl : this.root
    return [...area.querySelectorAll('button:not([disabled]), a[href], input, select, textarea')].filter(e => e.offsetParent && !e.closest('[inert]'))
  }
  // Into the strip at the top or the bottom, from the street.
  enter(dy) {
    const e = dy < 0 ? (this.el.movebtn.offsetParent ? this.el.movebtn : this.tillEl) : this.dockEl.querySelector('.main')
    if (e) { e.focus(); this.game.sound.play('tick', { gain: .5 }) }
  }
  toward(all, a, dx, dy) {
    const r = a.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2
    let best = null, cost = 1e9
    for (const e of all) {
      if (e === a) continue
      const q = e.getBoundingClientRect(), px = dx ? Math.max(q.left, Math.min(x, q.right)) : Math.max(q.left, Math.min(x, q.right)), cx = q.left + q.width / 2, cy = q.top + q.height / 2
      const along = dx ? (cx - x) * dx : (cy - y) * dy, off = dx ? Math.max(0, Math.abs(cy - y) - q.height / 2) : Math.abs(px - x)
      if (along < 3) continue
      const k = along + off * 3; if (k < cost) { cost = k; best = e }
    }
    return best
  }
  focus(dx, dy) {
    const all = this.focusable(), a = document.activeElement, page = this.panel && this.panel !== 'tools' ? this.menuEl.querySelector('.scroll') : null
    // Words with nothing to press in them still have to be read: arrows turn the page.
    if (page && dy && (a === page || !page.contains(a))) {
      const next = all.includes(a) ? this.toward(all, a, dx, dy) : null, room = dy > 0 ? page.scrollHeight - page.clientHeight - page.scrollTop > 2 : page.scrollTop > 2
      if (room && (dy < 0 || !next || next.getBoundingClientRect().top > page.getBoundingClientRect().bottom - 20)) return page.scrollBy(0, dy * page.clientHeight * .45)
    }
    if (!all.includes(a)) return all[0]?.focus()
    const best = this.toward(all, a, dx, dy), strip = a.closest('header, .dock')
    // Off the edge of a strip is back in the street.
    if (dy && strip && !this.panel && this.game.where === 'street' && best?.closest('header, .dock') !== strip) return a.blur()
    if (best) { best.focus({ preventScroll: true }); best.scrollIntoView({ block: 'nearest', inline: 'nearest' }); this.game.sound.play('tick', { gain: .5 }) }
    else if (!this.panel && this.pickHook < 0) a.blur()
  }
  // The big gold button, whatever it says just now.
  onward() { const b = this.el.movebtn; if (b.offsetParent && !this.panel) b.click() }

  // ---- words over the picture
  caption(line) { const e = this.radioEl; this.hide(e, !line || !this.game.settings.captions); if (line) { e.dataset.who = line.who; e.querySelector('b').textContent = line.name; e.querySelector('q').textContent = line.text } }
  toast(text) { for (const e of [...this.toastsEl.children]) if (e.textContent === text) e.remove(); const t = $(`<p>${esc(text)}</p>`); this.toastsEl.append(t); while (this.toastsEl.children.length > 2) this.toastsEl.firstChild.remove(); setTimeout(() => t.remove(), 4200) }
  verdict(name, clean) { this.verdictEl.innerHTML = `<b>${name}</b> ${Math.round(clean * 100)}% clean<small>${clean >= .9 ? 'Not a wobble in it.' : clean >= .8 ? 'Good, steady hand.' : clean >= .62 ? 'It’ll light. That’s what counts.' : 'Wonky. People will love it.'}</small>`; this.hide(this.verdictEl, false); this.verdictFor = 3 }
  spend(v) { this.float2 = v }
  mute() { this.game.set('muted', !this.game.settings.muted) }
  setMuted(on) { this.el.mutebtn.innerHTML = svg(on ? ui.mute : ui.sound); this.el.mutebtn.setAttribute('aria-pressed', on) }
  photo(on) { const g = this.game; if (on && (g.where === 'bench' && g.bending.state !== 'idle')) return; if (on) { this.close(); g.outside.clear(); g.go('street') } g.photo = on; document.body.classList.toggle('photo', on); this.stale = true; if (on) this.toast(g.device === 'touch' ? 'Drag and pinch. Tap to come back.' : 'Look around and zoom. Any click or Esc comes back.') }
  curtain(on, title = '', line = '') { const e = this.curtainEl; if (on) { e.querySelector('h1').textContent = title; e.querySelector('p').textContent = line } e.classList.toggle('down', on) }
  // The ring that closes on each bend.
  beatTick() {
    const g = this.game, b = g.bending, e = this.beatEl, on = b.state === 'bending' && b.how === 'guide' && b.beat < K.BENDS
    this.hide(e, !on)
    if (!on) return
    const at = (b.beat + .5) / K.BENDS, o = b.path, i = Math.min(62, Math.floor(at * 63)), t = at * 63 - i, p = g.world.bench.world((o[i * 2] * (1 - t) + o[i * 2 + 2] * t) * 1.9, (o[i * 2 + 1] * (1 - t) + o[i * 2 + 3] * t) * 1.9), [x, y] = g.world.screen(p.x, p.y, p.z)
    e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; e.firstChild.style.transform = `scale(${(1 + Math.max(0, at - b.along) * 14).toFixed(3)})`
  }
  beatHit(ok) { const e = this.beatEl; e.classList.remove('hit', 'miss'); void e.offsetWidth; e.classList.add(ok ? 'hit' : 'miss') }
  // Only so many at once, and never two in one place: the till has the exact sum.
  float(x, y, z, text, color, small) {
    if (this.game.world.finale.holding) return
    if (this.pool.length > 14 || small && this.pool.filter(f => f.small).length >= (innerWidth < 700 ? 4 : 7) || this.game.where !== 'street' || this.game.photo) return
    const [sx, sy] = this.game.world.screen(x, y, z)
    const half = text.length * (small ? 3.7 : 4.5) + 6, long = text.includes(' ')
    if (long && this.pool.filter(f => f.long).length >= (innerWidth < 700 ? 1 : 3) || sx - half < 0 || sx + half > innerWidth || sy < 60 && sx + half > innerWidth - 170) return
    if (this.covered(sx, sy, 20) || this.pool.some(f => Math.abs(f.sx - sx) < Math.max(62, half + f.half) && Math.abs(f.sy - sy) < 34)) return
    const e = $(`<b class="float${small ? ' small' : ''}" style="color:${color}">${text}</b>`); this.floatsEl.append(e); this.pool.push({ e, x, y, z, sx, sy, small, half, long, t: 0 })
  }
  floatsTick(dt) { this.pool = this.pool.filter(f => { f.t += dt; if (f.t > 1.1 || this.game.where === 'bench') { f.e.remove(); return false } const [x, y] = this.game.world.screen(f.x, f.y + f.t * 1.5, f.z); f.e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; f.e.style.opacity = Math.min(1, (1.1 - f.t) * 2.5); return true }) }
  // Whether something of ours is already drawn at this point.
  covered(x, y, room = 0) { if (!this.box || this.boxAge-- <= 0) { this.box = this.root.querySelector('header').getBoundingClientRect(); this.boxAge = 90 } const b = this.box; return x < b.right + room && y < b.bottom + room }
  // Small things pinned to places: a keeper's request, a theatre's clock, a support filling up.
  pinsTick() {
    const g = this.game, c = g.city, want = new Map(), show = g.where === 'street' && !g.photo && c.mode !== 1 && g.world.camera.mix < .3
    if (show) {
      if (c.want_hook) { const s = g.world.spot(c.want_hook - 1); if (s) want.set('want', { p: [s.x, s.H + 1.6, s.z], html: outline(c.outline(c.want_shape)), color: colourOf(c.want_gas), fill: c.want_clock > 0 ? 1 : 1, cls: 'ask' }) }
      for (const s of g.world.street.shops) { const h = c.hooks[s.h]; if (h.kind === K.THEATRE && h.show < 60) want.set('t' + s.h, { p: [s.x, s.H + 1.5, s.z], html: String(Math.ceil(h.show)), color: '#ffcf7a', fill: 1 - Math.min(1, h.show / 40), cls: 'clock' }); if (h.kind === K.BOARD && h.grip > 0 && h.grip < .98) want.set('b' + s.h, { p: [s.x, s.H + 1.5, s.z], html: `${Math.round(h.grip * 100)}%`, color: '#e8f4ff', fill: h.grip, cls: 'clock' }) }
      for (let k = 0; k < c.pylon_count; k++) { const t = Number(c.pylons[k]), q = c.pylon_charge[k] / K.PYLON_FILL; if (q < 1) want.set('p' + k, { p: [(t % K.W + .5) * 6, 5.5, g.world.street.at(Math.floor(t / K.W) + .5)], html: q >= 1 ? svg(ui.star) : `${Math.round(q * 100)}`, color: q >= 1 ? '#ffcf7a' : '#ff9ac0', fill: q, cls: q >= 1 ? 'clock full' : 'clock' }) }
      // A sign nobody stops at, as Halcyon sees it.
      if (c.call('habit', K.LEASES)) { const wait = c.call('lease_wait'); for (const s of g.world.street.shops) { const n = c.signs[s.h]; if (n.on && c.hooks[s.h].kind === K.VENUE && n.idle > wait * .5) want.set('q' + s.h, { p: [s.x, s.H + 2, s.z], html: String(Math.max(0, Math.ceil(wait - n.idle))), color: '#e8f4ff', fill: 1 - n.idle / wait, cls: 'clock quiet' }) } }
      // A crowd close enough to a chase to follow a drum along it.
      if ((this.drums = (this.drums ?? 0) - 1) < 0) { this.drums = 30; this.ready = c.parade_rest > 0 || !c.call('habit', K.PARADES) ? [] : g.world.heads(c).filter(q => q.n >= 3).map(q => ({ h: q.h, crowd: c.call('parade_crowd', q.h) })).filter(q => q.crowd >= 6) }
      for (const q of this.ready ?? []) { const s = g.world.spot(q.h); if (s) want.set('d' + q.h, { p: [s.x, (s.post ? 4.6 : s.sign[1] + 2.1), s.z], html: `${svg(ui.parade)}<b>${q.crowd}</b>`, color: '#ffcf7a', fill: 1, cls: 'ask drum', act: () => this.parade(q.h) }) }
      // The order people run a chase in, while it's being looked at.
      const seen = g.outside.looking
      if (seen >= 0) { const chain = g.world.chain(c, seen); if (chain.length > 1) chain.forEach((h, i) => { const s = g.world.spot(h); if (s) want.set('n' + h, { p: s.sign, html: String(i + 1), color: h === seen ? '#fff' : '#ffcf7a', fill: 1, cls: 'order' }) }) }
      if (c.rules & K.DRAWBRIDGE && c.ferry <= 0 && !c.bridge_up && g.world.street.ferryAt) want.set('ferry', { p: g.world.street.ferryAt, html: svg(iconOf('FERRY_LAMPS')), color: '#8fd0ff', fill: 1, cls: 'ask' })
    }
    for (const [k, e] of this.pins) if (!want.has(k)) { e.remove(); this.pins.delete(k) }
    for (const [k, w] of want) {
      let e = this.pins.get(k)
      if (!e) { e = $(w.act ? '<button class="pin" tabindex="-1"><i></i></button>' : '<span class="pin"><i></i></span>'); if (w.act) e.addEventListener('click', w.act); this.pinsEl.append(e); this.pins.set(k, e) }
      if (e.html_ !== w.html) { e.html_ = w.html; e.firstChild.innerHTML = w.html; e.className = 'pin ' + w.cls; e.style.setProperty('--c', w.color) }
      e.style.setProperty('--f', w.fill.toFixed(2))
      const [x, y] = g.world.screen(...w.p); e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; e.style.visibility = this.covered(x, y - 24, 28) ? 'hidden' : ''
    }
  }
}
const bits = n => { let k = 0; for (; n; n >>= 1) k += n & 1; return k }
