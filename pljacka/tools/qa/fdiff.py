# fdiff.py a.mp4 b.mp4 → per-frame mean |diff| (270×480 grey, 30 fps), then the runs of identical (≤ thr) / different frames
import sys, subprocess, numpy as np
W, H = 270, 480
def frames(f):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-vf", f"fps=30,scale={W}:{H},format=gray", "-f", "rawvideo", "-"], capture_output=True)
    return np.frombuffer(p.stdout, np.uint8).reshape(-1, H, W).astype(np.int16)
a, b = frames(sys.argv[1]), frames(sys.argv[2]); n = min(len(a), len(b)); thr = float(sys.argv[3]) if len(sys.argv) > 3 else 0.6
d = np.abs(a[:n] - b[:n]).mean((1, 2))
runs = []; cur = None
for i, v in enumerate(d):
    k = v <= thr
    if cur is None or cur[0] != k: cur = [k, i, i, v]; runs.append(cur)
    else: cur[2] = i; cur[3] = max(cur[3], v)
for k, i0, i1, mx in runs: print(f"{'SAME' if k else 'DIFF'} {i0/30:6.2f}–{(i1+1)/30:6.2f}  max {mx:5.2f}")
np.save(sys.argv[1] + ".diff.npy", d)
