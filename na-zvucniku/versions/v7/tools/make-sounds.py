"""tools/make-sounds.py : the sounds made here (numpy, no samples but the CC0 clipper 655747) → assets/sfx/own/*.wav
song1, song2 = his song out of the shop's speaker; laugh1–3 = the bench; hit = the cone at "Sine!"; lap = not used"""
import sys, os, json, subprocess, numpy as np
exec(open("tools/audio.py").read().split("mode, plan = sys.argv")[0]); os.makedirs("assets/sfx/own", exist_ok=True)
T = json.loads(subprocess.run(["node", "-e", 'global.window={Z:{}};require("./timing.js");console.log(JSON.stringify(window.Z.T.cues))'], capture_output=True, text=True).stdout); SP = 1.2
g = np.random.default_rng(5); st = lambda y: np.stack([y, y], 1); nrm = lambda y, a=.8: y / np.abs(y).max() * a; out = lambda n, y: save("assets/sfx/own/%s.wav" % n, st(nrm(y)))
def put(y, x, t): i = int(t * SR); n = min(len(x), len(y) - i); y[i:i + n] += x[:n] if n > 0 else 0
def tone(f, d, kind="saw", a=.004, r=.05):
    t = np.arange(int(d * SR)) / SR; p = f * t; y = (sum(np.sin(2 * np.pi * p * k) / k for k in range(1, 14)) if kind == "saw" else np.sin(2 * np.pi * p)); return y * np.minimum(1, t / a) * np.minimum(1, (d - t) / r)
# --- HIS SONG (the owner's file, Desireless: Voyage Voyage; source/voyage-14-34s.wav starts at 14 s of it): from 15.15 s (a beat, the first verse) until his thumb stops it; then "Voyage, voyage" from 23.44 s until he taps the message. Out of the speaker on the wall, but still clearly the song
S = load("source/voyage-14-34s.wav"); S = S if S.ndim == 1 else S.mean(1)
def song(a, D, name):
    x = S[int((a - 14) * SR):int((a - 14 + D) * SR)].copy(); k = int(.008 * SR); x[:k // 4] *= np.linspace(0, 1, k // 4); x[-k:] *= np.linspace(1, 0, k); x = np.concatenate([x, np.zeros(int(.3 * SR))]); z = .62 * colour(x, "spk:0.6")[:len(x)] + .5 * band(x, 60, 9000); out(name, fade(z, .001, .12))
song(15.15, T["pause"] / SP, "song1"); song(23.44, (T["play"] - T["again"]) / SP, "song2")
# --- the bench laughs (CC0 recordings) exactly as long as the picture: cut dead the moment he turns round
def laugh(parts, D, name, end=.02):
    n = int(D * SR); y = np.zeros(n)
    for f, a, t0, g in parts: x = load("assets/sfx/dl/%s.mp3" % f); x = x if x.ndim == 1 else x.mean(1); put(y, nrm(x[int(a * SR):int((a + D - t0) * SR)], 1) * g, t0)
    out(name, fade(y, .004, end))
laugh([("44884", 73.91, 0, 1), ("859265", 7.88, .08, .8), ("413666", 48.69, .25, .7)], (T["turn"] - T["lol2"] + .02) / SP, "laugh1", .012)
laugh([("859265", 12.65, 0, 1), ("450528", 24.3, .05, .8)], (T["tap2"] + .05 - T["back"]) / SP, "laugh2", .05)
laugh([("44884", 83.38, 0, 1), ("859265", 9.3, .1, .6)], (T["cutD"] - T["gl"]) / SP, "laugh3", .08)
laugh([("450528", 21.8, 0, .8), ("413666", 48.69, .15, .8), ("859265", 12.6, (T["din2"] - T["bl"]) / SP, 1)], (T["lolE"] - T["bl"]) / SP, "laugh4", .45)   # his two neighbours, until the scene is out
# --- the cone's hit
t = np.arange(int(.55 * SR)) / SR; y = np.sin(2 * np.pi * (47 * t + 5 * (1 - np.exp(-t * 26)))) * np.exp(-t * 9) + .5 * np.sin(2 * np.pi * (118 * t + 3 * (1 - np.exp(-t * 40)))) * np.exp(-t * 17) + .22 * band(g.standard_normal(len(t)), 200, 2400) * np.exp(-t * 48); out("hit", np.tanh(1.7 * y) * np.minimum(1, t / .002))
# --- the phone on his trousers
t = np.arange(int(.16 * SR)) / SR; out("lap", (np.sin(2 * np.pi * 120 * t) * np.exp(-t * 40) + .5 * band(g.standard_normal(len(t)), 200, 1800) * np.exp(-t * 55)) * np.minimum(1, t / .003))
print("own:", ", ".join(sorted(os.listdir("assets/sfx/own"))))
