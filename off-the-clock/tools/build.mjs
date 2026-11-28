#!/usr/bin/env node
/* Builds "Barber, off the clock" from config.js:

     node tools/build.mjs

   1. writes the timed clips in index.html (between BEGIN:timeline / END:timeline);
   2. synthesizes assets/audio/music.wav — a lo-fi night bed (config.audio.nightBpm) that
      stumbles on each interruption and stops dead on STOP, then a warm groove
      (config.audio.goldBpm) from the white flash, resolving on the end card;
   3. mixes assets/audio/fx.wav — the couch thud, the exhale, the TV, the remote, popcorn,
      every buzz and bubble pop, the game, the controller drop, the sip, the rattle, the splash,
      the STOP slam, the flash, typing, taps, the joined/booked chimes, confetti;
   4. speaks the temporary voiceover (config.vo, Kokoro via `hyperframes tts`, cached in assets/vo/),
      writes the caption timing to vo-timing.js and the stem assets/audio/vo.wav;
   5. masters assets/audio/mix.wav (music + fx ducked under the voice + vo, look-ahead limiter).
   Swapping in the real narration: see REVIEW.md ("When the narration arrives"). */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { execFileSync, execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} };
vm.runInNewContext(readFileSync(path.join(ROOT, "config.js"), "utf8"), ctx);
const C = ctx.window.OC;
const TOTAL = C.duration;
const r3 = (v) => Math.round(v * 1000) / 1000;
const SEC = Object.fromEntries(C.scenes.map(([n, a, b]) => [n, [a, b]]));

/* ======================= 1. the timeline ======================= */
const PH0 = C.flash - 0.1, EC0 = C.endCard.in - 0.15;
const lines = [
  `<div id="phone" class="clip" data-composition-id="phone" data-composition-src="compositions/phone.html" data-start="${r3(PH0)}" data-duration="${r3(C.phone.out + 0.3 - PH0)}" data-track-index="2" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index: 2"></div>`,
  `<div id="overlay" class="clip" data-composition-id="overlay" data-composition-src="compositions/overlay.html" data-start="0" data-duration="${r3(TOTAL)}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index: 3"></div>`,
  `<div id="endcard" class="clip" data-composition-id="endcard" data-composition-src="compositions/endcard.html" data-start="${r3(EC0)}" data-duration="${r3(TOTAL - EC0)}" data-track-index="3" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index: 4"></div>`,
  `<audio id="mix" class="clip" src="assets/audio/mix.wav" data-start="0" data-duration="${r3(TOTAL)}" data-track-index="4" data-volume="1"></audio>`,
];
const idxPath = path.join(ROOT, "index.html");
let html = readFileSync(idxPath, "utf8");
html = html.replace(/<!-- BEGIN:timeline -->[\s\S]*<!-- END:timeline -->/, `<!-- BEGIN:timeline -->\n      ${lines.join("\n      ")}\n      <!-- END:timeline -->`);
html = html.replace(/(data-composition-id="main" data-start="0" data-duration=")[\d.]+/, `$1${r3(TOTAL)}`);
writeFileSync(idxPath, html);

/* ======================= shared audio engine ======================= */
const SR = 48000;
const N = Math.ceil((TOTAL + 0.05) * SR);
const TAU = Math.PI * 2;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const idx = (t) => Math.round(t * SR);
let seed = 5150;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
const lp = () => { let y = 0; return (x, fc) => { const a = 1 - Math.exp(-TAU * Math.min(fc, SR * 0.45) / SR); y += a * (x - y); return y; }; };
function bus() { return { L: new Float32Array(N), R: new Float32Array(N), vL: new Float32Array(N), vR: new Float32Array(N) }; }
function adder(b) {
  return function add(t0, dur, fn, gain = 1, pan = 0, send = 0) {
    const i0 = Math.max(0, idx(t0)), i1 = Math.min(N, idx(t0 + dur));
    const gl = gain * Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr = gain * Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2;
    for (let i = i0; i < i1; i++) {
      const v = fn((i - idx(t0)) / SR, i / SR);
      b.L[i] += v * gl; b.R[i] += v * gr;
      if (send) { b.vL[i] += v * gl * send; b.vR[i] += v * gr * send; }
    }
  };
}
function reverb(inp, out, tweak, wet = 0.1, fb = 0.82) {
  const combs = [1557, 1617, 1491, 1422].map((d) => ({ buf: new Float32Array(d + tweak), i: 0, f: 0 }));
  const aps = [225, 556].map((d) => ({ buf: new Float32Array(d), i: 0 }));
  for (let n = 0; n < N; n++) {
    let s = 0;
    for (const c of combs) { const y = c.buf[c.i]; c.f = y * 0.7 + c.f * 0.3; c.buf[c.i] = inp[n] + c.f * fb; c.i = (c.i + 1) % c.buf.length; s += y; }
    for (const a of aps) { const y = a.buf[a.i], o = -0.5 * s + y; a.buf[a.i] = s + 0.5 * o; a.i = (a.i + 1) % a.buf.length; s = o; }
    out[n] += s * wet;
  }
}
// silence a window (8 ms ramps so nothing clicks)
function silence(b, a0, a1) {
  const a = idx(a0), z = idx(a1), ramp = idx(0.008);
  for (let i = Math.max(0, a - ramp); i < Math.min(N, z + ramp); i++) {
    const g = i < a ? (a - i) / ramp : i >= z ? (i - z) / ramp : 0;
    b.L[i] *= g; b.R[i] *= g;
  }
}
function writeWav(file, L, R, peakDb, fadeOutFrom, limitOnly = false) {
  let peak = 0;
  for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const target = 10 ** (peakDb / 20), g = peak <= 0 ? 1 : limitOnly ? Math.min(1, target / peak) : target / peak;
  const pcm = Buffer.alloc(44 + N * 4), f0 = idx(fadeOutFrom);
  const oL = new Float32Array(N), oR = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const f = i < f0 ? 1 : Math.max(0, 1 - (i - f0) / (N - f0));
    oL[i] = Math.max(-1, Math.min(1, L[i] * g * f)); oR[i] = Math.max(-1, Math.min(1, R[i] * g * f));
    pcm.writeInt16LE(Math.round(oL[i] * 32767), 44 + i * 4);
    pcm.writeInt16LE(Math.round(oR[i] * 32767), 46 + i * 4);
  }
  pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + N * 4, 4); pcm.write("WAVE", 8); pcm.write("fmt ", 12);
  pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(2, 22); pcm.writeUInt32LE(SR, 24);
  pcm.writeUInt32LE(SR * 4, 28); pcm.writeUInt16LE(4, 32); pcm.writeUInt16LE(16, 34); pcm.write("data", 36); pcm.writeUInt32LE(N * 4, 40);
  mkdirSync(path.join(ROOT, "assets/audio"), { recursive: true });
  writeFileSync(path.join(ROOT, "assets/audio", file), pcm);
  return { L: oL, R: oR };
}

/* ======================= 2. the music ======================= */
const MU = bus(), add = adder(MU);
function kick(t0, g = 1, soft = false) {
  const f = lp();
  add(t0, 0.5, (t) => f(Math.sin(TAU * (48 * t + 90 * (1 - Math.exp(-t * 24)) / 24)) * Math.exp(-t * (soft ? 9 : 6.5)) + 0.15 * rnd() * Math.exp(-t * 260), soft ? 1400 : 3000), (soft ? 0.7 : 0.95) * g);
}
function snare(t0, g = 1, lofi = false) {
  const f = lp(), h = lp();
  add(t0, 0.3, (t) => { const n = rnd(), bp = f(n, lofi ? 2200 : 3200) - h(f(n, lofi ? 2200 : 3200), 700); return (bp * 1.5 + 0.3 * Math.sin(TAU * 190 * t) * Math.exp(-t * 30)) * Math.exp(-t * (lofi ? 16 : 13)); }, 0.38 * g, 0.05, 0.35);
}
function hat(t0, g = 1, open = false) {
  let prev = 0; const f = lp();
  add(t0, open ? 0.25 : 0.06, (t) => { const n = rnd(); const v = n - prev; prev = n; return f(v, 7500) * Math.exp(-t * (open ? 12 : 70)); }, 0.14 * g, 0.25, 0.05);
}
function keys(t0, dur, notes, g = 1, bright = 1, pan = 0) {
  notes.forEach((m, j) => {
    const fr = hz(m) * (1 + 0.0015 * Math.sin(j)), f = lp();
    add(t0, dur + 0.8, (t) => {
      const I = (0.2 + 1.0 * Math.exp(-t * 5)) * bright;
      const wob = 1 + 0.003 * Math.sin(TAU * 0.6 * t);                     // a little tape wobble
      const env = Math.min(1, t / 0.006) * Math.exp(-t * 0.9) * (t > dur ? Math.exp(-(t - dur) * 6) : 1);
      return f(Math.sin(TAU * fr * wob * t + I * Math.sin(TAU * fr * t)), 2200 * bright) * env;
    }, 0.06 * g, pan + (notes.length > 1 ? (j / (notes.length - 1) - 0.5) * 0.4 : 0), 0.45);
  });
}
function pad(t0, dur, notes, cut, g = 1, att = 0.6, rel = 1.0) {
  notes.forEach((m, j) => [-0.07, 0.07].forEach((det, k) => {
    const f = lp(), f2 = lp(), fr = hz(m + det), ph0 = (j * 0.37 + k * 0.5) % 1;
    add(t0, dur + rel, (t) => {
      const env = Math.min(1, t / att) * (t > dur ? Math.exp(-(t - dur) * 5 / rel) : 1);
      return f2(f(2 * ((fr * t + ph0) % 1) - 1, cut), cut) * env;
    }, 0.035 * g, k ? 0.45 : -0.45, 0.55);
  }));
}
function bass(t0, dur, midi, g = 1) {
  let ph = 0; const fr = hz(midi);
  add(t0, dur + 0.05, (t) => { ph += fr / SR; const env = Math.min(1, t / 0.006) * Math.exp(-t * 1.2) * (t > dur ? Math.exp(-(t - dur) * 50) : 1); return Math.tanh(1.6 * Math.sin(TAU * ph)) * env; }, 0.36 * g);
}
function bell(t0, midi, g = 1, pan = 0) {
  const fr = hz(midi);
  add(t0, 2.6, (t) => Math.sin(TAU * fr * t + 2.0 * Math.exp(-t * 4) * Math.sin(TAU * fr * 3.5 * t)) * Math.exp(-t * 1.8) * Math.min(1, t / 0.003) + 0.2 * Math.sin(TAU * fr * 2 * t) * Math.exp(-t * 3), 0.09 * g, pan, 0.6);
}
function noiseSweep(t0, dur, f0, f1, g, shape) {
  const f = lp(), h = lp();
  add(t0, dur, (t) => { const p = t / dur, fc = f0 * (f1 / f0) ** p, n = rnd(), v = f(n, fc); return (v - h(v, fc * 0.35)) * shape(p) * Math.min(1, (dur - t) / 0.02, t / 0.01); }, g, 0, 0.3);
}
function blip(t0, f0, g = 1, pan = 0, dur = 0.07) {
  add(t0, dur, (t) => Math.sin(TAU * f0 * t * (1 + 0.3 * t / dur)) * Math.exp(-t * 60) * Math.min(1, t / 0.002), 0.08 * g, pan, 0.5);
}

/* ---- the night: lo-fi at nightBpm. The drums drop out on each interruption ---- */
const NB = 60 / C.audio.nightBpm, STOP = C.stop;
const NCH = [[50, 57, 60, 64, 65], [55, 59, 62, 65, 69], [48, 55, 59, 62, 64], [45, 52, 55, 60, 64]];   // Dm9 · G13 · Cmaj9 · Am9
const NROOT = [38, 43, 36, 33];
const quiet = [[C.movie.pause, SEC.movie[1]], [C.game.dropController, C.game.dropController + 0.55]];   // drums stumble out
const isQuiet = (t) => quiet.some(([a, b]) => t >= a && t < b);
for (let b = 0; b * NB < STOP.freeze; b++) {
  const t = 0.05 + b * NB, bar = Math.floor(b / 4), pos = b % 4, ch = NCH[bar % 4];
  if (pos === 0) { keys(t, NB * 3.6, ch, 0.9, 0.85, 0.1); bass(t, NB * 1.8, NROOT[bar % 4], 0.7); if (bar % 2) bass(t + NB * 2.5, NB * 1.2, NROOT[bar % 4] + 7, 0.5); }
  if (t > 0.8 && !isQuiet(t)) {
    if (pos === 0 || (pos === 2 && b % 8 === 6)) kick(t, 0.8, true);
    if (pos === 2) kick(t + NB * 0.5, 0.55, true);
    if (pos === 1 || pos === 3) snare(t + 0.02, 0.8, true);
    for (let k = 0; k < 2; k++) hat(t + k * NB / 2 + (k ? 0.035 : 0), k ? 0.4 : 0.6);
  }
}
// vinyl crackle under the whole night
{ const f = lp(); add(0, STOP.freeze, (t) => { const r = rnd(); return (Math.abs(r) > 0.9993 ? r * 3 : 0) + f(rnd(), 900) * 0.15; }, 0.06, 0); }
// the storm: a riser into the freeze
noiseSweep(12.0, STOP.freeze - 12.0, 300, 9000, 0.22, (p) => p ** 2.2);
pad(11.0, STOP.freeze - 11.0, [50, 51, 57, 63], 1200, 0.9, 1.5, 0.05);
// STOP: one dry, huge hit in the silence
add(STOP.slam, 1.4, (t) => Math.sin(TAU * (40 * t + 70 * (1 - Math.exp(-t * 22)) / 22)) * Math.exp(-t * 3.2) + 0.3 * rnd() * Math.exp(-t * 60), 0.95);
// the reverse swell into the flash
noiseSweep(C.flash - 0.45, 0.45, 600, 12000, 0.2, (p) => p ** 3);

/* ---- gold: the warm groove at goldBpm, from the flash ---- */
const GB = 60 / C.audio.goldBpm, G0 = C.flash, END0 = C.endCard.in;
const GCH = [[53, 57, 60, 64, 67], [50, 57, 60, 62, 65], [46, 53, 57, 60, 62], [48, 55, 58, 62, 64]];   // Fmaj9 · Dm9 · Bbmaj9 · C9sus
const GROOT = [41, 38, 34, 36];
bell(G0, 77, 1.3, 0); bell(G0 + 0.05, 84, 0.7, 0.3); bell(G0 + 0.1, 89, 0.5, -0.3);
pad(G0, END0 - G0, [53, 60, 64, 69], 1500, 0.8, 0.4, 0.8);
for (let b = 0; G0 + b * GB < TOTAL - 1.2; b++) {
  const t = G0 + b * GB, bar = Math.floor(b / 4), pos = b % 4, end = t >= END0, intro = t < SEC.intro[1] - 0.3;
  if (pos === 0) { keys(t, GB * 3.5, GCH[bar % 4], 1.0, 1.0, -0.1); if (!end) bass(t, GB * 1.6, GROOT[bar % 4], 0.85); }
  if (end) { if (pos === 0 && t < END0 + 2.5) kick(t, 0.6); continue; }
  if (intro && b < 4) continue;                                  // let the flash breathe, then the beat drops
  kick(t, pos === 0 ? 1.0 : 0.8);
  if (pos === 1 || pos === 3) snare(t, 0.9);
  for (let k = 0; k < 2; k++) hat(t + k * GB / 2, k ? 0.8 : 0.5, k === 1 && pos === 3);
  if (pos === 2) bass(t + GB / 2, GB * 0.8, GROOT[bar % 4] + 12, 0.45);
}
// event bells: joined, booked, the new appointment
[[C.phone.join.tap + 0.08, [72, 76, 79]], [C.phone.book.doneAt, [72, 76, 79, 84]], [C.phone.today.newAt, [79, 84]]].forEach(([t, ns]) => ns.forEach((m, i) => bell(t + i * 0.06, m, 0.9, (i - 1) * 0.3)));
// the end card resolves
pad(END0, TOTAL - END0 - 0.4, [41, 53, 60, 64, 69, 72], 1800, 1.0, 0.3, 1.2);
[60, 64, 67, 72, 76].forEach((m, i) => bell(C.endCard.logoAt + 0.05 + i * C.endCard.drawStagger * 1.4, m + 12, 0.8, (i - 2) * 0.28));
bass(END0, 2.4, 29, 0.6);

reverb(MU.vL, MU.L, 0, 0.11); reverb(MU.vR, MU.R, 23, 0.11);
for (let i = 0; i < N; i++) { MU.L[i] = Math.tanh(MU.L[i] * 1.2); MU.R[i] = Math.tanh(MU.R[i] * 1.2); }
silence(MU, STOP.freeze, STOP.slam - 0.002);
silence(MU, STOP.slam + 0.9, C.flash - 0.45);   // after the slam + "Stop.": nothing (the beat of silence)
const music = writeWav("music.wav", MU.L, MU.R, -2, TOTAL - 0.8);

/* ======================= 3. the effects stem ======================= */
const FX = bus(), addFx = adder(FX);
const decoded = new Map();
function decode(file) {
  if (!decoded.has(file)) {
    const raw = execFileSync("ffmpeg", ["-v", "error", "-i", path.join(ROOT, "assets/sfx", file), "-f", "f32le", "-ac", "2", "-ar", String(SR), "-"], { maxBuffer: 1 << 30 });
    decoded.set(file, new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4));
  }
  return decoded.get(file);
}
const db = (d) => 10 ** (d / 20);
function place(file, at, { peak = 0, from = 0, len = null, gain = 0, fadeIn = 0.005, fadeOut = 0.02, cut = 2e4, rate = 1 } = {}) {
  const s = decode(file), frames = s.length / 2;
  const t0 = at - peak, i0 = Math.max(0, idx(t0));
  const avail = (frames - idx(from)) / SR / rate, L = Math.min(len ?? avail, avail, TOTAL - t0);
  const fl = lp(), fr = lp(), g = db(gain);
  for (let i = i0; i < Math.min(N, idx(t0 + L)); i++) {
    const local = (i - idx(t0)) / SR, jf = idx(from) + local * SR * rate, j = Math.floor(jf), u = jf - j;
    if (j < 0 || j + 1 >= frames) continue;
    const e = Math.min(1, local / Math.max(fadeIn, 1e-4), (L - local) / Math.max(fadeOut, 1e-4));
    FX.L[i] += fl(s[j * 2] * (1 - u) + s[j * 2 + 2] * u, cut) * g * e; FX.R[i] += fr(s[j * 2 + 1] * (1 - u) + s[j * 2 + 3] * u, cut) * g * e;
  }
}
// the room at night
place("room-night.wav", 0, { len: 8, gain: -6, fadeIn: 0.05, fadeOut: 0.6 });
place("room-night.wav", 7.4, { len: STOP.freeze - 7.4, gain: -6, fadeIn: 0.6, fadeOut: 0.008 });
// hook: the couch takes him, the exhale
place("thud.wav", C.hook.drop[1], { peak: 0.02, gain: -2, cut: 900 });
{ const [a, b] = C.hook.exhale, f = lp(), h = lp(); addFx(a + 0.4, b - a + 0.2, (t) => { const d = b - a + 0.2, p = t / d, n = rnd(), v = f(n, 1400 - 700 * p) - h(f(n, 1400 - 700 * p), 250); return v * Math.sin(Math.PI * Math.min(1, p * 1.3)) ** 0.8 * (1 - p * 0.4); }, 0.55, 0); }
// movie: remote clicks, the film's sound (muffled from across the room), popcorn
place("click-soft.mp3", C.movie.play, { peak: 0.07, gain: -4 });
place("click-soft.mp3", C.movie.pause, { peak: 0.07, gain: -4 });
{ const a = C.movie.play + 0.1, b = C.movie.pause, f = lp(); addFx(a, b - a, (t) => f(Math.sin(TAU * 110 * t) * 0.4 + Math.sin(TAU * 164.8 * t) * 0.3 + Math.sin(TAU * 220 * t + Math.sin(TAU * 0.3 * t)) * 0.3 + rnd() * 0.25, 700) * Math.min(1, t / 0.3, (b - a - t) / 0.01), 0.16, 0.15); }
for (let i = 0; i < 12; i++) { const t = 4.62 + i * 0.045 + 0.02 * Math.abs(rnd()); const f = lp(); addFx(t, 0.03, (u) => f(rnd(), 3500) * Math.exp(-u * 120), 0.35, rnd() * 0.3); }
// every buzz; every bubble pops in with a little blip
C.buzzes.forEach((b, i) => place(i % 3 === 2 ? "buzz-0.25.wav" : "buzz-0.42.wav", b, { gain: b > 11 ? -6 : -2 }));
C.bubbles.forEach((b, i) => { place("pop.mp3", b.at, { peak: 0.12, gain: -9, rate: 1 + (i % 4) * 0.08 }); blip(b.at + 0.01, 1400 + (i % 5) * 220, 0.7, 0.2 * ((i % 3) - 1)); });
// game: chiptune from the TV, then the controller hits the rug
{
  const a = SEC.game[0] + 0.05, b = C.game.dropController + 0.5, notes = [72, 76, 79, 84, 79, 76, 74, 77];
  for (let k = 0; a + k * 0.12 < b; k++) { const t = a + k * 0.12, fr = hz(notes[k % 8]), f = lp(); addFx(t, 0.1, (u) => f(Math.sign(Math.sin(TAU * fr * u)), 3000) * Math.exp(-u * 18), 0.035, 0.2); }
  const hitT = Math.sqrt(2 * 0.28 / 9.8) + C.game.dropController;
  place("thud.wav", hitT, { peak: 0.02, gain: -9, cut: 2500 });
  place("scrape.wav", hitT + 0.02, { gain: -16 });
  place("tick.wav", hitT + 0.25, { gain: -14 });
}
// coffee: the sip, the rattle, the splash
{ const [a, b] = C.coffee.sip, f = lp(); addFx(a + 0.15, b - a - 0.2, (t) => f(rnd(), 2500) * (0.5 + 0.5 * Math.sin(TAU * 7 * t)) * Math.sin(Math.PI * t / (b - a - 0.2)), 0.18, -0.2); }
for (let t = 11.0; t < 12.6; t += 0.055) place("tick.wav", t + 0.01 * rnd(), { gain: -12 - 3 * Math.abs(rnd()), cut: 4000 });
{ const t = C.coffee.splash, f = lp(); addFx(t, 0.5, (u) => f(rnd(), 1800 - 1400 * Math.min(1, u * 3)) * Math.exp(-u * 9), 0.5, -0.1); for (let i = 0; i < 6; i++) blip(t + 0.15 + i * 0.05, 900 + 300 * Math.abs(rnd()), 0.5, rnd() * 0.5, 0.05); }
// the counter ticks over
C.counter.keys.slice(1).forEach(([t]) => blip(t, 2600, 0.35, -0.4, 0.04));
// STOP: the slam, the bubbles knocked away
place("impact-bass-1.mp3", STOP.slam, { peak: 0.073, gain: -3, len: 0.95, fadeOut: 0.45 });
place("whoosh-short.mp3", STOP.knock + 0.1, { peak: 0.162, gain: -3 });
// the flash, the phone floats in
place("sparkle.mp3", C.flash, { gain: -5 });
place("whoosh-short.mp3", C.phone.in + 0.15, { peak: 0.162, gain: -7 });
// join: typing, tap, joined
{ const [a, b] = C.phone.join.typeAt, n = C.phone.shop.name.length; for (let i = 0; i < n; i++) if (C.phone.shop.name[i] !== " ") place("key-press.mp3", a + (b - a) * (i + 0.5) / n, { gain: -14 - 2 * (i % 2) }); }
place("click-soft.mp3", C.phone.join.tap, { peak: 0.07, gain: -3 });
place("haptic.wav", C.phone.join.tap + 0.08, { gain: -8 });
// book: three taps, booked + confetti
[C.phone.book.tapDay, C.phone.book.tapTime, C.phone.book.tapBook].forEach((t) => place("click-soft.mp3", t, { peak: 0.07, gain: -3 }));
place("chime.mp3", C.phone.book.doneAt, { gain: -12 });
place("sparkle.mp3", C.phone.book.doneAt + 0.05, { gain: -7 });
// today: the phone face-down on the table hums once; the new booking lands
place("haptic.wav", C.phone.today.newAt, { gain: -6 });
// the end card wipe
place("whoosh-short.mp3", C.endCard.in - 0.05, { peak: 0.162, gain: -6 });
silence(FX, STOP.freeze, STOP.slam - 0.002);
silence(FX, STOP.slam + 0.9, C.flash - 0.02);
const fx = writeWav("fx.wav", FX.L, FX.R, -1, TOTAL - 0.5, true);

/* ======================= 4. the voiceover (temporary, Kokoro) ======================= */
const VO = bus();
{
  const VD = path.join(ROOT, "assets/vo");
  mkdirSync(VD, { recursive: true });
  const PY = process.env.HYPERFRAMES_PYTHON || path.join(process.env.USERPROFILE || "", ".venvs/kokoro/Scripts/python.exe");
  const env = { ...process.env, ...(existsSync(PY) ? { HYPERFRAMES_PYTHON: PY } : {}) };
  const caps = [], heard = [];
  let prevEnd = 0;
  for (const ln of C.vo.lines) {
    const mood = C.vo.moods[ln.mood];
    const raw = path.join(VD, ln.id + ".wav"), meta = path.join(VD, ln.id + ".json");
    const speed = ln.speed ?? mood.speed;
    const want = JSON.stringify({ say: ln.say, voice: C.vo.voice, speed });
    if (!existsSync(raw) || !existsSync(meta) || readFileSync(meta, "utf8") !== want) {
      const txt = path.join(VD, ln.id + ".txt");
      writeFileSync(txt, ln.say);
      execSync(`npx --yes hyperframes@0.8.185 tts "${txt}" -v ${C.vo.voice} -s ${speed} -o "${raw}"`, { stdio: "ignore", env });
      writeFileSync(meta, want);
      console.log(`  spoke ${ln.id}: ${ln.say}`);
    }
    const sr0 = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=sample_rate", "-of", "csv=p=0", raw]).toString());
    const p = mood.pitch;
    const pcm = execFileSync("ffmpeg", ["-v", "error", "-i", raw, "-af", `asetrate=${Math.round(sr0 * p)},aresample=${SR},atempo=${(1 / p).toFixed(5)},highpass=f=80,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.08,areverse`, "-f", "f32le", "-ac", "2", "-ar", String(SR), "-"], { maxBuffer: 1 << 28 });
    const s = new Float32Array(pcm.buffer, pcm.byteOffset, pcm.length / 4), frames = s.length / 2;
    let sum = 0, n = 0;
    for (let i = 0; i < s.length; i++) if (Math.abs(s[i]) > 0.003) { sum += s[i] * s[i]; n++; }
    const g = 10 ** (C.audio.voRms / 20) / Math.sqrt(sum / Math.max(1, n));
    const start = Math.max(ln.at, prevEnd + 0.1), dur = frames / SR, end = start + dur;
    prevEnd = end;
    const i0 = idx(start);
    for (let j = 0; j < frames && i0 + j < N; j++) { VO.L[i0 + j] += s[j * 2] * g; VO.R[i0 + j] += s[j * 2 + 1] * g; }
    heard.push({ id: ln.id, start: r3(start), end: r3(end) });
    const show = ln.show === undefined ? ln.say : ln.show;
    if (show) caps.push({ start, end, show });
  }
  const out = caps.map((c, k) => {
    const next = caps[k + 1] ? caps[k + 1].start - 0.06 : Infinity;
    return [r3(c.start), r3(Math.min(Math.max(c.end + 0.3, c.start + 0.9), next, C.endCard.in)), c.show];
  });
  writeFileSync(path.join(ROOT, "vo-timing.js"), `/* GENERATED by tools/build.mjs from config.vo — the captions, timed to the voiceover. Do not edit; edit config.vo. */
window.OC.captions = ${JSON.stringify(out, null, 0).replace(/\],\[/g, "],\n  [")};
window.OC.voHeard = ${JSON.stringify(heard)};
`);
  heard.forEach((h, k) => {
    const l = C.vo.lines[k], sc = C.scenes.find(([, a, b]) => l.at >= a && l.at < b);
    if (h.start - l.at > 0.05) console.log(`  note: ${h.id} pushed ${(h.start - l.at).toFixed(2)} s late`);
    if (sc && h.end > sc[2] + 0.25) console.log(`  note: ${h.id} runs ${(h.end - sc[2]).toFixed(2)} s past the end of "${sc[0]}" (${h.start}–${h.end})`);
  });
}
const vo = writeWav("vo.wav", VO.L, VO.R, -1, TOTAL, true);

/* ======================= 5. the master ======================= */
{
  const mL = new Float32Array(N), mR = new Float32Array(N);
  const ATK = Math.exp(-1 / (0.04 * SR)), RELd = Math.exp(-1 / (0.35 * SR));
  let e = 0;
  for (let i = 0; i < N; i++) {
    const on = Math.max(Math.abs(vo.L[i]), Math.abs(vo.R[i])) > 0.004 ? 1 : 0;
    e = on > e ? on + (e - on) * ATK : on + (e - on) * RELd;
    const dm = 10 ** (-C.audio.duckMusic * e / 20), df = 10 ** (-C.audio.duckFx * e / 20), v = C.audio.voVolume;
    mL[i] = music.L[i] * C.audio.musicVolume * dm + fx.L[i] * C.audio.fxVolume * df + vo.L[i] * v;
    mR[i] = music.R[i] * C.audio.musicVolume * dm + fx.R[i] * C.audio.fxVolume * df + vo.R[i] * v;
  }
  const ceil = 10 ** (C.audio.ceiling / 20), LA = idx(0.005), REL = Math.exp(-1 / (0.12 * SR)), ATT = Math.exp(-1 / (0.0015 * SR));
  const need = new Float32Array(N);
  for (let i = 0; i < N; i++) { const p = Math.max(Math.abs(mL[i]), Math.abs(mR[i])); need[i] = p > ceil ? ceil / p : 1; }
  const target = new Float32Array(N), dq = []; let head = 0;
  for (let i = N - 1; i >= 0; i--) {
    while (dq.length > head && need[dq[dq.length - 1]] >= need[i]) dq.pop();
    dq.push(i);
    while (dq[head] > i + LA) head++;
    target[i] = need[dq[head]];
  }
  let g = 1, red = 0;
  for (let i = 0; i < N; i++) {
    g = target[i] < g ? target[i] + (g - target[i]) * ATT : target[i] + (g - target[i]) * REL;
    g = Math.min(g, target[i]);
    red = Math.max(red, -20 * Math.log10(g));
    mL[i] *= g; mR[i] *= g;
  }
  writeWav("mix.wav", mL, mR, C.audio.ceiling, TOTAL, true);
  console.log(`mix.wav: limiter max reduction ${red.toFixed(1)} dB`);
}
console.log(`index.html: ${lines.length} clips · film ${TOTAL.toFixed(2)} s`);
