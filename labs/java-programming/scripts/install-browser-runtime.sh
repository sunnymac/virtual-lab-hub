#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
npm pack @project516/java-web@0.1.3 --pack-destination "$TMP"
tar -xzf "$TMP"/*.tgz -C "$TMP"
test -f "$TMP/package/dist/java-web.js"
rm -rf runtime
mkdir runtime
cp -a "$TMP/package/dist/." runtime/
cp "$TMP/package/package.json" runtime/package.json
for f in LICENSE LICENSE.md LICENSE.txt README.md; do if [ -f "$TMP/package/$f" ]; then cp "$TMP/package/$f" runtime/; fi; done
GIT_HEAD=$(npm view @project516/java-web@0.1.3 gitHead --json | tr -d '"\n')
if [[ ! "$GIT_HEAD" =~ ^[0-9a-f]{40}$ ]]; then
  echo 'Could not determine exact upstream source commit; refusing to distribute runtime without its source.' >&2; exit 1
fi
curl -fL --retry 3 "https://codeload.github.com/Project516/java-web/tar.gz/$GIT_HEAD" -o runtime/upstream-source.tar.gz
printf 'java-web 0.1.3\nUpstream: https://github.com/Project516/java-web/tree/%s\nSource archive: upstream-source.tar.gz\nLicense: AGPL-3.0-only. OpenJDK and other components retain their own licenses.\n' "$GIT_HEAD" > runtime/NOTICE.txt
tar -xOzf runtime/upstream-source.tar.gz --wildcards '*/LICENSE' --occurrence=1 > runtime/UPSTREAM-LICENSE.txt
