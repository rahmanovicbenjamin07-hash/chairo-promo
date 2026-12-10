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
    const r = spawnSync(py, [P("tools/tts.py"), V.id, V.rate || "+0%", mf, jf, text, V.pitch || "+0Hz", V.volume || "+0%"], { encoding: "utf8" });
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

/* ponoc round 7: line.maxPause (s) closes every silence INSIDE a TTS take that is longer than maxPause (edge puts ≈0.3–0.8 s
   at a comma/full stop). Silence = 5 ms frames under −40 dBFS RMS between the first and last speech frame; a long run keeps
   maxPause/2 on each side (the word tails stay whole) and the middle is cut out. The letter times shift with the audio, so
   cues and subtitles follow. The cached mp3/json stay as spoken (the cut is done here, every build). */
function closePauses(line, audio, st, en, maxPause) {
  const F = Math.round(SR * 0.005), nf = Math.floor(audio.n / F), thr = 10 ** (-40 / 20);
  const quiet = new Uint8Array(nf);
  for (let f = 0; f < nf; f++) {
    let s = 0; for (let i = f * F; i < (f + 1) * F; i++) s += (audio.L[i] * audio.L[i] + audio.R[i] * audio.R[i]) / 2;
    quiet[f] = Math.sqrt(s / F) < thr ? 1 : 0;
  }
  let f0 = 0; while (f0 < nf && quiet[f0]) f0++;
  let f1 = nf - 1; while (f1 > f0 && quiet[f1]) f1--;
  const cuts = [];   // [from, to) in samples, removed
  const keep = Math.round((maxPause / 2) * SR);
  for (let f = f0; f <= f1; f++) {
    if (!quiet[f]) continue;
    let g = f; while (g <= f1 && quiet[g]) g++;
    const a = f * F, b = g * F;
    if (b - a > maxPause * SR) cuts.push([a + keep, b - keep]);
    f = g;
  }
  if (!cuts.length) return { audio, st, en };
  const removed = cuts.reduce((s, [a, b]) => s + (b - a), 0), n = audio.n - removed;
  const L = new Float32Array(n), R = new Float32Array(n);
  let o = 0, p = 0;
  for (const [a, b] of [...cuts, [audio.n, audio.n]]) { L.set(audio.L.subarray(p, a), o); R.set(audio.R.subarray(p, a), o); o += a - p; p = b; }
  const map = (x) => { let s = x * SR, d = 0; for (const [a, b] of cuts) { if (s >= b) d += b - a; else if (s > a) d += s - a; } return (s - d) / SR; };
  process.stdout.write(`${line.id}: closed ${cuts.length} pause(s) to ${maxPause} s (${cuts.map(([a, b]) => `${(a / SR).toFixed(2)}+${((b - a) / SR).toFixed(2)}`).join(", ")} s cut)\n`);
  return { audio: { L, R, n, dur: n / SR }, st: st.map(map), en: en.map(map) };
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
    let audio = decode(P(file), tempo !== 1 ? `atempo=${tempo}` : null);
    const [x0] = alignTake([line], wfile, file);
    let x = { ...x0, s0: x0.s0 / tempo, e1: x0.e1 / tempo, times: x0.times.map((v) => v / tempo) };
    // round 9: line.maxPause works on recorded takes too (v09: the owner's take has two ≈0.2 s comma pauses). Not with join/to/from.
    if (line.maxPause != null) {
      if (line.join || line.to != null || line.from != null) throw new Error(`${line.id}: maxPause can't be combined with join / to / from`);
      const r = closePauses(line, audio, [x.s0, x.e1, ...x.times], [x.s0, x.e1, ...x.times], line.maxPause);
      audio = r.audio; x = { ...x, s0: r.st[0], e1: r.st[1], times: r.st.slice(2) };
    }
    const thr = fileThr, loud = (i) => Math.abs(audio.L[i]) > thr || Math.abs(audio.R[i]) > thr;
    // line.from / line.to (seconds in the file, before tempo): skip a breath the take opens or ends with
    let i0 = Math.round(((line.from ?? 0) / tempo) * SR); while (i0 < audio.n && !loud(i0)) i0++;
    let i1 = Math.min(audio.n, Math.round(((line.to ?? Infinity) / tempo) * SR)) - 1; while (i1 > i0 && !loud(i1)) i1--;
    const head = line.head ?? 0.015, tail = line.tail ?? 0.06;
    const pj = line.join ? lines[prevLine?.id] : null;
    if (line.join && (!pj || pj.file !== file)) throw new Error(`${line.id}: join needs the previous line on the same file`);
    const trim0 = pj ? pj.trim1 : Math.max(0, i0 / SR - head), trim1 = Math.min(audio.dur, (i1 + 1) / SR + tail);
    t += pj ? 0 : (line.gap ?? 0.3);
    const start = pj ? pj.endExact : t;
    t = start + (trim1 - trim0);
    if (pj) pj.fadeOut = 0;
    lines[line.id] = { id: line.id, start: r3(start), end: r3(t), endExact: t, file, text: x.text, times: x.times.map((v) => r3(start + Math.max(0, v - trim0))),
      trim0, trim1, audio, gain: line.gain, fadeIn: pj ? 0 : Math.max(0.003, Math.min(0.008, head)), fadeOut: 0.05, joinOf: pj ? pj.id : null };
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
  if (line.maxPause != null) ({ audio, st, en } = closePauses(line, audio, st, en, line.maxPause));
  const first = chars.findIndex((c) => c.trim() !== "");
  let last = chars.length - 1; while (last > 0 && chars[last].trim() === "") last--;
  // round 3: trim to the voice itself (first/last sample over −50 dBFS, as fileLine does), not edge's word boundaries, which sat
  // 0.1–0.3 s off and left long silences between lines. A short head/tail of room keeps every word whole.
  const thr = 10 ** (-50 / 20), loud = (i) => Math.abs(audio.L[i]) > thr || Math.abs(audio.R[i]) > thr;
  let i0 = 0; while (i0 < audio.n && !loud(i0)) i0++;
  let i1 = audio.n - 1; while (i1 > i0 && !loud(i1)) i1--;
  const trim0 = Math.max(0, i0 / SR - 0.02), trim1 = Math.min(audio.dur, (i1 + 1) / SR + 0.08);
  void first; void last;
  t += line.gap ?? 0.3;
  const start = t;
  t = start + (trim1 - trim0);
  // the cache is keyed on the clean text, the times index into the same string
  lines[line.id] = { id: line.id, start: r3(start), end: r3(t), text: meta.text, times: st.map((x) => r3(start + Math.max(0, x - trim0))), trim0, trim1, audio, gain: line.gain };
  process.stdout.write(`${line.id.padEnd(5)} ${(line.who || "").padEnd(6)} file ${trim0.toFixed(3)}–${trim1.toFixed(3)} → film ${start.toFixed(2)}–${t.toFixed(2)}  ${meta.text}\n`);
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
    const txt = shown[k] ?? parts[k];
    if (txt === "") return;   // round 5: an empty cap part = no subtitle for that part (cta1: the CTA text is on screen)
    caps.push([r3(a), r3(b), txt]);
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
  const g = (gcnt[G] ? TARGET_RMS / Math.sqrt(gss[G] / gcnt[G]) : 1) * 10 ** ((ln.gain || 0) / 20);   // line.gain (dB): one line louder (v02b)
  const o = ln.joinOf ? endAt[ln.joinOf] : idx(ln.start), fi = idx(ln.fadeIn ?? 0.01), fo = idx(ln.fadeOut ?? 0.01);
  endAt[ln.id] = o + n;
  for (let k = 0; k < n && o + k < N; k++) {
    const env = Math.min(1, fi ? k / fi : 1, fo ? (n - k) / fo : 1);
    voL[o + k] += a.L[i0 + k] * g * env; voR[o + k] += a.R[i0 + k] * g * env;
  }
  for (let b = Math.floor(o / 480); b <= Math.floor((o + n) / 480); b++) voActive[b] = 1;
}

// ---- the phone ring: a generic two-tone trill, synthesized here (no licence needed; not the iOS ringtone, not marimba) ----
// One ring = two 0.38 s bursts 0.18 s apart (the classic double-ring cadence). Each burst trills between 1060 and 1330 Hz
// at 20 Hz with a soft square-ish body (odd harmonics, low-passed) so it reads as "a phone", small and a bit plasticky.
{
  const RS = SR, dur = 0.98, n = Math.round(dur * RS), out = new Float32Array(n);
  let ph = 0, y = 0;
  const bursts = [[0, 0.38], [0.56, 0.38]];
  for (let i = 0; i < n; i++) {
    const t = i / RS;
    let env = 0;
    for (const [b0, bl] of bursts) if (t >= b0 && t < b0 + bl) { const q = t - b0; env = Math.min(1, q / 0.012) * Math.min(1, (bl - q) / 0.03); }
    const f = Math.floor(t * 40) % 2 ? 1330 : 1060;          // the trill: 20 Hz alternation
    ph += f / RS;
    const x = Math.sin(2 * Math.PI * ph) + 0.33 * Math.sin(6 * Math.PI * ph) + 0.18 * Math.sin(10 * Math.PI * ph);
    y += (1 - Math.exp(-2 * Math.PI * 3800 / RS)) * (x - y);   // soften the edges
    out[i] = y * env * 0.5;
  }
  const pcm = Buffer.alloc(44 + n * 4);
  for (let i = 0; i < n; i++) { const v = Math.round(Math.max(-1, Math.min(1, out[i])) * 32767); pcm.writeInt16LE(v, 44 + i * 4); pcm.writeInt16LE(v, 46 + i * 4); }
  pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + n * 4, 4); pcm.write("WAVE", 8); pcm.write("fmt ", 12); pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20);
  pcm.writeUInt16LE(2, 22); pcm.writeUInt32LE(RS, 24); pcm.writeUInt32LE(RS * 4, 28); pcm.writeUInt16LE(4, 32); pcm.writeUInt16LE(16, 34); pcm.write("data", 36); pcm.writeUInt32LE(n * 4, 40);
  writeFileSync(P("assets/sfx/ring.wav"), pcm);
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
// marimba: a struck bar (fundamental + the 4th partial that dies fast), warm and woody
function marimba(t0, midi, g = 1, pan = 0) {
  const fr = hz(midi), f = lp();
  add(t0, 0.9, (q) => f((Math.sin(TAU * fr * q) + 0.45 * Math.sin(TAU * fr * 3.93 * q) * Math.exp(-q * 30) + 0.12 * Math.sin(TAU * fr * 9.2 * q) * Math.exp(-q * 70)) * Math.min(1, q / 0.002) * Math.exp(-q * 5.5), 3200), 0.11 * g, pan, 0.25);
}
// upright bass: plucked, round, a little thump at the start
function upright(t0, dur, midi, g = 1) {
  const fr = hz(midi), f = lp();
  add(t0, dur + 0.1, (q) => { const env = Math.min(1, q / 0.006) * Math.exp(-q * 2.4) * (q > dur ? Math.exp(-(q - dur) * 30) : 1); return Math.tanh(1.8 * f(Math.sin(TAU * fr * q) + 0.35 * Math.sin(TAU * 2 * fr * q) * Math.exp(-q * 8) + 0.2 * rnd() * Math.exp(-q * 90), 700)) * env; }, 0.5 * g);
}
// brushed hat: a soft swish of high noise
function brush(t0, g = 1, len = 0.16) {
  const f = lp(), h = lp();
  add(t0, len, (q) => { const n = rnd(); const v = n - h(n, 2500); return f(v, 9000) * Math.min(1, q / 0.01) * Math.exp(-q * (1 / len) * 4); }, 0.07 * g, 0.3, 0.05);
}
// hand clap: three quick noise bursts, mid band
function clap(t0, g = 1) {
  const f = lp(), h = lp();
  add(t0, 0.25, (q) => { const n = rnd(), b = f(n, 2600) - h(f(n, 2600), 800); const e = (q < 0.012 ? 1 : q < 0.022 ? 0.2 : 1) * (q < 0.01 ? 1 : q < 0.02 ? 0.6 : 1); return b * e * Math.exp(-q * 22) * 2.2; }, 0.22 * g, -0.15, 0.35);
}
if (M.synth) {
  /* Ponoć: poziv's 108 BPM groove in F (F – Dm – Bb – C), staged on the story.
     0 → cues.hit: the night: marimba 8ths + upright bass + a light shaker only (sleepy, but moving; the ring sits on top).
     cues.hit (the lamp click, beat-snapped): the drop: kick + claps + four-on-the-floor in, a bass hit + chord stab on the one.
     cues.rewind → +rewindD: the tape rewind (the music itself, reversed and sped up, below), then the groove picks up again.
     cues.done ("Zakazano"): bell + high marimba runs. cues.cta: the biggest. cues.brand: resolves on a held F chord. */
  const B = 60 / (M.bpm || 108), SW = 0.53;
  const CH = [[41, [65, 69, 72, 77]], [38, [62, 65, 69, 74]], [46, [65, 70, 74, 77]], [36, [64, 67, 72, 76]]];
  const PAT = [0, 2, 1, 3, 2, 1, 3, 2], BAS = [0, 0, 12, 0, 7, 0, 10, 7];
  const hit = cues.hit ?? 0, lift2 = cues.done ?? Infinity, ctaT = cues.cta ?? Infinity, rest0 = cues.brand ?? Infinity;
  for (let b = 0; b * B < TOTAL; b++) {
    const tt = b * B, bar = Math.floor(b / 4), pos = b % 4, [root, notes] = CH[bar % 4];
    if (tt >= rest0 - 0.02) break;
    const L1 = tt >= hit - 0.05, L2 = tt >= lift2 - 0.05, cta = tt >= ctaT - B * 0.5;
    [0, SW].forEach((o, k) => marimba(tt + o * B, notes[PAT[(pos * 2 + k) % 8]], (k ? 0.8 : 1) * (L1 ? 1 : 0.8), k ? 0.25 : -0.2));
    if (L1 && (pos === 1 || pos === 3)) marimba(tt + SW * B, notes[(pos + bar) % 4] + 12, cta ? 0.7 : 0.5, 0.4);
    if (cta && pos === 0) keys(tt, B * 1.7, notes.slice(0, 3), 1.1, 1.2);
    [0, SW].forEach((o, k) => {
      const n = BAS[(pos * 2 + k) % 8];
      if (k && !cta && pos % 2 === 0) return;
      upright(tt + o * B, B * (k ? 0.4 : 0.5), root + n, (k ? 0.65 : 0.9) * (L1 ? 1 : 0.75));
    });
    if (L1) {
      kick(tt, cta ? 0.95 : 0.8);
      if (pos === 1 || pos === 3) { clap(tt, cta ? 1.15 : 1); if (cta) snare(tt, 0.7); }
      brush(tt + B / 2, cta ? 0.9 : 0.7, 0.22);
    }
    for (let k = 0; k < 4; k++) brush(tt + k * B / 4, (k === 2 ? 0.9 : k ? 0.45 : 0.6) * (L1 ? 1 : 0.6), 0.06);
    if (L2 && !cta && pos === 3) [0, 1, 2].forEach((i) => marimba(tt + i * B / 4, notes[i + 1] + 12, 0.45, 0.45));
  }
  if (Number.isFinite(cues.hit)) { kick(hit, 1.1); upright(hit, B * 1.5, 29, 1.2); keys(hit, B * 1.2, [65, 69, 72, 77], 1.3, 1.3); }
  if (Number.isFinite(lift2)) bell(lift2 + 0.02, 77, 0.6, 0.2);
  if (Number.isFinite(rest0)) {
    const hold = Math.max(0.5, TOTAL - rest0), G = 1.78;
    kick(rest0, 0.9 * G);
    [65, 69, 72, 77, 81].forEach((m, i) => marimba(rest0 + i * 0.06, m, G, (i - 2) * 0.2));
    [72, 76, 79, 84].forEach((m, i) => bell((cues.endLogo ?? rest0) + 0.15 + i * 0.13, m, 0.75 * G, (i - 1.5) * 0.3));
    upright(rest0, hold, 29, 0.9 * G);
    pad(rest0, hold, [53, 57, 60, 65, 69], 1600, 1.3 * G, 0.25, 0.8);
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
if (M.synth && Number.isFinite(cues.rewind)) {
  /* round 4 (owner: the DJ sample "feels out of place"): the bed ITSELF spins back, the way a DJ drags a record backwards.
     The last REW_SRC s of the bed before cues.rewind are read backwards with a varispeed (speed and pitch move together,
     like vinyl): fast at first (×R0), slowing to ×R1 at the end, so it covers REW_SRC s of music in REW_OUT s. Then a short
     silence, and the groove comes back on the 23:59 scene (cues.mroom = rewind + rewindD). Done before the voice duck (no
     voice runs under the rewind), so it sits at the bed's own level; REW_GAIN trims it. The old sample (assets/sfx/dj-rewind.wav)
     is kept, unused. The rate curve is r(u) = R1 + (R0 − R1)·(1 − u)^1.3 (u = 0…1 over the output), scaled so ∫r = REW_SRC. */
  const REW_SRC = 1.2, REW_GAP = 0.14, REW_GAIN = 0.95;
  const i0 = idx(cues.rewind), n = idx(cues.rewindD || 0.8), fe = idx(0.03);
  const nOut = n - idx(REW_GAP), src = idx(REW_SRC);
  const srcL = muL.slice(i0 - src, i0), srcR = muR.slice(i0 - src, i0);
  // the music stops under the whole rewind window (its own short fades), then the groove fades back in over 30 ms
  for (let k = 0; k < n + fe && i0 + k < N; k++) { const g = k < n ? 0 : (k - n) / fe; muL[i0 + k] *= g; muR[i0 + k] *= g; }
  const shape = (u) => (1 - u) ** 1.3;
  let area = 0; for (let k = 0; k < nOut; k++) area += shape(k / nOut);
  const R1 = 0.5, R0 = (src - R1 * nOut) / area + R1;   // R0 chosen so the read head travels exactly REW_SRC s
  let p = src - 1;   // the read head starts at the last sample before the cut and moves backwards
  for (let k = 0; k < nOut; k++) {
    const u = k / nOut, r = R1 + (R0 - R1) * shape(u);
    const j = Math.floor(p), f = p - j, a = Math.max(0, j), b = Math.min(src - 1, j + 1);
    const env = Math.min(1, k / idx(0.012)) * Math.min(1, (nOut - k) / idx(0.09));   // a click-free grab, and a soft stop as it slows
    muL[i0 + k] += (srcL[a] * (1 - f) + srcL[b] * f) * env * REW_GAIN;
    muR[i0 + k] += (srcR[a] * (1 - f) + srcR[b] * f) * env * REW_GAIN;
    p -= r; if (p < 1) break;
  }
  console.log(`rewind: the bed spun back ${REW_SRC} s in ${(nOut / SR).toFixed(2)} s (×${R0.toFixed(2)} → ×${R1}), then ${REW_GAP} s silence`);
}
// duck the music under the voice (−11 dB as poziv v2, 120 ms attack, 350 ms release)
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
