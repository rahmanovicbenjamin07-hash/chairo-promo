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
const SR = 48000;
const r3 = (v) => Math.round(v * 1000) / 1000;
const clean = (say) => say.split("|").map((s) => s.trim()).join(" ");

/* ======================= 1. voice ======================= */
mkdirSync(P("assets/vo"), { recursive: true });
/* Per-speaker voices: a line's voice is Z.voice merged with Z.voices[line.who] (edge / elevenlabs; part of the cache
   hash, so changing a speaker's voice re-speaks only their lines). Recording mode ignores voices{}. */
const voiceOf = (line) => (Z.voice.provider === "recording" ? Z.voice : { ...Z.voice, ...((Z.voices && Z.voices[line.who]) || {}) });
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
  const text = clean(line.say);
  const V = voiceOf(line);
  const { tempo: _t, ...voiceKey } = V; // tempo is applied afterwards, so changing it does not re-speak
  const hash = createHash("sha1").update(JSON.stringify([voiceKey, text])).digest("hex").slice(0, 12);
  const jf = P("assets/vo", `${line.id}.json`), mf = P("assets/vo", `${line.id}.mp3`);
  if (existsSync(jf) && existsSync(mf) && JSON.parse(readFileSync(jf, "utf8")).hash === hash) continue;
  process.stdout.write(`speaking ${line.id} (${line.who || "voice"} · ${V.id}): ${text}\n`);
  if (V.provider === "edge") {
    const py = process.env.PYTHON || "python3";
    const r = spawnSync(py, [P("tools/tts.py"), V.id, V.rate || "+0%", mf, jf, text, V.pitch || "+0Hz"], { encoding: "utf8" });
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
    const trim0 = pj ? pj.trim1 : Math.max(0, i0 / SR - head);
    let trim1 = Math.min(audio.dur, (i1 + 1) / SR + tail);
    if (line.cutAt) { const wi = x.text.indexOf(line.cutAt.word);   // v15: cut off mid-word (see the edge-tts branch)
      if (wi < 0) throw new Error(`${line.id}: cutAt word "${line.cutAt.word}" is not in: ${x.text}`);
      trim1 = Math.min(trim1, x.times[wi] + (line.cutAt.after ?? 0.1)); }
    /* pljacka v16: a layer line (line.with, the crew under Haris's „Hoćemo fejd.") in recording mode too: it starts line.delay s
       after that line's start, at line.vol, panned line.pan, duller (line.lp Hz), and does not move the film clock */
    let start, end;
    if (line.with) {
      if (!lines[line.with]) throw new Error(`${line.id}: layer of unknown line ${line.with}`);
      start = lines[line.with].start + (line.delay ?? 0); end = start + (trim1 - trim0);
    } else {
      t += pj ? 0 : (line.gap ?? 0.3);
      start = pj ? pj.endExact : t;
      t = start + (trim1 - trim0); end = t;
      if (pj) pj.fadeOut = 0;
    }
    lines[line.id] = { id: line.id, start: r3(start), end: r3(end), endExact: end, file, text: x.text, times: x.times.map((v) => r3(start + Math.max(0, v - trim0))),
      trim0, trim1, audio, fadeIn: pj ? 0 : Math.max(0.003, Math.min(0.008, head)), fadeOut: line.cutAt ? (line.cutAt.fade ?? 0.03) : 0.05, joinOf: pj ? pj.id : null,
      vol: line.vol ?? 1, pan: line.pan ?? 0, lp: line.lp ?? 0, layer: !!line.with, fxp: line.fx || null };
    if (!line.with) prevLine = line;
    process.stdout.write(`${line.id.padEnd(5)} ${(line.who || "").padEnd(6)} file ${trim0.toFixed(3)}–${trim1.toFixed(3)} (speech ${(i0 / SR).toFixed(3)}–${((i1 + 1) / SR).toFixed(3)}, words ${x.s0.toFixed(2)}–${x.e1.toFixed(2)}) → film ${start.toFixed(2)}–${end.toFixed(2)}${line.with ? ` (layer of ${line.with})` : ""}${tempo !== 1 ? ` ×${tempo}` : ""}  ${x.text}\n`);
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
  const audio = decode(P("assets/vo", `${line.id}.mp3`), tempo !== 1 ? `atempo=${tempo}` : null);
  const st = al.character_start_times_seconds.map((x) => x / tempo), en = al.character_end_times_seconds.map((x) => x / tempo);
  const first = chars.findIndex((c) => c.trim() !== "");
  let last = chars.length - 1; while (last > 0 && chars[last].trim() === "") last--;
  const trim0 = Math.max(0, st[first] - 0.06);
  let trim1 = Math.min(audio.dur, en[last] + 0.22);
  /* pljacka v15: line.cutAt = { word, after, fade }: the line is CUT OFF mid-word (someone interrupts him): its audio ends `after` s
     into `word` with a short fade (default 30 ms), and the film clock moves on from the cut, not from his last word */
  if (line.cutAt) { const wi = meta.text.indexOf(line.cutAt.word);
    if (wi < 0) throw new Error(`${line.id}: cutAt word "${line.cutAt.word}" is not in: ${meta.text}`);
    trim1 = Math.min(trim1, st[wi] + (line.cutAt.after ?? 0.1)); }
  /* pljacka v2: a layer line (line.with = another line's id) sits under that line (+ line.delay), at line.vol, panned
     line.pan, duller (line.lp Hz low-pass), and does not move the film clock (the crew under Haris's "Hoćemo fade.") */
  let start;
  if (line.with) { if (!lines[line.with]) throw new Error(`${line.id}: layer of unknown line ${line.with}`); start = lines[line.with].start + (line.delay ?? 0); }
  else { t += line.gap ?? 0.3; start = t; t = start + (trim1 - trim0); }
  // the cache is keyed on the clean text, the times index into the same string
  lines[line.id] = { id: line.id, start: r3(start), end: r3(start + trim1 - trim0), text: meta.text, times: st.map((x) => r3(start + x - trim0)), trim0, trim1, audio,
    vol: line.vol ?? 1, pan: line.pan ?? 0, lp: line.lp ?? 0, layer: !!line.with, shake: line.shake || null,
    ...(line.cutAt ? { fadeOut: line.cutAt.fade ?? 0.03 } : {}) };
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
const [voL, voR] = buf(), [fxL, fxR] = buf(), [muL, muR] = buf(), [rvL, rvR] = buf(), [rawL, rawR] = buf();   // v7: raw = owner sounds past the master soft-clip
const F1 = 1 / 30; // a sound lands one frame after its picture

const lp = () => { let y = 0; return (x, fc) => { const a = 1 - Math.exp(-2 * Math.PI * fc / SR); y += a * (x - y); return y; }; };
// ---- voice: each line trimmed, levelled to the same speech RMS, 10 ms fades ----
const TARGET_RMS = 10 ** (-19 / 20);
const voActive = new Uint8Array(Math.ceil(N / 480) + 1); // 10 ms blocks with speech (for ducking)
// joined lines (line.join) share one level (measured over the whole group) and sit sample-exact after each other
const grp = (ln) => (ln.joinOf ? grp(lines[ln.joinOf]) : ln.id), gss = {}, gcnt = {}, endAt = {};
for (const ln of Object.values(lines)) {
  const a = ln.audio, i0 = idx(ln.trim0), i1 = idx(ln.trim1), G = grp(ln);
  for (let i = i0; i < i1; i++) { const v = (a.L[i] + a.R[i]) / 2; if (Math.abs(v) > 0.02) { gss[G] = (gss[G] || 0) + v * v; gcnt[G] = (gcnt[G] || 0) + 1; } }
}
/* pljacka v19 (owner, Round 19 item 1: „Ovo je pljačka!" sounded muted): per-line processing, config-driven (line.fx):
     fx: { eq: [[type "peak"|"hs"|"ls"|"hp", Hz, dB, Q], …], comp: { thr dBFS, ratio, att s, rel s, knee dB },
           drive (tanh, 0 = off), slap: [[delay s, dB], …] (+ slapLp Hz), gain dB, duck: { fx dB, music dB, att s, rel s } }
   The line is first levelled to the common speech RMS (as every line), then EQ → compressor → drive → slap, then re-levelled to
   the SAME speech RMS (so the chain changes the tone, not the level) and raised by gain dB. duck = the fx + music buses ride down
   under this line only (fast), on top of the normal music duck. */
const dbg = (x) => 10 ** (x / 20);
function biquad(type, f0, gdb, Q = 0.8) {
  const A = 10 ** (gdb / 40), w = 2 * Math.PI * f0 / SR, cs = Math.cos(w), sn = Math.sin(w), al = sn / (2 * Q);
  let b0, b1, b2, a0, a1, a2;
  if (type === "peak") { b0 = 1 + al * A; b1 = -2 * cs; b2 = 1 - al * A; a0 = 1 + al / A; a1 = -2 * cs; a2 = 1 - al / A; }
  else if (type === "hs" || type === "ls") { const s = type === "hs" ? 1 : -1, r = 2 * Math.sqrt(A) * al;
    b0 = A * ((A + 1) + s * (A - 1) * cs + r); b1 = -2 * s * A * ((A - 1) + s * (A + 1) * cs); b2 = A * ((A + 1) + s * (A - 1) * cs - r);
    a0 = (A + 1) - s * (A - 1) * cs + r; a1 = 2 * s * ((A - 1) - s * (A + 1) * cs); a2 = (A + 1) - s * (A - 1) * cs - r; }
  else if (type === "hp") { b0 = (1 + cs) / 2; b1 = -(1 + cs); b2 = (1 + cs) / 2; a0 = 1 + al; a1 = -2 * cs; a2 = 1 - al; }
  else throw new Error(`fx.eq: unknown filter ${type}`);
  return (x) => { const y = new Float32Array(x.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < x.length; i++) { const v = (b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v; } return y; };
}
const speechRms = (L, R) => { let s = 0, c = 0; for (let i = 0; i < L.length; i++) { const v = (L[i] + R[i]) / 2; if (Math.abs(v) > 0.02) { s += v * v; c++; } } return c ? Math.sqrt(s / c) : 0; };
function processLine(L, R, P, id) {
  const r0 = speechRms(L, R);
  for (const [type, f0, gdb, Q] of P.eq || []) { const fl = biquad(type, f0, gdb, Q), fr = biquad(type, f0, gdb, Q); L = fl(L); R = fr(R); }
  let grMax = 0;
  if (P.comp) {   // feed-forward, peak detector (attack / release on the level in dB), soft knee
    const C = P.comp, aA = Math.exp(-1 / ((C.att ?? 0.002) * SR)), aR = Math.exp(-1 / ((C.rel ?? 0.06) * SR)), kn = C.knee ?? 6;
    let env = -120;
    for (let i = 0; i < L.length; i++) {
      const lv = 20 * Math.log10(Math.max(Math.abs(L[i]), Math.abs(R[i]), 1e-9));
      env = lv > env ? aA * env + (1 - aA) * lv : aR * env + (1 - aR) * lv;
      const over = env - C.thr;
      const gr = over <= -kn / 2 ? 0 : over >= kn / 2 ? over * (1 / C.ratio - 1) : (1 / C.ratio - 1) * (over + kn / 2) ** 2 / (2 * kn);
      grMax = Math.min(grMax, gr); const g = dbg(gr); L[i] *= g; R[i] *= g;
    }
  }
  if (P.drive) { const d = P.drive; for (let i = 0; i < L.length; i++) { L[i] = Math.tanh(d * L[i]) / d; R[i] = Math.tanh(d * R[i]) / d; } }   // unity at low level, rounds the peaks
  if (P.slap && P.slap.length) {   // a few short early reflections (a tight room), low-passed; no tail
    const dL = new Float32Array(L.length), dR = new Float32Array(R.length);
    P.slap.forEach(([dt, db], j) => { const o = Math.round(dt * SR), g = dbg(db); for (let i = o; i < L.length; i++) { dL[i] += (j % 2 ? R : L)[i - o] * g; dR[i] += (j % 2 ? L : R)[i - o] * g; } });
    const fL = lp(), fR = lp(), fc = P.slapLp ?? 5000; for (let i = 0; i < L.length; i++) { L[i] += fL(dL[i], fc); R[i] += fR(dR[i], fc); }
  }
  const r1 = speechRms(L, R), k = (r1 ? r0 / r1 : 1) * dbg(P.gain ?? 0);
  for (let i = 0; i < L.length; i++) { L[i] *= k; R[i] *= k; }
  process.stdout.write(`${id} fx: eq ${(P.eq || []).map((e) => `${e[0]} ${e[1]} ${e[2] > 0 ? "+" : ""}${e[2]}`).join(", ")} · comp worst ${grMax.toFixed(1)} dB · drive ${P.drive ?? 0} · slap ${(P.slap || []).length} · gain ${P.gain ?? 0} dB\n`);
  return [L, R];
}
for (const ln of Object.values(lines)) {
  const a0 = ln.audio, i00 = idx(ln.trim0), i1 = idx(ln.trim1), n = i1 - i00, G = grp(ln);
  const g0 = gcnt[G] ? TARGET_RMS / Math.sqrt(gss[G] / gcnt[G]) : 1;
  let a = a0, i0 = i00, g = g0;
  if (ln.fxp) {   // v19: the processed copy of the trimmed line (already levelled: g = 1 below)
    const L = new Float32Array(n), R = new Float32Array(n); for (let k = 0; k < n; k++) { L[k] = a0.L[i00 + k] * g0; R[k] = a0.R[i00 + k] * g0; }
    const [pL, pR] = processLine(L, R, ln.fxp, ln.id); a = { L: pL, R: pR, n }; i0 = 0; g = 1;
  }
  const o = ln.joinOf ? endAt[ln.joinOf] : idx(ln.start), fi = idx(ln.fadeIn ?? 0.01), fo = idx(ln.fadeOut ?? 0.01);
  endAt[ln.id] = o + n;
  const vg = ln.vol ?? 1, pn = ln.pan ?? 0, gL = vg * Math.cos((pn + 1) * Math.PI / 4) * Math.SQRT2, gR = vg * Math.sin((pn + 1) * Math.PI / 4) * Math.SQRT2;
  const fL = lp(), fR = lp();
  /* pljacka v6: line.shake = { hz, depth, vib } a scared, trembling voice: a tremolo (depth) + a small pitch wobble (a delay line
     swinging by vib seconds at the same rate, slightly irregular), so the stand-in sounds shaky, not calm */
  const sh = ln.shake, rd = (arr, x) => { const j = Math.floor(x), f = x - j; return j < 0 ? 0 : (arr[j] ?? 0) * (1 - f) + (arr[j + 1] ?? 0) * f; };
  for (let k = 0; k < n && o + k < N; k++) {
    const env = Math.min(1, fi ? k / fi : 1, fo ? (n - k) / fo : 1);
    let l = a.L[i0 + k], r = a.R[i0 + k];
    if (sh) { const tt = k / SR, ph = 2 * Math.PI * sh.hz * tt + 0.8 * Math.sin(2 * Math.PI * 1.3 * tt), d = (sh.vib || 0) * SR * (1 + Math.sin(ph)) / 2;
      const am = 1 - sh.depth * (0.5 + 0.5 * Math.sin(ph + 0.6)); l = rd(a.L, i0 + k - d) * am; r = rd(a.R, i0 + k - d) * am; }
    if (ln.lp) { l = fL(l, ln.lp); r = fR(r, ln.lp); }
    voL[o + k] += l * g * env * gL; voR[o + k] += r * g * env * gR;
  }
  for (let b = Math.floor(o / 480); b <= Math.floor((o + n) / 480); b++) voActive[b] = 1;
}

/* pljacka v16: a look-ahead peak limiter on the voice bus alone (ceiling Z.voPeak dBFS, default −1.5; 5 ms look-ahead, 60 ms
   release). The real takes are levelled by loudness (line.vol), and a few hard consonants (v02 „Pare", v03 „Hoćemo") then
   peaked over 0 dBFS on the bus and hit the master soft-clip; this catches only those transients. */
{
  const thr = 10 ** ((Z.voPeak ?? -1.5) / 20), look = idx(0.005), rel = 1 - Math.exp(-1 / (0.06 * SR));
  const need = new Float32Array(N);
  for (let i = 0; i < N; i++) { const a = Math.max(Math.abs(voL[i]), Math.abs(voR[i])); need[i] = a > thr ? thr / a : 1; }
  const gmin = new Float32Array(N), dq = [];
  for (let i = N - 1; i >= 0; i--) { while (dq.length && need[dq[dq.length - 1]] >= need[i]) dq.pop(); dq.push(i); while (dq[0] > i + look) dq.shift(); gmin[i] = need[dq[0]]; }
  let g = 1, worst = 1;
  const gr = new Float32Array(N);   // v17: the gain per sample, to report the reduction per line (+ how long it works)
  for (let i = 0; i < N; i++) { g = gmin[i] < g ? gmin[i] : g + (gmin[i] - g) * rel; voL[i] *= g; voR[i] *= g; worst = Math.min(worst, g); gr[i] = g; }
  process.stdout.write(`voice bus limiter: worst gain reduction ${(20 * Math.log10(worst)).toFixed(1)} dB\n`);
  const per = Object.values(lines).filter((ln) => !ln.layer).map((ln) => { const a = idx(ln.start), b = Math.min(N, idx(Object.values(lines).filter((x) => x.layer && lines[ln.id] && x.start >= ln.start && x.start < ln.end).reduce((m, x) => Math.max(m, x.end), ln.end)));
    let w = 1, act = 0; for (let i = a; i < b; i++) { w = Math.min(w, gr[i]); if (gr[i] < 0.989) act++; } return `${ln.id} ${(20 * Math.log10(w)).toFixed(1)} dB/${(act / SR * 1000).toFixed(0)} ms`; });
  process.stdout.write(`  per line (worst / time over 0.1 dB): ${per.join(" · ")}\n`);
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
for (const [cue, file, off, vol, peak, until, fadeOut] of Z.sfx || []) {   // pljacka v2: [.., until (cue or s: the sound fades out by then), fadeOut s]
  const at = cueT(cue) + off - peak + F1;
  place(file, at, vol, until != null ? cueT(until) - at : Infinity, until != null ? (fadeOut ?? 0.4) : 0.05);
}
for (const [list, file, vol, peak] of Z.sfxLists || []) {
  if (!Array.isArray(cues[list])) throw new Error(`sfxLists: cue "${list}" is not a list`);
  cues[list].forEach((tt) => place(file, tt - peak + F1, vol));
}
/* pljacka v7: chokes = a monophonic retrigger (a sampler choke group): [cue list, file, vol, onset s, cut fade s]. Hit k plays the
   file raw from its start, placed so its onset lands on the cue (+ F1); it is CUT at hit k+1 (a short fade-out that ends exactly on
   the new hit, against a click); the last hit plays the whole file out. Gain + edge fades only (an owner-supplied sound). */
for (const [list, file, vol, onset, fade] of Z.chokes || []) {
  if (!Array.isArray(cues[list])) throw new Error(`chokes: cue "${list}" is not a list`);
  const hits = cues[list];
  hits.forEach((h, k) => { const at = h - onset + F1, next = hits[k + 1];
    place(file, at, vol, next != null ? next + F1 - at : Infinity, next != null ? (fade ?? 0.008) : 0.05, rawL, rawR); });
}
for (const [file, a, b, vol] of Z.ambience || []) place(file, cueT(a), vol, cueT(b) - cueT(a), 0.4, fxL, fxR, true);
/* pljacka v13: sfxSeq = one DIFFERENT file per hit of a cue list: [cue list, files[], vol (number or per hit), peak (number or per hit)] */
/* pljacka v19: [.., duck dB]: a 5th element puts the list on its own bus that rides down by that much under ANY voice line (40 ms
   look-ahead, 30 ms down, 200 ms back), then joins the fx bus (the fight's hits under the CTA narrator) */
const [dkL, dkR] = buf();
let dkDb = null;
for (const [list, files, vol, peak, duckDb] of Z.sfxSeq || []) {
  if (!Array.isArray(cues[list])) throw new Error(`sfxSeq: cue "${list}" is not a list`);
  if (duckDb != null) dkDb = duckDb;
  cues[list].forEach((tt, k) => { const f = files[k % files.length], v = Array.isArray(vol) ? vol[k % vol.length] : vol, pk = Array.isArray(peak) ? peak[k % peak.length] : peak;
    place(f, tt - pk + F1, v, Infinity, 0.05, duckDb != null ? dkL : fxL, duckDb != null ? dkR : fxR); });
}
if (dkDb != null) {
  const down = dbg(dkDb), aA = 1 - Math.exp(-1 / (0.03 * SR)), aR = 1 - Math.exp(-1 / (0.2 * SR)), look = idx(0.04);
  let g = 1; for (let i = 0; i < N; i++) { const tgt = voActive[Math.floor((i + look) / 480)] ? down : 1; g += (tgt - g) * (tgt < g ? aA : aR); fxL[i] += dkL[i] * g; fxR[i] += dkR[i] * g; }
}
/* pljacka v13: stings = an owner-supplied clip on a cue, raw (past the master soft-clip, like the vine boom), with its own duck under
   the voice: [cue (where `peak` lands), file, vol, peak (s into the file), from (s into the file where the read starts), duck dB,
   free (s after the cue with no duck)]. 15 ms fade-in at the read point, 60 ms fade-out at the file's end. */
const [stL, stR] = buf();
for (const [cue, file, vol, peak, from, duckDb, free] of Z.stings || []) {
  const a = decode(P(file)), at = cueT(cue) + F1, o = idx(at - (peak - from)), i0 = idx(from), n = a.n - i0, fi = idx(0.015), fo = idx(0.06);
  for (let k = 0; k < n; k++) { const i = o + k; if (i < 0) continue; if (i >= N) break;
    const env = Math.min(1, k / fi, (n - k) / fo); stL[i] += a.L[i0 + k] * vol * env; stR[i] += a.R[i0 + k] * vol * env; }
  const down = 10 ** ((duckDb ?? -9) / 20), aA = 1 - Math.exp(-1 / (0.03 * SR)), aR = 1 - Math.exp(-1 / (0.2 * SR)), look = idx(0.04), fr0 = idx(at), fr1 = idx(at + (free ?? 0));
  let g = 1;
  for (let i = Math.max(0, o); i < Math.min(N, o + n); i++) {
    const tgt = i >= fr0 && i < fr1 ? 1 : voActive[Math.floor((i + look) / 480)] ? down : 1;
    g += (tgt - g) * (tgt < g ? aA : aR); stL[i] *= g; stR[i] *= g;
  }
  process.stdout.write(`sting: ${file} ${from}→ end, its ${peak} s on ${cue} (${cueT(cue).toFixed(3)}), film ${(at - (peak - from)).toFixed(3)}–${(at - (peak - from) + n / SR).toFixed(3)}\n`);
}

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
const SYNTH = !!M.synth && !M.file && !M.segments;
const clamp01 = (x) => Math.max(0, Math.min(1, x));   // pljacka v6: a supplied track (music.file) replaces the synthesized bed
if (SYNTH) {
  /* pljacka v5 bed (owner on v4: „MUSIC is really bad: far too chill… everything here should be dynamic and fast-paced"): a driving
     heist / trap track on the 128 grid, built in 16th steps: kick on every beat + syncopated pushes, clap + snare on 2 and 4, 16th
     hats with 1/32 and triplet rolls, off-beat open hats, a distorted 808 that slides between notes, a minor brass stab HOOK (two-bar
     call and answer), a 16th string ostinato, crashes and risers into every hit. Sections hang off the cues:
       0 → slam            tension intro: ticking hats, an 808 pulse, a riser into the door
       slam                THE DROP (crash + kick + brass chord), full kit + hook from here
       masks[]             a brass hit + an 808 slide up on each mask
       dmCut → dolazimo    the BUILD: snare roll 8ths → 16ths → 32nds, a noise riser, the strings climbing; the hook rests
       dolazimo            the HIT (crash, kick, long brass chord, 808), full again
       (v6: the deflate + tense bed under Senad are gone: full energy through his line, a riser + snare roll into)
       button              the huddle (the booking, Kenan back to work) · cta: BIGGEST (double brass, harder kick) · logo bells
     Never drops out at a cut; only the voice duck below. */
  const B = 60 / (M.bpm || 128), S16 = B / 4;
  const seg = (x, a_, b_) => Math.max(0, Math.min(1, (x - a_) / (b_ - a_)));
  const CH = [[41, [53, 56, 60]], [37, [53, 56, 61]], [39, [55, 58, 63]], [36, [52, 55, 60]]];   // Fm · Db · Eb · C (the dominant pull)
  const c0 = (cues.musicIn ?? 0), c1 = (cues.endIn ?? TOTAL) - 0.05, drop = cues.slam ?? 0;
  const BUT = cues.button ?? 1e9, CTA = cues.cta ?? 1e9;
  // v6 (owner: „the even-chiller music switch when Senad turns around: really bad, remove (no dip)"): no deflate / tense
  // sections any more: the bed carries on at full energy under Senad's line
  const sec = (tt) => tt < drop - 0.005 ? "intro" : cues.dmCut != null && tt >= cues.dmCut - 0.005 && tt < cues.dolazimo - 0.005 ? "build"
    : tt >= CTA - 0.005 ? "big" : "full";
  // ---- instruments ----
  const clap = (t0, g = 1) => { const f = lp(), h = lp(); add(t0, 0.3, (q) => { const n = rnd(), b = f(n, 5200) - h(f(n, 5200), 1100); const e = [0, 0.011, 0.022].reduce((a, d) => a + (q >= d ? Math.exp(-(q - d) * (d < 0.02 ? 90 : 16)) : 0), 0); return b * e * 1.1; }, 0.32 * g, 0.06, 0.25); };
  const ohat = (t0, g = 1) => { let pv = 0; const f = lp(); add(t0, 0.22, (q) => { const n = rnd(), v = n - pv; pv = n; return f(v, 9000) * Math.exp(-q * 14); }, 0.09 * g, -0.25, 0.1); };
  const crash = (t0, g = 1) => { let pv = 0; const f = lp(); add(t0, 2.2, (q) => { const n = rnd(), v = n - pv; pv = n; return f(v, 8000) * Math.exp(-q * 3.2) * Math.min(1, q / 0.002); }, 0.17 * g, 0, 0.4); };
  const rim = (t0, g = 1) => { const f = lp(), h = lp(); add(t0, 0.06, (q) => { const n = rnd(), b = f(n, 6500) - h(f(n, 6500), 2500); return (b * 1.2 + 0.5 * Math.sin(TAU * 1700 * q)) * Math.exp(-q * 70); }, 0.07 * g, 0.4, 0.15); };
  const k808 = (t0, dur, midi, from = null, g = 1) => { const f = lp(); let ph = 0; const fr = hz(midi), fr0 = from != null ? hz(from) : fr;
    add(t0, dur + 0.06, (q) => { const fq = from != null ? fr + (fr0 - fr) * Math.exp(-q / 0.05) : fr; ph += fq / SR;
      const env = Math.min(1, q / 0.004) * Math.exp(-q * 0.9) * (q > dur ? Math.exp(-(q - dur) * 60) : 1);
      return Math.tanh(2.6 * f(Math.sin(TAU * ph) + 0.25 * Math.sin(2 * TAU * ph), 900)) * env + 0.3 * Math.sin(TAU * 1200 * q) * Math.exp(-q * 300); }, 0.36 * g); };
  const brass = (t0, dur, notes, g = 1, bright = 1, slide = 0) => notes.forEach((m, j) => [-0.08, 0.08].forEach((det, k) => {
    const f = lp(), f2 = lp(); let ph = (j * 0.31 + k * 0.5) % 1;
    add(t0, dur + 0.12, (q) => { const fr = hz(m + det + slide * Math.min(1, q / Math.max(0.05, dur))); ph += fr / SR;
      const cut = (700 + 3800 * bright * Math.exp(-q * 7)) * (q > dur ? Math.exp(-(q - dur) * 12) : 1);
      const env = Math.min(1, q / 0.008) * (0.75 + 0.25 * Math.exp(-q * 9)) * (q > dur ? Math.exp(-(q - dur) * 30) : 1);
      return Math.tanh(1.6 * f2(f(2 * (ph % 1) - 1, cut), cut)) * env; }, 0.055 * g, (k ? 0.3 : -0.3) * (j % 2 ? 1 : -0.6), 0.3); }));
  const str = (t0, midi, g = 1, len = S16 * 0.8) => { const f = lp(); let ph = 0; const fr = hz(midi);
    add(t0, len + 0.05, (q) => { ph += fr / SR; const env = Math.min(1, q / 0.004) * Math.exp(-q * 9) * (q > len ? Math.exp(-(q - len) * 40) : 1); return f(2 * (ph % 1) - 1, 2600) * env; }, 0.05 * g, 0.35, 0.35); };
  const riser = (t0, dur, g = 1) => { const f = lp(), h = lp(); add(t0, dur, (q) => { const k = q / dur, n = rnd(), x = f(n, 400 + 7000 * k * k); return (x - h(x, 300)) * k * k * 1.4 + 0.25 * Math.sin(TAU * (200 * q + 500 * q * k)) * k; }, 0.2 * g, 0, 0.3); };
  // ---- the grid, 16th by 16th ----
  const nSteps = Math.ceil((c1 - c0) / S16);
  for (let s = 0; s < nSteps; s++) {
    const tt = c0 + s * S16, st = s % 16, bar = Math.floor(s / 16), [root, ch] = CH[bar % 4], S = sec(tt + 0.001);
    if (S === "intro") { hat(tt, st % 2 ? 0.45 : 0.8); if (st % 2 === 0) k808(tt, S16 * 1.6, root, null, 0.55);
      // zatvoreno: the sneaky intro drives (half-time kick + clap, a rim on the off-16ths, a quiet string tick): sneaky, never chill
      if (M.style === "heist-trap" && M.noDropHit) { if (st === 0 || st === 10) kick(tt, 0.85); if (st === 8) { clap(tt, 0.8); snare(tt, 0.5); } if (st % 2 === 1) rim(tt + S16 / 2, 0.7);
        if (st % 4 === 0) str(tt, [ch[0] + 12, ch[2] + 12, ch[1] + 12, ch[2] + 12][(st / 4) % 4], 0.35); }
      continue; }
    const big = S === "big", build = S === "build";
    // v5: the voice carve: the brass hook and the strings (they sit in the voice's range) drop to 35 % under a spoken line
    const vc = [0, 0.06, 0.12, 0.18].some((d) => voActive[Math.floor(idx(tt + d) / 480)]) ? 0.35 : 1;
    // kick: every beat + the pushes (not under the build's snare roll: the build has its own four-on-the-floor)
    if (st % 4 === 0) kick(tt, big ? 1.2 : 1.05);
    else if (!build && (st === 7 || st === 14 || (st === 10 && bar % 2))) kick(tt, 0.62);
    if (!build) { if (st === 4 || st === 12) { clap(tt, big ? 1.1 : 1); snare(tt, 0.7); } if (st === 15 && bar % 2) snare(tt, 0.35); }
    // hats: 16ths, accented 8ths, 1/32 rolls on the 2nd half of beats 2 and 4 of every bar, triplet rolls at the end of every
    // 2nd bar; a rim/shaker on the off-16ths' 32nd (constant motion)
    if (bar % 2 === 1 && st >= 12) [0, 1, 2].forEach((r) => hat(tt + r * S16 / 3, 0.35 + 0.1 * r));
    else if (st === 6 || st === 7 || st === 14 || st === 15) [0, 1].forEach((r) => hat(tt + r * S16 / 2, 0.4 + 0.15 * r));
    else hat(tt, st % 2 ? 0.38 : 0.75);
    if (st % 2 === 1) rim(tt + S16 / 2, big ? 1.2 : 0.9);
    if (st % 4 === 2 && !build) ohat(tt, big ? 1.1 : 0.9);
    // 808: a two-bar pattern with slides (up into the push, down into the next bar)
    const pat = { 0: [root, S16 * 2.6, null], 3: [root, S16 * 2.5, null], 6: [root + 12, S16 * 1.5, root], 8: [root, S16 * 1.8, null], 10: [root + 3, S16 * 2.6, root], 14: [root - 2, S16 * 1.8, root + 3] };
    if (!build && pat[st]) k808(tt, pat[st][1], pat[st][0], pat[st][2], big ? 1.1 : 1);
    if (build && st % 2 === 0) k808(tt, S16 * 1.6, root, null, 0.8);
    // the brass hook: two-bar call (stabs on 0, 3, 6, a held chord on 10) and answer (0, 3, then up on 8 and 12)
    if (!build) {
      const call = bar % 2 === 0, hk = call ? { 0: 1.6, 3: 0.9, 6: 0.9, 10: 3.2 } : { 0: 1.6, 3: 0.9, 8: 1.2, 12: 2.6 };
      if (hk[st]) brass(tt, S16 * hk[st], ch.map((n) => n + (!call && st >= 8 ? 2 : 0)), (big ? 1.25 : 0.95) * vc, big ? 1.2 : 1);
      if (big && hk[st]) brass(tt, S16 * hk[st], ch.map((n) => n + 12), 0.45 * vc, 1.3);
    }
    // strings: a 16th ostinato (always in the full sections, climbing in the build)
    const arp = [ch[0] + 12, ch[2] + 12, ch[1] + 12, ch[2] + 12];
    if (build) str(tt, arp[st % 4] + Math.floor(seg(tt, cues.dmCut, cues.dolazimo) * 7), 0.7 + 0.8 * seg(tt, cues.dmCut, cues.dolazimo));
    else str(tt, arp[st % 4], (big ? 0.8 : 0.6) * vc);
  }
  // (v6: the dark drone under the old deflate/tense part is gone with it)
  // the build: a snare roll speeding up (8ths → 16ths → 32nds) + a riser, landing on „Dolazimo."
  if (cues.dmCut != null && cues.dolazimo != null) {
    const a = cues.dmCut, b = cues.dolazimo, L = b - a;
    for (let tt = a; tt < b - 0.01;) { const k = (tt - a) / L, d = k < 0.4 ? B / 2 : k < 0.75 ? B / 4 : B / 8; snare(tt, 0.35 + 0.65 * k); tt += d; }
    riser(a + L * 0.25, L * 0.75, 1.1);
    crash(b, 1.1); kick(b, 1.3); brass(b, B * 1.6, [53, 56, 60, 65], 1.4, 1.3); k808(b, B * 1.8, 41, 53, 1.2);
  }
  // the door slam IS the drop; a short riser from frame 0 into it
  if (M.noDropHit) { /* zatvoreno: the build starts at the peek (no hit there); the hit is on the faces (dolazimo) */ } else {
  if (drop > 0.2) riser(c0, drop - c0, 0.9);
  crash(drop + 0.12, 0.6); kick(drop, 0.8); brass(drop + 0.12, B * 0.9, [53, 56, 60, 65], 0.75, 1.2); k808(drop + 0.06, B * 1.4, 41, 29, 0.7); }   // a touch under the door: the bang must read
  // one brass hit + an 808 slide up per mask
  // v7: the 808 slide under each mask is gone (it sat in the same sub range as the owner's vine boom on each mask and muddied it);
  // the brass stab stays (above the boom, it doesn't clash)
  (cues.stabs || []).forEach((tt, i) => { const r = [53, 49, 51, 48][i % 4]; brass(tt, B * 0.4, [r + 12, r + 15, r + 19], 1.2, 1.5); });
  // into the button: a riser + a snare roll over the last beats of the Zakazano, the crash on the booking
  if (BUT < 1e8) { riser(BUT - 1.5 * B, 1.5 * B, 0.9); for (let i = 0; i < 8; i++) snare(BUT - B + i * B / 8, 0.35 + 0.08 * i); crash(BUT, 1.0); kick(BUT, 1.25); }
  if (CTA < 1e8) crash(CTA, 0.9);
  if (cues.endLogo != null && cues.endIn != null) {
    [60, 63, 65, 68, 72].forEach((m, i) => bell(cues.endLogo + 0.1 + i * 0.1, m + 12, 0.9, (i - 2) * 0.28));
    crash(cues.endIn, 0.8); kick(cues.endIn + 0.05, 1.0);
    k808(cues.endIn + 0.05, TOTAL - cues.endIn - 0.6, 41, 36, 0.8);
    pad(cues.endIn, TOTAL - cues.endIn - 1.0, [53, 56, 60, 63, 65, 72], 1600, 1.1, 0.4, 1.2);
    brass(cues.endLines, 1.8, [53, 56, 60, 65], 0.7, 0.8);
  }
} else if (M.segments) {
  /* pljacka v15: music.segments = [{ file, in, at, gain }, …]: several real tracks back to back. Segment k plays `file` from `in`
     (s into the track) at film time `at` (s, or a cue name; the first one at 0) up to the next segment's `at`, unlooped. At each
     switch: a hard cut with an equal crossfade of music.xfade s (default 0.03) centred on the switch (the new track starts reading
     xfade/2 before its `in`). A 20 ms fade-in at the start, the film's last music.fadeOut s fade out (default 1.5). */
  const segs = M.segments.map((s) => ({ ...s, at: s.at == null ? 0 : cueT(s.at) })), xf = M.xfade ?? 0.03, fo = idx(M.fadeOut ?? 1.5), fi = idx(0.02), h = xf / 2;
  segs.forEach((s, k) => {
    const a = decode(P(s.file)), g = s.gain ?? 1, nx = segs[k + 1];
    const s0 = k ? s.at - h : 0, s1 = nx ? nx.at + h : TOTAL + 0.05;
    for (let i = Math.max(0, idx(s0)); i < Math.min(N, idx(s1)); i++) {
      const tt = i / SR, j = idx((s.in ?? 0) + tt - s.at); if (j < 0 || j >= a.n) continue;
      const xin = k ? clamp01((tt - (s.at - h)) / xf) : Math.min(1, i / fi), xout = nx ? clamp01(((nx.at + h) - tt) / xf) : 1;
      const e = g * Math.min(xin, xout, (N - i) / fo); muL[i] += a.L[j] * e; muR[i] += a.R[j] * e;
    }
    process.stdout.write(`music ${k + 1}: ${s.file} from ${(s.in ?? 0).toFixed(3)} s at film ${s.at.toFixed(3)}${nx ? ` → cut at ${nx.at.toFixed(3)} (file ${((s.in ?? 0) + nx.at - s.at).toFixed(3)} s)` : " → the end"}\n`);
  });
} else if (M.file) {
  /* pljacka v6: a real track as the bed: music: { file: "source/music/<file>.mp3", in: <s into the track>, gain, fadeOut: <s> }.
     ONE continuous, unlooped read from `in` (no edits, no per-hit ducking; only the voice duck below), a short fade-in (20 ms)
     and a fade-out over the last `fadeOut` s of the film (default 1.5). music.volume still sets the level in the mix. */
  const a = decode(P(M.file)), off = idx(M.in ?? 0), g = M.gain ?? 1, n = Math.min(N, a.n - off), fo = idx(M.fadeOut ?? 1.5), fi = idx(0.02);
  if (n < N) process.stdout.write(`music: ${M.file} from ${M.in ?? 0} s runs out ${((N - n) / SR).toFixed(2)} s before the film ends\n`);
  for (let i = 0; i < n; i++) { const e = g * Math.min(1, i / fi, (N - i) / fo); muL[i] += a.L[off + i] * e; muR[i] += a.R[off + i] * e; }
}
/* pljacka v13: music.cuts = the bed gets out of the way (an owner-supplied sting): [from cue, to cue, dB, fade down s, fade back s];
   the fade down ends ON `from`, the fade back starts on `to` */
for (const [a0, b0, db, fd, fu] of M.cuts || []) {
  const A = cueT(a0) + F1, B = cueT(b0) + F1, d = 10 ** (db / 20);
  for (let i = Math.max(0, idx(A - fd)); i < Math.min(N, idx(B + fu)); i++) { const s = i / SR;
    const k = s < A ? (s - (A - fd)) / fd : s < B ? 1 : 1 - (s - B) / fu, gg = 1 + (d - 1) * Math.max(0, Math.min(1, k)); muL[i] *= gg; muR[i] *= gg; }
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
if (SYNTH) { reverb(rvL, muL, 0); reverb(rvR, muR, 23); }
// duck the music under the voice (−5 dB, 120 ms attack, 350 ms release)
{
  let g = 1; const down = 10 ** (-5 / 20),   /* v5: −7 → −5 dB: the bed stays driving under the lines */ aA = 1 - Math.exp(-1 / (0.12 * SR)), aR = 1 - Math.exp(-1 / (0.35 * SR));
  const look = idx(0.08);
  for (let i = 0; i < N; i++) {
    const tgt = voActive[Math.floor((i + look) / 480)] ? down : 1;
    g += (tgt - g) * (tgt < g ? aA : aR);
    muL[i] *= g; muR[i] *= g;
  }
  /* v7: the raw bus (the last vine boom's tail runs into Haris's „Mjesec dana…", 0.7 s after the hit, at near its peak level) rides
     down under the voice like the music does, deeper (a gain ride only; before the voice it is untouched, and nothing is cut) */
  let gr = 1; const downR = 10 ** ((Z.rawDuck ?? -12) / 20), r0 = cues.masks ? idx(cues.masks[cues.masks.length - 1] + F1 + 0.05) : 0;   // only the last tail
  for (let i = r0; i < N; i++) {
    const tgt = voActive[Math.floor((i + look) / 480)] ? downR : 1;
    gr += (tgt - gr) * (tgt < gr ? aA : aR);
    rawL[i] *= gr; rawR[i] *= gr;
  }
}
for (let i = 0; i < N; i++) { rawL[i] += stL[i]; rawR[i] += stR[i]; }   // v13: the stings (their own duck, above)
/* v19: line.fx.duck = the fx (+ raw) and music buses ride down under THIS line only (fast attack + release, the gain is fully down
   as the line starts: the look-ahead = the attack), on top of the music's normal voice duck */
for (const ln of Object.values(lines)) {
  const D = ln.fxp && ln.fxp.duck; if (!D) continue;
  const att = D.att ?? 0.015, rel = D.rel ?? 0.08, a = idx(ln.start - att), b = idx(ln.end), aA = 1 - Math.exp(-1 / (att / 3 * SR)), aR = 1 - Math.exp(-1 / (rel / 3 * SR));
  for (const [bufs, db] of [[[fxL, fxR, rawL, rawR], D.fx ?? 0], [[muL, muR], D.music ?? 0]]) {
    if (!db) continue; const down = dbg(db); let g = 1;
    for (let i = Math.max(0, a - 1); i < Math.min(N, b + idx(rel * 4)); i++) { const tgt = i >= a && i < b ? down : 1; g += (tgt - g) * (tgt < g ? aA : aR); bufs.forEach((B) => (B[i] *= g)); }
  }
  process.stdout.write(`${ln.id} duck: fx ${D.fx ?? 0} dB, music ${D.music ?? 0} dB over ${ln.start.toFixed(2)}–${ln.end.toFixed(2)} (att ${att * 1000} ms, rel ${rel * 1000} ms)\n`);
}

// ---- master ----
const MUSIC = Z.music ? (M.volume ?? 0.5) : 0, FX = 0.9, VO = 1.0;
const outL = new Float32Array(N), outR = new Float32Array(N);
for (let i = 0; i < N; i++) {
  // v7: the raw bus (the owner's vine boom) is added AFTER the master soft-clip, so it is not saturated; it then shares the mix's
  // loudness gain + peak limiter like everything else
  outL[i] = Math.tanh((muL[i] * MUSIC + fxL[i] * FX + voL[i] * VO) * 1.1) / 1.1 + rawL[i] * FX;
  outR[i] = Math.tanh((muR[i] * MUSIC + fxR[i] * FX + voR[i] * VO) * 1.1) / 1.1 + rawR[i] * FX;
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
wav(P("assets/audio/raw.wav"), rawL, rawR, FX);   // v7: the vine boom stem (QA: its level over the bed, the choke)
// loudness: −14 LUFS integrated, true peak ≤ −1 dBTP. Gain to the target, then a look-ahead peak limiter at −1.5 dBFS
// (sample) catches the few peaks the gain pushes over; re-measured after.
wav(P("assets/audio/mix.wav"), outL, outR);
const sum = (txt) => (txt = txt.split("Summary:").pop(), { I: Number(/I:\s+(-?[\d.]+) LUFS/.exec(txt)?.[1]), peak: Number(/Peak:\s+(-?[\d.]+) dBFS/.exec(txt.split("True peak:").pop())?.[1]) });
const lufsOf = (f) => spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr.toString();
const LUFS = -14, TP = -1.0;
let m = sum(lufsOf(P("assets/audio/mix.wav")));
const LIM = [];   // v7: the limiter's gain per 10 ms (QA)
function limit(gain) {
  const thr = 10 ** (-2.5 / 20), look = idx(0.005)   /* v5: −2.5 (the hot burst-in SFX made −1.5 overshoot to +0.7 dBTP between samples) */, rel = 1 - Math.exp(-1 / (0.08 * SR));
  const need = new Float32Array(N);
  for (let i = 0; i < N; i++) { const a = Math.max(Math.abs(outL[i]), Math.abs(outR[i])) * gain; need[i] = a > thr ? thr / a : 1; }
  // min over the look-ahead window (so the gain is already down when the peak arrives), then a smooth release
  const gmin = new Float32Array(N); const dq = [];
  for (let i = N - 1; i >= 0; i--) { while (dq.length && need[dq[dq.length - 1]] >= need[i]) dq.pop(); dq.push(i); while (dq[0] > i + look) dq.shift(); gmin[i] = need[dq[0]]; }
  let g = 1; LIM.length = 0;
  for (let i = 0; i < N; i++) { g = gmin[i] < g ? gmin[i] : g + (gmin[i] - g) * rel; outL[i] *= g * gain; outR[i] *= g * gain; if (i % 480 === 0) LIM.push(g); }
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

{ const worst = (a, b) => { let m = 1; for (let k = Math.floor(a * 100); k < Math.min(LIM.length, b * 100); k++) m = Math.min(m, LIM[k]); return (20 * Math.log10(m)).toFixed(1); };
  console.log(`limiter: worst gain reduction ${worst(0, TOTAL)} dB overall · masks ${(cues.masks || []).map((h) => worst(h, h + 0.5)).join(" / ")} dB · after the last mask ${cues.masks ? worst(cues.masks[3] + 0.5, cues.masks[3] + 2) : "-"} dB`); }
console.log(`film ${TOTAL} s · ${Object.keys(lines).length} lines · ${caps.length} subtitles · mix ${m.I} LUFS, true peak ${m.peak} dBTP`);
console.log(Object.values(lines).map((l) => `${l.id} ${l.start.toFixed(2)}–${l.end.toFixed(2)}`).join("  "));
console.log("cues:", Object.entries(cues).map(([k, v]) => `${k} ${Array.isArray(v) ? `[${v.join(", ")}]` : v}`).join(" · "));
