#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
[ "$#" = 1 ] && [ -d "$1" ] || fail "Supply one directory"
largest=-1
# Three patterns include hidden names but skip . and ..
for f in "$1"/* "$1"/.[!.]* "$1"/..?*; do
    [ -f "$f" ] && [ ! -L "$f" ] || continue
    size=$(wc -c < "$f")
    if [ "$size" -gt "$largest" ]; then largest=$size; fi
done
[ "$largest" -ge 0 ] || { echo "No regular files"; exit 0; }
for f in "$1"/* "$1"/.[!.]* "$1"/..?*; do
    [ -f "$f" ] && [ ! -L "$f" ] || continue
    if [ "$(wc -c < "$f")" -eq "$largest" ]; then
        echo "$f ($largest bytes)"
    fi
done
