#!/bin/bash
# usage: cam.sh <outdir> <times comma-separated> <cam js file>   QA only: a scratch copy of index.html whose window.__plCamQA(t, dbg, filmCam)
# returns { pos, look, fov, ap } (e.g. close-ups of Senad's cape, a robber's collar, the shoulders). Never part of the film.
F="$(cd "$(dirname "$0")/../.." && pwd)"
D="${TMPDIR:-/tmp}/pljacka-camproj-$$"
rm -rf $D; mkdir -p $D
for f in lib assets config.js timing.js hyperframes.json package.json capture source; do ln -s $F/$f $D/$f; done
cp "$3" $D/qa-cam.js
sed 's#<script src="lib/cta.js"></script>#<script src="qa-cam.js"></script><script src="lib/cta.js"></script>#' $F/index.html > $D/index.html
cd $F && npx --yes hyperframes@0.9.94 snapshot $D --at "$2" --no-end -o "$1" 2>&1 | tail -2
rm -rf $D
