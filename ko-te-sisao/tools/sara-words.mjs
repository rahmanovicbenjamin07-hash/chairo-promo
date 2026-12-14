#!/usr/bin/env node
/* Word times for the hand-made voice takes (config voice.provider "files"), cached so the build is deterministic.

     node tools/sara-words.mjs          → (re)makes the missing / changed entries of <voice.dir>/words.json
     node tools/sara-words.mjs --force  → transcribes every take again (keeps nothing)

   tools/build.mjs calls the same code: a take whose file changed (new sha1) is transcribed again on the next build, so
   swapping a take = drop the new file into voice.dir under the same name and run `npm run build`.

   How: each take → 16 kHz mono wav in its own temp folder → `hyperframes transcribe --engine parakeet --language hr`
   (local, free). Parakeet mishears Bosnian ("Nedooli", "Coristiro", Cyrillic letters), so its words are mapped onto the
   KNOWN script words, not by spelling:
     - same number of words → by position (word k of the script = word k heard), times taken as they are;
     - a different number (merged / split words) → letter by letter (edit distance), each script word starts at its first
       matched letter's time.
   The first word never starts before the first speech in the file (parakeet puts it at 0.00); each word ends where the
   next starts at the latest. On top of that, entry.fix = { "<script word>": start s, … } (hand-measured from the take's
   loudness, e.g. two words parakeet merged) is applied while entry.hash is still the take's hash; a new take drops it.

   words.json: { <take>: { hash, script, heard, how, fix?, note?, words: [{ text, start, end }] } } — the format
   tools/build.mjs's alignTake reads (text = the script's own words, so the build's letter match is exact). */
import { readFileSync, writeFileSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { spawnSync, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";

const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
const wordsOf = (s) => [...s.matchAll(/[\p{L}\p{N}]+/gu)].map((m) => m[0]);
const r3 = (v) => Math.round(v * 1000) / 1000;
export const takeHash = (file) => createHash("sha1").update(readFileSync(file)).digest("hex").slice(0, 16);

// first / last 10 ms frame over −45 dB RMS (the take's speech span)
function speechSpan(file) {
  const SR = 16000, raw = execFileSync("ffmpeg", ["-v", "error", "-i", file, "-f", "f32le", "-ac", "1", "-ar", String(SR), "-"], { maxBuffer: 1 << 28 });
  const x = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4), F = 160, on = [];
  for (let i = 0; i + F <= x.length; i += F) { let e = 0; for (let k = i; k < i + F; k++) e += x[k] * x[k]; on.push(10 * Math.log10(e / F + 1e-12) > -45); }
  const a = on.indexOf(true), b = on.lastIndexOf(true);
  return [a < 0 ? 0 : a * F / SR, b < 0 ? x.length / SR : (b + 1) * F / SR];
}

function parakeet(file) {
  const dir = mkdtempSync(path.join(os.tmpdir(), "sara-words-")), wav = path.join(dir, "take.wav");
  try {
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", file, "-ar", "16000", "-ac", "1", wav]);
    const r = spawnSync("npx", ["--yes", "hyperframes@0.9.94", "transcribe", wav, "--engine", "parakeet", "--language", "hr"], { cwd: dir, encoding: "utf8", shell: process.platform === "win32", maxBuffer: 1 << 26 });
    const tf = path.join(dir, "transcript.json");
    if (!existsSync(tf)) throw new Error(`parakeet failed on ${file}\n${(r.stderr || "") + (r.stdout || "")}`.slice(-1500));
    const j = JSON.parse(readFileSync(tf, "utf8"));
    return (Array.isArray(j) ? j : j.words || []).map((w) => ({ text: String(w.text ?? w.word ?? "").trim(), start: +w.start, end: +w.end })).filter((w) => w.text);
  } finally { try { rmSync(dir, { recursive: true, force: true }); } catch {} }
}

// map the heard words onto the script words → [{ text, start, end }]
export function mapWords(script, heard, span) {
  const sw = wordsOf(script);
  let st;
  if (heard.length === sw.length) { st = heard.map((w) => w.start); }
  else {
    // letter level (Needleman–Wunsch): heard letters carry a time spread across their word
    const tc = []; heard.forEach((w) => { const ls = [...fold(w.text)].filter((c) => /[\p{L}\p{N}]/u.test(c)); ls.forEach((c, k) => tc.push({ c, t: w.start + (w.end - w.start) * k / ls.length })); });
    const sc = []; sw.forEach((w, wi) => [...fold(w)].forEach((c) => sc.push({ c, wi })));
    const n = sc.length, m = tc.length, W = m + 1, D = new Int32Array((n + 1) * W);
    for (let i = 0; i <= n; i++) D[i * W] = i;
    for (let j = 0; j <= m; j++) D[j] = j;
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i * W + j] = Math.min(D[(i - 1) * W + j - 1] + (sc[i - 1].c === tc[j - 1].c ? 0 : 1), D[(i - 1) * W + j] + 1, D[i * W + j - 1] + 1);
    const hit = new Array(n).fill(null);
    for (let i = n, j = m; i > 0 && j > 0;) {
      const d = D[i * W + j];
      if (d === D[(i - 1) * W + j - 1] + (sc[i - 1].c === tc[j - 1].c ? 0 : 1)) { hit[i - 1] = j - 1; i--; j--; }
      else if (d === D[(i - 1) * W + j] + 1) i--; else j--;
    }
    st = sw.map(() => null);
    sc.forEach((s, k) => { if (st[s.wi] == null && hit[k] != null) st[s.wi] = tc[hit[k]].t; });
    for (let i = 0; i < st.length; i++) if (st[i] == null) st[i] = i ? st[i - 1] : heard[0]?.start ?? span[0];
  }
  return sw.map((text, i) => ({ text, start: st[i], end: heard.length === sw.length ? heard[i].end : st[i + 1] ?? span[1] }));
}

export function finish(words, span, fix) {
  const ws = words.map((w) => ({ ...w }));
  if (fix) for (const [k, v] of Object.entries(fix)) { const w = ws.find((x) => x.text === k); if (!w) throw new Error(`fix: no word "${k}"`); w.start = v; }
  ws[0].start = Math.max(ws[0].start, span[0]);
  for (let i = 0; i < ws.length; i++) {
    if (i) ws[i].start = Math.max(ws[i].start, ws[i - 1].start + 0.04);
    const next = ws[i + 1]?.start ?? span[1];
    ws[i].end = r3(Math.min(Math.max(ws[i].end, ws[i].start + 0.04), next, span[1]));
    ws[i].start = r3(ws[i].start);
  }
  return ws;
}

/* Make sure every take of `lines` ([{ take, file (abs), script }]) has an up-to-date entry in the cache `cacheFile`.
   Returns the cache object. */
export function ensureWords(lines, cacheFile, { force = false, log = (s) => process.stdout.write(s) } = {}) {
  const cache = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, "utf8")) : {};
  let dirty = false;
  for (const { take, file, script } of lines) {
    if (!existsSync(file)) throw new Error(`missing voice take ${file}`);
    const hash = takeHash(file), e = cache[take];
    if (!force && e && e.hash === hash && e.script === script) continue;
    log(`words  ${take}: transcribing (parakeet)…\n`);
    const heard = e && e.hash === hash && !force ? e.heardWords : parakeet(file);
    const span = speechSpan(file);
    const keepFix = e && e.hash === hash && e.fix ? e.fix : null;
    if (e?.fix && !keepFix) log(`words  ${take}: NEW TAKE, the old hand fix ${JSON.stringify(e.fix)} is dropped — check its cue words\n`);
    const mapped = mapWords(script, heard, span);
    cache[take] = { hash, script, heard: heard.map((w) => w.text).join(" "), how: heard.length === wordsOf(script).length ? "position" : "letters",
      span: span.map(r3), ...(keepFix ? { fix: keepFix, note: e.note } : {}), heardWords: heard, mapped, words: finish(mapped, span, keepFix) };
    log(`words  ${take}: heard "${cache[take].heard}" → ${cache[take].words.map((w) => `${w.text}@${w.start.toFixed(2)}`).join(" ")}\n`);
    dirty = true;
  }
  // re-apply hand fixes (edited by hand in words.json) every time, so the words always reflect them
  for (const { take } of lines) { const e = cache[take]; if (e?.mapped) { const w = finish(e.mapped, e.span, e.fix); if (JSON.stringify(w) !== JSON.stringify(e.words)) { e.words = w; dirty = true; } } }
  if (dirty) writeFileSync(cacheFile, JSON.stringify(cache, null, 1));
  return cache;
}

// CLI
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const ctx = { window: {} };
  vm.runInNewContext(readFileSync(path.join(ROOT, "config.js"), "utf8"), ctx);
  const Z = ctx.window.Z, V = Z.voice;
  if (V.provider !== "files") { console.error('config voice.provider is not "files"'); process.exit(1); }
  const clean = (s) => s.split("|").map((x) => x.trim()).join(" ");
  const lines = Z.vo.map((l) => { const take = (V.map && V.map[l.id]) || l.id; return { take, file: path.join(ROOT, V.dir, `${take}.${V.ext || "mp3"}`), script: clean(l.say) }; });
  ensureWords(lines, path.join(ROOT, V.dir, "words.json"), { force: process.argv.includes("--force") });
}
