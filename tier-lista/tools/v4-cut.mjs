#!/usr/bin/env node
/* tier-lista owner round 10 (copied from ubaci-malog/tools/v4-cut.mjs): the ElevenLabs takes (ONE call per character,
   assets/vo-takes/raw/<character>-all.mp3, tools/eleven-v4.mjs) → one wav per line, cut in the pauses (assets/vo-takes/<line>.wav). Then:
     node tools/v4-cut.mjs           cut only
     node tools/v4-cut.mjs --words   cut + free local Whisper large-v3 per line (tools/transcribe.mjs --free) → assets/vo-takes/words.json
                                     in tools/sara-words.mjs's format (phrase starts snapped to the signal, as v4-pick; FIX = hand word starts).
   The edge-tts stand-ins of v1–v12 are in assets/vo-takes/edge/ (words-edge-v12.json = their words.json). */
import { execFileSync, spawnSync } from "node:child_process"; import { readFileSync, writeFileSync, existsSync } from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
import { takeHash, finish, mapWords } from "./sara-words.mjs";
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), D = path.join(R, "assets/vo-takes");
/* [take, from, to (raw seconds, in the silences between lines; pauses measured: 10 ms frames under −45 dB)] */
const CUT = {
  h2: ["kenan-all", 0, 3.12], l1: ["kenan-all", 3.12, 7.19], l3: ["kenan-all", 7.19, 9.46], l7: ["kenan-all", 9.46, 10.97], l8: ["kenan-all", 10.97, 12.94],
  l11: ["kenan-all", 12.94, 15.40], l13: ["kenan-all", 15.40, 16.46], l14: ["kenan-all", 16.46, 20.57], l16: ["kenan-all", 20.57, 21.71],
  l17: ["kenan-all", 21.71, 26.28], l19: ["kenan-all", 26.28, 29.96], l21: ["kenan-all", 29.96, 31.74], cta: ["kenan-all", 31.74, 37.12],
  h1: ["haris-all", 0, 1.76], l2: ["haris-all", 1.76, 2.99], l10: ["haris-all", 2.99, 5.11], l12: ["haris-all", 5.11, 6.20],
  l15: ["haris-all", 6.20, 7.04],   // "Pa, to sam | ja!": cut at the end of "sam" (spectrogram: the j glide of "ja" starts ~7.12) = Kenan cuts him off
  l20: ["haris-all", 7.49, 9.20],
  l5: ["tarik-all", 0, 1.75], l18: ["tarik-all", 1.75, 3.2],
  l6: ["dino-all", 0, 1.40], l7b: ["dino-all", 1.40, 2.8],
  l4: ["faruk-all", 0, 2.32], l9: ["edin-all", 0, 1.92],
};
/* word starts read from the envelope + spectrogram (line-file seconds, before tempo), where Whisper was off */
const FIX = {
  l1: { U: 0.18, ef: 0.27, ti: 0.50, ide: 0.62, ko: 0.95 },   // Whisper lumped "U FT ide" at 0.17–0.29: e vowel 0.27–0.46, t closure 0.46–0.52
  l3: { Dovede: 0.75 }, l11: { Kasni: 0.68 },                  // after the pause that follows the letter
  l14: { plati: 1.80, šuti: 2.33, ostavi: 2.90, recenziju: 3.22 },
  l17: { klijenti: 2.53, minus: 3.58, dvadeset: 3.90 },          // Whisper wrote "Minus 20." (digits)
  l19: { Ko: 2.17, ne: 2.33, dođe: 2.45 },
  l21: { Be: 1.38 },                                             // b closure (voice bar) 1.15–1.40, burst 1.41
  cta: { Napiši: 2.07, frizer: 2.59, u: 2.85, komentar: 2.95, dobiješ: 3.52 },
};
/* word ENDS set by hand (written into "mapped", so the build's finish() keeps them): the F slap is on the end of "ef" */
const FIXEND = { l1: { ef: 0.48 } };
const ctx = { window: {} }; for (const f of ["config.js", "episodes/tier.js"]) vm.runInNewContext(readFileSync(path.join(R, f), "utf8"), ctx);
const Z = ctx.window.Z, clean = (s) => s.split("|").map((x) => x.trim()).join(" "), r3 = (v) => Math.round(v * 1000) / 1000;
function envDb(file) {
  const SR = 16000, raw = execFileSync("ffmpeg", ["-v", "error", "-i", file, "-f", "f32le", "-ac", "1", "-ar", String(SR), "-"], { maxBuffer: 1 << 28 });
  const x = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4), F = 160, db = [];
  for (let i = 0; i + F <= x.length; i += F) { let e = 0; for (let k = i; k < i + F; k++) e += x[k] * x[k]; db.push(10 * Math.log10(e / F + 1e-12)); }
  return db;
}
const WORDS = process.argv.includes("--words"), prev = existsSync(path.join(D, "words.json")) ? JSON.parse(readFileSync(path.join(D, "words.json"), "utf8")) : {}, out = {};
for (const l of Z.vo) {
  const [src, a, b, af] = CUT[l.id], f = path.join(D, l.id + ".wav");
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(D, "raw", src + ".mp3"), "-ss", String(a), "-to", String(b), ...(af ? ["-af", af] : []), "-ac", "1", "-ar", "44100", f]);
  if (!WORDS) { console.log(l.id, src, a, b); continue; }
  const js = path.join(D, "raw", `${l.id}.json`);
  if (!existsSync(js) || readFileSync(js, "utf8").length < 10 || prev[l.id]?.hash !== takeHash(f)) {
    const r = spawnSync("node", [path.join(R, "tools/transcribe.mjs"), f, "--free"], { encoding: "utf8", env: { ...process.env, WHISPER_MODEL: process.env.WHISPER_MODEL || "large-v3" } });
    if (r.status) throw new Error(r.stderr.slice(-800));
    writeFileSync(js, readFileSync(f.replace(/\.wav$/, ".json"), "utf8"));
  }
  const heard = JSON.parse(readFileSync(js, "utf8")).words.map((w) => ({ text: w.text, start: w.start, end: w.end }));
  const db = envDb(f), on = db.map((v) => v > -45), span = [on.indexOf(true) * 0.01, (on.lastIndexOf(true) + 1) * 0.01];
  const ends = []; let run = 0; db.forEach((v, i) => { if (v < -45) run++; else { if (run >= 6) ends.push(i); run = 0; } });
  heard.forEach((w, i) => { if (!i) return; const e = ends.find((e) => e / 100 >= Math.max(heard[i - 1].end, w.start - 0.3) && e / 100 <= w.start + 0.05); if (e == null) return; let q = e; while (q < db.length && db[q] < -35) q++; if (q / 100 < w.end) w.start = q / 100; });
  const script = clean(l.speak || l.say), mapped = mapWords(script, heard, span), fix = FIX[l.id];
  for (const [k, v] of Object.entries(FIXEND[l.id] || {})) mapped.find((w) => w.text === k).end = v;
  out[l.id] = { hash: takeHash(f), script, heard: heard.map((w) => w.text).join(" "), how: "whisper-free large-v3", take: src, span: span.map(r3), ...(fix || FIXEND[l.id] ? { fix: fix || {}, fixEnd: FIXEND[l.id], note: "hand: envelope + spectrogram (owner round 10)" } : {}), heardWords: heard, mapped, words: finish(mapped, span, fix) };
  console.log(`${l.id.padEnd(4)} ${src.padEnd(9)} span ${span[0].toFixed(2)}–${span[1].toFixed(2)}  heard "${out[l.id].heard}"  ${out[l.id].words.map((w) => `${w.text}@${w.start.toFixed(2)}`).join(" ")}`);
}
if (WORDS) writeFileSync(path.join(D, "words.json"), JSON.stringify(out, null, 1));
