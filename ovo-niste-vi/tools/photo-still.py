"""photo-still.py <first s> <last s>: is THE PHOTO still? Max per-pixel difference inside the image (config PHOTO, inset 3 px) and inside the white card
(inset 3 px), every frame against the first, on lossless PNG stills (snaps/png) and on the last numbered mp4 given as argv[3]."""
import sys, glob, subprocess, numpy as np
from PIL import Image
a, b = float(sys.argv[1]), float(sys.argv[2]); X, Y, W, H, B = 540, 1200, 440, 566, 22
def box(m): return X - W//2 - m, Y - H//2 - m, X + W//2 + m, Y + H//2 + m
def run(name, frames):
    for lab, m in (("image", -3), ("card", B - 3)):
        x0, y0, x1, y1 = box(m); ref = None; mx = 0; chg = 0; n = 0; mean = 0
        for f in frames():
            r = f[y0:y1, x0:x1].astype(int); n += 1
            if ref is None: ref = r; continue
            d = np.abs(r - ref); mx = max(mx, d.max()); mean = max(mean, d.mean()); chg += int(d.any())
        print(f"{name} {lab}: {n} frames, max diff {mx}/255, worst frame mean {mean:.4f}, frames that differ {chg}")
ts = sorted((float(p.split("/s-")[1][:-4]), p) for p in glob.glob("snaps/png/*.png"))
run("png", lambda: (np.array(Image.open(p).convert("RGB")) for t, p in ts if a <= t <= b))
if len(sys.argv) > 3:
    def mp4():
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[3], "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
        fr = np.frombuffer(raw, np.uint8).reshape(-1, 1920, 1080, 3); print("mp4 frames", len(fr)); return (fr[i] for i in range(round(a * 30), min(len(fr), round(b * 30) + 1)))
    run("mp4", mp4)
