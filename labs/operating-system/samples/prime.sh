#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
integer() {
    case "${1#-}" in ''|*[!0-9]*|0?*) fail "Use integers without leading zeros";; esac
    [ "${#1}" -le 6 ] && [ "$1" -ge -10000 ] && [ "$1" -le 10000 ] || fail "Range -10000 to 10000"
}
read -r n || fail "Enter one number"
integer "$n"
[ "$n" -ge 2 ] || { echo "Not prime"; exit 0; }
d=2
while [ $((d * d)) -le "$n" ]; do
    if [ $((n % d)) -eq 0 ]; then
        echo "Not prime, divisor $d"
        exit 0
    fi
    d=$((d + 1))
done
echo "Prime"
