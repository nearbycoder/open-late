#!/bin/sh
# Rebuilds everything in docs/play/sound from recordings. usage: make.sh RECORDINGS [PYTHON]
# RECORDINGS holds inst/, fx/ and voice/ as 48 kHz wav files; see README for what is in them.
set -e; cd "$(dirname "$0")/../.."; PY=${2:-python3}; OUT=docs/play/sound
rm -rf $OUT; mkdir -p $OUT
node --input-type=module -e "import { lines } from './web/words.js'; import { writeFileSync } from 'node:fs'; writeFileSync('$OUT/lines.json', JSON.stringify(lines))"
$PY tools/audio/music.py "$1/inst" $OUT "$1/../mix"
$PY tools/audio/effects.py "$1" $OUT $OUT/lines.json
rm $OUT/lines.json; du -sh $OUT
