#!/bin/bash
# tools/hear-fast.sh <wav> [ids…] : as hear-lines.sh, but one model load for all lines (cuts first, then tools/hear-many.sh)
cd "$(dirname "$0")/.."; F=$1; shift; D=$(mktemp -d)
node -e 'global.window={Z:{}};require("./timing.js");const L=window.Z.T.lines,v=window.Z.T.speed||1,a=process.argv.slice(1);for(const k in L)if(!a.length||a.includes(k))console.log(k,Math.max(0,L[k].start/v-.06).toFixed(3),((L[k].end-L[k].start)/v+.14).toFixed(3))' "$@" | while read k s d; do ffmpeg -nostdin -v error -y -ss $s -t $d -i "$F" "$D/$k.wav" & done; wait; sleep 0.3
tools/hear-many.sh "$D"/*.wav; rm -rf "$D"
