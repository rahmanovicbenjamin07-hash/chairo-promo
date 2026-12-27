"""top.py: the loudest 0.2 s of the finished mix (mix.wav) at every main hit, and of every line; + the 12 loudest places of the film"""
import json, re, subprocess, numpy as np
Z = json.loads(re.search(r"window\.Z\.T = (\{.*\});", open("timing-real.js").read())[1]); T, C = Z["lines"], Z["cues"]; SR = 48000
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "assets/audio/mix.wav", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
h = SR // 50; e = np.array([np.mean(x[i:i + SR // 5] ** 2) for i in range(0, len(x) - SR // 5, h)]); d = 10 * np.log10(e + 1e-12); g = lambda a, b: round(float(d[max(0, int(a * 50)):max(1, int(b * 50))].max()), 1)
print("hits:", {k: g(C[k] - .1, C[k] + w) for k, w in (("cr1", .35), ("slam", .2), ("slide", .5), ("bip3", .3), ("flop", .2), ("tw2", .2), ("jump", .02), ("on7", .2), ("door", .1), ("sit", .2), ("jack", .4))})
print("lines:", {k: g(v["start"], v["end"] - .2) for k, v in T.items()})
o = []; q = d.copy()
for _ in range(12): i = int(q.argmax()); o.append((round(i / 50, 2), round(float(q[i]), 1))); q[max(0, i - 15):i + 15] = -99
print("loudest:", o)
