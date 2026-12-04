#!/bin/bash
# usage: noglass.sh <outdir> <times comma-separated>   QA only (v20): snapshots of a scratch copy of index.html with the CTA glass, its
# blur and the CTA type/phone hidden (CSS injected into the copy), to inspect the brawl behind it. Never part of the film.
F="$(cd "$(dirname "$0")/../.." && pwd)"
D="${TMPDIR:-/tmp}/pljacka-noglass-$$"
rm -rf $D; mkdir -p $D
for f in lib assets config.js timing.js hyperframes.json package.json capture source; do ln -s $F/$f $D/$f; done
sed 's#<script src="lib/cta.js"></script>#<style>\#cc,\#cc-ground{display:none!important}</style><script src="lib/cta.js"></script>#' $F/index.html > $D/index.html
cd $F && npx --yes hyperframes@0.9.94 snapshot $D --at "$2" --no-end -o "$1" 2>&1 | tail -2
rm -rf $D
