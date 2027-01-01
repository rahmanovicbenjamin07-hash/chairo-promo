"""v4-cut.py: ElevenLabs takes (one call per character + one for Dino's shout, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read off a spectrogram, NOT only Whisper: the cues hang on them). From ../pod-peskirom/tools/v4-cut.py. The free voices stay in assets/vo (remove `takes` in config.js to hear them)."""
import subprocess, json, os, wave, numpy as np
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(HERE, "..", "assets/vo-takes")
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
K, H, D, M, C2 = "kenan-all", "haris-all", "dino-all", "mama-all", "cura-all"
# line: (take, from, to, "words", [start of every word in raw seconds])
C = {
 "l1": (D, .02, 2.0, "Harise gasi tu muziku", [.06, .79, 1.23, 1.36]),
 "l2": (H, 0, 4.46, "Okej okej Imam nove slušalice Dvjesto eura", [.02, .8, 1.87, 2.12, 2.37, 3.21, 3.93]),
 "l3": (H, 4.5, 8.15, "Brate kakav zvuk Ko da je pjevač tu", [4.54, 5.43, 6.04, 6.87, 7.0, 7.12, 7.3, 7.86]),
 "l4": (H, 8.48, 9.1, "Šta je", [8.53, 8.83]),
 "h1": (H, 10.05, 11.95, "Ajoj", [10.07]),
 "d1": (D, 2.2, 6.36, "Brate ona frizura od Kenana ko da te krava lizala", [2.24, 2.94, 3.32, 3.82, 4.01, 4.8, 5.01, 5.2, 5.37, 5.8]),
 "n1": ("dino-ne2", 1.03, 3.12, "Ne neee", [1.05, 2.08]),
 "k1": ("kenan-sta", .02, 2.68, "Šta Dino Šta", [.05, 1.02, 1.95]),
 "l5": (K, 1.1, 3.36, "Vadi slušalice Radim oko uha", [1.15, 1.43, 2.42, 2.72, 3.02]),
 "l6": (K, 3.53, 5.12, "Glavu gore medo", [3.57, 4.2, 4.6]),
 "o1": ("kenan-o1", .03, 3.42, "Frizeru za termin ne mora znati cijeli salon", [.07, .76, 1.03, 1.46, 1.79, 2.05, 2.42, 2.83]),   # the retry: "ne mora" of the first take was heard "me mora"
 "m1": (M, 0, 2.95, "Sine Jesi li obuko tople gaće", [.04, 1.1, 1.4, 1.55, 2.02, 2.35]),
 "g1": (C2, 0, 2.46, "Opet si ostavio gaće nasred sobe", [.02, .4, .57, 1.02, 1.36, 1.86]),
 "g2": (C2, 2.86, 4.75, "Volim te medo moj", [2.91, 3.38, 3.64, 4.12]),
 "cta": ("kenan-mali-pita", 18.0, 20.7, "Klikni link u bio tamo imaš aplikaciju besplatno", [18.08, 18.35, 18.55, 18.62, 19.14, 19.33, 19.55, 20.05]),   # the same voice, already recorded for mali-pita-za-tebe
}
UP = {"l1": [(.02, .12, 7), (.72, .82, 5), (1.68, 1.95, 4)], "l5": [(2.0, 2.24, 6)], "cta": [(2.3, 2.65, 4)], "m1": [(.02, .2, 5)], "d1": [(1.12, 1.23, 6), (3.43, 3.52, 6), (3.58, 4.1, 3)]}   # line: [(from, to (seconds in the cut line), dB)]: a swallowed end
GAP = {"m1": (2.35, .06), "l6": (1.06, .06)}   # line: (at s in the cut line, s of silence): two words that run together ("to plegaće", "gorem Edo")
def one(k):
    src, a, b, txt, st = C[k]; ws = txt.split(); assert len(ws) == len(st), k; d = b - a
    sh = "".join(f",volume='pow(10,{g}/20*clip((t-{t})/0.01,0,1)*clip(({u}-t)/0.01,0,1))':eval=frame" for t, u, g in UP.get(k, []))
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000{sh},{EQ},afade=t=in:d=0.012,afade=t=out:st={d - .04:.3f}:d=0.04", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    at, gp = GAP.get(k, (99, 0))
    if gp:
        with wave.open(f"{R}/{k}.wav") as w: p = w.getparams(); x = np.frombuffer(w.readframes(p.nframes), np.int16).astype(float)
        i, n = int(at * 48000), 384; u, v = x[:i].copy(), x[i:].copy(); u[-n:] *= np.linspace(1, 0, n); v[:n] *= np.linspace(0, 1, n)
        with wave.open(f"{R}/{k}.wav", "wb") as w: w.setparams(p); w.writeframes(np.concatenate([u, np.zeros(int(gp * 48000)), v]).round().astype(np.int16).tobytes())
    json.dump({"words": [[round(s - a + (gp if s - a >= at - .02 else 0), 3), w] for s, w in zip(st, ws)]}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
with ThreadPoolExecutor(8) as x: list(x.map(one, C))
