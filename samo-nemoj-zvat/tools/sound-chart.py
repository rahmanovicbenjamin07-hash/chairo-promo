"""sound-chart.py out.png [stem.wav name …]: the film's sound as a picture, four rows of 11 s: voices, all other sounds, cues, lines; for people who can't listen to it here"""
import json, re, subprocess, sys, numpy as np
from PIL import Image, ImageDraw, ImageFont
SR = 48000; Z = json.loads(re.search(r"window\.Z\.T = (\{.*\});", open("timing.js").read())[1]); ev = json.load(open("assets/audio/sfx-events.json"))
L = lambda f: np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
vo, fx = L("assets/audio/vo.wav"), L("assets/audio/fx.wav"); W, RH, R = 2000, 330, 11.0; rows = int(np.ceil(Z["total"] / R)); im = Image.new("RGB", (W, RH * rows), "#fbfaf6"); d = ImageDraw.Draw(im); F = ImageFont.load_default(13); F2 = ImageFont.load_default(11)
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-6)
for r in range(rows):
    y0 = r * RH + 200; d.line([(0, y0), (W, y0)], fill="#999"); X = lambda t: (t - r * R) / R * W
    for px in range(W):
        t = r * R + px / W * R; i = int(t * SR); n = SR // 100
        if i + n >= len(vo): break
        a, b = db(vo[i:i + n]), db(fx[i:i + n]); d.line([(px, y0), (px, y0 - max(0, (a + 60) * 2.3))], fill="#b9c7dc") if a > -60 else None; h = max(0, (b + 60) * 2.3); d.line([(px, y0 - h - 1), (px, y0 - h + 2)], fill="#c0392b")
    for k in range(5): d.text((2, y0 - (k * 10 + 10) * 2.3 - 7), str(-50 + k * 10), fill="#888", font=F2)
    for k, v in Z["lines"].items():
        if r * R <= v["start"] < (r + 1) * R: d.text((X(v["start"]), y0 - 192), k + " " + v["text"][:44], fill="#234", font=F)
    last = [-99] * 9
    for t, k, _ in ev:
        if r * R <= t < (r + 1) * R:
            x = X(t); j = next((j for j in range(9) if last[j] < x - 2), 8); last[j] = x + d.textlength(k, font=F2) + 4; d.line([(x, y0), (x, y0 + 5 + j * 13)], fill="#c0392b" if not re.match("spU|spD|cr_", k) else "#2e8b57"); d.text((x + 1, y0 + 3 + j * 13), k, fill="#7a1f14" if not re.match("spU|spD|cr_", k) else "#1d6b3f", font=F2)
im.save(sys.argv[1])
