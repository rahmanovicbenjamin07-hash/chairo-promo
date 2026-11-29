#!/usr/bin/env node
/* Builds "Komentar FRIZER" from config.js:

     node tools/build.mjs

   1. voice: speaks every config.vo line with ElevenLabs (Bosnian, with character timestamps),
      cached in assets/vo/<id>.mp3 + .json — only new or changed lines are requested again;
   2. lays the lines out (gap = silence before a line) and writes timing.js
      (line times, per-character times, subtitles, the named cues from config.cues);
   3. mixes assets/audio/mix.wav = voice + synthesized music (ducked under the voice) + effects,
      and writes the stems vo.wav / music.wav / fx.wav next to it;
   4. writes the root duration and the one audio clip into index.html. */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
const ctx = { window: {} };
vm.runInNewContext(readFileSync(P("config.js"), "utf8"), ctx);
const Z = ctx.window.Z;
const SR = 48000;
const r3 = (v) => Math.round(v * 1000) / 1000;

/* ======================= 1. voice ======================= */
function apiKey() {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY;
  try { // set with `setx` → in the user environment even when this shell was started before
    return execFileSync("powershell", ["-NoProfile", "-Command", '[Environment]::GetEnvironmentVariable("ELEVENLABS_API_KEY","User")']).toString().trim();
  } catch { return ""; }
}
const clean = (say) => say.split("|").map((s) => s.trim()).join(" ");
mkdirSync(P("assets/vo"), { recursive: true });
let KEY = null;
for (const line of Z.voice.provider === "recording" ? [] : Z.vo) { // a recording is already spoken
  const text = clean(line.say);
  const { tempo: _t, ...voiceKey } = Z.voice; // tempo is applied after generation, so it does not re-speak lines
  const hash = createHash("sha1").update(JSON.stringify([voiceKey, text])).digest("hex").slice(0, 12);
  const jf = P("assets/vo", `${line.id}.json`), mf = P("assets/vo", `${line.id}.mp3`);
  if (existsSync(jf) && existsSync(mf) && JSON.parse(readFileSync(jf, "utf8")).hash === hash) continue;
  if (Z.voice.provider === "edge") { // free Microsoft neural voice via tools/tts.py (pip install edge-tts)
    process.stdout.write(`speaking ${line.id}: ${text}\n`);
    const r = spawnSync("python", ["-I", P("tools/tts.py"), Z.voice.id, Z.voice.rate || "+0%", mf, jf, text], { encoding: "utf8" });
    if (r.status !== 0) throw new Error(`${line.id}: edge-tts failed ${r.stderr}`);
    const j = JSON.parse(readFileSync(jf, "utf8"));
    writeFileSync(jf, JSON.stringify({ hash, text, alignment: j.alignment }));
    continue;
  }
  KEY ??= apiKey();
  if (!KEY) throw new Error("ELEVENLABS_API_KEY is not set");
  process.stdout.write(`speaking ${line.id}: ${text}\n`);
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${Z.voice.id}/with-timestamps?output_format=mp3_44100_128`, {
    method: "POST", headers: { "xi-api-key": KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ text, model_id: Z.voice.model, language_code: Z.voice.language, voice_settings: Z.voice.settings }),
  });
  const j = await r.json();
  if (!j.audio_base64) throw new Error(`${line.id}: ElevenLabs ${r.status} ${JSON.stringify(j).slice(0, 300)}`);
  writeFileSync(mf, Buffer.from(j.audio_base64, "base64"));
  writeFileSync(jf, JSON.stringify({ hash, text, alignment: j.alignment }));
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
if (Z.voice.provider === "recording") {
  /* One continuous recording (the user's own narration, maybe voice-changed) + its word timestamps
     (tools/transcribe.mjs). The film keeps the recording's own rhythm: film time = recording time.
     Each vo line takes the transcript words that start inside its rec: [from, to] window; the words of
     line.say (what is shown) are matched 1:1, in order, to those spoken words. */
  const rec = decode(P(Z.voice.file));
  const words = JSON.parse(readFileSync(P(Z.voice.words), "utf8")).words.filter((w) => w.type === "word");
  const isWord = (tok) => /[\p{L}\p{N}]/u.test(tok);
  const spans = Z.vo.map((line) => words.filter((w) => w.start >= line.rec[0] && w.start < line.rec[1]));
  Z.vo.forEach((line, li) => {
    const text = clean(line.say), ws = spans[li];
    const toks = [...text.matchAll(/\S+/g)].filter((m) => isWord(m[0]));
    if (toks.length !== ws.length) throw new Error(`${line.id}: "${text}" has ${toks.length} words, the recording has ${ws.length} in ${line.rec}: ${ws.map((w) => w.text).join(" ")}`);
    const times = new Array(text.length).fill(null);
    toks.forEach((m, k) => { for (let i = 0; i < m[0].length; i++) times[m.index + i] = ws[k].start + (ws[k].end - ws[k].start) * i / m[0].length; });
    let prev = ws[0].start;
    for (let i = 0; i < times.length; i++) { if (times[i] === null) times[i] = prev; else prev = times[i]; }
    const prevEnd = li ? spans[li - 1].at(-1).end : 0, nextStart = li + 1 < Z.vo.length ? spans[li + 1][0].start : rec.dur;
    const trim0 = Math.max(t, li ? (prevEnd + ws[0].start) / 2 : 0, ws[0].start - 0.12), trim1 = Math.min(rec.dur, nextStart - 0.02, ws.at(-1).end + 0.22);
    lines[line.id] = { id: line.id, start: r3(trim0), end: r3(trim1), text, times: times.map(r3), trim0, trim1, audio: rec, line };
    t = trim1;
  });
} else for (const line of Z.vo) {
  const meta = JSON.parse(readFileSync(P("assets/vo", `${line.id}.json`), "utf8"));
  const al = meta.alignment, chars = al.characters;
  const tempo = Z.voice.tempo || 1;
  const audio = decode(P("assets/vo", `${line.id}.mp3`), tempo !== 1 ? `atempo=${tempo}` : null);
  const st = al.character_start_times_seconds.map((x) => x / tempo), en = al.character_end_times_seconds.map((x) => x / tempo);
  const first = chars.findIndex((c) => c.trim() !== "");
  let last = chars.length - 1; while (last > 0 && chars[last].trim() === "") last--;
  const trim0 = Math.max(0, st[first] - 0.06), trim1 = Math.min(audio.dur, en[last] + 0.22);
  t += line.gap;
  const start = t, dur = trim1 - trim0;
  t = start + dur;
  lines[line.id] = { id: line.id, start: r3(start), end: r3(t), text: meta.text, times: st.map((x) => r3(start + x - trim0)), trim0, trim1, audio, line };
}
const TOTAL = r3(t + Z.endHold + Z.endSeconds);
if (Z.maxLength && TOTAL > Z.maxLength) throw new Error(`film is ${TOTAL} s — over the ${Z.maxLength} s limit; shorten lines, gaps or raise voice.tempo`);
const L = {
  endHold: Z.endHold,
  s: (id) => lines[id].start,
  e: (id) => lines[id].end,
  w: (id, word) => {
    const ln = lines[id], i = ln.text.indexOf(word);
    if (i < 0) throw new Error(`cue word "${word}" not in ${id}: ${ln.text}`);
    return ln.times[i];
  },
  line: (id) => lines[id],
};
const cues = Z.cues(L);
for (const [k, v] of Object.entries(cues)) cues[k] = Array.isArray(v) ? v.map(r3) : r3(v);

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
    caps.push([r3(a), r3(b), shown[k]]);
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
const [voL, voR] = buf(), [fxL, fxR] = buf(), [muL, muR] = buf();

// ---- voice: each line trimmed, levelled to the same speech RMS, 10 ms fades ----
const TARGET_RMS = 10 ** (-19 / 20);
const voActive = new Uint8Array(Math.ceil(N / 480) + 1); // 10 ms blocks with speech
for (const ln of Object.values(lines)) {
  const a = ln.audio, i0 = idx(ln.trim0), i1 = idx(ln.trim1), n = i1 - i0;
  let ss = 0, cnt = 0;
  for (let i = i0; i < i1; i++) { const v = (a.L[i] + a.R[i]) / 2; if (Math.abs(v) > 0.02) { ss += v * v; cnt++; } }
  const g = cnt ? TARGET_RMS / Math.sqrt(ss / cnt) : 1;
  const o = idx(ln.start), fade = idx(0.01);
  for (let k = 0; k < n && o + k < N; k++) {
    const env = Math.min(1, k / fade, (n - k) / fade);
    voL[o + k] += a.L[i0 + k] * g * env; voR[o + k] += a.R[i0 + k] * g * env;
  }
  for (let b = Math.floor(o / 480); b <= Math.floor((o + n) / 480); b++) voActive[b] = 1;
}

// ---- effects ----
const sfxCache = {};
function place(file, at, vol, bufL = fxL, bufR = fxR, maxDur = Infinity, fadeOut = 0.05) {
  const a = (sfxCache[file] ??= decode(P("assets/sfx", file)));
  const o = idx(at), n = Math.min(a.n, idx(maxDur)), fo = idx(fadeOut), fi = idx(0.004);
  for (let k = 0; k < n; k++) {
    const i = o + k; if (i < 0) continue; if (i >= N) break;
    const env = Math.min(1, k / fi, (n - k) / Math.max(1, fo));
    bufL[i] += a.L[k] * vol * env; bufR[i] += a.R[k] * vol * env;
  }
}
for (const [cue, file, off, vol, peak] of Z.sfx) {
  const at = (typeof cue === "number" ? cue : cues[cue]) + off - peak + 1 / 30;
  if (!Number.isFinite(at)) throw new Error(`unknown sfx cue ${cue}`);
  place(file, at, vol);
}
const F1 = 1 / 30; // a sound lands one frame after its picture
// ---- music: a small additive synth (from kosa-raste), arranged on the cues ----
const TAU = Math.PI * 2;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
let seed = 7310;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let q = Math.imul(seed ^ (seed >>> 15), 1 | seed); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
const [rvL, rvR] = buf();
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
function rim(t0, g = 1) { add(t0, 0.06, (q) => (Math.sin(TAU * 1700 * q) * 0.6 + rnd() * 0.4) * Math.exp(-q * 90), 0.1 * g, 0.3, 0.2); }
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
/* ---- "shop" rhythm: only everyday barbershop sounds, no instruments, no melody ----
   knock = a knuckle on the wooden counter, snap = finger snap, snip = scissors, comb = a comb run over a fingernail. */
function fxAdd(t0, dur, fn, gain = 1, pan = 0) {
  const i0 = Math.max(0, idx(t0)), i1 = Math.min(N, idx(t0 + dur));
  const gl = gain * Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr = gain * Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2;
  for (let i = i0; i < i1; i++) { const v = fn((i - idx(t0)) / SR, i / SR); fxL[i] += v * gl; fxR[i] += v * gr; }
}
const hp = () => { let y = 0, px = 0; return (x, fc) => { const a = 1 / (1 + TAU * fc / SR); y = a * (y + x - px); px = x; return y; }; };
function knock(t0, g = 1, pan = 0) {
  const f = lp(); let ph = 0;
  add(t0, 0.35, (q) => { const fr = 118 + 70 * Math.exp(-q * 40); ph += fr / SR;
    return f(Math.sin(TAU * ph) * Math.exp(-q * 17) + 0.5 * Math.sin(TAU * ph * 2.7) * Math.exp(-q * 45) + 0.35 * rnd() * Math.exp(-q * 160), 1800) * Math.min(1, q / 0.0015); }, 0.9 * g, pan, 0.18);
}
function snap(t0, g = 1, pan = 0.12) {
  const f = lp(), h = hp();
  add(t0, 0.18, (q) => { const n = h(f(rnd(), 4200), 1300); return (n * Math.exp(-q * 70) * 1.6 + 0.25 * Math.sin(TAU * 1900 * q) * Math.exp(-q * 90)) * Math.min(1, q / 0.0008); }, 0.5 * g, pan, 0.35);
}
function snip(t0, g = 1, pan = 0.3) {
  [0, 0.028].forEach((d, k) => { const h = hp();
    add(t0 + d, 0.06, (q) => (h(rnd(), 5200) * Math.exp(-q * 160) + 0.3 * Math.sin(TAU * (6100 + k * 900) * q) * Math.exp(-q * 120)) * Math.min(1, q / 0.0005), 0.16 * g * (k ? 0.7 : 1), pan, 0.08); });
}
function clap(t0, g = 1) {
  const f = lp(), h = hp();
  add(t0, 0.25, (q) => { const env = (q < 0.012 ? 0.6 + 0.4 * Math.sin(q * 800) : 1) * Math.exp(-q * 30); return h(f(rnd(), 3000), 700) * env; }, 0.28 * g, -0.1, 0.45);
}
function comb(t0, n = 9, g = 1) { for (let k = 0; k < n; k++) snip(t0 + k * 0.022, 0.35 * g * (0.6 + 0.4 * k / n), -0.25); }
function shopScore() {
  const B = 60 / 92, e = B / 2, BAR = B * 4, SW = 0.58;
  // A — the calendar and the chat: a soft groove, the same bar over and over (it IS the repetition)
  for (let t = 0.6, bar = 0; t + B <= cues.crowdIn; t += BAR, bar++) {
    knock(t, 0.8); knock(t + 2 * B, 0.6); snap(t + B, 0.55); snap(t + 3 * B, 0.55);
    if (bar) for (let k = 0; k < 4; k++) snip(t + k * B + e * (2 * SW), 0.7);
  }
  // A2 — the crowd: the same groove gets tighter (knocks on every beat), then stops dead at the turn
  for (let t = cues.crowdIn + 0.1; t + B * 0.5 <= cues.turn; t += B) { knock(t, 0.75); snap(t + e * 2 * SW, 0.35); }
  // B — the turn: silence, then a comb run and a snap under "tu smo da pomognemo"
  comb(cues.turnLine2 - 0.25, 10, 0.9); snap(cues.turnLine2 + 0.05, 0.9);
  // C — the app and the next day: the full, light groove
  for (let t = cues.demoIn + 0.15, bar = 0; t + B <= cues.endIn + 0.05; t += BAR, bar++) {
    const lift = t >= cues.shopAgain - 0.2;
    knock(t, 0.9); knock(t + 2 * B, 0.65); knock(t + 2 * B + e * 2 * SW, 0.4);
    snap(t + B, 0.6); snap(t + 3 * B, 0.6); if (lift || bar % 2) clap(t + 3 * B, 0.7);
    for (let k = 0; k < 4; k++) { snip(t + k * B, 0.5); snip(t + k * B + e * 2 * SW, 0.75); }
    if (bar % 4 === 3) comb(t + 3.5 * B, 8, 0.8);
  }
  // D — the end card: one knock as the logo draws, a snap on the last line, a comb on the url
  knock(cues.endLogo, 1.0); snap(cues.endLogo + B, 0.6); knock(cues.endLines, 0.8); snap(cues.endLine2, 0.6); comb(cues.endUrl, 9, 0.7);
}
/* ---- this film's own effects ---- */
// pencil on paper: band-passed noise in short strokes (dur s, starting at t0)
function pencil(t0, dur, g = 1, strokes = 0) {
  const n = strokes || Math.max(1, Math.round(dur / 0.16));
  for (let k = 0; k < n; k++) {
    const a = t0 + (dur * k) / n, d = (dur / n) * 0.92, f = lp(), h = hp();
    fxAdd(a, d, (q) => { const env = Math.sin(Math.PI * Math.min(1, q / d)) ** 0.6; return h(f(rnd(), 3800 + 900 * Math.sin(q * 40)), 1500) * env * (0.7 + 0.3 * Math.sin(q * 90)); }, 0.42 * g, 0.15 * Math.sin(k * 2.1));
  }
}
// (the synthetic pencil() above is no longer used: the user found it unconvincing, 2026-11-28)
// real pencil recordings, CC0 from freesound via Openverse: "scribble.mp3" by indigosierra (drawing),
// "pencil scribble" by odilonmarcenaro (the cross-outs). Cut into assets/sfx/pencil-*.wav.
// the salon flight: a low room tone under it, a soft tick as each mirror bulb lights (scenes.js: bulb k at flyEnd − 0.9 + k·0.07)
place("shop-ambience.mp3", 0, 0.22, fxL, fxR, cues.real + 0.5, 0.6);
for (let k = 0; k < 12; k++) place("tick.wav", cues.flyEnd - 0.9 + k * 0.07, Z.tickVolume * 0.55);
cues.slash.forEach((t) => place(`pencil-x${(cues.slash.indexOf(t) % 3) + 1}.wav`, t - 0.03, 0.8));
// the sun / the bars: soft rising ticks
for (let i = 0; i < 8; i++) place("tick.wav", cues.bars + 0.1 + i * 0.09, Z.tickVolume * (0.6 + i * 0.06));
// the ring of Fridays: a tick per tile as it lands
for (let i = 0; i < 8; i++) place("tick.wav", cues.ring + 0.25 + i * 0.07, Z.tickVolume);
// danas: the rows land
for (let i = 0; i < 7; i++) place("tick.wav", cues.danasOn + 0.2 + i * 0.09, Z.tickVolume * 0.8);
// typing FRIZER
cues.keys.forEach((t) => place("key-press.mp3", t - 0.02, Z.keyVolume));
// the stream of comments: soft pops
for (let i = 0; i < 9; i++) place("pop.mp3", cues.post + 0.25 + i * 0.16 - 0.12, 0.12 + 0.02 * (i % 3));
if (Z.music === "shop") shopScore();
else if (Z.music !== false) {
// section A — the problem: D minor, 84 bpm, soft and a little restless; drums drop out in the evening
{
  const bpm = 84, B = 60 / bpm, CH = [[38, [50, 53, 57, 60, 64]], [34, [50, 53, 57, 58]], [31, [50, 53, 55, 58, 62]], [33, [49, 52, 55, 57, 61]]];
  const a0 = 0.4, a1 = cues.turn - 0.05;
  for (let b = 0; a0 + b * B < a1; b++) {
    const tt = a0 + b * B, bar = Math.floor(b / 4), pos = b % 4, [root, notes] = CH[bar % 4];
    const drums = tt > 2.6 && tt < cues.eveningIn;
    if (pos === 0) { keys(tt, B * 1.8, notes, tt < cues.eveningIn ? 0.8 : 0.6, 0.85); bass(tt, B * 1.6, root, 0.7); pad(tt, B * 3.6, notes.slice(0, 3), 900, 0.6, 0.8, 0.8); }
    if (pos === 2) keys(tt + B * 0.5, B, notes.slice(1), 0.5, 0.8);
    if (drums) {
      if (pos === 0) kick(tt, 0.8);
      if (pos === 2) kick(tt + B * 0.58, 0.55);
      if (pos === 1 || pos === 3) rim(tt, 1.1);
      hat(tt, 0.7); hat(tt + B * 0.58, 0.45);
    }
  }
}
// section B — the turn: dead silence, then one warm chord under "tu smo da pomognemo"
pad(cues.turnLine2 - 0.4, cues.demoIn - cues.turnLine2 + 0.4, [53, 57, 60, 64, 67], 1400, 1.0, 0.9, 0.6);
bell(cues.turnLine2 + 0.1, 77, 0.6, -0.2); bell(cues.turnLine2 + 0.25, 81, 0.5, 0.2);
// section C — the app and the calm shop: F major, 92 bpm, warm swung groove
{
  const bpm = 92, B = 60 / bpm, CH = [[41, [53, 57, 60, 64, 67]], [40, [52, 55, 59, 62]], [38, [50, 53, 57, 60, 64]], [36, [48, 52, 55, 59, 62]]];
  const c0 = cues.demoIn + 0.2, c1 = cues.endIn - 0.05, SW = 0.58;
  for (let b = 0; c0 + b * B < c1; b++) {
    const tt = c0 + b * B, bar = Math.floor(b / 4), pos = b % 4, [root, notes] = CH[bar % 4];
    const full = b >= 4;
    if (pos === 0) { keys(tt, B * 1.6, notes, 1, 1.15); bass(tt, B * 1.4, root); }
    if (pos === 2) { keys(tt + B * SW, B * 1.1, notes.slice(1), 0.7, 1.15); bass(tt + B * SW, B * 0.8, root + 7, 0.8); }
    if (full) {
      if (pos === 0) kick(tt);
      if (pos === 2) { kick(tt, 0.85); kick(tt - B * (1 - SW), 0.6); }
      if (pos === 1 || pos === 3) snare(tt);
      hat(tt, 0.85); hat(tt + B * SW, 0.5);
    } else hat(tt + B * SW, 0.4);
  }
}
// section D — end card: bells drawn with the logo, a held Fmaj9 to the end
[60, 64, 67, 71, 74].forEach((m, i) => bell(cues.endLogo + 0.1 + i * 0.1, m + 12, 0.9, (i - 2) * 0.28));
kick(cues.endIn + 0.05, 0.7);
bass(cues.endIn + 0.05, TOTAL - cues.endIn - 0.6, 41, 0.7);
pad(cues.endIn, TOTAL - cues.endIn - 1.0, [53, 57, 60, 64, 67, 72], 1600, 1.1, 0.4, 1.2);
keys(cues.endLines, 2.5, [53, 57, 60, 64, 67], 0.6);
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
reverb(rvL, muL, 0); reverb(rvR, muR, 23);
// duck the music under the voice (−7 dB, 120 ms attack, 350 ms release)
{
  let g = 1; const down = 10 ** ((Z.music === "shop" ? -5 : -7) / 20), aA = 1 - Math.exp(-1 / (0.12 * SR)), aR = 1 - Math.exp(-1 / (0.35 * SR));
  const look = idx(0.08);
  for (let i = 0; i < N; i++) {
    const tgt = voActive[Math.floor((i + look) / 480)] ? down : 1;
    g += (tgt - g) * (tgt < g ? aA : aR);
    muL[i] *= g; muR[i] *= g;
  }
}

// ---- master ----
const MUSIC = Z.music === false ? 0 : Z.music === "shop" ? 0.42 : 0.5, FX = 0.9, VO = 1.0;
const outL = new Float32Array(N), outR = new Float32Array(N);
for (let i = 0; i < N; i++) {
  outL[i] = Math.tanh((muL[i] * MUSIC + fxL[i] * FX + voL[i] * VO) * 1.1) / 1.1;
  outR[i] = Math.tanh((muR[i] * MUSIC + fxR[i] * FX + voR[i] * VO) * 1.1) / 1.1;
}
const fadeFrom = idx(TOTAL - 1.4);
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
// loudness: measure, then set the mix to −15 LUFS with the peak under −1 dBFS
wav(P("assets/audio/mix.wav"), outL, outR);
const sum = (txt) => (txt = txt.split("Summary:").pop(), { I: Number(/I:\s+(-?[\d.]+) LUFS/.exec(txt)?.[1]), peak: Number(/Peak:\s+(-?[\d.]+) dBFS/.exec(txt.split("True peak:").pop())?.[1]) });
const lufsOf = (f) => spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr.toString();
let m = sum(String(lufsOf(P("assets/audio/mix.wav"))));
let gain = 10 ** ((-15 - m.I) / 20);
let pk = 0; for (let i = 0; i < N; i++) pk = Math.max(pk, Math.abs(outL[i]), Math.abs(outR[i]));
gain = Math.min(gain, (10 ** (-1.2 / 20)) / pk);
wav(P("assets/audio/mix.wav"), outL, outR, gain);
m = sum(String(lufsOf(P("assets/audio/mix.wav"))));

/* ======================= 4. index.html ======================= */
const idxPath = P("index.html");
if (existsSync(idxPath)) {
  let html = readFileSync(idxPath, "utf8");
  const clip = `<audio id="mix" class="clip" src="assets/audio/mix.wav" data-start="0" data-duration="${TOTAL}" data-track-index="2" data-volume="1"></audio>`;
  html = html.replace(/<!-- BEGIN:timeline -->[\s\S]*<!-- END:timeline -->/, `<!-- BEGIN:timeline -->\n      ${clip}\n      <!-- END:timeline -->`);
  html = html.replace(/(data-composition-id="main" data-start="0" data-duration=")[\d.]+/, `$1${TOTAL}`);
  writeFileSync(idxPath, html);
}
console.log(`film ${TOTAL} s · ${Object.keys(lines).length} lines · ${caps.length} subtitles · mix ${m.I} LUFS, true peak ${m.peak} dBTP`);
console.log(Object.values(lines).map((l) => `${l.id} ${l.start.toFixed(2)}–${l.end.toFixed(2)}`).join("  "));
