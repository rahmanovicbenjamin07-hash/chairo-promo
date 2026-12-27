"""gaps.py [mix.wav | film.mp4 …]: RMS (dB) of the mix in every gap between two replies, and per line voice / effects / bed; first argument = compare file with its own timing-real.js as 2nd argument"""
import json, re, subprocess, sys, numpy as np
SR = 48000
L = lambda f: np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
T = lambda f: json.loads(re.search(r"window\.Z\.T = (\{.*\});", open(f).read())[1])
d = lambda x: 20 * np.log10(max(1e-6, np.sqrt(np.mean(x ** 2)))) if len(x) else -120
def gaps(m, t):
    x, q = L(m), T(t); l = list(q["lines"].items()); o = []
    # 50 ms frames, voices taken out by their times; percentiles = how busy the floor is
    on = np.zeros(len(x), bool)
    for k, v in l: on[int((v["start"] - .02) * SR):int((v["end"] + .02) * SR)] = 1
    h = SR // 20; fr = [d(x[i:i + h]) for i in range(0, len(x) - h, h) if not on[i:i + h].any() and not (q["cues"].get("sil", q["cues"].get("flop", 0) + .26) - .02 < i / SR < q["cues"]["jk2"]) and i / SR < q["cues"]["cta"]]
    all_ = [d(x[i:i + h]) for i in range(0, len(x) - h, h) if not (q["cues"].get("sil", q["cues"].get("flop", 0) + .26) - .05 < i / SR < q["cues"]["jk2"])]
    print(m, "gap frames", len(fr), "p10/p50/p90 dB:", [round(float(np.percentile(fr, p)), 1) for p in (10, 50, 90)], "| all frames p5:", round(float(np.percentile(all_, 5)), 1))
a = sys.argv[1:] or ["assets/audio/mix.wav", "timing-real.js"]
for i in range(0, len(a), 2): gaps(a[i], a[i + 1])
