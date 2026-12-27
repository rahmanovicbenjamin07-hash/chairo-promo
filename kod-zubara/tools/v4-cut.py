"""v4-cut.py: ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read off a spectrogram, NOT from Whisper: the cues hang on them). From ../hrabar/tools/v4-cut.py; new: the table. l3 = the retry ("ima li"; the first take swallowed the l' and sounded like a statement)."""
import subprocess, json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
K, Z, ZR, S, C_ = "kenan-all", "zubar-all", "zubar-all-r", "sestra-all", "covjek-all"
KB, SB = "kenan-b", "sestra-b"   # v5: "Nema!", "Napokon... mir.", "Frizeru, odmori i ti. ..."
# line: (take, from, to, "words", [start of every word in raw seconds])
C = {
 "l1": (K, 0, 3.5, "Kad si frizer nigdje nemaš mira Evo gledaj", [.07, .24, .33, 1.11, 1.52, 1.88, 2.55, 2.92]),
 "l4": (K, 3.55, 4.32, "A a", [3.6, 3.87]),
 "l6": (KB, 0, 0.76, "Nema", [.03]),
 "l10": (K, 6.5, 7.8, "Ima Ima", [6.55, 7.2]),
 "l11": (K, 7.96, 9.32, "Fami fakažite", [8.02, 8.38]),
 "l13": (K, 9.38, 10.18, "Fairo", [9.43]),
 "l18": (KB, 1.43, 3.55, "Napokon mir", [1.48, 2.9]),
 "l2": (Z, 0, 2.3, "Sad će ti to utrnuti Zini", [.06, .35, .48, .65, .78, 1.69]),
 "l3": (ZR, 0, 2.2, "E ima li mjesta u petak", [.05, .77, .99, 1.06, 1.4, 1.52]),
 "l5": (Z, 4.36, 5.2, "Šta kažeš", [4.43, 4.64]),
 "l9": (Z, 5.42, 6.7, "Znači nema", [5.48, 5.95]),
 "l12": (Z, 6.74, 7.56, "Šta kaže", [6.82, 7.06]),
 "l15": (Z, 7.63, 10.2, "Petak pun Subota u deset može", [7.69, 8.1, 8.74, 9.17, 9.23, 9.71]),
 "l7": (S, .04, 1.36, "Može i moj muž", [.11, .56, .63, .8]),
 "l14": (S, 1.4, 4.02, "Aaa Čairo Sami zakažemo", [1.46, 2.03, 2.77, 3.17]),
 "l16": (S, 4.07, 5.48, "Muž u ponedjeljak", [4.15, 4.58, 4.68]),
 "cta": (SB, 0, 4.15, "Frizeru odmori i ti Klikni link u bio tamo imaš sve", [.06, .89, 1.42, 1.5, 2.1, 2.32, 2.64, 2.8, 3.31, 3.5, 3.86]),
 "l8": (C_, 0, 1.9, "I ja kad si već tu", [.16, .36, .8, 1.04, 1.19, 1.45]),
 "l17": (C_, 1.98, 3.3, "Ja u utorak", [2.05, 2.45, 2.58])}
# quiet word endings lifted: line: (from, to in raw seconds, dB)
UP = {"l1": (1.86, 2.4, 6), "l18": (2.85, 3.55, 5), "l2": (1.66, 2.3, 3)}
# a pause inside a line made shorter: line: (from, to in raw seconds) is taken out
OUT = {"l18": (2.4, 2.68)}
for k, (src, a, b, txt, st) in C.items():
    ws = txt.split(); assert len(ws) == len(st), k; o = OUT.get(k); cut = f"aselect='not(between(t,{o[0]-a:.3f},{o[1]-a:.3f}))',asetpts=N/SR/TB," if o else ""; st = [x - (o[1] - o[0]) if o and x > o[1] else x for x in st]; up = f"volume={UP[k][2]}dB:enable='between(t,{UP[k][0]},{UP[k][1]})'," if k in UP else ""
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"{up}atrim={a}:{b},asetpts=PTS-STARTPTS,{cut}aresample=48000,{EQ}", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    json.dump({"words": [[round(s - a, 3), w] for s, w in zip(st, ws)]}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
