#!/usr/bin/env bash
# Runs the pinned Blood compiler with a cache of its own, outside the checkout.
# Two projects sharing one Blood cache can pick up each other's objects.
set -euo pipefail
cd "$(dirname "$0")/../sim"
BLOOD="${BLOOD:-$HOME/.blood/toolchains/v0.0.28/blood}"
[[ -x "$BLOOD" ]] || BLOOD=$(command -v blood)
"$BLOOD" --version | grep -qF "blood 0.0.28 " || { echo "Open Late needs Blood 0.0.28" >&2; exit 1; }
CACHE="${OPEN_LATE_CACHE:-${XDG_CACHE_HOME:-$HOME/.cache}/open-late-blood}"
mkdir -p "$CACHE/tmp"
export XDG_CACHE_HOME="$CACHE/cache" BLOOD_DB="$CACHE/db" TMPDIR="$CACHE/tmp"
# Apple's clang has no WebAssembly target, so use Homebrew's when it is there.
if [[ -z "${BLOOD_CC:-}" ]]; then
  for c in /opt/homebrew/opt/llvm*/bin/clang; do [[ -x "$c" ]] && export BLOOD_CC="$c"; done
fi
if [[ -z "${BLOOD_WASM_LD:-}" ]]; then
  for l in /opt/homebrew/opt/lld*/bin/wasm-ld; do [[ -x "$l" ]] && export BLOOD_WASM_LD="$l"; done
fi
exec "$BLOOD" "$@"
