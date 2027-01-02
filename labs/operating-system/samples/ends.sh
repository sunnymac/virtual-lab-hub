#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
file() { [ -f "$1" ] && [ -r "$1" ] || fail "Cannot read $1"; }
set -C  # refuse to overwrite an existing file
[ "$#" = 2 ] || fail "Supply file and number of lines"
file "$1"
case "$2" in ''|*[!0-9]*|????*) fail "Use 0 to 999";; esac
head -n "$2" < "$1"
echo '---'
tail -n "$2" < "$1"
