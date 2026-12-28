# Credits

Open Late is a game by [nearbycoder](https://github.com/nearbycoder), made with AI tools.

| What | How |
| --- | --- |
| Design, story, code, sculpting script, music arrangements | Claude (Anthropic), working in Claude Code |
| Simulation language | [Blood](https://blood-lang.org) 0.0.24 |
| Renderer | [three.js](https://threejs.org) 0.188, MIT |
| Lettering | Barlow and Barlow Condensed by Jeremy Tribby, SIL Open Font License 1.1 |
| Concept art, brick, tar, tin and the other surfaces | OpenAI's image model, through Codex |
| Voices, single instrument notes, sound effects | ElevenLabs, through the Sound tool in Codex |
| Bundling and tests | esbuild, Playwright, axe-core, oxlint |

## The voices

Every voice is synthetic. None was made to sound like a real person. The Night Owl, Dot,
Dot's mother, Abel, Inés, Maud, the Halcyon representative and the skipper are characters.

## The music

The four tunes and the trailer's are original. They're written out as notes in
`tools/audio/tunes.py` and `tools/film/score.py`, and played by a small sampler from single
recorded notes. All of them are built from the same four: D, F, E, A.

## Licences

Code is MIT (see `LICENSE`). Pictures, recordings, music, words, the trailer and the concept
art are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): use them for anything, and
say "Open Late by nearbycoder". The fonts keep their own licence.
