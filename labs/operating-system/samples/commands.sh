#!/bin/sh
set -eu
fail() { echo "$*" >&2; exit 1; }
pwd
ls -la
cat notes.txt | grep mint | sort | head -n 3 | tail -n 2 | wc -l
