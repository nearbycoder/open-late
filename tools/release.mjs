// Writes docs/release.json, what other pages need to show the game. Run after a build.
import { tools, charter, ranks } from '../web/layout.js'
import { lines, people } from '../web/words.js'
import { existsSync, writeFileSync } from 'node:fs'
const voice = 'start', shots = ['1-bench', '2-harrow', '3-arcade', '4-tramway', '5-docks', '6-paragon'].map(n => `media/shots/${n}.webp`)
const r = {
  title: 'Open Late', slug: 'open-late', series: 'Idle Hands', play: 'play/', repo: 'https://github.com/nearbycoder/open-late', cover: 'media/cover.jpg', screenshots: shots,
  trailer: 'media/trailer-720.mp4', trailerHD: 'media/trailer-1080.mp4', poster: 'media/poster.jpg', captions: 'media/trailer.vtt', transcript: 'media/trailer.txt',
  voice: `play/sound/voice/${voice}.mp3`, voiceText: lines[voice][1], voiceName: people[lines[voice][0]], wasm: 'play/game.wasm',
  upgradeCount: new Set([...tools, ...charter, ...ranks].map(t => t.name)).size, tagline: 'Bend the light. Bring them back.',
}
for (const p of [r.play, r.cover, ...r.screenshots, r.trailer, r.trailerHD, r.poster, r.captions, r.transcript, r.voice, r.wasm]) if (!existsSync(`docs/${p}`)) throw new Error(`docs/${p} is missing`)
writeFileSync('docs/release.json', JSON.stringify(r, null, 2) + '\n'); console.log(r.upgradeCount, 'upgrades;', r.voiceName + ':', r.voiceText)
