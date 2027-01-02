#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
[ "$#" = 1 ] && [ -d "$1" ] || fail "Supply one directory"
count=0
# Three patterns include hidden names but skip . and ..
for f in "$1"/* "$1"/.[!.]* "$1"/..?*; do
    [ -f "$f" ] && [ ! -L "$f" ] || continue
    count=$((count + 1))
done
echo "$count files"
