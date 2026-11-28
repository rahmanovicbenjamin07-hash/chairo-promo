#!/usr/bin/env node
/* Builds "What if every DM got deleted tonight?" from config.js:

     node tools/build.mjs

   1. writes the timed clips in index.html (between BEGIN:timeline / END:timeline):
      the overlay (title, HUD, captions, slam), the phone, the end card and the two stems;
   2. synthesizes assets/audio/music.wav — a soft night pad + piano that builds tension
      through the barbers, stops dead on the freeze, and comes back as a punchy 120 BPM
      groove on the phone landing, resolving on the end card;
   3. mixes assets/audio/fx.wav — night/street/shop ambience, clipper buzz, every pop,
      the whip whoosh, the slam, the phone whoosh + bass hit, the feature hits —
      with TOTAL silence from the freeze to the slam;
   4. speaks the voiceover (config.vo, Kokoro via `hyperframes tts`, cached in assets/vo/), levels each
      line, schedules it, writes the caption timing to vo-timing.js and the stem assets/audio/vo.wav;
   5. masters assets/audio/mix.wav = music × musicVolume + fx × fxVolume + vo, ducked under the voice, through a look-ahead
      peak limiter (config.audio.ceiling). Only mix.wav is on the timeline; the stems are kept
      so a sound can be swapped and re-mastered.
   The 3D world (lib/world.js) reads config.js directly; nothing to build for it. */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { execFileSync, execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} };
vm.runInNewContext(readFileSync(path.join(ROOT, "config.js"), "utf8"), ctx);
const C = ctx.window.DM;
const TRIM = C.trimStart || 0, STORY = C.duration, TOTAL = STORY - TRIM;   // TOTAL = film length
const F = (s) => s - TRIM;                                                     // story time → film time
const r3 = (v) => Math.round(v * 1000) / 1000;

/* ======================= 1. the timeline ======================= */
const lines = [
  `<div id="phone" class="clip" data-composition-id="phone" data-composition-src="compositions/phone.html" data-start="${r3(F(C.phoneFly))}" data-duration="${r3(C.fadeToBlack[1] + 0.1 - C.phoneFly)}" data-track-index="2" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index: 2"></div>`,
  `<div id="overlay" class="clip" data-composition-id="overlay" data-composition-src="compositions/overlay.html" data-start="0" data-duration="${r3(F(C.fadeToBlack[1]))}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index: 3"></div>`,
  `<div id="endcard" class="clip" data-composition-id="endcard" data-composition-src="compositions/endcard.html" data-start="${r3(F(C.fadeToBlack[0]))}" data-duration="${r3(STORY - C.fadeToBlack[0])}" data-track-index="3" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index: 4"></div>`,
  `<audio id="mix" class="clip" src="assets/audio/mix.wav" data-start="0" data-duration="${r3(TOTAL)}" data-track-index="4" data-volume="1"></audio>`,
];
const idxPath = path.join(ROOT, "index.html");
let html = readFileSync(idxPath, "utf8");
html = html.replace(/<!-- BEGIN:timeline -->[\s\S]*<!-- END:timeline -->/, `<!-- BEGIN:timeline -->\n      ${lines.join("\n      ")}\n      <!-- END:timeline -->`);
html = html.replace(/(data-composition-id="main" data-start="0" data-duration=")[\d.]+/, `$1${r3(TOTAL)}`);
writeFileSync(idxPath, html);

/* ======================= shared audio engine ======================= */
const SR = 48000;
const N = Math.ceil((STORY + 0.05) * SR);   // buses run on the story clock; files start at TRIM
const TAU = Math.PI * 2;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
const idx = (t) => Math.round(t * SR);
let seed = 6406;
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
// silence: everything stops dead at the freeze until the slam (8 ms ramp so it doesn't click)
function silence(b) {
  const a = idx(C.freeze), z = idx(C.slam - 0.002), ramp = idx(0.008);
  for (let i = a - ramp; i < z; i++) { const g = i < a ? (a - i) / ramp : 0; b.L[i] *= g; b.R[i] *= g; }
}
// peakDb: normalize the peak to this; with limitOnly the stem keeps its gains and is only pulled down if it would clip
function writeWav(file, L, R, peakDb, fadeOutFrom, limitOnly = false) {
  let peak = 0;
  for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const target = 10 ** (peakDb / 20), g = peak <= 0 ? 1 : limitOnly ? Math.min(1, target / peak) : target / peak;
  const S0 = idx(TRIM), M = N - S0;                      // the file starts at the film's first frame
  const pcm = Buffer.alloc(44 + M * 4), f0 = idx(fadeOutFrom);
  const oL = new Float32Array(N), oR = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const f = i < f0 ? 1 : Math.max(0, 1 - (i - f0) / (N - f0));
    oL[i] = Math.max(-1, Math.min(1, L[i] * g * f)); oR[i] = Math.max(-1, Math.min(1, R[i] * g * f));
    if (i < S0) continue;
    pcm.writeInt16LE(Math.round(oL[i] * 32767), 44 + (i - S0) * 4);
    pcm.writeInt16LE(Math.round(oR[i] * 32767), 46 + (i - S0) * 4);
  }
  pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + M * 4, 4); pcm.write("WAVE", 8); pcm.write("fmt ", 12);
  pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(2, 22); pcm.writeUInt32LE(SR, 24);
  pcm.writeUInt32LE(SR * 4, 28); pcm.writeUInt16LE(4, 32); pcm.writeUInt16LE(16, 34); pcm.write("data", 36); pcm.writeUInt32LE(M * 4, 40);
  mkdirSync(path.join(ROOT, "assets/audio"), { recursive: true });
  writeFileSync(path.join(ROOT, "assets/audio", file), pcm);
  return { L: oL, R: oR };
}

/* ======================= 2. the music ======================= */
const MU = bus(), add = adder(MU);

/* ---- instruments ---- */
function kick(t0, g = 1, tight = false) {
  const f = lp();
  add(t0, 0.5, (t) => f(Math.sin(TAU * (46 * t + 95 * (1 - Math.exp(-t * (tight ? 30 : 22))) / (tight ? 30 : 22))) * Math.exp(-t * (tight ? 9 : 6.5)) + 0.2 * rnd() * Math.exp(-t * 260), 3000), 0.95 * g);
}
function clap(t0, g = 1) {
  const f = lp(), h = lp();
  add(t0, 0.3, (t) => { const n = rnd(), bp = f(n, 2600) - h(f(n, 2600), 900); const env = (t < 0.03 ? 0.6 + 0.4 * Math.sin(t * 600) : 1) * Math.exp(-t * 14); return bp * env * 1.6; }, 0.4 * g, 0.05, 0.35);
}
function hat(t0, g = 1, open = false) {
  let prev = 0; const f = lp();
  add(t0, open ? 0.28 : 0.06, (t) => { const n = rnd(); const v = n - prev; prev = n; return f(v, 8000) * Math.exp(-t * (open ? 12 : 70)); }, 0.17 * g, 0.25, 0.05);
}
function tick(t0, g = 1, hi = true) {
  add(t0, 0.05, (t) => (Math.sin(TAU * (hi ? 2400 : 1700) * t) * 0.6 + rnd() * 0.4) * Math.exp(-t * 120), 0.12 * g, hi ? 0.2 : -0.2, 0.25);
}
function keys(t0, dur, notes, g = 1, bright = 1, pan = 0) {
  notes.forEach((m, j) => {
    const fr = hz(m), f = lp();
    add(t0, dur + 0.8, (t) => {
      const I = (0.2 + 1.1 * Math.exp(-t * 5)) * bright;
      const env = Math.min(1, t / 0.005) * Math.exp(-t * 1.1) * (t > dur ? Math.exp(-(t - dur) * 6) : 1);
      return f(Math.sin(TAU * fr * t + I * Math.sin(TAU * fr * t)) + 0.04 * Math.sin(TAU * fr * 4 * t) * Math.exp(-t * 30), 2400 * bright) * env;
    }, 0.07 * g, pan + (notes.length > 1 ? (j / (notes.length - 1) - 0.5) * 0.4 : 0), 0.45);
  });
}
function pad(t0, dur, notes, cut, g = 1, att = 0.6, rel = 1.0, cutTo = null) {
  notes.forEach((m, j) => [-0.07, 0.07].forEach((det, k) => {
    const f = lp(), f2 = lp(), fr = hz(m + det), ph0 = (j * 0.37 + k * 0.5) % 1;
    add(t0, dur + rel, (t) => {
      const env = Math.min(1, t / att) * (t > dur ? Math.exp(-(t - dur) * 5 / rel) : 1);
      const fc = cutTo ? cut * (cutTo / cut) ** Math.min(1, t / dur) : cut;
      const s = 2 * ((fr * t + ph0) % 1) - 1;
      return f2(f(s, fc), fc) * env;
    }, 0.04 * g, k ? 0.45 : -0.45, 0.55);
  }));
}
function sub(t0, dur, midi, g = 1, drop = false) {
  const fr = hz(midi);
  let ph = 0;
  add(t0, dur + 0.05, (t) => {
    const f = drop ? fr * (1 + 1.2 * Math.exp(-t * 18)) : fr;
    ph += f / SR;
    const env = Math.min(1, t / 0.004) * (drop ? Math.exp(-t * 1.6) : 1) * (t > dur ? Math.exp(-(t - dur) * 60) : 1);
    return Math.tanh(1.8 * Math.sin(TAU * ph)) * env;
  }, 0.42 * g);
}
function stab(t0, notes, g = 1) {
  notes.forEach((m, j) => [-0.1, 0.1].forEach((det, k) => {
    const f = lp(), fr = hz(m + det);
    add(t0, 0.32, (t) => f(2 * ((fr * t + j * 0.21) % 1) - 1, 900 + 3600 * Math.exp(-t * 14)) * Math.exp(-t * 9) * Math.min(1, t / 0.003), 0.03 * g, k ? 0.5 : -0.5, 0.3);
  }));
}
function bell(t0, midi, g = 1, pan = 0) {
  const fr = hz(midi);
  add(t0, 2.8, (t) => {
    const I = 2.0 * Math.exp(-t * 4);
    return Math.sin(TAU * fr * t + I * Math.sin(TAU * fr * 3.5 * t)) * Math.exp(-t * 1.7) * Math.min(1, t / 0.003) + 0.22 * Math.sin(TAU * fr * 2 * t) * Math.exp(-t * 3);
  }, 0.1 * g, pan, 0.6);
}
function noiseSweep(t0, dur, f0, f1, g, shape) {
  const f = lp(), h = lp();
  add(t0, dur, (t) => { const p = t / dur, fc = f0 * (f1 / f0) ** p, n = rnd(), v = f(n, fc); return (v - h(v, fc * 0.35)) * shape(p) * Math.min(1, (dur - t) / 0.02, t / 0.01); }, g, 0, 0.3);
}
function blip(t0, f0, g = 1, pan = 0, dur = 0.07) {
  add(t0, dur, (t) => Math.sin(TAU * f0 * t * (1 + 0.3 * t / dur)) * Math.exp(-t * 60) * Math.min(1, t / 0.002), 0.08 * g, pan, 0.5);
}

/* ---- 0–8: midnight. A soft pad, a few piano notes, the countdown ticking ---- */
const Dm9 = [50, 57, 62, 65, 69], Bbmaj7 = [46, 53, 58, 62, 65], Fmaj7 = [41, 48, 53, 57, 64], Cadd9 = [40, 48, 55, 60, 62], Gm9 = [43, 50, 55, 58, 62], Asus = [45, 52, 57, 62, 64];
// (the film opens at TRIM: the intro is laid out from there)
pad(TRIM, 5.5 - TRIM, Dm9, 850, 1.0, 1.0, 1.0);
pad(5.4, C.wipe - 5.4, Bbmaj7, 850, 1.0, 0.6, 0.25);
[[0.35, 74], [1.05, 72], [1.75, 69], [2.6, 70], [3.3, 69], [3.9, 65]].forEach(([t, m]) => keys(TRIM + t, 0.8, [m], 0.9, 0.9, 0.15));
for (let k = Math.floor(TRIM) + 1; k < C.wipe; k++) tick(k, 0.8 + k * 0.05, k % 2 === 1);   // one tick per countdown second
noiseSweep(7.15, 0.85, 300, 7000, 0.16, (p) => p ** 2.2);                 // the breath before the wipe
// the wipe: a soft low thump + a cascade of tiny pops (every bubble in the world)
add(C.wipe, 1.6, (t) => Math.sin(TAU * (52 * t + 40 * (1 - Math.exp(-t * 14)) / 14)) * Math.exp(-t * 3.2), 0.75);
noiseSweep(C.wipe, 1.4, 9000, 700, 0.12, (p) => (1 - p) ** 2);
for (let i = 0; i < 90; i++) { const p = (i / 90) ** 1.9; blip(C.wipe + 0.01 + 1.5 * p, 1500 + 4500 * Math.abs(rnd()), 0.9 * (1 - p * 0.8), rnd() * 0.8); }

/* ---- teen → family: dawn. Piano arpeggios over a pad that slowly opens (laid out from config.sections) ---- */
const SEC = Object.fromEntries(C.sections.map(([n, a, b]) => [n, [a, b]]));
const DAWN = [Dm9, Bbmaj7, Fmaj7, Cadd9, Dm9, Bbmaj7, Gm9, Asus];
const D0 = SEC.teen[0] + 0.9, D1 = SEC.bridge[0], GONE = SEC.bridge[0] - 1.35, CH = 2.4;
for (let c = 0; D0 + c * CH < D1; c++) {
  const t0 = D0 + c * CH, ch = DAWN[c % DAWN.length], p = (t0 - D0) / (D1 - D0);
  pad(t0, CH + 0.1, ch, 800 + 1200 * p, 0.85, 0.5, 0.6);
  if (t0 > GONE) continue;                                                      // "Gone." — the piano stops
  const arp = [ch[0] + 12, ch[2], ch[3], ch[4], ch[3], ch[2]];
  arp.forEach((m, k) => { const t = t0 + k * (CH / 6); if (t < GONE) keys(t, 0.5, [m + (p > 0.45 && k % 3 === 0 ? 12 : 0)], 0.7 + 0.2 * p, 0.85 + 0.3 * p, 0.2); });
}
// teen: her heart cracks — two dry snaps and a falling "tink"; then he flops back onto the mattress
add(C.teen.crack, 0.04, (t) => rnd() * Math.exp(-t * 160), 0.35, -0.1);
add(C.teen.crack + 0.07, 0.04, (t) => rnd() * Math.exp(-t * 160), 0.3, 0.1);
add(C.teen.crack + 0.05, 0.9, (t) => Math.sin(TAU * (1800 * t - 700 * t * t)) * Math.exp(-t * 5), 0.08, 0, 0.5);
{ const f = lp(); add(C.teen.crack + 2.02, 0.35, (t) => f(rnd(), 500) * Math.exp(-t * 14) * 3 + Math.sin(TAU * 70 * t) * Math.exp(-t * 18), 0.45, -0.3); }
// family: the voice message winds down like tape; each photo is wiped; the flower shatters
{ const [a, b] = C.family.voiceFlatten; let ph = 0; add(a, b - a + 0.3, (t) => { const p = Math.min(1, t / (b - a)); ph += (520 * (1 - p) + 70) / SR; return Math.sin(TAU * ph) * (1 - p) * (0.6 + 0.4 * Math.sin(TAU * 7 * t)); }, 0.07, 0.15, 0.3); }
C.family.frames.forEach((t, i) => noiseSweep(t, 0.4, 6000, 900, 0.07, (p) => Math.sin(Math.PI * p)));
C.family.frames.forEach((t, i) => blip(t + 0.02, 2600 - i * 300, 0.8, (i - 1.5) * 0.3, 0.12));
for (let i = 0; i < 14; i++) bell(C.family.flowerShatter + i * 0.035 + 0.02 * Math.abs(rnd()), 88 + Math.floor(Math.abs(rnd()) * 9), 0.35, rnd() * 0.7);
add(C.family.flowerShatter, 0.06, (t) => rnd() * Math.exp(-t * 90), 0.3);

/* ---- the bridge — almost nothing ---- */
pad(SEC.bridge[0], SEC.bridge[1] - SEC.bridge[0], [38, 50, 57], 420, 0.55, 1.0, 0.6);

/* ---- the barbers. A heartbeat pulse (config.audio.barberBpm) that keeps tightening; layers enter at fractions of the section ---- */
const BB = 60 / C.audio.barberBpm, B0 = SEC.barbers[0], BL = SEC.barbers[1] - B0, at_ = (f) => B0 + f * BL;
const LAND = C.camera.at(-1)[0];                                                // the whip lands on the Chairo barber
for (let b = 0; B0 + b * BB < C.freeze; b++) {
  const t = B0 + b * BB, p = (t - B0) / (C.freeze - B0);
  kick(t, 0.55 + 0.4 * p, true); kick(t + 0.17, 0.3 + 0.25 * p, true);           // lub-dub
  if (t >= at_(0.16)) { hat(t, 0.6 + 0.4 * p); hat(t + BB / 2, 0.4 + 0.4 * p); }
  if (t >= at_(0.86)) { hat(t + BB / 4, 0.35 + 0.3 * p); hat(t + 3 * BB / 4, 0.35 + 0.3 * p); }
  if (t >= at_(0.53)) { sub(t, BB * 0.4, 38, 0.6 + 0.4 * p); sub(t + BB / 2, BB * 0.3, 38, 0.45 + 0.3 * p); }
  if (t >= at_(0.7) && b % 2 === 0) tick(t + BB * 0.75, 0.7, true);
}
pad(B0, 0.33 * BL, [38, 45, 50], 380, 0.8, 1.2, 0.4);
pad(at_(0.33), C.freeze - at_(0.33), [50, 53, 57, 63], 500, 1.0, 2.0, 0.05, 3600);   // dissonant, slowly opening
pad(at_(0.7), C.freeze - at_(0.7), [62, 63, 69, 74], 700, 0.8, 2.5, 0.05, 5200);      // strings rising
noiseSweep(at_(0.86), C.freeze - at_(0.86), 250, 9000, 0.2, (p) => p ** 2.5);          // riser into the freeze
pad(LAND, C.freeze - LAND, [50, 54, 57, 62, 66], 1600, 0.9, 0.35, 0.05);            // a warm major chord on the Chairo barber

/* ---- 51.75: the slam — one dry hit in the silence ---- */
add(C.slam, 0.9, (t) => Math.sin(TAU * (44 * t + 60 * (1 - Math.exp(-t * 25)) / 25)) * Math.exp(-t * 4.2) + 0.25 * rnd() * Math.exp(-t * 90), 0.85);

/* ---- 52.5: the phone — whoosh up, bass hit, then the punchy part at 120 BPM ---- */
noiseSweep(C.phoneFly - 0.05, C.phoneLand - C.phoneFly + 0.05, 300, 8000, 0.3, (p) => p ** 1.5);
sub(C.phoneLand, 1.3, 33, 1.3, true);
const FB = 60 / C.audio.featureBpm, G0 = C.phoneLand;
const FCH = [[38, [62, 66, 69, 73, 76]], [35, [59, 62, 66, 69, 74]], [43, [55, 59, 62, 66, 71]], [45, [57, 61, 64, 69, 76]]];
const END0 = C.fadeToBlack[0] + 0.15;        // the end card's downbeat
for (let b = 0; G0 + b * FB < END0 + 2.0; b++) {
  const t = G0 + b * FB, bar = Math.floor(b / 4), pos = b % 4, [root, chord] = FCH[bar % 4], end = t >= END0;
  kick(t, end ? 0.75 : 1.05);
  if (end) continue;
  if (pos === 1 || pos === 3) clap(t);
  for (let k = 0; k < 4; k++) hat(t + k * FB / 4, k === 2 ? 0.9 : 0.5, k === 2 && pos % 2 === 1);
  if (pos === 0) sub(t, FB * 1.4, root, 0.9);
  if (pos === 2) sub(t + FB / 2, FB * 0.9, root, 0.75);
  stab(t + FB / 2, chord, pos === 3 ? 1.1 : 0.9);
}
C.features.forEach((f, i) => { bell(f.at, [74, 78, 81, 86][i], 1.2, 0); bell(f.at + 0.04, [81, 85, 88, 93][i], 0.5, 0.3); });
C.features.slice(3).forEach((f) => { for (let i = 0; i < 7; i++) blip(f.at + 0.32 + i * 0.07, 600 * 2 ** (i / 4), 1.1, (i - 3) * 0.15, 0.1); });

/* ---- 60–64: the end card resolves ---- */
pad(END0, STORY - END0 - 0.6, [38, 50, 57, 62, 66, 69, 73], 1400, 1.1, 0.5, 1.2);
const logo = C.endCard.logoAt;
[62, 66, 69, 73, 76].forEach((m, i) => bell(logo + 0.05 + i * C.endCard.drawStagger * 1.4, m + 12, 0.9, (i - 2) * 0.28));
for (let i = 0; i < 5; i++) noiseSweep(logo + i * C.endCard.drawStagger, 0.45, 1500, 5200, 0.04, (p) => Math.sin(Math.PI * p) ** 1.5);
sub(END0, 2.0, 38, 0.6);

reverb(MU.vL, MU.L, 0, 0.11); reverb(MU.vR, MU.R, 23, 0.11);
for (let i = 0; i < N; i++) { MU.L[i] = Math.tanh(MU.L[i] * 1.25); MU.R[i] = Math.tanh(MU.R[i] * 1.25); }
silence(MU);
const music = writeWav("music.wav", MU.L, MU.R, -2, STORY - 1.0);

/* ======================= 3. the effects + ambience stem ======================= */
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
/* place a file: its `peak` (s into the file) lands at film time `at`; optional media start, length, fades, low-pass, gain envelope */
function place(file, at, { peak = 0, from = 0, len = null, gain = 0, fadeIn = 0.005, fadeOut = 0.02, cut = 2e4, env = null } = {}) {
  const s = decode(file), frames = s.length / 2;
  const t0 = at - peak, i0 = Math.max(0, idx(t0));
  const avail = (frames - idx(from)) / SR, L = Math.min(len ?? avail, avail, STORY - t0);
  const fl = lp(), fr = lp(), g = db(gain);
  for (let i = i0; i < Math.min(N, idx(t0 + L)); i++) {
    const local = (i - idx(t0)) / SR, j = idx(from) + (i - idx(t0));
    if (j < 0 || j >= frames) continue;
    const e = Math.min(1, local / Math.max(fadeIn, 1e-4), (L - local) / Math.max(fadeOut, 1e-4)) * (env ? env(at - peak + local) : 1);
    FX.L[i] += fl(s[j * 2], cut) * g * e; FX.R[i] += fr(s[j * 2 + 1], cut) * g * e;
  }
}
// ambience: a quiet night, a waking town, then the street gets busy; all of it stops dead at the freeze
place("room-night.wav", TRIM, { len: 8, gain: -4, fadeIn: 0.3, fadeOut: 1.5 });
place("street.mp3", TRIM, { from: 30, len: C.freeze - TRIM, gain: 0, fadeIn: 0.5, fadeOut: 0.008, cut: 2600,
  env: (t) => t < C.wipe ? db(-16) : t < SEC.bridge[0] ? db(-13 + 4 * (t - C.wipe) / (SEC.bridge[0] - C.wipe)) : t < B0 ? db(-24) : db(-7 + 3 * Math.min(1, (t - B0) / (0.85 * BL))) });
place("shop-ambience.mp3", B0 + 0.7, { from: 40, len: C.freeze - B0 - 0.7, gain: -17, fadeIn: 1.2, fadeOut: 0.008 });
place("clipper.mp3", B0 + 1.2, { from: 2, len: 4.0, gain: -13, fadeIn: 0.5, fadeOut: 0.5, cut: 5000 });
place("clipper.mp3", LAND - 0.05, { from: 9, len: C.freeze - LAND + 0.05, gain: -9, fadeIn: 0.15, fadeOut: 0.008 });   // the other barber, busy
// pops
place("pop.mp3", C.teen.crack, { peak: 0.12, gain: -5 });
place("pop.mp3", C.family.flowerShatter, { peak: 0.12, gain: -6 });
{ const [a, b] = C.barber.sameTime; for (let i = 0; i < 5; i++) place("pop.mp3", a + (b - a - 1.5) * (i / 4) + 1.5 * 0.68, { peak: 0.12, gain: -9 - (i % 2) * 2 }); }
// the whip pan, the slam's click, the phone, the features
place("whoosh-short.mp3", (C.camera.at(-2)[0] + C.camera.at(-1)[0]) / 2, { peak: 0.162, gain: 0 });
place("click-soft.mp3", C.slam, { peak: 0.073, gain: -3 });
place("whoosh-short.mp3", C.phoneFly + 0.22, { peak: 0.162, gain: 2 });
place("impact-bass-1.mp3", C.phoneLand, { peak: 0.073, gain: -2 });
place("haptic.wav", C.phoneLand + 0.02, { gain: -6 });
place("click-soft.mp3", C.features[0].at + 0.34, { peak: 0.073, gain: -4 });               // the lock clicks shut
place("impact-bass-1.mp3", C.features[2].at + 0.66, { peak: 0.073, gain: -9 });             // BLOCKED stamp
place("haptic.wav", C.features[2].at + 0.66, { gain: -4 });
C.features.forEach((f) => place("pop.mp3", f.at + 0.05, { peak: 0.12, gain: -10 }));
silence(FX);
const fx = writeWav("fx.wav", FX.L, FX.R, -1, STORY - 0.6, true);

/* ======================= 4. the voiceover ======================= */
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
    // the mood's pitch shift (duration kept), the TTS padding trimmed off both ends, 48 kHz stereo
    const sr0 = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=sample_rate", "-of", "csv=p=0", raw]).toString());
    const p = mood.pitch;
    const pcm = execFileSync("ffmpeg", ["-v", "error", "-i", raw, "-af", `asetrate=${Math.round(sr0 * p)},aresample=${SR},atempo=${(1 / p).toFixed(5)},highpass=f=80,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.08,areverse`, "-f", "f32le", "-ac", "2", "-ar", String(SR), "-"], { maxBuffer: 1 << 28 });
    const s = new Float32Array(pcm.buffer, pcm.byteOffset, pcm.length / 4), frames = s.length / 2;
    // level: speech RMS (only the voiced part) to voRms
    let sum = 0, n = 0;
    for (let i = 0; i < s.length; i++) if (Math.abs(s[i]) > 0.003) { sum += s[i] * s[i]; n++; }
    const g = 10 ** (C.audio.voRms / 20) / Math.sqrt(sum / Math.max(1, n));
    // schedule: never on top of the previous line
    const start = Math.max(ln.at, prevEnd + 0.12), dur = frames / SR, end = start + dur;
    prevEnd = end;
    const i0 = idx(start);
    for (let j = 0; j < frames && i0 + j < N; j++) { VO.L[i0 + j] += s[j * 2] * g; VO.R[i0 + j] += s[j * 2 + 1] * g; }
    heard.push({ id: ln.id, start: Math.round(start * 1000) / 1000, end: Math.round(end * 1000) / 1000, mood: ln.mood });
    const show = ln.show === undefined ? ln.say : ln.show;
    if (show) caps.push({ start, end, show, cut: !!ln.cut });
  }
  // captions on her timing: on with the line, off a beat after it (never on top of the next one)
  const out = caps.map((c, k) => {
    const next = caps[k + 1] ? caps[k + 1].start - 0.08 : Infinity;
    if (c.cut) return [r3(c.start), r3(Math.min(c.end, C.freeze)), c.show, { cut: true }];
    return [r3(c.start), r3(Math.min(Math.max(c.end + 0.35, c.start + 0.9), next, C.fadeToBlack[1])), c.show];
  });
  writeFileSync(path.join(ROOT, "vo-timing.js"), `/* GENERATED by tools/build.mjs from config.vo — the captions, timed to the voiceover. Do not edit; edit config.vo. */
window.DM.captions = ${JSON.stringify(out, null, 0).replace(/\],\[/g, "],\n  [")};
window.DM.voHeard = ${JSON.stringify(heard)};
`);
  silence(VO);   // the freeze cuts her off mid-word
  heard.filter((h) => h.end > C.freeze && h.start < C.freeze).forEach((h) => console.log(`  ${h.id} is cut by the freeze at ${(C.freeze - h.start).toFixed(2)} s of ${(h.end - h.start).toFixed(2)} s`));
  const late = C.vo.lines.map((l, k) => [l, heard[k]]).filter(([l, h]) => h.start - l.at > 0.05);
  late.forEach(([l, h]) => console.log(`  note: ${l.id} pushed ${(h.start - l.at).toFixed(2)} s late (previous line still talking)`));
}
const vo = writeWav("vo.wav", VO.L, VO.R, -1, STORY, true);

/* ======================= 5. the master: duck under the voice, sum, look-ahead limiter ======================= */
{
  const mL = new Float32Array(N), mR = new Float32Array(N);
  // a smooth "she is speaking" envelope (fast in, slow out) drives the dips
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
  // gain target = the smallest need within the look-ahead window (sliding minimum)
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
  writeWav("mix.wav", mL, mR, C.audio.ceiling, STORY, true);
  console.log(`mix.wav: limiter max reduction ${red.toFixed(1)} dB`);
}

console.log(`index.html: ${lines.length} clips · film ${TOTAL.toFixed(2)} s (story ${TRIM}–${STORY} s)`);
