#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
file() { [ -f "$1" ] && [ -r "$1" ] || fail "Cannot read $1"; }
set -C  # refuse to overwrite an existing file
[ "$#" = 1 ] || fail "Supply a file"
file "$1"
wc -l < "$1"
