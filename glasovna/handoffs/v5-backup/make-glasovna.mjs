#!/usr/bin/env node
/* Mirza's voice message (the joke of the film) → assets/sfx/glasovna.wav
     node tools/make-glasovna.mjs

   Source: source/mirza/raw.mp3 (stand-in: edge-tts bs-BA-GoranNeural −4 %; swap in the user's own recording, same name, and set
   config.msg.segments to its speech stretches). The rambling is cut into its spoken stretches (config.msg.segments) with the long
   "…" pauses shortened to config.msg.gap, then:
     clear  a phone speaker on the counter (high-pass 280 Hz, low-pass 5.5 kHz, a little compression)
     dream  the same speech heard while dozing off: low-passed to 650 Hz, a soft slap-back echo, slower to arrive
   Crossfade clear → dream from config.msg.dreamAt over config.msg.dreamFade seconds, the dream sinks to config.msg.dreamLevel.
   The film plays the result once at cues.msg0 (tools/build.mjs: the "meme" path, into the voice stem). */
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
const ctx = { window: {} };
vm.runInNewContext(readFileSync(P("config.js"), "utf8"), ctx);
const M = ctx.window.Z.msg;

const src = P(M.source), out = P("assets/sfx", M.file);
const parts = [];
M.segments.forEach(([a, b], i) => {
  parts.push(`[0:a]atrim=start=${a}:end=${b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st=${(b - a - 0.04).toFixed(3)}:d=0.04[s${i}]`);
});
const gaps = M.segments.slice(1).map((_, i) => `aevalsrc=0:d=${M.gap}:s=44100:c=mono[g${i}]`);
const seq = M.segments.map((_, i) => (i ? `[g${i - 1}][s${i}]` : `[s${i}]`)).join("");
const n = M.segments.length * 2 - 1;
const D = M.dreamAt, F = M.dreamFade, L = M.dreamLevel;
const fc = [
  ...parts, ...gaps,
  `${seq}concat=n=${n}:v=0:a=1,aresample=48000,asplit=2[c0][d0]`,
  // clear: the phone speaker; full level until D, then fades out over F
  `[c0]highpass=f=280,lowpass=f=5500,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,volume='if(lt(t,${D}),1,max(0,1-(t-${D})/${F}))':eval=frame[c1]`,
  // dream: muffled + a soft echo; fades in over F from D, then sinks to L over the next 2.5 s
  `[d0]lowpass=f=650,lowpass=f=650,aecho=0.8:0.6:140:0.35,volume=1.6,volume='if(lt(t,${D}),0,if(lt(t,${D + F}),(t-${D})/${F},max(${L},1-(1-${L})*(t-${D + F})/2.5)))':eval=frame[d1]`,
  `[c1][d1]amix=inputs=2:normalize=0,loudnorm=I=-18:TP=-2:LRA=11[out]`,
].join(";");
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", src, "-filter_complex", fc, "-map", "[out]", "-ar", "48000", "-ac", "2", out], { stdio: "inherit" });
const dur = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out]).toString().trim();
console.log(`glasovna.wav ${(+dur).toFixed(2)} s (dream from ${D} s)`);
