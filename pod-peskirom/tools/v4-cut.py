"""v4-cut.py: ElevenLabs takes (one call per character + one for Haris's shouts, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read off a spectrogram, NOT only Whisper: the cues hang on them). From ../samo-upalim-masinicu/tools/v4-cut.py. The free voices stay in assets/vo (remove `takes` in config.js to hear them)."""
import subprocess, json, os
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(HERE, "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
K, H, V, D, A = "kenan-all", "haris-all", "haris-vika", "dino-all", "amra-all"
# line: (take, from, to, "words", [start of every word in raw seconds])
C = {
 "l1": (H, .03, 3.6, "Kenane ja sam Dini ogrebao auto Nemoj mu reć", [.08, .82, 1.02, 1.24, 1.5, 2.01, 2.67, 3.07, 3.18]),
 "l3": (H, 3.77, 7.86, "Ma kakvi misli da je komšinica Dvije godine s njom ne priča", [3.83, 4.14, 4.67, 5.02, 5.12, 5.24, 6.17, 6.52, 6.95, 7.06, 7.2, 7.38]),
 "l7": (H, 8.02, 10.92, "Gledam filmove na tvoj račun Četiri godine", [8.06, 8.53, 8.95, 9.1, 9.4, 9.92, 10.42]),
 "l9": (H, 11.02, 12.34, "Brkovi ti ne stoje", [11.06, 11.6, 11.7, 11.81]),
 "l13": (H, 12.46, 13.8, "Ja ću u pet", [12.51, 12.87, 13.09, 13.29]),
 "l5": (V, 0, .9, "Dino", [.02]),
 "l11": (V, 1.15, 2.2, "Lagao sam", [1.19, 1.71]),
 "l19h": (V, 2.35, 3.12, "Nema", [2.38]),
 "l4": (D, .02, 1.6, "Nema veze brate", [.05, .47, .86]),
 "l6": (D, 1.83, 4.33, "Bicikl ti nije ukraden Prodao sam ga", [1.87, 2.35, 2.42, 2.7, 3.52, 3.85, 4.09]),
 "l8": (D, 4.52, 7.25, "Potrošio sam ti parfem Unutra je voda", [4.56, 5.11, 5.33, 5.5, 6.21, 6.67, 6.77]),
 "l10": (D, 7.31, 8.6, "Reko si da mi stoje", [7.35, 7.7, 7.87, 7.96, 8.06]),
 "l12": (D, 8.62, 10.0, "Nikad više pored tebe", [8.66, 9.07, 9.37, 9.6]),
 "l14": (D, 10.13, 11.32, "A ja u sedam", [10.17, 10.29, 10.56, 10.71]),
 "l16": (D, 11.41, 12.12, "A moja", [11.45, 11.55]),
 "l19d": (D, 12.17, 12.92, "Nema", [12.21]),
 "l2": (K, .02, 1.985, "Harise pametno je šutit", [.04, 1.02, 1.38, 1.47]),
 "l15": (K, 2.63, 8.05, "Kad smo već iskreni Harise ona crta na obrvi Nije to bila moda", [2.67, 2.95, 3.2, 3.42, 4.52, 5.47, 5.69, 6.02, 6.15, 6.83, 7.18, 7.3, 7.6]),
 "l17": (K, 8.29, 9.43, "Komšinice", [8.33]),
 "l19": (K, 9.44, 10.32, "Nema", [9.47]),
 "o1": (K, 10.46, 12.52, "Frizeru za tebe ima nešto novo", [10.5, 11.11, 11.37, 11.6, 11.82, 12.14]),
 "l18": (A, .06, 1.2, "Ima li šta novo", [.1, .24, .32, .58]),
 "cta": ("kenan-mali-pita", 18.0, 20.7, "Klikni link u bio tamo imaš aplikaciju besplatno", [18.08, 18.35, 18.55, 18.62, 19.14, 19.33, 19.55, 20.05]),   # the same voice, already recorded for mali-pita-za-tebe
}
UP = {"l3": [(3.82, 4.09, 6)], "l4": [(1.1, 1.58, 5)], "l6": [(2.06, 2.5, 5)], "l1": [(.38, .78, 4), (2.24, 2.5, 4)], "l5": [(0, .24, 5)], "l11": [(.36, .56, 3)]}   # line: [(from, to (seconds in the cut line), dB)]: a swallowed end
def one(k):
    src, a, b, txt, st = C[k]; ws = txt.split(); assert len(ws) == len(st), k; d = b - a
    sh = "".join(f",volume='pow(10,{g}/20*clip((t-{t})/0.01,0,1)*clip(({u}-t)/0.01,0,1))':eval=frame" for t, u, g in UP.get(k, []))
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000{sh},{EQ},afade=t=in:d=0.012,afade=t=out:st={d - .04:.3f}:d=0.04", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    json.dump({"words": [[round(s - a, 3), w] for s, w in zip(st, ws)]}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
with ThreadPoolExecutor(8) as x: list(x.map(one, C))
