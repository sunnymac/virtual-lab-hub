#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
integer() {
    case "${1#-}" in ''|*[!0-9]*|0?*) fail "Use integers without leading zeros";; esac
    [ "${#1}" -le 6 ] && [ "$1" -ge -10000 ] && [ "$1" -le 10000 ] || fail "Range -10000 to 10000"
}
echo 'Choose +, -, * or / followed by two integers'
read -r op a b || fail "Enter an operation and two numbers"
integer "$a"
integer "$b"
case "$op" in
    +) echo $((a + b));;
    -) echo $((a - b));;
    '*') echo $((a * b));;
    /) [ "$b" != 0 ] && [ "$b" != -0 ] || fail "Division by zero"
       echo $((a / b));;
    *) fail "Unknown operation";;
esac
