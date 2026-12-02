#!/usr/bin/env node
/* v12: the TikTok-style "breath" tension sweep under the hook (the voice message starts recording).
   A breathy noise band + a soft tone that both fall from very high to very low while swelling, ending in a short sub bloom
   right as the message card lands.  → assets/sfx/breath-sweep.wav (48 kHz, stereo, peak −3 dBFS)

     node tools/make-breath-sweep.mjs [durationSeconds]     (default 2.65 = rec0 → msgIn) */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SR = 48000, DUR = Number(process.argv[2] || 2.65), N = Math.round(SR * DUR);
const L = new Float32Array(N), R = new Float32Array(N);

let seed = 12345;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;

// frequency path: log-linear from hi to lo with an ease-in (slow at first, then the fall speeds up)
const fAt = (u, hi, lo) => hi * Math.pow(lo / hi, Math.pow(u, 1.6));

// a time-varying band-pass biquad (RBJ, constant 0 dB peak gain) per channel
function bp() {
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return (x, f, Q) => {
    const w = (2 * Math.PI * Math.min(f, SR * 0.45)) / SR, a = Math.sin(w) / (2 * Q), c = Math.cos(w), a0 = 1 + a;
    const y = ((a) * x - a * x2 - (-2 * c) * y1 - (1 - a) * y2) / a0;
    x2 = x1; x1 = x; y2 = y1; y1 = y; return y;
  };
}
const bpL = bp(), bpR = bp(), bpL2 = bp(), bpR2 = bp();

let ph = 0, ph2 = 0, sub = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR, u = t / DUR;
  // swell: an inhale that keeps building, a quick 70 ms release at the end
  const swell = Math.pow(Math.min(1, u / 0.92), 1.8) * 0.85 + 0.15 * Math.min(1, t / 0.25);
  const rel = Math.min(1, (DUR - t) / 0.07);
  // breath = noise through two band-passes (formant-ish), centre 7 kHz → 180 Hz
  const fc = fAt(u, 7000, 180);
  const nL = rnd(), nR = rnd();
  const bL = bpL(nL, fc, 2.2) + 0.6 * bpL2(nL, fc * 1.9, 3.0);
  const bR = bpR(nR, fc * 1.03, 2.2) + 0.6 * bpR2(nR, fc * 1.96, 3.0);
  // tone: 2.4 kHz → 42 Hz glide, slight wobble, a detuned partner for width
  const ft = fAt(u, 2400, 42) * (1 + 0.006 * Math.sin(2 * Math.PI * 5.5 * t));
  ph += (2 * Math.PI * ft) / SR; ph2 += (2 * Math.PI * ft * 1.007) / SR;
  const tone = (Math.sin(ph) + 0.25 * Math.sin(2 * ph)) * 0.5, tone2 = (Math.sin(ph2) + 0.25 * Math.sin(2 * ph2)) * 0.5;
  // the tone is quiet while it is high (no ear-piercing start) and grows as it falls
  const tg = 0.08 + 0.55 * Math.pow(u, 1.4);
  // sub bloom over the last 0.45 s (the "drop" at the bottom of the sweep)
  const sb = Math.max(0, (t - (DUR - 0.45)) / 0.45);
  sub += (2 * Math.PI * (55 - 15 * sb)) / SR;
  const subS = Math.sin(sub) * Math.pow(sb, 1.5) * 0.5;
  const g = swell * rel;
  L[i] = g * (1.6 * bL + tg * tone + subS);
  R[i] = g * (1.6 * bR + tg * tone2 + subS);
}

// normalise to −3 dBFS peak
let pk = 0; for (let i = 0; i < N; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
const k = Math.pow(10, -3 / 20) / pk;
const buf = Buffer.alloc(44 + N * 4);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write("WAVE", 8); buf.write("fmt ", 12);
buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * k)) * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * k)) * 32767), 46 + i * 4);
}
const out = path.join(ROOT, "assets/sfx/breath-sweep.wav");
writeFileSync(out, buf);
console.log(`wrote ${path.relative(ROOT, out)} · ${DUR.toFixed(2)} s`);
