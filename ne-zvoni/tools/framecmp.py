#!/usr/bin/env python3
"""Frame-compare two renders with a time shift: python3 tools/framecmp.py A.mp4 B.mp4 "<a0>:<a1>:<shift>" ...
   For each range [a0, a1) of A (step 0.5 s), the frame of A at t vs the frame of B at t - shift (270 x 480 luma);
   prints the mean |diff| (0-255) per sample and the worst."""
import subprocess, sys
def frame(v, t):
    return subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t:.3f}", "-i", v, "-frames:v", "1", "-vf", "scale=270:480,format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout
A, B = sys.argv[1], sys.argv[2]
for spec in sys.argv[3:]:
    a0, a1, sh = map(float, spec.split(":")); t = a0; rows = []
    while t < a1 - 1e-6:
        x, y = frame(A, t), frame(B, t - sh)
        if not x or not y: t += 0.5; continue
        d = sum(abs(p - q) for p, q in zip(x, y)) / len(x); rows.append((t, d)); t += 0.5
    print(f"A {a0}-{a1} vs B shifted {-sh:+.2f} s: mean {sum(d for _, d in rows) / len(rows):.2f}, worst {max(rows, key=lambda r: r[1])[1]:.2f} at A {max(rows, key=lambda r: r[1])[0]:.2f}")
    print("   " + " ".join(f"{t:.1f}:{d:.1f}" for t, d in rows))
