#!/bin/sh
# Rebuilds everything in docs/play/sound from recordings. usage: make.sh [RECORDINGS] [PYTHON]   (needs numpy, scipy, soundfile, ffmpeg)
# RECORDINGS holds inst/, fx/ and voice/ as 48 kHz flac files, by default the ones in studio/sound.
set -e; cd "$(dirname "$0")/../.."; IN=${1:-studio/sound}; PY=${2:-python3}; OUT=docs/play/sound
rm -rf $OUT; mkdir -p $OUT
node --input-type=module -e "import { lines } from './web/words.js'; import { writeFileSync } from 'node:fs'; writeFileSync('$OUT/lines.json', JSON.stringify(lines))"
$PY tools/audio/music.py "$IN/inst" $OUT
$PY tools/audio/effects.py "$IN" $OUT $OUT/lines.json
rm $OUT/lines.json; du -sh $OUT
