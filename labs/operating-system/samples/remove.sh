#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
file() { [ -f "$1" ] && [ -r "$1" ] || fail "Cannot read $1"; }
set -C  # refuse to overwrite an existing file
[ "$#" = 3 ] && [ -n "$2" ] || fail "Supply input, word, new output"
file "$1"
# Status 1 means an empty selection. Other errors are significant.
grep -Fwv -e "$2" < "$1" > "$3" || [ "$?" = 1 ]
cat -- "$3"
