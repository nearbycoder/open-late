#!/usr/bin/env bash
# Builds the simulation to WebAssembly and regenerates the bindings the page reads.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=$(mktemp -d "${TMPDIR:-/tmp}/open-late.XXXXXX")
trap 'rm -rf -- "$OUT"' EXIT
tools/blood.sh build sim --emit cdylib --target wasm32-unknown-unknown --release -o "$OUT/game.wasm"
node tools/bindings.mjs "$OUT/game.wasm"
mkdir -p docs/play
install -m 644 "$OUT/game.wasm" docs/play/game.wasm
