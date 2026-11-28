#!/usr/bin/env node
/* Builds "Poruke vs Chairo" from config.js:

     node tools/build.mjs

   1. writes the timed clips in index.html (between BEGIN:timeline / END:timeline);
   2. synthesizes three stems on the beat grid, all from the same beats the picture uses:
      assets/audio/music.wav     — the clock (tick-tock), a D-minor pulse that thickens every act,
                                   a riser + impact on every clock jump, silence at 23:58,
                                   D major on the end card;
      assets/audio/fx-left.wav   — the messenger: pings, vibration, keystrokes, sends, lock clicks;
      assets/audio/fx-right.wav  — Chairo: one bell per booking, climbing until the day is full. */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} };
vm.runInNewContext(readFileSync(path.join(ROOT, "config.js"), "utf8"), ctx);
const D = ctx.window.DUEL, L = D.left, R = D.right;
const B = 60 / D.bpm;
const at = (beat) => beat * B;
const TOTAL = at(D.beats);
const r3 = (v) => Math.round(v * 1000) / 1000;

/* ======================= 1. the timeline ======================= */
const lines = [
  `<div id="duel" class="clip" data-composition-id="duel" data-composition-src="compositions/duel.html" data-start="0" data-duration="${r3(at(D.end))}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`,
  `<div id="endcard" class="clip" data-composition-id="endcard" data-composition-src="compositions/endcard.html" data-start="${r3(at(D.end))}" data-duration="${r3(TOTAL - at(D.end))}" data-track-index="2" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`,
  `<audio id="music" class="clip" src="assets/audio/music.wav" data-start="0" data-duration="${r3(TOTAL)}" data-track-index="3" data-volume="1"></audio>`,
  `<audio id="fx-left" class="clip" src="assets/audio/fx-left.wav" data-start="0" data-duration="${r3(at(D.end))}" data-track-index="4" data-volume="1"></audio>`,
  `<audio id="fx-right" class="clip" src="assets/audio/fx-right.wav" data-start="0" data-duration="${r3(at(D.end))}" data-track-index="5" data-volume="1"></audio>`,
];
const idxPath = path.join(ROOT, "index.html");
let html = readFileSync(idxPath, "utf8");
html = html.replace(/<!-- BEGIN:timeline -->[\s\S]*<!-- END:timeline -->/, `<!-- BEGIN:timeline -->\n      ${lines.join("\n      ")}\n      <!-- END:timeline -->`);
html = html.replace(/(data-composition-id="main" data-start="0" data-duration=")[\d.]+/, `$1${r3(TOTAL)}`);
writeFileSync(idxPath, html);

/* ======================= 2. the sound ======================= */
const SR = 48000;
const N = Math.ceil((TOTAL + 0.05) * SR);
const TAU = Math.PI * 2;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
let seed = 2358;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
const idx = (t) => Math.round(t * SR);
const lp = () => { let y = 0; return (x, fc) => { const a = 1 - Math.exp(-TAU * fc / SR); y += a * (x - y); return y; }; };
const bus = () => ({ L: new Float32Array(N), R: new Float32Array(N), vL: new Float32Array(N), vR: new Float32Array(N) });
const MUS = bus(), FXL = bus(), FXR = bus();
function add(b, t0, dur, fn, gain = 1, pan = 0, send = 0) {
  const i0 = Math.max(0, idx(t0)), i1 = Math.min(N, idx(t0 + dur));
  const gl = gain * Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr = gain * Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2;
  for (let i = i0; i < i1; i++) {
    const v = fn((i - idx(t0)) / SR, i / SR);
    b.L[i] += v * gl; b.R[i] += v * gr;
    if (send) { b.vL[i] += v * gl * send; b.vR[i] += v * gr * send; }
  }
}
const h01 = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---- shared instruments ---- */
function tick(b, t0, f, g, pan = 0) {
  add(b, t0, 0.05, (t) => (Math.sin(TAU * f * t) * 0.7 + Math.sin(TAU * f * 2.7 * t) * 0.3) * Math.exp(-t * 110) + rnd() * 0.2 * Math.exp(-t * 400), g, pan, 0.15);
}
function kick(b, t0, g = 1, f0 = 45) {
  const f = lp();
  add(b, t0, 0.6, (t) => f(Math.sin(TAU * (f0 * t + 90 * (1 - Math.exp(-t * 25)) / 25)) * Math.exp(-t * 5.5) + 0.15 * rnd() * Math.exp(-t * 250), 2200), g);
}
function hat(b, t0, g = 1, pan = 0.25) {
  let prev = 0; const f = lp();
  add(b, t0, 0.05, (t) => { const n = rnd(); const v = n - prev; prev = n; return f(v, 9000) * Math.exp(-t * 80); }, 0.16 * g, pan, 0.05);
}
function bass(b, t0, dur, midi, g = 1, cut = 500) {
  const fr = hz(midi), f = lp(), f2 = lp();
  add(b, t0, dur + 0.05, (t) => {
    const env = Math.min(1, t / 0.006) * Math.exp(-t * 3) * (t > dur ? Math.exp(-(t - dur) * 60) : 1);
    const s = 2 * ((fr * t) % 1) - 1;
    return Math.tanh(2 * f2(f(s, cut * (1 + 2 * Math.exp(-t * 18))), cut * 2)) * env;
  }, 0.36 * g);
}
function pad(b, t0, dur, notes, cut, g = 1, att = 0.6, rel = 0.8) {
  notes.forEach((m, j) => [-0.08, 0.08].forEach((det, k) => {
    const f = lp(), f2 = lp(), fr = hz(m + det), ph0 = (j * 0.37 + k * 0.5) % 1;
    add(b, t0, dur + rel, (t) => {
      const env = Math.min(1, t / att) * (t > dur ? Math.exp(-(t - dur) * 5 / rel) : 1);
      const s = 2 * ((fr * t + ph0) % 1) - 1;
      return f2(f(s, cut), cut) * env;
    }, 0.04 * g, k ? 0.45 : -0.45, 0.45);
  }));
}
function bell(b, t0, midi, g = 1, pan = 0) {
  const fr = hz(midi);
  add(b, t0, 2.6, (t) => {
    const I = 1.6 * Math.exp(-t * 5);
    return (Math.sin(TAU * fr * t + I * Math.sin(TAU * fr * 3.5 * t)) * Math.exp(-t * 1.8) + 0.22 * Math.sin(TAU * fr * 2 * t) * Math.exp(-t * 3.5)) * Math.min(1, t / 0.003);
  }, 0.12 * g, pan, 0.55);
}
function noiseSweep(b, t0, dur, f0, f1, g, shape, pan = 0) {
  const f = lp(), h = lp();
  add(b, t0, dur, (t) => { const p = t / dur, fc = f0 * (f1 / f0) ** p, n = rnd(), v = f(n, fc); return (v - h(v, fc * 0.35)) * shape(p) * Math.min(1, (dur - t) / 0.01); }, g, pan, 0.3);
}
function impact(b, t0, g = 1) {
  kick(b, t0, 1.25 * g, 38);
  noiseSweep(b, t0, 0.7, 6000, 300, 0.5 * g, (p) => Math.exp(-p * 6));
  // a metal hit: inharmonic partials
  [[180, 1], [413, 0.6], [671, 0.45], [1187, 0.3]].forEach(([f, a]) => add(b, t0, 1.4, (t) => Math.sin(TAU * f * t + 2 * Math.exp(-t * 8) * Math.sin(TAU * f * 1.41 * t)) * Math.exp(-t * 3.2), 0.08 * a * g, 0, 0.6));
}

/* ---- MUSIC: the ticking thriller ---- */
const JUMPS = D.clock.slice(1).map((k) => k[0]);
const actOf = (b) => D.clock.filter((k) => b >= k[0]).length - 1;
const LAST = JUMPS[JUMPS.length - 1]; // 23:58
const ROOT_D = 38; // D2
// bass figures per act (semitones over D), one entry per 8th
const FIG = [
  [0, null, null, null, 0, null, null, null],
  [0, null, 0, null, 0, null, 0, 1],
  [0, 0, 3, 0, 0, 0, 1, 0],
  [0, 0, 3, 0, 1, 0, 3, 5],
];
for (let b = 0; b < LAST; b++) {
  const a = actOf(b), pos = b % 4;
  const nearJump = JUMPS.some((j) => b >= j - 1 && b < j);
  // the clock: tick on the beat, tock on the off-beat in later acts
  tick(MUS, at(b), b % 2 ? 1500 : 2300, 0.32);
  if (a >= 1) tick(MUS, at(b + 0.5), 1900, 0.14, 0.2);
  if (a >= 2) for (const s of [0.25, 0.75]) hat(MUS, at(b + s), 0.7 + 0.3 * (a - 2));
  if (a >= 3) { hat(MUS, at(b), 1); hat(MUS, at(b + 0.5), 0.8); }
  // heartbeat: lub-dub every 2 beats from act 2, every beat in act 3
  if ((a === 2 && pos % 2 === 0) || a === 3) { kick(MUS, at(b), a === 3 ? 0.75 : 0.6, 50); kick(MUS, at(b + 0.28), a === 3 ? 0.5 : 0.4, 55); }
  if (a === 0 && pos === 0) kick(MUS, at(b), 0.45, 48);
  // bass ostinato
  if (!nearJump || a < 1) {
    const fig = FIG[a];
    for (let e = 0; e < 2; e++) {
      const st = fig[(pos * 2 + e) % 8];
      if (st === null) continue;
      bass(MUS, at(b + e * 0.5), at(0.36), ROOT_D + st, a === 0 ? 0.7 : 0.85 + 0.1 * a, 380 + 160 * a);
      if (a === 3) bass(MUS, at(b + e * 0.5 + 0.25), at(0.16), ROOT_D + st + 12, 0.35, 900);
    }
  }
}
// pads per act: dark, then darker, then the half-step rub
const actLen = (k) => at(JUMPS[k + 1] - JUMPS[k]) - 0.1;
pad(MUS, at(JUMPS[0]), actLen(0), [50, 53, 57], 650, 0.9);              // Dm
pad(MUS, at(JUMPS[1]), actLen(1), [50, 53, 58, 62], 800, 1.0);         // D F Bb D
pad(MUS, at(JUMPS[2]), actLen(2), [50, 51, 55, 58, 63], 1100, 1.15, 0.3); // the Eb over D rub
// every jump: a reverse swell into it, scramble clicks, the slam
JUMPS.forEach((j) => {
  const big = j === LAST;
  noiseSweep(MUS, at(j - 1), at(1) - 0.005, 300, big ? 12000 : 8000, big ? 0.55 : 0.38, (p) => p ** 2.4);
  add(MUS, at(j - 1), at(1), (t) => { const d = at(1), p = t / d; return Math.sin(TAU * (120 * t + 300 * t * p)) * p ** 2.5 * Math.min(1, (d - t) / 0.01); }, 0.06);
  for (let s = 0; s < 8; s++) tick(MUS, at(j - 0.5 + s / 16), 2600 + 300 * (s % 3), 0.12 + 0.02 * s, (s % 2 ? 0.3 : -0.3));
  impact(MUS, at(j), big ? 1.4 : 1);
  bass(MUS, at(j), at(1.2), ROOT_D - 12, big ? 1.3 : 1, 220);
});
// 23:58: nothing but the seconds and a low hum
add(MUS, at(LAST), at(D.end) - at(LAST), (t) => Math.sin(TAU * 36.7 * t) * Math.min(1, t / 0.4) * 0.5 + Math.sin(TAU * 73.4 * t) * 0.15, 0.12);
for (let s = 1; at(LAST) + s < at(D.end); s++) tick(MUS, at(LAST) + s, s % 2 ? 1500 : 2300, 0.42); // real seconds, like the colon
noiseSweep(MUS, at(D.end - 1), at(1) - 0.01, 500, 9000, 0.3, (p) => p ** 3);
// end card: the warmth — D major, bells drawn with the logo strokes
const E = D.end;
kick(MUS, at(E), 0.7, 42);
bass(MUS, at(E), TOTAL - at(E) - 0.8, ROOT_D, 0.6, 260);
pad(MUS, at(E), TOTAL - at(E) - 1.2, [50, 54, 57, 61, 64], 1600, 1.25, 0.25, 1.2);
const logoAt = at(E + 0.1);
[62, 66, 69, 73, 76].forEach((m, i) => bell(MUS, logoAt + 0.04 + i * D.endCard.drawStagger * 1.4, m + 12, 0.85, (i - 2) * 0.28));
[[E + 0.75, 74], [E + 1.5, 78], [E + 1.9, 81]].forEach(([b, m]) => bell(MUS, at(b), m, 0.6, 0.1));

/* ---- FX LEFT: the messenger ---- */
const PL = -0.5;
function ping(t0, g = 1) {
  [[1568, 0], [2093, 0.055]].forEach(([f, d]) => add(FXL, t0 + d, 0.12, (t) => (Math.sin(TAU * f * t) + 0.25 * Math.sign(Math.sin(TAU * f * t))) * Math.exp(-t * 38) * Math.min(1, t / 0.002), 0.14 * g, PL, 0.2));
}
function vibrate(t0, dur = 0.3, g = 1) {
  const f = lp();
  add(FXL, t0, dur, (t) => f((2 * ((165 * t) % 1) - 1) * (0.6 + 0.4 * Math.sin(TAU * 31 * t)), 900) * Math.min(1, t / 0.01, (dur - t) / 0.02), 0.32 * g, PL);
}
function key(t0, n, g = 1, low = false) {
  const f = lp(), h = lp(), fc = (low ? 1800 : 3000) + 1200 * h01(n);
  add(FXL, t0, 0.035, (t) => { const v = f(rnd(), fc); return ((v - h(v, 700)) * 2.2 + 0.4 * Math.sin(TAU * 180 * t)) * Math.exp(-t * 160); }, 0.2 * g, PL + 0.1 * (h01(n + 9) - 0.5), 0.05);
}
function sent(t0) {
  add(FXL, t0, 0.12, (t) => Math.sin(TAU * (500 * t + 4000 * t * t)) * Math.exp(-t * 30) * Math.min(1, t / 0.003), 0.16, PL, 0.25);
}
function lockClick(b, t0, pan) {
  [0, 0.028].forEach((d, i) => add(b, t0 + d, 0.03, (t) => (rnd() * 0.6 + Math.sin(TAU * (i ? 2400 : 3200) * t)) * Math.exp(-t * 300), 0.16, pan));
}
const outBeats = [];
L.messages.forEach(([b]) => { ping(at(b), 1); vibrate(at(b), 0.22, 0.7); });
L.banners.forEach(([b]) => { ping(at(b), b >= 24 ? 0.85 : 1); vibrate(at(b), 0.2, b >= 24 ? 0.8 : 1); });
L.pushes.forEach(([b]) => { vibrate(at(b), 0.42, 1.1); ping(at(b), 0.55); });
L.typing.forEach(([s, e, text, mode], i) => {
  const cs = Array.from(mode === "erased" ? L.typing[i - 1][2] : text);
  const n = cs.length;
  for (let k = 1; k <= n; k++) {
    // the character appears when floor(n·p) reaches k → p = k/n (erase: when round(n·(1-p)) drops past n-k)
    const p = mode === "erased" ? (k - 0.5) / n : k / n;
    if (p >= 1 && mode !== "erased" && mode !== "hold" && mode !== "erase") continue; // the last key is the send
    key(at(s + (e - s) * p), i * 50 + k, mode === "erased" ? 1.1 : 1, mode === "erased");
  }
  if (mode === "send") { sent(at(e + 0.05)); outBeats.push(e + 0.05); }
});
D.sleep.L.forEach(([b]) => lockClick(FXL, at(b), PL));

/* ---- FX RIGHT: Chairo ---- */
const PR = 0.5;
function haptic(t0, g = 1) {
  add(FXR, t0, 0.09, (t) => Math.sin(TAU * 150 * t) * Math.min(1, t / 0.005, (0.09 - t) / 0.02), 0.28 * g, PR);
}
const SCALE = [69, 72, 74, 77, 79, 81, 84, 86, 89, 93]; // A4 … climbing D-minor pentatonic
R.bookings.forEach(([b, id], i) => {
  const full = i === R.bookings.length - 1;
  haptic(at(b), 0.8);
  bell(FXR, at(b) + 0.02, SCALE[Math.min(i, SCALE.length - 1)] - (full ? 7 : 0), 0.9, PR);
  if (full) [74, 78, 81, 86].forEach((m, k) => bell(FXR, at(b) + 0.08 + k * 0.06, m, 0.7, PR - 0.15 + k * 0.1)); // the day is full: D major
  if (R.bookings.findIndex((x) => x[1] === id) !== i) noiseSweep(FXR, at(b), at(1), 1200, 4000, 0.08, (p) => Math.sin(Math.PI * p), PR); // Mirza slides to 18:00
});
R.pushes.forEach(([b]) => { haptic(at(b), 1); haptic(at(b) + 0.14, 0.7); bell(FXR, at(b) + 0.03, 81, 0.55, PR); bell(FXR, at(b) + 0.13, 86, 0.45, PR); });
D.sleep.R.forEach(([b]) => lockClick(FXR, at(b), PR));

/* ---- callouts: a soft lift as each enlarged card comes up, on its side ---- */
D.callouts.forEach(([a, , side]) => {
  const bus = side === "L" ? FXL : FXR, pan = side === "L" ? PL * 0.6 : PR * 0.6;
  noiseSweep(bus, at(a) - 0.05, 0.3, 700, 3200, 0.07, (p) => Math.sin(Math.PI * p) ** 2, pan);
  add(bus, at(a) + 0.2, 0.12, (t) => Math.sin(TAU * (520 + 300 * t) * t) * Math.exp(-t * 30), 0.05, pan, 0.3);
});

/* ---- reverb on each bus's send, one shared master gain ---- */
function reverb(inp, out, tweak, wet) {
  const combs = [1557, 1617, 1491, 1422].map((d) => ({ buf: new Float32Array(d + tweak), i: 0, f: 0 }));
  const aps = [225, 556].map((d) => ({ buf: new Float32Array(d), i: 0 }));
  for (let n = 0; n < N; n++) {
    let s = 0;
    for (const c of combs) { const y = c.buf[c.i]; c.f = y * 0.7 + c.f * 0.3; c.buf[c.i] = inp[n] + c.f * 0.84; c.i = (c.i + 1) % c.buf.length; s += y; }
    for (const a of aps) { const y = a.buf[a.i], o = -0.5 * s + y; a.buf[a.i] = s + 0.5 * o; a.i = (a.i + 1) % a.buf.length; s = o; }
    out[n] += s * wet;
  }
}
const stems = [["music", MUS, 0.12], ["fx-left", FXL, 0.08], ["fx-right", FXR, 0.12]];
for (const [, b, wet] of stems) {
  reverb(b.vL, b.L, 0, wet); reverb(b.vR, b.R, 23, wet);
  for (let i = 0; i < N; i++) { b.L[i] = Math.tanh(b.L[i] * 1.2); b.R[i] = Math.tanh(b.R[i] * 1.2); }
}
let peak = 0;
for (let i = 0; i < N; i++) {
  peak = Math.max(peak, Math.abs(MUS.L[i] + FXL.L[i] + FXR.L[i]), Math.abs(MUS.R[i] + FXL.R[i] + FXR.R[i]));
}
const gain = (10 ** (-1 / 20)) / peak;
mkdirSync(path.join(ROOT, "assets/audio"), { recursive: true });
const fadeFrom = idx(TOTAL - 1.2);
for (const [name, b] of stems) {
  const pcm = Buffer.alloc(44 + N * 4);
  for (let i = 0; i < N; i++) {
    const f = i < fadeFrom ? 1 : Math.max(0, 1 - (i - fadeFrom) / (N - fadeFrom));
    pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, b.L[i] * gain * f)) * 32767), 44 + i * 4);
    pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, b.R[i] * gain * f)) * 32767), 46 + i * 4);
  }
  pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + N * 4, 4); pcm.write("WAVE", 8); pcm.write("fmt ", 12);
  pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(2, 22); pcm.writeUInt32LE(SR, 24);
  pcm.writeUInt32LE(SR * 4, 28); pcm.writeUInt16LE(4, 32); pcm.writeUInt16LE(16, 34); pcm.write("data", 36); pcm.writeUInt32LE(N * 4, 40);
  writeFileSync(path.join(ROOT, `assets/audio/${name}.wav`), pcm);
}
console.log(`index.html: ${lines.length} clips · 3 stems ${TOTAL.toFixed(2)} s @ ${D.bpm} bpm (beat ${B.toFixed(3)} s) · ${outBeats.length} sends`);
