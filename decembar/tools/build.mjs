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

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
const ctx = { window: {} };
vm.runInNewContext(readFileSync(P("config.js"), "utf8"), ctx);
const Z = ctx.window.Z;
/* odmor: one film, no per-shop versions (the kako-radi shop machinery is left out). */
Z.shop = null;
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
for (const line of Z.voice.provider === "recording" ? [] : Z.vo) {
  const text = clean(line.say);
  const V = voiceOf(line);
  const { tempo: _t, ...voiceKey } = V; // tempo is applied afterwards, so changing it does not re-speak
  const hash = createHash("sha1").update(JSON.stringify([voiceKey, text])).digest("hex").slice(0, 12);
  const jf = P("assets/vo", `${line.id}.json`), mf = P("assets/vo", `${line.id}.mp3`);
  if (existsSync(jf) && existsSync(mf) && JSON.parse(readFileSync(jf, "utf8")).hash === hash) continue;
  process.stdout.write(`speaking ${line.id} (${line.who || "voice"} · ${V.id}): ${text}\n`);
  if (V.provider === "edge") {
    const py = process.env.PYTHON || (process.platform === "win32" ? "python" : "python3");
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
function alignTake(vlines, wordsFile, label, win) {
  const wj = JSON.parse(readFileSync(P(wordsFile), "utf8"));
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
function speechFrames(a) {
  const F = 480, nf = Math.ceil(a.n / F), on = new Uint8Array(nf), thr = 10 ** (-38 / 20);
  for (let f = 0; f < nf; f++) { let pk = 0; for (let i = f * F; i < Math.min(a.n, (f + 1) * F); i++) pk = Math.max(pk, Math.abs(a.L[i]), Math.abs(a.R[i])); on[f] = pk > thr ? 1 : 0; }
  // close tiny gaps (< 60 ms, inside words) and drop tiny blips (< 40 ms, clicks)
  for (let f = 0; f < nf;) { if (on[f]) { f++; continue; } let g = f; while (g < nf && !on[g]) g++; if (f > 0 && g < nf && g - f < 6) on.fill(1, f, g); f = g; }
  for (let f = 0; f < nf;) { if (!on[f]) { f++; continue; } let g = f; while (g < nf && on[g]) g++; if (g - f < 4) on.fill(0, f, g); f = g; }
  return on;
}
if (Z.voice.provider === "recording" && Z.voice.lines) {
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
    const wfile = line.file ? line.file.replace(/\.[^.]+$/, ".json") : Z.voice.words ? Z.voice.words.replaceAll("{id}", line.id) : file.replace(/\.[^.]+$/, ".json");
    if (!existsSync(P(file))) throw new Error(`${line.id}: missing ${file}`);
    if (!existsSync(P(wfile))) throw new Error(`${line.id}: missing ${wfile} (node tools/transcribe.mjs ${file})`);
    const vt = Z.voice.tempo, tempo = line.tempo ?? (typeof vt === "object" ? vt[line.who] : vt) ?? 1;
    // v4 (kako-radi): voice.af = a light, transparent clean-up chain run on every take before it is cut (high-pass + a mild
    // compressor); decoded once per file + tempo, so lines cut from the same take share one decode
    const af = [Z.voice.af, tempo !== 1 ? `atempo=${tempo}` : null].filter(Boolean).join(",") || null;
    const dk = `${file}|${af}`;
    const audio = (decodeCache[dk] ??= decode(P(file), af));
    const loud = (i) => Math.abs(audio.L[i]) > thr || Math.abs(audio.R[i]) > thr;
    // line.from / line.to (seconds in the file, before tempo): skip a breath the take opens or ends with
    let i0 = Math.round(((line.from ?? 0) / tempo) * SR); while (i0 < audio.n && !loud(i0)) i0++;
    let i1 = Math.min(audio.n, Math.round(((line.to ?? Infinity) / tempo) * SR)) - 1; while (i1 > i0 && !loud(i1)) i1--;
    const [x0] = alignTake([line], wfile, file, [line.from ?? 0, line.to ?? Infinity]);
    const x = { ...x0, s0: x0.s0 / tempo, e1: x0.e1 / tempo, times: x0.times.map((v) => v / tempo) };
    const head = line.head ?? 0.015, tail = line.tail ?? 0.06;
    const pj = line.join ? lines[prevLine?.id] : null;
    if (line.join && (!pj || (prevLine.file ?? "") !== (line.file ?? ""))) throw new Error(`${line.id}: join needs the previous line on the same file`);
    // round 9: from / to are hard cut points (chosen in the silences between words): the head / tail never reach past them
    const lo = (line.from ?? 0) / tempo, hi = (line.to ?? Infinity) / tempo;
    const trim0 = pj ? pj.trim1 : Math.max(0, lo, i0 / SR - head), trim1 = Math.min(audio.dur, hi, (i1 + 1) / SR + tail);
    t += pj ? 0 : (line.gap ?? 0.3);
    const start = pj ? pj.endExact : t;
    t = start + (trim1 - trim0);
    if (pj) pj.fadeOut = 0;
    // line.fade = [in, out] seconds overrides the default fades (e.g. a take that ends mid-fricative gets a longer fade-out)
    const fd = line.fade || [];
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
  const audio = decode(P("assets/vo", `${line.id}.mp3`), tempo !== 1 ? `atempo=${tempo}` : null);
  const st = al.character_start_times_seconds.map((x) => x / tempo), en = al.character_end_times_seconds.map((x) => x / tempo);
  const first = chars.findIndex((c) => c.trim() !== "");
  let last = chars.length - 1; while (last > 0 && chars[last].trim() === "") last--;
  const trim0 = Math.max(0, st[first] - 0.06), trim1 = Math.min(audio.dur, en[last] + 0.22);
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
    wavOf(tmp, Lc, Rc, n);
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
  const g = lineGain[ln.id] ?? gainOf[G] ?? (gcnt[G] ? TARGET_RMS / Math.sqrt(gss[G] / gcnt[G]) : 1);
  const o = ln.joinOf ? endAt[ln.joinOf] : idx(ln.start), fi = idx(ln.fadeIn ?? 0.01), fo = idx(ln.fadeOut ?? 0.01);
  endAt[ln.id] = o + n;
  for (let k = 0; k < n && o + k < N; k++) {
    const env = Math.min(1, fi ? k / fi : 1, fo ? (n - k) / fo : 1);
    voL[o + k] += a.L[i0 + k] * g * env; voR[o + k] += a.R[i0 + k] * g * env;
  }
  const dk = Z.vo.find((v) => v.id === ln.id)?.duck ?? 0;
  for (let b = Math.floor(o / 480); b <= Math.floor((o + n) / 480); b++) { voActive[b] = 1; voDuck[b] = Math.min(voDuck[b], 10 ** (dk / 20)); }
}

// (kako-radi: no synthesized sfx; every effect is a real file from assets/sfx)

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

// ---- part 1: one sound per buzz (odmor) ----
/* config.buzzSfx: a message = the short buzz on wood + a soft ping on the same beat; a missed call = the long double buzz.
   cues.buzzes[i] goes with config.cards[i] (the card that floats up on that buzz). */
{
  const BS = Z.buzzSfx || {};
  (cues.buzzes || []).forEach((tt, i) => {
    const k = (Z.cards[i] || {}).kind === "call" ? "call" : "msg";
    const [f, v] = BS[k]; place(f, tt + F1, v);
    if (k === "msg" && BS.ping) place(BS.ping[0], tt + 0.04 + F1, BS.ping[1]);
  });
}


/* v4 (odmor): cues.hush = [a, b] — the freeze. Music and sea drop out at a (60 ms) and come back at b (120 ms). */
const hushGain = (t, floor = 0) => {
  const h = cues.hush; if (!Array.isArray(h)) return 1;
  const [a, b] = h, x = t < a ? 0 : t < a + 0.06 ? (t - a) / 0.06 : t < b ? 1 : t < b + 0.12 ? 1 - (t - b) / 0.12 : 0;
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
  const duck = (t) => { let d = 1; for (const [a, b] of BZ) { const x = t < a - 0.08 ? 0 : t < a ? (t - a + 0.08) / 0.08 : t <= b ? 1 : t < b + 0.45 ? 1 - (t - b) / 0.45 : 0; d = Math.min(d, 1 - (1 - dk) * x); } return d; };
  const endT = cues.endIn ?? TOTAL;
  for (const ch of [0, 1]) {
    const out = ch ? fxR : fxL;
    let br = 0, l1 = 0, l2 = 0; const fA = bp(2600, 0.6), fB = bp(520, 0.9);
    const aL = 1 - Math.exp(-TAU0 * 420 / SR), aL2 = 1 - Math.exp(-TAU0 * 140 / SR);
    let e = [0, 0], dd = 1, wl = 1;
    for (let i = 0; i < N; i++) {
      const t = i / SR;
      if (i % 240 === 0) { e = env(t + ch * 0.07); dd = duck(t); wl = t < endT ? 1 : Math.max(0.35, 1 - (t - endT) / 0.6); }
      const n = r2();
      br = br * 0.985 + n * 0.12; l1 += aL * (br - l1); l2 += aL2 * (l1 - l2);
      const rumble = (l1 * 0.8 + l2 * 0.6) * e[0];
      const foam = fA(n) * (SEA.foam ?? 0.55) * e[1];
      const breeze = fB(r2()) * (SEA.breeze ?? 0.05) * (0.55 + 0.45 * Math.sin(TAU0 * t / 7.1 + ch) * Math.sin(TAU0 * t / 2.9 + 1));
      out[i] += (rumble * (SEA.rumble ?? 0.55) + foam + breeze) * SEA.volume * dd * wl * (i % 1 === 0 ? hushGain(t, SEA.hushFloor ?? 0.1) : 1);
    }
  }
}

// ---- music: PERCUSSION ONLY (odmor), one grid from frame 0 to the end, never stops at a cut ----
/* config.music.bpm (104). No bass, no keys, no pads, nothing melodic.
     0 → cues.calm (BEZ CHAIRA)   a tense, slightly irritating pulse: tight 16th ticks, a muted kick on every beat, rim knocks on
                                  the off-16ths, snaps join halfway; it gets busier with every buzz and is MUFFLED (low-passed,
                                  pulled down) for the length of each buzz
     cues.calm → endIn (SA CHAIROM) a relaxed but alive groove: soft kick on 1 + 3 (+ the "and" of 3), soft claps on 2 + 4, finger
                                  snaps, a lazy 16th shaker, wood knocks
     endIn → end                  the same groove; one soft accent when the chair is drawn (cues.drawn)
   Ducked under the voice to music.floorDb below. */
const TAU = Math.PI * 2;
let seed = 7310;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let q = Math.imul(seed ^ (seed >>> 15), 1 | seed); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
let SG = 1;
function add(t0, dur, fn, gain = 1, pan = 0, send = 0) {
  const i0 = Math.max(0, idx(t0)), i1 = Math.min(N, idx(t0 + dur));
  gain *= SG;
  const gl = gain * Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr = gain * Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2;
  for (let i = i0; i < i1; i++) {
    const v = fn((i - idx(t0)) / SR, i / SR);
    muL[i] += v * gl; muR[i] += v * gr;
    if (send) { rvL[i] += v * gl * send; rvR[i] += v * gr * send; }
  }
}
const lp = () => { let y = 0; return (x, fc) => { const a = 1 - Math.exp(-TAU * fc / SR); y += a * (x - y); return y; }; };
function bp(fc, Q) { const w = TAU0 * fc / SR, al = Math.sin(w) / (2 * Q), a0 = 1 + al, b0 = al / a0, b2 = -al / a0, a1 = -2 * Math.cos(w) / a0, a2 = (1 - al) / a0; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x) => { const y = b0 * x + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; }
function kick(t0, g = 1, len = 0.36) { const f = lp(); add(t0, len, (q) => f(Math.sin(TAU * (52 * q + 95 * (1 - Math.exp(-q * 26)) / 26)) * Math.exp(-q * 9) + 0.18 * rnd() * Math.exp(-q * 240), 2400), 0.8 * g); }
function clap(t0, g = 1, pan = -0.12) { const f = lp(), h = lp(); add(t0, 0.25, (q) => { const n = rnd(), b = f(n, 2600) - h(f(n, 2600), 800); const e = (q < 0.011 ? 1 : q < 0.02 ? 0.25 : 1) * (q < 0.022 ? 1 : 0.9); return b * e * Math.exp(-q * 21) * 2.2; }, 0.24 * g, pan, 0.32); }
function snap(t0, g = 1, pan = 0.18) { const f = bp(2600, 1.6), h = bp(1300, 2.5); add(t0, 0.09, (q) => { const n = rnd(); return (f(n) * 2.6 + h(n) * 0.8 * Math.exp(-q * 60)) * Math.min(1, q / 0.0008) * Math.exp(-q * 70); }, 0.3 * g, pan, 0.22); }
function shaker(t0, g = 1, len = 0.085) { const f = lp(), h = lp(); add(t0, len, (q) => { const n = rnd(); const v = n - h(n, 3800); return f(v, 9500) * Math.min(1, q / 0.008) * Math.exp(-q * (1 / len) * 4); }, 0.19 * g, 0.32, 0.05); }
function knock(t0, g = 1, pan = -0.25, fc = 310) { const b = bp(fc, 3.2), c = bp(fc * 3.5, 1.2); add(t0, 0.12, (q) => { const n = rnd(); return (b(n) * 5.0 * Math.exp(-q * 48) + c(n) * 1.1 * Math.exp(-q * 130)) * Math.min(1, q / 0.0015); }, 0.26 * g, pan, 0.12); }
// a tight, bright tick (a hi-hat-like closed noise click, 20 ms): the nervous 16ths of part 1
function tick(t0, g = 1, pan = 0.25) { const f = bp(7400, 1.4); add(t0, 0.03, (q) => f(rnd()) * 3.2 * Math.exp(-q * 190) * Math.min(1, q / 0.0005), 0.16 * g, pan, 0.02); }
const M = Z.music || {};
if (M.synth) {
  const B = 60 / (M.bpm || 104);
  const calm = cues.calm ?? Infinity, end = cues.endIn ?? Infinity;
  const accents = [calm, cues.drawn].filter(Number.isFinite).map((a) => a + F1);
  const nearAccent = (t) => accents.some((a) => Math.abs(t - a) < 0.12);
  const K = (t, g, len) => { if (!nearAccent(t)) kick(t, g, len); };
  const SGS = M.sections || [1.0, 1.25, 1.35];
  const bz = cues.buzzes || [], nb = bz.length;
  const heat = (t) => nb ? bz.filter((b) => b <= t).length / nb : 0; // 0 → 1 as the buzzes pile up
  for (let b = 0; b * B < TOTAL; b++) {
    const tt = b * B, pos = b % 4, bar = Math.floor(b / 4);
    const S = tt < calm - 0.05 ? 0 : tt < end - 0.05 ? 1 : 2;
    SG = SGS[S];
    if (S === 0) {
      const h = heat(tt);
      for (let k = 0; k < 4; k++) tick(tt + k * B / 4, (k === 0 ? 1 : k === 2 ? 0.8 : 0.55) * (0.75 + 0.5 * h));
      K(tt, 0.55 + 0.2 * h, 0.2);                                           // a muted kick on every beat (short, dry)
      if (pos === 1 || pos === 3) knock(tt + B * 0.75, 0.6 + 0.3 * h, 0.3, 620); // rim-like knocks on the off-16ths
      if (pos === 2) knock(tt + B * 0.25, 0.5 + 0.3 * h, -0.3, 620);
      if (h > 0.3 && (pos === 1 || pos === 3)) snap(tt, 0.5 + 0.4 * h);
      if (h > 0.6 && pos === 3) clap(tt + B / 2, 0.45);
    } else {
      // the groove: a lazy swing on the 16ths (the 2nd and 4th of each beat a little late)
      const sw = B / 4 * 0.12;
      for (let k = 0; k < 4; k++) shaker(tt + k * B / 4 + (k % 2 ? sw : 0), k === 2 ? 0.95 : k ? 0.55 : 0.7, k === 2 ? 0.14 : 0.085);
      if (pos === 0 || pos === 2) K(tt, pos === 0 ? 0.85 : 0.72);
      if (pos === 2) K(tt + B / 2, 0.45);
      if (pos === 1 || pos === 3) { clap(tt, 0.7); snap(tt + 0.006, 0.6); }
      if (pos === 0 && bar % 2 === 1) snap(tt + B * 0.75, 0.5, -0.2);
      const KN = [[1, 0.75], [3, 0.25], [3, 0.75]];
      KN.forEach(([p, o], j) => { if (p === pos) knock(tt + o * B, 0.7 + 0.1 * j, j % 2 ? -0.3 : -0.18); });
    }
  }
  // the accents: a short knock roll leads in, then a soft kick + clap on the cue itself
  accents.forEach((a, i) => {
    SG = SGS[i + 1] ?? 1;
    [3, 2, 1].forEach((k, j) => knock(a - k * B / 4, 0.5 + 0.15 * j, -0.2 + 0.13 * j));
    kick(a, 0.95); clap(a, 0.9); shaker(a, 1.0, 0.3);
  });
  // part 1: every buzz MUFFLES the music for its length (low-passed at ~650 Hz, −5 dB), released over 0.3 s
  {
    const BZ = bz.map((b, i) => [b, b + (cues.buzzLen[i] || 0.42)]);
    const w = (t) => { let x = 0; for (const [a0, b0] of BZ) x = Math.max(x, t < a0 - 0.03 ? 0 : t < a0 ? (t - a0 + 0.03) / 0.03 : t <= b0 ? 1 : t < b0 + 0.3 ? 1 - (t - b0) / 0.3 : 0); return x; };
    for (const m of [muL, muR]) {
      const aa = 1 - Math.exp(-TAU * 650 / SR); let y = 0, wv = 0;
      for (let i = 0; i < N; i++) { if (i % 96 === 0) wv = w(i / SR); y += aa * (m[i] - y); if (wv > 0) m[i] = m[i] * (1 - wv) + y * wv * 0.56; }
    }
  }
  // v4: the freeze (cues.hush) silences the music
  if (Array.isArray(cues.hush)) for (const m of [muL, muR]) for (let i = 0; i < N; i++) { const g = i % 96 === 0 ? hushGain(i / SR) : null; if (g !== null) m._g = g; m[i] *= m._g; }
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
for (let pass = 0; pass < 3; pass++) {
  const gain = 10 ** ((LUFS - m.I) / 20);
  limit(gain);
  wav(P("assets/audio/mix.wav"), outL, outR);
  m = sum(lufsOf(P("assets/audio/mix.wav")));
  if (Math.abs(m.I - LUFS) < 0.15 && m.peak <= TP) break;
}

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
writeFileSync(P("index.html"), html);

console.log(`film ${TOTAL} s · ${Object.keys(lines).length} lines · ${caps.length} subtitles · mix ${m.I} LUFS, true peak ${m.peak} dBTP`);
console.log(Object.values(lines).map((l) => `${l.id} ${l.start.toFixed(2)}–${l.end.toFixed(2)}`).join("  "));
console.log("cues:", Object.entries(cues).map(([k, v]) => `${k} ${Array.isArray(v) ? `[${v.join(", ")}]` : v}`).join(" · "));
