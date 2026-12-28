// Bundles the page. The simulation is built separately by build-sim.sh.
import { build } from 'esbuild'
import { copyFileSync, mkdirSync, statSync } from 'node:fs'
const watch = process.argv.includes('--dev')
mkdirSync('docs/play/fonts', { recursive: true })
for (const [from, to] of [['barlow/files/barlow-latin-400-normal', 'barlow-400'], ['barlow/files/barlow-latin-600-normal', 'barlow-600'], ['barlow-condensed/files/barlow-condensed-latin-500-normal', 'condensed-500'], ['barlow-condensed/files/barlow-condensed-latin-700-normal', 'condensed-700']]) copyFileSync(`node_modules/@fontsource/${from}.woff2`, `docs/play/fonts/${to}.woff2`)
await build({ entryPoints: ['web/main.js'], bundle: true, format: 'esm', target: 'es2022', minify: !watch, outfile: 'docs/play/game.js', logLevel: 'warning', legalComments: 'eof' })
await build({ entryPoints: ['web/game.css'], bundle: true, minify: !watch, outfile: 'docs/play/game.css', logLevel: 'warning', external: ['fonts/*'] })
// The landing page runs the same renderer and the same simulation, out of play/.
await build({ entryPoints: ['web/landing/site.js'], bundle: true, format: 'esm', target: 'es2022', minify: !watch, outfile: 'docs/site.js', logLevel: 'warning', legalComments: 'eof' })
await build({ entryPoints: ['web/landing/site.css'], bundle: true, minify: !watch, outfile: 'docs/site.css', logLevel: 'warning', external: ['play/*', 'media/*'] })
copyFileSync('web/landing/index.html', 'docs/index.html')
console.log(`game.js ${(statSync('docs/play/game.js').size / 1024).toFixed(0)} KB`)
