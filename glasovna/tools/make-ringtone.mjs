#!/usr/bin/env node
/* v6: the incoming-call sound, synthesized (seeded, offline): a clean MARIMBA ringtone (an original two-bar phrase, played
   twice, like a phone ringing) + the phone's VIBRATION buzz under it. → assets/sfx/ringtone-v7.wav (48 kHz stereo, peak −1 dBFS)

     node tools/make-ringtone.mjs

   Marimba voice: a sine fundamental + the bar's tuned overtones (4× and ~9.9×, each decaying faster), a soft mallet click,
   1.5 ms attack; a little stereo spread and a short room. The phone-speaker colour: a gentle high-pass at 220 Hz. Vibration: a
   ~170 Hz rattle (rich harmonics, slightly irregular), on 0.0–0.42 s and 0.80–1.22 s (with each ring). */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// v7: 6 rings, one every 1.0 s (the call now rings under three voice lines) → ringtone-v7.wav (v6: 2 rings 0.8 s apart → ringtone-v6.wav)
const NR = 6, PER = 1.0;
const SR = 48000, DUR = NR * PER + 0.25, N = Math.round(DUR * SR), TAU = Math.PI * 2;
const L = new Float32Array(N), R = new Float32Array(N);
let seed = 4711;
const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let q = Math.imul(seed ^ (seed >>> 15), 1 | seed); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
const mid = (m) => 440 * 2 ** ((m - 69) / 12);

// the phrase (one ring = 0.8 s, 8 steps of 0.1 s), A minor / C major so it sits with the score: E6 A6 E6 B6 A6 E6 C7—
const RING = [[0.0, 88, 1], [0.1, 93, 0.85], [0.2, 88, 0.8], [0.3, 95, 0.9], [0.4, 93, 0.85], [0.5, 88, 0.8], [0.6, 96, 1.0]];
function marimba(t0, m, g, pan) {
  const f = mid(m), i0 = Math.round(t0 * SR), len = Math.round(0.75 * SR);
  for (let k = 0; k < len && i0 + k < N; k++) {
    const q = k / SR, a = Math.min(1, q / 0.0015);
    let s = Math.sin(TAU * f * q) * Math.exp(-q * 7.5)
      + 0.32 * Math.sin(TAU * f * 3.98 * q) * Math.exp(-q * 26)
      + 0.10 * Math.sin(TAU * f * 9.9 * q) * Math.exp(-q * 70)
      + 0.18 * Math.sin(TAU * f * 0.5 * q) * Math.exp(-q * 9);   // a warm body under the bar
    s = s * a + (q < 0.004 ? rnd() * 0.25 * (1 - q / 0.004) : 0);   // the mallet click
    const gl = Math.cos((pan + 1) * Math.PI / 4), gr = Math.sin((pan + 1) * Math.PI / 4);
    L[i0 + k] += s * g * gl; R[i0 + k] += s * g * gr;
  }
}
for (let r = 0; r < NR; r++) { const rep = r * PER; RING.forEach(([o, m, g], i) => marimba(rep + o, m, g * 0.5, (i % 2 ? 0.18 : -0.18))); }
// a short room (two taps per side)
{ const d1 = Math.round(0.031 * SR), d2 = Math.round(0.047 * SR); for (let i = N - 1; i >= d2; i--) { L[i] += 0.18 * R[i - d1] + 0.1 * L[i - d2]; R[i] += 0.18 * L[i - d1] + 0.1 * R[i - d2]; } }
// the vibration: a rattling ~170 Hz buzz (the motor + the phone on a hard surface), with each ring
{
  let ph = 0, y = 0;
  for (const [a, b] of Array.from({ length: NR }, (_, r) => [r * PER, r * PER + 0.42])) for (let i = Math.round(a * SR); i < Math.round(b * SR) && i < N; i++) {
    const q = i / SR - a, env = Math.min(1, q / 0.03, (b - a - q) / 0.05);
    ph += (168 + 6 * Math.sin(TAU * 7 * q)) / SR;
    const sq = Math.sign(Math.sin(TAU * ph)) * 0.6 + Math.sin(TAU * ph) * 0.4 + 0.25 * Math.sin(TAU * 2 * ph);
    y += 0.07 * (sq - y);   // a motor buzz: mostly lows + low mids (soft edges)
    const v = (y + 0.015 * rnd()) * env * 0.3;
    L[i] += v; R[i] += v;
  }
}
// the phone-speaker colour: a gentle 220 Hz high-pass on the marimba + buzz together, then the tail fade + normalise to −1 dBFS
for (const B of [L, R]) { const a = 1 - Math.exp(-TAU * 220 / SR); let lo = 0; for (let i = 0; i < N; i++) { lo += a * (B[i] - lo); B[i] -= lo * 0.85; } }
{ const fo = Math.round(0.12 * SR); for (let k = 0; k < fo; k++) { L[N - 1 - k] *= k / fo; R[N - 1 - k] *= k / fo; } }
let pk = 0; for (let i = 0; i < N; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
const g = 10 ** (-1 / 20) / pk;
const pcm = Buffer.alloc(44 + N * 4);
for (let i = 0; i < N; i++) { pcm.writeInt16LE(Math.round(L[i] * g * 32767), 44 + i * 4); pcm.writeInt16LE(Math.round(R[i] * g * 32767), 46 + i * 4); }
pcm.write("RIFF", 0); pcm.writeUInt32LE(36 + N * 4, 4); pcm.write("WAVE", 8); pcm.write("fmt ", 12); pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(2, 22);
pcm.writeUInt32LE(SR, 24); pcm.writeUInt32LE(SR * 4, 28); pcm.writeUInt16LE(4, 32); pcm.writeUInt16LE(16, 34); pcm.write("data", 36); pcm.writeUInt32LE(N * 4, 40);
writeFileSync(path.join(ROOT, "assets/sfx/ringtone-v7.wav"), pcm);
console.log(`wrote assets/sfx/ringtone-v7.wav · ${DUR} s · peak −1 dBFS`);
