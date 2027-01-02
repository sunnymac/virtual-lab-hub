#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
file() { [ -f "$1" ] && [ -r "$1" ] || fail "Cannot read $1"; }
set -C  # refuse to overwrite an existing file
[ "$#" = 2 ] || fail "Supply file and extension"
file "$1"
case "$2" in ''|*[!a-zA-Z0-9]*) fail "Use a simple extension without a dot";; esac
base=${1##*/}
case "$base" in .*|'') fail "Use a visible file";; *.*) stem=${1%.*};; *) stem=$1;; esac
dest=$stem.$2
[ ! -e "$dest" ] && [ ! -L "$dest" ] || fail "Destination exists"
mv -- "$1" "$dest"
echo "$1 -> $dest"
