#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
file() { [ -f "$1" ] && [ -r "$1" ] || fail "Cannot read $1"; }
set -C  # refuse to overwrite an existing file
[ "$#" -ge 3 ] || fail "Supply output first, then two or more inputs"
dest=$1
shift
for f in "$@"; do file "$f"; done
cat -- "$@" > "$dest"
cat -- "$dest"
