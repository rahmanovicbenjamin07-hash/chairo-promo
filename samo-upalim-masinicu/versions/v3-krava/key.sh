#!/bin/bash
# tools/key.sh [names…] → snaps/key/<nn-name>.jpg : the key stills, their times taken from the cues (never typed)
cd "$(dirname "$0")/.."; mkdir -p snaps/key
node -e '
global.window={Z:{}};require("./timing.js");const T=window.Z.T,c=T.cues,s=(i)=>T.lines[i].start,e=(i)=>T.lines[i].end,w=(i,n)=>T.lines[i].words[n],mid=(i,k=.5)=>s(i)+k*(e(i)-s(i));
const K={"01-frame0":0,"05-tri":c.tri0+.45,"08-jedini":mid("l3",.8),"10-home":mid("l4",.5),"11-policu":mid("l5",.75),"12-b2":c.b2+.12,"13-brow":c.mad-.05,"14-mad":c.mad+.3,"15-mad2":c.b2e-.05,"20-day":c.day+.15,"21-pitam":mid("l6",.35),"22-milion":w("l6",9)+.15,"23-b3":c.b3+.3,"24-horn":c.horn+.35,"25-ben1":c.ben1+.2,"26-ben1b":c.toK-.05,"27-toK":c.b3e-.06,"30-off":c.b3e+.2,"31-ask":mid("l7",.6),"32-us":c.us1+.3,"33-da":mid("l8",.4),"34-wait":c.laugh-.05,"35-laugh":c.laugh+.35,"36-slide":c.slide+.2,"37-floor":c.thump+.4,"40-reko":mid("l9",.5),"41-ques":mid("l10",.3),"42-cow":c.cow+.4,"43-cow2":c.ben2-.1,"44-musterija":mid("l11",.5),"50-think":c.think+.32,"51-kolko":mid("l12",.5),"52-milion":mid("l13",.5),"53-acc":c.muu-.12,"54-muu":mid("l14",.5),"55-laugh2":c.laugh2+.4,"56-laugh2b":c.us-.06,"70-us":c.us+.3,"71-mas":c.mas+.3,"72-app":c.app+.3,"73-blur":c.cta+.35,"74-cta":c.cta+1.6};
const a=process.argv.slice(1);for(const k in K)if(!a.length||a.some(q=>k.startsWith(q)))console.log(k,Math.max(0,Math.round(K[k]/T.speed*30)/30).toFixed(4))' "$@" > snaps/.kt$$
tools/qa-snap.sh "$(awk '{print $2}' snaps/.kt$$ | paste -sd, -)" snaps/.k$$ | grep -v '^ok\|^loaded'
while read n t; do f=$(node -e 'console.log(Number(process.argv[1]))' $t); cp "snaps/.k$$/s-$f.jpg" "snaps/key/$n.jpg"; done < snaps/.kt$$; rm -rf snaps/.k$$ snaps/.kt$$
