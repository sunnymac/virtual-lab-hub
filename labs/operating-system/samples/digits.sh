#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
[ "$#" = 1 ] || fail "Supply one string of digits"
case "$1" in ''|*[!0-9]*) fail "Digits only";; esac
rest=$1
sum=0
while [ -n "$rest" ]; do
    tail=${rest#?}
    digit=${rest%"$tail"}
    sum=$((sum + digit))
    rest=$tail
done
echo "$sum"
