#!/usr/bin/env python3
"""Round 5: per vo line, the level (peak dBFS) of the first and last 20 ms of its span in assets/audio/vo.wav (a cut louder than
~-50 dB = a chopped word) and the speech span inside it.   python3 tools/r5-ends.py"""
import json, re, subprocess, numpy as np, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = json.loads(re.search(r"window\.Z\.T = (\{.*?\});\n", open(f"{ROOT}/timing.js").read(), re.S).group(1))
SR = 48000
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"{ROOT}/assets/audio/vo.wav", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, dtype=np.float32)
pk = lambda a, b: 20 * np.log10(np.max(np.abs(x[int(a * SR):int(b * SR)])) + 1e-9)
for k, l in T["lines"].items():
    s, e = l["start"], l["end"]
    print(f"{k:4s} {s:6.2f}-{e:6.2f}  head {pk(s, s + .02):6.1f} dB  tail {pk(e - .02, e):6.1f} dB  last-80ms {pk(e - .08, e):6.1f}")
