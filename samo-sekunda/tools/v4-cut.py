#!/usr/bin/env python3
"""ElevenLabs takes (one call per character, assets/vo-takes/raw/<character>-all.mp3) -> one wav per line, cut in the pauses, + word times.
     python3 tools/v4-cut.py"""
import json, os, subprocess
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); D = "assets/vo-takes/"
CUT = {"l1": ("kenan", 0, 2.05), "l3": ("kenan", 2.2, 5.58), "l7b": ("kenan", 4.78, 5.58), "l14": ("kenan", 5.62, 7.15), "l17": ("kenan", 7.17, 8.74), "l20": ("kenan", 8.76, 11.95), "l22": ("kenan", 11.97, 12.78), "cta": ("kenan", 12.8, 17.44),
  "l2": ("tarik", 0, 2.85), "l4": ("tarik", 2.86, 4.34), "l6": ("tarik", 4.36, 6.17), "l8": ("tarik", 6.18, 7.14), "l10": ("tarik", 7.16, 8.32), "l12": ("tarik", 8.33, 9.75), "l16": ("tarik", 9.78, 11.08), "l18": ("tarik", 11.1, 11.9), "l24": ("tarik", 11.92, 12.88),
  "l7": ("haris", 0, 1.12), "l5": ("haris", 1.13, 2.1), "l19": ("haris", 2.12, 3.8), "l21": ("haris", 3.82, 6.32), "l9": ("adnan", 0, .82), "l13a": ("adnan", .83, 1.78), "l11": ("dino", 0, 2.85), "l13b": ("dino", 2.86, 3.85), "l15": ("dino", 3.86, 5.08),
  "l23": ("sara", 0, 1.33), "l25": ("sara", 1.35, 2.72)}
TXT = {"l1": "Samo sekunda brate. Halo?", "l2": "Kenane, u osam Sara dolazi po mene!", "l3": "Sutra? U pet ne može. U šest ne može.", "l4": "Kenane? Kenane!", "l5": "A u sedam?", "l6": "Prekini brate, mene šiša!", "l7": "Samo sekunda.", "l7b": "Ne može.", "l8": "Krenula je!", "l9": "Prvi put?", "l10": "Koliko vi čekate?", "l11": "Od podne. Došao samo na frizuru.", "l12": "Zovem ga da me spusti.", "l13a": "Ne zovi!", "l13b": "Ne zovi!", "l14": "Halo? Samo sekunda.", "l15": "Svi smo zvali.", "l16": "Kenane, Tarik je!", "l17": "Tarik? Pa gdje si ti?", "l18": "Gore.", "l19": "Kenane, a petak?", "l20": "Harise, ne zovi. Otvori Chairo, vidiš šta je slobodno.", "l21": "Petak... u pet. Zakazano.", "l22": "Drž' se.", "l23": "Jesi dugo čekao?", "l24": "Sekundu.", "l25": "Samo sekunda.", "cta": "Nek ti klijenti zakazuju sami preko aplikacije. Klikni link u bio, tamo imaš sve."}
SFX = {"scream-a": ("adnan", 1.79, 2.72, .85), "scream-d": ("dino", 5.16, 6.24, .86), "aj-a": ("adnan", 3.07, 3.84, 1), "aj-d": ("dino", 6.47, 7.44, 1)}      # their screams (slowed a little so the held "a" reaches the splat) and groans
TEMPO = {"l2": 1.25, "l3": 1.14, "l6": 1.15, "l11": 1.16, "l12": 1.15, "l19": 1.15, "l18": 1, "l22": 1.05, "l24": 1.05, "cta": 1.05}; BASE = 1.1
# word times (s in the cut line before the tempo change), read from spectrograms; only the lines whose inner words drive a cue need them, the rest = the whole line
FIX = {"l3": [[.14, .53], [.90, .99], [1.05, 1.2], [1.26, 1.36], [1.36, 1.70], [1.96, 2.06], [2.1, 2.52], [2.60, 2.7], [2.7, 3.22]], "l4": [[.10, .53], [.89, 1.38]], "l19": [[.08, .64], [.73, .97], [1.06, 1.54]], "l21": [[.12, .66], [.80, .9], [.9, 1.30], [1.52, 2.22]], "l7b": [[.02, .12], [.12, .64]]}
for k, (ch, a, b) in CUT.items():
    v = TEMPO.get(k, BASE); subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a), "-t", str(b - a), "-i", f"{D}raw/{ch}-all.mp3", "-af", f"atempo={v}", "-ac", "1", "-ar", "48000", f"{D}{k}.wav"], check=True); W = TXT[k].split(); n = (b - a) / v
    t = [[round(p / v, 3), round(q / v, 3)] for p, q in FIX[k]] if k in FIX else [[round(i * n / len(W), 3), round((i + 1) * n / len(W), 3)] for i in range(len(W))]
    assert len(t) == len(W), k; json.dump({"words": [[p, q, w] for (p, q), w in zip(t, W)]}, open(D + k + ".json", "w"), ensure_ascii=False)
for k, (ch, a, b, v) in SFX.items(): subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a), "-t", str(b - a), "-i", f"{D}raw/{ch}-all.mp3", "-af", f"atempo={v}", "-ac", "1", "-ar", "48000", f"assets/sfx/{k}.wav"], check=True)
