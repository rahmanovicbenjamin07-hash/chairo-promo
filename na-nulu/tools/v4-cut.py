"""v4-cut.py: ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read off the waveform + spectrogram, 5 ms steps, NOT only Whisper: the cues hang on them). dino-laugh = Dino's own laugh from his take, used as a sound in the call.
cta = the same take as sjedi / auto-u-salonu (copied, already cut). From ../promaha/tools/v4-cut.py; only the table is new."""
import subprocess, json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
D, K, H = "dino-all", "kenan-all", "haris-all"
# line: (take, from, to, "words", [start of every word in raw seconds])
C = {
 "l1": (D, 0, 2.62, "Ako Haris dođe u pet brij me na nulu", [.02, .31, .68, .99, 1.09, 1.55, 1.94, 2.07, 2.19]),
 "l2": (D, 2.94, 6.36, "Ako zakasni i minut šišaš me džabe godinu dana", [2.99, 3.25, 3.75, 3.85, 4.36, 4.92, 5.05, 5.36, 5.8]),
 "l4": (D, 6.5, 8.98, "Na svoju svadbu kasnio dva sata", [6.56, 6.78, 7.14, 7.58, 8.03, 8.31]),
 "l6": (D, 9.19, 10.52, "Harise gdje si", [9.24, 9.82, 10.13]),
 "l8": (D, 11.98, 13.95, "Znači još je pod tušem", [12.03, 12.68, 13.05, 13.2, 13.44]),
 "l9b": (D, 14.08, 15.86, "Moram ga zadržati tri minuta", [14.12, 14.48, 14.56, 15.06, 15.27]),
 "l10": (D, 16.15, 17.28, "Jesi l' zaključao auto", [16.2, 16.38, 16.43, 16.9]),
 "l12": (D, 17.56, 18.3, "Siguran", [17.6]),
 "l13": (D, 18.41, 20.24, "Godinu dana džabe", [18.45, 19.06, 19.5]),
 "l15": (D, 20.36, 21.36, "Čekaj brate", [20.41, 20.83]),
 "l19": (D, 21.49, 22.74, "Otkud ti na vrijeme", [21.53, 21.91, 22.07, 22.22]),
 "l21": (D, 22.87, 23.94, "Ti si znao", [22.91, 23.08, 23.3]),
 "l3": (K, 0, .88, "Siguran si", [.07, .52]),
 "l5": (K, 1.11, 1.8, "Važi", [1.15]),
 "l16": (K, 1.92, 3.2, "Dođi na nulu", [1.96, 2.5, 2.64]),
 "l22": (K, 3.43, 5.92, "Čeiro svakom klijentu javi na vrijeme", [3.48, 3.83, 4.43, 4.88, 5.2, 5.34]),
 "l7": (H, 0, 1.5, "Evo me krenuo sam", [.02, .2, .7, 1.12]),
 "l9": (H, 1.74, 2.54, "Evo me", [1.78, 1.98]),
 "l11": (H, 2.75, 3.42, "Jesam", [2.79]),
 "l14": (H, 3.6, 4.4, "Jesam", [3.64]),
 "l18": (H, 4.6, 6.49, "Pet i tri Kasniš", [4.65, 4.92, 5.12, 5.7]),
 "l20": (H, 6.74, 9.2, "Javilo mi dva sata ranije meni taman", [6.79, 7.16, 7.3, 7.52, 7.89, 8.43, 8.74])}
FX = {"dino-laugh": (D, 10.53, 11.99)}
LIFT = {"l4": [(7.86, 8.02, 3)], "l16": [(1.95, 2.18, 4), (2.35, 2.5, 3)]}   # line: [(from, to, dB), ...] in raw seconds, for a syllable the actor swallowed: "kasNIO", "D-ođI"
def cut(k, src, a, b):
    up = "".join(f",volume={g}dB:enable='between(t,{x - a:.3f},{y - a:.3f})'" for x, y, g in LIFT.get(k, []))
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000{up},{EQ}", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
for k, (src, a, b, txt, st) in C.items():
    ws = txt.split(); assert len(ws) == len(st), k; cut(k, src, a, b)
    json.dump({"words": [[round(s - a, 3), w] for s, w in zip(st, ws)]}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
for k, (src, a, b) in FX.items(): cut(k, src, a, b)
