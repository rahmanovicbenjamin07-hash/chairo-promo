#!/usr/bin/env node
/* Aukcija v6: word times for the two edge-tts stand-ins (assets/vo-v6/<id>.json, edge WordBoundary times) written straight into
   assets/vo-takes/words.json in the cache format tools/sara-words.mjs uses, so the build doesn't run parakeet on a TTS file whose
   word times are already exact.   node tools/edge-words.mjs n02 "Kad frizer…" a13k "Kum ima prednost!" */
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { mapWords, finish, takeHash } from "./sara-words.mjs";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
const r3 = (v) => Math.round(v * 1000) / 1000;
function speechSpan(file) {
  const SR = 16000, raw = execFileSync("ffmpeg", ["-v", "error", "-i", file, "-f", "f32le", "-ac", "1", "-ar", String(SR), "-"], { maxBuffer: 1 << 28 });
  const x = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4), F = 160, on = [];
  for (let i = 0; i + F <= x.length; i += F) { let e = 0; for (let k = i; k < i + F; k++) e += x[k] * x[k]; on.push(10 * Math.log10(e / F + 1e-12) > -45); }
  const a = on.indexOf(true), b = on.lastIndexOf(true);
  return [a < 0 ? 0 : a * F / SR, b < 0 ? x.length / SR : (b + 1) * F / SR];
}
const cf = P("assets/vo-takes/words.json"), cache = JSON.parse(readFileSync(cf, "utf8"));
const a = process.argv.slice(2);
for (let i = 0; i < a.length; i += 2) {
  const take = a[i], script = a[i + 1], file = P("assets/vo-takes", `${take}.mp3`);
  const heard = JSON.parse(readFileSync(P("assets/vo-v6", `${take}.json`), "utf8")).words.map(([s, e, t]) => ({ text: t, start: r3(s), end: r3(e) }));
  const span = speechSpan(file), mapped = mapWords(script, heard, span);
  cache[take] = { hash: takeHash(file), script, heard: heard.map((w) => w.text).join(" "), how: "edge-tts word boundaries", span: span.map(r3), heardWords: heard, mapped, words: finish(mapped, span, null),
    note: "v6 stand-in (edge-tts), word times from the TTS itself" };
  console.log(take, cache[take].words.map((w) => `${w.text}@${w.start}`).join(" "));
}
writeFileSync(cf, JSON.stringify(cache, null, 1));
