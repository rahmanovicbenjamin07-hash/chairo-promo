#!/usr/bin/env node
/* Builds the film's timing and sound from config.js:

     node tools/build.mjs        (npm run build)

   1. voice   speaks every config.vo line (edge / elevenlabs), cached in assets/vo/<id>.mp3 + .json — only new or
              changed lines are spoken again (per speaker: voices[line.who]); or, in "recording" mode, cuts your
              recording(s) into lines: one take for everything, one take per speaker, or one file per line;
   2. timing  lays the lines out and writes timing.js (line + per-letter times, subtitles, the cues from config.cues);
   3. audio   mixes assets/audio/mix.wav = voice + music (ducked under the voice) + effects, at −14 LUFS (true peak ≤ −1 dBTP),
              and writes the stems vo.wav / music.wav / fx.wav next to it;
   4. html    writes the film length and the one audio clip into index.html. */
import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync } from "node:fs";
import os from "node:os";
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
const SR = 48000;
const r3 = (v) => Math.round(v * 1000) / 1000;
const clean = (say) => say.split("|").map((s) => s.trim()).join(" ");

/* ======================= 1. voice ======================= */
mkdirSync(P("assets/vo"), { recursive: true });
/* Per-speaker voices: a line's voice is Z.voice merged with Z.voices[line.who] (edge / elevenlabs; part of the cache
   hash, so changing a speaker's voice re-speaks only their lines). Recording mode ignores voices{}. */
/* pola-fadea r3: line.voice = per-line prosody on top of the speaker's voice (edge: { rate, pitch }), e.g. the offhand v08b. */
const voiceOf = (line) => (Z.voice.provider === "recording" ? Z.voice : { ...Z.voice, ...((Z.voices && Z.voices[line.who]) || {}), ...(line.voice || {}) });
/* Recording mode: voice.file + voice.words = one take with every speaker in script order (film keeps its pauses), or
   voice.files = { <who>: { file, words }, … } = one take per speaker (lines cut out of each, laid out with gap), or
   voice.lines = "snimak/tts/{id}.mp3" = one file per line (trimmed to its speech, laid out with gap). */
/* A line with its own file (line.file, e.g. the shared CTA voice in assets/vo/cta/, see lib/cta.js) is never spoken:
   it is placed from that file in every voice mode (fileLine below). If the file doesn't exist yet (the DM CTA has no
   recording), TTS modes speak a stand-in for it and say so; recording modes stop. */
const hasFile = (line) => line.file && existsSync(P(line.file));
for (const line of Z.voice.provider === "recording" ? [] : Z.vo) {
  if (hasFile(line)) continue;
  /* pola-fadea r4: voice.provider "takes" = the picked ElevenLabs eleven_v4 takes are already in assets/vo/<id>.mp3 + .json
     (tools/eleven-v4.mjs makes the candidates, tools/el-pick.py copies the picks with their Scribe word times); nothing is spoken here. */
  if (Z.voice.provider === "takes") {
    if (!existsSync(P("assets/vo", `${line.id}.mp3`)) || !existsSync(P("assets/vo", `${line.id}.json`))) throw new Error(`${line.id}: no picked take in assets/vo (python3 tools/el-pick.py)`);
    continue;
  }
  if (line.file) process.stdout.write(`${line.id}: ${line.file} not recorded yet → stand-in voice\n`);
  const text = clean(line.speak ?? line.say);
  /* pola-fadea r2: line.tts = what the TTS engine is sent when it differs from the spoken text (the sr-RS edge voice reads
     Latin as gibberish, so Mirza's lines go in Cyrillic); speak/say stay Latin for timing, cues and captions. */
  const ttsText = line.tts ?? text;
  const V = voiceOf(line);
  const { tempo: _t, ...voiceKey } = V; // tempo is applied afterwards, so changing it does not re-speak
  const hash = createHash("sha1").update(JSON.stringify([voiceKey, ttsText, text])).digest("hex").slice(0, 12);
  const jf = P("assets/vo", `${line.id}.json`), mf = P("assets/vo", `${line.id}.mp3`);
  if (existsSync(jf) && existsSync(mf) && JSON.parse(readFileSync(jf, "utf8")).hash === hash) continue;
  process.stdout.write(`speaking ${line.id} (${line.who || "voice"} · ${V.id}): ${ttsText}\n`);
  if (V.provider === "edge") {
    const py = process.env.PYTHON || "python3";
    const r = spawnSync(py, [P("tools/tts.py"), V.id, V.rate || "+0%", mf, jf, ttsText, V.pitch || "+0Hz"], { encoding: "utf8" });
    if (r.status !== 0) throw new Error(`${line.id}: edge-tts failed (pip3 install edge-tts?)\n${r.stderr}`);
    const j = JSON.parse(readFileSync(jf, "utf8"));
    if (V.time === "whisper") {
      /* pola-fadea r2: word times from free local Whisper (tools/transcribe.mjs --free) on the spoken file, matched letter by
         letter to the spoken text; edge's own word boundaries are kept next to it (edge) for the cross-check. */
      const tmp = path.join(os.tmpdir(), `pf-vo-${process.pid}-${line.id}`); mkdirSync(tmp, { recursive: true });
      const tf = path.join(tmp, `${line.id}.mp3`); copyFileSync(mf, tf);
      const w = spawnSync("node", [P("tools/transcribe.mjs"), tf, "--free"], { encoding: "utf8", maxBuffer: 1 << 26 });
      if (w.status !== 0) throw new Error(`${line.id}: whisper failed\n${w.stderr.slice(-800)}`);
      const wj = JSON.parse(readFileSync(path.join(tmp, `${line.id}.json`), "utf8"));
      writeFileSync(jf, JSON.stringify({ hash, text, tts: ttsText, whisper: wj.words, edge: j.words }));
      process.stdout.write(`  heard: ${wj.words.map((x) => x.text).join(" ")}\n`);
    } else writeFileSync(jf, JSON.stringify({ hash, text, alignment: j.alignment }));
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
  const wj = typeof wordsFile === "string" ? JSON.parse(readFileSync(P(wordsFile), "utf8")) : wordsFile;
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
    const audio = decode(P(file), tempo !== 1 ? `atempo=${tempo}` : null);
    const thr = fileThr, loud = (i) => Math.abs(audio.L[i]) > thr || Math.abs(audio.R[i]) > thr;
    // line.from / line.to (seconds in the file, before tempo): skip a breath the take opens or ends with
    let i0 = Math.round(((line.from ?? 0) / tempo) * SR); while (i0 < audio.n && !loud(i0)) i0++;
    let i1 = Math.min(audio.n, Math.round(((line.to ?? Infinity) / tempo) * SR)) - 1; while (i1 > i0 && !loud(i1)) i1--;
    const [x0] = alignTake([line], wfile, file);
    const x = { ...x0, s0: x0.s0 / tempo, e1: x0.e1 / tempo, times: x0.times.map((v) => v / tempo) };
    const head = line.head ?? 0.015, tail = line.tail ?? 0.06;
    const pj = line.join ? lines[prevLine?.id] : null;
    if (line.join && (!pj || pj.file !== file)) throw new Error(`${line.id}: join needs the previous line on the same file`);
    const trim0 = pj ? pj.trim1 : Math.max(0, i0 / SR - head), trim1 = Math.min(audio.dur, (i1 + 1) / SR + tail);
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
  const tempo = voiceOf(line).tempo || 1;
  // pola-fadea (from samo-da-pitam): voices[who].af / line.af = an ffmpeg filter on the line (phone-band EQ)
  const vaf = line.af || voiceOf(line).af;
  const audio = decode(P("assets/vo", `${line.id}.mp3`), [tempo !== 1 ? `atempo=${tempo}` : null, vaf || null].filter(Boolean).join(",") || null);
  let chars, st, en, trim0, trim1;
  if (meta.words && !meta.whisper) { meta.whisper = meta.words; meta.text = clean(line.speak ?? line.say); }   // r4: picked takes carry Scribe words; same letter matching as Whisper
  if (meta.whisper) {
    /* pola-fadea r2: letter times from the Whisper words (see the voice step); the trim comes from the audio itself (first/last
       sample over −50 dBFS, + 60 ms head / 150 ms tail), not from transcript word ends (Whisper's ends can sit early). */
    // Whisper writes numbers as digits ("20 minuta"): spell them back so the letters line up with the script
    const NUM = { 1: "jedan", 2: "dva", 3: "tri", 4: "četiri", 5: "pet", 10: "deset", 15: "petnaest", 20: "dvadeset", 30: "trideset" };
    const wws = meta.whisper.map((w) => { const m = w.text.match(/^(\d+)(\W*)$/); return m && NUM[m[1]] ? { ...w, text: NUM[m[1]] + m[2] } : w; });
    const [x] = alignTake([{ ...line, say: line.speak ?? line.say }], { words: wws }, `${line.id} (whisper)`);
    chars = [...x.text]; st = x.times.map((v) => v / tempo);
    /* memory 2026-12-08: local Whisper can put words 0.2–0.5 s early; fix them from the audio. Here the spectrogram of v01
       showed edge-tts's own word boundaries + 0.06 s (the mp3 decoder delay) sit on the real onsets, so any Whisper word start
       more than 80 ms away from that is moved onto it (words matched in order; Mirza's Cyrillic edge words map one to one). */
    if (meta.edge && tempo === 1) {
      const EDGE_OFF = 0.06, spans = [];
      x.text.replace(/[\p{L}\p{N}]+/gu, (m, i) => { spans.push([i, i + m.length]); return m; });
      if (spans.length === meta.edge.length) {
        const fixed = [];
        spans.forEach(([i0, i1], k) => {
          const [a, b] = meta.edge[k], ea = a + EDGE_OFF, eb = b + EDGE_OFF;
          if (Math.abs(st[i0] - ea) <= 0.08) return;
          fixed.push(`${x.text.slice(i0, i1)} ${st[i0].toFixed(2)}→${ea.toFixed(2)}`);
          for (let i = i0; i < i1; i++) st[i] = ea + (eb - ea) * (i - i0) / (i1 - i0);
          for (let i = i1; i < (spans[k + 1]?.[0] ?? st.length); i++) st[i] = eb;   // spaces/punctuation after it
        });
        if (fixed.length) process.stdout.write(`${line.id}: whisper word starts moved onto the audio (edge + ${EDGE_OFF}): ${fixed.join(", ")}\n`);
      } else process.stdout.write(`${line.id}: ⚠ ${spans.length} script words vs ${meta.edge.length} edge words: whisper times kept unchecked\n`);
    }
    en = st.map((v, i) => (i + 1 < st.length ? st[i + 1] : x.e1 / tempo));
    const thr = 10 ** (-50 / 20), loud = (i) => Math.abs(audio.L[i]) > thr || Math.abs(audio.R[i]) > thr;
    let i0 = 0; while (i0 < audio.n && !loud(i0)) i0++;
    let i1 = audio.n - 1; while (i1 > i0 && !loud(i1)) i1--;
    trim0 = Math.max(0, i0 / SR - 0.06); trim1 = Math.min(audio.dur, (i1 + 1) / SR + 0.15);
  } else {
    const al = meta.alignment; chars = al.characters;
    st = al.character_start_times_seconds.map((x) => x / tempo); en = al.character_end_times_seconds.map((x) => x / tempo);
    const first = chars.findIndex((c) => c.trim() !== "");
    let last = chars.length - 1; while (last > 0 && chars[last].trim() === "") last--;
    trim0 = Math.max(0, st[first] - 0.06); trim1 = Math.min(audio.dur, en[last] + 0.22);
  }
  /* line.cut = [word, frac] (samo-da-pitam): the line is TRUNCATED inside that word (the interruption cuts him off): the audio
     ends `frac` of the way through the word (spoken text = line.speak ?? say), a hard 15 ms fade, no tail. */
  let fadeOut = null;
  if (line.cut) {
    const spoken = clean(line.speak ?? line.say), [w, frac] = line.cut, wi = spoken.lastIndexOf(w);
    if (wi < 0) throw new Error(`${line.id}: cut word "${w}" not in "${spoken}"`);
    const a0 = st[wi], a1 = st[Math.min(st.length - 1, wi + w.length)];
    trim1 = Math.min(trim1, a0 + frac * Math.max(0.05, a1 - a0));
    fadeOut = 0.015;
  }
  /* pola-fadea r2: line.over = { word, under, fade }: this line starts the moment that word of the PREVIOUS line ends (the
     interruption); the previous line talks on `under` s beneath it, then is cut with a `fade` s fade-out (no hard chop). */
  let start;
  if (line.over) {
    const pv = lines[Z.vo[Z.vo.indexOf(line) - 1].id], w = line.over.word, wi = pv.text.indexOf(w);
    if (wi < 0) throw new Error(`${line.id}: over word "${w}" not in ${pv.id}: ${pv.text}`);
    let k = wi + w.length; while (k < pv.text.length && !/[\p{L}\p{N}]/u.test(pv.text[k])) k++;
    start = (k < pv.text.length ? pv.times[k] : pv.end) + (line.over.at ?? 0);
    const endT = start + (line.over.under ?? 0.2);
    pv.trim1 = pv.trim0 + (endT - pv.start); pv.end = r3(endT); pv.fadeOut = line.over.fade ?? 0.1;
    // r3: over.duck (dB) = the previous line is toned down under this one from its start (50 ms ramp), then fades as above
    if (line.over.duck) { pv.duckAt = start; pv.duckGain = 10 ** (line.over.duck / 20); }
    process.stdout.write(`${line.id} starts at ${start.toFixed(3)} (end of "${w}" in ${pv.id}); ${pv.id}${line.over.duck ? ` ducked ${line.over.duck} dB,` : ""} cut at ${endT.toFixed(3)}, ${pv.fadeOut} s fade\n`);
  } else { t += line.gap ?? 0.3; start = t; }
  t = start + (trim1 - trim0);
  // the cache is keyed on the clean text, the times index into the same string (line.speak: times index the spoken text)
  lines[line.id] = { id: line.id, start: r3(start), end: r3(t), text: line.speak ? clean(line.speak) : meta.text, times: st.map((x) => r3(start + x - trim0)), trim0, trim1, audio, ...(fadeOut ? { fadeOut } : {}) };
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
    const a = k ? starts[k] - 0.06 : Math.max(ln.start - 0.12, starts[0] - 0.15, 0);   // r4: a line that opens on a laugh (v08b) doesn't show its words over it
    const b = k + 1 < parts.length ? starts[k + 1] - 0.08 : Math.min(ln.end + 0.45, next - 0.1);
    caps.push([r3(a), r3(b), shown[k] ?? parts[k], line.id]);
  });
});
const timing = {
  total: TOTAL,
  lines: Object.fromEntries(Object.values(lines).map((l) => [l.id, { start: l.start, end: l.end, text: l.text, times: l.times }])),
  cues, caps,
};
writeFileSync(P("timing.js"), `/* GENERATED by tools/build.mjs from config.js + the voice timing. Do not edit. */\nwindow.Z.T = ${JSON.stringify(timing)};\n`);

/* ======================= 3. audio ======================= */
const N = Math.ceil((TOTAL + 0.05) * SR);
const idx = (s) => Math.round(s * SR);
const buf = () => [new Float32Array(N), new Float32Array(N)];
const [voL, voR] = buf(), [fxL, fxR] = buf(), [muL, muR] = buf(), [rvL, rvR] = buf();
const F1 = 1 / 30; // a sound lands one frame after its picture

// ---- voice: each line trimmed, levelled to the same speech RMS, 10 ms fades ----
const TARGET_RMS = 10 ** (-19 / 20);
const voActive = new Uint8Array(Math.ceil(N / 480) + 1); // 10 ms blocks with speech (for ducking)
// joined lines (line.join) share one level (measured over the whole group) and sit sample-exact after each other
const grp = (ln) => (ln.joinOf ? grp(lines[ln.joinOf]) : ln.id), gss = {}, gcnt = {}, endAt = {};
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
    let env = Math.min(1, fi ? k / fi : 1, fo ? (n - k) / fo : 1);
    if (ln.duckAt != null) { const d = (o + k) / SR - ln.duckAt; if (d > 0) env *= 1 - (1 - ln.duckGain) * Math.min(1, d / 0.05); }
    voL[o + k] += a.L[i0 + k] * g * env; voR[o + k] += a.R[i0 + k] * g * env;
  }
  for (let b = Math.floor(o / 480); b <= Math.floor((o + n) / 480); b++) voActive[b] = 1;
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
for (const [cue, file, off, vol, peak] of Z.sfx || []) place(file, cueT(cue) + off - peak + F1, vol);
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
// marimba / upright / brush / clap: poziv v2 instruments (copied from poziv/tools/build.mjs)
function marimba(t0, midi, g = 1, pan = 0) {
  const fr = hz(midi), f = lp();
  add(t0, 0.9, (q) => f((Math.sin(TAU * fr * q) + 0.45 * Math.sin(TAU * fr * 3.93 * q) * Math.exp(-q * 30) + 0.12 * Math.sin(TAU * fr * 9.2 * q) * Math.exp(-q * 70)) * Math.min(1, q / 0.002) * Math.exp(-q * 5.5), 3200), 0.11 * g, pan, 0.25);
}
function upright(t0, dur, midi, g = 1) {
  const fr = hz(midi), f = lp();
  add(t0, dur + 0.1, (q) => { const env = Math.min(1, q / 0.006) * Math.exp(-q * 2.4) * (q > dur ? Math.exp(-(q - dur) * 30) : 1); return Math.tanh(1.8 * f(Math.sin(TAU * fr * q) + 0.35 * Math.sin(TAU * 2 * fr * q) * Math.exp(-q * 8) + 0.2 * rnd() * Math.exp(-q * 90), 700)) * env; }, 0.5 * g);
}
function brush(t0, g = 1, len = 0.16) {
  const f = lp(), h = lp();
  add(t0, len, (q) => { const n = rnd(); const v = n - h(n, 2500); return f(v, 9000) * Math.min(1, q / 0.01) * Math.exp(-q * (1 / len) * 4); }, 0.07 * g, 0.3, 0.05);
}
function clap(t0, g = 1) {
  const f = lp(), h = lp();
  add(t0, 0.25, (q) => { const n = rnd(), b = f(n, 2600) - h(f(n, 2600), 800); const e = (q < 0.012 ? 1 : q < 0.022 ? 0.2 : 1) * (q < 0.01 ? 1 : q < 0.02 ? 0.6 : 1); return b * e * Math.exp(-q * 22) * 2.2; }, 0.22 * g, -0.15, 0.35);
}
if (M.synth) {
  /* ne-dodje-b: the music follows the story (memory: mood music for the problem, the groove once Chairo takes over).
     0 → cues.lift (v01–v05, the no-show): TENSE, sparse, D minor (Dm – Bb – Gm – A): a ticking clock hat on every beat, a soft
       kick on 1, a muted bass pulsing 8ths on the root, a low marimba on the beats, a quiet pad. Drive, but holding its breath.
     cues.lift (v06 "Sad mu Čero…", beat-snapped) → the poziv v2 groove at 108 BPM in F (F – Dm – Bb – C): marimba 8ths,
       upright bass 8ths, four-on-the-floor, full claps, 16th shaker, off-beat open brush.
     cues.rowIn (the 2nd push "Novi termin"): high marimba runs + a bell. cues.cta: the biggest (snare under the claps, chord
     stabs, busier bass). cues.brand: resolves to a held F chord. Never drops at a cut; ducked −11 dB under every voice line. */
  /* pola-fadea: the poziv v2 groove from frame 0 (F – Dm – Bb – C, 108 BPM; a lift hit on the hook). The FREEZE (cues.freeze →
     cues.unfreeze, the record scratch): the bed tape-stops (pitch + speed fall to zero in 0.45 s), then only a low hum under Mirza's
     deadpan; at cues.unfreeze it SLAMS back in on a downbeat (kick + chord + clap), the beat grid restarting there. Biggest at
     cues.cta. Ducked −11 dB under every voice line. */
  const B = 60 / (M.bpm || 108), SW = 0.53;
  const CH = [[41, [65, 69, 72, 77]], [38, [62, 65, 69, 74]], [46, [65, 70, 74, 77]], [36, [64, 67, 72, 76]]]; // F Dm Bb C
  const PAT = [0, 2, 1, 3, 2, 1, 3, 2], BAS = [0, 0, 12, 0, 7, 0, 10, 7];
  const c0 = cues.musicIn ?? 0, fz0 = cues.freeze ?? Infinity, fz1 = cues.unfreeze ?? Infinity, ctaT = cues.cta ?? Infinity;
  function beat(tt, k) {
    const bar = Math.floor(k / 4), pos = k % 4, [root, notes] = CH[bar % 4], cta = tt >= ctaT - B * 0.5;
    [0, SW].forEach((o, j) => marimba(tt + o * B, notes[PAT[(pos * 2 + j) % 8]], j ? 0.8 : 1, (j ? 0.25 : -0.2)));
    if (pos === 1 || pos === 3) marimba(tt + SW * B, notes[(pos + bar) % 4] + 12, cta ? 0.7 : 0.5, 0.4);
    if (cta && pos === 0) keys(tt, B * 1.7, notes.slice(0, 3), 1.1, 1.2);
    [0, SW].forEach((o, j) => {
      const n = BAS[(pos * 2 + j) % 8];
      if (j && !cta && pos % 2 === 0) return;
      upright(tt + o * B, B * (j ? 0.4 : 0.5), root + n, j ? 0.65 : 0.9);
    });
    kick(tt, cta ? (pos % 2 ? 0.8 : 0.95) : (pos % 2 ? 0.6 : 0.8));
    if (pos === 1 || pos === 3) { clap(tt, cta ? 1.15 : 1); if (cta) snare(tt, 0.7); }
    for (let q = 0; q < 4; q++) brush(tt + q * B / 4, q === 2 ? 0.9 : q ? 0.45 : 0.6, 0.06);
    brush(tt + B / 2, cta ? 0.9 : 0.7, 0.22);
  }
  const slam = (t) => { kick(t, 1.0); clap(t, 0.9); [65, 69, 72, 77].forEach((m, i) => marimba(t + i * 0.04, m, 0.85, (i - 1.5) * 0.2)); };
  // section A: frame 0 → the freeze
  slam(c0);
  for (let k = 0; c0 + k * B < Math.min(fz0, TOTAL); k++) beat(c0 + k * B, k);
  if (Number.isFinite(fz0)) {
    // tape stop: everything from fz0 on is re-read at a falling speed (rate (1-p)^1.6) for 0.45 s, then silence
    const D = 0.45, i0 = idx(fz0), nD = idx(D);
    for (const bufC of [muL, muR, rvL, rvR]) {
      const src = bufC.slice(i0, Math.min(N, i0 + nD + 10));
      let pos = 0;
      for (let k = 0; i0 + k < N; k++) {
        if (k < nD) {
          const p = k / nD, r = (1 - p) ** 1.6, a = Math.floor(pos), f = pos - a;
          bufC[i0 + k] = ((src[a] || 0) * (1 - f) + (src[a + 1] || 0) * f) * (1 - 0.35 * p);
          pos += r;
        } else bufC[i0 + k] = 0;
      }
    }
    // the hum under the freeze: a low, soft room drone (A1 + a fifth), fading in and out
    const h0 = fz0 + 0.3, hD = (Number.isFinite(fz1) ? fz1 : TOTAL) - h0;
    if (hD > 0) { const f = lp(); add(h0, hD, (q) => f(Math.sin(TAU * 55 * q) + 0.35 * Math.sin(TAU * 82.4 * q) + 0.15 * Math.sin(TAU * 110 * q), 400) * Math.min(1, q / 0.4, (hD - q) / 0.08), 0.12); }
  }
  // section B: the slam on the unfreeze, the grid restarting there
  if (Number.isFinite(fz1)) { slam(fz1); for (let k = 0; fz1 + k * B < TOTAL; k++) beat(fz1 + k * B, k); }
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
// duck the music under the voice (poziv v2: −11 dB, 120 ms attack, 350 ms release)
{
  let g = 1; const down = 10 ** (-11 / 20), aA = 1 - Math.exp(-1 / (0.12 * SR)), aR = 1 - Math.exp(-1 / (0.35 * SR));
  const look = idx(0.08);
  for (let i = 0; i < N; i++) {
    const tgt = voActive[Math.floor((i + look) / 480)] ? down : 1;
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
const fadeFrom = idx(TOTAL - 1.0);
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
const clip = `<audio id="mix" class="clip" src="assets/audio/mix.wav" data-start="0" data-duration="${TOTAL}" data-track-index="2" data-volume="1"></audio>`;
html = html.replace(/<!-- BEGIN:timeline -->[\s\S]*<!-- END:timeline -->/, `<!-- BEGIN:timeline -->\n      ${clip}\n      <!-- END:timeline -->`);
html = html.replace(/(data-composition-id="main" data-start="0" data-duration=")[\d.]+/, `$1${TOTAL}`);
writeFileSync(P("index.html"), html);

console.log(`film ${TOTAL} s · ${Object.keys(lines).length} lines · ${caps.length} subtitles · mix ${m.I} LUFS, true peak ${m.peak} dBTP`);
console.log(Object.values(lines).map((l) => `${l.id} ${l.start.toFixed(2)}–${l.end.toFixed(2)}`).join("  "));
console.log("cues:", Object.entries(cues).map(([k, v]) => `${k} ${Array.isArray(v) ? `[${v.join(", ")}]` : v}`).join(" · "));
