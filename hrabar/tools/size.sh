#!/bin/bash
# tools/size.sh [names…] → snaps/size/<name>.jpg: the size stills; without names also snaps/size-sheet.jpg (300 px each)
# times come from the cues (the steps of the growing: tools/grow.sh)
cd "$(dirname "$0")/.."; mkdir -p snaps/size; D=snaps/.z$$; T=snaps/.zt$$
node -e '
global.window={Z:{}};require("./timing.js");const T=window.Z.T,c=T.cues,s=(i)=>T.lines[i].start,e=(i)=>T.lines[i].end,mid=(i,k=.5)=>s(i)+k*(e(i)-s(i));
const K={"s1-tiny":0,"s1b-side-clean":c.bz1b,"s2-normal":mid("l4",.75),"s2b-other-side":c.comb+.02,"s3-giant":mid("l5",.42),"s4-glory":c.ring-.1,"s5-ronaldo":c.ph+.6,"s6-offer":mid("r2",.6),"s7-monday":mid("l14",.45)};
const a=process.argv.slice(1);for(const k in K)if(!a.length||a.some(q=>k.startsWith(q)))console.log(k,(Math.round(K[k]*30)/30).toFixed(4))' "$@" > $T
tools/qa-snap.sh "$(awk '{print $2}' $T | paste -sd, -)" $D | grep -v '^ok\|^loaded'
while read n t; do f=$(node -e 'console.log(Number(process.argv[1]))' $t); mv "$D/s-$f.jpg" "snaps/size/$n.jpg"; done < $T; cat $T; rm -rf $D $T
[ -n "$1" ] || tools/tile.sh snaps/size-sheet.jpg 9 300 snaps/size/s*.jpg
