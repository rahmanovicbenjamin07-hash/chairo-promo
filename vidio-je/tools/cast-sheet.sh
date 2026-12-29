#!/bin/bash
# tools/cast-sheet.sh out.jpg '<js: array of [look, state, back?]>' [cols] [scale] : heads / figures at 100 % and more, without the film
cd "$(dirname "$0")/.."; H=".cast-$$.html"
cat > $H <<HTML
<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#8FA9B0}.c{position:relative;display:inline-block;overflow:hidden}.pp{position:absolute;width:160px;height:440px;transform-origin:80px 432px}.pp svg{position:absolute;left:0;top:0;overflow:visible}</style><div id="r"></div>
<script>window.Z={}</script><script src="lib/people2d.js"></script><script src="lib/cast/cast.js"></script>
<script>const A=$2,n=${3:-4},k=${4:-2.2},Hh=${5:-240};document.body.style.width=(n*200*k+4)+"px";A.forEach(([l,st,b],i)=>{const d=document.createElement("div");d.className="c";d.style.cssText="width:"+200*k+"px;height:"+Hh*k+"px";d.innerHTML='<div style="position:absolute;left:'+100*k+'px;top:'+(30*k)+'px;transform:scale('+k+');transform-origin:0 0">'+P2.el("p"+i,CAST.LOOK[l],0,432,b)+'</div>';document.getElementById("r").appendChild(d);const o=Object.assign({mood:"calm"},st);P2.pose(document.getElementById("p"+i),o);if(st.hood!=null)CAST.hood("p"+i,st.hood)});window.__W=n*200*k;window.__H=Math.ceil(A.length/n)*Hh*k</script>
HTML
PP="${PP:-$HOME/.npm/_npx/702923228c2ce1e6/node_modules/puppeteer-core}" CHROME="${CHROME:-$HOME/.cache/hyperframes/chrome/chrome-headless-shell/mac_arm-158.0.8127.107/chrome-headless-shell-mac-arm64/chrome-headless-shell}" node -e '
const pp=require(process.env.PP);(async()=>{const b=await pp.launch({executablePath:process.env.CHROME,headless:"shell",args:["--allow-file-access-from-files","--disable-gpu"]});const p=await b.newPage();p.on("pageerror",e=>console.log("PAGEERROR",e.message));await p.goto("file://"+process.cwd()+"/'$H'");const [w,h]=await p.evaluate(()=>[Math.ceil(__W),Math.ceil(__H)]);await p.setViewport({width:w,height:h});await p.screenshot({path:"'$1'",type:"jpeg",quality:88});await b.close()})()'
rm -f $H
