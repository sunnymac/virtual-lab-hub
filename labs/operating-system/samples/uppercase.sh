#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
file() { [ -f "$1" ] && [ -r "$1" ] || fail "Cannot read $1"; }
set -C  # refuse to overwrite an existing file
[ "$#" = 2 ] || fail "Supply input and new output"
file "$1"
tr '[:lower:]' '[:upper:]' < "$1" > "$2"
cat -- "$2"
