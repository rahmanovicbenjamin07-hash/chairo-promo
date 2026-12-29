#!/bin/bash
# tools/key.sh [names…] → snaps/key/<nn-name>.jpg : the key stills, their times taken from the cues (never typed)
cd "$(dirname "$0")/.."; rm -rf snaps/.k$$; mkdir -p snaps/key
node -e '
global.window={Z:{}};require("./timing.js");const T=window.Z.T,c=T.cues,s=(i)=>T.lines[i].start,e=(i)=>T.lines[i].end,w=(i,n)=>T.lines[i].words[n],mid=(i,k=.5)=>s(i)+k*(e(i)-s(i));
const K={"01-frame0":0,"02-stuck":c.stuck+.25,"03-wide":c.wide+.12,"04-pegla":mid("l3"),"05-door":c.door1+.12,"06-shoes":c.off2-.04,"07-slippers":c.on2+.05,"08-slide":c.slide+.12,"09-palm":c.palm+.15,"10-nijeto":e("l4")-.12,"11-dijete":mid("l5"),"12-table":c.q1+.3,"13-wardrobe":c.q2+.3,"14-sailor":c.boy-.05,"15-tusam":mid("l6",.7),"16-hug":c.hug+.2,"17-us7":mid("l7"),"18-photo":c.photo+.35,"19-zenin":mid("l8",.7),"20-out8":c.run8+.2,"21-bouquet":c.door2+.25,"22-sretan":mid("l9"),"23-maju":mid("l10",.8),"24-flowers":c.flo+.25,"25-him":c.him+.2,"26-uradio":mid("l11"),"27-neznam":w("l12",1)+.15,"28-zaboravio":w("l12",2)+.4,"29-bite":c.bite+.15,"30-ping":c.ping+.08,"31-phone":c.ph+1,"32-got":c.got+.1,"33-frizer":s("l13")+.35,"34-toje":w("l13",3)+.15,"35-kiss":c.kiss+.1,"36-her":c.her+.3,"37-znao":mid("l14"),"38-feet":c.feet+.4,"39-podsjeti":w("l15",6)+.2,"40-cta":c.filmEnd-.3};
const a=process.argv.slice(1);for(const k in K)if(!a.length||a.some(q=>k.startsWith(q)))console.log(k,Math.max(0,Math.round(K[k]*30)/30).toFixed(4))' "$@" > snaps/.kt$$
tools/qa-snap.sh "$(awk '{print $2}' snaps/.kt$$ | paste -sd, -)" snaps/.k$$ | grep -v '^ok\|^loaded'
while read n t; do f=$(node -e 'console.log(Number(process.argv[1]))' $t); mv "snaps/.k$$/s-$f.jpg" "snaps/key/$n.jpg"; done < snaps/.kt$$; rm -rf snaps/.k$$ snaps/.kt$$
