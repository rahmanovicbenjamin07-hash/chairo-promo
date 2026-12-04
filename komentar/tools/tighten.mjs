#!/usr/bin/env node
/* Take the empty air out of a recording, using its word timestamps (tools/transcribe.mjs).
   Every pause longer than its target is shortened to the target; the words themselves are untouched.
   Targets: inside a phrase 0.10 s, after a comma 0.20 s, after . ? ! : 0.32 s; 0.12 s lead-in, 0.35 s tail.
   Each cut gets a 12 ms crossfade so it can't click.

     node tools/tighten.mjs snimak/naracija.m4a snimak/naracija.json snimak/naracija-tight.wav */
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const [inFile, wordsFile, outFile] = process.argv.slice(2);
const SR = 48000;
const raw = execFileSync("ffmpeg", ["-v", "error", "-i", inFile, "-ac", "1", "-ar", String(SR), "-f", "f32le", "-"], { maxBuffer: 1 << 30 });
const x = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4);
const words = JSON.parse(readFileSync(wordsFile, "utf8")).words.filter((w) => w.type === "word");

const target = (w) => (/[.?!:]["”]?$/.test(w.text) ? 0.32 : /[,;]["”]?$/.test(w.text) ? 0.2 : 0.1);
// keep intervals: from (first word − lead) … and for every long gap, close it to its target
const keep = []; let from = Math.max(0, words[0].start - 0.12);
for (let i = 0; i < words.length - 1; i++) {
  const a = words[i], b = words[i + 1], gap = b.start - a.end, t = target(a);
  if (gap > t + 0.04) { keep.push([from, a.end + t / 2]); from = b.start - t / 2; }
}
keep.push([from, Math.min(x.length / SR, words[words.length - 1].end + 0.35)]);

const XF = Math.round(0.012 * SR), out = [];
let total = 0;
keep.forEach(([a, b], k) => {
  const s = x.subarray(Math.round(a * SR), Math.round(b * SR)), seg = Float32Array.from(s);
  for (let i = 0; i < XF && i < seg.length; i++) { if (k) seg[i] *= i / XF; if (k < keep.length - 1) seg[seg.length - 1 - i] *= i / XF; }
  out.push(seg); total += seg.length;
});
const y = new Float32Array(total); let o = 0; for (const s of out) { y.set(s, o); o += s.length; }
// 16-bit mono wav
const buf = Buffer.alloc(44 + y.length * 2);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + y.length * 2, 4); buf.write("WAVEfmt ", 8); buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
buf.write("data", 36); buf.writeUInt32LE(y.length * 2, 40);
for (let i = 0; i < y.length; i++) buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, y[i])) * 32767), 44 + i * 2);
writeFileSync(outFile, buf);
console.log(`${(x.length / SR).toFixed(2)} s → ${(y.length / SR).toFixed(2)} s (${keep.length - 1} pauses shortened)`);
