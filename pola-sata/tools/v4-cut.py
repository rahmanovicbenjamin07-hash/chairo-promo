"""v4-cut.py: ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line, the owner's voice EQ, and <line>.json with word starts
(read off a spectrogram, NOT only Whisper: the cues hang on them). From ../samo-upalim-masinicu/tools/v4-cut.py. d3 ends inside a word: "auto|busu"."""
import subprocess, json, os
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(HERE, "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
H, O, D, G = "haris-all", "otac-all", "dino-all", "cura-all"
# line: (take, from, to, "words", [start of every word in raw seconds])
C = {
 "h1": (H, 0, 3.78, "Zakasnio sam kod frizera pola sata i umalo ostao bez cure", [.03, .62, .87, 1.07, 1.51, 1.74, 2.3, 2.44, 2.64, 3.02, 3.16]),
 "h2": (H, 3.98, 6.64, "Ma zaboravio Šta je pola sata", [4.02, 4.45, 5.56, 5.86, 5.97, 6.2]),
 "h3": (H, 6.96, 9.26, "Isto veče prva večera kod moje cure", [7.01, 7.34, 7.88, 8.1, 8.4, 8.55, 8.82]),
 "h4": (H, 9.48, 10.46, "Strašno", [9.54]),
 "h6": (H, 10.56, 11.42, "Ja ću", [10.65, 11.02]),
 "h7": (H, 11.54, 12.86, "Mjesec dana poslije", [11.61, 11.98, 12.36]),
 "h8": (H, 12.98, 14.8, "Ma imam još dva sata", [13.03, 13.62, 13.8, 14.05, 14.3]),
 "o1": (H, 15.08, 16.88, "Frizeru nek stignu na vrijeme", [15.13, 15.6, 15.8, 16.1, 16.25]),
 "f1": (O, 0, 1.78, "Ode torta prije autobusa", [.02, .3, .66, .98]),
 "f2": (O, 2.08, 3.14, "Bila je torta", [2.12, 2.42, 2.56]),
 "f3": (O, 3.38, 6.04, "Pola sata na kiši jer se vozač ŠIŠAO", [3.42, 3.75, 4.08, 4.22, 4.6, 4.8, 4.98, 5.25]),
 "f4": (O, 6.24, 8.3, "Neka budala zakasnila kod frizera", [6.28, 6.67, 7.1, 7.52, 7.72]),
 "f5": (O, 8.66, 10.94, "Fina frizura vozač ima istu", [8.72, 9.0, 9.83, 10.26, 10.45]),
 "f7": (O, 11.2, 11.68, "Kreni", [11.24]),
 "d1": (D, .04, 2.64, "Brate ja u šest vozim autobus", [.08, .75, .93, 1.03, 1.52, 1.83]),
 "d2": ("dino-b", 0, 3.42, "Neki lik ZAKASNIO kod frizera pa kasnim i JA", [.02, .5, .74, 1.38, 1.5, 2.2, 2.36, 2.8, 2.9]),   # v4: angry (the first take was cheerful)
 "d3": (D, 6.55, 8.06, "Ostao vam kišobran u auto", [6.6, 7.0, 7.17, 7.6, 7.68]),
 "d4": ("dino-d", .11, 1.12, "To si TI", [.13, .33, .7]),   # v5: longer (owner); v1-v4 = "TI?!" (D, 8.7, 9.36)
 "g1": (G, 0, 1.92, "Tata Šta je to", [.08, .9, 1.17, 1.34]),
 "cta": ("haris-vidio-je", 20.11, 22.95, "Klikni link u bio tamo imaš aplikaciju besplatno", [20.16, 20.38, 20.72, 20.84, 21.24, 21.42, 21.68, 22.15]),   # the same voice, already recorded for vidio-je
}
CUTOFF = {"d3"}   # ends hard, inside a word
UP = {}     # line: [(from, to (seconds in the cut line), dB)]: a swallowed end
TONE = {"h1": 5, "h3": 2, "d3": 3, "f5": 3}   # dB at 2.5 kHz: some lines came out duller than the rest of the same voice
def one(k):
    src, a, b, txt, st = C[k]; ws = txt.split(); assert len(ws) == len(st), k; d = b - a; fo = .004 if k in CUTOFF else .04
    sh = "".join(f",volume='pow(10,{g}/20*clip((t-{t})/0.01,0,1)*clip(({u}-t)/0.01,0,1))':eval=frame" for t, u, g in UP.get(k, []))
    if k in TONE: sh += f",equalizer=f=2500:t=o:w=1.6:g={TONE[k]},equalizer=f=400:t=o:w=1:g={-TONE[k] / 3:.1f}"
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000{sh},{EQ},afade=t=in:d=0.01,afade=t=out:st={d - fo:.3f}:d={fo}", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    json.dump({"words": [[round(s - a, 3), w] for s, w in zip(st, ws)]}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
with ThreadPoolExecutor(8) as x: list(x.map(one, C))
