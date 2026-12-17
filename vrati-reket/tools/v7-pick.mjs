#!/usr/bin/env node
/* vrati-reket ep1-v7 (from jesi-budan v7 / burek pick-r5): the ElevenLabs v4 takes (assets/vo-takes/raw/<take>.mp3 + free local Whisper words <take>.json from
   tools/transcribe.mjs --free) → the build's voice files assets/vo-takes/<line id>.mp3 + assets/vo-takes/words.json in
   tools/sara-words.mjs's format (same take hash + script, so the build never re-transcribes them with parakeet).
   Whisper words are mapped onto the script words letter by letter (sara-words mapWords: Whisper's Bosnian mishears, e.g.
   "Fate" for "Fejd"). Phrase starts are fixed from the signal (Whisper drifts at pauses; tri-levata-b r3-pick rule): a word
   whose start lies within 0.3 s after a silence (≥ 60 ms under −45 dB) starts at the first 10 ms frame over −35 dB after it.
     node tools/v7-pick.mjs */
import { readFileSync, writeFileSync, copyFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { mapWords, finish, takeHash } from "./sara-words.mjs";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.join(ROOT, "assets/vo-takes"), RAW = path.join(DIR, "raw");
// v7 retries: n3 ("Sad" lost), h2 ("bilo" heard "bio"); r8 re-voices: b1 (shouting drill sergeant), cta ("za pet maraka", not "petaka")
const PICK = { n3: "n3-r", h2: "h2-r", b1: "b1-v8", cta: "cta-v13", h3: "h3-v10",
  e2n2: "e2n2-v8", e2t1: "e2t1-v9", e2h2: "e2h2-v8", e2n6: "e2n6-v8", e2b3: "e2b3-v9", e2n4: "e2n4-v10", e2c3: "e2c3-v11",
  e3t7: "e3t76-evoga", e3t6: "e3t76-evoga", e3g1: "e3g1-slob-join3" };   // ep3 r8: every ep3 line on ElevenLabs; e3t7 retried (the first take was a whisper)
//   // ep2 r11: e2c3 re-voiced (Marko peXmQ…, Adnan sounded echoey)   // ep2 r10: e2n4 reworded "Ljudi iz komentara su ostavili…"   // ep2 r9: e2t1 / e2b3 (new voice Jusuf) / e2n4 re-voiced   // ep2 r8: the stand-in lines voiced on ElevenLabs (e2h3 / e2t3 = new ids)   // r10: h3 re-voiced (cut inside "pičke" in the build); r13: cta re-voiced ("sve iz zgrade")
const ctx = { window: {} }; vm.runInNewContext(readFileSync(path.join(ROOT, "config.js"), "utf8"), ctx);
vm.runInNewContext(readFileSync(path.join(ROOT, `episodes/${ctx.window.Z.episode}.js`), "utf8"), ctx);   // vrati-reket: the lines live in the episode file
const Z = ctx.window.Z, clean = (s) => s.split("|").map((x) => x.trim()).join(" "), r3 = (v) => Math.round(v * 1000) / 1000;
function envDb(file) {
  const SR = 16000, raw = execFileSync("ffmpeg", ["-v", "error", "-i", file, "-f", "f32le", "-ac", "1", "-ar", String(SR), "-"], { maxBuffer: 1 << 28 });
  const x = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4), F = 160, db = [];
  for (let i = 0; i + F <= x.length; i += F) { let e = 0; for (let k = i; k < i + F; k++) e += x[k] * x[k]; db.push(10 * Math.log10(e / F + 1e-12)); }
  return db;
}
const cacheFile = path.join(DIR, "words.json");
const prev = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, "utf8")) : {};
const cache = { ...prev };   // ep2: the other episodes' entries stay (the picker only rewrites the lines of config.episode)   // r12: an entry fixed by hand (has a `note`, same take) is kept as is
for (const line of Z.vo) {
  const take = PICK[line.id] || line.id, src = path.join(RAW, `${take}.mp3`), dst = path.join(DIR, `${line.id}.mp3`);
  if (!existsSync(src)) throw new Error(`missing ${src}`);
  copyFileSync(src, dst);
  const heard = JSON.parse(readFileSync(path.join(RAW, `${take}.json`), "utf8")).words.map((w) => ({ text: w.text, start: w.start, end: w.end }));
  const db = envDb(dst), on = db.map((v) => v > -45), a = on.indexOf(true), b = on.lastIndexOf(true);
  const span = [a * 0.01, (b + 1) * 0.01];
  // silence ends (≥ 6 frames under −45 dB)
  const ends = []; let run = 0; db.forEach((v, i) => { if (v < -45) run++; else { if (run >= 6) ends.push(i); run = 0; } });
  const fixes = [];
  heard.forEach((w, i) => {
    if (!i) return;
    const e = ends.find((e) => e / 100 >= Math.max(heard[i - 1].end, w.start - 0.3) && e / 100 <= w.start + 0.05);
    if (e == null) return;
    let q = e; while (q < db.length && db[q] < -35) q++;
    if (Math.abs(q / 100 - w.start) >= 0.02 && q / 100 < w.end) { fixes.push(`${w.text} ${w.start.toFixed(2)}->${(q / 100).toFixed(2)}`); w.start = q / 100; }
  });
  const script = clean(line.speak || line.say), mapped = mapWords(script, heard, span);
  if (prev[line.id]?.note && prev[line.id].hash === takeHash(dst)) { cache[line.id] = prev[line.id]; console.log(`${line.id.padEnd(5)} <- kept (hand-fixed: ${prev[line.id].note})`); continue; }
  cache[line.id] = { hash: takeHash(dst), script, heard: heard.map((w) => w.text).join(" "), how: "whisper-free", take, span: span.map(r3), heardWords: heard, mapped, words: finish(mapped, span, null) };
  console.log(`${line.id.padEnd(5)} <- ${take.padEnd(5)} span ${span[0].toFixed(2)}–${span[1].toFixed(2)}  ${cache[line.id].words.map((w) => `${w.text}@${w.start.toFixed(2)}`).join(" ")}${fixes.length ? "  fixes: " + fixes.join(", ") : ""}`);
}
writeFileSync(cacheFile, JSON.stringify(cache, null, 1));
