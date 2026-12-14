#!/usr/bin/env python3
"""RMS envelope (dBFS, 20 ms windows every 10 ms) of a wav between two times.   python3 tools/env.py file.wav t0 t1 [step]"""
import sys, subprocess, numpy as np
f, t0, t1 = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); step = float(sys.argv[4]) if len(sys.argv) > 4 else 0.02
SR = 48000
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-ss", str(t0), "-to", str(t1 + 0.03), "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32)
out = []
for k in range(int((t1 - t0) / step)):
    i = int(k * step * SR); seg = x[i:i + int(0.02 * SR)]
    out.append(f"{t0 + k * step:.2f}:{20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-9):.0f}")
print(" ".join(out))
