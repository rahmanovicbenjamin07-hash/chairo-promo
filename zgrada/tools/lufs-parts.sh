#!/bin/bash
# tools/lufs-parts.sh [file] : perceived loudness (LUFS) of every line and of every clipper run, times from timing.js
cd "$(dirname "$0")/.."; F=${1:-assets/audio/mix.wav}
node -e 'global.window={Z:{}};require("./timing.js");const T=window.Z.T,k=T.speed||1,c=T.cues,p=(a,b,n)=>console.log((a/k+.05).toFixed(3),(b/k-.05).toFixed(3),n);for(const [n,a,b] of [["BANG",c.bang,c.bang+.5],["LAND1",c.land1,c.land1+.45],["LAND2",c.land2,c.land2+.3],["PLOP",c.plop1,c.plop1+.3],["SCREAM",c.crash-.5,c.crash],["CRASH",c.crash,c.crash+.9],["BONK",c.bonk,c.bonk+.4],["HEAL",c.heal0,c.heal1],["DRAWER",c.sl0+.3,c.clack],["CLACK",c.clack,c.clack+.4],["CRACK4",c.crack4,c.crack4+.3],["NE",c.ne,c.ne+.8]])p(a-.05,b+.05,n);for(const [i,l] of Object.entries(T.lines))p(l.start-.06,l.end+.06,i)' | while read -r a b n; do
  v=$(ffmpeg -hide_banner -nostats -nostdin -ss "$a" -to "$b" -i "$F" -af ebur128=framelog=quiet -f null - 2>&1 | grep -E '^ +I:' | tail -1 | tr -s ' '); echo "$n$v"; done
