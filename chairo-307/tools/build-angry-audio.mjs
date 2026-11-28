#!/usr/bin/env node
/* Builds the sounds for compositions/angry-client.html → assets/sfx/angry/*.wav

     node tools/build-angry-audio.mjs

   Recorded sources (assets/sfx/angry/src, all from Wikimedia Commons):
     Karlova_0001.ogg — Prague street (Juan de Vojníkov, public domain) → street.wav
     Elektrorasur-01.ogg — electric razor (Priwo, public domain) → trimmer.wav (+ a synthesized clipper motor)
     Creaky_wooden_swivel_chair.ogg (chocoholic, public domain) → creak.wav
   Synthesized here: ringtone (original marimba phrase played through a phone speaker),
   footsteps, and the shop music bed. Re-run after changing anything below. */
import { execFileSync } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.join(ROOT, "assets/sfx/angry");
const SRC = path.join(DIR, "src");
mkdirSync(DIR, { recursive: true });
const SR = 48000;
const TAU = Math.PI * 2;
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
const ff = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: ["ignore", "ignore", "inherit"] });
let seed = 307;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 * 2 - 1; };

function writeWav(file, L, R = L, peakDb = -1) {
  let peak = 1e-9;
  for (let i = 0; i < L.length; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const g = 10 ** (peakDb / 20) / peak;
  const buf = Buffer.alloc(44 + L.length * 4);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + L.length * 4, 4); buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(L.length * 4, 40);
  for (let i = 0; i < L.length; i++) {
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * g)) * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * g)) * 32767), 46 + i * 4);
  }
  writeFileSync(file, buf);
}
const onePole = () => { let y = 0; return (x, fc) => { const a = 1 - Math.exp(-TAU * fc / SR); y += a * (x - y); return y; }; };

/* ---------- ringtone: an original marimba phrase, iPhone-style cadence, through a phone speaker ---------- */
{
  const STEP = 0.11; // sixteenth at ~136 bpm
  const phrase = [79, 84, 88, 84, 79, 84, 88, 91, 89, 86, 83, 86, 79, null, null, null];
  const LEN = 16; // seconds — trimmed per clip in the composition
  const N = LEN * SR, out = new Float32Array(N);
  const marimba = (f, t) =>
    Math.sin(TAU * f * t) * Math.exp(-t * 7) +
    0.28 * Math.sin(TAU * f * 3.93 * t) * Math.exp(-t * 22) +
    0.07 * Math.sin(TAU * f * 9.2 * t) * Math.exp(-t * 60) +
    0.15 * rnd() * Math.exp(-t * 400);
  for (let k = 0; k * STEP < LEN; k++) {
    const m = phrase[k % phrase.length];
    if (m == null) continue;
    const i0 = Math.round(k * STEP * SR), f = hz(m), vel = k % 4 === 0 ? 1 : 0.8;
    for (let i = 0; i < 0.6 * SR && i0 + i < N; i++) out[i0 + i] += vel * marimba(f, i / SR) * Math.min(1, i / 48);
  }
  // phone speaker: no low end, a bit of cone breakup
  const hp1 = onePole(), hp2 = onePole(), lp1 = onePole();
  for (let i = 0; i < N; i++) {
    let x = out[i];
    x -= hp1(x, 420); x -= hp2(x, 420);
    x = lp1(x, 7000);
    out[i] = Math.tanh(x * 2.2);
  }
  writeWav(path.join(DIR, "ringtone.wav"), out);
}

/* ---------- footsteps: heel + toe on a tiled floor, walking away ---------- */
{
  const STEPS = 5, GAP = 0.48;
  const N = Math.ceil((STEPS * GAP + 0.6) * SR), out = new Float32Array(N);
  for (let s = 0; s < STEPS; s++) {
    const g = 0.75 ** s, t0 = s * GAP + (s % 2 ? 0.02 : 0); // each step a little further off
    const bright = 4200 * 0.8 ** s;
    for (const [dt, gg] of [[0, 1], [0.065, 0.45]]) {
      const lp = onePole(), hp = onePole();
      const i0 = Math.round((t0 + dt) * SR);
      for (let i = 0; i < 0.25 * SR && i0 + i < N; i++) {
        const t = i / SR;
        let n = lp(rnd(), bright); n -= hp(n, 300);
        out[i0 + i] += g * gg * (1.6 * n * Math.exp(-t * 55) + 0.9 * Math.sin(TAU * 78 * t) * Math.exp(-t * 32));
      }
    }
  }
  writeWav(path.join(DIR, "footsteps.wav"), out, out, -3);
}

/* ---------- shop music: easy lo-fi groove in C, like a radio in the corner ---------- */
{
  const BPM = 92, B = 60 / BPM, LEN = 16;
  const N = LEN * SR, L = new Float32Array(N), R = new Float32Array(N);
  const add = (t0, dur, fn, gain, pan = 0) => {
    const i0 = Math.round(t0 * SR), gl = gain * (1 - Math.max(0, pan)), gr = gain * (1 + Math.min(0, pan));
    for (let i = 0; i < dur * SR && i0 + i < N; i++) { const v = fn(i / SR); L[i0 + i] += v * gl; R[i0 + i] += v * gr; }
  };
  const ep = (f) => (t) => { // electric piano: FM bell with a soft body
    const idx = 1.4 * Math.exp(-t * 3);
    return (Math.sin(TAU * f * t + idx * Math.sin(TAU * f * t)) * Math.exp(-t * 1.6) + 0.3 * Math.sin(TAU * 2 * f * t) * Math.exp(-t * 4)) * Math.min(1, t / 0.004) * (1 + 0.12 * Math.sin(TAU * 4.5 * t));
  };
  const chords = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]]; // Fmaj7 Em7 Dm7 Cmaj7
  const roots = [41, 40, 38, 36];
  const swing = (k) => (k % 2 ? 0.08 * B : 0);
  for (let bar = 0; bar * 4 * B < LEN; bar++) {
    const c = chords[bar % 4], t = bar * 4 * B;
    c.forEach((m, j) => { add(t + j * 0.012, 3.6 * B, ep(hz(m + 12)), 0.12, j % 2 ? 0.3 : -0.3); add(t + 2.5 * B + j * 0.01, 1.4 * B, ep(hz(m + 12)), 0.07, j % 2 ? -0.2 : 0.2); });
    for (const [bt, m, d] of [[0, roots[bar % 4], 1.5], [1.5, roots[bar % 4] + 7, 0.5], [2, roots[bar % 4] + 12, 0.75], [3, roots[bar % 4], 0.9]]) {
      add(t + bt * B, d * B, (x) => Math.sin(TAU * hz(m) * x) * Math.min(1, x / 0.01) * Math.exp(-x * 1.5) * Math.min(1, (d * B - x) / 0.03), 0.35);
    }
    for (const bt of [0, 2.5]) add(t + bt * B, 0.4, (x) => Math.sin(TAU * (48 * x + 95 * (1 - Math.exp(-x * 30)) / 30)) * Math.exp(-x * 9), 0.55);
    for (const bt of [1, 3]) { const lp = onePole(); add(t + bt * B, 0.25, (x) => lp(rnd(), 3500) * Math.exp(-x * 22) + 0.25 * Math.sin(TAU * 190 * x) * Math.exp(-x * 30), 0.35); }
    for (let k = 0; k < 8; k++) { const hp = onePole(); add(t + k * B / 2 + swing(k), 0.06, (x) => { const n = rnd(); return (n - hp(n, 7000)) * Math.exp(-x * 70); }, k % 2 ? 0.07 : 0.11, 0.4); }
  }
  // vinyl-ish dust + radio-in-the-room tone
  for (let i = 0; i < N; i++) { if (rnd() > 0.9993) { L[i] += 0.08 * rnd(); R[i] += 0.08 * rnd(); } }
  const lpL = onePole(), lpR = onePole();
  for (let i = 0; i < N; i++) { L[i] = lpL(L[i], 5200); R[i] = lpR(R[i], 5200); }
  writeWav(path.join(DIR, "music.wav"), L, R, -3);
}

/* ---------- recorded sources ---------- */
// street outside the shop window: muffled through the glass, low end kept
ff(["-ss", "40", "-t", "16", "-i", path.join(SRC, "street-karlova.ogg"), "-af", "highpass=f=70,lowpass=f=2200,afade=t=in:d=0.3,loudnorm=I=-20", "-ar", String(SR), "-ac", "2", path.join(DIR, "street.wav")]);
// clipper: the razor's cutting texture over a synthesized 120 Hz motor buzz
{
  const LEN = 7, N = LEN * SR, hum = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    hum[i] = (0.6 * Math.sin(TAU * 120 * t) + 0.35 * Math.sin(TAU * 240 * t) + 0.2 * Math.sin(TAU * 360 * t) + 0.12 * Math.sign(Math.sin(TAU * 120 * t)) * 0.5) * (0.85 + 0.15 * Math.sin(TAU * 31 * t));
  }
  const humFile = path.join(SRC, "clipper-hum.wav");
  writeWav(humFile, hum);
  ff(["-i", humFile, "-ss", "2", "-t", String(LEN), "-i", path.join(SRC, "razor.ogg"),
    "-filter_complex", "[0:a]volume=0.35[h];[1:a]highpass=f=150,volume=1.4,aresample=48000[r];[h][r]amix=inputs=2:normalize=0,alimiter=limit=0.9",
    "-ar", String(SR), "-ac", "2", path.join(DIR, "trimmer.wav")]);
}
// chair creak as he gets up: the two strongest creaks of the swivel chair
ff(["-ss", "2.75", "-t", "1.7", "-i", path.join(SRC, "creak-swivel.ogg"), "-af", "highpass=f=90,afade=t=out:st=1.45:d=0.25,loudnorm=I=-16", "-ar", String(SR), "-ac", "2", path.join(DIR, "creak.wav")]);

console.log("built → assets/sfx/angry/{ringtone,footsteps,music,street,trimmer,creak}.wav");
