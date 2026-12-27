#!/bin/bash
# tools/cuts.sh renders/vN.mp4 → snaps/<vN>-cuts.jpg: finds every cut by the picture jump and shows 3 frames before and after it (two cuts per row); prints the jumps
cd "$(dirname "$0")/.."; V=$1; n=$(basename "$V" .mp4); T=$(mktemp -d)
ffmpeg -v error -i "$V" -vf "scale=130:-2,pad=iw+4:ih+4:2:2:white" "$T/%05d.png"
python3 - "$V" "$T" <<'P'
import subprocess,sys,numpy as np,shutil,os
w,h=54,96;x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",sys.argv[1],"-vf",f"scale={w}:{h},format=gray","-f","rawvideo","-"],capture_output=True).stdout,np.uint8).reshape(-1,h,w).astype(float)
d=np.abs(np.diff(x,axis=0)).mean((1,2)); big=[i+1 for i in range(len(d)) if d[i]>9]
print("frames",len(x)); print("jumps (frame, s, size):",[(i,round(i/30,2),round(d[i-1],1)) for i in big])
print("jumps closer than 8 frames:",[(a,b) for a,b in zip(big,big[1:]) if b-a<8])
i=0
for f in big:
    for k in range(-3,3):
        g=min(max(f+k,0),len(x)-1)+1; shutil.copy(f"{sys.argv[2]}/{g:05d}.png",f"{sys.argv[2]}/c{i:04d}.png"); i+=1
open(f"{sys.argv[2]}/n","w").write(str(i))
P
i=$(cat "$T/n"); ffmpeg -v error -y -i "$T/c%04d.png" -vf "tile=12x$(( (i+11)/12 ))" -frames:v 1 -q:v 3 "snaps/$n-cuts.jpg"; rm -rf "$T"
