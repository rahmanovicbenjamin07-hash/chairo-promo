"""v4-cut.py: ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read off a spectrogram, Whisper only as a guide: the cues hang on them). Also the two real screams of the slow motion -> assets/sfx/shout-*.wav. From ../nesto-sam-zaboravio/tools/v4-cut.py.
Haris = Luka, Tarik = Martin, Kenan = Ivan, the sister = Maja +4 semitones (a girl of 8)."""
import subprocess, json, os
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets"); R = f"{A}/vo-takes"
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
up = lambda st: f"asetrate={44100 * 2 ** (st / 12):.0f},aresample=44100,atempo={2 ** (-st / 12):.6f},"   # other pitch, same length
H, T, K, S = "haris-all", "tarik-all", "kenan-all", "sestra-all"
# line: (take, from, to, [start of every word in raw seconds], filter before, filter after (its t = seconds from the cut))
C = {
 "l1": (H, 0, 2.58, [.04, .28, .42, .66, .80, 1.18, 1.86]),
 "l2": (H, 2.89, 5.26, [2.94, 3.24, 3.54, 4.02, 4.24, 4.66]),
 "l3": ("haris-all-r", 0, 1.64, [.03, .34, .65]),   # the retry: the first take said "nazoli"
 "l4b": (H, 6.80, 7.78, [6.86, 7.3]),
 "l5": (H, 8.08, 9.74, [8.14, 8.3, 8.46, 8.9]),
 "l7": (H, 9.99, 11.60, [10.05, 10.25, 10.79, 11.1]),
 "l8": (H, 11.88, 13.45, [11.94, 12.1, 12.2, 12.45]),
 "l11": (H, 15.65, 16.68, [15.72, 16.1]),
 "l15a": (H, 16.95, 17.75, [17.0, 17.1]),
 "l15": (H, 17.89, 19.40, [17.95, 18.0, 18.12, 18.3, 18.4, 18.5, 18.75]),
 "l16": (H, 19.50, 20.90, [19.55, 19.8, 20.08]),
 "l17": (H, 21.06, 22.08, [21.12, 21.55]),
 "l18": (H, 22.22, 23.78, [22.29, 22.55, 22.95]),
 "l19": (H, 23.98, 25.95, [24.04, 24.70, 24.92, 25.02, 25.18, 25.38, 25.54]),
 "cta": (H, 26.12, 29.04, [26.18, 26.42, 26.70, 26.86, 27.31, 27.5, 27.72, 28.24]),
 "l4": (T, 0, 1.46, [.03, .2], "", ",volume='if(lt(t,0.13),2.2,1)':eval=frame"),   # Martin's soft first N is heard as M
 "l6": (T, 1.76, 2.42, [1.83]),
 "l9": (K, 0, .92, [.03]),
 "l9b": (K, 1.29, 1.90, [1.35]),
 "l10": ("kenan-all-r", .25, 1.74, [.31, 1.14, 1.35]),   # the retry: a weak l in the first "Halo"
 "l12": (K, 3.52, 5.62, [3.56, 4.5, 4.8, 4.94, 5.08, 5.26]),
 "l14": (K, 5.88, 7.10, [5.93, 6.35]),
 "l13": (S, 0, 1.98, [.05, .3, .42, .95, 1.05], up(4))}
def ff(src, a, b, pre, post, out):
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"{pre}atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={b - a - .03:.3f}:d=0.03,aresample=48000,{EQ}{post}", "-ac", "1", "-ar", "48000", out], check=True)
for k, (src, a, b, st, *f) in C.items():
    ff(src, a, b, f[0] if f else "", f[1] if len(f) > 1 else "", f"{R}/{k}.wav"); json.dump({"words": [[round(max(0, s - a), 3), i] for i, s in enumerate(st)]}, open(f"{R}/{k}.json", "w"))
ff(H, 13.56, 15.27, "", ",loudnorm=I=-17:TP=-5:LRA=20", f"{A}/sfx/shout-haris.wav"); ff(T, 2.52, 4.06, "", ",loudnorm=I=-18:TP=-5:LRA=20", f"{A}/sfx/shout-tarik.wav")
