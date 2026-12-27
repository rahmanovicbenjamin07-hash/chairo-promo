"""map.py [from to]: one row per 0.1 s: voice, effects + bed (before the master), finished mix (dB RMS), and which cues start there. Reads like a score; nobody can listen here"""
import json, re, subprocess, sys, numpy as np
T = json.loads(re.search(r"window\.Z\.T = (\{.*\});", open("timing-real.js").read())[1]); SR = 48000
L = lambda f: np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
vo, fx, mx = [L(f"assets/audio/{n}.wav") for n in ("vo", "fx", "mix")]; d = lambda x: max(-99, 20 * np.log10(max(1e-6, np.sqrt(np.mean(x ** 2)))))
ev = json.load(open("assets/audio/sfx-events.json")); a, b = (float(sys.argv[1]), float(sys.argv[2])) if len(sys.argv) > 2 else (0, T["total"]); h = SR // 10
for i in range(int(a * 10), int(b * 10)):
    t = i / 10; s = slice(i * h, (i + 1) * h); ln = next((k for k, v in T["lines"].items() if v["start"] <= t + .05 <= v["end"]), "")
    print(f"{t:5.1f} {ln:4s} vo {d(vo[s]):4.0f} fx {d(fx[s]):4.0f} mix {d(mx[s]):4.0f} {'#' * max(0, int((d(fx[s]) + 60) / 2)):28s}", " ".join(k for q, k, _ in ev if t <= q < t + .1))
