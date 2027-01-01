#!/bin/bash
# tools/hear-lines.sh <wav> [ids…] : Whisper large-v3 on every line cut out of the wav (0.12 s before, 0.2 s after); one model load
cd "$(dirname "$0")/.."; F=$1; shift; T=$(mktemp -d); l=()
while read k s d; do ffmpeg -nostdin -v error -y -ss $s -t $d -i "$F" "$T/$k.wav"; l+=("$T/$k.wav"); done < <(node -e 'global.window={Z:{}};require("./timing.js");const L=window.Z.T.lines,v=window.Z.T.speed||1,a=process.argv.slice(1);for(const k in L)if(!a.length||a.includes(k))console.log(k,Math.max(0,L[k].start/v-.12).toFixed(3),((L[k].end-L[k].start)/v+.32).toFixed(3))' "$@")
tools/hear-many.sh "${l[@]}"; rm -rf "$T"
