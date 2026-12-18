#!/usr/bin/env node
/* Builds the film's timing and sound from config.js:

     node tools/build.mjs        (npm run build)

   1. voice   speaks every config.vo line (edge / elevenlabs), cached in assets/vo/<id>.mp3 + .json — only new or
              changed lines are spoken again; or, in "recording" mode, cuts your recording(s) into lines (one take, or one per speaker);
   2. timing  lays the lines out and writes timing.js (line + per-letter times, subtitles, the cues from config.cues);
   3. audio   mixes assets/audio/mix.wav = voice + music (ducked under the voice) + effects, at −15 LUFS,
              and writes the stems vo.wav / music.wav / fx.wav next to it;
   4. html    writes the film length and the one audio clip into index.html. */
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import path from "node:path";
import vm from "node:vm";
import { needKey } from "./env.mjs";
import { ensureWords } from "./sara-words.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
const ctx = { window: {} };
vm.runInNewContext(readFileSync(P("config.js"), "utf8"), ctx);
/* vrati-reket: the series config picks the episode (config.episode); its file adds vo / cues / sfx (and, in the browser, the picture) */
const EPF = `episodes/${ctx.window.Z.episode}.js`;
vm.runInNewContext(readFileSync(P(EPF), "utf8"), ctx);
const Z = ctx.window.Z;
/* skijanje: one film, no per-shop versions (the kako-radi shop machinery is left out). */
Z.shop = Z.shop || null;   // glasovna v7: the per-shop data comes from config.js (Z.shopKey)
const SR = 48000;
const r3 = (v) => Math.round(v * 1000) / 1000;
const clean = (say) => say.split("|").map((s) => s.trim()).join(" ");

/* ======================= 1. voice ======================= */
mkdirSync(P("assets/vo"), { recursive: true });
/* Per-speaker voices: a line's voice is Z.voice merged with Z.voices[line.who] (edge / elevenlabs). Recording mode
   ignores voices{} and reads the one take in Z.voice.file (all speakers, in script order). */
const voiceOf = (line) => (Z.voice.provider === "recording" ? Z.voice : { ...Z.voice, ...((Z.voices && Z.voices[line.who]) || {}) });
/* Recording mode: voice.file + voice.words = one take with every speaker in script order (film keeps its pauses), or
   voice.files = { <who>: { file, words }, … } = one take per speaker (lines cut out of each, laid out with gap), or
   voice.lines = "snimak/tts/{id}.mp3" = one file per line (trimmed to its speech, laid out with gap). */
/* v8: voice.provider "files" = one hand-made take per line (ElevenLabs Sara, made in the ElevenLabs app): voice.dir holds
   <take>.mp3 (voice.map: { <line id>: <take name> }, default the line id); word times come from tools/sara-words.mjs (parakeet,
   mapped onto the script words, cached in <dir>/words.json, re-made automatically when a take's file changes). Then the takes run
   through the "recording" one-file-per-line path below: trimmed to the speech (+ voice.head / voice.tail, default 0.04 s), one
   loudness per take (voice.lufs), optional voice.tempo (atempo, pitch kept). Nothing is ever inserted inside a take. */
const FILES = Z.voice.provider === "files";
if (FILES) {
  const fl = Z.vo.map((l) => { const take = (Z.voice.map && Z.voice.map[l.id]) || l.id; return { line: l, take, file: P(Z.voice.dir, `${take}.${Z.voice.ext || "mp3"}`), script: clean(l.speak || l.say)   /* vrati-reket v7: the spoken words (say keeps the bubble punctuation / spelling) */ }; });
  const wc = ensureWords(fl, P(Z.voice.dir, "words.json"));
  for (const x of fl) { x.line.file = path.relative(ROOT, x.file).replaceAll("\\", "/"); x.line.wordsData = { words: wc[x.take].words }; x.line.head ??= Z.voice.head ?? 0.04;
    // the cut never reaches past the speech span (10 ms RMS over −45 dB) + 0.06 s: an mp3 end click (t02 2.74 s) is left out
    const sp = wc[x.take].span; x.line.from ??= Math.max(0, sp[0] - 0.06); x.line.to ??= sp[1] + 0.06; x.line.tail ??= Z.voice.tail ?? 0.04; x.line.fade ??= [0.008, Z.voice.fadeOut ?? 0.03]; }
}
for (const line of Z.voice.provider === "recording" || FILES ? [] : Z.vo) {
  const text = clean(line.speak || line.say);   // frizer-me-ostavio: line.speak = a respelling for the TTS only (cue words must stay in it)
  const V = voiceOf(line);
  const { tempo: _t, ...voiceKey } = V; // tempo is applied afterwards, so changing it does not re-speak
  const hash = createHash("sha1").update(JSON.stringify([voiceKey, text])).digest("hex").slice(0, 12);
  const jf = P("assets/vo", `${line.id}.json`), mf = P("assets/vo", `${line.id}.mp3`);
  if (existsSync(jf) && existsSync(mf) && JSON.parse(readFileSync(jf, "utf8")).hash === hash) continue;
  process.stdout.write(`speaking ${line.id} (${line.who || "voice"} · ${V.id}): ${text}\n`);
  if (V.provider === "edgeMix") {   // tri-levata: a unison line = several edge voices mixed (0/25/50 ms apart); word times from part 1
    const py = process.env.PYTHON || "python3", parts = [];
    V.parts.forEach((pv, k) => { const pm = mf.replace(/\.mp3$/, `.p${k}.mp3`), pj = jf.replace(/\.json$/, `.p${k}.json`);
      const r = spawnSync(py, [P("tools/tts.py"), pv.id, pv.rate || "+0%", pm, pj, text], { encoding: "utf8", env: { ...process.env, TTS_PITCH: pv.pitch || "+0Hz" } });
      if (r.status !== 0) throw new Error(`${line.id}: edge-tts failed\n${r.stderr}`); parts.push([pm, pj]); });
    const args = ["-y", "-v", "error"]; parts.forEach(([pm]) => args.push("-i", pm));
    const fc = parts.map((_, k) => `[${k}:a]adelay=${k * 25}|${k * 25},volume=${[1, 0.85, 0.8][k] ?? 0.8}[a${k}]`).join(";") + ";" + parts.map((_, k) => `[a${k}]`).join("") + `amix=inputs=${parts.length}:normalize=0[o]`;
    execFileSync("ffmpeg", [...args, "-filter_complex", fc, "-map", "[o]", "-b:a", "128k", mf]);
    const j = JSON.parse(readFileSync(parts[0][1], "utf8"));
    for (const [pm, pj] of parts) { rmSync(pm); rmSync(pj); }
    writeFileSync(jf, JSON.stringify({ hash, text, alignment: j.alignment }));
  } else if (V.provider === "edge") {
    const py = process.env.PYTHON || (process.platform === "win32" ? "python" : "python3");
    const r = spawnSync(py, [P("tools/tts.py"), V.id, V.rate || "+0%", mf, jf, text], { encoding: "utf8", env: { ...process.env, TTS_PITCH: V.pitch || "+0Hz" } });   // ja-sam-prvi v5: optional voice.pitch
    if (r.status !== 0) throw new Error(`${line.id}: edge-tts failed (pip3 install edge-tts?)\n${r.stderr}`);
    const j = JSON.parse(readFileSync(jf, "utf8"));
    writeFileSync(jf, JSON.stringify({ hash, text, alignment: j.alignment }));
  } else throw new Error(`unknown voice provider "${V.provider}"`);
}

// decode any audio file to Float32 stereo @ 48 kHz
function decode(file, af) {
  const raw = execFileSync("ffmpeg", ["-v", "error", "-i", file, ...(af ? ["-af", af] : []), "-f", "f32le", "-ac", "2", "-ar", String(SR), "-"], { maxBuffer: 1 << 30 });
  const f = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4);
  const n = f.length / 2, L = new Float32Array(n), R = new Float32Array(n);
  for (let i = 0; i < n; i++) { L[i] = f[2 * i]; R[i] = f[2 * i + 1]; }
  return { L, R, n, dur: n / SR };
}

/* ======================= 2. layout + timing.js ======================= */
const lines = {};
let t = 0;
const isWord = (tok) => /[\p{L}\p{N}]/u.test(tok);
const fold = (ch) => ch.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace("đ", "d");
/* Letter-level match of a list of script lines against one transcript (tools/transcribe.mjs). Returns, per line, the
   per-letter times (on the recording's clock) and its first/last spoken word. Edit distance (Needleman–Wunsch), so a
   transcriber that splits, merges or mishears words ("Zam si" for "Zamisli") still lands every script word on the right
   moment. A line whose letters mostly don't match stops the build. */
function alignTake(vlines, wordsFile, label, win) {
  const wj = typeof wordsFile === "string" ? JSON.parse(readFileSync(P(wordsFile), "utf8")) : wordsFile;
  // win = [from, to] (s): only the words whose middle lies inside the line's cut (a file that holds several lines, round 9)
  const words = (Array.isArray(wj) ? wj : wj.words).filter((w) => (!w.type || w.type === "word") && (!win || ((w.start + w.end) / 2 >= win[0] && (w.start + w.end) / 2 <= win[1])));
  // transcript letters, each with a time spread across its word
  const tc = [];
  words.forEach((w, wi) => {
    const ls = [...w.text].map(fold).filter((ch) => /[\p{L}\p{N}]/u.test(ch));
    ls.forEach((ch, k) => tc.push({ ch, t: w.start + (w.end - w.start) * k / ls.length, wi }));
  });
  // script letters: (line, char index)
  const sc = [];
  vlines.forEach((line, li) => [...clean(line.say)].forEach((ch, i) => { const f = fold(ch); if (/[\p{L}\p{N}]/u.test(f)) sc.push({ ch: f, li, i }); }));
  const n = sc.length, m = tc.length, W = m + 1, D = new Int32Array((n + 1) * W);
  for (let i = 0; i <= n; i++) D[i * W] = i;
  for (let j = 0; j <= m; j++) D[j] = j;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
    D[i * W + j] = Math.min(D[(i - 1) * W + j - 1] + (sc[i - 1].ch === tc[j - 1].ch ? 0 : 1), D[(i - 1) * W + j] + 1, D[i * W + j - 1] + 1);
  const hit = new Array(n).fill(null), same = new Array(n).fill(false);
  for (let i = n, j = m; i > 0 && j > 0;) {
    const d = D[i * W + j];
    if (d === D[(i - 1) * W + j - 1] + (sc[i - 1].ch === tc[j - 1].ch ? 0 : 1)) { hit[i - 1] = j - 1; same[i - 1] = sc[i - 1].ch === tc[j - 1].ch; i--; j--; }
    else if (d === D[(i - 1) * W + j] + 1) i--;
    else j--;
  }
  // per line: letter times (unmatched letters take the previous time), first/last spoken word
  const per = vlines.map(() => ({ times: {}, ok: 0, all: 0, w0: Infinity, w1: -1 }));
  let lastT = words[0]?.start ?? 0;
  sc.forEach((sx, k) => {
    const p = per[sx.li]; p.all++;
    if (hit[k] != null) { const c = tc[hit[k]]; lastT = c.t; p.w0 = Math.min(p.w0, c.wi); p.w1 = Math.max(p.w1, c.wi); if (same[k]) p.ok++; }
    p.times[sx.i] = lastT;
  });
  return vlines.map((line, li) => {
    const text = clean(line.say), p = per[li];
    if (p.w1 < 0 || p.ok / p.all < 0.5) throw new Error(`${line.id}: "${text}" doesn't match ${label} (${Math.round(100 * p.ok / Math.max(1, p.all))}% of letters). Heard around there: "${words.slice(Math.max(0, p.w0 === Infinity ? 0 : p.w0), (p.w1 < 0 ? 0 : p.w1) + 1).map((w) => w.text).join(" ")}"\n  → make the say text match what you actually said`);
    const times = [...text].map((_, i) => p.times[i] ?? null);
    let prev = words[p.w0].start;
    for (let i = 0; i < times.length; i++) { if (times[i] === null) times[i] = prev; else prev = times[i]; }
    return { line, text, times, s0: words[p.w0].start, e1: words[p.w1].end };
  });
}
// 10 ms frames of a take that hold speech (peak over −38 dBFS, the same threshold transcribe.mjs splits at)
/* config.squeeze = { thr, maxPause, keep, head, tail } (TTS lines; ported from zaradi-vise/tools/build.mjs): trims the line to its
   real signal and cuts every silent run inside it longer than maxPause down to `keep` (silence only, 6 ms fades on the seams). */
function squeeze(line, a, st, o) {
  const F = 480, nf = Math.ceil(a.n / F), thr = 10 ** ((o.thr ?? -40) / 20), on = new Uint8Array(nf);
  for (let f = 0; f < nf; f++) { let pk = 0; for (let i = f * F; i < Math.min(a.n, (f + 1) * F); i++) pk = Math.max(pk, Math.abs(a.L[i]), Math.abs(a.R[i])); on[f] = pk > thr ? 1 : 0; }
  let f0 = 0; while (f0 < nf && !on[f0]) f0++;
  let f1 = nf - 1; while (f1 > f0 && !on[f1]) f1--;
  const cuts = [];
  for (let f = f0; f <= f1;) {
    if (on[f]) { f++; continue; }
    let g = f; while (g <= f1 && !on[g]) g++;
    const len = (g - f) / 100;
    if (len > (o.maxPause ?? 0.2)) { const k = o.keep ?? 0.13, a0 = Math.round((f / 100 + k / 2) * SR), a1 = Math.round((g / 100 - k / 2) * SR); cuts.push([a0, a1]); }
    f = g;
  }
  const keepN = a.n - cuts.reduce((s, [x, y]) => s + y - x, 0), L = new Float32Array(keepN), R = new Float32Array(keepN), FD = Math.round(0.006 * SR);
  let w = 0, r = 0;
  for (const [x, y] of [...cuts, [a.n, a.n]]) {
    for (let i = r; i < x; i++, w++) { const env = Math.min(1, r > 0 ? (i - r) / FD : 1, x < a.n ? (x - i) / FD : 1); L[w] = a.L[i] * env; R[w] = a.R[i] * env; }
    r = y;
  }
  const map = (t) => { let s = t * SR; for (const [x, y] of cuts) { if (s >= y) s -= y - x; else if (s > x) s = x; } return s / SR; };
  const trim0 = Math.max(0, map(f0 / 100) - (o.head ?? 0.02)), trim1 = Math.min(keepN / SR, map((f1 + 1) / 100) + (o.tail ?? 0.05));
  if (cuts.length) process.stdout.write(`${line.id}: squeezed ${cuts.map(([x, y]) => `${(x / SR).toFixed(2)}s -${((y - x) / SR).toFixed(2)}`).join(", ")}\n`);
  return { audio: { L, R, n: keepN, dur: keepN / SR }, st: st.map(map), trim0, trim1 };
}
function speechFrames(a) {
  const F = 480, nf = Math.ceil(a.n / F), on = new Uint8Array(nf), thr = 10 ** (-38 / 20);
  for (let f = 0; f < nf; f++) { let pk = 0; for (let i = f * F; i < Math.min(a.n, (f + 1) * F); i++) pk = Math.max(pk, Math.abs(a.L[i]), Math.abs(a.R[i])); on[f] = pk > thr ? 1 : 0; }
  // close tiny gaps (< 60 ms, inside words) and drop tiny blips (< 40 ms, clicks)
  for (let f = 0; f < nf;) { if (on[f]) { f++; continue; } let g = f; while (g < nf && !on[g]) g++; if (f > 0 && g < nf && g - f < 6) on.fill(1, f, g); f = g; }
  for (let f = 0; f < nf;) { if (!on[f]) { f++; continue; } let g = f; while (g < nf && on[g]) g++; if (g - f < 4) on.fill(0, f, g); f = g; }
  return on;
}
if ((Z.voice.provider === "recording" && Z.voice.lines) || FILES) {
  /* One file per line (v6: ElevenLabs v3 takes made by hand): voice.lines = "snimak/tts/{id}.mp3" ({id} = line id), words
     next to each file as <same name>.json (node tools/transcribe.mjs <file>; or voice.words = "snimak/tts/{id}.json").
     Each file is trimmed to its speech: first/last sample over −50 dBFS (TTS files have a clean −100 dB floor, so this is
     the voice itself), + a short head/tail (line.head / line.tail override) and fades so cuts don't click. Lines are then
     laid out on the film's clock with config gap, like TTS. voice.tempo (a number, or { <who>: number }) / line.tempo speeds a
     file up after the fact (ffmpeg atempo, pitch kept); its word times are scaled to match. */
  /* v9: line.file = this line's own take (instead of the {id} pattern). line.join = true: the line is the next stretch of the
     PREVIOUS line's take (same file): it starts exactly where that line's audio ends (gap ignored), no fades at the seam and
     one shared level, so the two read as one uninterrupted take (set the previous line's to + tail: 0 at a pause). */
  const thr = 10 ** ((Z.voice.gate ?? -50) / 20); // voice.gate (dBFS peak): where the trim inside from / to finds the speech
  const decodeCache = {};
  let prevLine = null;
  for (const line of Z.vo) {
    const file = line.file ?? Z.voice.lines.replaceAll("{id}", line.id);
    const wfile = line.wordsData ? null : line.file ? line.file.replace(/\.[^.]+$/, ".json") : Z.voice.words ? Z.voice.words.replaceAll("{id}", line.id) : file.replace(/\.[^.]+$/, ".json");
    if (!existsSync(P(file))) throw new Error(`${line.id}: missing ${file}`);
    if (wfile && !existsSync(P(wfile))) throw new Error(`${line.id}: missing ${wfile} (node tools/transcribe.mjs ${file})`);
    const vt = Z.voice.tempo, tempo = line.tempo ?? (typeof vt === "object" ? vt[line.who] : vt) ?? 1;
    // v4 (kako-radi): voice.af = a light, transparent clean-up chain run on every take before it is cut (high-pass + a mild
    // compressor); decoded once per file + tempo, so lines cut from the same take share one decode
    // tri-levata-b round 3: config.voiceEq (the owner's cleanup EQ, telefon-otkaz v6) on every line after any atempo, unless line.noEq
    const af = [Z.voice.af, tempo !== 1 ? `atempo=${tempo}` : null, line.noEq ? null : Z.voiceEq].filter(Boolean).join(",") || null;
    const dk = `${file}|${af}`;
    const audio = (decodeCache[dk] ??= decode(P(file), af));
    const loud = (i) => Math.abs(audio.L[i]) > thr || Math.abs(audio.R[i]) > thr;
    // line.from / line.to (seconds in the file, before tempo): skip a breath the take opens or ends with
    let i0 = Math.round(((line.from ?? 0) / tempo) * SR); while (i0 < audio.n && !loud(i0)) i0++;
    let i1 = Math.min(audio.n, Math.round(((line.to ?? Infinity) / tempo) * SR)) - 1; while (i1 > i0 && !loud(i1)) i1--;
    const [x0] = alignTake([line], line.wordsData ?? wfile, file, [line.from ?? 0, line.to ?? Infinity]);
    const x = { ...x0, s0: x0.s0 / tempo, e1: x0.e1 / tempo, times: x0.times.map((v) => v / tempo) };
    const head = line.head ?? 0.015, tail = line.tail ?? 0.06;
    const pj = line.join ? lines[prevLine?.id] : null;
    if (line.join && (!pj || (prevLine.file ?? "") !== (line.file ?? ""))) throw new Error(`${line.id}: join needs the previous line on the same file`);
    // round 9: from / to are hard cut points (chosen in the silences between words): the head / tail never reach past them
    const lo = (line.from ?? 0) / tempo, hi = (line.to ?? Infinity) / tempo;
    const trim0 = pj ? pj.trim1 : Math.max(0, lo, i0 / SR - head), trim1 = Math.min(audio.dur, hi, (i1 + 1) / SR + tail);
    t += pj ? 0 : (line.gap ?? 0.3);
    /* vrati-reket r9: line.at = [id, word, off]: the line starts at that word of an EARLIER line + off (s), over it (gap ignored):
       an interruption that talks over the other line (pair it with that line's fadeUnder) */
    if (line.at && !pj) { const [ai, aw, ao] = line.at, [aln, ak] = wordAt(ai, aw); t = aln.times[ak] + (ao || 0); }
    const start = pj ? pj.endExact : t;
    t = start + (trim1 - trim0);
    if (pj) pj.fadeOut = 0;
    // line.fade = [in, out] seconds overrides the default fades (e.g. a take that ends mid-fricative gets a longer fade-out)
    const fd = line.fade || [];
    /* ja-sam-prvi v6: config.squeeze on the hand-made takes too (voice.squeeze !== false): the line's stretch of the take is cut
       out, its inner pauses > maxPause are cut down to keep (silence only), and the line is laid out at its squeezed length */
    if (FILES && Z.squeeze && Z.voice.squeeze !== false && line.squeeze !== false && !pj && !line.join) {
      const j0 = Math.round(trim0 * SR), j1 = Math.min(audio.n, Math.round(trim1 * SR));
      const sub = { L: audio.L.slice(j0, j1), R: audio.R.slice(j0, j1), n: j1 - j0, dur: (j1 - j0) / SR };
      const q = squeeze(line, sub, x.times.map((v) => Math.max(0, v - trim0)), { ...Z.squeeze, ...(line.squeeze || {}) });   // v7 (burek r5): per-line squeeze
      t = start + (q.trim1 - q.trim0);
      lines[line.id] = { id: line.id, start: r3(start), end: r3(t), endExact: t, text: x.text, times: q.st.map((v) => r3(start + Math.max(0, v - q.trim0))),
        trim0: q.trim0, trim1: q.trim1, audio: q.audio, src: dk, fadeIn: fd[0] ?? Math.max(0.003, Math.min(0.008, head)), fadeOut: fd[1] ?? 0.05, joinOf: null };
      prevLine = line;
      process.stdout.write(`${line.id.padEnd(5)} ${(line.who || "").padEnd(6)} file ${trim0.toFixed(3)}–${trim1.toFixed(3)} squeezed ${(trim1 - trim0).toFixed(2)} → ${(q.trim1 - q.trim0).toFixed(2)} s → film ${start.toFixed(2)}–${t.toFixed(2)}${tempo !== 1 ? ` ×${tempo}` : ""}  ${x.text}\n`);
      continue;
    }
    lines[line.id] = { id: line.id, start: r3(start), end: r3(t), endExact: t, text: x.text, times: x.times.map((v) => r3(start + Math.max(0, v - trim0))),
      trim0, trim1, audio, src: dk, fadeIn: pj ? 0 : fd[0] ?? Math.max(0.003, Math.min(0.008, head)), fadeOut: fd[1] ?? 0.05, joinOf: pj ? pj.id : null };
    prevLine = line;
    process.stdout.write(`${line.id.padEnd(5)} ${(line.who || "").padEnd(6)} file ${trim0.toFixed(3)}–${trim1.toFixed(3)} (speech ${(i0 / SR).toFixed(3)}–${((i1 + 1) / SR).toFixed(3)}, words ${x.s0.toFixed(2)}–${x.e1.toFixed(2)}) → film ${start.toFixed(2)}–${t.toFixed(2)}${tempo !== 1 ? ` ×${tempo}` : ""}  ${x.text}\n`);
  }
} else if (Z.voice.provider === "recording" && Z.voice.files) {
  /* Several takes, one per speaker (voice.files[who] = { file, words }): each speaker's lines, in script order, are matched
     letter by letter against that speaker's transcript only. Each line is cut out of its take at the silences around it
     (Whisper's times only say WHICH speech run is the line; the cut points come from the audio itself), with a short head
     and tail of room tone and fades, so cuts don't click. The takes are separate, so the lines are then laid out on the
     film's clock like TTS lines: config gap before each line, each line keeping its own internal rhythm from the take.
     A line said twice: delete the earlier take's words from that speaker's .json (lines are matched in order). */
  const HEAD = 0.06, TAIL = 0.2;
  const cut = {};
  for (const [who, take] of Object.entries(Z.voice.files)) {
    const vl = Z.vo.filter((l) => l.who === who);
    if (!vl.length) continue;
    const audio = decode(P(take.file)), on = speechFrames(audio), nf = on.length;
    const fr = (x) => Math.max(0, Math.min(nf - 1, Math.round(x * 100)));
    const al = alignTake(vl, take.words, take.file);
    // speech run edges for each line: grow from the transcript span out to the silences, never into the next line's words
    const edges = al.map((x, k) => {
      let a = fr(x.s0), b = fr(x.e1);
      while (a < b && !on[a]) a++;           // transcript start sits in a pause: move to the first speech
      while (b > a && !on[b]) b--;
      const lo = k ? fr(al[k - 1].e1) + 1 : 0, hi = k + 1 < al.length ? fr(al[k + 1].s0) - 1 : nf - 1;
      while (a > lo && on[a - 1]) a--;       // transcript start inside speech: back up to the onset
      while (b < hi && on[b + 1]) b++;
      return [a / 100, (b + 1) / 100];
    });
    al.forEach((x, k) => {
      const [a, b] = edges[k];
      const prevB = k ? edges[k - 1][1] : 0, nextA = k + 1 < al.length ? edges[k + 1][0] : audio.dur;
      const trim0 = Math.max(0, a - HEAD, (prevB + a) / 2), trim1 = Math.min(audio.dur, b + TAIL, (b + nextA) / 2);
      cut[x.line.id] = { ...x, trim0, trim1, audio, speech: [a, b] };
    });
  }
  for (const line of Z.vo) {
    const c = cut[line.id];
    if (!c) throw new Error(`${line.id}: no recording for speaker "${line.who}" (voice.files has: ${Object.keys(Z.voice.files).join(", ")})`);
    t += line.gap ?? 0.3;
    const start = t;
    t = start + (c.trim1 - c.trim0);
    lines[line.id] = { id: line.id, start: r3(start), end: r3(t), text: c.text, times: c.times.map((x) => r3(start + Math.max(0, x - c.trim0))),
      trim0: c.trim0, trim1: c.trim1, audio: c.audio, fadeIn: 0.015, fadeOut: 0.04 };
    process.stdout.write(`${line.id.padEnd(5)} ${line.who.padEnd(6)} take ${c.trim0.toFixed(2)}–${c.trim1.toFixed(2)} (speech ${c.speech[0].toFixed(2)}–${c.speech[1].toFixed(2)}) → film ${start.toFixed(2)}–${t.toFixed(2)}  ${c.text}\n`);
  }
} else if (Z.voice.provider === "recording") {
  /* One continuous recording (all lines, all speakers, in script order) + its word timestamps. Film time = recording
     time, so the film keeps your own rhythm and pauses; gap is ignored. */
  const rec = decode(P(Z.voice.file));
  const al = alignTake(Z.vo, Z.voice.words, "the recording");
  al.forEach((x, li) => {
    const prevEnd = li ? al[li - 1].e1 : 0, nextStart = li + 1 < al.length ? al[li + 1].s0 : rec.dur;
    const trim0 = Math.max(t, li ? (prevEnd + x.s0) / 2 : 0, x.s0 - 0.12), trim1 = Math.min(rec.dur, Math.max(nextStart - 0.02, x.e1), x.e1 + 0.22);
    lines[x.line.id] = { id: x.line.id, start: r3(trim0), end: r3(trim1), text: x.text, times: x.times.map(r3), trim0, trim1, audio: rec };
    t = trim1;
  });
} else for (const line of Z.vo) {
  const meta = JSON.parse(readFileSync(P("assets/vo", `${line.id}.json`), "utf8"));
  const al = meta.alignment, chars = al.characters;
  const tempo = voiceOf(line).tempo || 1;
  let audio = decode(P("assets/vo", `${line.id}.mp3`), [tempo !== 1 ? `atempo=${tempo}` : "", line.af || ""].filter(Boolean).join(",") || null);   // frizer-me-ostavio: line.af (a voice message from the phone)
  let st = al.character_start_times_seconds.map((x) => x / tempo), en = al.character_end_times_seconds.map((x) => x / tempo);
  const first = chars.findIndex((c) => c.trim() !== "");
  let last = chars.length - 1; while (last > 0 && chars[last].trim() === "") last--;
  let trim0 = Math.max(0, st[first] - 0.06), trim1 = Math.min(audio.dur, en[last] + 0.22);
  /* ja-sam-prvi: config.squeeze (ported from zaradi-vise): trim to the real signal + cut pauses inside the line (no dead air) */
  if (Z.squeeze) ({ audio, st, trim0, trim1 } = squeeze(line, audio, st, Z.squeeze));
  t += line.gap ?? 0.3;
  const start = t;
  t = start + (trim1 - trim0);
  // the cache is keyed on the clean text, the times index into the same string
  lines[line.id] = { id: line.id, start: r3(start), end: r3(t), text: meta.text, times: st.map((x) => r3(start + x - trim0)), trim0, trim1, audio };
}
function wordAt(id, word) {
  const ln = lines[id]; if (!ln) throw new Error(`no vo line "${id}"`);
  if (typeof word === "number") {
    const ws = [...ln.text.matchAll(/[\p{L}\p{N}]+/gu)], m = ws[word < 0 ? ws.length + word : word];
    if (!m) throw new Error(`${id} has no word #${word}: ${ln.text}`);
    return [ln, m.index, m[0].length];
  }
  const i = ln.text.indexOf(word);
  if (i < 0) throw new Error(`cue word "${word}" is not in ${id}: ${ln.text}`);
  return [ln, i, word.length];
}
const L = {
  endHold: Z.endHold,
  s: (id) => { if (!lines[id]) throw new Error(`no vo line "${id}"`); return lines[id].start; },
  e: (id) => { if (!lines[id]) throw new Error(`no vo line "${id}"`); return lines[id].end; },
  // word: a string (its first occurrence) or a number (the n-th word, 0-based; negative counts from the end: −1 = the last word)
  w: (id, word) => { const [ln, i] = wordAt(id, word); return ln.times[i]; },
  // round 9: the moment that word ENDS (≈ its last letter + one letter's length), e.g. the code is typed as he finishes saying it
  we: (id, word) => {
    const [ln, i, len] = wordAt(id, word), a = ln.times[i], z = ln.times[i + len - 1];
    return len > 1 ? z + (z - a) / (len - 1) : (ln.times[i + 1] ?? ln.end);
  },
};
const cues = Z.cues(L);
for (const [k, v] of Object.entries(cues)) cues[k] = Array.isArray(v) ? v.map(r3) : r3(v);
// v3: the brand close starts at cues.brand when the cues set it (beat-snapped, CTA readable ≥ 2.8 s); else last word + endHold
const TOTAL = r3((Number.isFinite(cues.brand) ? cues.brand : t + Z.endHold) + Z.endSeconds);
if (Z.maxLength && TOTAL > Z.maxLength) throw new Error(`film is ${TOTAL} s, over the ${Z.maxLength} s limit: cut a line, shorten gaps, or raise voice.tempo`);

// subtitles: one chunk per "|" part, from its first spoken letter to the next chunk
const caps = [];
Z.vo.forEach((line, li) => {
  if (line.noCap || Z.captions === false) return; // round 9: config captions: false = no subtitles at all
  const ln = lines[line.id], parts = line.say.split("|").map((s) => s.trim());
  const shown = (line.cap || line.say).split("|").map((s) => s.trim());
  const next = Z.vo[li + 1] ? lines[Z.vo[li + 1].id].start : TOTAL;
  let off = 0;
  const starts = parts.map((p) => { const i = off; off += p.length + 1; let k = i; while (k < ln.text.length && /[\s…„“"—]/.test(ln.text[k])) k++; return ln.times[Math.min(k, ln.times.length - 1)]; });
  parts.forEach((_, k) => {
    // line.capStart (a cue): the first chunk waits for it (e.g. until the phone has settled, so the box never sits on a moving phone)
    const a = k ? starts[k] - 0.06 : Math.max(ln.start - 0.12, 0, line.capStart ? cues[line.capStart] : 0);
    // the last chunk stays until the line has been heard (+0.45 s), or until line.capEnd (a cue: e.g. the big word has landed)
    const b = k + 1 < parts.length ? starts[k + 1] - 0.08 : line.capEnd ? cues[line.capEnd] : Math.min(ln.end + 0.45, next - 0.1);
    caps.push([r3(a), r3(b), shown[k] ?? parts[k], line.id]);
  });
});
const timing = {
  total: TOTAL,
  lines: Object.fromEntries(Object.values(lines).map((l) => [l.id, { start: l.start, end: l.end, text: l.text, times: l.times }])),
  cues, caps,
};
writeFileSync(P("timing.js"), `/* GENERATED by tools/build.mjs from config.js + the voice timing. Do not edit. */\nwindow.Z.shop = ${JSON.stringify(Z.shop)};\nwindow.Z.T = ${JSON.stringify(timing)};\n`);

/* ======================= 3. audio ======================= */
const N = Math.ceil((TOTAL + 0.05) * SR);
const idx = (s) => Math.round(s * SR);
const buf = () => [new Float32Array(N), new Float32Array(N)];
const [voL, voR] = buf(), [fxL, fxR] = buf(), [muL, muR] = buf(), [rvL, rvR] = buf();
const F1 = 1 / 30; // a sound lands one frame after its picture
const TAU0 = Math.PI * 2;

// ---- voice: each line trimmed, levelled, short fades ----
/* v4 (kako-radi): lines are matched by LOUDNESS (EBU R128 integrated LUFS, ffmpeg ebur128), not by raw RMS. A level group is
   one source take (lines cut from the same file share ONE gain, so a take split into v05a/b/c keeps its own dynamics) or a
   join group; its loudness is measured over exactly the stretches the film uses, then it is gained to voice.lufs (default −19). */
const TARGET_RMS = 10 ** (-19 / 20);
const VO_LUFS = Z.voice.lufs ?? null, lineGain = {};
const voActive = new Uint8Array(Math.ceil(N / 480) + 1); // 10 ms blocks with speech (for ducking)
const voDuck = new Float32Array(Math.ceil(N / 480) + 1).fill(1); // round 9: line.duck (dB, negative) pulls the music further down under that line
// joined lines (line.join) share one level (measured over the whole group) and sit sample-exact after each other
const grp = (ln) => (ln.joinOf ? grp(lines[ln.joinOf]) : ln.src ?? ln.id), gss = {}, gcnt = {}, endAt = {}, gainOf = {};
function wavOf(file, Lc, Rc, n) {
  const pcm = Buffer.alloc(44 + n * 4);
  for (let i = 0; i < n; i++) { pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, Lc[i])) * 32767), 44 + i * 4); pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, Rc[i])) * 32767), 46 + i * 4); }
  pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + n * 4, 4); pcm.write("WAVE", 8); pcm.write("fmt ", 12); pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(2, 22);
  pcm.writeUInt32LE(SR, 24); pcm.writeUInt32LE(SR * 4, 28); pcm.writeUInt16LE(4, 32); pcm.writeUInt16LE(16, 34); pcm.write("data", 36); pcm.writeUInt32LE(n * 4, 40);
  writeFileSync(file, pcm);
}
const ebur = (file, af) => { const txt = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-af", `${af ? af + "," : ""}ebur128=peak=true`, "-f", "null", "-"]).stderr.toString().split("Summary:").pop(); return Number(/I:\s+(-?[\d.]+) LUFS/.exec(txt)?.[1]); };
if (VO_LUFS != null) {
  const groups = {};
  for (const ln of Object.values(lines)) (groups[grp(ln)] ??= []).push(ln);
  for (const [G, lns] of Object.entries(groups)) {
    const n = lns.reduce((s, ln) => s + idx(ln.trim1) - idx(ln.trim0), 0), Lc = new Float32Array(n), Rc = new Float32Array(n);
    let o = 0;
    for (const ln of lns) { const a = ln.audio; for (let i = idx(ln.trim0); i < idx(ln.trim1); i++, o++) { Lc[o] = a.L[i]; Rc[o] = a.R[i]; } }
    const tmp = path.join(tmpdir(), `odmor-level-${process.pid}.wav`);
    /* vrati-reket ep3 r5: R128 needs 0.4 s of signal; a shorter line (a cut-off word) is measured as the same clip repeated */
    if (n < 0.45 * SR) { const k = Math.ceil(1.2 * SR / n), Lr = new Float32Array(n * k), Rr = new Float32Array(n * k); for (let q = 0; q < k; q++) { Lr.set(Lc, q * n); Rr.set(Rc, q * n); } wavOf(tmp, Lr, Rr, n * k); }
    else wavOf(tmp, Lc, Rc, n);
    const I = ebur(tmp);
    rmSync(tmp, { force: true });
    gainOf[G] = Number.isFinite(I) ? 10 ** ((VO_LUFS - I) / 20) : 1;
    process.stdout.write(`level ${lns.map((l) => l.id).join("+").padEnd(16)} ${I.toFixed(1)} LUFS → ${(20 * Math.log10(gainOf[G])).toFixed(1)} dB\n`);
    /* round 9: voice.match = "line": on top of the file's gain, every line ≥ 0.45 s is matched to voice.lufs on its own (a phone take
       drifts a little from line to line); the correction is capped at ±voice.matchMax dB (default 3) so his intonation survives.
       Lines shorter than 0.45 s (too short for an R128 reading) keep the file's gain. */
    if (Z.voice.match === "line") for (const ln of lns) {
      if (ln.trim1 - ln.trim0 < 0.45) continue;
      const j0 = idx(ln.trim0), n1 = idx(ln.trim1) - j0, L1 = new Float32Array(n1), R1 = new Float32Array(n1);
      for (let k = 0; k < n1; k++) { L1[k] = ln.audio.L[j0 + k] * gainOf[G]; R1[k] = ln.audio.R[j0 + k] * gainOf[G]; }
      const tmp1 = path.join(tmpdir(), `odmor-line-${process.pid}.wav`);
      wavOf(tmp1, L1, R1, n1);
      const I1 = ebur(tmp1);
      rmSync(tmp1, { force: true });
      if (!Number.isFinite(I1)) continue;
      const mx = Z.voice.matchMax ?? 3, dB = Math.max(-mx, Math.min(mx, VO_LUFS - I1));
      lineGain[ln.id] = gainOf[G] * 10 ** (dB / 20);
      process.stdout.write(`      ${ln.id.padEnd(5)} ${I1.toFixed(1)} LUFS → ${dB >= 0 ? "+" : ""}${dB.toFixed(1)} dB\n`);
    }
  }
}
for (const ln of Object.values(lines)) {
  const a = ln.audio, i0 = idx(ln.trim0), i1 = idx(ln.trim1), G = grp(ln);
  for (let i = i0; i < i1; i++) { const v = (a.L[i] + a.R[i]) / 2; if (Math.abs(v) > 0.02) { gss[G] = (gss[G] || 0) + v * v; gcnt[G] = (gcnt[G] || 0) + 1; } }
}
for (const ln of Object.values(lines)) {
  const a = ln.audio, i0 = idx(ln.trim0), i1 = idx(ln.trim1), n = i1 - i0, G = grp(ln);
  const g = (lineGain[ln.id] ?? gainOf[G] ?? (gcnt[G] ? TARGET_RMS / Math.sqrt(gss[G] / gcnt[G]) : 1)) * 10 ** ((Z.vo.find((v) => v.id === ln.id)?.db ?? 0) / 20);   // ep3 r5: line.db = a muttered line sits lower
  const o = ln.joinOf ? endAt[ln.joinOf] : idx(ln.start), fi = idx(ln.fadeIn ?? 0.01), fo = idx(ln.fadeOut ?? 0.01);
  endAt[ln.id] = o + n;
  /* vrati-reket r9: line.fadeUnder = { word, off, len, db }: from that word (+ off) the line glides down by db over len s (an S-curve)
     and keeps going underneath (it is talked over, never cut) */
  const fu = Z.vo.find((v) => v.id === ln.id)?.fadeUnder;
  const fu0 = fu ? idx(L.w(ln.id, fu.word) + (fu.off || 0)) - o : Infinity, fuN = fu ? idx(fu.len ?? 0.4) : 1, fuG = fu ? 10 ** (fu.db / 20) : 1;
  if (fu) process.stdout.write(`${ln.id}: fadeUnder ${fu.db} dB over ${fu.len ?? 0.4} s from ${((o + fu0) / SR).toFixed(2)} s\n`);
  for (let k = 0; k < n && o + k < N; k++) {
    let env = Math.min(1, fi ? k / fi : 1, fo ? (n - k) / fo : 1);
    if (k > fu0) { const u = Math.min(1, (k - fu0) / fuN), s = u * u * (3 - 2 * u); env *= 1 + (fuG - 1) * s; }
    voL[o + k] += a.L[i0 + k] * g * env; voR[o + k] += a.R[i0 + k] * g * env;
  }
  const dk = Z.vo.find((v) => v.id === ln.id)?.duck ?? 0;
  for (let b = Math.floor(o / 480); b <= Math.floor((o + n) / 480); b++) { voActive[b] = 1; voDuck[b] = dk > 0 ? Math.max(voDuck[b], 10 ** (dk / 20)) : Math.min(voDuck[b], 10 ** (dk / 20)); }   // ep4 v6: duck > 0 LIFTS the floor under that line
}

/* ---- 3D v1: the MEME echo (config.meme): the user's clip played N times, overlapping (cues.memes), each through its own ffmpeg
   chain (far + reverberant → dry + loud). It goes into the VOICE stem: it leads like the voice, ducks the music + the wind. ---- */
if (Z.meme && Array.isArray(cues.memes)) {
  Z.meme.plays.forEach(([, g, af], k) => {
    const a = decode(P(`assets/sfx/${Z.meme.file}`), `apad=pad_dur=${af ? 1.4 : 0.05}${af ? "," + af : ""}`);
    const o = idx(cues.memes[k]);
    // glasovna v4b (user): the voice message STOPS when the grey freeze appears (config.meme.stopAt = a cue), a 60 ms fade, no tail
    const stop = Z.meme.stopAt && Number.isFinite(cues[Z.meme.stopAt]) ? idx(cues[Z.meme.stopAt]) - o : Infinity;
    const n = Math.max(0, Math.min(a.n, stop)), fo = idx(Number.isFinite(stop) && stop < a.n ? 0.06 : 0.25);
    for (let i = 0; i < n && o + i < N; i++) { const env = Math.min(1, i / 96, (n - i) / fo); voL[o + i] += a.L[i] * g * env; voR[o + i] += a.R[i] * g * env; }
    for (let b = Math.floor(o / 480); b <= Math.floor((o + n) / 480) && b < voActive.length; b++) voActive[b] = 1;
  });
}

/* glasovna v6: extra voice clips (config.clips = [[cue, file, gain, from, to]]): e.g. Kenan's 2-second reply. Into the VOICE stem
   (they lead like the voice and duck the music), phone-speaker EQ, a short fade in/out. */
for (const [cue, file, g, from, to, af] of Z.clips || []) {
  const at = cues[cue]; if (!Number.isFinite(at)) throw new Error(`clips: unknown cue "${cue}"`);
  const a = decode(P(file), `atrim=start=${from}:end=${to},asetpts=PTS-STARTPTS,highpass=f=250,lowpass=f=6000,loudnorm=I=-19:TP=-2${af ? "," + af : ""}`);
  const o = idx(at), fo = idx(0.04);
  for (let i = 0; i < a.n && o + i < N; i++) { const env = Math.min(1, i / 96, (a.n - i) / fo); voL[o + i] += a.L[i] * g * env; voR[o + i] += a.R[i] * g * env; }
  for (let b = Math.floor(o / 480); b <= Math.floor((o + a.n) / 480) && b < voActive.length; b++) voActive[b] = 1;
}

// (kako-radi: no synthesized sfx; every effect is a real file from assets/sfx)

// ---- effects ----
const sfxCache = {};
const EVENTS = [];   // v6: every sound effect placed (t, what, level) → printed around the crash (one impact only)
function place(file, at, vol, maxDur = Infinity, fadeOut = 0.05, bufL = fxL, bufR = fxR, loop = false) {
  const a = (sfxCache[file] ??= decode(P(file.includes("/") ? file : `assets/sfx/${file}`)));
  EVENTS.push([at, file, vol, Math.min(a.n / SR, maxDur)]);
  const o = idx(at), n = loop ? idx(maxDur) : Math.min(a.n, idx(maxDur)), fo = idx(fadeOut), fi = idx(loop ? 0.3 : 0.004);
  for (let k = 0; k < n; k++) {
    const i = o + k; if (i < 0) continue; if (i >= N) break;
    const env = Math.min(1, k / fi, (n - k) / Math.max(1, fo)), s = k % a.n;
    bufL[i] += a.L[s] * vol * env; bufR[i] += a.R[s] * vol * env;
  }
}
const cueT = (c) => { const v = typeof c === "number" ? c : cues[c]; if (!Number.isFinite(v)) throw new Error(`unknown cue "${c}"`); return v; };
// v4 (skijanje): an optional 6th item = max duration (s), cut with a 0.12 s fade
// v7: maxDur may also be a cue name (play until that cue)
for (const [cue, file, off, vol, peak, md] of Z.sfx || []) { const maxDur = typeof md === "string" ? cueT(md) - (cueT(cue) + off - peak) : md; place(file, cueT(cue) + off - peak + F1, vol, maxDur ?? Infinity, maxDur ? 0.12 : 0.05); }
for (const [list, file, vol, peak] of Z.sfxLists || []) {
  if (!Array.isArray(cues[list])) throw new Error(`sfxLists: cue "${list}" is not a list`);
  cues[list].forEach((tt) => place(file, tt - peak + F1, vol));
}
for (const [file, a, b, vol] of Z.ambience || []) place(file, cueT(a), vol, cueT(b) - cueT(a), 0.4, fxL, fxR, true);

// ---- part 1: one sound per buzz (odmor) ----
/* config.buzzSfx: a message = the short buzz on wood + a soft ping on the same beat; a missed call = the long double buzz.
   cues.buzzes[i] goes with config.cards[i] (the card that floats up on that buzz). */
{
  const BS = Z.buzzSfx || {};
  (cues.buzzes || []).forEach((tt, i) => {
    const k = (Z.cards[i] || {}).kind === "call" ? "call" : "msg";
    const [f, v] = BS[k]; place(f, tt + F1, v * ((Z.buzzGain || [])[i] ?? 1));   // skijanje: config.buzzGain = a level per ting
    if (k === "msg" && BS.ping) place(BS.ping[0], tt + 0.04 + F1, BS.ping[1]);
  });
}


/* v4 (odmor): cues.hush = [a, b] — the freeze. Music and sea drop out at a (60 ms) and come back at b (120 ms). */
// v4 (skijanje): a second window cues.hush0 (the cold open before the run)
const hushGain = (t, floor = 0) => {
  let x = 0;
  for (const h of [cues.hush, cues.hush0]) { if (!Array.isArray(h)) continue;
    const [a, b] = h; x = Math.max(x, t < a ? 0 : t < a + 0.06 ? (t - a) / 0.06 : t < b ? 1 : t < b + 0.12 ? 1 - (t - b) / 0.12 : 0); }
  return 1 - (1 - floor) * x;
};
// ---- the sea (odmor): synthesized gently, seeded — slow swells, a soft wash on each crest, a little wind ----
/* Brown-ish noise through a low-pass = the rumble of the swell; band-passed noise (1.2–5 kHz) = the foam washing in on each
   crest; a quiet 300–800 Hz breeze under it. Waves every ~5–7 s (seeded jitter). Ducked by config.sea.buzzDuckDb under every buzz
   in part 1 (the phone takes over the room), back to full in part 2; quieter under the end card. Goes into the fx stem. */
{
  const SEA = Z.sea || { volume: 0.5, buzzDuckDb: -9 };
  let sd = 9127;
  const r2 = () => { sd = (sd + 0x6d2b79f5) | 0; let q = Math.imul(sd ^ (sd >>> 15), 1 | sd); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
  const waves = []; for (let w = -4; w < TOTAL + 8;) { waves.push(w); w += 5.2 + 1.8 * (r2() * 0.5 + 0.5); }
  const env = (t) => { let e = 0, f = 0; for (const w0 of waves) { const u = t - w0; if (u < 0 || u > 7) continue;
      const rise = u < 2.2 ? Math.pow(u / 2.2, 2) : Math.exp(-(u - 2.2) * 0.9); e += rise; if (u > 1.9) f += Math.exp(-(u - 1.9) * 1.6) * Math.min(1, (u - 1.9) / 0.25); }
    return [0.35 + 0.65 * Math.min(1.3, e), Math.min(1.2, f)]; };
  const dk = 10 ** ((SEA.buzzDuckDb ?? -9) / 20);
  const BZ = (cues.buzzes || []).map((b, i) => [b, b + cues.buzzLen[i]]);
  if (Array.isArray(cues.ring)) BZ.push([cues.ring[0], cues.ring[1]]);   // v6: the wind ducks under the ringtone too
  const duck = (t) => { let d = 1; for (const [a, b] of BZ) { const x = t < a - 0.08 ? 0 : t < a ? (t - a + 0.08) / 0.08 : t <= b ? 1 : t < b + 0.45 ? 1 - (t - b) / 0.45 : 0; d = Math.min(d, 1 - (1 - dk) * x); } return d; };
  const endT = cues.endIn ?? TOTAL;
  for (const ch of [0, 1]) {
    const out = ch ? fxR : fxL;
    let br = 0, l1 = 0, l2 = 0; const fA = bp(2600, 0.6), fB = bp(520, 0.9);
    const aL = 1 - Math.exp(-TAU0 * 420 / SR), aL2 = 1 - Math.exp(-TAU0 * 140 / SR);
    let e = [0, 0], dd = 1, wl = 1, wv = 0, vd = 1; const VD = 10 ** ((SEA.voDuckDb ?? -7) / 20); const fR = bp(1500, 0.7);
    const WV = cues.windV || []; const windAt = (t) => { const x = t * 10, k = Math.floor(x), u = x - k; return WV.length ? (WV[Math.min(WV.length - 1, k)] ?? 0) * (1 - u) + (WV[Math.min(WV.length - 1, k + 1)] ?? 0) * u : 1; };
    for (let i = 0; i < N; i++) {
      const t = i / SR;
      if (i % 240 === 0) { e = env(t + ch * 0.07); dd = duck(t); wl = t < endT ? 1 : Math.max(0, 1 - (t - endT) / 0.4); wv = windAt(t); { const k = Math.floor((i + 7680) / 480); const tg = voActive[Math.min(voActive.length - 1, k)] ? VD : 1; vd += (tg - vd) * (tg < vd ? 0.35 : 0.08); } }
      const n = r2();
      br = br * 0.985 + n * 0.12; l1 += aL * (br - l1); l2 += aL2 * (l1 - l2);
      const rumble = (l1 * 0.8 + l2 * 0.6) * (0.2 + 1.1 * wv);
      const foam = fA(n) * (SEA.foam ?? 0.55) * e[1];
      const breeze = fB(r2()) * (SEA.breeze ?? 0.05) * wv * (0.75 + 0.25 * Math.sin(TAU0 * t / 2.1 + ch)) + fR(r2()) * 0.28 * wv * wv * wv;
      out[i] += (rumble * (SEA.rumble ?? 0.55) + foam + breeze) * SEA.volume * dd * wl * vd * (i % 1 === 0 ? hushGain(t, SEA.hushFloor ?? 0.1) : 1);
    }
  }
}

// ---- music (skijanje): an UPBEAT SYNTH score on one grid from frame 0, cut hard at the crash (cues.hush) ----
/* config.music.bpm (122). Am – F – C – G, one chord per bar.
     0 → push           a filtered pad + light hats (the top of the slope)
     push → crash       the groove: four-on-the-floor kick, claps on 2 + 4, 16th hats, an offbeat synth bass, chord stabs,
                        a 16th arp; it heats up with the storm (more hats, the filter opens); cut hard at cues.crash
     color → replay     a light bed under the two app scenes (soft kick, shaker, pad)
     replay → end       the full groove again (accent on cues.replay)
   Ducked under the voice to music.floorDb below. Also here: the synthesized snow sounds (config.snowSfx) → the fx stem. */
const TAU = Math.PI * 2;
let seed = 7310;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let q = Math.imul(seed ^ (seed >>> 15), 1 | seed); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
let SG = 1;
function addTo(LB, RB, t0, dur, fn, gain = 1, pan = 0, send = 0) {
  const i0 = Math.max(0, idx(t0)), i1 = Math.min(N, idx(t0 + dur));
  const gl = gain * Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr = gain * Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2;
  for (let i = i0; i < i1; i++) {
    const v = fn((i - idx(t0)) / SR, i / SR);
    LB[i] += v * gl; RB[i] += v * gr;
    if (send) { rvL[i] += v * gl * send; rvR[i] += v * gr * send; }
  }
}
function add(t0, dur, fn, gain = 1, pan = 0, send = 0) { addTo(muL, muR, t0, dur, fn, gain * SG, pan, send); }
const lp = () => { let y = 0; return (x, fc) => { const a = 1 - Math.exp(-TAU * fc / SR); y += a * (x - y); return y; }; };
function bp(fc, Q) { const w = TAU0 * fc / SR, al = Math.sin(w) / (2 * Q), a0 = 1 + al, b0 = al / a0, b2 = -al / a0, a1 = -2 * Math.cos(w) / a0, a2 = (1 - al) / a0; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x) => { const y = b0 * x + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; }
function kick(t0, g = 1, len = 0.36) { const f = lp(); add(t0, len, (q) => f(Math.sin(TAU * (50 * q + 110 * (1 - Math.exp(-q * 28)) / 28)) * Math.exp(-q * 8) + 0.2 * rnd() * Math.exp(-q * 240), 2600), 0.85 * g); }
function clap(t0, g = 1, pan = -0.12) { const f = lp(), h = lp(); add(t0, 0.25, (q) => { const n = rnd(), b = f(n, 2600) - h(f(n, 2600), 800); const e = (q < 0.011 ? 1 : q < 0.02 ? 0.25 : 1) * (q < 0.022 ? 1 : 0.9); return b * e * Math.exp(-q * 21) * 2.2; }, 0.5 * g, pan, 0.25); }
function shaker(t0, g = 1, len = 0.085) { const f = lp(), h = lp(); add(t0, len, (q) => { const n = rnd(); const v = n - h(n, 3800); return f(v, 9500) * Math.min(1, q / 0.008) * Math.exp(-q * (1 / len) * 4); }, 0.19 * g, 0.32, 0.05); }
function hat(t0, g = 1, pan = 0.25, open = false) { const f = bp(8200, 1.1); const d = open ? 0.18 : 0.035; add(t0, d, (q) => f(rnd()) * 3.0 * Math.exp(-q * (open ? 22 : 150)) * Math.min(1, q / 0.0005), 0.15 * g, pan, 0.03); }
const saw = (ph) => 2 * (ph - Math.floor(ph + 0.5));
// the offbeat synth bass: two detuned saws + a sine sub through a plucky low-pass
function bass(t0, f0, len, g = 1) { const f = lp(), f2 = lp(); add(t0, len, (q) => { const env = Math.min(1, q / 0.004) * Math.exp(-q * 5) * Math.min(1, (len - q) / 0.02); const s = saw(f0 * q) * 0.5 + saw(f0 * 1.007 * q) * 0.5; const fc = 220 + 1400 * Math.exp(-q * 16); return (f2(f(s, fc), fc) * 1.3 + Math.sin(TAU * f0 * q) * 0.6) * env; }, 0.34 * g); }
// a chord stab: detuned saws, a bright short envelope, a reverb send
function stab(t0, fs, len, g = 1, bright = 1) { const f = lp(), f2 = lp(); add(t0, len, (q) => { let s = 0; for (const fr of fs) s += saw(fr * q) + saw(fr * 1.006 * q + 0.3); const env = Math.min(1, q / 0.003) * Math.exp(-q * 9) * Math.min(1, (len - q) / 0.02); const fc = 700 + 3200 * bright * Math.exp(-q * 14); return f2(f(s, fc), fc) * env * 0.22; }, 0.5 * g, 0.1, 0.35); }
function pad(t0, fs, len, g = 1, fc0 = 900) { const f = lp(), f2 = lp(); add(t0, len, (q) => { let s = 0; for (const fr of fs) s += saw(fr * q) + saw(fr * 1.004 * q + 0.5) + saw(fr * 0.996 * q + 0.2); const env = Math.min(1, q / 0.35) * Math.min(1, (len - q) / 0.3); return f2(f(s, fc0), fc0) * env * 0.08; }, 0.5 * g, 0, 0.4); }
function pluck(t0, fr, g = 1, pan = 0) { const f = lp(); add(t0, 0.22, (q) => { const env = Math.min(1, q / 0.002) * Math.exp(-q * 16); return f(saw(fr * q) + 0.5 * Math.sin(TAU * fr * 2 * q), 1800 + 2500 * Math.exp(-q * 20)) * env * 0.35; }, 0.42 * g, pan, 0.3); }
/* v2 Christmas: sleigh bells (a cluster of tiny metallic jingles: band-passed noise 6–9.5 kHz + a few inharmonic partials, fast
   decay; a longer "shake" on the accents) and a bell (sine + 2.76 / 5.4 partials, quick decay) melody over the chords */
const XM = Z.xmas || { jingle: 0, bells: 0 };
function jingle(t0, g = 1, shake = false, pan = 0.2) {
  const f1 = bp(6800, 2.2), f2 = bp(9200, 2.6), ps = [5230, 6710, 8150, 7420].map((p) => p * (1 + 0.03 * rnd()));
  const len = shake ? 0.22 : 0.09;
  add(t0, len, (q) => { const n = rnd(); const env = Math.min(1, q / 0.002) * (shake ? (Math.exp(-q * 14) * (0.6 + 0.4 * Math.abs(Math.sin(TAU * 26 * q)))) : Math.exp(-q * 42));
    let m = 0; for (const p of ps) m += Math.sin(TAU * p * q) * 0.18; return (f1(n) * 2.2 + f2(n) * 1.8 + m * Math.exp(-q * 30)) * env; }, 0.16 * g * XM.jingle, pan, 0.08);
}
function bell(t0, fr, g = 1, pan = 0) {
  add(t0, 1.3, (q) => { const a = Math.min(1, q / 0.002); return a * (Math.sin(TAU * fr * q) * Math.exp(-q * 3.2) + 0.45 * Math.sin(TAU * fr * 2.76 * q) * Math.exp(-q * 7) + 0.22 * Math.sin(TAU * fr * 5.4 * q) * Math.exp(-q * 13)); }, 0.11 * g * XM.bells, pan, 0.45);
}
// the bell motif, one bar: [beat offset, chord tone index, octave ×]
const BELLS = [[0, 2, 4], [1, 1, 4], [1.5, 2, 4], [2, 0, 8], [3, 1, 4]];
const M = Z.music || {};
if (M.synth && M.style === "xmas") {
  const B = 60 / (M.bpm || 122);
  const crash = cues.crash ?? Infinity, color = cues.color ?? Infinity, replay = cues.replay ?? Infinity, push = cues.push ?? 0;
  const SGS = M.sections || [1, 0.75, 1.25];
  const PROG = [[110, [220, 261.63, 329.63]], [87.31, [174.61, 220, 261.63]], [130.81, [261.63, 329.63, 392]], [98, [196, 246.94, 293.66]]];
  const ARP = [0, 1, 2, 1, 2, 0, 1, 2];
  const st0 = cues.storm0 ?? Infinity;
  const heat = (t) => Math.max(0, Math.min(1, (t - st0) / Math.max(0.1, crash - st0)));
  const G0 = cues.musicIn ?? 0;   // v4 (skijanje): the grid's first downbeat (the run after the cold open)
  for (let b = 0; G0 + b * B < TOTAL; b++) {
    const tt = G0 + b * B, pos = b % 4, bar = Math.floor(b / 4), [root, ch] = PROG[bar % 4];
    if (M.bore ? tt < color - 0.05 : tt >= crash - 0.01 && tt < color - 0.05) continue;   // glasovna v3: no groove before Chairo (the "bore" theme plays there)
    const S = tt < crash ? 0 : tt < replay - 0.05 ? 1 : 2;
    SG = SGS[S];
    // the bell melody (every section): the motif's notes that fall in this beat
    for (const [o, k, oc] of BELLS) if (Math.floor(o) === pos) { const at = tt + (o - pos) * B; if (at < push - 0.05 || S > 0 || at < crash - 0.05) bell(at, ch[k] * oc, S === 1 ? 0.75 : 1, ((k - 1) * 0.3)); }
    if (S === 0 && tt < push - 0.05) {
      if (pos === 0) pad(tt, ch, Math.min(4 * B, push - tt + 0.3), 1.0, 700);
      for (let k = 0; k < 2; k++) hat(tt + k * B / 2 + B / 4, 0.45);
      jingle(tt + B / 2, 0.6, pos === 3);
      continue;
    }
    if (S === 1) {
      if (pos === 0) pad(tt, ch, 4 * B, 0.9, 1100);
      if (pos === 0 || pos === 2) kick(tt, 0.55, 0.25);
      for (let k = 0; k < 2; k++) shaker(tt + k * B / 2, k ? 0.5 : 0.75);
      if (pos === 1 || pos === 3) clap(tt, 0.35);
      for (let k = 0; k < 2; k++) jingle(tt + k * B / 2 + B / 4, 0.55, k === 1 && pos === 3);
      continue;
    }
    // S0 (after the push) and S2: the full groove
    const h = S === 0 ? heat(tt) : 0;
    kick(tt, 0.95);
    if (pos === 1 || pos === 3) clap(tt, 0.85);
    for (let k = 0; k < 4; k++) if (k !== 0 || h > 0.4) hat(tt + k * B / 4, (k === 2 ? 1 : 0.6) * (0.8 + 0.5 * h), k % 2 ? 0.3 : 0.15, k === 2 && pos === 3);
    bass(tt + B / 2, root, B * 0.45, 1);
    if (pos % 2 === 0) bass(tt + B * 0.75, root * 2, B * 0.2, 0.55);
    stab(tt + B / 2, ch, B * 0.42, 0.9 + 0.4 * h, 0.8 + 0.6 * h);
    for (let k = 0; k < 2; k++) pluck(tt + k * B / 2 + B / 4, ch[ARP[(pos * 2 + k) % 8]] * 2, 0.5 + 0.3 * h, k ? 0.35 : -0.35);
    // sleigh bells: 16ths, the 8ths stronger, a shake on 2 and 4
    for (let k = 0; k < 4; k++) jingle(tt + k * B / 4, k % 2 ? 0.45 : 0.8, k === 0 && (pos === 1 || pos === 3), k % 2 ? -0.25 : 0.25);
  }
  // the accent when the groove comes back for the replay: a riser into a kick + clap + open hat
  if (Number.isFinite(replay)) { SG = SGS[2]; const f = bp(3000, 0.7); add(replay - 0.9, 0.9, (q) => f(rnd()) * Math.pow(q / 0.9, 2.2) * 1.6, 0.4, 0, 0.3); kick(replay, 1); clap(replay, 0.9); hat(replay, 1, 0, true); }
  // every ting muffles the music a little for its length (the phone takes over), released over 0.3 s
  {
    const bz = cues.buzzes || [];
    const BZ = bz.map((b0, i) => [b0, b0 + (cues.buzzLen[i] || 0.42)]);
    const w = (t) => { let x = 0; for (const [a0, b0] of BZ) x = Math.max(x, t < a0 - 0.03 ? 0 : t < a0 ? (t - a0 + 0.03) / 0.03 : t <= b0 ? 1 : t < b0 + 0.3 ? 1 - (t - b0) / 0.3 : 0); return x * 0.5; };
    for (const m of [muL, muR]) {
      const aa = 1 - Math.exp(-TAU * 900 / SR); let y = 0, wv = 0;
      for (let i = 0; i < N; i++) { if (i % 96 === 0) wv = w(i / SR); y += aa * (m[i] - y); if (wv > 0) m[i] = m[i] * (1 - wv) + y * wv * 0.7; }
    }
  }
  // the crash (cues.hush) silences the music until the colour comes back
  if (Array.isArray(cues.hush) || Array.isArray(cues.hush0)) for (const m of [muL, muR]) for (let i = 0; i < N; i++) { const g = i % 96 === 0 ? hushGain(i / SR) : null; if (g !== null) m._g = g; m[i] *= m._g; }
  // v6: the music ducks under the incoming call's ringtone (cues.ring = [call, cross]): 50 ms in, 250 ms out, by Z.ringDuckDb
  if (Array.isArray(cues.ring)) {
    const [a, b] = cues.ring, dg = 10 ** ((Z.ringDuckDb ?? -12) / 20);
    const rg = (t) => { const x = t < a - 0.05 ? 0 : t < a ? (t - a + 0.05) / 0.05 : t <= b ? 1 : t < b + 0.25 ? 1 - (t - b) / 0.25 : 0; return 1 - (1 - dg) * x; };
    for (const m of [muL, muR]) for (let i = idx(a - 0.06); i < Math.min(N, idx(b + 0.26)); i++) m[i] *= rg(i / SR);
  }
}
/* ---- sest-klijenata: the BOUNCY score (config.music.style "bouncy", ~118 BPM): C – Am – F – G, a plucky pizzicato bass that
   bounces root → fifth → octave, a marimba arpeggio, a soft kick on 1 + 3, finger snaps on 2 + 4, a shaker. Three sections:
   day (full), night (cues.bed → cues.turn: marimba + pad only, no drums), after the turn a light groove, full again from the
   morning (cues.whip8). An accent on the turn; a tiny sad "trombone" (wah-wah, descending) on cues.cry into the fx stem. ---- */
if (M.synth && M.style === "bouncy") {
  const B = 60 / (M.bpm || 118);
  const PROG = [[130.81, [261.63, 329.63, 392]], [110, [220, 261.63, 329.63]], [87.31, [174.61, 220, 261.63]], [98, [196, 246.94, 293.66]]];
  const night0 = cues.bed ?? Infinity, night1 = cues.turn ?? Infinity, light1 = cues.whip8 ?? Infinity;
  const mar = (t0, fr, g = 1, pan = 0) => add(t0, 0.5, (q) => { const a = Math.min(1, q / 0.0015); return a * (Math.sin(TAU * fr * q) * Math.exp(-q * 9) + 0.3 * Math.sin(TAU * fr * 4 * q) * Math.exp(-q * 30) + 0.12 * Math.sin(TAU * fr * 9.8 * q) * Math.exp(-q * 60)); }, 0.2 * g, pan, 0.25);
  const pizz = (t0, fr, g = 1) => { const f = lp(); add(t0, 0.32, (q) => { const env = Math.min(1, q / 0.003) * Math.exp(-q * 9); const tri = 2 * Math.abs(2 * ((fr * q) % 1) - 1) - 1; return (Math.sin(TAU * fr * q) * 0.8 + f(tri, 900) * 0.6) * env; }, 0.5 * g); };
  const snap = (t0, g = 1) => { const f = bp(2400, 1.4); add(t0, 0.12, (q) => f(rnd()) * 3.2 * Math.exp(-q * 55) * Math.min(1, q / 0.0008), 0.32 * g, 0.18, 0.2); };
  for (let b = 0; b * B < TOTAL; b++) {
    const tt = b * B, pos = b % 4, bar = Math.floor(b / 4), [root, ch] = PROG[bar % 4];
    const night = tt >= night0 - 0.05 && tt < night1 - 0.05, light = tt >= night1 - 0.05 && tt < light1 - 0.05;
    SG = night ? 0.7 : 1;
    if (pos === 0) pad(tt, ch, 4 * B, night ? 0.8 : 0.45, night ? 650 : 900);
    const ARPS = [0, 1, 2, 1, 2, 1, 0, 2];
    for (let k = 0; k < 2; k++) { const n = ARPS[(pos * 2 + k) % 8], oc = (pos === 3 && k === 1) ? 4 : 2; mar(tt + k * B / 2, ch[n] * oc / (night ? 2 : 1) * (night ? 2 : 1), night ? 0.7 : (k ? 0.7 : 1), k ? 0.25 : -0.25); }
    if (night) continue;
    // the bouncing bass: root on 1, fifth on the "and" of 2, the octave on 3, a pickup on the "and" of 4
    if (pos === 0) pizz(tt, root, 1); if (pos === 1) pizz(tt + B / 2, root * 1.5, 0.8); if (pos === 2) pizz(tt, root * 2, 0.85); if (pos === 3) pizz(tt + B / 2, root * 1.5, 0.7);
    if (pos === 0 || pos === 2) kick(tt, light ? 0.5 : 0.7, 0.22);
    if (!light && (pos === 1 || pos === 3)) { snap(tt, 1); clap(tt, 0.35); }
    for (let k = 0; k < 2; k++) shaker(tt + k * B / 2, light ? 0.45 : (k ? 0.55 : 0.8));
  }
  // the turn: a soft riser into a kick + clap + an open hat
  if (Number.isFinite(cues.turn)) { SG = 1; const f = bp(3000, 0.7), at = cues.turn; add(at - 0.8, 0.8, (q) => f(rnd()) * Math.pow(q / 0.8, 2.2) * 1.4, 0.35, 0, 0.3); kick(at, 0.9); clap(at, 0.8); hat(at, 1, 0, true); }
  // the sad trombone on the crying client: G → F# → F → a long E with a wobble (a brassy, low-passed saw) — fx stem, quiet
  if (Number.isFinite(cues.cry)) {
    const notes = [[0, 196, 0.26], [0.28, 185, 0.26], [0.56, 174.61, 0.26], [0.84, 164.81, 0.85]];
    for (const [o, fr, len] of notes) { const f = lp(); addTo(fxL, fxR, cues.cry + 0.05 + o, len, (q) => { const vib = o > 0.8 ? 1 + 0.012 * Math.sin(TAU * 6 * q) : 1; const env = Math.min(1, q / 0.03) * Math.min(1, (len - q) / 0.06); return f(saw(fr * vib * q) + 0.5 * saw(fr * 2.002 * vib * q), 700 + 500 * Math.min(1, q / 0.1)) * env * 0.5; }, 0.09, 0, 0); }
  }
}
/* ---- glasovna v3: the BORE theme (config.music.bore), frame 0 → the freeze, into the fx stem (so Mirza's message, which ducks the music
   stem like the voice, does not push it away): the wall clock's tik-tak every second, a low dull drone that sags a little as he falls
   asleep, a lazy music-box tune whose notes stretch apart and droop flat (pitch + tempo) after the doze. Seeded, deterministic. ---- */
if (M.bore) {
  const BO = M.bore, T1 = cues.crash ?? TOTAL, dz = cues.doze ?? T1;
  const fx = (t0, dur, fn, g, pan = 0) => addTo(fxL, fxR, t0, dur, fn, g, pan);
  const droop = (t) => { const x = Math.max(0, Math.min(1, (t - dz) / Math.max(0.1, T1 - dz))); return x * x * (3 - 2 * x); };
  // the clock: tik (high) – tak (low), every second
  // glasovna v9: the ticks follow the message clock (cues.ticks: once a second, then faster and faster in the fast-forward)
  const TK = Array.isArray(cues.ticks) ? cues.ticks : Array.from({ length: Math.ceil(T1) }, (_, k) => k + 0.02);
  for (let k = 0; k < TK.length && TK[k] < T1; k++) {
    const f = bp(k % 2 ? 1500 : 2100, 5), fr = k % 2 ? 1200 : 1650;
    fx(TK[k], 0.06, (q) => (f(rnd()) * 2.5 + Math.sin(TAU * fr * q) * 0.6) * Math.exp(-q * 95) * Math.min(1, q / 0.001), BO.tick, k % 2 ? 0.25 : -0.25);
  }
  // the drone: a dull, dark D-minor-7, swelling in slowly, breathing; it sags in pitch as he falls asleep
  {
    const CH = [73.42, 110, 146.83, 174.61, 220], f1 = lp(), f2 = lp(), len = T1 + 0.25;
    let ph = CH.map(() => [0, 0]);
    fx(0, len, (q) => {
      const sag = Math.pow(2, -0.4 * droop(q) / 12); let s = 0;
      CH.forEach((fr, i) => { ph[i][0] += fr * sag / SR; ph[i][1] += fr * sag * 1.004 / SR; s += saw(ph[i][0]) + saw(ph[i][1] + 0.3); });
      const env = Math.min(1, q / 1.2) * Math.min(1, (len - q) / 0.15) * (0.85 + 0.15 * Math.sin(TAU * 0.25 * q));
      return f2(f1(s, 420), 420) * env * 0.05;
    }, BO.drone);
  }
  // the lazy tune: soft music-box notes, ~1 s apart, a sleepy descending line; after the doze they slow down and go flat
  {
    const NOTES = [587.33, 523.25, 440, 349.23, 392, 349.23, 293.66, 329.63, 293.66, 220];
    for (let at = 0.6, k = 0; at < T1 - 0.3; k++) {
      const d = droop(at), fr = NOTES[k % NOTES.length] * Math.pow(2, -BO.droop * d / 12);
      fx(at, 1.8, (q) => (Math.sin(TAU * fr * q) + 0.25 * Math.sin(TAU * fr * 2.01 * q) * Math.exp(-q * 6)) * Math.min(1, q / 0.012) * Math.exp(-q * 2.4), BO.tune * (1 - 0.4 * d), ((k % 3) - 1) * 0.3);
      at += 1.0 * (1 + 0.9 * d);
    }
  }
  EVENTS.push([0, "synth: bore theme (tick + drone + tune) until the freeze", BO.tune, T1]);
}
// ---- the snow (synthesized, into the fx stem): a carving "shhh" on every turn, the crash crunch, the braking spray ----
{
  const SN = Z.snowSfx || {};
  const fxAdd = (t0, dur, fn, gain, pan) => addTo(fxL, fxR, t0 + F1, dur, fn, gain, pan);
  const carve = (t0, g, pan) => { const f = bp(2600, 0.8), f2 = bp(1100, 0.9); fxAdd(t0 - 0.2, 0.75, (q) => { const n = rnd(); const env = Math.min(1, q / 0.18) * Math.exp(-Math.max(0, q - 0.22) * 6); return (f(n) * 1.6 + f2(n) * 0.8) * env; }, g, pan); };
  const crunch = (t0, g) => { const f = lp(), f2 = bp(900, 1.2); fxAdd(t0, 0.5, (q) => { const n = rnd(); const grit = rnd() > 0.93 ? rnd() * 2 : 0; return (f(n, 500) * 2.2 + f2(n + grit) * 1.4) * Math.min(1, q / 0.003) * Math.exp(-q * 9); }, g, 0); };
  const brake = (t0, g) => { const f = bp(3200, 0.6), f2 = lp(); fxAdd(t0, 1.1, (q) => { const n = rnd(); const env = Math.min(1, q / 0.12) * (q < 0.6 ? 1 : Math.exp(-(q - 0.6) * 5)); return (f(n) * 1.8 + f2(n, 900) * 1.2) * env; }, g, 0); };
  (cues.turns || []).forEach((t, i) => carve(t, SN.carve ?? 0.2, i % 2 ? 0.4 : -0.4));
  if (Number.isFinite(cues.cross)) { carve(cues.cross + 0.1, (SN.carve ?? 0.2) * 1.3, 0); EVENTS.push([cues.cross + 0.1 - 0.2 + F1, "synth: carve shhh", (SN.carve ?? 0.2) * 1.3, 0.75]); }
  // v2: the branches snapping on the tree hit (a burst of short dry cracks)
  // v6: ONE impact: the thud (config.sfx) + this one soft snow puff on the same instant (v5 had a 9-crack snap burst + 3 crunches
  // + a bass hit + a tumble whoosh + a second thud: heard as the same hit 3–4 times)
  if (Number.isFinite(cues.crash)) { crunch(cues.crash, (SN.crunch ?? 0.5) * 0.5); EVENTS.push([cues.crash + F1, "synth: soft snow puff (crunch)", (SN.crunch ?? 0.5) * 0.5, 0.5]); }
  // v14: the phone LANDING in the snow (outside shot): a muffled packed-snow "pff" + a small body thump at pHit, a lighter one on the
  // bounce (pHit2). Short (≈0.3 s), low-passed, no glassy top: subtle, under the voice/music (Z.snowSfx.land)
  const land = (t0, g) => { const f = lp(), f2 = bp(650, 1.0); fxAdd(t0, 0.4, (q) => { const n = rnd(); const grit = rnd() > 0.95 ? rnd() * 1.5 : 0;
    const env = Math.min(1, q / 0.004) * Math.exp(-q * 13); return (f(n, 380) * 2.6 + f2(n + grit) * 0.9) * env + Math.sin(2 * Math.PI * 78 * q) * Math.exp(-q * 30) * 0.7; }, g, 0); };
  if (Number.isFinite(cues.pHit) && SN.land) { land(cues.pHit, SN.land); EVENTS.push([cues.pHit + F1, "synth: phone lands in snow", SN.land, 0.4]); }
  if (Number.isFinite(cues.pHit2) && SN.land) { land(cues.pHit2, SN.land * 0.4); EVENTS.push([cues.pHit2 + F1, "synth: phone bounce in snow", SN.land * 0.4, 0.4]); }
  if (Number.isFinite(cues.brake)) { brake(cues.brake + 0.15, SN.brake ?? 0.4); EVENTS.push([cues.brake + 0.15 + F1, "synth: brake spray", SN.brake ?? 0.4, 1.1]); }
}
/* ---- 37 frizura: the ROMANCE score (config.music.style "romance", ~100 BPM): D – Bm – G – A, one chord per bar.
     0 → bed         the hook: a warm pad + a slow music box (the photo)
     bed → turn      the night: a dark low pad, a soft clock tick on every beat, a lonely pluck every bar
     turn → stop     the salon: a light groove (soft kick on 1 + 3, snaps on 2 + 4, shaker 8ths, pizzicato bass, marimba arps) with
                     the music-box tune on top; a lift (claps + open hat) through the montage cuts
     stop → kafa     NOTHING (her line lands in silence: the comic beat)
     kafa → whip8    the groove back, lighter
     whip8 → end     the wedding: full, the music box an octave up, bells on the downbeats; a soft resolve under the end card ---- */
if (M.synth && M.style === "romance") {
  const B = 60 / (M.bpm || 100);
  const PROG = [[73.42, [293.66, 369.99, 440]], [61.74, [246.94, 293.66, 369.99]], [98, [196, 246.94, 293.66]], [110, [220, 277.18, 329.63]]];
  const bed0 = cues.bed ?? Infinity, turn0 = cues.turn ?? Infinity, stop0 = cues.stop ?? Infinity, kafa0 = cues.kafa ?? Infinity, wed0 = cues.whip8 ?? Infinity;
  const mar = (t0, fr, g = 1, pan = 0) => add(t0, 0.5, (q) => { const a = Math.min(1, q / 0.0015); return a * (Math.sin(TAU * fr * q) * Math.exp(-q * 9) + 0.3 * Math.sin(TAU * fr * 4 * q) * Math.exp(-q * 30)); }, 0.17 * g, pan, 0.25);
  const pizz = (t0, fr, g = 1) => { const f = lp(); add(t0, 0.32, (q) => { const env = Math.min(1, q / 0.003) * Math.exp(-q * 9); const tri = 2 * Math.abs(2 * ((fr * q) % 1) - 1) - 1; return (Math.sin(TAU * fr * q) * 0.8 + f(tri, 900) * 0.6) * env; }, 0.46 * g); };
  const snap = (t0, g = 1) => { const f = bp(2400, 1.4); add(t0, 0.12, (q) => f(rnd()) * 3.2 * Math.exp(-q * 55) * Math.min(1, q / 0.0008), 0.26 * g, 0.18, 0.2); };
  const mbox = (t0, fr, g = 1, pan = 0) => add(t0, 1.6, (q) => { const a = Math.min(1, q / 0.002); return a * (Math.sin(TAU * fr * q) * Math.exp(-q * 3.5) + 0.35 * Math.sin(TAU * fr * 3.01 * q) * Math.exp(-q * 9) + 0.12 * Math.sin(TAU * fr * 5.2 * q) * Math.exp(-q * 16)); }, 0.1 * g, pan, 0.5);
  const tick = (t0, g = 1) => { const f = bp(3200, 4); add(t0, 0.05, (q) => (f(rnd()) * 2.2 + Math.sin(TAU * 1800 * q) * 0.5) * Math.exp(-q * 110) * Math.min(1, q / 0.0008), 0.12 * g, 0.3, 0.05); };
  // the tune (one 4-bar phrase, [beat in the phrase, scale note]): F#5 E5 D5 · A4 B4 D5 · G4 F#4 E4 · A4 C#5 E5
  const TUNE = [[0, 739.99], [1, 659.25], [2, 587.33], [4, 440], [5, 493.88], [6, 587.33], [8, 392], [9, 369.99], [10, 329.63], [12, 440], [13, 554.37], [14, 659.25]];
  for (let b = 0; b * B < TOTAL; b++) {
    const tt = b * B, pos = b % 4, bar = Math.floor(b / 4), [root, ch] = PROG[bar % 4];
    const sec = tt < bed0 - 0.05 ? "hook" : tt < turn0 - 0.05 ? "night" : tt < stop0 - 0.02 ? "salon" : tt < kafa0 - 0.02 ? "stop" : tt < wed0 - 0.05 ? "light" : "wed";
    if (sec === "stop") continue;
    SG = 1;
    if (pos === 0) pad(tt, sec === "night" ? ch.map((f) => f / 2) : ch, 4 * B, sec === "night" ? 0.7 : 0.4, sec === "night" ? 520 : 1000);
    const pb = b % 16;
    if (sec === "hook") { TUNE.filter(([o]) => o === pb).forEach(([, f]) => mbox(tt, f, 0.9, 0.15)); continue; }
    if (sec === "night") { tick(tt, pos % 2 ? 0.7 : 1); if (pos === 0) pluck(tt, ch[0], 0.5, -0.2); continue; }
    TUNE.filter(([o]) => o === pb).forEach(([, f]) => mbox(tt, sec === "wed" ? f * 2 : f, sec === "light" ? 0.7 : 1, 0.15));
    if (pos === 0) pizz(tt, root, 1); if (pos === 1) pizz(tt + B / 2, root * 1.5, 0.75); if (pos === 2) pizz(tt, root * 2, 0.8); if (pos === 3) pizz(tt + B / 2, root * 1.5, 0.65);
    for (let k = 0; k < 2; k++) { const n = [0, 1, 2, 1][(pos * 2 + k) % 4]; mar(tt + k * B / 2, ch[n], k ? 0.6 : 0.85, k ? 0.25 : -0.25); }
    if (pos === 0 || pos === 2) kick(tt, sec === "light" ? 0.45 : 0.6, 0.22);
    if (pos === 1 || pos === 3) { snap(tt, sec === "light" ? 0.7 : 1); if (sec !== "light") clap(tt, 0.22); }
    for (let k = 0; k < 2; k++) shaker(tt + k * B / 2, k ? 0.5 : 0.75);
    if (sec === "wed" && pos === 0) mbox(tt, ch[2] * 2, 0.6, -0.3);
  }
  // the salon entrance: a riser into the first downbeat-ish hit; the montage flashes get a clap each; the wedding an open hat
  if (Number.isFinite(cues.turn)) { const f = bp(3000, 0.7), at = cues.turn; add(at - 0.6, 0.6, (q) => f(rnd()) * Math.pow(q / 0.6, 2.2) * 1.2, 0.28, 0, 0.3); kick(at, 0.7); hat(at, 0.8, 0, true); }
  for (const k of ["cut2", "cut3", "cut4", "cut5"]) if (Number.isFinite(cues[k])) clap(cues[k], 0.35);
  if (Number.isFinite(cues.kafa)) { kick(cues.kafa, 0.6); hat(cues.kafa, 0.6, 0, true); }
  if (Number.isFinite(cues.whip8)) { kick(cues.whip8, 0.8); clap(cues.whip8, 0.5); hat(cues.whip8, 0.9, 0, true); }
}
/* ---- dijaspora: a warm BALKAN groove (config.music.style "dijaspora", ~104 BPM) in A minor: Am – Dm – E – Am, one chord per bar,
   an accordion (musette: two reeds detuned ±7 cents, a slow bellows swell) playing a harmonic-minor tune in eighths, a pizzicato
   bass (root – fifth), a soft kick on 1 + 3, snaps on 2 + 4, a shaker.
     0 → bed        the hook: the groove, light (no claps)
     bed → stop     the queue / the time-lapse: a low pad + a clock tick that runs faster through the lapse (cues.lapse0 → lapse1)
     stop → turn    NOTHING (the lock: the comic beat), a quiet low pad under the dinner (from cues.dinner1)
     turn → whip8   Munich → the street → the chair: a riser, then the groove (2 bars without drums, then full, claps)
     whip8 → end    the second dinner: full, the tune an octave up, sleigh bells (xmas.jingle) ---- */
if (M.synth && M.style === "dijaspora") {
  const B = 60 / (M.bpm || 104);
  const PROG = [[110, [220, 261.63, 329.63]], [73.42, [293.66, 349.23, 440]], [82.41, [329.63, 415.3, 493.88]], [110, [220, 261.63, 329.63]]];
  const bed0 = cues.bed ?? Infinity, stop0 = cues.stop ?? Infinity, turn0 = cues.turn ?? Infinity, wed0 = cues.whip8 ?? Infinity, din1 = cues.dinner1 ?? Infinity;
  const l0 = cues.lapse0 ?? Infinity, l1 = cues.lapse1 ?? Infinity;
  const pizz = (t0, fr, g = 1) => { const f = lp(); add(t0, 0.34, (q) => { const env = Math.min(1, q / 0.003) * Math.exp(-q * 8); const tri = 2 * Math.abs(2 * ((fr * q) % 1) - 1) - 1; return (Math.sin(TAU * fr * q) * 0.8 + f(tri, 900) * 0.6) * env; }, 0.48 * g); };
  const snap = (t0, g = 1) => { const f = bp(2400, 1.4); add(t0, 0.12, (q) => f(rnd()) * 3.2 * Math.exp(-q * 55) * Math.min(1, q / 0.0008), 0.24 * g, 0.18, 0.2); };
  const tick = (t0, g = 1) => { const f = bp(3200, 4); add(t0, 0.05, (q) => (f(rnd()) * 2.2 + Math.sin(TAU * 1800 * q) * 0.5) * Math.exp(-q * 110) * Math.min(1, q / 0.0008), 0.12 * g, 0.3, 0.05); };
  const acc = (t0, fr, len, g = 1, pan = 0.12) => { const f = lp(), f2 = lp();
    add(t0, len + 0.08, (q) => { const env = Math.min(1, q / 0.03) * Math.min(1, (len + 0.08 - q) / 0.07) * (0.85 + 0.15 * Math.sin(TAU * 1.3 * q));
      const vib = 1 + 0.0025 * Math.sin(TAU * 5.5 * q) * Math.min(1, q / 0.25);
      const ph1 = fr * vib * q, ph2 = fr * 1.004 * vib * q, ph3 = fr * 0.996 * vib * q;
      const reed = saw(ph1) * 0.5 + (ph2 % 1 < 0.38 ? 0.5 : -0.5) * 0.6 + saw(ph3) * 0.45;
      return f2(f(reed, 2600), 3400) * env * 0.5; }, 0.3 * g, pan, 0.3); };
  // the tune: [eighth in the 4-bar phrase, Hz, length in eighths]
  const TUNE = [[0, 659.25, 2], [2, 587.33, 1], [3, 523.25, 1], [4, 493.88, 2], [6, 523.25, 2], [8, 587.33, 2], [10, 698.46, 1], [11, 659.25, 1], [12, 587.33, 2], [14, 523.25, 2],
    [16, 493.88, 2], [18, 415.3, 1], [19, 440, 1], [20, 493.88, 2], [22, 587.33, 2], [24, 523.25, 2], [26, 493.88, 1], [27, 440, 1], [28, 440, 4]];
  for (let b = 0; b * B < TOTAL; b++) {
    const tt = b * B, pos = b % 4, bar = Math.floor(b / 4), [root, ch] = PROG[bar % 4];
    const sec = tt < bed0 - 0.05 ? "hook" : tt < stop0 - 0.02 ? "night" : tt < turn0 - 0.05 ? "stop" : tt < wed0 - 0.05 ? "groove" : "wed";
    SG = 1;
    if (sec === "stop") { if (pos === 0 && tt >= din1 - 0.1) pad(tt, ch.map((f) => f / 2), Math.min(4 * B, turn0 - tt + 0.2), 0.45, 480); continue; }
    if (sec === "night") {
      if (pos === 0) pad(tt, ch.map((f) => f / 2), Math.min(4 * B, stop0 - tt), 0.65, 520);
      if (tt < l0 || tt >= l1) tick(tt, pos % 2 ? 0.7 : 1);
      continue;
    }
    const intro = sec === "groove" && tt < turn0 + 8 * B;
    if (pos === 0) pad(tt, ch, 4 * B, sec === "hook" ? 0.35 : 0.42, 1000);
    const e0 = (b % 16) * 2;
    for (const [o, f, l] of TUNE) if (o === e0 || o === e0 + 1) acc(tt + (o - e0) * B / 2, sec === "wed" ? f * 2 : f, l * B / 2 * 0.92, sec === "hook" ? 0.75 : 1);
    if (pos === 0) pizz(tt, root, 1); if (pos === 1) pizz(tt + B / 2, root * 1.5, 0.7); if (pos === 2) pizz(tt, root * 2, 0.8); if (pos === 3) pizz(tt + B / 2, root * 1.5, 0.6);
    if (intro) continue;
    if (pos === 0 || pos === 2) kick(tt, sec === "hook" ? 0.45 : 0.62, 0.22);
    if (pos === 1 || pos === 3) { snap(tt, sec === "hook" ? 0.7 : 1); if (sec !== "hook") clap(tt, 0.25); }
    for (let k = 0; k < 2; k++) shaker(tt + k * B / 2, k ? 0.5 : 0.75);
    if (sec === "wed") for (let k = 0; k < 2; k++) jingle(tt + k * B / 2 + B / 4, 0.55, k === 1 && pos === 3);
  }
  // the time-lapse clock: ticks that run faster and faster (0.45 s → 0.07 s), then stop at the end of it
  if (Number.isFinite(l0) && Number.isFinite(l1)) { let t = l0; while (t < l1) { const k = (t - l0) / (l1 - l0); tick(t, 0.8 + 0.3 * k); t += 0.42 + (0.07 - 0.42) * Math.pow(k, 0.6); } }
  // Munich: a riser into the first downbeat; the street + the chair: an accent; the second dinner: kick + open hat
  if (Number.isFinite(turn0)) { const f = bp(3000, 0.7); add(turn0 - 0.6, 0.6, (q) => f(rnd()) * Math.pow(q / 0.6, 2.2) * 1.1, 0.26, 0, 0.3); hat(turn0, 0.7, 0, true); }
  for (const k of ["ext2", "chairIn"]) if (Number.isFinite(cues[k])) { kick(cues[k], 0.7); hat(cues[k], 0.7, 0, true); }
  if (Number.isFinite(wed0)) { kick(wed0, 0.8); clap(wed0, 0.5); hat(wed0, 0.9, 0, true); }
}
/* ---- 37 frizura: the RINGBACK under "Moj frizer se ne javlja" (the European 425 Hz tone, ~1 s on; cues.rings), heard from the
   phone at his ear: band-limited, a little room. Fx stem. Then the CLIPPER hum under the cutting shots (config.clipper.spans =
   [from, to, from, to …] cue names, "cue+0.5" allowed), quiet, faded in/out. ---- */
{
  const RB = Z.ringback; const cv = (s) => { const m = String(s).match(/^([a-zA-Z0-9_]+)([+-][0-9.]+)?$/); return cueT(m[1]) + (m[2] ? parseFloat(m[2]) : 0); };
  if (RB && Array.isArray(cues.rings)) cues.rings.forEach((t0) => { const f = bp(425, 1.2); addTo(fxL, fxR, t0, 1.0, (q) => (Math.sin(TAU * 425 * q) * 0.7 + f(rnd()) * 0.05) * Math.min(1, q / 0.02, (1.0 - q) / 0.03), RB.volume, 0.15, 0); EVENTS.push([t0, "synth: ringback 425 Hz", RB.volume, 1.0]); });
  const CL = Z.clipper; if (CL) for (let k = 0; k + 1 < CL.spans.length; k += 2) { const a = cv(CL.spans[k]), b = cv(CL.spans[k + 1]); if (b > a) place(CL.file, a, CL.volume, b - a, 0.25, fxL, fxR, true); }
}
/* ---- pet-minuta: the SEASONS score (config.music.style "seasons", ~104 BPM): F – Dm – B♭ – C, a warm electric piano, a round
   bass, a soft kick + rim + shaker. From cues.race0 the year goes by: the tempo slows (to 55 %) and everything detunes and wobbles
   like a tape running down; the drums thin out, then only the piano; at the sleeping face it hangs on one low note. The turn
   (cues.turn): a riser into a drop (kick + clap + open hat), then a light bouncy groove (pizzicato bass, marimba, snaps) to the end. ---- */
if (M.synth && M.style === "seasons") {
  const B = 60 / (M.bpm || 104);
  const PROG = [[87.31, [174.61, 220, 261.63, 329.63]], [73.42, [146.83, 174.61, 220, 261.63]], [116.54, [233.08, 293.66, 349.23, 440]], [98, [196, 246.94, 293.66, 349.23]]];
  const r0 = cues.race0, t1 = cues.tl1, face = cues.faceCut, turn = cues.turn;
  const lag = (t) => (t < r0 ? 0 : Math.min(1, (t - r0) / Math.max(0.1, t1 - r0)));
  const tempo = (t) => 1 - 0.45 * Math.pow(lag(t), 1.3);
  const det = (t) => { const k = lag(t); return 1 - 0.06 * k * k + 0.012 * k * Math.sin(t * 5.3); };
  const ep = (t0, fs, len, g = 1, pan = 0) => add(t0, len, (q) => { let s = 0; const dt = det(t0 + q); for (const fr of fs) { const f = fr * dt; s += Math.sin(TAU * f * q) * Math.exp(-q * 2.2) + 0.28 * Math.sin(TAU * f * 2 * q) * Math.exp(-q * 7) + 0.06 * Math.sin(TAU * f * 7.1 * q) * Math.exp(-q * 30); } const env = Math.min(1, q / 0.004) * Math.min(1, (len - q) / 0.08); return s * env * (1 + 0.18 * Math.sin(TAU * 4.6 * q)) * 0.16; }, g, pan, 0.4);
  const rbass = (t0, fr, len, g = 1) => { const f = lp(); add(t0, len, (q) => { const fq = fr * det(t0 + q), env = Math.min(1, q / 0.006) * Math.exp(-q * 3.2) * Math.min(1, (len - q) / 0.03); const tri = 2 * Math.abs(2 * ((fq * q) % 1) - 1) - 1; return (Math.sin(TAU * fq * q) * 0.85 + f(tri, 600) * 0.4) * env; }, 0.42 * g); };
  const rim = (t0, g = 1) => { const f = bp(1800, 3); add(t0, 0.06, (q) => (f(rnd()) * 2 + Math.sin(TAU * 520 * q) * 0.6) * Math.exp(-q * 70), 0.22 * g, -0.15, 0.1); };
  /* part A + the year: beats on a time-warped grid (the tempo slows) */
  let tt = 0, b = 0;
  while (tt < face - 0.02) {
    const pos = b % 4, bar = Math.floor(b / 4), [root, ch] = PROG[bar % 4], k = lag(tt), bl = B / tempo(tt);
    SG = 1 - 0.35 * k;
    if (pos === 0) ep(tt, ch, Math.min(4 * bl, face - tt + 0.4), 1, 0);
    if (pos === 2) ep(tt + bl / 2, [ch[1] * 2, ch[2] * 2], bl * 1.2, 0.5, 0.2);
    if (pos === 0) rbass(tt, root, bl * 1.4, 1); if (pos === 2) rbass(tt, root * 1.5, bl * 0.9, 0.75); if (pos === 3) rbass(tt + bl / 2, root * 2, bl * 0.4, 0.5);
    if (k < 0.55) { if (pos === 0 || pos === 2) kick(tt, 0.55 * (1 - k), 0.22); if (pos === 1 || pos === 3) rim(tt, 1 - k); }
    if (k < 0.8) for (let j = 0; j < 2; j++) shaker(tt + j * bl / 2, (j ? 0.4 : 0.6) * (1 - k));
    tt += bl; b++;
  }
  /* the sleeping face → the turn: one low, wobbly note (the tape has run down) */
  { SG = 0.6; const f0 = 87.31 * det(t1); add(face - 0.02, Math.max(0.3, turn - face - 0.1), (q) => { const len = turn - face - 0.1; const env = Math.min(1, q / 0.15) * Math.min(1, (len - q) / 0.25); return (Math.sin(TAU * f0 * (1 - 0.004 * q) * q) + 0.3 * Math.sin(TAU * f0 * 2 * q)) * env * 0.12; }, 1, 0, 0.3); }
  /* the turn: a riser into the drop, then the bouncy groove */
  SG = 1;
  { const f = bp(3000, 0.7), at = turn; add(at - 0.7, 0.7, (q) => f(rnd()) * Math.pow(q / 0.7, 2.2) * 1.4, 0.35, 0, 0.3); kick(at, 0.95); clap(at, 0.8); hat(at, 1, 0, true); }
  const PROG2 = [[87.31, [349.23, 440, 523.25]], [73.42, [293.66, 349.23, 440]], [116.54, [466.16, 587.33, 698.46]], [98, [392, 493.88, 587.33]]];
  const mar = (t0, fr, g = 1, pan = 0) => add(t0, 0.5, (q) => { const a = Math.min(1, q / 0.0015); return a * (Math.sin(TAU * fr * q) * Math.exp(-q * 9) + 0.3 * Math.sin(TAU * fr * 4 * q) * Math.exp(-q * 30)); }, 0.13 * g, pan, 0.25);
  const pizz = (t0, fr, g = 1) => { const f = lp(); add(t0, 0.32, (q) => { const env = Math.min(1, q / 0.003) * Math.exp(-q * 9); const tri = 2 * Math.abs(2 * ((fr * q) % 1) - 1) - 1; return (Math.sin(TAU * fr * q) * 0.8 + f(tri, 900) * 0.6) * env; }, 0.5 * g); };
  const snap = (t0, g = 1) => { const f = bp(2400, 1.4); add(t0, 0.12, (q) => f(rnd()) * 3.2 * Math.exp(-q * 55) * Math.min(1, q / 0.0008), 0.32 * g, 0.18, 0.2); };
  const ARPS = [0, 1, 2, 1, 2, 1, 0, 2];
  for (let n = 0; turn + n * B < TOTAL; n++) {
    const t2 = turn + n * B, pos = n % 4, bar = Math.floor(n / 4), [root, ch] = PROG2[bar % 4];
    if (pos === 0) pad(t2, ch.map((x) => x / 2), 4 * B, 0.4, 900);
    for (let j = 0; j < 2; j++) mar(t2 + j * B / 2, ch[ARPS[(pos * 2 + j) % 8]], j ? 0.7 : 1, j ? 0.25 : -0.25);
    if (pos === 0) pizz(t2, root, 1); if (pos === 1) pizz(t2 + B / 2, root * 1.5, 0.8); if (pos === 2) pizz(t2, root * 2, 0.85); if (pos === 3) pizz(t2 + B / 2, root * 1.5, 0.7);
    if (pos === 0 || pos === 2) kick(t2, 0.7, 0.22);
    if (pos === 1 || pos === 3) { snap(t2, 1); clap(t2, 0.3); }
    for (let j = 0; j < 2; j++) shaker(t2 + j * B / 2, j ? 0.55 : 0.8);
  }
  /* the year's sounds (fx stem, quiet): the clock ticks speeding into a soft whirr, the winter wind, a leaf rustle in the autumn */
  { let at = r0, iv = 0.3; while (at < r0 + 1.4 && at < t1) { place("tick.wav", at + F1, 0.05 * (1 - 0.5 * (at - r0) / 1.4)); iv = Math.max(0.045, iv * 0.8); at += iv; } }
  { const f = bp(900, 1.2), a = r0 + 1.0, len = Math.max(0.3, t1 - a); addTo(fxL, fxR, a, len, (q) => { const env = Math.min(1, q / 0.5) * Math.min(1, (len - q) / 0.3); return f(rnd()) * env * (0.6 + 0.4 * Math.sin(TAU * 31 * q)); }, 0.05, 0.1); }
  { const f = lp(), f2 = lp(), a = cues.snow - 0.2, len = Math.max(0.4, cues.sSpr - 0.2 - a); addTo(fxL, fxR, a, len, (q) => { const env = Math.min(1, q / 0.35) * Math.min(1, (len - q) / 0.35) * (0.7 + 0.3 * Math.sin(TAU * 0.9 * q)); return f2(f(rnd(), 500 + 300 * Math.sin(TAU * 0.7 * q)), 700) * env * 3.5; }, 0.09, -0.2); }
  { const f = bp(4200, 0.9), a = cues.sAut - 0.15, len = 0.7; addTo(fxL, fxR, a, len, (q) => { const env = Math.min(1, q / 0.08) * Math.min(1, (len - q) / 0.2) * (0.5 + 0.5 * Math.abs(Math.sin(TAU * 7 * q))); return f(rnd()) * env; }, 0.06, 0.25); }
}
/* ---- frizer-me-ostavio: the "seen" score (config.music.style "seen", ~92 BPM), D minor-ish R&B: Dm9 – Bbmaj7 – Gm9 – A7sus.
     0 → cues.drop   moody lo-fi R&B: a Rhodes (sine + bell partial, tremolo) on the chords, a soft round kick, a rim snare on
                     2 + 4, a soft shaker; a low sine bass on the roots. No vinyl.
     drop → end      clean boom-bap at the same tempo: a punchy kick (1, the "and" of 2, 3), a fat snare (clap layered) on 2 + 4,
                     swung 8th hats, the bass in eighths, the Rhodes brighter + a stab on each bar; a riser into the drop.
     Never a dead stop; the duck below keeps it under the voice. ---- */
if (M.synth && M.style === "seen") {
  const B = 60 / (M.bpm || 92), drop0 = cues.drop ?? Infinity;
  const PROG = [[73.42, [174.61, 220, 261.63, 329.63]], [58.27, [174.61, 220, 293.66, 349.23]], [98, [174.61, 233.08, 293.66, 349.23]], [55, [196, 246.94, 293.66, 329.63]]];
  const rhodes = (t0, fs, len, g = 1, bright = 0) => add(t0, len + 0.3, (q) => { let s = 0; for (const fr of fs) s += Math.sin(TAU * fr * q) + (0.25 + 0.25 * bright) * Math.sin(TAU * fr * 2 * q) * Math.exp(-q * 5) + 0.12 * Math.sin(TAU * fr * 7.1 * q) * Math.exp(-q * 14);
    const env = Math.min(1, q / 0.006) * Math.exp(-q * 0.9) * Math.min(1, (len + 0.3 - q) / 0.25); return s * env * (0.85 + 0.15 * Math.sin(TAU * 4.2 * q)) * 0.07; }, g, 0.05, 0.35);
  const sub = (t0, fr, len, g = 1) => add(t0, len, (q) => Math.sin(TAU * fr * q) * Math.min(1, q / 0.01) * Math.min(1, (len - q) / 0.04) * Math.exp(-q * 1.2), 0.42 * g);
  const rim = (t0, g = 1) => { const f = bp(1900, 3); add(t0, 0.08, (q) => (f(rnd()) * 1.6 + Math.sin(TAU * 820 * q) * 0.6) * Math.exp(-q * 70) * Math.min(1, q / 0.0008), 0.22 * g, -0.1, 0.25); };
  const snare = (t0, g = 1) => { const f = bp(1800, 0.8), f2 = lp(); add(t0, 0.3, (q) => (f(rnd()) * 1.8 + f2(rnd(), 5000) * 0.5 + Math.sin(TAU * 190 * q) * Math.exp(-q * 30) * 0.8) * Math.exp(-q * 16) * Math.min(1, q / 0.001), 0.36 * g, -0.05, 0.22); clap(t0 + 0.004, 0.35 * g); };
  for (let b = 0; b * B < TOTAL; b++) {
    const tt = b * B, pos = b % 4, bar = Math.floor(b / 4), [root, ch] = PROG[bar % 4];
    const up = tt >= drop0 - 0.02;
    SG = 1;
    if (!up) {
      if (pos === 0) { rhodes(tt, ch, Math.min(4 * B, drop0 - tt) - 0.05, 0.9); sub(tt, root, Math.min(2 * B, drop0 - tt), 0.8); }
      if (pos === 2) { rhodes(tt + B / 2, ch.slice(1), B * 1.2, 0.45); sub(tt, root, Math.min(2 * B, drop0 - tt), 0.6); }
      if (pos === 0) kick(tt, 0.5, 0.3); if (pos === 2 && bar % 2) kick(tt + B / 2, 0.35, 0.3);
      if (pos === 1 || pos === 3) rim(tt, 0.9);
      for (let k = 0; k < 2; k++) shaker(tt + k * B / 2 + (k ? 0.03 : 0), k ? 0.35 : 0.5);
      continue;
    }
    if (pos === 0) { rhodes(tt, ch.map((f) => f * 2), 4 * B - 0.05, 0.75, 1); stab(tt, ch, 0.22, 0.45, 0.6); }
    for (let k = 0; k < 2; k++) sub(tt + k * B / 2, k && pos % 2 ? root * 2 : root, B / 2 - 0.02, 0.85);
    if (pos === 0 || pos === 2) kick(tt, 0.85, 0.3); if (pos === 1) kick(tt + B / 2, 0.6, 0.25);
    if (pos === 1 || pos === 3) snare(tt, 1);
    for (let k = 0; k < 2; k++) hat(tt + k * (B * 0.58), k ? 0.55 : 0.85, 0.2, pos === 3 && k === 1);
  }
  if (Number.isFinite(drop0)) { const f = bp(2600, 0.7); add(drop0 - 0.7, 0.7, (q) => f(rnd()) * Math.pow(q / 0.7, 2.2) * 1.1, 0.22, 0, 0.3); kick(drop0, 0.9); hat(drop0, 0.8, 0, true); }
}
/* ---- tri-levata: the "fight" score (config.music.style "fight").
     0 → fight         dark trap/drill, 140 BPM half-time: 808 sub on the roots (Cm – Ab – Fm – G), kick, a clap on 3, 8th hats
                       with 16th rolls, a minor bell motif
     fight → snap      an ARCADE fight track, 170 BPM: square-wave lead arp, four-on-the-floor kick, snare 2 + 4, 16th hats;
                       a kick + crash on every impact (hit1 hit2 honkF hit3 finish land); DEAD CUT at the snap
     snap → pointDoor  no music (the record scratch + the shop ambience carry it)
     pointDoor → end   the trap again; a LIFT from cues.dark (brighter bells, open hats, a riser into the morning) ---- */
if (M.synth && M.style === "fight") {
  const fight = cues.fight ?? Infinity, snap = cues.snap ?? Infinity, back = cues.pointDoor ?? Infinity, lift = cues.dark ?? Infinity;
  const sq = (ph) => (ph - Math.floor(ph) < 0.5 ? 1 : -1);
  const sub808 = (t0, fr, len, g = 1) => add(t0, len, (q) => Math.tanh(Math.sin(TAU * fr * q * (1 + 0.6 * Math.exp(-q * 30))) * 1.6) * Math.min(1, q / 0.004) * Math.min(1, (len - q) / 0.03) * Math.exp(-q * 1.4), 0.4 * g);
  const snr = (t0, g = 1) => { const f = bp(1900, 0.8); add(t0, 0.22, (q) => (f(rnd()) * 1.8 + Math.sin(TAU * 200 * q) * Math.exp(-q * 30) * 0.7) * Math.exp(-q * 18) * Math.min(1, q / 0.001), 0.34 * g, -0.05, 0.2); };
  const crash = (t0, g = 1) => { const f = bp(7000, 0.5); add(t0, 1.1, (q) => f(rnd()) * 2.2 * Math.exp(-q * 3.5) * Math.min(1, q / 0.001), 0.2 * g, 0.15, 0.25); };
  const bellT = (t0, fr, g = 1) => add(t0, 0.7, (q) => (Math.sin(TAU * fr * q) * Math.exp(-q * 5) + 0.3 * Math.sin(TAU * fr * 3.01 * q) * Math.exp(-q * 11)) * Math.min(1, q / 0.002), 0.09 * g, 0.2, 0.4);
  const lead = (t0, fr, len, g = 1) => { const f = lp(); add(t0, len, (q) => f(sq(fr * q) * 0.6 + sq(fr * 1.005 * q) * 0.4, 3200) * Math.min(1, q / 0.003) * Math.min(1, (len - q) / 0.01) * Math.exp(-q * 3), 0.13 * g, -0.1, 0.15); };
  const PROG = [[65.41, [261.63, 311.13, 392]], [51.91, [207.65, 261.63, 311.13]], [43.65, [174.61, 207.65, 261.63]], [49, [196, 246.94, 293.66]]];
  const MOT = [0, 2, 1, 2, 0, 1, 2, 1];
  // the trap: two sections (0 → fight, back → end)
  const trap = (a, b) => { const B = 60 / 140; for (let k = 0; a + k * B < b; k++) {
    const tt = a + k * B, pos = k % 4, bar = Math.floor(k / 4), [root, ch] = PROG[bar % 4], up = tt >= lift;
    const room = (d) => Math.min(d, b - tt - 0.01); if (room(0.05) <= 0) break;
    if (pos === 0) sub808(tt, root, room(B * 2.6), 1);
    if (pos === 2 && bar % 2) sub808(tt + B * 0.5, root, room(B * 1.2), 0.8);
    if (pos === 0 || (pos === 1 && bar % 2 === 0 && tt + B * 0.75 < b)) kick(pos === 0 ? tt : tt + B * 0.75, 0.9, 0.3);
    if (pos === 2) { clap(tt, 0.9); snr(tt, 0.6); }
    for (let h = 0; h < (pos === 3 && bar % 2 ? 4 : 2); h++) { const n = pos === 3 && bar % 2 ? 4 : 2, th = tt + h * B / n; if (th < b) hat(th, h % 2 ? 0.5 : 0.8, 0.25, up && pos === 1 && h === 1); }
    { const th = tt + B / 2; if (pos % 2 === 0 && th < b) bellT(th, ch[MOT[(k * 2 + 1) % 8]] * 2, up ? 1.3 : 0.8); }
    if (tt < b) bellT(tt, ch[MOT[(k * 2) % 8]] * 2, up ? 1.4 : 0.9);
    if (up && pos === 0) pad(tt, ch, room(4 * B), 0.8, 1400);
  } };
  trap(0, fight - 0.04);
  trap(back, TOTAL);
  // the arcade: 170 BPM, a 16th square arp over Cm – Ab – Bb – G, a bassline in 8ths
  { const B = 60 / 170, PA = [[130.81, [523.25, 622.25, 783.99]], [103.83, [415.3, 523.25, 622.25]], [116.54, [466.16, 587.33, 698.46]], [98, [392, 493.88, 587.33]]];
    for (let k = 0; fight + k * B < snap - 0.02; k++) {
      const tt = fight + k * B, pos = k % 4, bar = Math.floor(k / 4), [root, ch] = PA[bar % 4], room = snap - tt;
      kick(tt, 0.95, Math.min(0.3, room)); if (pos === 1 || pos === 3) snr(tt, 1);
      for (let h = 0; h < 4; h++) { const th = tt + h * B / 4; if (th < snap - 0.01) { hat(th, h % 2 ? 0.45 : 0.75, 0.3); lead(th, ch[(h + k) % 3] * (h === 3 ? 2 : 1), Math.min(B / 4 - 0.005, snap - th), 1); } }
      for (let h = 0; h < 2; h++) { const th = tt + h * B / 2; if (th < snap - 0.01) bass(th, root * (h ? 2 : 1), Math.min(B / 2 - 0.01, snap - th), 0.9); }
    }
    crash(fight, 1.2);
    for (const cn of ["hit1", "hit2", "honkF", "hit3", "finish", "land"]) if (Number.isFinite(cues[cn])) { kick(cues[cn], 1.2, 0.3); crash(cues[cn], cn === "land" ? 1.3 : 0.9); }
  }
  // the riser into the morning + a crash on the whip
  if (Number.isFinite(cues.morning)) { const f = bp(2600, 0.7), r0 = Math.max(lift, cues.morning - 1.0); add(r0, cues.morning - r0, (q) => f(rnd()) * Math.pow(q / (cues.morning - r0), 2) * 1.2, 0.22, 0, 0.3); crash(cues.morning, 1); kick(cues.morning, 1); }
}
if (!M.synth && M.file && !M.score) {
  const a = decode(P(M.file));
  /* ja-sam-prvi: music.edit = { stop: cue, resume: cue, endFade: cue, endGain }: a dead stop (25 ms) on the comic beat, the track
     PAUSED until the turn (it resumes where it stopped, 40 ms in), then a fade under the end card down to endGain */
  const ED = M.edit || {}, st0 = ED.stop ? idx(cueT(ED.stop)) : Infinity, rs0 = ED.resume ? idx(cueT(ED.resume)) : Infinity;
  const ef0 = ED.endFade ? idx(cueT(ED.endFade)) : Infinity, efN = idx(ED.endFadeLen ?? 1.2), eg = ED.endGain ?? 0.35;
  const FS = idx(0.025), FI = idx(0.04);
  /* ne-javljaj-se / kod-njenih: music.edit.stops = [[stop, resume], …]: several dead stops; the track pauses at each and picks up where it stopped */
  if (ED.stops) {
    const W = ED.stops.map(([p, q]) => [idx(cueT(p)), idx(cueT(q))]);
    for (let i = 0; i < N; i++) {
      let src = i + idx(ED.offset || 0), g = 1;
      for (const [p, q] of W) { if (i >= q) { src -= q - p; if (i < q + FI) g = (i - q) / FI; } else if (i >= p) g = Math.max(0, 1 - (i - p) / FS); }
      if (i >= ef0) g *= 1 - (1 - eg) * Math.min(1, (i - ef0) / efN);
      if (src < a.n && g > 0) { muL[i] += a.L[src] * g; muR[i] += a.R[src] * g; }
    }
  } else for (let i = 0; i < N; i++) {
    let src = i, g = 1;
    if (i >= st0 && i < rs0) { g = Math.max(0, 1 - (i - st0) / FS); src = i; }
    else if (i >= rs0) { src = st0 + (i - rs0); g = Math.min(1, (i - rs0) / FI); }
    if (i >= ef0) g *= 1 - (1 - eg) * Math.min(1, (i - ef0) / efN);
    if (src < a.n && g > 0) { muL[i] += a.L[src] * g; muR[i] += a.R[src] * g; }
  }
}
/* ---- vrati-reket ep4 v5: the SCORE (config music.score = [[fromCue, toCue, kind, gain, opts], …]). The series funk track plays
   in the "funk" sections (it picks up where it left off); the rest is synthesized here in D minor:
     sad       72 BPM: a soft pad (Dm – B♭ – Gm – A), a sub, a slow falling piano line
     tense     100 BPM: a low 8th pulse, a dark string drone, ticking hats, a heartbeat kick (opts.drive: four-on-the-floor + snare,
               opts.rise: grows over the section, opts.riser: a noise riser into the end)
     hit       one heavy hit (kick + sub boom + a low minor stab + crash) at the section start
     fight     128 BPM hard drums + a driven bass; a stab + crash on every cue in opts.hits
     funkslow  the funk track slowed to ×0.72 (lower, darker, low-passed) over a sad pad: the trg
     drone     a low D drone + air (under the eyes line)
   Every section gets a 40 ms fade in and a 120 ms fade out (no clicks); "dead" sections are simply not listed. ---- */
if (M.score) {
  const FA = M.file ? decode(P(M.file)) : null; let funkPos = idx(M.funkStart ?? 0);
  const env = (i, i0, i1, fi = idx(0.04), fo = idx(0.12)) => Math.min(1, (i - i0) / fi, (i1 - i) / fo);
  const D = { Dm: [146.83, 174.61, 220], Bb: [116.54, 146.83, 174.61], Gm: [98, 116.54, 146.83], A: [110, 138.59, 164.81] }, PR = ["Dm", "Bb", "Gm", "A"];
  const piano = (t0, fr, g = 1) => add(t0, 1.6, (q) => (Math.sin(TAU * fr * q) + 0.35 * Math.sin(TAU * fr * 2 * q) * Math.exp(-q * 4) + 0.12 * Math.sin(TAU * fr * 3 * q) * Math.exp(-q * 7)) * Math.exp(-q * 2.2) * Math.min(1, q / 0.004), 0.16 * g, 0.1, 0.5);
  const sub = (t0, fr, len, g = 1) => add(t0, len, (q) => Math.sin(TAU * fr * q) * Math.min(1, q / 0.2, (len - q) / 0.2), 0.22 * g);
  const crashN = (t0, g = 1) => { const f = bp(6500, 0.5); add(t0, 1.4, (q) => f(rnd()) * 2 * Math.exp(-q * 3) * Math.min(1, q / 0.001), 0.18 * g, 0.1, 0.3); };
  const snare = (t0, g = 1) => { const f = bp(1800, 0.8); add(t0, 0.25, (q) => (f(rnd()) * 2 + Math.sin(TAU * 190 * q) * Math.exp(-q * 30)) * Math.exp(-q * 16), 0.32 * g, -0.05, 0.15); };
  const riser = (t1, len, g = 1) => { const f = bp(2200, 0.6); add(t1 - len, len, (q) => (f(rnd()) * 1.3 + 0.25 * Math.sin(TAU * (200 + 600 * (q / len) ** 2) * q)) * (q / len) ** 2.2, 0.25 * g, 0, 0.3); };
  const K = {
    sad(t0, t1, g, o) { const B = 60 / 72, bar = 4 * B, MEL = [2, 1, 0, 1, 2, 0, 1, 0];
      for (let b = 0; t0 + b * bar < t1 - 0.1; b++) { const tb = t0 + b * bar, ch = D[PR[b % 4]], len = Math.min(bar + 0.4, t1 - tb);
        pad(tb, ch.map((f) => f * (o.oct ?? 1)), len, 0.9 * g, o.fc ?? 650); sub(tb, ch[0] / 2 * (o.oct ?? 1), len, 0.8 * g);
        for (let k = 0; k < 4; k += o.sparse ? 2 : 1) { const tn = tb + k * B; if (tn < t1 - 0.3) piano(tn, ch[MEL[(b * 4 + k) % 8]] * 2 * (o.oct ?? 1), (k ? 0.7 : 1) * g); } } },
    tense(t0, t1, g, o) { const B = 60 / (o.bpm ?? 100), len = t1 - t0;
      pad(t0, [73.42, 110, 146.83], len + 0.2, 1.1 * g, 520); pad(t0, [311.13, 293.66], len + 0.2, 0.25 * g * (o.dis ?? 1), 1400);
      for (let k = 0; t0 + k * B / 2 < t1 - 0.05; k++) { const tt = t0 + k * B / 2, p = o.rise ? 0.6 + 0.4 * (tt - t0) / len : 1, beat = k % 2 === 0, pos = (k / 2) % 4;
        bass(tt, k % 8 === 7 ? 77.78 : 73.42, Math.min(B / 2 - 0.02, t1 - tt), 0.75 * g * p);
        hat(tt, (beat ? 0.5 : 0.3) * g * p, 0.3); if (o.drive) hat(tt + B / 4, 0.22 * g * p, -0.3);
        if (beat) { if (o.drive) { kick(tt, 0.95 * g * p); if (pos === 1 || pos === 3) snare(tt, 0.7 * g * p); } else if (pos === 0 || pos === 2) { kick(tt, 0.8 * g * p); kick(tt + 0.2, 0.45 * g * p); } } }
      if (o.riser) riser(t1, o.riser, g); },
    hit(t0, t1, g) { kick(t0, 1.5 * g, 0.5); sub(t0, 36.71, 1.6, 2.2 * g); stab(t0, [73.42, 110, 146.83, 174.61], 1.3, 1.3 * g, 0.6); crashN(t0, 1.2 * g); },
    fight(t0, t1, g, o) { const B = 60 / (o.bpm ?? 128);
      for (let k = 0; t0 + k * B / 2 < t1 - 0.03; k++) { const tt = t0 + k * B / 2, beat = k % 2 === 0, pos = (k / 2) % 4;
        if (beat) { kick(tt, 1.1 * g); if (pos === 1 || pos === 3) { snare(tt, 1.1 * g); clap(tt, 0.6 * g); } }
        hat(tt, 0.6 * g, 0.25); bass(tt, k % 4 === 3 ? 87.31 : 73.42, Math.min(B / 2 - 0.01, t1 - tt), 1.1 * g); }
      (o.hitsCue ? cues[o.hitsCue] : []).forEach((h) => { const v = cueT(h); if (Number.isFinite(v)) { stab(v, [146.83, 174.61, 207.65], 0.35, 0.8 * g, 1); crashN(v, 0.7 * g); } }); },
    /* ep4 v6: SAD PIANO (owner: "real sad music" on the floor shot): 70 BPM, D minor, a felt-piano melody A–G–F–E over a broken-chord
       left hand and a slow string section (Dm → B♭ → A); the last melody note rings on past t1 under the next section */
    sadp(t0, t1, g) { const B = 60 / 70, hz = (m) => 440 * 2 ** ((m - 69) / 12);
      const pno = (t, m, len, v = 1, pan = 0) => { const fr = hz(m), amp = [1, 0.55, 0.3, 0.16, 0.09, 0.05], d = len + 1.4;
        add(t, d, (q) => { let x = 0; for (let h = 1; h <= 6; h++) x += amp[h - 1] * Math.sin(TAU * fr * h * Math.sqrt(1 + 0.0004 * h * h) * q) * Math.exp(-q * (0.9 + 0.7 * h));
          const rel = q < len ? 1 : Math.exp(-(q - len) * 5); return (x + 0.12 * rnd() * Math.exp(-q * 260)) * Math.min(1, q / 0.004) * rel; }, 0.2 * v * g, pan, 0.4); };
      const strings = (t, ms, len, v = 1) => { const f = lp(), f2 = lp(); add(t, len, (q) => { let x = 0; for (const m of ms) { const fr = hz(m) * (1 + 0.003 * Math.sin(TAU * 5.2 * q)); x += saw(fr * q) + saw(fr * 1.005 * q + 0.3) + saw(fr * 0.995 * q + 0.6); }
          return f2(f(x, 1500), 1500) * Math.min(1, q / 0.45) * Math.min(1, (len - q) / 0.5) * 0.06; }, 0.55 * v * g, 0, 0.5); };
      /* chords: [beat, string voicing, left-hand arpeggio] */
      const CH = [[0, [50, 53, 57, 62], [38, 45, 50, 53]], [2, [46, 50, 53, 58], [34, 41, 46, 50]], [3, [45, 49, 52, 57], [33, 40, 45, 49]]];
      CH.forEach(([b, sv, lh], k) => { const ts = t0 + b * B, te = k < CH.length - 1 ? t0 + CH[k + 1][0] * B : t1 + 0.5; strings(ts, sv, te - ts + 0.3, 1);
        for (let i = 0; ts + i * B / 2 < te - 0.05 && ts + i * B / 2 < t1; i++) pno(ts + i * B / 2, lh[i % 4] + 12, B / 2, i % 4 === 0 ? 0.55 : 0.38, -0.2); });
      /* the melody (beats, midi, length in beats): A4 – G4 F4 – F4 – E4 (into the next section) */
      [[0, 69, 1.5, 1], [1.5, 67, 0.5, 0.8], [2, 65, 1, 0.95], [3, 64, 1.2, 0.9]].forEach(([b, m, l, v]) => pno(t0 + b * B, m, l * B, 1.25 * v, 0.1));
      sub(t0, hz(38), 2 * B, 0.5 * g); sub(t0 + 2 * B, hz(34), B, 0.5 * g); sub(t0 + 3 * B, hz(33), t1 - t0 - 3 * B + 0.4, 0.5 * g); },
    drone(t0, t1, g) { const len = t1 - t0, f = bp(900, 0.7); add(t0, len, (q) => (Math.sin(TAU * 36.71 * q) * 0.9 + Math.sin(TAU * 55 * q) * 0.5 + Math.sin(TAU * 73.42 * q + 0.3 * Math.sin(TAU * 0.3 * q)) * 0.3 + f(rnd()) * 0.25) * Math.min(1, q / 0.5, (len - q) / 0.3), 0.3 * g, 0, 0.3); },
  };
  for (const [a0, b0, kind, g = 1, o = {}] of M.score) {
    const t0 = cueT(a0), t1 = cueT(b0); if (!(t1 > t0)) continue;
    if (kind === "funk" || kind === "funkslow") {
      const i0 = idx(t0), i1 = Math.min(N, idx(t1)), r = kind === "funk" ? 1 : 0.72, f1 = lp(), f2 = lp(), fc = o.fc ?? 900;
      for (let i = i0; i < i1; i++) { const s = funkPos + (i - i0) * r, j = Math.floor(s), u = s - j; if (j + 1 >= FA.n) break;
        let l = FA.L[j] * (1 - u) + FA.L[j + 1] * u, rr = FA.R[j] * (1 - u) + FA.R[j + 1] * u;
        if (r !== 1) { l = f1(l, fc) * 1.6; rr = f2(rr, fc) * 1.6; }
        const e = env(i, i0, i1) * g; muL[i] += l * e; muR[i] += rr * e; }
      funkPos += Math.round((i1 - i0) * r);
      if (kind === "funkslow") { SG = 0.55 * g * (M.scoreGain ?? 1); K.sad(t0, t1, 1, { oct: 0.5, sparse: 1, fc: 420 }); SG = 1; }
    } else { SG = M.scoreGain ?? 1; K[kind](t0, t1, g, o); SG = 1; }
    EVENTS.push([t0, `score: ${kind}`, g, t1 - t0]);
  }
}
// reverb on the music send
function reverb(inp, out, tweak) {
  const combs = [1557, 1617, 1491, 1422].map((d) => ({ b: new Float32Array(d + tweak), i: 0, f: 0 }));
  const aps = [225, 556].map((d) => ({ b: new Float32Array(d), i: 0 }));
  for (let n = 0; n < N; n++) {
    let s = 0;
    for (const c of combs) { const y = c.b[c.i]; c.f = y * 0.7 + c.f * 0.3; c.b[c.i] = inp[n] + c.f * 0.82; c.i = (c.i + 1) % c.b.length; s += y; }
    for (const a of aps) { const y = a.b[a.i], o = -0.5 * s + y; a.b[a.i] = s + 0.5 * o; a.i = (a.i + 1) % a.b.length; s = o; }
    out[n] += s * 0.1;
  }
}
if (M.synth || M.score) { reverb(rvL, muL, 0); reverb(rvR, muR, 23); }
/* duck the music under the voice to a FIXED FLOOR (kako-radi v2). Round 1 ducked by a fixed −11 dB, so the louder sections
   (section gain) sat only 4–6 dB under the voice. Now, while the voice speaks, the music's level (RMS over 0.4 s) is pulled
   down to music.floorDb (dBFS RMS, before music.volume) whatever the section, so the voice keeps the same margin everywhere;
   between lines the sections play at full level (the builds are heard in the gaps). 120 ms attack, 350 ms release. */
{
  const W = idx(0.2), B = 480, nb = Math.ceil(N / B), e2 = new Float64Array(nb);
  // the level is measured on a high-passed copy (≈ K-weighting: the kick's lows count less than the claps / snips / shaker), so
  // the floor tracks LOUDNESS (LUFS) and every section sits the same distance under the voice
  const hpf = (x) => { const a = 1 - Math.exp(-TAU * 300 / SR); let y = 0; return x.map((v) => { y += a * (v - y); return v - y; }); };
  const hL = hpf(muL), hR = hpf(muR);
  for (let k = 0; k < nb; k++) { let s = 0; for (let i = k * B; i < Math.min(N, (k + 1) * B); i++) s += (hL[i] * hL[i] + hR[i] * hR[i]) / 2; e2[k] = s / B; }
  const rms = new Float32Array(nb), wb = Math.round(W / B);
  for (let k = 0; k < nb; k++) { let s = 0, n = 0; for (let j = Math.max(0, k - wb); j <= Math.min(nb - 1, k + wb); j++) { s += e2[j]; n++; } rms[k] = Math.sqrt(s / n) || 1e-9; }
  const floor = 10 ** ((M.floorDb ?? -36) / 20);
  // 70 ms attack that starts 0.16 s early (the music is already down when the first word lands, even after a loud gap), 350 ms release
  let g = 1; const aA = 1 - Math.exp(-1 / (0.07 * SR)), aR = 1 - Math.exp(-1 / (0.35 * SR));
  const look = idx(0.16);
  for (let i = 0; i < N; i++) {
    const k = Math.floor((i + look) / B), tgt = voActive[k] ? Math.min(1, floor * voDuck[k] / rms[Math.min(nb - 1, k)]) : 1;
    g += (tgt - g) * (tgt < g ? aA : aR);
    muL[i] *= g; muR[i] *= g;
  }
}

// ---- master ----
const MUSIC = Z.music ? (M.volume ?? 0.5) : 0, FX = 0.9, VO = 1.0;
const outL = new Float32Array(N), outR = new Float32Array(N);
for (let i = 0; i < N; i++) {
  outL[i] = Math.tanh((muL[i] * MUSIC + fxL[i] * FX + voL[i] * VO) * 1.1) / 1.1;
  outR[i] = Math.tanh((muR[i] * MUSIC + fxR[i] * FX + voR[i] * VO) * 1.1) / 1.1;
}
const fadeFrom = idx(TOTAL - (Z.fadeOut ?? 1.0));   // v4 (skijanje): 0.35 s (the film loops into frame 0)
for (let i = fadeFrom; i < N; i++) { const f = Math.max(0, 1 - (i - fadeFrom) / (N - fadeFrom)); outL[i] *= f; outR[i] *= f; }
function wav(file, Lc, Rc, gain = 1) {
  const pcm = Buffer.alloc(44 + N * 4);
  for (let i = 0; i < N; i++) {
    pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, Lc[i] * gain)) * 32767), 44 + i * 4);
    pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, Rc[i] * gain)) * 32767), 46 + i * 4);
  }
  pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + N * 4, 4); pcm.write("WAVE", 8); pcm.write("fmt ", 12);
  pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(2, 22); pcm.writeUInt32LE(SR, 24);
  pcm.writeUInt32LE(SR * 4, 28); pcm.writeUInt16LE(4, 32); pcm.writeUInt16LE(16, 34); pcm.write("data", 36); pcm.writeUInt32LE(N * 4, 40);
  writeFileSync(file, pcm);
}
mkdirSync(P("assets/audio"), { recursive: true });
wav(P("assets/audio/vo.wav"), voL, voR);
wav(P("assets/audio/music.wav"), muL, muR, MUSIC);
wav(P("assets/audio/fx.wav"), fxL, fxR, FX);
// loudness (v3): −14 LUFS integrated, true peak ≤ −1 dBTP. Gain to the target, then a look-ahead peak limiter at −1.5 dBFS
// (sample) catches the few peaks the gain pushes over; re-measured after.
wav(P("assets/audio/mix.wav"), outL, outR);
const sum = (txt) => (txt = txt.split("Summary:").pop(), { I: Number(/I:\s+(-?[\d.]+) LUFS/.exec(txt)?.[1]), peak: Number(/Peak:\s+(-?[\d.]+) dBFS/.exec(txt.split("True peak:").pop())?.[1]) });
const lufsOf = (f) => spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr.toString();
const LUFS = -14, TP = -1.6; // kako-radi: −1.6 in the WAV so the AAC delivery stays ≤ −1 dBTP (AAC adds ~0.5 dB of overs)
let m = sum(lufsOf(P("assets/audio/mix.wav")));
function limit(gain) {
  const thr = 10 ** (-2.2 / 20), look = idx(0.005), rel = 1 - Math.exp(-1 / (0.08 * SR));
  const need = new Float32Array(N);
  for (let i = 0; i < N; i++) { const a = Math.max(Math.abs(outL[i]), Math.abs(outR[i])) * gain; need[i] = a > thr ? thr / a : 1; }
  // min over the look-ahead window (so the gain is already down when the peak arrives), then a smooth release
  const gmin = new Float32Array(N); const dq = [];
  for (let i = N - 1; i >= 0; i--) { while (dq.length && need[dq[dq.length - 1]] >= need[i]) dq.pop(); dq.push(i); while (dq[0] > i + look) dq.shift(); gmin[i] = need[dq[0]]; }
  let g = 1;
  for (let i = 0; i < N; i++) { g = gmin[i] < g ? gmin[i] : g + (gmin[i] - g) * rel; outL[i] *= g * gain; outR[i] *= g * gain; }
}
// v7: the hook's first hit starts at sample 0 → the AAC delivery overshot to −0.1 dBTP on that hard edge; an 8 ms fade-in removes it
{ const F = idx(0.008); for (let i = 0; i < F && i < N; i++) { const g = i / F; outL[i] *= g; outR[i] *= g; } }
/* vrati-reket r12: Z.mixGains = the master gains of an earlier build, replayed pass by pass (no re-measure), so adding a line near the END
   leaves every earlier sample identical (the −14 LUFS gain is global: one more loud line moves the whole film by ~0.1 dB). Printed below. */
const mixGains = [];
for (let pass = 0; pass < (Z.mixGains ? Z.mixGains.length : 3); pass++) {
  const gain = Z.mixGains ? Z.mixGains[pass] : 10 ** ((LUFS - m.I) / 20);
  mixGains.push(gain);
  limit(gain);
  wav(P("assets/audio/mix.wav"), outL, outR);
  m = sum(lufsOf(P("assets/audio/mix.wav")));
  if (!Z.mixGains && Math.abs(m.I - LUFS) < 0.15 && m.peak <= TP) break;
}
console.log(`mix gains${Z.mixGains ? " (replayed)" : ""}: ${JSON.stringify(mixGains)}`);

/* v4 (kako-radi): per-line levels, measured on the stems: the voice line's loudness, the music under it and the effects under it
   (LUFS over the line's span) → assets/audio/levels.json + the console. "vo − music" is the margin the voice has over the music. */
{
  const rows = [];
  for (const ln of Object.values(lines)) {
    const pad = Math.max(0, (0.45 - (ln.end - ln.start)) / 2), at = `atrim=start=${Math.max(0, ln.start - pad)}:end=${ln.end + pad}`; // a line < 0.45 s: a 0.45 s window centred on it
    const v = ebur(P("assets/audio/vo.wav"), at), mu = ebur(P("assets/audio/music.wav"), at), fx = ebur(P("assets/audio/fx.wav"), at);
    rows.push({ id: ln.id, start: ln.start, end: ln.end, vo: v, music: mu, fx, margin: Math.round((v - mu) * 10) / 10, overFx: Math.round((v - fx) * 10) / 10 });
  }
  writeFileSync(P("assets/audio/levels.json"), JSON.stringify(rows, null, 1));
  console.log("per line (LUFS): " + rows.map((r) => `${r.id} vo ${r.vo.toFixed(1)} / music ${r.music.toFixed(1)} (+${r.margin}) / fx ${Number.isFinite(r.fx) ? r.fx.toFixed(1) : "—"}`).join("\n                 "));
  console.log(`voice over music: min ${Math.min(...rows.map((r) => r.margin)).toFixed(1)} dB · max ${Math.max(...rows.map((r) => r.margin)).toFixed(1)} dB`);
}

/* ======================= 4. index.html ======================= */
let html = readFileSync(P("index.html"), "utf8");
const clip = `<audio id="mix" class="clip" src="assets/audio/mix.wav" data-start="0" data-duration="${TOTAL}" data-track-index="2" data-volume="1"></audio>`;
html = html.replace(/<!-- BEGIN:timeline -->[\s\S]*<!-- END:timeline -->/, `<!-- BEGIN:timeline -->\n      ${clip}\n      <!-- END:timeline -->`);
html = html.replace(/(data-composition-id="main" data-start="0" data-duration=")[\d.]+/, `$1${TOTAL}`);
html = html.replace(/<script src="episodes\/[^"]+"><\/script>/, `<script src="${EPF}"></script>`);
writeFileSync(P("index.html"), html);

{ const a = cues.crash - 0.5, b = cues.crash + 2;
  const ev = EVENTS.filter(([t0, , , d]) => t0 + d > a && t0 < b).sort((x, y) => x[0] - y[0]);
  console.log(`sfx events crash−0.5 … crash+2 (${a.toFixed(2)}–${b.toFixed(2)} s; crash ${cues.crash}):\n` + ev.map(([t0, f, v, d]) => `  ${t0.toFixed(3)}  ${f}  vol ${(+v).toFixed(3)}  len ${d.toFixed(2)} s (t − crash ${(t0 - cues.crash).toFixed(2)})`).join("\n"));
  writeFileSync(P("assets/audio/sfx-events.json"), JSON.stringify(EVENTS.map(([t0, f, v, d]) => ({ t: r3(t0), file: f, vol: v, len: r3(d) })).sort((x, y) => x.t - y.t), null, 1)); }
console.log(`film ${TOTAL} s · ${Object.keys(lines).length} lines · ${caps.length} subtitles · mix ${m.I} LUFS, true peak ${m.peak} dBTP`);
console.log(Object.values(lines).map((l) => `${l.id} ${l.start.toFixed(2)}–${l.end.toFixed(2)}`).join("  "));
console.log("cues:", Object.entries(cues).map(([k, v]) => `${k} ${Array.isArray(v) ? `[${v.join(", ")}]` : v}`).join(" · "));
