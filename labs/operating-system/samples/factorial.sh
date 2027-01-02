#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
integer() {
    case "${1#-}" in ''|*[!0-9]*|0?*) fail "Use integers without leading zeros";; esac
    [ "${#1}" -le 6 ] && [ "$1" -ge -10000 ] && [ "$1" -le 10000 ] || fail "Range -10000 to 10000"
}
read -r n || fail "Enter one number"
integer "$n"
[ "$n" -ge 0 ] && [ "$n" -le 12 ] || fail "Use 0 to 12 to avoid overflow"
i=1
product=1
while [ "$i" -le "$n" ]; do
    product=$((product * i))
    echo "$i -> $product"
    i=$((i + 1))
done
echo "$n! = $product"
