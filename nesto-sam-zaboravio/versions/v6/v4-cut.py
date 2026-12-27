"""v4-cut.py: ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read off a spectrogram + envelope, Whisper only as a guide: the cues hang on them). From ../kolika-je-plata/tools/v4-cut.py."""
import subprocess, json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
T, Z, S, X, E = "tata-all", "zena-all", "sin-boy", "tata-screams", "tata-cta"   # v4: X = the four screams, E = the new outro line, S = a real boy's voice (Teddy)
CHILD = "asetrate=44100*1.189207,aresample=44100,atempo=0.840896,"   # Teddy +3 semitones: 195 -> 232 Hz = a boy of 7, length kept (v2/v3 was Maja +4: "sounds like a little girl")
# line: (take, [(from, to), ...] pieces put together, "words", [start of every word in raw seconds])
C = {
 "l1": (T, [(.15, 3.4)], "Znaš kad znaš da si nešto zaboravio a ne znaš šta", [.215, .585, .72, 1.215, 1.29, 1.38, 1.75, 2.39, 2.5, 2.77, 3.05]),
 "l2": (T, [(3.72, 5.33)], "Mene to muči od jutros", [3.8, 4.1, 4.195, 4.53, 4.66]),
 "l3": ("tata-screams-r", [(.05, 1.29)], "Pegla", [.1]),
 "l4": (T, [(6.45, 8.15)], "Hladna Nije to", [6.53, 7.42, 7.88]),
 "l5": (X, [(1.62, 2.95)], "Dijete", [1.7]),
 "l7": (T, [(9.16, 10.28)], "Nije ni to", [9.225, 9.565, 9.78]),
 "l8": (X, [(3.26, 5.15)], "Ženin rođendan", [3.31, 3.95]),
 "l9": (T, [(11.68, 12.95)], "Sretan rođendan", [11.735, 12.16]),
 "l12": (T, [(13.02, 14.88)], "Ne znam Zaboravio sam", [13.075, 13.4, 13.78, 14.455]),
 "l13": (T, [(X, 5.42, 6.6), (16.0, 16.5), (16.86, 17.9)], "Frizer To je to", [(X, 5.48), 16.91, 17.28, 17.48]),   # the middle piece = his own long breath out (shortened, faded)
 "l14": (T, [(17.98, 18.95)], "Znao sam", [18.04, 18.55]),
 "l15": (T, [(19.1, 21.85)], "Ja sve zaboravim Al' me Čeiro podsjeti", [19.17, 19.425, 19.735, 20.6, 20.72, 20.85, 21.205]),
 "cta": (E, [(.05, 3.3)], "Ako si frizer klikni link u bio tamo imaš sve", [.1, .35, .5, 1.22, 1.52, 1.81, 1.87, 2.42, 2.57, 2.84]),
 "l10": (Z, [(.04, 1.62)], "Rođendan mi je u maju", [.1, .62, .76, .9, .97]),
 "l11": (Z, [(1.88, 3.2)], "Šta si uradio", [1.94, 2.39, 2.58]),
 "l6": (S, [(.05, 1.62)], "Tata tu sam", [.1, 1.01, 1.13])}
def cut(src, pcs, out, pre="", lp=""):
    pcs = [p if len(p) == 3 else (src, *p) for p in pcs]; fl = sorted({p[0] for p in pcs}); n = len(pcs); f = ""
    for i, (q, a, b) in enumerate(pcs):
        f += f"[{fl.index(q)}:a]{pre}atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={b - a - (.14 if n == 3 and i == 1 else .03):.3f}:d={.14 if n == 3 and i == 1 else .03}[p{i}];"
    f += "".join(f"[p{i}]" for i in range(n)) + f"concat=n={n}:v=0:a=1,aresample=48000,{EQ}{lp}[o]"
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", *[v for q in fl for v in ("-i", f"{R}/raw/{q}.mp3")], "-filter_complex", f, "-map", "[o]", "-ac", "1", "-ar", "48000", out], check=True)
for k, (src, pcs, txt, st) in C.items():
    ws = txt.split(); assert len(ws) == len(st), k; cut(src, pcs, f"{R}/{k}.wav", CHILD if src == S else "")
    def at(s):
        o = 0; q0, s = s if isinstance(s, tuple) else (src, s)
        for q, a, b in [p if len(p) == 3 else (src, *p) for p in pcs]:
            if q == q0 and s < b: return o + max(0, s - a)
            o += b - a
        return o
    json.dump({"words": [[round(at(s), 3), w] for s, w in zip(st, ws)]}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
cut("zena-giggle", [(.07, .84)], f"{R}/../sfx/zena-giggle.wav")   # she can't hold it in, at c.bite
cut(Z, [(3.28, 4.62)], f"{R}/../sfx/zena-laugh.wav")   # her own laugh, played as a sound at c.her
