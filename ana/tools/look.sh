#!/bin/bash
# tools/look.sh → snaps/look/laps.jpg : THE LOOK of the three laps (eye1, eye2, eye3 + .2) at 300 px video width, and right below when he says the number. Times from the cues
cd "$(dirname "$0")/.."; mkdir -p snaps/look; T=($(node -e 'global.window={Z:{}};require("./timing.js");const T=window.Z.T,c=T.cues,r=(x)=>(Math.round(x*30)/30).toFixed(4);console.log([c.eye1+.2,c.eye2+.2,c.eye3+.2,T.lines.l2.start+.3,c.pet+.6,T.lines.l5.start+.3].map(r).join(" "))'))
tools/qa-snap.sh "$(echo ${T[*]} | tr ' ' ,)" snaps/.lk | grep -v '^ok\|^loaded'; F=(); for t in ${T[*]}; do F+=("snaps/.lk/s-$(node -e 'console.log(Number(process.argv[1]))' $t).jpg"); done
tools/tile.sh snaps/look/laps.jpg 3 300 "${F[@]}"; rm -rf snaps/.lk
