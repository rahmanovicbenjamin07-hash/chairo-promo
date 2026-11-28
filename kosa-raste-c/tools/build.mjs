#!/usr/bin/env node
/* Builds "Kosa raste" (hard cuts) from config.js:

     node tools/build.mjs

   1. writes the timed clips in index.html (between BEGIN:timeline / END:timeline);
   2. synthesizes assets/audio/music.wav — UK garage at config.bpm: 2-step drums, organ stabs,
      formant vocal chops and a sub that pumps under the kick. A riser builds into Dan 40 and
      lands on silence; the push and the tap play over a breakdown; a gap, then the drop lands
      on the fresh fade; the track stops dead on the bird's squawk. */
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
// [beat, file, peak (s into the file), volume]; the peak lands one frame after its picture
const SFX = [
  [K.mama.at, "pop.mp3", 0.12, 0.7],
  [K.bird.flyIn + 0.6, "flap-light.wav", 0.518, 0.8],
  [K.bird.land - 0.4, "flap-short.wav", 0.076, 0.6],
  [K.bird.land, "chirp-a.mp3", 0.076, 0.7],
  [K.bird.nest + 0.5, "chirp-b.mp3", 0.467, 0.6],
  [K.bird.babies[0], "babies.mp3", 0.3, 0.65],
  [K.push.at, "notification.mp3", 0.229, 0.9],
  [K.tap, "click-soft.mp3", 0.073, 1],
  [K.tap + 0.82 / B, "haptic.wav", 0.0, 0.7],
  [K.phoneOut - 0.3 / B, "whoosh-short.mp3", 0.162, 0.75],
  [K.snap, "pop.mp3", 0.12, 1],
  [K.snap, "impact-bass-1.mp3", 0.073, 0.45],
  [K.bird.grab + 0.4, "chirp-b.mp3", 0.467, 0.85],
  [K.bird.leave, "flap-short.wav", 0.076, 0.9],
  [K.squawk - 1, "whoosh-short.mp3", 0.162, 0.45],
  [K.squawk, "squawk.wav", 0.24, 1],
];
const FRAME = 1 / 30;
const lines = [
  `<div id="cuts" class="clip" data-composition-id="cuts" data-composition-src="compositions/cuts.html" data-start="0" data-duration="${r3(at(K.end))}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index: 2"></div>`,
  `<div id="booking" class="clip" data-composition-id="booking" data-composition-src="compositions/booking.html" data-start="${r3(at(K.push.at))}" data-duration="${r3(at(K.phoneOut + 0.2) - at(K.push.at))}" data-track-index="2" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index: 3"></div>`,
  `<div id="endcard" class="clip" data-composition-id="endcard" data-composition-src="compositions/endcard.html" data-start="${r3(at(K.end))}" data-duration="${r3(TOTAL - at(K.end))}" data-track-index="3" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index: 1"></div>`,
  `<audio id="music" class="clip" src="assets/audio/music.wav" data-start="0" data-duration="${r3(TOTAL)}" data-track-index="4" data-volume="0.45"></audio>`,
];
// the end card types itself: one key click per letter, on the same clock as compositions/endcard.html
const X = K.endCard, KEY_PEAK = 0.076;
const keyHits = []; // [time (s, film), gain]
X.lines.forEach((text, li) => {
  let t = at(X.typeAt[li]);
  [...text].forEach((ch, i) => {
    t += X.typeMs / 1000 + (ch === " " ? X.wordPause : 0); // the letter shows at the end of its step
    keyHits.push([t, ch === " " ? 0.45 : 0.75 + 0.25 * Math.abs(Math.sin((li * 40 + i) * 12.9898))]);
  });
});
const typingStart = at(X.typeAt[0]) - 0.2;
lines.push(`<audio id="typing" class="clip" src="assets/audio/typing.wav" data-start="${r3(typingStart)}" data-duration="${r3(TOTAL - typingStart)}" data-track-index="5" data-volume="${X.keyVolume}"></audio>`);
const lengthOf = (file) => Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path.join(ROOT, "assets/sfx", file)]).toString());
const laneEnds = [];
SFX.map(([beat, file, peak, vol]) => ({ start: Math.max(0, at(beat) + FRAME - peak), file, vol }))
  .sort((a, b) => a.start - b.start)
  .forEach(({ start, file, vol }, i) => {
    const dur = Math.min(lengthOf(file), TOTAL - start);
    let lane = laneEnds.findIndex((e) => e <= start);
    if (lane < 0) lane = laneEnds.push(0) - 1;
    laneEnds[lane] = start + dur;
    lines.push(`<audio id="sfx-${String(i).padStart(2, "0")}-${file.split(".")[0]}" class="clip" src="assets/sfx/${file}" data-start="${r3(start)}" data-duration="${r3(dur)}" data-track-index="${6 + lane}" data-volume="${vol}"></audio>`);
  });
const idxPath = path.join(ROOT, "index.html");
let html = readFileSync(idxPath, "utf8");
html = html.replace(/<!-- BEGIN:timeline -->[\s\S]*<!-- END:timeline -->/, `<!-- BEGIN:timeline -->\n      ${lines.join("\n      ")}\n      <!-- END:timeline -->`);
html = html.replace(/(data-composition-id="main" data-start="0" data-duration=")[\d.]+/, `$1${r3(TOTAL)}`);
writeFileSync(idxPath, html);

/* ======================= 2. the music ======================= */
const SR = 48000, N = Math.ceil((TOTAL + 0.05) * SR), TAU = Math.PI * 2;
const bus = () => [new Float32Array(N), new Float32Array(N)];
const DR = bus(), DU = bus(), FX = bus(), SEND = bus(), LG = bus(); // … · LG: the logo's swish + bells (after the end-card filter) // drums · ducked (bass, stabs, chops, pads) · fx · reverb send
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
let seed = 128;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
const idx = (t) => Math.round(t * SR);
function add(target, t0, dur, fn, gain = 1, pan = 0, send = 0) {
  const i0 = Math.max(0, idx(t0)), i1 = Math.min(N, idx(t0 + dur));
  const gl = gain * Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr = gain * Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2;
  for (let i = i0; i < i1; i++) {
    const v = fn((i - idx(t0)) / SR);
    target[0][i] += v * gl; target[1][i] += v * gr;
    if (send) { SEND[0][i] += v * gl * send; SEND[1][i] += v * gr * send; }
  }
}
const lp = () => { let y = 0; return (x, fc) => { const a = 1 - Math.exp(-TAU * fc / SR); y += a * (x - y); return y; }; };
function bandpass(f, q) { // RBJ biquad, constant-skirt
  const w = TAU * f / SR, al = Math.sin(w) / (2 * q), a0 = 1 + al;
  const b0 = al / a0, b2 = -al / a0, a1 = -2 * Math.cos(w) / a0, a2 = (1 - al) / a0;
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return (x) => { const y = b0 * x + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; };
}
const saw = (ph) => 2 * (ph - Math.floor(ph + 0.5));

/* ---- instruments ---- */
const kicks = [];
function kick(t0, g = 1) {
  kicks.push(t0);
  add(DR, t0, 0.42, (t) => Math.tanh(1.8 * Math.sin(TAU * (50 * t + 120 * (1 - Math.exp(-t * 30)) / 30)) * Math.exp(-t * 7)) + 0.3 * rnd() * Math.exp(-t * 400), 0.9 * g);
}
function clap(t0, g = 1) {
  const f = bandpass(1400, 0.9);
  add(DR, t0, 0.32, (t) => {
    const burst = [0, 0.009, 0.019].some((o) => t >= o && t < o + 0.007) ? 1 : 0;
    return f(rnd()) * (burst * 1.2 + (t > 0.019 ? Math.exp(-(t - 0.019) * 16) : 0)) * 1.6;
  }, 0.5 * g, 0.05, 0.25);
}
function snare(t0, g = 1) {
  const f = bandpass(2200, 0.7);
  add(DR, t0, 0.18, (t) => f(rnd()) * Math.exp(-t * 26) * 1.8 + 0.4 * Math.sin(TAU * 200 * t) * Math.exp(-t * 40), 0.32 * g, -0.05, 0.2);
}
function hat(t0, g = 1, open = false) {
  const f = bandpass(8500, 0.6);
  add(DR, t0, open ? 0.22 : 0.05, (t) => f(rnd()) * Math.exp(-t * (open ? 14 : 70)) * 2.2, 0.16 * g, open ? -0.25 : 0.3, 0.05);
}
function sub(t0, dur, midi, g = 1) {
  const fr = hz(midi), f = lp();
  add(DU, t0, dur + 0.03, (t) => {
    const env = Math.min(1, t / 0.004) * (t > dur ? Math.exp(-(t - dur) * 60) : 1);
    const v = Math.sin(TAU * fr * t) + 0.35 * Math.tanh(3 * Math.sin(TAU * fr * 2 * t)) * 0.6;
    return f(v, 900) * env;
  }, 0.55 * g);
}
function organ(t0, dur, notes, g = 1) {
  notes.forEach((m, j) => {
    const fr = hz(m);
    add(DU, t0, dur + 0.06, (t) => {
      const env = Math.min(1, t / 0.003) * Math.exp(-t * 9) * (t > dur ? Math.exp(-(t - dur) * 50) : 1);
      return (Math.sin(TAU * fr * t) + 0.6 * Math.sin(TAU * fr * 2 * t) + 0.35 * Math.sin(TAU * fr * 3 * t) + 0.2 * Math.sin(TAU * fr * 4 * t)) * env;
    }, 0.07 * g, (j / Math.max(1, notes.length - 1) - 0.5) * 0.6, 0.3);
  });
}
const VOWELS = { ah: [800, 1150, 2900], oh: [450, 800, 2830], ee: [290, 2250, 3000], eh: [530, 1850, 2500] };
function chop(t0, dur, midi, vowel, g = 1, pan = 0) {
  const fr = hz(midi), [a, b, c] = VOWELS[vowel].map((f) => bandpass(f, 7));
  let ph = 0;
  add(DU, t0, dur + 0.04, (t) => {
    const bend = t > dur * 0.6 ? 1 - 0.06 * (t - dur * 0.6) / (dur * 0.4 + 0.04) : 1;
    ph += fr * bend * (1 + 0.006 * Math.sin(TAU * 5.5 * t)) / SR;
    const s = saw(ph);
    const env = Math.min(1, t / 0.006) * (t > dur ? Math.exp(-(t - dur) * 70) : 1);
    return (a(s) * 1.0 + b(s) * 0.7 + c(s) * 0.35) * env * 2.4;
  }, 0.16 * g, pan, 0.35);
}
function pad(target, t0, dur, notes, cut, g = 1, att = 0.4, rel = 0.6) {
  notes.forEach((m, j) => [-0.08, 0.08].forEach((det, k) => {
    const f = lp(), f2 = lp(), fr = hz(m + det), ph0 = (j * 0.37 + k * 0.5) % 1;
    add(target, t0, dur + rel, (t) => {
      const env = Math.min(1, t / att) * (t > dur ? Math.exp(-(t - dur) * 5 / rel) : 1);
      return f2(f(saw(fr * t + ph0), cut), cut) * env;
    }, 0.04 * g, k ? 0.5 : -0.5, 0.5);
  }));
}
function bell(t0, midi, g = 1, pan = 0, target = FX) {
  const fr = hz(midi);
  add(target, t0, 2.6, (t) => Math.sin(TAU * fr * t + 2 * Math.exp(-t * 4) * Math.sin(TAU * fr * 3.5 * t)) * Math.exp(-t * 1.8) * Math.min(1, t / 0.003), 0.1 * g, pan, 0.5);
}
function riser(t0, dur, g = 1) {
  const f = lp(), h = lp();
  add(FX, t0, dur, (t) => { const p = t / dur, fc = 300 * (12000 / 300) ** p, n = rnd(), v = f(n, fc); return (v - h(v, fc * 0.4)) * p ** 2 * Math.min(1, (dur - t) / 0.01); }, 0.32 * g, 0, 0.3);
  let ph = 0;
  add(FX, t0, dur, (t) => { const p = t / dur; ph += (110 + 770 * p ** 2) / SR; return saw(ph) * p ** 2.5 * 0.6 * Math.min(1, (dur - t) / 0.01); }, 0.06 * g, 0, 0.3);
}
function impact(t0, g = 1) {
  kick(t0, 1.3 * g);
  const f = lp();
  add(FX, t0, 1.6, (t) => f(rnd(), 5000 * Math.exp(-t * 3) + 200) * Math.exp(-t * 3.2), 0.35 * g, 0, 0.6);
  add(FX, t0, 1.4, (t) => Math.sin(TAU * (60 * t - 25 * t * t)) * Math.exp(-t * 2.2), 0.5 * g);
}

/* ---- arrangement ---- */
const CH = [
  [33, [57, 60, 64, 67, 71], "ah"], // Am9
  [29, [53, 57, 60, 64], "oh"],     // Fmaj7
  [26, [50, 53, 57, 60, 64], "eh"], // Dm9
  [28, [52, 55, 59, 62], "ee"],     // Em7
];
const S16 = (b, k) => at(b + k / 4 + (k % 2 ? 0.035 : 0)); // 16th k of beat b, odd 16ths pushed late (shuffle)
function bar(b0, opt) {
  const [root, notes, vowel] = CH[Math.floor(b0 / 4) % 4];
  for (let beat = 0; beat < 4; beat++) {
    const b = b0 + beat;
    if (opt.until != null && b >= opt.until) break;
    // 2-step: kick on 1 and the "and" of 3; four-on-the-floor in the riser
    if (opt.four) kick(at(b));
    else { if (beat === 0) kick(at(b), b === K.snap ? 1.25 : 1); if (beat === 2) kick(S16(b, 2), 0.9); }
    if (beat === 1 || beat === 3) { clap(at(b)); if (!opt.thin) snare(S16(b, 3), 0.5); }
    for (let k = 0; k < 4; k++) hat(S16(b, k), k === 2 ? 1 : 0.55, k === 2 && !opt.thin);
    // sub: syncopated root / octave
    if (!opt.noBass) {
      const pat = [[0, 0, 0.35], [0.75, 12, 0.2], [1.5, 0, 0.3], [2.5, 0, 0.25], [3.25, 7, 0.2], [3.75, 12, 0.15]];
      pat.forEach(([o, iv, d]) => { if (b0 + o >= (opt.from ?? b0) && b0 + o < (opt.until ?? 1e9)) sub(at(b0 + o) + (o % 0.5 ? 0.012 : 0), at(d), root + iv); });
    }
  }
  // organ stabs on the off-beats
  [0.5, 1.75, 2.5, 3.5].forEach((o) => { if (b0 + o < (opt.until ?? 1e9)) organ(at(b0 + o), at(0.18), notes, opt.stab ?? 1); });
  // vocal chops: a 16th-note figure on chord tones
  if (opt.chops) {
    [[0, 4, 0.2], [0.75, 3, 0.15], [1.5, 2, 0.2], [2, 4, 0.15], [2.75, 1, 0.15], [3.5, 3, 0.25]].forEach(([o, n, d], i) => {
      if (b0 + o < (opt.until ?? 1e9)) chop(at(b0 + o) + (o % 0.5 ? 0.012 : 0), at(d), notes[Math.min(n, notes.length - 1)] + 12, i % 2 ? vowel : "ah", opt.chops, i % 2 ? 0.3 : -0.3);
    });
  }
}
// the counter's time-lapse ticks: a soft click each time the number changes during a roll
{
  const D = K.days, dayAt = (b) => { if (b <= D[0][0]) return D[0][1]; for (let i = 1; i < D.length; i++) if (b <= D[i][0]) return D[i][0] - D[i - 1][0] < 0.05 ? D[i - 1][1] : Math.round(D[i - 1][1] + (D[i][1] - D[i - 1][1]) * (b - D[i - 1][0]) / (D[i][0] - D[i - 1][0])); return D[D.length - 1][1]; };
  let prev = dayAt(0);
  for (let b = 0; b < K.snap - 0.1; b += 1 / 240) {
    const d = dayAt(b);
    if (d !== prev) add(FX, at(b), 0.04, (t) => (0.5 * Math.sin(TAU * 3200 * t) * Math.exp(-t * 360) + 0.4 * Math.sin(TAU * 1400 * t) * Math.exp(-t * 240)), 0.32, (d % 2 ? 0.2 : -0.2), 0.1);
    prev = d;
  }
}
// 1 · Dan 1: a light groove from the first frame (no chops yet)
for (let b = 0; b < 8; b += 4) bar(b, { thin: true, stab: 0.8 });
// 2 · Dan 21: the full groove, chops in; mama's line gets a little stutter
for (let b = 8; b < 16; b += 4) bar(b, { chops: 0.9 });
[0, 0.25, 0.5, 0.75].forEach((o, i) => chop(at(K.mama.at + 0.5 + o), at(0.18), 76 - i, "eh", 0.9, (i % 2 ? 0.4 : -0.4)));
// 3 · the second roll + the bird's glide: a riser and a snare roll that land on Dan 40
const LAND = K.bird.land;
for (let b = 16; b < 20; b += 4) bar(b, { chops: 0.8, noBass: true, until: LAND });
for (let t = at(17.5); t < at(LAND) - 0.02;) { const p = (t - at(17.5)) / (at(LAND) - at(17.5)); snare(t, 0.3 + p * p); t += at(p < 0.6 ? 0.5 : 0.25); }
riser(at(17), at(LAND - 17), 0.9);
impact(at(LAND), 0.7);
// the nest: the groove again, lighter, under the chicks
for (let b = 20; b < K.push.at; b += 4) bar(b, { thin: true, stab: 0.9, until: K.push.at });
// 4 · the push: everything goes muffled (below); the tap stops it; Zakazano gets a chord and bells
for (let b = K.push.at; b < K.tap; b += 4) bar(b, { thin: true, until: K.tap });
const BUILD0 = K.snap - 2, GAP = K.snap - 0.25;
pad(FX, at(K.tap) + 0.05, at(GAP - K.tap) - 0.05, [48, 55, 59, 62, 64], 1200, 1, 0.2, 0.05);
[72, 76, 79, 83].forEach((m, i) => bell(at(K.tap) + 0.7 + i * 0.05, m, 0.9, (i - 1.5) * 0.3));
for (let t = at(BUILD0); t < at(GAP) - 0.01;) { const p = (t - at(BUILD0)) / (at(GAP) - at(BUILD0)); snare(t, 0.3 + p); t += at(p < 0.5 ? 0.5 : 0.25); }
riser(at(BUILD0), at(GAP - BUILD0), 0.9);
// the drop on the fresh fade, through the bird leaving and the end card, until the squawk
impact(at(K.snap), 0.8);
for (let b = K.snap; b < K.squawk; b += 4) bar(b, { chops: 1, stab: 1.1, until: K.squawk });

// the end card, as in chairo-307: a pen swish that follows each stroke of the chair, then a bell chord
// struck stroke by stroke (same notes, stagger and levels as chairo-307's build-music.mjs)
{
  const X = K.endCard, logoAt = at(K.end) + 0.05, strokes = 5, span = X.drawDuration - X.drawStagger * (strokes - 1);
  for (let i = 0; i < strokes; i++) {
    const t0 = logoAt + i * X.drawStagger, d = span * (i === 1 ? 1 : 0.7);
    const f = lp(), h = lp();
    add(LG, t0, d, (t) => { const p = t / d, fc = 1500 * (5200 / 1500) ** p, v = f(rnd(), fc); return (v - h(v, fc * 0.35)) * Math.sin(Math.PI * p) ** 1.5 * Math.min(1, (d - t) / 0.05); }, 0.07, 0, 0.3);
  }
  [60, 64, 67, 71, 74].forEach((m, i) => bell(logoAt + 0.05 + i * X.drawStagger * 1.4, m + 12, 0.95, (i - 2) * 0.28, LG));
}

/* ---- sidechain: everything ducked pumps under the kicks ---- */
const duck = new Float32Array(N).fill(1);
kicks.forEach((tk) => { for (let i = idx(tk); i < Math.min(N, idx(tk + 0.3)); i++) { const t = i / SR - tk; duck[i] = Math.min(duck[i], 1 - 0.7 * Math.exp(-t / 0.07)); } });

/* ---- reverb, master; a hard stop on the squawk ---- */
function reverb(inp, out, tweak) {
  const combs = [1557, 1617, 1491, 1422].map((d) => ({ buf: new Float32Array(d + tweak), i: 0, f: 0 }));
  const aps = [225, 556].map((d) => ({ buf: new Float32Array(d), i: 0 }));
  for (let n = 0; n < N; n++) {
    let s = 0;
    for (const c of combs) { const y = c.buf[c.i]; c.f = y * 0.7 + c.f * 0.3; c.buf[c.i] = inp[n] + c.f * 0.8; c.i = (c.i + 1) % c.buf.length; s += y; }
    for (const a of aps) { const y = a.buf[a.i], o = -0.5 * s + y; a.buf[a.i] = s + 0.5 * o; a.i = (a.i + 1) % a.buf.length; s = o; }
    out[n] += s * 0.09;
  }
}
const out = [new Float32Array(N), new Float32Array(N)];
for (let c = 0; c < 2; c++) for (let i = 0; i < N; i++) out[c][i] = DR[c][i] + DU[c][i] * duck[i] + FX[c][i];
reverb(SEND[0], out[0], 0);
reverb(SEND[1], out[1], 23);
// the push: the music goes muffled while the banner is up (the tap stops it anyway)
{
  const fl = [lp(), lp()], fl2 = [lp(), lp()], a0 = at(K.push.at), a1 = a0 + 0.25, z = at(K.tap);
  for (let c = 0; c < 2; c++) for (let i = idx(a0 - 0.05); i < idx(z + 0.05); i++) {
    const t = i / SR, p = Math.min(1, Math.max(0, (t - a0) / (a1 - a0))), fc = 16000 * (700 / 16000) ** p;
    out[c][i] = fl2[c](fl[c](out[c][i], fc), fc) * (1 - 0.2 * p);
  }
}
// the end card: the groove closes down behind a low-pass (16 kHz → 1.1 kHz over half a beat), so the
// typing reads calm and every key click sits on top; it stays shut until the squawk cuts it
{
  const fl = [lp(), lp()], fl2 = [lp(), lp()], a0 = at(K.end), a1 = a0 + B / 2;
  for (let c = 0; c < 2; c++) for (let i = idx(a0 - 0.05); i < N; i++) {
    const t = i / SR, p = Math.min(1, Math.max(0, (t - a0) / (a1 - a0)));
    const fc = 16000 * (1100 / 16000) ** p;
    out[c][i] = fl2[c](fl[c](out[c][i], fc), fc) * (1 + 0.25 * p); // a little make-up gain for the lost top
  }
}
for (let c = 0; c < 2; c++) for (let i = 0; i < N; i++) out[c][i] += LG[c][i];
const stop = idx(at(K.squawk));
let peak = 0;
for (let c = 0; c < 2; c++) for (let i = 0; i < N; i++) {
  let v = Math.tanh(out[c][i] * 1.25);
  if (i >= stop) v *= Math.max(0, 1 - (i - stop) / (0.008 * SR));
  out[c][i] = v; peak = Math.max(peak, Math.abs(v));
}
const g = (10 ** (-1.5 / 20)) / peak;
const pcm = Buffer.alloc(44 + N * 4);
for (let i = 0; i < N; i++) {
  pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, out[0][i] * g)) * 32767), 44 + i * 4);
  pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, out[1][i] * g)) * 32767), 46 + i * 4);
}
pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + N * 4, 4); pcm.write("WAVE", 8); pcm.write("fmt ", 12);
pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(2, 22); pcm.writeUInt32LE(SR, 24);
pcm.writeUInt32LE(SR * 4, 28); pcm.writeUInt16LE(4, 32); pcm.writeUInt16LE(16, 34); pcm.write("data", 36); pcm.writeUInt32LE(N * 4, 40);
mkdirSync(path.join(ROOT, "assets/audio"), { recursive: true });
writeFileSync(path.join(ROOT, "assets/audio/music.wav"), pcm);
/* ---- typing.wav: the key clicks, pre-mixed (49 letters would be 49 clips) ---- */
{
  const key = new Float32Array(execFileSync("ffmpeg", ["-v", "error", "-i", path.join(ROOT, "assets/sfx/key-press.mp3"), "-f", "f32le", "-ac", "1", "-ar", String(SR), "-"]).buffer.slice(0));
  const len = idx(TOTAL - typingStart), buf = new Float32Array(len);
  keyHits.forEach(([t, gain], n) => {
    const o = idx(t - typingStart - KEY_PEAK), rate = 1 + 0.04 * Math.sin(n * 7.31); // a hair of pitch variety per key
    for (let i = 0; i < key.length / rate && o + i < len; i++) if (o + i >= 0) buf[o + i] += key[Math.floor(i * rate)] * gain;
  });
  let pk = 0; for (let i = 0; i < len; i++) pk = Math.max(pk, Math.abs(buf[i]));
  const g = (10 ** (-3 / 20)) / pk, wav = Buffer.alloc(44 + len * 2);
  for (let i = 0; i < len; i++) wav.writeInt16LE(Math.round(Math.max(-1, Math.min(1, buf[i] * g)) * 32767), 44 + i * 2);
  wav.write("RIFF", 0); wav.writeUInt32LE(36 + len * 2, 4); wav.write("WAVE", 8); wav.write("fmt ", 12);
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22); wav.writeUInt32LE(SR, 24);
  wav.writeUInt32LE(SR * 2, 28); wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34); wav.write("data", 36); wav.writeUInt32LE(len * 2, 40);
  writeFileSync(path.join(ROOT, "assets/audio/typing.wav"), wav);
}
console.log(`typing.wav: ${keyHits.length} keys · index.html: ${lines.length} clips · music.wav ${TOTAL.toFixed(2)} s @ ${K.bpm} bpm (beat ${B.toFixed(4)} s) · stops at ${at(K.squawk).toFixed(2)} s`);
