#!/bin/bash
# tools/lufs-parts.sh [file] : perceived loudness (LUFS) of every line and of every clipper run, times from timing.js
cd "$(dirname "$0")/.."; F=${1:-assets/audio/mix.wav}
node -e 'global.window={Z:{}};require("./timing.js");const T=window.Z.T,k=T.speed||1,c=T.cues,p=(a,b,n)=>console.log((a/k+.05).toFixed(3),(b/k-.05).toFixed(3),n);for(const i of [1,2,3])p(c["b"+i],c["b"+i+"e"],"CLIPPER"+i);p(c.b3,c.b3+1,"CLIPPER3-start");p(c.b3e-3,c.b3e,"CLIPPER3-end");p(c.laugh,c.cta,"LAUGH");for(const [i,l] of Object.entries(T.lines))p(l.start-.06,l.end+.06,i)' | while read -r a b n; do
  v=$(ffmpeg -hide_banner -nostats -nostdin -ss "$a" -to "$b" -i "$F" -af ebur128=framelog=quiet -f null - 2>&1 | grep -E '^ +I:' | tail -1 | tr -s ' '); echo "$n$v"; done
