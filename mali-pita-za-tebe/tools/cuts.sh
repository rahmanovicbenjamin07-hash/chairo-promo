#!/bin/bash
# tools/cuts.sh renders/vN.mp4 → snaps/<vN>-cuts.jpg (3 frames before and after every cut, two cuts per row) + every frame whose picture jumps (mean abs diff), so one-frame flashes show up
cd "$(dirname "$0")/.."; V=$1; n=$(basename "$V" .mp4); T=$(mktemp -d)
ffmpeg -v error -i "$V" -vf "scale=130:-2,pad=iw+4:ih+4:2:2:white" "$T/%05d.png"
node -e 'global.window={Z:{}};require("./timing.js");const c=window.Z.T.cues;c.mene=window.Z.T.lines.l1.end+.1;const Q={boy:.06,she10:-.02,flo:.02};for(const k of "mene flat slide k5 boy fl she10 flo k12 bite ph k13 shop k15".split(" "))console.log(k,Math.ceil((c[k]+(Q[k]||0))*30-1e-6)+1)' > "$T/cuts"
i=0; while read k f; do for d in -3 -2 -1 0 1 2; do cp "$T/$(printf %05d $((f+d))).png" "$T/c$(printf %04d $i).png"; i=$((i+1)); done; done < "$T/cuts"
ffmpeg -v error -y -i "$T/c%04d.png" -vf "tile=12x$(( (i+11)/12 ))" -frames:v 1 -q:v 3 "snaps/$n-cuts.jpg"
python3 - "$V" "$T/cuts" <<'P'
import subprocess,sys,numpy as np
w,h=54,96;x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",sys.argv[1],"-vf",f"scale={w}:{h},format=gray","-f","rawvideo","-"],capture_output=True).stdout,np.uint8).reshape(-1,h,w).astype(float)
d=np.abs(np.diff(x,axis=0)).mean((1,2)); cuts={int(l.split()[1])-1:l.split()[0] for l in open(sys.argv[2])}; big=[i+1 for i in range(len(d)) if d[i]>9]
print("frames",len(x),"jumps:",[(i,round(i/30,2),cuts.get(i,"?"),round(d[i-1],1)) for i in big]); print("cuts without a jump:",[v for k,v in cuts.items() if k not in big])
P
rm -rf "$T"
