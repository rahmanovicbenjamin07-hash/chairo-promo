"""v4-cut.py: ElevenLabs takes (one call per character, assets/vo-takes/raw) -> one wav per line cut in the pauses, the owner's voice EQ, and <line>.json with word starts
(read off a spectrogram, NOT only Whisper: the cues hang on them). From ../samo-upalim-masinicu/tools/v4-cut.py.
Also: assets/sfx/ne.wav = the whole house shouts "NE!" (every actor's own shout, some twice at another pitch), scream.wav = the four men fall, from far to near."""
import subprocess, json, os, numpy as np
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(HERE, "..", "assets/vo-takes"); X = os.path.join(HERE, "..", "assets/sfx"); SR = 48000
EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2"
K, H, M, G, Z = "kenan-all", "haris-all", "mirza-all", "mladoz-all", "zena-all"
# line: (take, from, to, "words", [start of every word in raw seconds])
C = {
 "l1": (K, 0, 3.6, "Ovo je moj petak Svaki termin ima svoj sprat", [.04, .3, .42, .93, 1.63, 1.95, 2.24, 2.68, 2.95]),
 "l3": (K, 3.66, 5.86, "I stoji dok neko ne zakasni", [3.72, 3.8, 4.55, 4.77, 5.03, 5.13]),
 "l2": (K, 5.92, 10.42, "U pet Haris u pola šest Mirza u šest mladoženja u osam kući", [6.0, 6.14, 6.3, 6.97, 7.11, 7.3, 7.65, 8.18, 8.26, 8.65, 9.5, 9.58, 9.98]),
 "l5": (K, 10.46, 12.52, "Pola šest je Sad je Mirza", [10.53, 10.76, 11.28, 11.5, 11.88, 12.0]),
 "l10": (K, 12.56, 13.76, "Dole mi je žena", [12.69, 12.83, 12.97, 13.13]),
 "l12": (K, 13.77, 17.18, "Sljedeći put je Haris već u četvrtak pomjerio termin u Čeiru", [13.84, 14.36, 14.5, 14.6, 15.02, 15.2, 15.32, 15.9, 16.33, 16.6, 16.73]),
 "l15": (K, 17.18, 18.4, "I niko nije pao", [17.23, 17.35, 17.62, 18.05]),
 "l16": (K, 18.5, 20.62, "Skini šljem Niko ne kasni", [18.57, 19.0, 19.55, 19.87, 20.1]),
 "o1": (K, 20.62, 22.79, "Frizeru nek ti se dan ne ruši", [20.7, 21.3, 21.42, 21.55, 21.76, 22.1, 22.28]),
 "l4": (H, 0, 2.6, "Evo mene Nisam puno zakasnio", [.06, .25, 1.18, 1.5, 1.72]),
 "l6": (H, 3.14, 4.0, "Jesam", [3.17]),
 "l8": (H, 4.34, 5.02, "Haris", [4.38]),
 "l13": (H, 5.34, 6.74, "Sutra ne stižem u pet", [5.4, 5.74, 5.88, 6.28, 6.35]),
 "l14": (H, 6.92, 8.2, "Vidimo se u subotu", [7.0, 7.38, 7.55, 7.62]),
 "l17": (H, 8.4, 10.3, "Kenane A može i brada", [8.46, 9.26, 9.38, 9.7, 9.78]),
 "l7": ("mirza-all-r", .08, 1.6, "KO SI TI", [.12, .58, 1.12]),   # the retry: the first take ran together ("KOSITI")
 "l9": (G, 0, 1.74, "Ja se u sedam ŽENIM", [.05, .4, .6, .75, 1.1]),
 "l11": (Z, 0, 1.45, "Ko je od vas kasnio", [.05, .2, .35, .5, .8]),
 "cta": ("kenan-mali-pita", 18.0, 20.7, "Klikni link u bio tamo imaš aplikaciju besplatno", [18.08, 18.35, 18.55, 18.62, 19.14, 19.33, 19.55, 20.05]),   # the same voice, already recorded for mali-pita-za-tebe
}
UP = {"l7": [(.03, .16, 4)], "l5": [(.1, .22, 3)], "l3": [(1.86, 2.15, 7)], "l16": [(1.8, 2.05, 6)], "o1": [(1.93, 2.12, 6)], "l2": [(4.28, 4.45, 5)]}   # line: [(from, to (seconds in the cut line), dB)]: a swallowed end
def one(k):
    src, a, b, txt, st = C[k]; ws = txt.split(); assert len(ws) == len(st), k; d = b - a
    sh = "".join(f",volume='pow(10,{g}/20*clip((t-{t})/0.01,0,1)*clip(({u}-t)/0.01,0,1))':eval=frame" for t, u, g in UP.get(k, []))
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{R}/raw/{src}.mp3", "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000{sh},{EQ},afade=t=in:d=0.012,afade=t=out:st={d - .04:.3f}:d=0.04", "-ac", "1", "-ar", "48000", f"{R}/{k}.wav"], check=True)
    json.dump({"words": [[round(s - a, 3), w] for s, w in zip(st, ws)]}, open(f"{R}/{k}.json", "w"), ensure_ascii=False)
def grab(src, a, b, st=0, tempo=1):
    """a piece of a take, st semitones up or down, tempo times faster"""
    k = 2 ** (st / 12); y = subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", f"{R}/raw/{src}.mp3", "-af", f"atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000,{EQ},asetrate={SR * k:.0f},aresample=48000,atempo={tempo / k:.5f}", "-ac", "1", "-ar", "48000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    y = np.frombuffer(y, np.float32).astype(float); a = np.abs(y) > .06 * np.abs(y).max(); y = y[a.argmax():]; n = int(.03 * SR); y[-n:] *= np.linspace(1, 0, n); return y / np.sqrt(np.mean(y ** 2))
def put(o, y, t, pan, g):
    i = int(t * SR); y = y[:len(o) - i]; o[i:i + len(y)] += g * np.stack([y * np.cos((pan + 1) * np.pi / 4), y * np.sin((pan + 1) * np.pi / 4)], 1)
def save(f, x): x = x / np.abs(x).max() * .93; subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", str(x.shape[1]), "-i", "-", "-c:a", "pcm_s16le", f"{X}/{f}"], input=x.astype(np.float32).tobytes(), check=True)
def ne():
    #   take, from, to, semitones, start, pan, level
    V = [(K, 22.98, 23.72, 0, 0, 0, 1), (G, 1.98, 2.74, 0, .012, -.45, .85), (M, 1.55, 2.28, 0, .02, .45, .85), (Z, 1.64, 2.32, 0, .015, -.7, .9), (Z, 1.64, 2.32, 2.5, .04, .7, .5), (G, 1.98, 2.74, -2.5, .045, .65, .55), (M, 1.55, 2.28, 2, .035, -.6, .5), (K, 22.98, 23.72, -2, .05, .25, .5)]
    o = np.zeros((int(1.35 * SR), 2))
    for s, a, b, st, t, pan, g in V: put(o, grab(s, a, b, st), t, pan, g)
    d = o.copy()
    for t, q in ((.1, .15), (.18, .1), (.29, .06)): n = int(t * SR); o[n:] += q * d[:-n, ::-1]   # it comes back from the houses
    o = np.tanh(o / np.sqrt(np.mean(d[:int(.7 * SR)] ** 2)) * .55); save("ne.wav", o)
def scream():
    L = .625; o = np.zeros((int(L * SR), 2))
    for s, a, st, t, pan, g in ((G, 2.86, 0, 0, -.3, .9), (H, 10.44, 0, .03, .3, 1), (M, 2.75, 0, .06, 0, .8), (K, 23.84, 0, .02, .15, .9)): put(o, grab(s, a, a + L, st), t, pan, g)
    n = len(o); f = np.fft.rfftfreq(n, 1 / SR)[:, None]; far = np.fft.irfft(np.fft.rfft(o, axis=0) * (f ** 2 / (f ** 2 + 350 ** 2)) / (1 + (f / 2200) ** 4), n, axis=0); q = (np.linspace(0, 1, n) ** 2)[:, None]
    env = np.interp(np.linspace(0, 1, n), [0, .15, .9, 1], [.05, .16, 1, 1])[:, None]; save("scream.wav", (far * (1 - q) + o * q) * env)
with ThreadPoolExecutor(8) as x: list(x.map(one, C)); a, b = x.submit(ne), x.submit(scream); a.result(); b.result()
