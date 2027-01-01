"""v4-cut.py: ElevenLabs takes (one call per character, the whispers and the last shout in their own; assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read off a spectrogram, NOT only Whisper: the cues hang on them). From ../pod-peskirom/tools/v4-cut.py. The free voices stay in assets/vo (remove `takes` in config.js to hear them)."""
import subprocess, json, os
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(HERE, "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
EQW = "highpass=f=110,equalizer=f=380:t=q:w=1.2:g=-3,equalizer=f=3000:t=q:w=1:g=2"   # whispered: it is mostly breath already, no extra hiss
K, KS, H, HS, A, AV, D = "kenan-all", "kenan-sapat", "haris-all", "haris-sapat", "lana-all", "lana-vika", "dino-aww"
# line: (take, from, to, "words", [start of every word in raw seconds])
C = {
 "l1": (H, .03, 1.99, "Kenane hoću na nulu", [.06, .72, 1.17, 1.33]),
 "l2": (K, .0, 2.36, "Lana muž ti ide na nulu", [.03, .7, 1.17, 1.32, 1.54, 1.7]),
 "l3": (A, .0, 2.4, "Napokon Bit će frajer", [.03, 1.14, 1.44, 1.67]),
 "l4": (KS, .06, 1.97, "Brate šta je ovo", [.1, .88, 1.35, 1.53]),
 "l5": (HS, .02, .88, "Šta", [.05]),
 "l6": (KS, 2.36, 3.25, "Ko je Ana", [2.39, 2.5, 2.74]),
 "l7": (HS, 1.08, 3.88, "Imao sam osamnaest Zaboravio sam", [1.12, 1.43, 1.64, 2.75, 3.42]),
 "l8": (KS, 3.52, 4.9, "Šuti sredit ću", [3.55, 4.11, 4.58]),
 "l9": (A, 2.7, 4.18, "Šta vi to šapućete", [2.74, 3.11, 3.24, 3.33]),
 "l10": (K, 2.46, 3.27, "Ništa", [2.5]),
 "l10h": (H, 2.22, 3.12, "Ništa", [2.25]),
 "l11": (A, 4.55, 5.54, "Šta to kriješ", [4.58, 4.86, 5.0]),
 "l12": (K, 3.27, 4.66, "Iznenađenje", [3.29]),
 "l13": (A, 5.94, 6.86, "Lana", [5.98]),
 "l14": (A, 7.16, 9.26, "Tetovirao si MENE", [7.19, 7.92, 8.49]),
 "l15": (H, 3.4, 5.06, "Pa koga ću drugog", [3.43, 3.9, 4.27, 4.48]),
 "l16": (D, 1.35, 2.5, "Awww", [1.38]),
 "l17": (AV, .0, 1.48, "KO JE ANA", [.02, .42, .82]),
 "o1": (K, 4.82, 7.95, "Frizeru tajne čuvaj ti a termine Chairo", [4.87, 5.62, 5.98, 6.36, 6.76, 6.95, 7.45]),
 "cta": ("kenan-mali-pita", 18.0, 20.7, "Klikni link u bio tamo imaš aplikaciju besplatno", [18.08, 18.35, 18.55, 18.62, 19.14, 19.33, 19.55, 20.05]),   # the same voice, already recorded for mali-pita-za-tebe
}
UP = {"l9": [(.86, 1.45, 6)], "l12": [(0, .2, 6)], "l14": [(1.3, 1.56, 6)]}   # line: [(from, to (seconds in the cut line), dB)]: a swallowed start or end
OUT = {"l7": (2.5, 2.68)}   # line: (from, to) raw seconds taken out: a breath between two sentences
def one(k):
    src, a, b, txt, st = C[k]; ws = txt.split(); assert len(ws) == len(st), k; d = b - a; o = OUT.get(k); cut = o[1] - o[0] if o else 0
    sh = "".join(f",volume='pow(10,{g}/20*clip((t-{t})/0.01,0,1)*clip(({u}-t)/0.01,0,1))':eval=frame" for t, u, g in UP.get(k, []))
    e = EQW if src in (KS, HS) else EQ; end = f"{sh},{e},afade=t=in:d=0.012,afade=t=out:st={d - cut - .04:.3f}:d=0.04"
    if o: f = f"[0:a]asplit[p][q];[p]atrim={a}:{o[0]},asetpts=PTS-STARTPTS,aresample=48000,afade=t=out:st={o[0] - a - .02:.3f}:d=0.02[x];[q]atrim={o[1]}:{b},asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.02[y];[x][y]concat=n=2:v=0:a=1{end}"
    else: f = f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000{end}"
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-filter_complex", f, "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    json.dump({"words": [[round(s - a - (cut if o and s >= o[1] else 0), 3), w] for s, w in zip(st, ws)]}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
with ThreadPoolExecutor(8) as x: list(x.map(one, C))
