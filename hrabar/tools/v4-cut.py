"""v4-cut.py: ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read off a spectrogram, NOT only Whisper: the cues hang on them). ST = the size of the man in his voice: semitones up or down, the length stays the same.
cta = the same take as sjedi / auto-u-salonu (copied, already cut). From ../na-nulu/tools/v4-cut.py; new: the table and ST."""
import subprocess, json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
H, S, K = "haris-all", "sef-all", "kenan-all"
# line: (take, from, to, "words", [start of every word in raw seconds])
C = {
 "l1": (S, 0, 1.55, "U subotu radiš", [.01, .1, .76]),
 "m5": (S, 1.58, 2.6, "Molim", [1.64]),
 "l7": (S, 2.72, 4.1, "Može šefe", [2.79, 3.32]),
 "l13": (S, 4.33, 6.56, "Šefe mogu li u subotu slobodno", [4.41, 4.82, 5.22, 5.33, 5.49, 5.86]),
 "l2": (H, 0, 1.6, "Može šefe", [.03, .57]),
 "l3": (H, 1.8, 3.6, "Ne smijem mu reći da neću", [1.87, 2.15, 2.43, 2.56, 2.83, 2.93]),
 "l4": (H, 3.77, 5.9, "Ma ne mogu šefe", [3.83, 4.6, 4.79, 5.22]),
 "l5": (H, 5.96, 6.74, "Neću", [6.03]),
 "l6": (H, 6.81, 8.3, "I hoću povišicu", [6.88, 7.02, 7.47]),
 "r1": (H, 8.45, 9.75, "Opet ovaj", [8.54, 8.98]),
 "r2": (H, 9.78, 11.15, "E to može", [9.84, 10.34, 10.46]),
 "l14": (H, 11.25, 12.45, "U subotu radiš", [11.33, 11.4, 11.72]),
 "k3": (K, .04, 2.36, "Čekaj da te ošišam bićeš hrabriji", [.1, .38, .5, .58, 1.3, 1.66]),
 "k7": (K, 2.43, 4.12, "To te drži sedmicu", [2.5, 2.7, 2.86, 3.33]),
 "l15": (K, 4.2, 7.76, "Daj klijentu stalni termin i hrabar je svake sedmice", [4.3, 4.6, 4.97, 5.49, 5.95, 6.05, 6.48, 6.58, 7.05])}
ST = {"l2": 2.5, "l3": 2.5, "l5": -2.5, "l6": -2.5, "r1": -2, "r2": -2.5, "l14": -2.5}   # tiny up, giant down (l4 = normal size, untouched)
for k, (src, a, b, txt, st) in C.items():
    ws = txt.split(); assert len(ws) == len(st), k; p = 2 ** (ST.get(k, 0) / 12)
    sh = f",asetrate={round(48000 * p)},aresample=48000,atempo={1 / p:.6f}" if p != 1 else ""
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000{sh},{EQ}", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    json.dump({"words": [[round(s - a, 3), w] for s, w in zip(st, ws)]}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
