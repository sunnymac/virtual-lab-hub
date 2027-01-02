#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
integer() {
    case "${1#-}" in ''|*[!0-9]*|0?*) fail "Use integers without leading zeros";; esac
    [ "${#1}" -le 6 ] && [ "$1" -ge -10000 ] && [ "$1" -le 10000 ] || fail "Range -10000 to 10000"
}
[ "$#" -ge 1 ] && [ "$#" -le 32 ] || fail "Supply 1 to 32 numbers"
min=$1
max=$1
sum=0
for x in "$@"; do
    integer "$x"
    if [ "$x" -gt "$max" ]; then max=$x; fi
    if [ "$x" -lt "$min" ]; then min=$x; fi
    sum=$((sum + x))
done
echo "min $min max $max"
awk -v s="$sum" -v n="$#" 'BEGIN { printf "average %.2f\n", s/n }'
