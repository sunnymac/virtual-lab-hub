#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
file() { [ -f "$1" ] && [ -r "$1" ] || fail "Cannot read $1"; }
set -C  # refuse to overwrite an existing file
[ "$#" = 2 ] || fail "Supply two input files"
file "$1"
file "$2"
if cmp -s -- "$1" "$2"; then
    echo Identical
else
    [ "$?" = 1 ] || fail "Comparison failed"
    echo Different
    diff -u -- "$1" "$2" || [ "$?" = 1 ]
fi
