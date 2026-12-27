#!/bin/bash
# tools/key.sh [names…] → snaps/key/<nn-name>.jpg : the key stills, their times taken from the cues (never typed)
cd "$(dirname "$0")/.."; rm -rf snaps/.k$$; mkdir -p snaps/key
node -e '
global.window={Z:{}};require("./timing.js");const T=window.Z.T,c=T.cues,s=(i)=>T.lines[i].start,e=(i)=>T.lines[i].end,w=(i,n)=>T.lines[i].words[n],mid=(i,k=.5)=>s(i)+k*(e(i)-s(i));
const K={"01-frame0":0,"02-ins":c.ins+.3,"03-stuck":c.stuck+.06,"04-pushE":c.pushE,"05-no4":c.no4+.2,"06-l5":mid("l5",.5),"07-opet":c.opet+.15,"08-l7":mid("l7",.6),"09-nod":c.nod+.2,"10-dial":c.dial,"11-ring1":c.ring1+.2,"12-peek":c.peek+.15,"13-l8":mid("l8",.5),"14-smile":c.smile+.1,"15-jolt":c.jolt+.1,"16-fling":c.fling+.1,"17-slow1":c.slow+.03,"18-slow2":c.slow+.65,"19-slow3":mid("l9b",.3),"20-slow4":c.slow+1.95,"21-slow5":c.land-.05,"22-box":c.box+.1,"23-slip":c.slip+.1,"24-l10":mid("l10",.6),"25-look":c.funnel-.02,"26-l11":mid("l11",.6),"27-l12":mid("l12",.5),"28-sink":c.sink+.2,"29-l13":mid("l13",.5),"30-l14":mid("l14",.6),"31-pick":c.pick+.15,"32-there":c.there+.2,"33-shake":c.shake+.2,"34-give":c.app-.04,"35-tap":c.tap-.2,"36-ok":c.ok+.4,"37-l17":mid("l17",.5),"38-hug":c.hug+.2,"39-look":c.look+.2,"40-l18":mid("l18",.5),"41-cta":c.cta+.3,"42-end":T.total-.1};
const a=process.argv.slice(1);for(const k in K)if(!a.length||a.some(q=>k.startsWith(q)))console.log(k,Math.max(0,Math.round(K[k]*30)/30).toFixed(4))' "$@" > snaps/.kt$$
tools/qa-snap.sh "$(awk '{print $2}' snaps/.kt$$ | paste -sd, -)" snaps/.k$$ | grep -v '^ok\|^loaded'
while read n t; do f=$(node -e 'console.log(Number(process.argv[1]))' $t); mv "snaps/.k$$/s-$f.jpg" "snaps/key/$n.jpg"; done < snaps/.kt$$; rm -rf snaps/.k$$ snaps/.kt$$
