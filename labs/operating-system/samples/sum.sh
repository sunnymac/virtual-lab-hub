#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
integer() {
    case "${1#-}" in ''|*[!0-9]*|0?*) fail "Use integers without leading zeros";; esac
    [ "${#1}" -le 6 ] && [ "$1" -ge -10000 ] && [ "$1" -le 10000 ] || fail "Range -10000 to 10000"
}
read -r n || fail "Enter one number"
integer "$n"
[ "$n" -ge 0 ] || fail "Use a nonnegative value"
total=0
i=1
while [ "$i" -le "$n" ]; do
    total=$((total + i))
    i=$((i + 1))
done
echo "Sum = $total"
