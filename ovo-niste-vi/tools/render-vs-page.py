"""render-vs-page.py <mp4> <dir of lossless stills s-<t>.png>: every rendered frame against the page itself. A render worker can break a glyph on every n-th frame
(v7: the "2" of 2016 at 13 s); neighbour checks miss that. 8 px blocks, grey; prints the damaged frames, their worker (frame mod 5) and place."""
import sys, os, glob, subprocess, numpy as np
from PIL import Image
P = {round(float(os.path.basename(p)[2:-4]) * 30): p for p in glob.glob(sys.argv[2] + "/s-*.png")}
pr = subprocess.Popen(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-pix_fmt", "gray", "-f", "rawvideo", "-"], stdout=subprocess.PIPE); n = bad = seen = 0
while True:
    b = pr.stdout.read(1080 * 1920)
    if len(b) < 1080 * 1920: break
    if n in P:
        seen += 1; a = np.frombuffer(b, np.uint8).reshape(1920, 1080).astype(np.float32); s = np.array(Image.open(P[n]).convert("L")).astype(np.float32)
        d = (a - s).reshape(240, 8, 135, 8); m = np.abs(d.mean((1, 3))); m2 = np.abs(d).mean((1, 3))
        if m.max() > 14: y, x = np.where(m > 14); bad += 1; print(f"frame {n} t {n/30:.3f} mod5 {n%5} blocks {len(y)} x {x.min()*8}-{x.max()*8+8} y {y.min()*8}-{y.max()*8+8} max {m.max():.0f}")
    n += 1
print("frames", n, "compared", seen, "damaged", bad)
