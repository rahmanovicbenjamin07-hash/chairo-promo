#!/usr/bin/env node
/* Cut ONE narrator take (the owner's ElevenLabs v3 generation of the whole script) into one file per config.vo line.

     node tools/split-take.mjs snimak/tts/full.mp3            (words: snimak/tts/full.json, Scribe; make it with
                                                              node tools/transcribe.mjs snimak/tts/full.mp3 if it is missing)
   → snimak/tts/v01.mp3 + v01.json … (next to the take), then in config.js:
     voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true }

   How (the napravio-si-chairo v7 method): the take's words are dealt out to the lines in order by word count (each line's
   `say` tokens; the take must have the same number of words: "Chairo" heard as "Čero" is still one word). Each cut sits at
   the QUIETEST 20 ms point between the last word of a line and the first word of the next, so breaths stay with the line
   they open. 5 ms fades, mp3 320 kbps. Each .json holds that line's words offset to its file + { source, offset }.
   The build then squeezes each line (config.squeeze) and levels the whole take with one gain (voice.oneLevel). */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
const take = process.argv[2];
if (!take) { console.error("usage: node tools/split-take.mjs <take.mp3> [words.json]"); process.exit(1); }
const wordsFile = process.argv[3] || take.replace(/\.[^.]+$/, ".json");
if (!existsSync(P(wordsFile))) { console.error(`missing ${wordsFile}: node tools/transcribe.mjs ${take}`); process.exit(1); }

const ctx = { window: {} };
vm.createContext(ctx);
if (existsSync(P("lib/cta.js"))) { vm.runInContext(readFileSync(P("lib/cta.js"), "utf8"), ctx); ctx.ChairoCTA = ctx.window.ChairoCTA; }
vm.runInContext(readFileSync(P("config.js"), "utf8"), ctx);
const lines = ctx.window.Z.vo.filter((l) => !l.file);

const wj = JSON.parse(readFileSync(P(wordsFile), "utf8"));
const words = (Array.isArray(wj) ? wj : wj.words).filter((w) => !w.type || w.type === "word");
const count = (say) => say.split(/\s+/).filter((tok) => /[\p{L}\p{N}]/u.test(tok)).length;
const need = lines.map((l) => count(l.say.replaceAll("|", " ")));
const total = need.reduce((a, b) => a + b, 0);
if (total !== words.length) {
  console.error(`the script has ${total} words, the take ${words.length}. Fix the say text (or the .json) so they match:`);
  let k = 0;
  lines.forEach((l, i) => { console.error(`  ${l.id} (${need[i]}): ${l.say}\n     take: ${words.slice(k, k + need[i]).map((w) => w.text).join(" ")}`); k += need[i]; });
  process.exit(1);
}

// mono 48 kHz samples of the take, to find the quiet points
const SR = 48000;
const raw = execFileSync("ffmpeg", ["-v", "error", "-i", P(take), "-f", "f32le", "-ac", "1", "-ar", String(SR), "-"], { maxBuffer: 1 << 30 });
const a = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4);
const dur = a.length / SR;
function quietest(t0, t1) {
  const W = Math.round(0.02 * SR), step = Math.round(0.001 * SR);
  let best = (t0 + t1) / 2, bestE = Infinity;
  for (let i = Math.round(t0 * SR); i + W <= Math.round(t1 * SR); i += step) {
    let e = 0; for (let k = i; k < i + W; k++) e += a[k] * a[k];
    if (e < bestE) { bestE = e; best = (i + W / 2) / SR; }
  }
  return { t: best, db: 10 * Math.log10(bestE / W + 1e-12) };
}

let k = 0;
const groups = lines.map((l, i) => { const g = words.slice(k, k + need[i]); k += need[i]; return g; });
const cuts = [0];
for (let i = 0; i + 1 < groups.length; i++) {
  const q = quietest(groups[i][groups[i].length - 1].end, groups[i + 1][0].start);
  cuts.push(q.t);
  process.stdout.write(`cut ${lines[i].id} | ${lines[i + 1].id} at ${q.t.toFixed(3)} s (${q.db.toFixed(0)} dB)\n`);
}
cuts.push(dur);
const dir = path.dirname(take);
lines.forEach((l, i) => {
  const s = cuts[i], e = cuts[i + 1], d = e - s;
  const out = path.join(dir, `${l.id}.mp3`);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", s.toFixed(4), "-t", d.toFixed(4), "-i", P(take), "-af", `afade=t=in:d=0.005,afade=t=out:st=${Math.max(0, d - 0.005).toFixed(4)}:d=0.005`, "-c:a", "libmp3lame", "-b:a", "320k", P(out)]);
  // r3: each word carries the SCRIPT spelling (say token, punctuation stripped) mapped by order; Scribe's own text stays
  // in `heard` ("10" → deset, "Čero" → Chairo), so the letter alignment in build.mjs matches exactly.
  const toks = l.say.replaceAll("|", " ").split(/\s+/).filter((tok) => /[\p{L}\p{N}]/u.test(tok)).map((tok) => tok.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ""));
  const ws = groups[i].map((w, j) => ({ ...w, text: toks[j], heard: w.text, start: Math.round((w.start - s) * 1000) / 1000, end: Math.round((w.end - s) * 1000) / 1000 }));
  writeFileSync(P(dir, `${l.id}.json`), JSON.stringify({ source: path.basename(take), offset: Math.round(s * 10000) / 10000, words: ws }, null, 1));
  process.stdout.write(`${l.id} ${s.toFixed(3)}–${e.toFixed(3)}  ${ws.map((w) => w.text).join(" ")}\n`);
});
console.log(`wrote ${lines.length} lines to ${dir}/ → config.js voice: { provider: "recording", lines: "${dir}/{id}.mp3", oneLevel: true }`);
