"""loud.py: the loudest 200 ms and 50 ms of the sounds (fx.wav) around every event of the mix, against the bed just before it, loudest first. Shows which effect is the loudest of the film and which ones drown in the street"""
import json, subprocess, numpy as np
SR = 48000; x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "assets/audio/fx.wav", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
d = lambda v: 20 * np.log10(max(1e-6, v)); w = lambda s, n: max((np.sqrt(np.mean(s[i:i + n] ** 2)) for i in range(0, max(1, len(s) - n), n // 4)), default=0)
o = []
for t, k, _ in json.load(open("assets/audio/sfx-events.json")):
    s = x[int(max(0, t - .03) * SR):int((t + .4) * SR)]; b = x[int(max(0, t - 1) * SR):int((t + 1) * SR)]; h = SR // 50; f = np.percentile([np.sqrt(np.mean(b[i:i + h] ** 2)) for i in range(0, len(b) - h, h)], 25); o.append((d(w(s, SR // 5)), d(w(s, SR // 20)), d(np.abs(s).max()), d(f), k, t))
for a, b, p, f, k, t in sorted(o, reverse=True): print(f"{k}@{t}: 200ms {a:.0f} 50ms {b:.0f} pk {p:.0f} over bed {b - f:.0f}", end=" | ")
print()
