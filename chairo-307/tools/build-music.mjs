#!/usr/bin/env node
/* Composes the full cut's music bed: assets/audio/music.wav
   A synthesized track locked to the video: it creeps in after "Postoji lakši
   način.", drops when the phone flies in, speeds up through the booking flow
   (bpm.from → bpm.to), builds tension into the last tap, resolves on
   "Zakazano", and ends on the logo with a bell chord drawn stroke by stroke.
   Every time comes from config.js — re-run after changing timings:

     node tools/build-music.mjs                → assets/audio/music.wav          (full cut)
     node tools/build-music.mjs --cut=footage  → assets/audio/music-footage.wav  (your clip + main) */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CUT = (process.argv.find((a) => a.startsWith("--cut=")) || "--cut=full").slice(6);
const OUT = path.join(ROOT, `assets/audio/music${CUT === "full" ? "" : `-${CUT}`}.wav`);
const ctx = { window: {} };
vm.runInNewContext(readFileSync(path.join(ROOT, "config.js"), "utf8"), ctx);
const C = ctx.window.CHAIRO, L = C.lock, B = C.booking, X = C.end, MU = C.music, S = C.scenes;

const SR = 48000;
const OPEN = CUT === "footage" ? C.footage.duration : L.duration; // the opening before the main sequence
const TOTAL = OPEN + C.total;
const N = Math.ceil(TOTAL * SR);
const outL = new Float32Array(N), outR = new Float32Array(N);
const verbL = new Float32Array(N), verbR = new Float32Array(N); // reverb send

/* ---------- anchors in full-cut seconds ---------- */
const M = OPEN;
const tText = M + S.text.start;
const b = (lt) => M + S.booking.start + lt;
const e = (lt) => M + S.end.start + lt;
const introAt = tText + MU.introAt;
const drop = b(0);                         // phone flies in
const buildAt = b(MU.buildAt);             // riser + snare roll start
const lastTap = b(B.tap3);                 // music stops dead on the last press …
const resolveAt = b(B.tap3 + 0.25 + 0.3);  // … and resolves as "Zakazano" ticks in
const bookEnd = b(B.fadeOut.at + B.fadeOut.duration);
const logoAt = e(X.drawAt);

/* ---------- helpers ---------- */
const TAU = Math.PI * 2;
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
let seed = 307;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
const idx = (t) => Math.round(t * SR);
function add(t0, dur, fn, gain = 1, pan = 0, send = 0) {
  const i0 = Math.max(0, idx(t0)), i1 = Math.min(N, idx(t0 + dur));
  const gl = gain * Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr = gain * Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2;
  for (let i = i0; i < i1; i++) {
    const v = fn((i - idx(t0)) / SR, i / SR);
    outL[i] += v * gl; outR[i] += v * gr;
    if (send) { verbL[i] += v * gl * send; verbR[i] += v * gr * send; }
  }
}
// one-pole lowpass state machine, cutoff can move per sample
const lp = () => { let y = 0; return (x, fc) => { const a = 1 - Math.exp(-TAU * fc / SR); y += a * (x - y); return y; }; };
const saw = (ph) => 2 * (ph - Math.floor(ph + 0.5));

/* ---------- tempo map: steady pre-roll, then accelerating from the drop ---------- */
const bpmAt = (t) => t < drop ? MU.bpm.from : MU.bpm.from + (MU.bpm.to - MU.bpm.from) * Math.min(1, (t - drop) / (lastTap - drop)) ** 1.3;
// sixteenth-note grid, phase-locked so a downbeat lands exactly on the drop
const grid = [];
{
  const pre = [];
  for (let t = drop, k = 0; t > introAt - 0.01; k--) { pre.unshift({ t, k }); t -= 60 / MU.bpm.from / 4; }
  pre.pop();
  grid.push(...pre);
  for (let t = drop, k = 0; t < bookEnd; k++) { grid.push({ t, k }); t += 60 / bpmAt(t) / 4; }
}
const sixteenth = (t) => 60 / bpmAt(t) / 4;

/* ---------- instruments ---------- */
function kick(t0, g = 1) {
  // sine sweeping 156 → 46 Hz (phase = integral of the pitch) + a click
  add(t0, 0.45, (t) => Math.sin(TAU * (46 * t + 110 * (1 - Math.exp(-t * 28)) / 28)) * Math.exp(-t * 7.5) + 0.25 * rnd() * Math.exp(-t * 300), 0.9 * g);
}
function hat(t0, g = 1, open = false) {
  let prev = 0;
  add(t0, open ? 0.25 : 0.06, (t) => { const n = rnd(); const v = n - prev; prev = n; return v * Math.exp(-t * (open ? 14 : 75)); }, 0.16 * g, 0.25, 0.05);
}
function clap(t0, g = 1) {
  const f = lp();
  add(t0, 0.3, (t) => {
    const burst = [0, 0.011, 0.022].some((o) => t >= o && t < o + 0.009) ? 1 : 0;
    const n = rnd();
    return (n - f(n, 1200)) * (burst + Math.exp(-(t - 0.022) * 20) * (t > 0.022 ? 1 : 0)) * 0.6;
  }, 0.32 * g, -0.1, 0.25);
}
function bass(t0, dur, midi, cut, g = 1) {
  const f = lp(), f2 = lp(), fr = hz(midi);
  add(t0, dur, (t) => {
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 5) * Math.min(1, (dur - t) / 0.01);
    const v = saw(fr * t) + 0.6 * Math.sin(TAU * fr * t);
    return f2(f(v, cut), cut) * env;
  }, 0.4 * g);
}
function pluck(t0, midi, cut, g, pan) {
  const f = lp(), fr = hz(midi);
  add(t0, 0.32, (t) => {
    const v = 0.6 * saw(fr * t) + 0.4 * saw(fr * 1.005 * t);
    return f(v, cut * (0.4 + 0.6 * Math.exp(-t * 14))) * Math.exp(-t * 12) * Math.min(1, t / 0.002);
  }, 0.3 * g, pan, 0.35);
}
function pad(t0, dur, notes, cut, g = 1, att = 0.6, rel = 0.8) {
  notes.forEach((m, j) => {
    [-0.07, 0, 0.07].forEach((det, k) => {
      const f = lp(), fr = hz(m + det);
      const ph = (j * 0.37 + k * 0.21) % 1;
      add(t0, dur + rel, (t) => {
        const env = Math.min(1, t / att) * (t > dur ? Math.exp(-(t - dur) * 5 / rel) : 1);
        return f(saw(fr * t + ph), typeof cut === "function" ? cut(t) : cut) * env;
      }, 0.05 * g, k - 1, 0.45);
    });
  });
}
function bell(t0, midi, g = 1, pan = 0) {
  const fr = hz(midi);
  add(t0, 3.2, (t) => {
    const I = 2.2 * Math.exp(-t * 4);
    return Math.sin(TAU * fr * t + I * Math.sin(TAU * fr * 3.5 * t)) * Math.exp(-t * 1.6) * Math.min(1, t / 0.003)
      + 0.25 * Math.sin(TAU * fr * 2 * t) * Math.exp(-t * 3);
  }, 0.14 * g, pan, 0.6);
}
function noiseSweep(t0, dur, f0, f1, g, shape) {
  const f = lp(), h = lp();
  add(t0, dur, (t) => {
    const p = t / dur, fc = f0 * (f1 / f0) ** p, n = rnd();
    const v = f(n, fc); return (v - h(v, fc * 0.35)) * shape(p) * Math.min(1, (dur - t) / 0.05);
  }, g, 0, 0.3);
}

/* ---------- arrangement ---------- */
const A = 57, F = 53, Cn = 48, G = 55;                       // A3, F3, C3, G3 roots
const CHORDS = [[A, [57, 60, 64, 67]], [F, [53, 57, 60, 64]], [Cn, [48, 52, 55, 59]], [G, [55, 59, 62, 65]]]; // Am7 Fmaj7 Cmaj7 G7
const ARP = [0, 2, 1, 3, 2, 1, 3, 2];

// intro: a dark Am pad creeps in after the line, a ticking clock under it, a reverse swell into the drop
pad(introAt, drop - introAt - 0.12, [45, 52, 57, 60], (t) => 300 + 1600 * (t / (drop - introAt)) ** 2, 0.9, 1.6, 0.15);
grid.filter((s) => s.t < drop).forEach((s) => hat(s.t, 0.8 * ((s.t - introAt) / (drop - introAt)) ** 2.5 * (s.k % 2 ? 0.6 : 1)));
noiseSweep(drop - 1.6, 1.6 - 0.04, 300, 9000, 0.22, (p) => p ** 2.2);

// the drive: four bars (Am Fmaj7 Cmaj7 G7) re-cycled, every layer locked to the accelerating grid
const live = grid.filter((s) => s.k >= 0 && s.t < lastTap - 0.02);
const step2 = b(B.tap1), step3 = b(B.tap2);
live.forEach((s) => {
  const bar = Math.floor(s.k / 16), pos = s.k % 16;
  const [root, notes] = CHORDS[bar % 4];
  const heat = (s.t - drop) / (lastTap - drop);              // 0 → 1 across the flow
  const len = sixteenth(s.t);
  if (pos % 4 === 0) kick(s.t, s.k === 0 ? 1.25 : 1);
  if (pos % 4 === 2) bass(s.t, len * 1.8, root - 24 + (pos === 14 && bar % 2 ? 12 : 0), 260 + 900 * heat);
  if (pos % 4 === 3 && heat > 0.5) bass(s.t, len * 0.9, root - 12, 400 + 900 * heat, 0.55);
  hat(s.t, (pos % 2 ? 0.55 : 0.9) * (0.7 + 0.5 * heat), pos % 4 === 2 && s.t >= step3);
  if (s.t >= step2 && (pos === 4 || pos === 12)) clap(s.t, 0.8 + 0.4 * heat);
  const n = notes[ARP[pos % 8]] + (pos >= 8 && s.t >= step3 ? 12 : 0);
  pluck(s.t, n + 12, 1400 + 4200 * heat, 0.8 + 0.4 * heat, pos % 2 ? 0.45 : -0.45);
});
// a sustained chord bed under the drive
live.filter((s) => s.k % 16 === 0).forEach((s) => {
  const bar = Math.floor(s.k / 16), [, notes] = CHORDS[bar % 4];
  pad(s.t, sixteenth(s.t) * 16, notes, 900, 0.45, 0.05, 0.2);
});
// build: rising noise, a pitch riser and a snare roll that speeds up into the last tap
noiseSweep(buildAt, lastTap - buildAt, 400, 12000, 0.3, (p) => p ** 1.8);
add(buildAt, lastTap - buildAt, (t) => { const d = lastTap - buildAt, p = t / d; return Math.sin(TAU * (220 * t + 330 * t * p / 1.5)) * p ** 2 * 0.5 * Math.min(1, (d - t) / 0.05); }, 0.08, 0, 0.3);
for (let t = buildAt, k = 0; t < lastTap - 0.03; k++) { const p = (t - buildAt) / (lastTap - buildAt); clap(t, 0.25 + 0.9 * p ** 2); t += Math.max(0.035, 0.24 * (1 - p) ** 1.5); }

// resolve: dead stop on the tap, then a warm Cmaj9 bloom with "Zakazano"
kick(resolveAt, 1.1);
bass(resolveAt, 2.2, 36, 500, 1.2);
pad(resolveAt, bookEnd - resolveAt - 0.4, [48, 55, 59, 62, 64], (t) => 2600 - 1500 * Math.min(1, t / 2.5), 1.25, 0.04, 0.6);
[72, 76, 79, 83].forEach((m, i) => bell(resolveAt + i * 0.06, m, 0.85, (i - 1.5) * 0.3));
// a soft pulse carries the caption (half-time, filtered)
grid.filter((s) => s.t > resolveAt + 0.3 && s.t < bookEnd - 0.3 && s.k % 8 === 0).forEach((s) => kick(s.t, 0.45));

// end card: a pen swish that follows the strokes, then a bell chord drawn stroke by stroke and a held Cadd9
const strokes = 5, span = X.drawDuration - X.drawStagger * (strokes - 1);
for (let i = 0; i < strokes; i++) {
  const t0 = logoAt + i * X.drawStagger, d = span * (i === 1 ? 1 : 0.7);
  noiseSweep(t0, d, 1500, 5200, 0.07, (p) => Math.sin(Math.PI * p) ** 1.5);
}
[60, 64, 67, 71, 74].forEach((m, i) => bell(logoAt + 0.05 + i * X.drawStagger * 1.4, m + 12, 0.95, (i - 2) * 0.28));
bass(logoAt + X.drawDuration * 0.62, 3.2, 36, 300, 0.9);
pad(logoAt + X.drawDuration * 0.62, TOTAL - logoAt - X.drawDuration * 0.62 - 1.6, [48, 55, 62, 64, 71], 1400, 1.0, 0.25, 1.5);

/* ---------- reverb (Schroeder: 4 combs + 2 allpasses) on the send ---------- */
function reverb(inp, out, tweak) {
  const combs = [1557, 1617, 1491, 1422].map((d) => ({ buf: new Float32Array(d + tweak), i: 0, f: 0 }));
  const aps = [225, 556].map((d) => ({ buf: new Float32Array(d), i: 0 }));
  for (let n = 0; n < N; n++) {
    let s = 0;
    for (const c of combs) { const y = c.buf[c.i]; c.f = y * 0.7 + c.f * 0.3; c.buf[c.i] = inp[n] + c.f * 0.84; c.i = (c.i + 1) % c.buf.length; s += y; }
    for (const a of aps) { const y = a.buf[a.i], o = -0.5 * s + y; a.buf[a.i] = s + 0.5 * o; a.i = (a.i + 1) % a.buf.length; s = o; }
    out[n] += s * 0.12;
  }
}
reverb(verbL, outL, 0);
reverb(verbR, outR, 23);

/* ---------- master: soft clip, normalize, fade out, write WAV ---------- */
let peak = 0;
for (let i = 0; i < N; i++) { outL[i] = Math.tanh(outL[i] * 1.2); outR[i] = Math.tanh(outR[i] * 1.2); peak = Math.max(peak, Math.abs(outL[i]), Math.abs(outR[i])); }
const g = (10 ** (-3 / 20)) / peak;
const fadeFrom = idx(TOTAL - 1.4);
const pcm = Buffer.alloc(44 + N * 4);
for (let i = 0; i < N; i++) {
  const f = i < fadeFrom ? 1 : Math.max(0, 1 - (i - fadeFrom) / (N - fadeFrom));
  pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, outL[i] * g * f)) * 32767), 44 + i * 4);
  pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, outR[i] * g * f)) * 32767), 46 + i * 4);
}
pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + N * 4, 4); pcm.write("WAVE", 8); pcm.write("fmt ", 12);
pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(2, 22); pcm.writeUInt32LE(SR, 24);
pcm.writeUInt32LE(SR * 4, 28); pcm.writeUInt16LE(4, 32); pcm.writeUInt16LE(16, 34); pcm.write("data", 36); pcm.writeUInt32LE(N * 4, 40);
mkdirSync(path.dirname(OUT), { recursive: true });
writeFileSync(OUT, pcm);
console.log(`music → ${path.relative(ROOT, OUT)} (${TOTAL}s, drop ${drop.toFixed(2)}s, ${MU.bpm.from}→${MU.bpm.to} bpm, resolve ${resolveAt.toFixed(2)}s)`);
