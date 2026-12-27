"""loud.py: the loudest 200 ms and 50 ms of the sounds (fx.wav) around every event of the mix, loudest first; plus the stroke. Shows which effect is the loudest of the film"""
import json, re, subprocess, numpy as np
T = json.loads(re.search(r"window\.Z\.T = (\{.*\});", open("timing-real.js").read())[1])["cues"]; SR = 48000
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "assets/audio/fx.wav", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
d = lambda v: 20 * np.log10(max(1e-6, v)); w = lambda s, n: max((np.sqrt(np.mean(s[i:i + n] ** 2)) for i in range(0, max(1, len(s) - n), n // 4)), default=0)
ev = [(t, k) for t, k, _ in json.load(open("assets/audio/sfx-events.json"))] + [(T["on7"] + .02, "STROKE")]
o = []
for t, k in ev: s = x[int(max(0, t - .02) * SR):int((t + (.42 if k == "STROKE" else .45)) * SR)]; o.append((d(w(s, SR // 5)), d(w(s, SR // 20)), d(np.abs(s).max()), k, t))
for a, b, p, k, t in sorted(o, reverse=True): print(f"{k}@{t}: 200ms {a:.1f} 50ms {b:.1f} pk {p:.1f}", end=" | ")
print()
