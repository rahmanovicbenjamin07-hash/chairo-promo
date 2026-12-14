#!/usr/bin/env node
/* Round 3 check: every line cut from assets/audio/vo.wav (timing.js start/end, +0.15 s) → Scribe; prints the transcript, and the
   level of the last 10 ms frame before each line's audio goes silent (a cut louder than ~−50 dB = a chopped word). */
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path"; import { fileURLToPath } from "node:url";
import { needKey } from "./env.mjs";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const T = JSON.parse(/window\.Z\.T = (\{.*\});/.exec(readFileSync(path.join(ROOT, "timing.js"), "utf8"))[1]);
const out = path.join(ROOT, "assets/vo-takes/raw/verify"); mkdirSync(out, { recursive: true });
const SR = 48000, raw = execFileSync("ffmpeg", ["-v", "error", "-i", path.join(ROOT, "assets/audio/vo.wav"), "-ac", "1", "-ar", String(SR), "-f", "f32le", "-"], { maxBuffer: 1 << 30 });
const x = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4);
const db = (t) => { const i = Math.round(t * SR); let e = 0; for (let k = i; k < i + 480; k++) e += x[k] * x[k]; return 10 * Math.log10(e / 480 + 1e-12); };
const ids = Object.keys(T.lines), res = {};
for (const [n, id] of ids.entries()) {
  const l = T.lines[id], nx = T.lines[ids[n + 1]];
  let t = l.end + 0.02; while (t > l.start && db(t) < -70) t -= 0.01;   // last frame with sound
  const f = path.join(out, `${id}.wav`);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(ROOT, "assets/audio/vo.wav"), "-ss", String(Math.max(0, l.start - 0.05)), "-to", String(nx ? Math.min(nx.start, l.end + 0.15) : l.end + 0.15), f]);
  const form = new FormData(); form.append("model_id", "scribe_v1"); form.append("language_code", id.startsWith("ann") ? "en" : "bs"); form.append("file", new Blob([readFileSync(f)]), "a.wav");
  const j = await (await fetch("https://api.elevenlabs.io/v1/speech-to-text", { method: "POST", headers: { "xi-api-key": needKey() }, body: form })).json();
  res[id] = j.text;
  console.log(`${id.padEnd(5)} last sound ${t.toFixed(2)} (line end ${l.end.toFixed(2)}): frames ${[0.03, 0.02, 0.01, 0].map((d) => db(t - d).toFixed(0)).join(" ")} dB  "${j.text}"`);
}
writeFileSync(path.join(out, "scribe.json"), JSON.stringify(res, null, 1));
