"""cta-splice.py: the outro line. The Srecko voice cannot say "Pošalji … ko ima" in one take ("ko" → "kejo"; every respelling of it breaks "Pošalji").
Two takes of the SAME voice, rate and pitch are joined in the closure before the "k": A = plain text up to "nekome", B = "koima" from there on.
Writes assets/vo/cta.mp3 + .json under the hash build.mjs already stored (run `npm run build` first, then this, then build again). Re-run only if the line or voice changes."""
import json, os, subprocess, tempfile, numpy as np
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")); V, R, SR = "hr-HR-SreckoNeural", "-4%", 48000; d = tempfile.mkdtemp()
def take(n, text):
    subprocess.run(["python3", "tools/tts.py", V, R, f"{d}/{n}.mp3", f"{d}/{n}.json", text], check=True, env={**os.environ, "TTS_PITCH": "+0Hz"})
    a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"{d}/{n}.mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32); al = json.load(open(f"{d}/{n}.json"))["alignment"]
    k = "".join(al["characters"]).index("nekome") + 7; t = al["character_start_times_seconds"][k]
    e = [(float((a[i:i + 480] ** 2).mean()), i + 240) for i in range(int((t - 0.09) * SR), int((t + 0.09) * SR), 48)]; m = min(e); print(n, "k at", round(t, 3), "cut", round(m[1] / SR, 3), "level dB", round(10 * np.log10(m[0] + 1e-12), 1)); return a, al, k, m[1]
A, al, ka, ca = take("a", "Pošalji ovo nekome ko ima najgoru sliku u pasošu."); B, bl, kb, cb = take("b", "Pošalji ovo nekome koima najgoru sliku u pasošu.")
f = int(0.004 * SR); r = np.linspace(0, 1, 2 * f); out = np.concatenate([A[:ca - f], A[ca - f:ca + f] * (1 - r) + B[cb - f:cb + f] * r, B[cb + f:]]).astype(np.float32)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "128k", "assets/vo/cta.mp3"], input=out.tobytes(), check=True)
j = json.load(open("assets/vo/cta.json")); S, E, sh = "character_start_times_seconds", "character_end_times_seconds", (ca - cb) / SR
j["alignment"] = {"characters": al["characters"][:ka] + bl["characters"][kb:], S: al[S][:ka] + [x + sh for x in bl[S][kb:]], E: al[E][:ka] + [x + sh for x in bl[E][kb:]]}; j["spliced"] = True
json.dump(j, open("assets/vo/cta.json", "w"), ensure_ascii=False)
