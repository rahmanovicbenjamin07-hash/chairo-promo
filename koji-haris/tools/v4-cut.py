"""v4-cut.py: ElevenLabs takes (assets/vo-takes/raw, one call per character + the shouts and the laugh in their own calls) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read off a spectrogram, NOT only Whisper: mouths and cues hang on them). From ../na-zvucniku/tools/v4-cut.py. The free voices stay in assets/vo (remove `takes` in config.js to hear them)."""
import subprocess, json, os
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(HERE, "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
H, T, K, V, S, P = "haris-all", "haris-ti", "kenan-all", "kenan-vice", "selma-all", "selma-prank"
# line: (take, [(from, to), …] parts that are joined, "words", [start of every word in raw seconds])
C = {
 "l1": ("kenan-cura", [(.15, 1.14), (1.28, 2.0)], "Samo da se javim cura je", [.17, .5, .61, .74, 1.39, 1.7]),   # v10: "cura je", so it is a person, not an order
 "l2": (S, [(.08, .80), (1.19, 2.54)], "Hej moramo razgovarat", [.1, 1.22, 1.66]),
 "l3": (S, [(3.09, 4.84)], "Mislim da ovo više ne ide", [3.11, 3.59, 3.7, 3.91, 4.24, 4.37]),
 "l4": (H, [(0, 1.38)], "Je l' ovaj ozbiljan", [.05, .17, .27, .62]),
 "l5": (H, [(1.71, 4.42)], "Meni britva na vratu a njega cura OSTAVLJA", [1.75, 2.1, 2.46, 2.6, 3.01, 3.08, 3.38, 3.8]),
 "l6": (H, [(4.86, 5.72)], "Ja odoh", [4.9, 5.1]),
 "l7": (V, [(0, 1.26)], "KAKO NE IDE", [.03, .5, .72]),
 "l8": (V, [(1.75, 4.38)], "Pet godina Selma PET GODINA", [1.78, 2.15, 2.64, 3.29, 3.65]),
 "l9": (K, [(2.27, 3.95)], "Ima neko drugi", [2.31, 2.6, 3.21]),
 "l10": (H, [(6.39, 7.72), (7.93, 8.78)], "Ako kaže da ima gotov sam", [6.42, 6.73, 7.08, 7.21, 7.97, 8.39]),
 "l11": (P, [(.03, 1.14), (2.91, 5.7)], "Hahaha PRANK Šalim se ljubavi", [.05, 2.95, 3.95, 4.62, 4.92]),   # four bursts of her laugh, then straight to the word
 "l12": (K, [(4.3, 6.12)], "Selma umro sam", [4.5, 5.28, 5.7]),   # it starts with a sob
 "l13": ("haris-tiii", [(3.11, 4.06)], "TIII SI UMRO", [3.15, 3.43, 3.66]),   # v12: the second of three readings, as recorded: long, high TIII, the rest falls away (owner: the question is WHO died)
 "o1": (K, [(6.45, 8.95), (9.03, 10.76)], "Frizeru od pranka te ne možemo spasiti Od poziva za termin možemo", [6.47, 7.13, 7.36, 7.7, 7.78, 7.92, 8.27, 9.13, 9.33, 9.52, 9.62, 10.0]),
 "cta": ("kenan-mali-pita", [(18.0, 20.7)], "Klikni link u bio tamo imaš aplikaciju besplatno", [18.08, 18.35, 18.55, 18.62, 19.14, 19.33, 19.55, 20.05]),   # the same voice, already recorded for mali-pita-za-tebe
}
UP = {"l10": [(1.72, 2.1, 6)], "cta": [(2.3, 2.65, 4)], "o1": [(1.95, 2.45, 3), (3.9, 4.2, 4)]}   # line: [(from, to (seconds in the cut line), dB)]: a swallowed end
def one(k):
    src, parts, txt, st = C[k]; ws = txt.split(); assert len(ws) == len(st), k; d = sum(b - a for a, b in parts); n = len(parts)
    sh = "".join(f",volume='pow(10,{g}/20*clip((t-{t})/0.01,0,1)*clip(({u}-t)/0.01,0,1))':eval=frame" for t, u, g in UP.get(k, []))
    seg = ";".join(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.008,afade=t=out:st={b - a - .03:.3f}:d=0.03[p{i}]" for i, (a, b) in enumerate(parts)) if n == 1 else "[0:a]asplit=" + str(n) + "".join(f"[s{i}]" for i in range(n)) + ";" + ";".join(f"[s{i}]atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.008,afade=t=out:st={b - a - .03:.3f}:d=0.03[p{i}]" for i, (a, b) in enumerate(parts))
    fc = seg + ";" + "".join(f"[p{i}]" for i in range(n)) + f"concat=n={n}:v=0:a=1{sh},{EQ},afade=t=in:d=0.012,afade=t=out:st={d - .04:.3f}:d=0.04[o]"
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src if src.endswith('.wav') else src + '.mp3'}", "-filter_complex", fc, "-map", "[o]", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    def at(s):
        o = 0
        for a, b in parts:
            if s <= b: return o + max(0, s - a)
            o += b - a
        raise ValueError(k)
    json.dump({"words": [[round(at(s), 3), w] for s, w in zip(st, ws)]}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
with ThreadPoolExecutor(8) as x: list(x.map(one, C))
