#!/bin/bash
# tools/key.sh [names…] → snaps/key/<nn-name>.jpg : the key stills, their times taken from the cues (never typed) + snaps/key-sheet.jpg (when all are taken)
cd "$(dirname "$0")/.."; mkdir -p snaps/key
node -e '
global.window={Z:{}};require("./timing-real.js");const T=window.Z.T,c=T.cues,s=(i)=>T.lines[i].start,e=(i)=>T.lines[i].end,w=(i,n)=>T.lines[i].words[n],mid=(i,k=.5)=>s(i)+k*(e(i)-s(i));
const K={"01-frame0":0,"01b-gledaj":c.evo2+.8,"01c-utrnuti":mid("l2",.4),"02-tool":c.toolIn+.15,"03-petak":mid("l3",.62),"04-wag":c.wag+.12,"04b-wag2":c.wag+.34,"04c-sta":mid("l5",.5),"05-no":mid("l6",.3),"06-sestra":mid("l7",.5),"07-door":mid("l8",.5),"08-nema":w("l9",1)+.2,"09-near":c.near+.2,"10-climb":c.climb+.3,"10b-ima2":c.ima2+.12,"11-top":c.quiet+.3,"12-numb":mid("l11",.6),"12b-sta-kaze":mid("l12",.5),"13-fairo":mid("l13",.5),"14-chairo":mid("l14",.4),"14b-sami":mid("l14",.75),"14c-scan":c.scan3-.04,"15a-subota":c.sat+.3,"15b-muz":mid("l16",.5),"15c-utorak":mid("l17",.5),"15-quiet2":c.quiet2+.25,"15d-slide":c.slide+.25,"16-fad":mid("l18",.12),"16-mir":c.mir+.2,"17-cta0":s("cta")+.05,"18-end":T.total-.1};
const a=process.argv.slice(1);for(const k in K)if(!a.length||a.some(q=>k.startsWith(q)))console.log(k,Math.max(0,Math.round(K[k]*30)/30).toFixed(4))' "$@" > snaps/.kt$$
tools/qa-snap.sh "$(awk '{print $2}' snaps/.kt$$ | paste -sd, -)" snaps/.k$$ | grep -v '^ok\|^loaded' | sort | uniq -c | cut -c1-200 | head -12
F=(); while read n t; do f=$(node -e 'console.log(Number(process.argv[1]))' $t); mv "snaps/.k$$/s-$f.jpg" "snaps/key/$n.jpg"; F+=("snaps/key/$n.jpg"); done < snaps/.kt$$; rm -rf snaps/.k$$ snaps/.kt$$
[ $# -eq 0 ] && tools/tile.sh snaps/key-sheet.jpg 8 300 "${F[@]}"; true
