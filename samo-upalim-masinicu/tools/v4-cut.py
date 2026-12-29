"""v4-cut.py: ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read off a spectrogram, NOT only Whisper: the cues hang on them). From ../mali-pita-za-tebe/tools/v4-cut.py.
l2, l5, l6 end where the clipper cuts the speaker off; REST = what he or she goes on saying under it (faint, muffled)."""
import subprocess, json, os
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(HERE, "..", "assets/vo-takes"); X = os.path.join(HERE, "..", "assets/sfx")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
K, I, Z, H = "kenan-all", "klijent-all", "zena-all", "haris-all"
# line: (take, from, to, "words", [start of every word in raw seconds])
C = {
 "l1": (K, 0, 3.62, "Kad klijent krene pričat gluposti ja samo upalim mašinicu", [.02, .22, .53, .81, 1.15, 2.04, 2.2, 2.48, 2.78]),
 "l4": (K, 3.83, 5.1, "Probo sam i kući", [3.88, 4.22, 4.44, 4.62]),
 "l8": (K, 5.27, 5.84, "Da", [5.31]),
 "o1": (K, 6.04, 9.86, "Frizeru za gluposti imaš mašinicu a za termine Čeiro", [6.08, 6.68, 6.84, 7.28, 7.52, 8.12, 8.36, 8.68, 9.3]),
 "l2": (I, 0, 1.185, "Imam jednu investiciju", [.01, .27, .47]),
 "l3": (I, 4.56, 7.0, "Kenane ti me jedini slušaš", [4.61, 5.48, 5.6, 5.72, 6.32]),
 "l5": (Z, 0, 3.11, "Kad ćeš okačit onu policu Stoji tu već tri mje", [.02, .2, .5, .9, 1.2, 2.03, 2.34, 2.42, 2.7, 2.8]),
 "l6": (H, .1, 1.765, "Bil ti za milion maraka", [.13, .38, .5, .66, 1.27]),
 "l7": (H, 4.02, 5.56, "I Da il ne", [4.07, 4.62, 4.92, 5.1]),
 "cta": ("kenan-mali-pita", 18.0, 20.7, "Klikni link u bio tamo imaš aplikaciju besplatno", [18.08, 18.35, 18.55, 18.62, 19.14, 19.33, 19.55, 20.05]),   # the same voice, already recorded for mali-pita-za-tebe
}
CUTOFF = {"l2", "l5", "l6"}   # ends hard, inside or right behind a word
UP = {"l1": [(3.27, 3.55, 6)], "l3": [(1.78, 2.42, 4)]}   # line: [(from, to (seconds in the cut line), dB)]: a swallowed end
REST = {"under": (I, 1.185, 4.0), "rest-l5": (Z, 3.11, 5.4)}
def one(k):
    src, a, b, txt, st = C[k]; ws = txt.split(); assert len(ws) == len(st), k; d = b - a; fo = .004 if k in CUTOFF else .04
    sh = "".join(f",volume='pow(10,{g}/20*clip((t-{t})/0.01,0,1)*clip(({u}-t)/0.01,0,1))':eval=frame" for t, u, g in UP.get(k, []))
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000{sh},{EQ},afade=t=in:d=0.012,afade=t=out:st={d - fo:.3f}:d={fo}", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    json.dump({"words": [[round(s - a, 3), w] for s, w in zip(st, ws)]}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
def rest(k):
    src, a, b = REST[k]; subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,lowpass=f=1500,volume=6dB,atempo=1.1", "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", f"{X}/{k}.wav"], check=True)
with ThreadPoolExecutor(8) as x: list(x.map(one, C)); list(x.map(rest, REST))
