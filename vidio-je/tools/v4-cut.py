"""v4-cut.py: ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read off a spectrogram, NOT only Whisper: the cues hang on them). From ../brojim-glave/tools/v4-cut.py.
Round 3: Haris speaks the outro too (his own take); haris-all, klijent-all, klijent-b and cta-samo-nemoj-zvat are no longer used."""
import subprocess, json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
H, F, E, K = "haris-b", "faruk-all", "edin-all", "kenan-all"   # round 3: Haris = Slobodan (haris-b, l16 from haris-c, l18 from haris-d, l9 from haris-f, l10 from haris-e); l5a, l11 = new takes
# line: (take, from, to, "words", [start of every word in raw seconds])
C = {
 "l1": (H, .01, 3.32, "Pisao sam frizeru Poslano je Nije odgovorio", [.04, .38, .56, 1.43, 1.85, 2.34, 2.62]),
 "l3": (H, 3.72, 5.16, "U dva i deset", [3.78, 3.95, 4.24, 4.44]),
 "l5b": (H, 5.48, 6.28, "Online", [5.53]),
 "l8": (H, 6.58, 8.27, "Znači story može", [6.63, 7.18, 7.74]),
 "l14": (H, 8.58, 11.34, "Čekaj šta je ovo na dnu storyja", [8.63, 9.46, 9.92, 10.02, 10.3, 10.45, 10.67]),
 "l15": (H, 11.65, 12.86, "Zakaži u Chairu", [11.71, 12.22, 12.31]),
 "l16": ("haris-c", 0, 1.8, "Ima u pola sedam", [.02, .62, .82, 1.07]),
 "l17": (H, 14.47, 15.94, "Odmah mi odgovorilo", [14.52, 14.82, 14.98]),
 "l18": ("haris-d", .07, 1.3, "Poslao sam ti poruku", [.1, .43, .63, .76]),
 "l20": (H, 17.68, 20.0, "Frizeru nek ne čekaju da im odgovoriš", [17.74, 18.25, 18.54, 18.72, 19.08, 19.2, 19.3]),
 "l2": (F, .02, 1.16, "Kad si mu pisao", [.05, .19, .36, .5]),
 "l5a": ("faruk-b", .14, 1.24, "Jel online", [.2, .51]),
 "l7": (F, 2.46, 3.84, "STAVIO JE STORY", [2.6, 3.0, 3.1]),
 "l4": (E, .06, 1.64, "Prije četiri sata", [.11, .43, .81]),
 "l6": (E, 2.22, 3.34, "Možda radi", [2.3, 2.78]),
 "l11": ("klijent-c", .07, 1.36, "Što ne vidiš ko je", [.12, .39, .51, .9, 1.04]),
 "l12": (K, .02, 4.48, "Svi pišu za termin Kad bih svima odgovorio nikog ne bih ošišao", [.05, .49, .78, .97, 1.7, 1.88, 1.98, 2.36, 3.1, 3.5, 3.66, 3.82]),
 "l19": ("kenan-b", .13, 3.12, "Zar jesi Ja sam vidio samo termin", [.17, .4, 1.36, 1.55, 1.86, 2.22, 2.56]),
 "l9": ("haris-f", .13, 1.44, "A meni ništa", [.18, .28, .72]),
 "l10": ("haris-e", 1.6, 3.68, "aaah ajjj", [1.63, 2.61]),   # one tired breath, then "ajj": his head sinks on the second
 "cta": (H, 20.11, 22.95, "Klikni link u bio tamo imaš aplikaciju besplatno", [20.16, 20.38, 20.72, 20.84, 21.24, 21.42, 21.68, 22.15]),
}
UP = {"l18": [(.99, 1.22, 5)], "l11": [(.83, 1.29, 4)]}   # from, to (seconds in the cut line), dB: "-ku" of "poruku" is almost swallowed; "ko je" falls away
CUT = {"l16": (.47, .6), "l10": (.66, .95)}   # a breath taken out of the middle of a line, 6 ms fades
TONE = {"l18": 6, "l16": 4, "l17": 3, "l5b": 4, "l3": 3, "l14": -2}   # dB at 2.5 kHz: one voice, but some lines came out dull (owner on this voice in obracun: "sometimes really hollow")
for k, (src, a, b, txt, st) in C.items():
    ws = txt.split(); assert len(ws) == len(st), k; sh = ""
    for t, u, g in UP.get(k, []): sh += f",volume='pow(10,{g}/20*clip((t-{t})/0.01,0,1)*clip(({u}-t)/0.01,0,1))':eval=frame"
    if k in CUT: p, q = CUT[k]; sh += f",volume='1-between(t,{p-.006},{q+.006})*(1-max(clip(({p}-t)/0.006,0,1),clip((t-{q})/0.006,0,1)))':eval=frame,aselect='not(between(t,{p},{q}))',asetpts=N/SR/TB"; st = [v if v - a < q else v - (q - p) for v in st]
    if k in TONE: sh += f",equalizer=f=2500:t=o:w=1.6:g={TONE[k]},equalizer=f=400:t=o:w=1:g={-TONE[k] / 3:.1f}"
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000{sh},{EQ}", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    json.dump({"words": [[round(s - a, 3), w] for s, w in zip(st, ws)]}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
