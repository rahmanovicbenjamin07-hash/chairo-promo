"""diff-ranges.py <a.mp4> <b.mp4>: which stretches of the picture changed (max block difference per frame, 24 px blocks at half size, so codec noise stays under ~3)."""
import subprocess, sys, numpy as np
W, H = 540, 960
def rd(f): p = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-vf", f"scale={W}:{H}:flags=area", "-pix_fmt", "gray", "-f", "rawvideo", "-"], capture_output=True).stdout; return np.frombuffer(p, np.uint8).reshape(-1, H, W)
a, b = rd(sys.argv[1]), rd(sys.argv[2]); n = min(len(a), len(b)); print("frames", len(a), len(b))
m = np.array([np.abs(a[i].astype(int) - b[i]).reshape(H // 12, 12, W // 12, 12).mean((1, 3)).max() for i in range(n)]); on = m > 3; i = 0
while i < n:
    if on[i]:
        j = i
        while j + 1 < n and on[j + 1:j + 6].any(): j += 1
        print(f"changed {i / 30:.3f}-{j / 30:.3f} s (frames {i}-{j}), max {m[i:j + 1].max():.1f}"); i = j + 1
    else: i += 1
print("unchanged frames", int((~on).sum()), "their max block difference", round(float(m[~on].max()), 2))
