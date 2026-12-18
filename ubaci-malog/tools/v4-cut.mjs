#!/usr/bin/env node
/* ubaci-malog round 4 (from dvanaest-recenzija/tools/v4-cut.mjs + anketa/tools/v4-pick.mjs): the ElevenLabs takes (ONE call per character,
   assets/vo-takes/raw/<character>-all.mp3) → one wav per line, cut in the pauses (assets/vo-takes/<line>.wav), Ajdin pitched up to a kid
   (+4 semitones, length kept). Then:  node tools/v4-cut.mjs --words  → free local Whisper (large-v3, tools/transcribe.mjs --free, split at
   pauses) per line → assets/vo-takes/words.json in tools/sara-words.mjs's format (phrase starts snapped to the signal, as v4-pick).
     node tools/v4-cut.mjs           cut only
     node tools/v4-cut.mjs --words   cut + transcribe + words.json */
import { execFileSync, spawnSync } from "node:child_process"; import { readFileSync, writeFileSync, existsSync } from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
import { takeHash, finish, mapWords } from "./sara-words.mjs";
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), D = path.join(R, "assets/vo-takes");
/* [take, from, to (raw seconds, in the silences between lines), extra ffmpeg filter] */
const KID = "asetrate=44100*1.259921,aresample=44100,atempo=0.793701";   // Ajdin, 6: +4 semitones (formants up with it), length kept
const CUT = {
  l1: ["mirza-all", 0, 3.0], l4: ["mirza-all", 3.0, 4.55], l4b: ["mirza-all", 4.55, 7.68], l5: ["mirza-all", 7.68, 9.18], l8: ["mirza-all", 9.18, 10.45],
  l10: ["mirza-all", 10.45, 11.56], l14: ["mirza-all", 11.56, 12.53], cta: ["mirza-all", 12.53, 17.76],
  l2: ["lik-all", 0, 2.25], l6: ["lik-all", 2.25, 3.63], l9: ["lik-all", 3.63, 5.45], l11: ["lik-all", 5.45, 7.67], l12: ["lik-all", 7.67, 9.76],
  l7: ["ajdin-all", 0, 0.88, KID],
};
/* word starts read from the 3-band envelope + spectrogram (Whisper large-v3 put them up to 0.6 s off on these cut lines) */
const FIX = { l2: { Mirza: 0.12, malog: 1.64 }, l4b: { gej: 2.64 }, l9: { kako: 0.56 }, l11: { Ajdin: 0.16, dječije: 0.66, odmah: 1.36, poslije: 1.64, mene: 1.86 } };
const ctx = { window: {} }; for (const f of ["config.js", "episodes/ubaci.js"]) vm.runInNewContext(readFileSync(path.join(R, f), "utf8"), ctx);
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
  out[l.id] = { hash: takeHash(f), script, heard: heard.map((w) => w.text).join(" "), how: "whisper-free large-v3", take: src, span: span.map(r3), ...(fix ? { fix, note: "hand: envelope + spectrogram (round 4)" } : {}), heardWords: heard, mapped, words: finish(mapped, span, fix) };
  console.log(`${l.id.padEnd(4)} ${src.padEnd(9)} span ${span[0].toFixed(2)}–${span[1].toFixed(2)}  heard "${out[l.id].heard}"  ${out[l.id].words.map((w) => `${w.text}@${w.start.toFixed(2)}`).join(" ")}`);
}
if (WORDS) writeFileSync(path.join(D, "words.json"), JSON.stringify(out, null, 1));
