#!/bin/bash
# tools/key.sh [names…] → snaps/key/<nn-name>.jpg : the key stills, their times taken from the cues (never typed)
cd "$(dirname "$0")/.."; rm -rf snaps/.k; mkdir -p snaps/key
node -e '
global.window={Z:{}};require("./timing.js");const T=window.Z.T,c=T.cues,s=(i)=>T.lines[i].start,e=(i)=>T.lines[i].end,mid=(i,k=.5)=>s(i)+k*(e(i)-s(i));
const K={"01-frame0":0,"02-bench-hidden":mid("l2",.8),"03-strip50":(c.bz0+c.bz1)/2,"04-strip100":c.bz1-.02,"05-halo":c.hal+.3,"05b-run":c.dop+.1,"06-girl":c.glaugh+.22,"06b-slam":c.slam+.05,"07-sjedi":e("l7")-.25,"08-three-strips":e("l8")+.1,"09-five":s("l9")+.62,"10-waves":s("l12")+.25,"11-clipper-haris":c.pz+.35,"12-phone":c.tap-.2,"13-zakazano":c.ok+.75,"14-kenan-camera":mid("l20",.8),"x1-wave-off":mid("l3",.35),"x2-fade":s("l5")+.25,"x3-okreni":mid("l6",.75),"x4-na-redu":mid("l10",.5),"x5-kasnije":mid("l13",.6),"x6-cekaj":mid("l14",.8),"x7-zakazao":mid("l15",.6),"x8-izvoli":mid("l16",.6),"x8b-pass":c.go+.36,"x8c-alone":c.go+.85,"x8d-back":c.backE+.22,"x9-preko":mid("l17"),"x9b-look":c.phones-.03,"x9c-pull":c.rise19,"x9d-rise":c.rise19+.3,"x9e-up":c.up19,"y1-chairu":mid("l18")};
const a=process.argv.slice(1);for(const k in K)if(!a.length||a.some(q=>k.startsWith(q)))console.log(k,Math.max(0,Math.round(K[k]*30)/30).toFixed(4))' "$@" > snaps/.kt
tools/qa-snap.sh "$(awk '{print $2}' snaps/.kt | paste -sd, -)" snaps/.k | grep -v '^ok\|^loaded'
while read n t; do f=$(node -e 'console.log(Number(process.argv[1]))' $t); mv "snaps/.k/s-$f.jpg" "snaps/key/$n.jpg"; done < snaps/.kt; cat snaps/.kt; rm -rf snaps/.k
