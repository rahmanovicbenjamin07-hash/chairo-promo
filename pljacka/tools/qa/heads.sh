#!/bin/bash
# usage: heads.sh <outdir> <times comma-separated>
# 6 rows (Haris, Emir, Tarik, Dino, Kenan, Senad) × 4 columns (front, 3/4, profile, high back-3/4); QA only (window.__plHeads)
F="$(cd "$(dirname "$0")/../.." && pwd)"
D="${TMPDIR:-/tmp}/pljacka-headproj"
rm -rf $D; mkdir -p $D
for f in lib assets config.js timing.js hyperframes.json package.json capture; do ln -s $F/$f $D/$f; done
sed 's#<script src="lib/cta.js"></script>#<script>window.__plHeads=1</script><script src="lib/cta.js"></script>#' $F/index.html > $D/index.html
cd $F && npx --yes hyperframes@0.9.94 snapshot $D --at "$2" --no-end -o "$1" 2>&1 | tail -3
