"""cues.py: every sound against its cue: file onset (when the piece reaches -12 dB of its peak) = ms after the cue, and how far it rises over what was there just before, in fx.wav (sounds + bed, after ducking) and in the mix"""
import json, re, subprocess, numpy as np
SR = 48000; L = lambda f: np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
P = json.load(open("assets/audio/plan.json")); fx, mx = L("assets/audio/fx.wav"), L("assets/audio/mix.wav"); d = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9); n = {}; src = {}
hi = lambda x: np.diff(x, prepend=x[:1])   # tilt: clicks and cracks count, rumble doesn't
for e in sorted(P["ev"], key=lambda e: e["t"]):
    k = n[e["k"]] = n.get(e["k"], -1) + 1; fr = e["from"][k % len(e["from"])] if isinstance(e["from"], list) else e["from"]
    if e["f"] not in src: src[e["f"]] = L(e["f"])
    s = np.abs(src[e["f"]][int(fr * SR):int((fr + e["dur"]) * SR)]); pk = s.max(); on = int(np.argmax(s > pk * .25)) / SR; hit = int(np.argmax(s > pk * .35)) / SR if "ph" in e else 0; at = e["t"] + on - hit
    w = min(.12, e["dur"] / 2); i = int(at * SR); a, b, c = max(0, i - int(.06 * SR)), i, i + int(w * SR); print(f"{e['t']:6.2f} {e['k']:8} onset {1000 * (on - hit):+4.0f} ms  fx {d(fx[b:c]):6.1f} rise {d(fx[b:c]) - d(fx[a:b]):+5.1f}  bright rise {d(hi(fx[b:c])) - d(hi(fx[a:b])):+5.1f}  mix rise {d(mx[b:c]) - d(mx[a:b]):+5.1f}")
T = json.loads(re.search(r"window\.Z\.T = (\{.*\});", open("timing.js").read())[1]); h = int(.05 * SR); q = [(d(mx[i:i + 4 * h]), i / SR) for i in range(0, len(mx) - 4 * h, h)]; q.sort(reverse=True); o = []
for v, t in q:
    if all(abs(t - u) > .5 for _, u in o): o.append((v, t))
    if len(o) == 8: break
print("loudest 0.2 s:", "  ".join(f"{v:.1f} @ {t:.2f}" for v, t in o)); print("slam", T["cues"]["slam"])
