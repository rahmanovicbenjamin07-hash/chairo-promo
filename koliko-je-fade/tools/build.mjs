#!/usr/bin/env node
/* Builds the film's timing and sound from config.js:

     node tools/build.mjs        (npm run build)

   1. voice   speaks every config.vo line (edge / elevenlabs), cached in assets/vo/<id>.mp3 + .json — only new or
              changed lines are spoken again; or, in "recording" mode, cuts your recording(s) into lines (one take, or one per speaker);
   2. timing  lays the lines out and writes timing.js (line + per-letter times, subtitles, the cues from config.cues);
   3. audio   mixes assets/audio/mix.wav = voice + music (ducked under the voice) + effects, at −15 LUFS,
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
vm.runInNewContext(readFileSync(P("config.js"), "utf8"), ctx);
const Z = ctx.window.Z;
const SR = 48000;
const TAU0 = Math.PI * 2;
const r3 = (v) => Math.round(v * 1000) / 1000;
const clean = (say) => say.split("|").map((s) => s.trim()).join(" ");

/* ======================= 1. voice ======================= */
mkdirSync(P("assets/vo"), { recursive: true });
/* Per-speaker voices: a line's voice is Z.voice merged with Z.voices[line.who] (edge / elevenlabs). Recording mode
   ignores voices{} and reads the one take in Z.voice.file (all speakers, in script order). */
const voiceOf = (line) => (Z.voice.provider === "recording" ? Z.voice : { ...Z.voice, ...((Z.voices && Z.voices[line.who]) || {}) });
/* Recording mode: voice.file + voice.words = one take with every speaker in script order (film keeps its pauses), or
   voice.files = { <who>: { file, words }, … } = one take per speaker (lines cut out of each, laid out with gap), or
   voice.lines = "snimak/tts/{id}.mp3" = one file per line (trimmed to its speech, laid out with gap).
   v12 (koliko-je-fade) MIXED: a single speaker can be switched to one-file-per-line recordings while the others stay TTS:
   voices.<who> = { provider: "recording", lines: "snimak/tts/{id}.mp3", tempo? } (each line handled on its own; the TTS
   cache keeps working for every other speaker). */
const isRecLine = (line) => { const V = voiceOf(line); return V.provider === "recording" && !!(V.lines || line.file); };
for (const line of Z.voice.provider === "recording" ? [] : Z.vo) {
  const text = clean(line.say);
  const V = voiceOf(line);
  if (V.provider === "recording") continue;   // v12: this speaker's lines come from files (layout below)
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
/* One file per line (v6: ElevenLabs v3 takes made by hand): voice.lines = "snimak/tts/{id}.mp3" ({id} = line id), words
   next to each file as <same name>.json (node tools/transcribe.mjs <file>; or voice.words = "snimak/tts/{id}.json").
   Each file is trimmed to its speech: first/last sample over −50 dBFS (TTS files have a clean −100 dB floor, so this is
   the voice itself), + a short head/tail (line.head / line.tail override) and fades so cuts don't click. Lines are then
   laid out on the film's clock with config gap, like TTS. voice.tempo (a number, or { <who>: number }) / line.tempo speeds a
   file up after the fact (ffmpeg atempo, pitch kept); its word times are scaled to match. */
/* v9: line.file = this line's own take (instead of the {id} pattern). line.join = true: the line is the next stretch of the
   PREVIOUS line's take (same file): it starts exactly where that line's audio ends (gap ignored), no fades at the seam and
   one shared level, so the two read as one uninterrupted take (set the previous line's to + tail: 0 at a pause).
   v12 (koliko-je-fade): join + from = a jump cut inside the same take: the line starts at its own speech (from), `gap` after
   the previous line's end (default 0), still one shared level; use it to take a pause out of a take. Also: line.at and
   line.snapWord work here as for TTS lines. recLine() lays out one line (used by all-recording and mixed setups). */
const REC_THR = 10 ** (-50 / 20);
let recPrev = null;
const recFileOf = (line, V) => line.file ?? V.lines.replaceAll("{id}", line.id);
function recLine(line, V) {
  const file = recFileOf(line, V);
  const wfile = line.file ? line.file.replace(/\.[^.]+$/, ".json") : V.words ? V.words.replaceAll("{id}", line.id) : file.replace(/\.[^.]+$/, ".json");
  if (!existsSync(P(file))) throw new Error(`${line.id}: missing ${file}`);
  if (!existsSync(P(wfile))) throw new Error(`${line.id}: missing ${wfile} (node tools/transcribe.mjs ${file})`);
  const vt = V.tempo, tempo = line.tempo ?? (typeof vt === "object" ? vt[line.who] : vt) ?? 1;
  const audio = decode(P(file), tempo !== 1 ? `atempo=${tempo}` : null);
  const loud = (i) => Math.abs(audio.L[i]) > REC_THR || Math.abs(audio.R[i]) > REC_THR;
  // line.from / line.to (seconds in the file, before tempo): skip a breath the take opens or ends with
  let i0 = Math.round(((line.from ?? 0) / tempo) * SR); while (i0 < audio.n && !loud(i0)) i0++;
  let i1 = Math.min(audio.n, Math.round(((line.to ?? Infinity) / tempo) * SR)) - 1; while (i1 > i0 && !loud(i1)) i1--;
  const [x0] = alignTake([line], wfile, file);
  const x = { ...x0, s0: x0.s0 / tempo, e1: x0.e1 / tempo, times: x0.times.map((v) => v / tempo) };
  const head = line.head ?? 0.015, tail = line.tail ?? 0.06;
  const pj = line.join ? lines[recPrev?.line.id] : null;
  if (line.join && (!pj || recPrev.file !== file)) throw new Error(`${line.id}: join needs the previous line on the same file`);
  const jump = !!pj && line.from != null;
  const trim0 = pj && !jump ? pj.trim1 : Math.max(0, i0 / SR - head), trim1 = Math.min(audio.dur, (i1 + 1) / SR + tail);
  if (pj) t = pj.endExact + (jump ? line.gap ?? 0 : 0);
  else if (Number.isFinite(line.at)) t = line.at; else t += line.gap ?? 0.3;
  if (line.snapWord && Z.music && Z.music.bpm) {
    const wi = x.text.indexOf(line.snapWord); if (wi < 0) throw new Error(`${line.id}: snapWord "${line.snapWord}" not in "${x.text}"`);
    const Bt = 60 / Z.music.bpm, off = x.times[wi] - trim0; t = Math.ceil((t + off - 1e-6) / Bt) * Bt - off;
  }
  const start = t;
  t = start + (trim1 - trim0);
  if (pj) pj.fadeOut = jump ? 0.01 : 0;
  lines[line.id] = { id: line.id, start: r3(start), end: r3(t), endExact: t, text: x.text, times: x.times.map((v) => r3(start + Math.max(0, v - trim0))),
    trim0, trim1, audio, fadeIn: pj && !jump ? 0 : Math.max(0.003, Math.min(0.008, head)), fadeOut: 0.05, joinOf: pj ? pj.id : null, jump };
  recPrev = { line, file };
  process.stdout.write(`${line.id.padEnd(5)} ${(line.who || "").padEnd(6)} file ${trim0.toFixed(3)}–${trim1.toFixed(3)} (speech ${(i0 / SR).toFixed(3)}–${((i1 + 1) / SR).toFixed(3)}, words ${x.s0.toFixed(2)}–${x.e1.toFixed(2)}) → film ${start.toFixed(2)}–${t.toFixed(2)}${tempo !== 1 ? ` ×${tempo}` : ""}${jump ? " (jump)" : pj ? " (join)" : ""}  ${x.text}\n`);
}
if (Z.voice.provider === "recording" && Z.voice.lines) {
  for (const line of Z.vo) recLine(line, Z.voice);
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
  if (isRecLine(line)) { recLine(line, voiceOf(line)); continue; }   // v12: mixed setup (this speaker's lines are files)
  recPrev = null;
  const meta = JSON.parse(readFileSync(P("assets/vo", `${line.id}.json`), "utf8"));
  const al = meta.alignment, chars = al.characters;
  const tempo = line.tempo ?? voiceOf(line).tempo ?? 1;   // v10: line.tempo (ffmpeg atempo, pitch kept; no re-speak)
  const audio = decode(P("assets/vo", `${line.id}.mp3`), tempo !== 1 ? `atempo=${tempo}` : null);
  const st = al.character_start_times_seconds.map((x) => x / tempo), en = al.character_end_times_seconds.map((x) => x / tempo);
  const first = chars.findIndex((c) => c.trim() !== "");
  let last = chars.length - 1; while (last > 0 && chars[last].trim() === "") last--;
  const trim0 = Math.max(0, st[first] - 0.06), trim1 = Math.min(audio.dur, en[last] + 0.22);
  // v2: line.at = absolute start (s); else gap after the previous line's end (negative gap = overlap)
  if (Number.isFinite(line.at)) t = line.at; else t += line.gap ?? 0.3;
  // v10: line.snapWord = a word of the line that must land on a beat of the music (Z.music.bpm): the line starts at least
  // `gap` after the previous one, then later until that word sits on the next beat
  if (line.snapWord && Z.music && Z.music.bpm) {
    const wi = meta.text.indexOf(line.snapWord); if (wi < 0) throw new Error(`${line.id}: snapWord "${line.snapWord}" not in "${meta.text}"`);
    const Bt = 60 / Z.music.bpm, off = st[wi] - trim0; t = Math.ceil((t + off - 1e-6) / Bt) * Bt - off;
  }
  const start = t;
  t = start + (trim1 - trim0);
  // the cache is keyed on the clean text, the times index into the same string
  lines[line.id] = { id: line.id, start: r3(start), end: r3(t), text: meta.text, times: st.map((x) => r3(start + x - trim0)), trim0, trim1, audio };
}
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
// v3: the brand close starts at cues.brand when the cues set it (beat-snapped, CTA readable ≥ 2.8 s); else last word + endHold
// v14: cues.filmEnd = a fixed end (no brand close): the film ends exactly there
const TOTAL = Number.isFinite(cues.filmEnd) ? r3(cues.filmEnd) : r3((Number.isFinite(cues.brand) ? cues.brand : t + Z.endHold) + Z.endSeconds);
if (Z.maxLength && TOTAL > Z.maxLength) throw new Error(`film is ${TOTAL} s, over the ${Z.maxLength} s limit: cut a line, shorten gaps, or raise voice.tempo`);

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
/* v7 (koliko-je-fade): the PILE bus. Everything that starts before the release (the hook's voices, effects, beds and music,
   each in its own stem) goes to a second set of buffers, so the release can treat the pile-up as one thing (v7–v9: a
   tape-stop; v10: a DJ rewind, below). */
/* v10 (owner R9): the tape-stop is replaced by a DJ rewind (spin-back) of the same pile bus, from cues.rew over cues.rewD;
   the pile is everything that starts before cues.rew (the narrator starts AT cues.rew, so she stays on the main bus). */
const TAPE = Number.isFinite(cues.rew) && Number.isFinite(cues.rewD), REL = TAPE ? cues.rew - 1e-4 : -Infinity;
let ROUTE = null;   // music: "pile" / "main" forces the bus for a whole section (else by start time)
const [pvL, pvR] = buf(), [pfL, pfR] = buf(), [pmL, pmR] = buf(), [prL, prR] = buf(), [pxL, pxR] = buf();   // pxL/R: far voices' reverb send
const F1 = 1 / 30; // a sound lands one frame after its picture

// ---- voice: each line trimmed, levelled to the same speech RMS, 10 ms fades ----
const TARGET_RMS = 10 ** (-19 / 20);
const voActive = new Float32Array(Math.ceil(N / 480) + 1); // 10 ms blocks with speech: the deepest duck (dB) wanted there (0 = none)
// joined lines (line.join) share one level (measured over the whole group) and sit sample-exact after each other
const grp = (ln) => (ln.joinOf ? grp(lines[ln.joinOf]) : ln.id), gss = {}, gcnt = {}, endAt = {};
for (const ln of Object.values(lines)) {
  const a = ln.audio, i0 = idx(ln.trim0), i1 = idx(ln.trim1), G = grp(ln);
  for (let i = i0; i < i1; i++) { const v = (a.L[i] + a.R[i]) / 2; if (Math.abs(v) > 0.02) { gss[G] = (gss[G] || 0) + v * v; gcnt[G] = (gcnt[G] || 0) + 1; } }
}
/* v2 (koliko-je-fade): line.vol (gain, default 1) and line.pan (−1 left … +1 right, constant power) per line, so overlapping
   client voices sit in different places. Lines overlap with a negative gap (start = previous end + gap). */
for (const line of Z.vo) {
  const ln = lines[line.id]; if (!ln) continue;
  const v = line.vol ?? 1, pn = Math.max(-1, Math.min(1, line.pan ?? 0));
  ln.gl = v * (pn ? Math.cos((pn + 1) * Math.PI / 4) * Math.SQRT2 : 1); ln.gr = v * (pn ? Math.sin((pn + 1) * Math.PI / 4) * Math.SQRT2 : 1);
}
for (const ln of Object.values(lines)) {
  ln.gl ??= 1; ln.gr ??= 1;
  const a = ln.audio, i0 = idx(ln.trim0), i1 = idx(ln.trim1), G = grp(ln);
  let n = i1 - i0;
  const g = gcnt[G] ? TARGET_RMS / Math.sqrt(gss[G] / gcnt[G]) : 1;
  const o = ln.joinOf && !ln.jump ? endAt[ln.joinOf] : idx(ln.start), fi = idx(ln.fadeIn ?? 0.01);
  let fo = idx(ln.fadeOut ?? 0.01);
  // v3 (koliko-je-fade): line.cutAt = a cue name; the line is hard-faded there (60 ms), e.g. the client voices at the release
  const cfg = Z.vo.find((v) => v.id === ln.id) || {};
  if (cfg.cutAt && Number.isFinite(cues[cfg.cutAt])) { const cut = idx(cues[cfg.cutAt] + 0.06) - o; if (cut < n) { n = Math.max(1, cut); fo = idx(0.06); } }
  endAt[ln.id] = o + n;
  const [tL, tR] = ln.start < REL ? [pvL, pvR] : [voL, voR];   // v7: hook lines go to the pile bus
  // v10 (owner R9: "some near, some far"): line.far = { lp, verb }: a far voice is darker (two-pole low-pass) and sends to a
  // short room reverb (pile bus); the dry level is line.vol
  const far = cfg.far, fc = far ? 1 - Math.exp(-TAU0 * far.lp / SR) : 0;
  let y1L = 0, y2L = 0, y1R = 0, y2R = 0, ss = 0;
  for (let k = 0; k < n && o + k < N; k++) {
    const env = Math.min(1, fi ? k / fi : 1, fo ? (n - k) / fo : 1);
    let xl = a.L[i0 + k] * g * env * ln.gl, xr = a.R[i0 + k] * g * env * ln.gr;
    if (far) { y1L += fc * (xl - y1L); y2L += fc * (y1L - y2L); y1R += fc * (xr - y1R); y2R += fc * (y1R - y2R); xl = y2L; xr = y2R; pxL[o + k] += xl * far.verb; pxR[o + k] += xr * far.verb; }
    tL[o + k] += xl; tR[o + k] += xr; ss += (xl * xl + xr * xr) / 2;
  }
  if (ln.start < REL) process.stdout.write(`hook voice ${ln.id.padEnd(6)} ${(10 * Math.log10(ss / Math.max(1, n) + 1e-12)).toFixed(1)} dB RMS (pre-master)${far ? `  far: lp ${far.lp} Hz, verb ${far.verb}` : ""}\n`);
  const dk = cfg.duck ?? -11; // v3: per-line music duck (dB), default −11
  for (let b = Math.floor(o / 480); b <= Math.floor((o + n) / 480); b++) voActive[b] = Math.min(voActive[b], dk);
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

// ---- the strike sound: v4 removed the synthesized swipe (user rejected it twice). The strike uses a plain real file from
// config.sfx (flip-a.mp3, quiet). Never synthesize a strike/swipe sound here.

// ---- effects ----
const sfxCache = {};
function place(file, at, vol, maxDur = Infinity, fadeOut = 0.05, bufL = fxL, bufR = fxR, loop = false, rate = 1) {
  const a = (sfxCache[file] ??= decode(P(file.includes("/") ? file : `assets/sfx/${file}`)));
  if (bufL === fxL && at < REL) { bufL = pfL; bufR = pfR; }   // v7: hook effects + beds go to the pile bus
  const o = idx(at), n = loop ? idx(maxDur) : Math.min(Math.floor(a.n / rate), idx(maxDur)), fo = idx(fadeOut), fi = idx(loop ? 0.3 : 0.004);
  for (let k = 0; k < n; k++) {
    const i = o + k; if (i < 0) continue; if (i >= N) break;
    const env = Math.min(1, k / fi, (n - k) / Math.max(1, fo)), s = Math.floor(k * rate) % a.n; // v3: rate = playback-rate (pitch) jitter
    bufL[i] += a.L[s] * vol * env; bufR[i] += a.R[s] * vol * env;
  }
}
const cueT = (c) => { const v = typeof c === "number" ? c : cues[c]; if (!Number.isFinite(v)) throw new Error(`unknown cue "${c}"`); return v; };
// v6: optional 6th field = playback rate (pitch), e.g. the door bell is the chime ×1.5
for (const [cue, file, off, vol, peak, rate = 1] of Z.sfx || []) place(file, cueT(cue) + off - peak / rate + F1, vol, Infinity, 0.05, fxL, fxR, false, rate);
for (const [list, file, vol, peak, jit = 0] of Z.sfxLists || []) {
  if (!Array.isArray(cues[list])) throw new Error(`sfxLists: cue "${list}" is not a list`);
  // v3: optional ±jit playback-rate variation per hit (seeded pattern, so builds are identical)
  cues[list].forEach((tt, i) => place(file, tt - peak + F1, vol, Infinity, 0.05, fxL, fxR, false, 1 + jit * [0, 0.8, -0.6, 0.4, -1, 0.6][i % 6]));
}
for (const [file, a, b, vol] of Z.ambience || []) place(file, cueT(a), vol, cueT(b) - cueT(a), 0.4, fxL, fxR, true);

// ---- music ----
const TAU = Math.PI * 2;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
let seed = 7310; // seeded, so every build sounds the same
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let q = Math.imul(seed ^ (seed >>> 15), 1 | seed); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
function add(t0, dur, fn, gain = 1, pan = 0, send = 0) {
  const i0 = Math.max(0, idx(t0)), i1 = Math.min(N, idx(t0 + dur));
  const pile = ROUTE ? ROUTE === "pile" : t0 < REL;
  const [oL, oR, sL, sR] = pile ? [pmL, pmR, prL, prR] : [muL, muR, rvL, rvR];   // v7: hook music goes to the pile bus (v10: by section)
  const gl = gain * Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr = gain * Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2;
  for (let i = i0; i < i1; i++) {
    const v = fn((i - idx(t0)) / SR, i / SR);
    oL[i] += v * gl; oR[i] += v * gr;
    if (send) { sL[i] += v * gl * send; sR[i] += v * gr * send; }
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
// ---- v4 (koliko-je-fade): extra voices for the arrangement — all built from the same simple parts ----
// pluck: the hook lead, a woody marimba bar + a short filtered saw "pick" on top (marimba-ish, bright, playful)
function pluck(t0, midi, g = 1, pan = 0, cut = 4200) {
  marimba(t0, midi, 0.9 * g, pan);
  const fr = hz(midi), f = lp(), f2 = lp();
  add(t0, 0.5, (q) => { const s = 2 * ((fr * q) % 1) - 1 + 0.6 * (2 * ((fr * 1.005 * q + 0.3) % 1) - 1); const fc = 500 + cut * Math.exp(-q * 16); return f2(f(s, fc), fc) * Math.min(1, q / 0.002) * Math.exp(-q * 7); }, 0.05 * g, pan, 0.3);
}
// a plucky bass with its own low-pass (the hook's "rising filter" sweeps cut)
function pbass(t0, dur, midi, g = 1, cut = 900) {
  const fr = hz(midi), f = lp(), f2 = lp();
  add(t0, dur + 0.06, (q) => { const env = Math.min(1, q / 0.004) * Math.exp(-q * 3.2) * (q > dur ? Math.exp(-(q - dur) * 50) : 1); const s = 2 * ((fr * q) % 1) - 1; const fc = cut * (0.6 + 1.4 * Math.exp(-q * 14)); return Math.tanh(1.6 * (f2(f(s, fc), fc) + 0.5 * Math.sin(TAU * fr * q))) * env; }, 0.42 * g);
}
// off-beat chord stab (saw, filtered: the cutoff rises through the hook)
function stab(t0, dur, notes, g = 1, cut = 1200) {
  notes.forEach((m, j) => { const fr = hz(m), f = lp(), f2 = lp(); add(t0, dur + 0.05, (q) => { const env = Math.min(1, q / 0.004) * Math.exp(-q * 5) * (q > dur ? Math.exp(-(q - dur) * 40) : 1); const s = 2 * ((fr * q + j * 0.21) % 1) - 1; return f2(f(s, cut), cut) * env; }, 0.022 * g, (j / Math.max(1, notes.length - 1) - 0.5) * 0.6, 0.3); });
}
// toms: a struck skin (pitch falls a little, short), for the fills into the whips
function tom(t0, f0, g = 1, pan = 0) {
  const f = lp(); let ph = 0;
  add(t0, 0.45, (q) => { ph += f0 * (1 + 0.5 * Math.exp(-q * 30)) / SR; return Math.sin(TAU * ph) * Math.exp(-q * 9) + f(rnd(), 3000) * 0.25 * Math.exp(-q * 60); }, 0.32 * g, pan, 0.25);
}
// crash: bright noise with a long, falling tail + a few metallic partials (a real cymbal, not a synth hit)
function crash(t0, g = 1) {
  const h = lp(), h2 = lp(), P = [3150, 4470, 5830, 7210];
  add(t0, 2.4, (q) => { const n = rnd(); const v = n - h(n, 3500); const w = v - h2(v, 6000) * 0.3; let m = 0; for (const p of P) m += Math.sin(TAU * p * q) * 0.06; return (w + m) * Math.min(1, q / 0.002) * (0.6 * Math.exp(-q * 2.2) + 0.4 * Math.exp(-q * 12)); }, 0.075 * g, 0.15, 0.45);
}
// open hat: an off-beat "tss"
function ohat(t0, g = 1) { const h = lp(); add(t0, 0.3, (q) => { const n = rnd(); return (n - h(n, 6000)) * Math.exp(-q * 13); }, 0.05 * g, 0.3, 0.1); }

if (M.synth) {
  /* v4 (koliko-je-fade): a real arrangement at 108 BPM in F (owner: "music is boring" — v3 was one loop).
     The hook (2 bars, 8th grid) is a marimba-ish pluck: motif A over F–Dm, motif B over Bb–C.
       H  hook / pile-up (0 → release): Dm – Bb – A (dominant = tension). Kick 1 + 3, four on the floor from bar 2, light claps,
          16th shaker, a pumping 8th bass + off-beat stabs whose low-pass OPENS across the hook (rising filter), the motif teased
          soft and dark, a snare build (8ths → 16ths, crescendo) into the release.
       K  break on "Deseti put danas." (release → phoneIn): drums out, a soft Bb chord + held bass + 8th shaker (never silent),
          a two-note pickup (C–E) into the drop.
       G  groove drops on the push into the app (phoneIn): F – Dm – Bb – C, four on the floor, claps 2 + 4, shaker + open hats,
          plucky bass riff, the hook lead. Tom fills into both whips (last beat before each lands).
       P  payoff "Ti samo šišaš." (rowIn): BIGGEST — a snare-roll fill into it, crash, lead doubled an octave up, chord stabs,
          snare under the claps, busier bass.  C  CTA (cta): crash, same size + bells answering the hook.
       E  brand: resolves on F (marimba roll, bells, pad, bass) under the logo. Never drops out at a cut; ducked under the voice. */
  const B = 60 / (M.bpm || 108), SW = 0.52;
  const nb = (t) => Math.round(t / B);
  // v6: K (break) runs release → nightIn, N (night: filtered, softer, still moving) nightIn → drop (the whip into the fix)
  const relB = nb(cues.breakIn ?? cues.release ?? 0), nightB = nb(cues.nightIn ?? cues.release ?? 0), dropB = nb(cues.drop ?? cues.phoneIn ?? cues.release ?? 0), liftB = nb(cues.rowIn ?? Infinity), ctaB = nb(cues.cta ?? Infinity);
  // v14: cues.musicEnd = the ending hit when there is no brand close (the groove stops on the beat before, with a fill)
  const endB = Number.isFinite(cues.brand) ? nb(cues.brand) : Number.isFinite(cues.musicEnd) ? nb(cues.musicEnd) : Math.floor(TOTAL / B);
  const fills = [cues.whipBack].filter(Number.isFinite).map((w) => w + (cues.whipD ?? 0.42) * 0.55); // the whips "land" here
  const HOOK_CH = [[38, [62, 65, 69]], [34, [62, 65, 70]], [33, [61, 64, 69]]]; // Dm Bb A
  const CH = [[41, [65, 69, 72]], [38, [62, 65, 69]], [34, [62, 65, 70]], [36, [64, 67, 72]]];   // F Dm Bb C
  // the hook: 16 eighths per 2 bars (null = rest); A over F–Dm, B over Bb–C
  const MA = [77, null, 81, 84, null, 81, 79, null, 74, null, 77, null, 79, 81, null, 79];
  const MB = [82, null, 81, 79, null, 77, 79, null, 76, null, 79, null, 84, null, 81, null];
  const RIFF = [0, null, 12, 0, null, 7, 12, 10];   // bass 8ths over the root
  for (let b = 0; b < endB; b++) {
    const tt = b * B;
    ROUTE = TAPE ? (b < relB ? "pile" : "main") : null;     // v10: the whole hook section is spun back by the rewind, the rest never
    if (b < relB) {                                         // ---- H: the pile-up, building
      const p = b / Math.max(1, relB), bar = Math.floor(b / 4), pos = b % 4, [root, notes] = HOOK_CH[Math.min(bar, 2)];
      const cut = 260 + 2400 * p * p;                       // the filter opens
      if (pos === 0 || pos === 2 || b >= 4) kick(tt, 0.75 + 0.35 * p);
      if (pos === 1 || pos === 3) clap(tt, 0.7 + 0.45 * p);
      for (let k = 0; k < 4; k++) brush(tt + k * B / 4, k === 2 ? 0.8 : 0.45, 0.06);
      [0, 0.5].forEach((o) => pbass(tt + o * B, B * 0.42, root + (o ? 12 : 0), 1.1, 200 + cut * 0.5));
      stab(tt + SW * B, B * 0.3, notes, 1.0 + 1.0 * p, cut);
      if (b < 8) [0, 1].forEach((k) => { const m = MA[(b * 2 + k) % 16]; if (m) pluck(tt + (k ? SW : 0) * B, m - 12, 0.4, -0.2, 900 + 1600 * p); });
      // the snare build: 8ths, then 16ths, crescendo, into the release
      const into = relB - b;
      if (into <= 4) { const n = into <= 2 ? 4 : 2; for (let k = 0; k < n; k++) { const q = (b + k / n - (relB - 4)) / 4; snare(tt + k * B / n, 0.25 + 0.75 * q * q); } }
    } else if (b < nightB) {                                // ---- K: the break ("Deseti put danas.")
      if (b === relB) { pad(tt, (nightB - relB) * B + 0.3, [58, 62, 65, 69], 1400, 1.6, 0.05, 0.5); upright(tt, (nightB - relB) * B - 0.05, 34, 0.8); }
      [0, 0.5].forEach((o) => brush(tt + o * B, 0.6, 0.07));
    } else if (b < dropB) {                                 // ---- N: the night (filtered, softer, still moving: never a dropout)
      const r = b - nightB, bar = Math.floor(r / 4), pos = r % 4, [root, notes] = [[38, [62, 65, 69]], [34, [62, 65, 70]]][bar % 2];
      if (r === 0) pad(tt, (dropB - nightB) * B, [50, 57, 62, 65], 900, 1.5, 0.4, 0.6);
      if (pos === 0 || pos === 2) kick(tt, 0.55);
      if (pos === 1 || pos === 3) brush(tt, 1.0, 0.12);    // a soft brush where the claps were
      for (let k = 0; k < 4; k++) brush(tt + k * B / 4, k === 2 ? 0.55 : 0.3, 0.05);
      [0, 0.5].forEach((o) => pbass(tt + o * B, B * 0.4, root + (o ? 12 : 0), 0.8, 320));
      stab(tt + SW * B, B * 0.3, notes, 0.8, 700);
      [0, 1].forEach((k) => { const m = MA[(r * 2 + k) % 16]; if (m) pluck(tt + (k ? SW : 0) * B, m - 12, 0.45, -0.15, 700); });
      // the last beat before the drop: a tom fill into the whip, then the C–E pickup
      if (b === dropB - 1) { [0, 1, 2, 3].forEach((k) => tom(tt + k * B / 4, [196, 165, 131, 110][k], 0.6 + 0.1 * k, 0.3 - 0.2 * k)); pluck(tt + 0.5 * B, 72, 0.6, 0.2); pluck(tt + 0.75 * B, 76, 0.65, 0.2); }
    } else {                                                // ---- G / P / C: the groove from the drop on
      const big = b >= liftB, cta = b >= ctaB;
      const s0 = big ? (cta ? ctaB : liftB) : dropB, r = b - s0;   // each section restarts the 4-bar phrase on its downbeat
      const bar = Math.floor(r / 4), pos = r % 4, [root, notes] = CH[bar % 4], mot = bar % 2 === 0 ? MA : MB;
      const inFill = fills.some((f) => tt >= f - B - 0.05 && tt < f - 0.05);
      const preLift = b >= liftB - 2 && b < liftB;
      // drums
      if (!inFill) kick(tt, big ? 0.95 : 0.8);
      if (pos === 1 || pos === 3) { clap(tt, big ? 1.2 : 0.95); if (big) snare(tt, 0.65); }
      for (let k = 0; k < 4; k++) brush(tt + k * B / 4, k === 2 ? 0.9 : 0.45, 0.06);
      ohat(tt + B / 2, big ? 1.1 : 0.8);
      if (b === s0 && (big || b === dropB)) { crash(tt, big ? 1.15 : 0.8); }
      // bass riff (busier in the big part: the rests fill with octaves)
      [0, 0.5].forEach((o, k) => { const n = RIFF[(pos * 2 + k) % 8]; const v = n ?? (big ? 12 : null); if (v !== null) pbass(tt + o * B, B * 0.4, root + v, k ? 0.75 : 0.95, big ? 1300 : 1000); });
      // the hook lead (doubled an octave up in the big part)
      [0, 1].forEach((k) => {
        const m = mot[((bar % 2) * 8 + pos * 2 + k) % 16]; if (!m) return;
        const t = tt + (k ? SW : 0) * B;
        pluck(t, m, big ? 1.0 : 0.85, -0.1);
        if (big) pluck(t, m + 12, 0.42, 0.25, 5200);
      });
      // chords: soft off-beat stabs in the groove, keys on the downbeat in the big part, bells answer in the CTA
      stab(tt + SW * B, B * 0.25, notes, big ? 1.2 : 0.8, big ? 2600 : 1800);
      if (big && pos === 0) keys(tt, B * 1.6, notes, 1.0, 1.1);
      if (cta && pos === 2 && bar % 2 === 1) bell(tt, notes[2] + 12, 0.45, 0.35);
      // fills: toms down over the beat before each whip lands; a snare roll into the payoff
      fills.forEach((f) => { if (tt >= f - B - 0.05 && tt < f - 0.05) [0, 1, 2, 3].forEach((k) => tom(f - B + k * B / 4, [196, 165, 131, 110][k], 0.75 + 0.1 * k, 0.3 - 0.2 * k)); });
      if (preLift) for (let k = 0; k < 4; k++) snare(tt + k * B / 4, 0.35 + 0.65 * ((b - (liftB - 2)) * 4 + k) / 8);
      // v14: the last beat before the ending hit: a tom run down into the button
      if (Number.isFinite(cues.musicEnd) && !Number.isFinite(cues.brand) && b === endB - 1) [0, 1, 2, 3].forEach((k) => tom(tt + k * B / 4, [196, 165, 131, 110][k], 0.7 + 0.1 * k, 0.3 - 0.2 * k));
    }
  }
  ROUTE = null;
  // resolve on the brand close: kick + crash, a marimba roll on F, bells with the logo, a held pad + bass under it to the end
  // v14: or, with no brand close, the same resolve as a short button on cues.musicEnd that rings into the film's end
  if (Number.isFinite(cues.brand) || Number.isFinite(cues.musicEnd)) {
    const rest0 = endB * B, hold = Math.max(0.5, TOTAL - rest0), G = 1.2;
    kick(rest0, 0.8); crash(rest0, 0.55);
    [65, 69, 72, 77, 81].forEach((m, i) => marimba(rest0 + i * 0.06, m, G, (i - 2) * 0.2));
    pluck(rest0 + 0.36, 89, 0.6, 0.2);
    [72, 76, 79, 84].forEach((m, i) => bell((cues.endLogo ?? rest0 - 0.08) + 0.15 + i * 0.08, m, 0.75 * G, (i - 1.5) * 0.3));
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
if (M.synth) { reverb(rvL, muL, 0); reverb(rvR, muR, 23); if (TAPE) { reverb(prL, pmL, 0); reverb(prR, pmR, 23); } }
reverb(pxL, pvL, 0); reverb(pxR, pvR, 23);   // v10: the far client voices' room
// duck the music under the voice (v2: −11 dB — the busier groove needs more room; 120 ms attack, 350 ms release)
{
  let g = 1; const aA = 1 - Math.exp(-1 / (0.12 * SR)), aR = 1 - Math.exp(-1 / (0.35 * SR));
  const look = idx(0.08), iRew = TAPE ? idx(cues.rew) - look : Infinity;
  let gPile = 1;
  for (let i = 0; i < N; i++) {
    const dk = voActive[Math.floor((i + look) / 480)], tgt = dk ? 10 ** (dk / 20) : 1;
    g += (tgt - g) * (tgt < g ? aA : aR);
    if (i < iRew) gPile = g;   // v10: the hook music keeps its hook duck into the rewind (the narrator's duck does not pull it down)
    muL[i] *= g; muR[i] *= g; pmL[i] *= gPile; pmR[i] *= gPile;
  }
}
/* v10 (owner R9: "the tape-stop sounds weird; a DJ rewind / spin-back that triggers Deseti put danas"): a DJ rewind of the
   pile bus (voices, hook music, shop + clipper beds, haptics), from cues.rew over cues.rewD. A real rewind is the record
   itself pulled backwards by hand, so it is the pile-up's own audio read with a moving playhead:
     velocity v(u) = 1 − (1 + VMAX)·(1 − (1 − u)^1.6): the hand grabs the platter (forward → stop in ≈ 0.07 s), then pulls it
     back faster and faster (to −VMAX × at the end): the already-played pile-up runs backwards with its pitch sweeping UP;
   the read is box-filtered over the span each output sample covers (prefix sums = no aliasing at 4×), a high-pass opens with
   the speed (thin, "wheel-up" top), the level is pushed through the grab and the fader is cut over the last 30 %.
   After cues.rew + rewD the pile is silent; the narrator (main bus) started at cues.rew, on top of it. */
if (TAPE) {
  const i0 = idx(cues.rew), D = idx(cues.rewD), i1 = i0 + D, VMAX = 4.2;
  const ss = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
  // playhead (in samples, relative to i0) for each output sample
  const pos = new Float64Array(D + 1);
  for (let k = 1; k <= D; k++) { const u = (k - 0.5) / D; pos[k] = pos[k - 1] + (1 - (1 + VMAX) * (1 - (1 - u) ** 1.6)); }
  process.stdout.write(`rewind ${cues.rew}–${r3(cues.rew + cues.rewD)} s: playhead back to ${(cues.rew + Math.min(...pos) / SR).toFixed(2)} s, end speed −${VMAX}×\n`);
  for (const ch of [pvL, pvR, pfL, pfR, pmL, pmR]) {
    const mus = ch === pmL || ch === pmR;
    const C = new Float64Array(i1 + 2); for (let i = 0; i <= i1; i++) C[i + 1] = C[i] + ch[i];   // prefix sums of the source
    const at = (x) => { const k = Math.floor(x), f = x - k; return C[k] + (C[k + 1] - C[k]) * f; };   // ∫ source, linear
    let hp = 0;
    for (let k = 0; k < D; k++) {
      const u = k / D, a = i0 + pos[k], b = i0 + pos[k + 1], w = Math.abs(b - a);
      const x = w > 1 ? (at(Math.max(a, b)) - at(Math.min(a, b))) / w : (() => { const j = Math.floor(i0 + pos[k]); return C[j + 1] - C[j]; })();
      const v = Math.abs(1 - (1 + VMAX) * (1 - (1 - u) ** 1.6));
      hp += (1 - Math.exp(-TAU0 * (40 + 260 * Math.min(1, v / VMAX)) / SR)) * (x - hp);   // the low end thins as it speeds up
      const y = x - hp;
      const g = (1.25 + 0.45 * ss(u / 0.2)) * (mus ? 1.3 : 1) * (u < 0.7 ? 1 : 0.5 + 0.5 * Math.cos(Math.PI * (u - 0.7) / 0.3));
      ch[i0 + k] = y * g;
    }
    for (let i = i1; i < N; i++) ch[i] = 0;
  }
}
if (TAPE) {   // v10: how loud the rewind sits against the narrator in its window (pre-master, music at its bus volume)
  const MV = Z.music ? (M.volume ?? 0.5) : 0, w0 = idx(cues.rew), w1 = idx(cues.release), db = (f) => { let s = 0; for (let i = w0; i < w1; i++) { const v = f(i); s += v * v; } return (10 * Math.log10(s / (w1 - w0) + 1e-12)).toFixed(1); };
  process.stdout.write(`rewind window: pile (rewind) ${db((i) => (pvL[i] + pvR[i] + 0.9 * (pfL[i] + pfR[i]) + MV * (pmL[i] + pmR[i])) / 2)} dB · narrator ${db((i) => (voL[i] + voR[i]) / 2)} dB\n`);
  // v12: the same, only over the part of the window where the narrator speaks (her first syllable on the rewind's tail)
  const ln = Object.values(lines).find((l) => l.start >= cues.rew - 1e-6 && l.start < cues.release);
  if (ln) {
    const t0 = ln.times.find((v, i) => /\p{L}/u.test(ln.text[i])) ?? ln.start, x0 = idx(t0);
    const db2 = (f) => { let s = 0; for (let i = x0; i < w1; i++) { const v = f(i); s += v * v; } return (10 * Math.log10(s / Math.max(1, w1 - x0) + 1e-12)).toFixed(1); };
    if (x0 < w1) process.stdout.write(`  while ${ln.id} speaks (${t0.toFixed(2)}–${cues.release.toFixed(2)}): pile ${db2((i) => (pvL[i] + pvR[i] + 0.9 * (pfL[i] + pfR[i]) + MV * (pmL[i] + pmR[i])) / 2)} dB · narrator ${db2((i) => (voL[i] + voR[i]) / 2)} dB\n`);
  }
}
for (let i = 0; i < N; i++) { voL[i] += pvL[i]; voR[i] += pvR[i]; fxL[i] += pfL[i]; fxR[i] += pfR[i]; muL[i] += pmL[i]; muR[i] += pmR[i]; }

// ---- master ----
const MUSIC = Z.music ? (M.volume ?? 0.5) : 0, FX = 0.9, VO = 1.0;
const outL = new Float32Array(N), outR = new Float32Array(N);
for (let i = 0; i < N; i++) {
  outL[i] = Math.tanh((muL[i] * MUSIC + fxL[i] * FX + voL[i] * VO) * 1.1) / 1.1;
  outR[i] = Math.tanh((muR[i] * MUSIC + fxR[i] * FX + voR[i] * VO) * 1.1) / 1.1;
}
// v14: with a fixed end (cues.filmEnd) the button rings ~0.3 s, then a 0.25 s cosine tail to silence AT the end (not a chop);
// else the old 1 s linear fade over the brand close
const fadeEnd = Number.isFinite(cues.filmEnd) ? idx(TOTAL - 0.01) : N, fadeFrom = Number.isFinite(cues.filmEnd) ? idx(TOTAL - 0.26) : idx(TOTAL - 1.0);
for (let i = fadeFrom; i < N; i++) { const q = Math.min(1, (i - fadeFrom) / (fadeEnd - fadeFrom)), f = Number.isFinite(cues.filmEnd) ? 0.5 + 0.5 * Math.cos(Math.PI * q) : Math.max(0, 1 - q); outL[i] *= f; outR[i] *= f; }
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
