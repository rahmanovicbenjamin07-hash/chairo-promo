"""measure.py [quiet dB]: the final mix in numbers, in REAL seconds (story time / speed). Voice over sounds per line, quiet stretches, loudness, every sound against its cue and against what lies under it."""
import json, re, subprocess, sys, numpy as np
Z = json.loads(re.search(r"window\.Z\.T = (\{.*\});", open("timing.js").read())[1]); SP = Z["speed"]; SR = 48000; Q = float(sys.argv[1]) if len(sys.argv) > 1 else -45
L = lambda f: np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-af", "pan=mono|c0=0.5*c0+0.5*c1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
vo, fx, mx = [L(f"assets/audio/{n}.wav") for n in ("vo", "fx", "mix")]; d = lambda x: 20 * np.log10(max(1e-6, float(np.sqrt(np.mean(x ** 2)))) if len(x) else 1e-6)
r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", "assets/audio/mix.wav", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr.split("Summary:")[-1]
print("loudness", re.search(r"I:\s+(-?[\d.]+)", r)[1], "LUFS, true peak", re.findall(r"Peak:\s+(-?[\d.]+)", r)[-1], "dBTP, length %.3f" % (len(mx) / SR))
print("voice over sounds:", " ".join(f"{k}:{d(vo[int(v['start'] / SP * SR):int(v['end'] / SP * SR)]) - d(fx[int(v['start'] / SP * SR):int(v['end'] / SP * SR)]):.0f}" for k, v in Z["lines"].items()))
h = SR // 50; lv = np.array([d(mx[i:i + h]) for i in range(0, len(mx) - h, h)])
def quiet(th):
    o = []; i = 0
    while i < len(lv):
        j = i
        while j < len(lv) and lv[j] < th: j += 1
        if j - i >= 5: o.append(f"{i / 50:.2f}-{j / 50:.2f} (mean {lv[i:j].mean():.0f})")
        i = max(j, i + 1)
    return o
for th in (Q, -38, -34): print(f"under {th:.0f} dB:", ", ".join(quiet(th)) or "none")
vl = np.array([d(vo[i:i + h]) for i in range(0, len(vo) - h, h)]); i = 0; g = []
while i < len(vl):
    j = i
    while j < len(vl) and vl[j] < -42: j += 1
    if j - i >= 8: g.append(f"{i / 50:.2f}-{j / 50:.2f}")
    i = max(j, i + 1)
print("no voice for 0.16 s or more:", ", ".join(g))
print("level map (0.25 s steps, dB):"); print(" ".join(f"{d(mx[i:i + SR // 4]):.0f}" for i in range(0, len(mx) - SR // 4, SR // 4)))
w = SR // 20; print("sounds: name, cue, first audible, loudest | its peak 50 ms in the sound mix, over the 0.3 s before it")
for t, k, hit, st, on, pk, ln in json.load(open("assets/audio/sfx-events.json")):
    a = [d(fx[i:i + w]) for i in range(int(max(0, st) * SR), int((st + ln) * SR), w // 2)]; b = d(fx[int(max(0, st - .3) * SR):int(max(.02, st) * SR)]); print(f"  {k:9} cue {t:6.2f} on {on - t:+.2f} loudest {pk - t:+.2f} len {ln:.2f} | {max(a):5.0f} dB, {max(a) - b:+.0f}")
