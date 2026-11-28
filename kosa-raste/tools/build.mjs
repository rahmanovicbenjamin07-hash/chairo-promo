#!/usr/bin/env node
/* Builds "Kosa raste" from config.js:

     node tools/build.mjs

   1. writes the timed clips in index.html (between BEGIN:timeline / END:timeline):
      the three scenes, the music and every sound effect, all placed on the beat grid;
   2. synthesizes assets/audio/music.wav — a lo-fi boom-bap bed at config.bpm that
      cuts out under the record scratch, goes muffled under the push, stops dead on
      the tap, rises into the snap and resolves on the end card. */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} };
vm.runInNewContext(readFileSync(path.join(ROOT, "config.js"), "utf8"), ctx);
const K = ctx.window.KOSA;
const B = 60 / K.bpm;
const at = (beat) => beat * B;
const TOTAL = at(K.beats);
const r3 = (v) => Math.round(v * 1000) / 1000;

/* ======================= 1. the timeline ======================= */
// [beat, file, peak (s into the file), volume, media-start]; the peak lands one frame after its picture
const SFX = [
  [3.02, "flip-a.mp3", 0.273, 0.9], [4.02, "flip-c.mp3", 0.124, 1], [5.02, "flip-a.mp3", 0.273, 0.9], [6.02, "flip-c.mp3", 0.124, 1],
  [7.6, "flip-c.mp3", 0.124, 0.8], [7.85, "flip-a.mp3", 0.273, 0.7],
  [K.days[10][0], "scratch.wav", 0.75, 0.6],
  [K.mama.at, "pop.mp3", 0.12, 0.7],
  [K.bird.flyIn + 0.5, "flap-light.wav", 0.518, 0.9],
  [11.6, "flip-a.mp3", 0.273, 0.7], [11.85, "flip-c.mp3", 0.124, 0.8],
  [K.bird.land, "chirp-a.mp3", 0.076, 0.55],
  [14, "chirp-b.mp3", 0.467, 0.7],
  [15.6, "flip-c.mp3", 0.124, 0.7], [15.85, "flip-a.mp3", 0.273, 0.7],
  [K.bird.babies[1], "babies.mp3", 0.525, 0.6],
  [K.push.at, "notification.mp3", 0.229, 0.85],
  [K.tap, "click-soft.mp3", 0.073, 1],
  [K.tap + 0.82 / B, "haptic.wav", 0.0, 0.7],
  [K.phoneOut - 0.3 / B, "whoosh-short.mp3", 0.162, 0.75],
  [K.snap, "pop.mp3", 0.12, 1],
  [K.snap, "impact-bass-1.mp3", 0.073, 0.4],
  [K.bird.grab + 0.3, "chirp-b.mp3", 0.467, 0.85],
  [K.bird.leave, "flap-short.wav", 0.076, 0.9],
  [K.end, "tear.mp3", 0.545, 0.8],
];
const FRAME = 1 / 30;
const lines = [];
const endStart = K.end - 0.5;
lines.push(
  `<div id="growth" class="clip" data-composition-id="growth" data-composition-src="compositions/growth.html" data-start="0" data-duration="${r3(at(K.end) + 0.45)}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index: 2"></div>`,
  `<div id="booking" class="clip" data-composition-id="booking" data-composition-src="compositions/booking.html" data-start="${r3(at(K.push.at))}" data-duration="${r3(at(K.phoneOut + 0.2) - at(K.push.at))}" data-track-index="2" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index: 3"></div>`,
  `<div id="endcard" class="clip" data-composition-id="endcard" data-composition-src="compositions/endcard.html" data-start="${r3(at(endStart))}" data-duration="${r3(TOTAL - at(endStart))}" data-track-index="3" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index: 1"></div>`,
  `<audio id="music" class="clip" src="assets/audio/music.wav" data-start="0" data-duration="${r3(TOTAL)}" data-track-index="4" data-volume="0.8"></audio>`,
);
// each effect gets its file's length and the first lane free at its start
const lengthOf = (file) => Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path.join(ROOT, "assets/sfx", file)]).toString());
const laneEnds = [];
SFX.map(([beat, file, peak, vol]) => ({ start: Math.max(0, at(beat) + FRAME - peak), file, vol }))
  .sort((a, b) => a.start - b.start)
  .forEach(({ start, file, vol }, i) => {
    const dur = Math.min(lengthOf(file), TOTAL - start);
    let lane = laneEnds.findIndex((e) => e <= start);
    if (lane < 0) lane = laneEnds.push(0) - 1;
    laneEnds[lane] = start + dur;
    lines.push(`<audio id="sfx-${String(i).padStart(2, "0")}-${file.split(".")[0]}" class="clip" src="assets/sfx/${file}" data-start="${r3(start)}" data-duration="${r3(dur)}" data-track-index="${5 + lane}" data-volume="${vol}"></audio>`);
  });
const idxPath = path.join(ROOT, "index.html");
let html = readFileSync(idxPath, "utf8");
html = html.replace(/<!-- BEGIN:timeline -->[\s\S]*<!-- END:timeline -->/, `<!-- BEGIN:timeline -->\n      ${lines.join("\n      ")}\n      <!-- END:timeline -->`);
html = html.replace(/(data-composition-id="main" data-start="0" data-duration=")[\d.]+/, `$1${r3(TOTAL)}`);
writeFileSync(idxPath, html);

/* ======================= 2. the music ======================= */
const SR = 48000;
const N = Math.ceil((TOTAL + 0.05) * SR);
const mL = new Float32Array(N), mR = new Float32Array(N);   // music bus (gets the muffle)
const cL = new Float32Array(N), cR = new Float32Array(N);   // clean bus (bells, crackle, riser)
const vL = new Float32Array(N), vR = new Float32Array(N);   // reverb send
const TAU = Math.PI * 2;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
let seed = 4040;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
const idx = (t) => Math.round(t * SR);
function add(t0, dur, fn, gain = 1, pan = 0, send = 0, clean = false) {
  const i0 = Math.max(0, idx(t0)), i1 = Math.min(N, idx(t0 + dur));
  const gl = gain * Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr = gain * Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2;
  const L = clean ? cL : mL, R = clean ? cR : mR;
  for (let i = i0; i < i1; i++) {
    const v = fn((i - idx(t0)) / SR, i / SR);
    L[i] += v * gl; R[i] += v * gr;
    if (send) { vL[i] += v * gl * send; vR[i] += v * gr * send; }
  }
}
const lp = () => { let y = 0; return (x, fc) => { const a = 1 - Math.exp(-TAU * fc / SR); y += a * (x - y); return y; }; };

/* ---- instruments ---- */
function kick(t0, g = 1) {
  const f = lp();
  add(t0, 0.5, (t) => f(Math.sin(TAU * (48 * t + 80 * (1 - Math.exp(-t * 22)) / 22)) * Math.exp(-t * 6.5) + 0.18 * rnd() * Math.exp(-t * 220), 2500), 0.95 * g);
}
function snare(t0, g = 1) {
  const f = lp(), h = lp();
  add(t0, 0.35, (t) => {
    const n = rnd(), bp = f(n, 3800) - h(f(n, 3800), 900);
    return bp * Math.exp(-t * 16) * 1.4 + 0.5 * Math.sin(TAU * 185 * t) * Math.exp(-t * 28);
  }, 0.42 * g, -0.08, 0.3);
}
function rim(t0, g = 1) {
  add(t0, 0.06, (t) => (Math.sin(TAU * 1700 * t) * 0.6 + rnd() * 0.4) * Math.exp(-t * 90), 0.12 * g, 0.3, 0.2);
}
function hat(t0, g = 1, open = false) {
  let prev = 0; const f = lp();
  add(t0, open ? 0.3 : 0.07, (t) => { const n = rnd(); const v = n - prev; prev = n; return f(v, 7000) * Math.exp(-t * (open ? 11 : 60)); }, 0.2 * g, 0.28, 0.06);
}
const wow = (t) => 1 + 0.0035 * Math.sin(TAU * 0.55 * t) + 0.0012 * Math.sin(TAU * 3.1 * t);
function keys(t0, dur, notes, g = 1, bright = 1) {
  notes.forEach((m, j) => {
    const fr = hz(m), f = lp();
    let ph = 0, phm = 0;
    add(t0, dur + 0.5, (t, T) => {
      const w = wow(T);
      ph += fr * w / SR; phm += fr * w / SR;
      const I = (0.25 + 1.3 * Math.exp(-t * 5)) * bright;
      const env = Math.min(1, t / 0.006) * Math.exp(-t * 1.3) * (t > dur ? Math.exp(-(t - dur) * 12) : 1);
      const v = Math.sin(TAU * ph + I * Math.sin(TAU * phm)) + 0.05 * Math.sin(TAU * ph * 14) * Math.exp(-t * 40);
      return f(v, 2600 * bright) * env;
    }, 0.075 * g * (j === 0 ? 0.8 : 1), (notes.length > 1 ? j / (notes.length - 1) - 0.5 : 0.15) * 0.5, 0.35);
  });
}
function bass(t0, dur, midi, g = 1) {
  const fr = hz(midi), f = lp();
  add(t0, dur + 0.08, (t) => {
    const env = Math.min(1, t / 0.01) * Math.exp(-t * 1.6) * (t > dur ? Math.exp(-(t - dur) * 40) : 1);
    return Math.tanh(1.6 * f(Math.sin(TAU * fr * t) + 0.3 * Math.sin(TAU * fr * 2 * t), 600)) * env;
  }, 0.5 * g);
}
function pad(t0, dur, notes, cut, g = 1, att = 0.5, rel = 0.8, clean = false) {
  notes.forEach((m, j) => [-0.06, 0.06].forEach((det, k) => {
    const f = lp(), f2 = lp(), fr = hz(m + det), ph0 = (j * 0.37 + k * 0.5) % 1;
    add(t0, dur + rel, (t) => {
      const env = Math.min(1, t / att) * (t > dur ? Math.exp(-(t - dur) * 5 / rel) : 1);
      const s = 2 * ((fr * t + ph0) % 1) - 1;
      return f2(f(s, cut), cut) * env;
    }, 0.045 * g, k ? 0.4 : -0.4, 0.5, clean);
  }));
}
function bell(t0, midi, g = 1, pan = 0) {
  const fr = hz(midi);
  add(t0, 3.2, (t) => {
    const I = 2.0 * Math.exp(-t * 4);
    return Math.sin(TAU * fr * t + I * Math.sin(TAU * fr * 3.5 * t)) * Math.exp(-t * 1.6) * Math.min(1, t / 0.003) + 0.25 * Math.sin(TAU * fr * 2 * t) * Math.exp(-t * 3);
  }, 0.11 * g, pan, 0.6, true);
}
function noiseSweep(t0, dur, f0, f1, g, shape) {
  const f = lp(), h = lp();
  add(t0, dur, (t) => { const p = t / dur, fc = f0 * (f1 / f0) ** p, n = rnd(), v = f(n, fc); return (v - h(v, fc * 0.35)) * shape(p) * Math.min(1, (dur - t) / 0.03); }, g, 0, 0.3, true);
}

/* ---- arrangement ---- */
const CH = [
  [41, [53, 57, 60, 64, 67]], // Fmaj9
  [40, [52, 55, 59, 62]],     // Em7
  [38, [50, 53, 57, 60, 64]], // Dm9
  [36, [48, 52, 55, 59, 62]], // Cmaj9
];
const SWING = 0.58; // the off-beat eighth lands at 58% of the beat
const e8 = (beat, k) => at(beat + (k ? SWING : 0));
const scratchAt = K.days[10][0];
const grooveOn = (b) => (b < scratchAt - 0.25) || (b >= scratchAt + 1 && b < K.tap) || (b >= K.snap && b < K.end);
for (let b = 0; b < K.end; b++) {
  const bar = Math.floor(b / 4), pos = b % 4, [root, notes] = CH[bar % 4];
  const after = b >= K.snap;
  if (!grooveOn(b)) continue;
  // drums: boom on 1 and the "and" of 2, bap on 2 and 4, swung hats
  if (pos === 0) kick(at(b), b === 0 || b === scratchAt + 1 || b === K.snap ? 1.2 : 1);
  if (pos === 2 && grooveOn(b + 0.5)) kick(e8(b - 1, 1), 0.75);
  if (pos === 2) kick(at(b), 0.9);
  if (pos === 1 || pos === 3) snare(at(b));
  [0, 1].forEach((k) => { if (grooveOn(b + k * 0.5)) hat(e8(b, k), k ? 0.55 : 0.9, after && k && pos === 3); });
  if (b >= 12 && pos === 3) rim(e8(b, 1), 1);           // the bird brings a little tick
  if (b >= 16 && (pos === 1)) rim(e8(b, 1), 0.7);
  // keys: chord on 1, a push on the "and" of 3
  if (pos === 0) keys(at(b), at(1.6), notes, 1, after ? 1.3 : 1);
  if (pos === 2 && grooveOn(b + 0.6)) keys(e8(b, 1), at(1.1), notes.slice(1), 0.75, after ? 1.3 : 1);
  // bass
  if (pos === 0) bass(at(b), at(1.4), root);
  if (pos === 2) bass(e8(b, 1), at(0.8), root + 7);
  if (pos === 3) bass(e8(b, 1), at(0.4), root + (bar % 2 ? 2 : -2));
}
// a little Rhodes line answering the chords in the open bars
[[1, [76, 74, 72]], [5, [79, 76, 74]], [13, [76, 77, 76]], [25.5, [79, 81, 79]]].forEach(([b0, ns]) => {
  ns.forEach((m, i) => { const b = b0 + 2 + i * 0.5; if (grooveOn(b)) keys(e8(Math.floor(b), b % 1 ? 1 : 0), at(0.4), [m], 0.9, 1.1); });
});
// scratch: the band stops, one sub hit under it
bass(at(scratchAt), at(0.8), 29, 0.9);

// the push: (muffle applied below) — the tap stops everything; Zakazano gets a warm chord and bells
const tickAt = at(K.tap) + 0.82;
pad(at(K.tap) + 0.1, at(K.phoneOut) - at(K.tap) - 0.2, [48, 55, 59, 62, 64], 1500, 0.9, 0.35, 0.4, true);
[72, 76, 79, 83].forEach((m, i) => bell(tickAt - 0.12 + i * 0.05, m, 0.8, (i - 1.5) * 0.3));
// anticipation: rise into the snap
noiseSweep(at(K.phoneOut), at(K.snap) - at(K.phoneOut) - 0.01, 400, 9000, 0.3, (p) => p ** 2);
add(at(K.phoneOut), at(K.snap) - at(K.phoneOut), (t) => { const d = at(K.snap) - at(K.phoneOut), p = t / d; return Math.sin(TAU * (180 * t + 260 * t * p)) * p ** 2 * Math.min(1, (d - t) / 0.02); }, 0.07, 0, 0.3, true);
// snap: big low hit
bass(at(K.snap), at(1.5), 36, 1.2);

// end card: bells drawn with the logo strokes, a held Cmaj9 to the end
const logoAt = at(K.end + 0.15);
for (let i = 0; i < 5; i++) noiseSweep(logoAt + i * K.endCard.drawStagger, 0.5, 1500, 5200, 0.05, (p) => Math.sin(Math.PI * p) ** 1.5);
[60, 64, 67, 71, 74].forEach((m, i) => bell(logoAt + 0.05 + i * K.endCard.drawStagger * 1.4, m + 12, 0.95, (i - 2) * 0.28));
kick(at(K.end), 0.8);
bass(at(K.end), TOTAL - at(K.end) - 0.6, 36, 0.8);
pad(at(K.end), TOTAL - at(K.end) - 1.0, [48, 55, 59, 62, 64, 71], 1700, 1.1, 0.3, 1.2, true);
keys(at(K.end + 1), at(3), [60, 64, 67, 71, 74], 0.7);

// vinyl: hiss + sparse crackle, the whole way through (it keeps going when the music stops)
{
  const f = lp(), h = lp();
  for (let i = 0; i < N; i++) {
    const n = rnd(); const v = f(n, 3500); const hiss = (v - h(v, 600)) * 0.012;
    cL[i] += hiss; cR[i] += hiss;
  }
  for (let t = 0.03; t < TOTAL; t += 0.02 + 0.09 * Math.abs(rnd())) {
    const a = 0.015 + 0.05 * Math.abs(rnd()) ** 3, pan = rnd() * 0.6;
    add(t, 0.004, (tt) => rnd() * Math.exp(-tt * 1800), a, pan, 0, true);
  }
}

/* ---- the muffle under the push: music bus low-passed, b push → tap ---- */
{
  const fL = lp(), fL2 = lp(), fR = lp(), fR2 = lp();
  const a0 = at(K.push.at), a1 = a0 + 0.25;
  for (let i = idx(a0 - 0.05); i < Math.min(N, idx(at(K.tap) + 0.3)); i++) {
    const t = i / SR, p = Math.min(1, Math.max(0, (t - a0) / (a1 - a0)));
    const fc = 16000 * (650 / 16000) ** p;
    mL[i] = fL2(fL(mL[i], fc), fc) * (1 - 0.25 * p);
    mR[i] = fR2(fR(mR[i], fc), fc) * (1 - 0.25 * p);
  }
}

/* ---- reverb on the send, master ---- */
function reverb(inp, out, tweak) {
  const combs = [1557, 1617, 1491, 1422].map((d) => ({ buf: new Float32Array(d + tweak), i: 0, f: 0 }));
  const aps = [225, 556].map((d) => ({ buf: new Float32Array(d), i: 0 }));
  for (let n = 0; n < N; n++) {
    let s = 0;
    for (const c of combs) { const y = c.buf[c.i]; c.f = y * 0.7 + c.f * 0.3; c.buf[c.i] = inp[n] + c.f * 0.82; c.i = (c.i + 1) % c.buf.length; s += y; }
    for (const a of aps) { const y = a.buf[a.i], o = -0.5 * s + y; a.buf[a.i] = s + 0.5 * o; a.i = (a.i + 1) % a.buf.length; s = o; }
    out[n] += s * 0.1;
  }
}
const outL = new Float32Array(N), outR = new Float32Array(N);
for (let i = 0; i < N; i++) { outL[i] = mL[i] + cL[i]; outR[i] = mR[i] + cR[i]; }
reverb(vL, outL, 0);
reverb(vR, outR, 23);
let peak = 0;
for (let i = 0; i < N; i++) { outL[i] = Math.tanh(outL[i] * 1.3); outR[i] = Math.tanh(outR[i] * 1.3); peak = Math.max(peak, Math.abs(outL[i]), Math.abs(outR[i])); }
const g = (10 ** (-2 / 20)) / peak;
const fadeFrom = idx(TOTAL - 1.2);
const pcm = Buffer.alloc(44 + N * 4);
for (let i = 0; i < N; i++) {
  const f = i < fadeFrom ? 1 : Math.max(0, 1 - (i - fadeFrom) / (N - fadeFrom));
  pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, outL[i] * g * f)) * 32767), 44 + i * 4);
  pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, outR[i] * g * f)) * 32767), 46 + i * 4);
}
pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + N * 4, 4); pcm.write("WAVE", 8); pcm.write("fmt ", 12);
pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(2, 22); pcm.writeUInt32LE(SR, 24);
pcm.writeUInt32LE(SR * 4, 28); pcm.writeUInt16LE(4, 32); pcm.writeUInt16LE(16, 34); pcm.write("data", 36); pcm.writeUInt32LE(N * 4, 40);
mkdirSync(path.join(ROOT, "assets/audio"), { recursive: true });
writeFileSync(path.join(ROOT, "assets/audio/music.wav"), pcm);
console.log(`index.html: ${lines.length} clips · music.wav ${TOTAL.toFixed(2)} s @ ${K.bpm} bpm (beat ${B.toFixed(3)} s)`);
