#!/usr/bin/env node
/* Builds the film's timing and sound from config.js:

     node tools/build.mjs        (npm run build)

   1. voice   speaks every config.vo line (edge / elevenlabs), cached in assets/vo/<id>.mp3 + .json — only new or
              changed lines are spoken again (per speaker: voices[line.who]); or, in "recording" mode, cuts your
              recording(s) into lines: one take for everything, one take per speaker, or one file per line;
   2. timing  lays the lines out and writes timing.js (line + per-letter times, subtitles, the cues from config.cues);
   3. audio   mixes assets/audio/mix.wav = voice + music (ducked under the voice) + effects, at −14 LUFS (true peak ≤ −1 dBTP),
              and writes the stems vo.wav / music.wav / fx.wav next to it;
   4. html    writes the film length and the one audio clip into index.html.

   SPEED (config.speed, e.g. 1.05): the whole film runs that much faster, picture and sound together. Everything is laid
   out on the STORY clock (the voice at its natural speed, every cue and tween as written); then
     · audio: the finished mix is time-stretched once (ffmpeg atempo, pitch kept) → mix.wav is on the real clock;
     · picture: lib/kit.js K.publish() nests the story timeline in the registered one at timeScale = speed (every cue,
       tween, walk, whip, caption and the end card at once; still 30 fps, no dropped frames);
     · index.html gets the real length (story length / speed). timing.js stays on the story clock (+ speed, real).
   Works the same for TTS and for a recording (split-take lines): the voice is never sped per line. */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import path from "node:path";
import vm from "node:vm";
import { needKey } from "./env.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
const ctx = { window: {} };
vm.createContext(ctx);
// lib/cta.js (the shared end CTA) defines window.ChairoCTA, which config.js uses for its CTA lines and cues
if (existsSync(P("lib/cta.js"))) { vm.runInContext(readFileSync(P("lib/cta.js"), "utf8"), ctx); ctx.ChairoCTA = ctx.window.ChairoCTA; }
vm.runInContext(readFileSync(P("config.js"), "utf8"), ctx);
const Z = ctx.window.Z;
const SPEED = Number(Z.speed) > 0 ? Number(Z.speed) : 1;
const SR = 48000;
const r3 = (v) => Math.round(v * 1000) / 1000;
const clean = (say) => say.split("|").map((s) => s.trim()).join(" ");

/* ======================= 1. voice ======================= */
mkdirSync(P("assets/vo"), { recursive: true });
/* Per-speaker voices: a line's voice is Z.voice merged with Z.voices[line.who] (edge / elevenlabs; part of the cache
   hash, so changing a speaker's voice re-speaks only their lines). Recording mode ignores voices{}. */
const voiceOf = (line) => (Z.voice.provider === "recording" ? Z.voice : { ...Z.voice, ...((Z.voices && Z.voices[line.who]) || {}), ...(line.rate ? { rate: line.rate } : {}), ...(line.tempo ? { tempo: line.tempo } : {}) });
/* Recording mode: voice.file + voice.words = one take with every speaker in script order (film keeps its pauses), or
   voice.files = { <who>: { file, words }, … } = one take per speaker (lines cut out of each, laid out with gap), or
   voice.lines = "snimak/tts/{id}.mp3" = one file per line (trimmed to its speech, laid out with gap). */
/* A line with its own file (line.file, e.g. the shared CTA voice in assets/vo/cta/, see lib/cta.js) is never spoken:
   it is placed from that file in every voice mode (fileLine below). If the file doesn't exist yet (the DM CTA has no
   recording), TTS modes speak a stand-in for it and say so; recording modes stop. */
const hasFile = (line) => line.file && existsSync(P(line.file));
for (const line of Z.voice.provider === "recording" ? [] : Z.vo) {
  if (hasFile(line)) continue;
  if (line.file) process.stdout.write(`${line.id}: ${line.file} not recorded yet → stand-in voice\n`);
  // line.speak (TTS stand-in only): what the voice says when it differs from the caption text (od-kupatila: "Chairo" is
  // said "Čero"). Keep every word before the respelled one identical, so caption/cue letter indexes still line up.
  const text = clean(line.speak ?? line.say);
  const V = voiceOf(line);
  const { tempo: _t, ...voiceKey } = V; // tempo is applied afterwards, so changing it does not re-speak
  const hash = createHash("sha1").update(JSON.stringify([voiceKey, text])).digest("hex").slice(0, 12);
  const jf = P("assets/vo", `${line.id}.json`), mf = P("assets/vo", `${line.id}.mp3`);
  if (existsSync(jf) && existsSync(mf) && JSON.parse(readFileSync(jf, "utf8")).hash === hash) continue;
  process.stdout.write(`speaking ${line.id} (${line.who || "voice"} · ${V.id}): ${text}\n`);
  if (V.provider === "edge") {
    const py = process.env.PYTHON || "python3";
    const r = spawnSync(py, [P("tools/tts.py"), V.id, V.rate || "+0%", mf, jf, text], { encoding: "utf8" });
    if (r.status !== 0) throw new Error(`${line.id}: edge-tts failed (pip3 install edge-tts?)\n${r.stderr}`);
    const j = JSON.parse(readFileSync(jf, "utf8"));
    writeFileSync(jf, JSON.stringify({ hash, text, alignment: j.alignment }));
  } else if (V.provider === "elevenlabs") {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${V.id}/with-timestamps?output_format=mp3_44100_128`, {
      method: "POST", headers: { "xi-api-key": needKey(), "Content-Type": "application/json" },
      body: JSON.stringify({ text, model_id: V.model, language_code: V.language, voice_settings: V.settings }),
    });
    const j = await r.json();
    if (!j.audio_base64) throw new Error(`${line.id}: ElevenLabs ${r.status} ${JSON.stringify(j).slice(0, 300)}`);
    writeFileSync(mf, Buffer.from(j.audio_base64, "base64"));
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
function alignTake(vlines, wordsFile, label) {
  const wj = JSON.parse(readFileSync(P(wordsFile), "utf8"));
  const words = (Array.isArray(wj) ? wj : wj.words).filter((w) => !w.type || w.type === "word");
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
function speechFrames(a) {
  const F = 480, nf = Math.ceil(a.n / F), on = new Uint8Array(nf), thr = 10 ** (-38 / 20);
  for (let f = 0; f < nf; f++) { let pk = 0; for (let i = f * F; i < Math.min(a.n, (f + 1) * F); i++) pk = Math.max(pk, Math.abs(a.L[i]), Math.abs(a.R[i])); on[f] = pk > thr ? 1 : 0; }
  // close tiny gaps (< 60 ms, inside words) and drop tiny blips (< 40 ms, clicks)
  for (let f = 0; f < nf;) { if (on[f]) { f++; continue; } let g = f; while (g < nf && !on[g]) g++; if (f > 0 && g < nf && g - f < 6) on.fill(1, f, g); f = g; }
  for (let f = 0; f < nf;) { if (!on[f]) { f++; continue; } let g = f; while (g < nf && on[g]) g++; if (g - f < 4) on.fill(0, f, g); f = g; }
  return on;
}
/* config.squeeze = { thr, maxPause, keep, head, tail } (TTS lines): no waiting inside or around a line.
   Trims the line to its real signal (first/last 10 ms frame with a peak over thr dBFS, minus head / plus tail), and every
   silent run inside it longer than maxPause (a sentence break or comma) is cut down to `keep` s: the middle of the
   silence is removed, with 6 ms fades on both sides of the seam (only silence is cut, never a word). Letter times move
   with the audio. */
function squeeze(line, a, st, o) {
  const F = 480, nf = Math.ceil(a.n / F), thr = 10 ** ((o.thr ?? -40) / 20), on = new Uint8Array(nf);
  for (let f = 0; f < nf; f++) { let pk = 0; for (let i = f * F; i < Math.min(a.n, (f + 1) * F); i++) pk = Math.max(pk, Math.abs(a.L[i]), Math.abs(a.R[i])); on[f] = pk > thr ? 1 : 0; }
  let f0 = 0; while (f0 < nf && !on[f0]) f0++;
  let f1 = nf - 1; while (f1 > f0 && !on[f1]) f1--;
  const cuts = []; // [from, to) in samples, removed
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
    for (let i = r; i < x; i++, w++) {
      const env = Math.min(1, r > 0 ? (i - r) / FD : 1, x < a.n ? (x - i) / FD : 1);
      L[w] = a.L[i] * env; R[w] = a.R[i] * env;
    }
    r = y;
  }
  // preko-puta fix: compare against the ORIGINAL time (the old loop compared an already-shifted time with the next cut's
  // original edges, so after two cuts the words behind the second one collapsed onto its seam: captions landed late)
  const map = (t) => { const s0 = t * SR; let s = s0; for (const [x, y] of cuts) { if (s0 >= y) s -= y - x; else if (s0 > x) s -= s0 - x; } return s / SR; };
  const trim0 = Math.max(0, map(f0 / 100) - (o.head ?? 0.02)), trim1 = Math.min(keepN / SR, map((f1 + 1) / 100) + (o.tail ?? 0.05));
  if (cuts.length) process.stdout.write(`${line.id}: squeezed ${cuts.map(([x, y]) => `${(x / SR).toFixed(2)}s −${((y - x) / SR).toFixed(2)}`).join(", ")}\n`);
  return { audio: { L, R, n: keepN, dur: keepN / SR }, st: st.map(map), trim0, trim1 };
}
/* One line from one file, trimmed to its speech and laid out on the film clock after the previous line (gap), or joined on.
   Used by the per-line layout (c3) and, in every mode, by lines that bring their own file (line.file). */
const fileThr = 10 ** (-50 / 20);
let prevLine = null;
function fileLine(line, tempoDefault) {
    const file = line.file ?? Z.voice.lines.replaceAll("{id}", line.id);
    const wfile = line.file ? line.file.replace(/\.[^.]+$/, ".json") : Z.voice.words ? Z.voice.words.replaceAll("{id}", line.id) : file.replace(/\.[^.]+$/, ".json");
    if (!existsSync(P(file))) throw new Error(`${line.id}: missing ${file}`);
    if (!existsSync(P(wfile))) throw new Error(`${line.id}: missing ${wfile} (node tools/transcribe.mjs ${file})`);
    const tempo = line.tempo ?? tempoDefault ?? 1;
    let audio = decode(P(file), tempo !== 1 ? `atempo=${tempo}` : null);
    const thr = fileThr, loud = (i) => Math.abs(audio.L[i]) > thr || Math.abs(audio.R[i]) > thr;
    // line.from / line.to (seconds in the file, before tempo): skip a breath the take opens or ends with
    let i0 = Math.round(((line.from ?? 0) / tempo) * SR); while (i0 < audio.n && !loud(i0)) i0++;
    let i1 = Math.min(audio.n, Math.round(((line.to ?? Infinity) / tempo) * SR)) - 1; while (i1 > i0 && !loud(i1)) i1--;
    const [x0] = alignTake([line], wfile, file);
    const x = { ...x0, s0: x0.s0 / tempo, e1: x0.e1 / tempo, times: x0.times.map((v) => v / tempo) };
    let head = line.head ?? 0.015, tail = line.tail ?? 0.06;
    const pj = line.join ? lines[prevLine?.id] : null;
    if (line.join && (!pj || pj.file !== file)) throw new Error(`${line.id}: join needs the previous line on the same file`);
    let trim0 = pj ? pj.trim1 : Math.max(0, i0 / SR - head), trim1 = Math.min(audio.dur, (i1 + 1) / SR + tail);
    // config.squeeze on a recording line (not on joins / own-file CTA lines): trim to the signal and cut long pauses
    // inside the line down to `keep`, exactly as for TTS lines (squeeze() above); letter times move with the audio
    if (Z.squeeze && !line.file && !line.join && !pj) {
      const sq = squeeze(line, audio, x.times, Z.squeeze);
      audio = sq.audio; x.times = sq.st; trim0 = sq.trim0; trim1 = sq.trim1; head = Z.squeeze.head ?? 0.02;
    }
    t += pj ? 0 : (line.gap ?? 0.3);
    const start = pj ? pj.endExact : t;
    t = start + (trim1 - trim0);
    if (pj) pj.fadeOut = 0;
    lines[line.id] = { id: line.id, start: r3(start), end: r3(t), endExact: t, file, text: x.text, times: x.times.map((v) => r3(start + Math.max(0, v - trim0))),
      trim0, trim1, audio, fadeIn: pj ? 0 : Math.max(0.003, Math.min(0.008, head)), fadeOut: 0.05, joinOf: pj ? pj.id : null };
    prevLine = line;
    process.stdout.write(`${line.id.padEnd(5)} ${(line.who || "").padEnd(6)} file ${trim0.toFixed(3)}–${trim1.toFixed(3)} (speech ${(i0 / SR).toFixed(3)}–${((i1 + 1) / SR).toFixed(3)}, words ${x.s0.toFixed(2)}–${x.e1.toFixed(2)}) → film ${start.toFixed(2)}–${t.toFixed(2)}${tempo !== 1 ? ` ×${tempo}` : ""}  ${x.text}\n`);
}
if (Z.voice.provider === "recording" && Z.voice.lines) {
  /* One file per line (e.g. ElevenLabs v3 takes made by hand): voice.lines = "snimak/tts/{id}.mp3" ({id} = line id), words
     next to each file as <same name>.json (node tools/transcribe.mjs <file>; or voice.words = "snimak/tts/{id}.json").
     Each file is trimmed to its speech: first/last sample over −50 dBFS (TTS files have a clean −100 dB floor, so this is
     the voice itself), + a short head/tail (line.head / line.tail override) and fades so cuts don't click. Lines are then
     laid out on the film's clock with config gap, like TTS. voice.tempo (a number, or { <who>: number }) / line.tempo speeds a
     file up after the fact (ffmpeg atempo, pitch kept); its word times are scaled to match. */
  /* line.file = this line's own take (instead of the {id} pattern). line.join = true: the line is the next stretch of the
     PREVIOUS line's take (same file): it starts exactly where that line's audio ends (gap ignored), no fades at the seam and
     one shared level, so the two read as one uninterrupted take (set the previous line's to + tail: 0 at a pause). */
  const vt = Z.voice.tempo;
  for (const line of Z.vo) fileLine(line, typeof vt === "object" ? vt[line.who] : vt);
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
    const vl = Z.vo.filter((l) => l.who === who && !l.file);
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
    if (line.file) { fileLine(line); continue; }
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
  const al = alignTake(Z.vo.filter((l) => !l.file), Z.voice.words, "the recording");
  al.forEach((x, li) => {
    const prevEnd = li ? al[li - 1].e1 : 0, nextStart = li + 1 < al.length ? al[li + 1].s0 : rec.dur;
    const trim0 = Math.max(t, li ? (prevEnd + x.s0) / 2 : 0, x.s0 - 0.12), trim1 = Math.min(rec.dur, Math.max(nextStart - 0.02, x.e1), x.e1 + 0.22);
    lines[x.line.id] = { id: x.line.id, start: r3(trim0), end: r3(trim1), text: x.text, times: x.times.map(r3), trim0, trim1, audio: rec };
    t = trim1;
  });
  for (const line of Z.vo) if (line.file) fileLine(line); // own-file lines (CTA) go after the take
} else for (const line of Z.vo) {
  if (hasFile(line)) { fileLine(line); continue; }
  const meta = JSON.parse(readFileSync(P("assets/vo", `${line.id}.json`), "utf8"));
  const al = meta.alignment, chars = al.characters;
  const tempo = voiceOf(line).tempo || 1;
  let audio = decode(P("assets/vo", `${line.id}.mp3`), tempo !== 1 ? `atempo=${tempo}` : null);
  let st = al.character_start_times_seconds.map((x) => x / tempo), en = al.character_end_times_seconds.map((x) => x / tempo);
  const first = chars.findIndex((c) => c.trim() !== "");
  let last = chars.length - 1; while (last > 0 && chars[last].trim() === "") last--;
  let trim0 = Math.max(0, st[first] - 0.06), trim1 = Math.min(audio.dur, en[last] + 0.22);
  if (Z.squeeze) ({ audio, st, trim0, trim1 } = squeeze(line, audio, st, Z.squeeze));
  // line.at: start the line at this film second (a reference slot), never before the previous line ends + 0.08 s
  t = line.at != null ? Math.max(t + 0.08, line.at) : t + (line.gap ?? 0.3);
  const start = t;
  t = start + (trim1 - trim0);
  // the cache is keyed on the clean text, the times index into the same string
  lines[line.id] = { id: line.id, start: r3(start), end: r3(t), text: line.speak ? clean(line.say) : meta.text, times: st.map((x) => r3(start + x - trim0)), trim0, trim1, audio };
}
let TOTAL = r3(t + (Z.endHold ?? 0) + (Z.endSeconds ?? 0));
if (Z.maxLength && TOTAL > Z.maxLength) throw new Error(`film is ${TOTAL} s, over the ${Z.maxLength} s limit: cut a line, shorten gaps, or raise voice.tempo`);
const L = {
  endHold: Z.endHold,
  s: (id) => { if (!lines[id]) throw new Error(`no vo line "${id}"`); return lines[id].start; },
  e: (id) => { if (!lines[id]) throw new Error(`no vo line "${id}"`); return lines[id].end; },
  w: (id, word) => {
    const ln = lines[id]; if (!ln) throw new Error(`no vo line "${id}"`);
    const i = ln.text.indexOf(word);
    if (i < 0) throw new Error(`cue word "${word}" is not in ${id}: ${ln.text}`);
    return ln.times[i];
  },
};
const cues = Z.cues(L);
for (const [k, v] of Object.entries(cues)) cues[k] = Array.isArray(v) ? v.map(r3) : r3(v);
// a cue named filmEnd (lib/cta.js sets it: the brand close's last frame) sets the film length instead of endHold + endSeconds
if (cues.filmEnd != null) {
  TOTAL = r3(Math.max(cues.filmEnd, t + 0.3));
  if (Z.maxLength && TOTAL > Z.maxLength) throw new Error(`film is ${TOTAL} s, over the ${Z.maxLength} s limit: cut a line, shorten gaps, or raise voice.tempo`);
}

// subtitles: one chunk per "|" part, from its first spoken letter to the next chunk
const caps = [];
Z.vo.forEach((line, li) => {
  if (line.noCap) return;
  const ln = lines[line.id], parts = line.say.split("|").map((s) => s.trim());
  const shown = (line.cap || line.say).split("|").map((s) => s.trim());
  const next = Z.vo[li + 1] ? lines[Z.vo[li + 1].id].start : TOTAL;
  let off = 0;
  const starts = parts.map((p) => { const i = off; off += p.length + 1; let k = i; while (k < ln.text.length && /[\s…„“"—]/.test(ln.text[k])) k++; return ln.times[Math.min(k, ln.times.length - 1)]; });
  parts.forEach((_, k) => {
    const a = k ? starts[k] - 0.06 : Math.max(ln.start - 0.12, 0);
    const b = k + 1 < parts.length ? starts[k + 1] - 0.08 : Math.min(ln.end + 0.45, next - 0.1);
    caps.push([r3(a), r3(b), shown[k] ?? parts[k]]);
  });
});
const REAL = r3(TOTAL / SPEED); // the film's real length (what index.html and mix.wav run on)
const timing = {
  total: TOTAL, speed: SPEED, real: REAL,
  lines: Object.fromEntries(Object.values(lines).map((l) => [l.id, { start: l.start, end: l.end, text: l.text, times: l.times }])),
  cues, caps,
};
writeFileSync(P("timing.js"), `/* GENERATED by tools/build.mjs from config.js + the voice timing. Do not edit. */\nwindow.Z.T = ${JSON.stringify(timing)};\n`);

/* ======================= 3. audio ======================= */
let N = Math.ceil((TOTAL + 0.05) * SR);
const idx = (s) => Math.round(s * SR);
const buf = () => [new Float32Array(N), new Float32Array(N)];
const [voL, voR] = buf(), [fxL, fxR] = buf(), [muL, muR] = buf(), [rvL, rvR] = buf();
const F1 = 1 / 30; // a sound lands one frame after its picture

// ---- voice: each line trimmed, levelled to the same speech RMS, 10 ms fades ----
const TARGET_RMS = 10 ** (-19 / 20);
const voActive = new Uint8Array(Math.ceil(N / 480) + 1); // 10 ms blocks with speech (for ducking)
const voDuck = new Float32Array(Math.ceil(N / 480) + 1); // per-block duck dB from line.duck (0 = global)
// joined lines (line.join) share one level (measured over the whole group) and sit sample-exact after each other
// voice.oneLevel: every line cut from the same take shares ONE gain (measured over all of them), so the take keeps its
// own dynamics instead of each line being levelled on its own (lines with their own file keep their own level)
const grp = (ln) => (ln.joinOf ? grp(lines[ln.joinOf]) : Z.voice.oneLevel && !Z.vo.find((l) => l.id === ln.id)?.file ? "take" : ln.id), gss = {}, gcnt = {}, endAt = {};
for (const ln of Object.values(lines)) {
  const a = ln.audio, i0 = idx(ln.trim0), i1 = idx(ln.trim1), G = grp(ln);
  for (let i = i0; i < i1; i++) { const v = (a.L[i] + a.R[i]) / 2; if (Math.abs(v) > 0.02) { gss[G] = (gss[G] || 0) + v * v; gcnt[G] = (gcnt[G] || 0) + 1; } }
}
for (const ln of Object.values(lines)) {
  const a = ln.audio, i0 = idx(ln.trim0), i1 = idx(ln.trim1), n = i1 - i0, G = grp(ln);
  const g = gcnt[G] ? TARGET_RMS / Math.sqrt(gss[G] / gcnt[G]) : 1;
  const o = ln.joinOf ? endAt[ln.joinOf] : idx(ln.start), fi = idx(ln.fadeIn ?? 0.01), fo = idx(ln.fadeOut ?? 0.01);
  endAt[ln.id] = o + n;
  for (let k = 0; k < n && o + k < N; k++) {
    const env = Math.min(1, fi ? k / fi : 1, fo ? (n - k) / fo : 1);
    voL[o + k] += a.L[i0 + k] * g * env; voR[o + k] += a.R[i0 + k] * g * env;
  }
  // line.duck (dB, e.g. -14): a deeper music dip under this one line (default: the global -7 dB below)
  const dk = Z.vo.find((l) => l.id === ln.id)?.duck;
  for (let b = Math.floor(o / 480); b <= Math.floor((o + n) / 480); b++) { voActive[b] = 1; if (dk != null) voDuck[b] = dk; }
}

// ---- effects ----
const sfxCache = {};
function place(file, at, vol, maxDur = Infinity, fadeOut = 0.05, bufL = fxL, bufR = fxR, loop = false) {
  const a = (sfxCache[file] ??= decode(P(file.includes("/") ? file : `assets/sfx/${file}`)));
  const o = idx(at), n = loop ? idx(maxDur) : Math.min(a.n, idx(maxDur)), fo = idx(fadeOut), fi = idx(loop ? 0.3 : 0.004);
  for (let k = 0; k < n; k++) {
    const i = o + k; if (i < 0) continue; if (i >= N) break;
    const env = Math.min(1, k / fi, (n - k) / Math.max(1, fo)), s = k % a.n;
    bufL[i] += a.L[s] * vol * env; bufR[i] += a.R[s] * vol * env;
  }
}
const cueT = (c) => { const v = typeof c === "number" ? c : cues[c]; if (!Number.isFinite(v)) throw new Error(`unknown cue "${c}"`); return v; };
for (const [cue, file, off, vol, peak, maxDur] of Z.sfx || []) place(file, cueT(cue) + off - peak + F1, vol, maxDur ?? Infinity, maxDur ? 0.3 : 0.05); // maxDur: cut a long file with a soft 0.3 s tail
for (const [list, file, vol, peak] of Z.sfxLists || []) {
  if (!Array.isArray(cues[list])) throw new Error(`sfxLists: cue "${list}" is not a list`);
  cues[list].forEach((tt) => place(file, tt - peak + F1, vol));
}
for (const [file, a, b, vol] of Z.ambience || []) place(file, cueT(a), vol, cueT(b) - cueT(a), 0.4, fxL, fxR, true);

// ---- music ----
const TAU = Math.PI * 2;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
let seed = 7310; // seeded, so every build sounds the same
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let q = Math.imul(seed ^ (seed >>> 15), 1 | seed); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
function add(t0, dur, fn, gain = 1, pan = 0, send = 0) {
  const i0 = Math.max(0, idx(t0)), i1 = Math.min(N, idx(t0 + dur));
  const gl = gain * Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr = gain * Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2;
  for (let i = i0; i < i1; i++) {
    const v = fn((i - idx(t0)) / SR, i / SR);
    muL[i] += v * gl; muR[i] += v * gr;
    if (send) { rvL[i] += v * gl * send; rvR[i] += v * gr * send; }
  }
}
const lp = () => { let y = 0; return (x, fc) => { const a = 1 - Math.exp(-TAU * fc / SR); y += a * (x - y); return y; }; };
function kick(t0, g = 1) { const f = lp(); add(t0, 0.5, (q) => f(Math.sin(TAU * (48 * q + 80 * (1 - Math.exp(-q * 22)) / 22)) * Math.exp(-q * 6.5) + 0.15 * rnd() * Math.exp(-q * 220), 2200), 0.8 * g); }
function snare(t0, g = 1) { const f = lp(), h = lp(); add(t0, 0.35, (q) => { const n = rnd(), b = f(n, 3600) - h(f(n, 3600), 900); return b * Math.exp(-q * 17) * 1.3 + 0.45 * Math.sin(TAU * 185 * q) * Math.exp(-q * 28); }, 0.3 * g, -0.08, 0.3); }
function hat(t0, g = 1) { let prev = 0; const f = lp(); add(t0, 0.07, (q) => { const n = rnd(); const v = n - prev; prev = n; return f(v, 7000) * Math.exp(-q * 60); }, 0.16 * g, 0.28, 0.06); }
const wow = (T) => 1 + 0.003 * Math.sin(TAU * 0.55 * T);
function keys(t0, dur, notes, g = 1, bright = 1) {
  notes.forEach((m, j) => {
    const fr = hz(m), f = lp(); let ph = 0;
    add(t0, dur + 0.5, (q, T) => {
      ph += fr * wow(T) / SR;
      const I = (0.25 + 1.2 * Math.exp(-q * 5)) * bright;
      const env = Math.min(1, q / 0.006) * Math.exp(-q * 1.3) * (q > dur ? Math.exp(-(q - dur) * 12) : 1);
      return f(Math.sin(TAU * ph + I * Math.sin(TAU * ph)), 2400 * bright) * env;
    }, 0.07 * g, (notes.length > 1 ? j / (notes.length - 1) - 0.5 : 0.15) * 0.5, 0.35);
  });
}
function bass(t0, dur, midi, g = 1) {
  const fr = hz(midi), f = lp();
  add(t0, dur + 0.08, (q) => { const env = Math.min(1, q / 0.01) * Math.exp(-q * 1.6) * (q > dur ? Math.exp(-(q - dur) * 40) : 1); return Math.tanh(1.5 * f(Math.sin(TAU * fr * q) + 0.3 * Math.sin(TAU * fr * 2 * q), 600)) * env; }, 0.45 * g);
}
function pad(t0, dur, notes, cut, g = 1, att = 0.6, rel = 1.0) {
  notes.forEach((m, j) => [-0.06, 0.06].forEach((det, k) => {
    const f = lp(), f2 = lp(), fr = hz(m + det), ph0 = (j * 0.37 + k * 0.5) % 1;
    add(t0, dur + rel, (q) => { const env = Math.min(1, q / att) * (q > dur ? Math.exp(-(q - dur) * 5 / rel) : 1); const s = 2 * ((fr * q + ph0) % 1) - 1; return f2(f(s, cut), cut) * env; }, 0.04 * g, k ? 0.4 : -0.4, 0.5);
  }));
}
function bell(t0, midi, g = 1, pan = 0) {
  const fr = hz(midi);
  add(t0, 3, (q) => Math.sin(TAU * fr * q + 2 * Math.exp(-q * 4) * Math.sin(TAU * fr * 3.5 * q)) * Math.exp(-q * 1.6) * Math.min(1, q / 0.003), 0.09 * g, pan, 0.6);
}
const M = Z.music || {};
function crash(t0, g = 1) { let prev = 0; const f = lp(); add(t0, 1.8, (q) => { const n = rnd(); const v = n - prev; prev = n; return f(v, 9000) * Math.exp(-q * 2.6) * Math.min(1, q / 0.002); }, 0.13 * g, 0.15, 0.4); }
function clap(t0, g = 1) { const f = lp(), h = lp(); add(t0, 0.22, (q) => { const n = rnd(), bp = f(n, 2600) - h(f(n, 2600), 800); const e = q < 0.03 ? (Math.exp(-((q % 0.011) * 260))) : Math.exp(-(q - 0.03) * 22); return bp * e * 1.6; }, 0.2 * g, 0.1, 0.35); }
function tom(t0, midi, g = 1) { const fr = hz(midi); let ph = 0; add(t0, 0.4, (q) => { ph += fr * (1 + 0.6 * Math.exp(-q * 30)) / SR; return Math.sin(TAU * ph) * Math.exp(-q * 9) * Math.min(1, q / 0.002); }, 0.32 * g, -0.15, 0.25); }
if (M.synth && M.western) {
  /* dvoboj: the music tells the story.
     HOOK (0 → brk): a tense, driving A-minor pulse (kick, 8th bass, 16th hats), cut dead by the toll.
     THE BREAK (brk → back): the western. No drums: a low drone, a twangy guitar (Karplus-Strong), a whistled phrase with
       vibrato, a slow clip-clop that speeds up over the hands, a strum + crack on the draw.
     THE FIXES (back → whip8): a galloping "boom-chicka" groove (bass root/fifth, snare on 2 + 4, shaker), busier with every
       fix (whip4, whip5), a crash + tom fill on the re-hook (whip7).
     THE APP (whip8 → whistle): a clean, confident C-major lift with a bell hook.
     PAYOFF (whistle): the groove falls away, the whistle plays ONE soft last note over a held chord; a light bed + bells
       under the CTA, a closing hit at musicFin. */
  const B = 60 / (M.bpm || 120);
  // a whistle: sine + 2nd harmonic whisper, delayed vibrato, breath noise, optional glide up from a semitone below
  function whistle(t0, dur, midi, g = 1, glide = 0.06) {
    const f0 = hz(midi), fl = hz(midi - 1), hpf = lp(), nf = lp(); let ph = 0;
    add(t0, dur + 0.35, (q) => {
      const vib = 1 + 0.012 * Math.min(1, Math.max(0, (q - 0.12) / 0.25)) * Math.sin(TAU * 5.6 * q);
      const fr = (q < glide ? fl + (f0 - fl) * (q / glide) : f0) * vib;
      ph += fr / SR;
      const env = Math.min(1, q / 0.045) * (q > dur ? Math.exp(-(q - dur) * 14) : 1) * (0.85 + 0.15 * Math.exp(-q * 3));
      const n = rnd(); const br = (n - hpf(n, 2500)) * 0.05;
      return (Math.sin(TAU * ph) + 0.05 * Math.sin(2 * TAU * ph) + nf(br, 6000)) * env;
    }, 0.16 * g, 0.05, 0.55);
  }
  // a plucked, twangy guitar string (Karplus-Strong), slightly bright, big reverb send
  function twang(t0, midi, g = 1, dur = 2.2, pan = -0.2) {
    const fr = hz(midi), D = Math.max(2, Math.round(SR / fr)), buf = new Float32Array(D);
    for (let i = 0; i < D; i++) buf[i] = rnd() * (i < D / 2 ? 1 : 0.6);
    let k = 0, prev = 0;
    add(t0, dur, (q) => {
      const v = buf[k]; const nxt = buf[(k + 1) % D];
      const avg = 0.5 * (v + nxt) * 0.996; buf[k] = avg; k = (k + 1) % D;
      const o = v + 0.35 * (v - prev); prev = v;
      return o * Math.min(1, q / 0.002) * (q > dur - 0.2 ? (dur - q) / 0.2 : 1);
    }, 0.42 * g, pan, 0.6);
  }
  const strum = (t0, notes, g = 1) => notes.forEach((m, i) => twang(t0 + i * 0.018, m, g * 0.7, 1.6, -0.4 + i * 0.15));
  // a clip-clop (two wood clicks), a shaker
  function clop(t0, g = 1, hi = 0) { const fr = hi ? 1250 : 900; add(t0, 0.09, (q) => (Math.sin(TAU * fr * q) + 0.5 * Math.sin(TAU * fr * 1.6 * q)) * Math.exp(-q * 70), 0.22 * g, hi ? 0.2 : -0.2, 0.25); }
  function shaker(t0, g = 1) { let prev = 0; const f = lp(); add(t0, 0.09, (q) => { const n = rnd(); const v = n - prev; prev = n; return f(v, 9000) * Math.min(1, q / 0.02) * Math.exp(-q * 40); }, 0.12 * g, -0.25, 0.05); }
  const tB = cues.brk, tBack = cues.back, t8 = cues.whip8, tW = cues.whistle;
  // 1. HOOK: tense pulse in A minor
  for (let b = 0; b * B < tB - 0.02; b++) {
    const tt = b * B, pos = b % 4;
    kick(tt, pos === 0 ? 1 : 0.8);
    [0, 0.5].forEach((o) => tt + o * B < tB && bass(tt + o * B, B * 0.4, 33 + (o ? 12 : 0), 0.8));
    [0, 0.25, 0.5, 0.75].forEach((o, i) => tt + o * B < tB && hat(tt + o * B, i % 2 ? 0.35 : 0.8));
    if (pos === 1 || pos === 3) snare(tt, 0.7);
    if (pos === 0) keys(tt, B * 0.9, [57, 60, 64], 0.7, 1.2);
  }
  // 2. THE BREAK: the western (synth) — or, with music.shootout, the owner's song plays the whole shootout (added below)
  if (!M.shootout) {
  pad(tB, tBack - tB + 0.3, [45, 52, 57], 700, 0.9, 0.3, 0.8);
  bass(tB, tBack - tB, 33, 0.5);
  twang(tB + 0.08, 40, 1.1, 2.4); twang(tB + 0.08, 45, 0.8, 2.4, 0.1);
  const ph1 = [[0.55, 0.45, 76], [1.02, 0.28, 81], [1.32, 0.18, 79], [1.52, 0.55, 76]];
  ph1.forEach(([o, d, m]) => tB + o < cues.eyes + 0.05 && whistle(tB + o, d, m, 1));
  const te = cues.eyes;
  [[0.05, 0.22, 72], [0.3, 0.22, 74], [0.55, 0.42, 76]].forEach(([o, d, m]) => whistle(te + o, d, m, 0.9));
  twang(te, 40, 0.8, 1.2); twang(te + 0.5, 47, 0.7, 1.2, 0.2);
  // the clip-clop: slow over the eyes, speeding up over the hands (tension), a tremolo twang on the hands
  for (let t = te + 0.1, step = 0.3; t < cues.draw - 0.04; t += step, step = Math.max(0.1, step * 0.86)) clop(t, 0.9, Math.round((t - te) / 0.1) % 2);
  for (let t = cues.hands; t < cues.draw - 0.05; t += 0.07) twang(t, 52, 0.28, 0.2, 0.3);
  strum(cues.draw, [40, 47, 52, 55, 59, 64], 1.1); kick(cues.draw, 1.1); crash(cues.draw, 0.8);
      // the aim: a held tremolo chord and a heartbeat until the cut (the gunshot itself is a sfx on cues.shot)
      for (let t = cues.aim + 0.1; t < cues.back - 0.04; t += 0.065) twang(t, 57, 0.22, 0.16, 0.25);
      [0, 0.42, 0.84].forEach((o) => cues.aim + o < cues.back - 0.1 && kick(cues.aim + o, 0.55));
  }
  // 3. THE FIXES: the gallop, from the slide back to the app
  const BUSY = ["whip4", "whip5", "whip7"].map((k) => cues[k]);
  const lvl = (t) => 1 + BUSY.filter((x) => t >= x - B * 0.25).length;
  const CH = [[45, [57, 60, 64]], [43, [55, 59, 62]], [41, [53, 57, 60]], [40, [52, 56, 59]]]; // Am G F E
  const g0 = tBack + 0.02, nG = Math.floor((t8 - g0) / B);
  for (let b = 0; b < nG; b++) {
    const tt = g0 + b * B, bar = Math.floor(b / 4), pos = b % 4, [root, notes] = CH[bar % 4], L = lvl(tt);
    bass(tt, B * 0.35, root - 12, 0.9);                              // boom
    keys(tt + B * 0.5, B * 0.15, notes, 0.45, 1.3);                   // chicka (on the and)
    if (pos === 1 || pos === 3) { bass(tt, B * 0.3, root - 5, 0.7); snare(tt, 0.85 + 0.05 * L); if (L >= 3) clap(tt, 0.6); }
    kick(tt, pos === 0 ? 1 : 0.75);
    shaker(tt + B * 0.5, 0.9); shaker(tt + B * 0.75, 0.6); if (L >= 2) { shaker(tt + B * 0.25, 0.5); hat(tt + B * 0.5, 0.5); }
    if (pos === 0) twang(tt, root, 0.45 + 0.08 * L, 0.9);
    if (L >= 3 && (pos === 1 || pos === 3)) twang(tt + B * 0.5, root + 12, 0.35, 0.5, 0.3);
    if (L >= 4 && pos === 0 && bar % 2 === 0) crash(tt, 0.5);
  }
  crash(cues.whip7 + 0.17, 0.9); [50, 47, 45, 43].forEach((m, i) => tom(cues.whip7 - 0.2 + i * 0.06, m, 0.7));
  // 4. THE APP: the lift in C major
  const SOL = [[36, [48, 52, 55, 60, 64]], [43, [55, 59, 62, 67]], [45, [57, 60, 64, 69]], [41, [53, 57, 60, 65]]];
  kick(t8 + 0.17, 1.1); crash(t8 + 0.17, 0.7);
  const nS = Math.floor((tW - 0.2 - t8) / B);
  for (let b = 0; b < nS; b++) {
    const tt = t8 + 0.17 + b * B, bar = Math.floor(b / 4), pos = b % 4, [root, notes] = SOL[bar % 4];
    if (pos === 0) { keys(tt, B * 1.6, notes, 1, 1.2); bass(tt, B * 1.4, root); kick(tt); }
    if (pos === 2) { keys(tt + B * 0.5, B * 1.1, notes.slice(1), 0.7, 1.2); bass(tt + B * 0.5, B * 0.8, root + 7, 0.8); kick(tt, 0.85); }
    if (pos === 1 || pos === 3) { snare(tt); clap(tt, 0.5); }
    hat(tt, 0.8); hat(tt + B * 0.5, 0.5); shaker(tt + B * 0.25, 0.5); shaker(tt + B * 0.75, 0.5);
    const HOOK = [[0, 76], [1, 79], [1.5, 81], [2.5, 79], [3, 76]];
    if (bar % 2 === 1 && pos === 0) HOOK.forEach(([o, m]) => bell(tt + o * B, m, 0.5, 0.25));
  }
  // 5. PAYOFF: the groove falls away; ONE soft last whistle note over a held chord, a soft low twang under it
  pad(tW - 0.1, 1.9, [48, 52, 55, 60], 900, 1.0, 0.25, 1.0);
  bass(tW - 0.1, 1.6, 36, 0.5);
  twang(tW, 40, 0.5, 1.8);
  whistle(tW + 0.1, 1.15, 76, 0.75, 0.12);
  // under the CTA: a light pulse + bells, then the closing hit
  const tC = cues.card, tF = cues.musicFin;
  for (let tt = tC - 0.2; tt < tF - 0.05; tt += B) { kick(tt, 0.6); hat(tt + B * 0.5, 0.5); shaker(tt + B * 0.25, 0.4); bass(tt, B * 0.4, 36, 0.6); }
  [64, 67, 72, 76].forEach((m, i) => bell(tC + 0.1 + i * 0.09, m + 12, 0.5, (i - 1.5) * 0.25));
  const ring = Math.max(0.6, TOTAL - tF - 0.05);
  kick(tF, 1.1); crash(tF, 0.9); keys(tF, Math.min(ring, 1.5), [48, 52, 55, 60, 64], 1, 1.2);
  pad(tF + 0.02, Math.max(0.3, ring - 0.6), [48, 52, 55, 60, 64], 1300, 1.0, 0.02, 0.6); bass(tF, Math.min(ring, 1.3), 36, 0.9);
  if (M.shootout) {
    // the song from its start at brk to the cut back to the shop (cues.back), 20 ms in, 0.25 s out
    const S0 = M.shootout, a = decode(P(S0.file)), i0 = idx(cues.brk), i1 = idx(cues.back + 0.25), skip = Math.round((S0.from || 0) * SR);
    const fi = Math.round(0.02 * SR), fo = Math.round(0.25 * SR);
    for (let i = i0; i < Math.min(N, i1); i++) {
      const k = i - i0 + skip; if (k >= a.n) break;
      const env = Math.min(1, (i - i0) / fi) * Math.min(1, (i1 - i) / fo) * (S0.gain ?? 0.5);
      muL[i] += a.L[k] * env; muR[i] += a.R[k] * env;
    }
  }
} else if (M.synth && M.arc) {
  /* recepcija: the music tells the story. THE RECEPTION (start → "otpustio"): a driving, nervous D-minor groove that gets
     busier with every chore (steps: whip2 · whip3 · whip4 · whip4b), off-beat stabs + a 16th arp at the top, a snare roll
     into the firing; THE HIT on "otpustio" (fire5): kick + crash, the drums stop, a held chord + bass carry the shove and the
     roll (never silent); THE LIFT at whip6 (the app takes over): a clean, confident F-major groove with a bell hook; THE
     PAYOFF from wide11 ("Ti si opet frizer"): crash, claps, the bass doubled, the hook every bar, on under the CTA to the end. */
  const B = 60 / (M.bpm || 118), SW = 0.5;
  const WAR = [[38, [50, 53, 57, 62]], [34, [46, 50, 53, 58]], [41, [53, 57, 60, 65]], [36, [48, 52, 55, 60]]]; // Dm Bb F C
  const SOL = [[41, [53, 57, 60, 64, 67]], [36, [48, 52, 55, 59, 62]], [38, [50, 53, 57, 60, 64]], [34, [46, 50, 53, 57, 62]]];
  const steps = ["whip2", "whip3", "whip4", "whip4b", "whipX"].map((k) => cues[k]);
  const lvl = (t) => 1 + steps.filter((x) => t >= x - B * 0.25).length;
  const c0 = 0.0, tHit = cues.fire5;
  const nWar = Math.floor((tHit - c0) / B);
  for (let b = 0; b < nWar; b++) {
    const tt = c0 + b * B, bar = Math.floor(b / 4), pos = b % 4, [root, notes] = WAR[bar % 4], L = lvl(tt);
    const lastBar = b >= nWar - 4;
    if (pos === 0) keys(tt, B * 0.9, notes, 0.9, 1.15 + L * 0.04);
    if (pos === 1 || pos === 3) keys(tt + B * 0.5, B * 0.22, notes.slice(1), 0.45, 1.3);
    bass(tt, B * 0.42, root, 0.85); bass(tt + B * 0.5, B * 0.3, root + (pos === 3 ? 12 : 0), 0.6);
    if (pos === 0 || pos === 2 || L >= 4) kick(tt, pos % 2 ? 0.7 : 1);
    if (pos === 1 || pos === 3) { snare(tt, 0.9 + L * 0.03); if (L >= 3) clap(tt, 0.7); }
    hat(tt, 0.85); hat(tt + B * 0.5, 0.55); hat(tt + B * 0.25, 0.3); hat(tt + B * 0.75, 0.3);
    if (L >= 3) [0, 1, 2, 3].forEach((k) => keys(tt + k * B * 0.25, B * 0.12, [notes[(b * 4 + k) % notes.length] + 12], 0.32, 1.4));
    if (L >= 4 && pos === 0 && bar % 2 === 0) crash(tt, 0.6);
    if (lastBar && pos >= 2) for (let k = 0; k < 4; k++) snare(tt + k * B * 0.25, 0.3 + 0.5 * k / 4);
  }
  // the hit on "otpustio": kick + crash, the drums stop; a held chord + bass under the shove and the roll
  const tLift = cues.whip6;
  kick(tHit, 1.15); crash(tHit, 1.1);
  keys(tHit, 0.5, [50, 53, 57, 62], 1, 1.2);
  pad(tHit + 0.05, tLift - tHit + 0.2, [53, 57, 60, 64], 1100, 1.1, 0.1, 0.4);
  bass(tHit, tLift - tHit, 41, 0.6);
  // the lift: the clean groove from whip6; THE PAYOFF from wide11 (bigger) to the end
  const tPay = cues.wide11, tEnd = TOTAL;
  // v5: the groove resolves on a closing hit (cues.musicFin, snapped to the beat) and rings out to the end, never cut
  const tFin = cues.musicFin != null ? tLift + Math.round((cues.musicFin - tLift) / B) * B : null;
  const nSol = tFin != null ? Math.round((tFin - tLift) / B) : Math.floor((tEnd - 0.3 - tLift) / B);
  for (let b = 0; b < nSol; b++) {
    const tt = tLift + b * B, bar = Math.floor(b / 4), pos = b % 4, [root, notes] = SOL[bar % 4], big = tt >= tPay - B * 0.25;
    if (pos === 0) { keys(tt, B * 1.6, notes, 1, 1.2); bass(tt, B * 1.4, root); kick(tt); }
    if (pos === 2) { keys(tt + B * SW, B * 1.1, notes.slice(1), 0.7, 1.2); bass(tt + B * SW, B * 0.8, root + 7, 0.8); kick(tt, 0.85); }
    if (big) { bass(tt + B * 0.5, B * 0.3, root + 12, 0.55); if (pos % 2) kick(tt + B * 0.5, 0.5); }
    if (pos === 1 || pos === 3) { snare(tt); if (big) clap(tt, 0.8); }
    hat(tt, 0.8); hat(tt + B * SW, 0.5); if (big) { hat(tt + B * 0.25, 0.3); hat(tt + B * 0.75, 0.3); }
    if (b === 0) crash(tt, 0.7);
    const HOOK = [[0, 76], [1, 79], [1.5, 81], [2.5, 79], [3, 76]];
    if ((big || bar % 2 === 1) && pos === 0) HOOK.forEach(([o, m]) => bell(tt + o * B, m, 0.55, 0.25));
  }
  // the payoff hit
  const pb = tLift + Math.ceil((tPay - tLift) / B - 0.25) * B;
  crash(pb, 1.0); [60, 64, 67, 72].forEach((m, i) => bell(pb + 0.06 + i * 0.07, m + 12, 0.6, (i - 2) * 0.25));
  if (tFin != null) {
    // the closing hit: a snare fill into it, then kick + crash + the F-major chord (keys, pad, bass) and the hook's bells up
    for (let k = 0; k < 4; k++) snare(tFin - B + k * B * 0.25, 0.35 + 0.15 * k);
    const ring = Math.max(0.6, TOTAL - tFin - 0.05);
    kick(tFin, 1.2); crash(tFin, 1.1);
    keys(tFin, Math.min(ring, 1.6), [53, 57, 60, 65, 69], 1, 1.2);
    pad(tFin + 0.02, Math.max(0.3, ring - 0.6), [53, 57, 60, 64, 69], 1300, 1.0, 0.02, 0.6);
    bass(tFin, Math.min(ring, 1.4), 41, 0.9);
    [65, 69, 72, 77].forEach((m, i) => bell(tFin + 0.05 + i * 0.08, m + 12, 0.55, (i - 1.5) * 0.25));
  }
} else if (M.synth) {
  /* A warm swung groove in F major from cues.musicIn (or 0) to the end card, then bells with the logo and a held
     chord. Edit freely: this is the one place the music is "written". Keep it running through every cut. */
  const B = 60 / (M.bpm || 92), SW = 0.58;
  const CH = [[41, [53, 57, 60, 64, 67]], [40, [52, 55, 59, 62]], [38, [50, 53, 57, 60, 64]], [36, [48, 52, 55, 59, 62]]];
  const c0 = (cues.musicIn ?? 0) + 0.05, c1 = (cues.endIn ?? TOTAL) - 0.05;
  for (let b = 0; c0 + b * B < c1; b++) {
    const tt = c0 + b * B, bar = Math.floor(b / 4), pos = b % 4, [root, notes] = CH[bar % 4];
    // od-kupatila: music.lift = a cue name: keys + bass + light hats until then, the full groove from that beat on
    // (the step-up when the speakers go in); without it: one bar of keys alone, then the drums come in
    const full = M.lift ? tt >= cues[M.lift] - B * 0.25 : b >= 4;
    if (pos === 0) { keys(tt, B * 1.6, notes, 1, 1.15); bass(tt, B * 1.4, root); }
    if (pos === 2) { keys(tt + B * SW, B * 1.1, notes.slice(1), 0.7, 1.15); bass(tt + B * SW, B * 0.8, root + 7, 0.8); }
    if (full) {
      if (pos === 0) kick(tt);
      if (pos === 2) { kick(tt, 0.85); kick(tt - B * (1 - SW), 0.6); }
      if (pos === 1 || pos === 3) snare(tt);
      hat(tt, 0.85); hat(tt + B * SW, 0.5);
    } else hat(tt + B * SW, 0.4);
  }
  if (cues.endLogo != null && cues.endIn != null) {
    [60, 64, 67, 71, 74].forEach((m, i) => bell(cues.endLogo + 0.1 + i * 0.1, m + 12, 0.9, (i - 2) * 0.28));
    kick(cues.endIn + 0.05, 0.7);
    bass(cues.endIn + 0.05, TOTAL - cues.endIn - 0.6, 41, 0.7);
    pad(cues.endIn, TOTAL - cues.endIn - 1.0, [53, 57, 60, 64, 67, 72], 1600, 1.1, 0.4, 1.2);
    keys(cues.endLines, 2.5, [53, 57, 60, 64, 67], 0.6);
  }
} else if (M.file) {
  const a = decode(P(M.file));
  for (let i = 0; i < Math.min(N, a.n); i++) { muL[i] += a.L[i]; muR[i] += a.R[i]; }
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
if (M.synth) { reverb(rvL, muL, 0); reverb(rvR, muR, 23); }
// duck the music under the voice (−7 dB, 120 ms attack, 350 ms release)
{
  let g = 1; const down = 10 ** (-7 / 20), aA = 1 - Math.exp(-1 / (0.12 * SR)), aR = 1 - Math.exp(-1 / (0.35 * SR));
  const look = idx(0.08);
  for (let i = 0; i < N; i++) {
    const bk = Math.floor((i + look) / 480), tgt = voActive[bk] ? (voDuck[bk] ? 10 ** (voDuck[bk] / 20) : down) : 1;
    g += (tgt - g) * (tgt < g ? aA : aR);
    muL[i] *= g; muR[i] *= g;
  }
}

// ---- master ----
const MUSIC = Z.music ? (M.volume ?? 0.5) : 0, FX = 0.9, VO = 1.0;
let outL = new Float32Array(N), outR = new Float32Array(N);
for (let i = 0; i < N; i++) {
  outL[i] = Math.tanh((muL[i] * MUSIC + fxL[i] * FX + voL[i] * VO) * 1.1) / 1.1;
  outR[i] = Math.tanh((muR[i] * MUSIC + fxR[i] * FX + voR[i] * VO) * 1.1) / 1.1;
}
mkdirSync(P("assets/audio"), { recursive: true });
// SPEED: story clock → real clock. One atempo pass (pitch kept) per signal, then exactly N' samples long.
const N2 = Math.ceil((REAL + 0.05) * SR);
function stretch(Lc, Rc, gain = 1) {
  if (SPEED === 1) return [Lc, Rc];
  const tmp = P("assets/audio/.story.wav");
  wav(tmp, Lc, Rc, gain);
  const a = decode(tmp, `atempo=${SPEED}`);
  const oL = new Float32Array(N2), oR = new Float32Array(N2);
  oL.set(a.L.subarray(0, N2)); oR.set(a.R.subarray(0, N2));
  if (gain !== 1) for (let i = 0; i < N2; i++) { oL[i] /= gain; oR[i] /= gain; }
  return [oL, oR];
}
const stems = { vo: stretch(voL, voR), music: stretch(muL, muR, MUSIC), fx: stretch(fxL, fxR, FX) };
[outL, outR] = stretch(outL, outR);
if (SPEED !== 1) { N = N2; try { execFileSync("rm", ["-f", P("assets/audio/.story.wav")]); } catch {} }
const fadeFrom = idx(REAL - 1.0);
for (let i = fadeFrom; i < N; i++) { const f = Math.max(0, 1 - (i - fadeFrom) / (N - fadeFrom)); outL[i] *= f; outR[i] *= f; }
function wav(file, Lc, Rc, gain = 1) {
  const N = Lc.length;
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
wav(P("assets/audio/vo.wav"), ...stems.vo);
wav(P("assets/audio/music.wav"), ...stems.music, MUSIC);
wav(P("assets/audio/fx.wav"), ...stems.fx, FX);
// loudness: −14 LUFS integrated, true peak ≤ −1 dBTP. Gain to the target, then a look-ahead peak limiter at −1.5 dBFS
// (sample) catches the few peaks the gain pushes over; re-measured after.
wav(P("assets/audio/mix.wav"), outL, outR);
const sum = (txt) => (txt = txt.split("Summary:").pop(), { I: Number(/I:\s+(-?[\d.]+) LUFS/.exec(txt)?.[1]), peak: Number(/Peak:\s+(-?[\d.]+) dBFS/.exec(txt.split("True peak:").pop())?.[1]) });
const lufsOf = (f) => spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr.toString();
const LUFS = -14, TP = -1.0;
let m = sum(lufsOf(P("assets/audio/mix.wav")));
function limit(gain) {
  const thr = 10 ** (-1.5 / 20), look = idx(0.005), rel = 1 - Math.exp(-1 / (0.08 * SR));
  const need = new Float32Array(N);
  for (let i = 0; i < N; i++) { const a = Math.max(Math.abs(outL[i]), Math.abs(outR[i])) * gain; need[i] = a > thr ? thr / a : 1; }
  // min over the look-ahead window (so the gain is already down when the peak arrives), then a smooth release
  const gmin = new Float32Array(N); const dq = [];
  for (let i = N - 1; i >= 0; i--) { while (dq.length && need[dq[dq.length - 1]] >= need[i]) dq.pop(); dq.push(i); while (dq[0] > i + look) dq.shift(); gmin[i] = need[dq[0]]; }
  let g = 1;
  for (let i = 0; i < N; i++) { g = gmin[i] < g ? gmin[i] : g + (gmin[i] - g) * rel; outL[i] *= g * gain; outR[i] *= g * gain; }
}
for (let pass = 0; pass < 3; pass++) {
  const gain = 10 ** ((LUFS - m.I) / 20);
  limit(gain);
  wav(P("assets/audio/mix.wav"), outL, outR);
  m = sum(lufsOf(P("assets/audio/mix.wav")));
  if (Math.abs(m.I - LUFS) < 0.15 && m.peak <= TP) break;
}

/* ======================= 4. index.html ======================= */
let html = readFileSync(P("index.html"), "utf8");
const clip = `<audio id="mix" class="clip" src="assets/audio/mix.wav" data-start="0" data-duration="${REAL}" data-track-index="2" data-volume="1"></audio>`;
html = html.replace(/<!-- BEGIN:timeline -->[\s\S]*<!-- END:timeline -->/, `<!-- BEGIN:timeline -->\n      ${clip}\n      <!-- END:timeline -->`);
html = html.replace(/(data-composition-id="main" data-start="0" data-duration=")[\d.]+/, `$1${REAL}`);
writeFileSync(P("index.html"), html);

console.log(`film ${REAL} s${SPEED !== 1 ? ` (story ${TOTAL} s at speed ${SPEED})` : ""} · ${Object.keys(lines).length} lines · ${caps.length} subtitles · mix ${m.I} LUFS, true peak ${m.peak} dBTP`);
console.log(Object.values(lines).map((l) => `${l.id} ${l.start.toFixed(2)}–${l.end.toFixed(2)}`).join("  "));
console.log("cues:", Object.entries(cues).map(([k, v]) => `${k} ${Array.isArray(v) ? `[${v.join(", ")}]` : v}`).join(" · "));
