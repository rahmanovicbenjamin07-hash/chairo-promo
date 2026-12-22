"""outliers.py <mp4>: one-frame pops: a frame that differs a lot from BOTH neighbours while the neighbours agree. Also lists the hard changes."""
import subprocess, sys, numpy as np
W, H = 270, 480; p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-vf", f"scale={W}:{H}:flags=area", "-pix_fmt", "gray", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
F = np.frombuffer(p.stdout.read(), np.uint8).reshape(-1, H, W).astype(np.int16); d = lambda a, b: abs(a - b)
bl = lambda x: x.reshape(H // 30, 30, W // 30, 30).mean((1, 3))
for i in range(1, len(F) - 1):
    a, b, n = bl(d(F[i], F[i - 1])), bl(d(F[i], F[i + 1])), bl(d(F[i + 1], F[i - 1])); s = np.minimum(a, b) - 1.5 * n
    if s.max() > 4: y, x = np.unravel_index(s.argmax(), s.shape); print(f"pop? frame {i} t {i / 30:.3f} block x {x * 120} y {y * 120} score {s.max():.1f}")
print("hard changes:", [(i, round(i / 30, 3), round(float(d(F[i], F[i - 1]).mean()), 1)) for i in range(1, len(F)) if d(F[i], F[i - 1]).mean() > 25], len(F), "frames")
