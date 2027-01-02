#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
[ "$#" = 1 ] || fail "Quote one ASCII string"
case "$1" in *[![:print:]]*) fail "Use printable ASCII";; esac
rest=$1
reverse=''
while [ -n "$rest" ]; do
    tail=${rest#?}
    reverse="${rest%"$tail"}$reverse"
    rest=$tail
done
if [ "$1" = "$reverse" ]; then echo Palindrome; else echo "Not a palindrome"; fi
