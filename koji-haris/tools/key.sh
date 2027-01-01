#!/bin/bash
# tools/key.sh [names…] → snaps/key/<nn-name>.jpg : the key stills, their times taken from the cues (never typed)
cd "$(dirname "$0")/.."; mkdir -p snaps/key
node -e '
global.window={Z:{}};require("./timing.js");const T=window.Z.T,c=T.cues,s=(i)=>T.lines[i].start,e=(i)=>T.lines[i].end,w=(i,n)=>T.lines[i].words[n],mid=(i,k=.5)=>s(i)+k*(e(i)-s(i));
const K={"01-frame0":0,"02-two":mid("l2"),"03-open":c.open+.15,"04-freeze":c.fz+.12,"05-push":c.push+.25,"06-look":mid("l4"),"07-near":c.near+.5,"08-girl":c.girl+.5,"09-go":c.go+.5,"10-hold":c.hold+.4,"11-snap":c.snap+.14,"12-sweep1":c.sw[0]+.1,"13-sweep2":c.sw[1]+.14,"14-snip":c.snip+.2,"15-blade":mid("l9"),"16-us":c.us+.5,"17-tense":c.nema+.3,"18-laugh":c.gig+.45,"19-prank":c.prank+.25,"20-out":c.out+.35,"21-umro":mid("l12"),"22-ti":mid("l13"),"23-hide":c.hide+.35,"24-card":c.cta+.9};
const a=process.argv.slice(1);for(const k in K)if(!a.length||a.some(q=>k.startsWith(q)))console.log(k,Math.max(0,Math.round(K[k]/T.speed*30)/30).toFixed(4))' "$@" > snaps/.kt$$
tools/qa-snap.sh "$(awk '{print $2}' snaps/.kt$$ | paste -sd, -)" snaps/.k$$ | grep -v '^ok\|^loaded'
while read n t; do f=$(node -e 'console.log(Number(process.argv[1]))' $t); cp "snaps/.k$$/s-$f.jpg" "snaps/key/$n.jpg"; done < snaps/.kt$$; rm -rf snaps/.k$$ snaps/.kt$$
