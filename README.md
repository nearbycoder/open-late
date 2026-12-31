# Open Late

**Bend the light. Bring them back.**

[Play it](https://nearbycoder.github.io/open-late/play/) · [Site and trailer](https://nearbycoder.github.io/open-late/) · [Buy me a coffee](https://buymeacoffee.com/nearbycoder)

![A crowd under umbrellas walks towards blue and gold neon on a wet street](docs/media/cover.jpg)

Harrow Street has been dark for eleven years. You find a torch, some glass and one good
bracket. Bend a tube over the flame in a single stroke, throw the switch, and whatever your
hand drew is the sign. Then people come round the corner to see what it is.

It's an incremental game about routing crowds with neon. Red brings the hungry, gold gets
people dancing, blue lets them sit down. Signs join into chases, chases feed trams, trams feed
the docks, and the grid you were told had failed turns out to have been waiting for feet.

- Eight districts, 96 tools, 24 charter nodes and 5 stock ranks, and every one is checked to do what it says
- Three ways to run a street: a few enormous signs, long running chases, or a thick neighbourhood of small ones
- An ending, then seeded streets and six kinds of night to light them in
- Mouse, touch, keyboard or gamepad, each on its own from the first sign to the credits
- Captions, steady lights, less movement, easier bends, bigger text and more contrast
- No adverts. No accounts, cookies or player tracking. This website counts visitors, page views and play clicks anonymously. Your street is saved in your browser, and you can take it with you

## Controls

| | Bend | Choose | Look around |
| --- | --- | --- | --- |
| Touch | Drag along the chalk, or tap to be guided | Tap | Drag and pinch |
| Mouse | Drag, or click once and follow | Click | Drag and scroll |
| Keys | Enter, then again on each beat | Arrows and Enter, B bench, T tools, N onward | + and − |
| Gamepad | Bottom button, on each beat | Stick or D-pad | Right stick and triggers |

## Running it

The built game is in `docs/`, so any static server will do:

```sh
npm install
npm start          # http://127.0.0.1:4617
```

To rebuild it you need Node 22 or newer, Blood 0.0.28, and an LLVM whose clang and `wasm-ld` know
WebAssembly (`brew install llvm lld` on a Mac). `tools/blood.sh` uses the `blood` on
your path and stops if it's another version.

```sh
npm run build      # the simulation to docs/play/game.wasm, then the pages
npm test           # Blood's own tests, the rules, every upgrade, five whole campaigns
npm run lint
```

`npm test` plays the campaign as five different people (a hoarder of big signs, a chaser, a
neighbour, somebody who does everything by hand, and somebody clumsy who buys at random) and
fails if any of them gets stuck or bored. `tests/browser.mjs` does it on the real page with
real input. With the server running:

```sh
npx playwright install
node tests/browser.mjs mouse current      # or touch, keys, pad; then a style, a seed, a district to stop at
BROWSER=firefox node tests/browser.mjs mouse neighbour
node tests/reload.mjs                     # a save from every part of the story opens to a picture, at every quality
node tests/page.mjs                        # axe, the landing page and links
```

## How it fits together

| | |
| --- | --- |
| `sim/` | The city, in Blood: people, light, glass, money, tools, story, the lot. No imports, one flat record |
| `web/` | What you see and touch. Reads that record out of wasm memory and never decides anything |
| `web/render/` | Lit rain-soaked streets in WebGL2: a light field from the signs, a planar mirror, fog, bloom |
| `web/landing/` | The front page. The wall you draw on is the game's street and the game's people |
| `tools/audio/` | Rebuilds everything in `docs/play/sound` from `studio/sound` |
| `tools/film/` | The trailer: shots, score, edit and captions |
| `studio/` | Recordings and saves the film and sound tools start from |
| `art/` | Concept art, and the paintings the surfaces came from |

Sound: `tools/audio/make.sh`, with Python 3, numpy, scipy, soundfile and ffmpeg.

Trailer, with the server running:

```sh
node tools/film/trailer.mjs shots studio/saves /tmp/shots
python3 tools/film/score.py studio/sound/inst /tmp/shots/score.wav
python3 tools/film/cut.py /tmp/shots studio/sound /tmp/shots/score.wav docs/media
```

## Credits and licence

Code is MIT. Pictures, sound, words and the trailer are CC BY 4.0. Who and what made them is
in [CREDITS.md](CREDITS.md).
