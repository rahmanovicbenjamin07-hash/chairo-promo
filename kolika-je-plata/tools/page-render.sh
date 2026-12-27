#!/bin/bash
# tools/page-render.sh out.mp4 [width] : a silent low-resolution test film, frame by frame straight from the page (30 fps; about 3 min)
cd "$(dirname "$0")/.."; O=$1; W=${2:-540}; D=$(mktemp -d); N=$(node -e 'global.window={Z:{}};require("./timing-real.js");console.log(Math.round(window.Z.T.total*30))')
tools/qa-snap.sh "$(node -e 'const n=+process.argv[1];console.log(Array.from({length:n},(_,i)=>+(i/30).toFixed(4)).join(","))' $N)" "$D" | grep -v '^ok\|^loaded'
python3 -c "import os,sys;d=sys.argv[1]
for i in range(int(sys.argv[2])):
 t=(\"%.4f\"%(i/30)).rstrip(\"0\").rstrip(\".\"); os.rename(f\"{d}/s-{t}.jpg\",f\"{d}/f{i:05d}.jpg\")" "$D" $N
ffmpeg -v error -y -framerate 30 -i "$D/f%05d.jpg" -vf "scale=$W:-2" -c:v libx264 -crf 20 -pix_fmt yuv420p "$O"; rm -rf "$D"; echo "$O $N"
