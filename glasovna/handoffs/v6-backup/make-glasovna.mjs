#!/usr/bin/env node
/* Mirza's voice message (the joke of the film) → assets/sfx/glasovna.wav
     node tools/make-glasovna.mjs

   v6 (user round 6, idea #1 "a more alive voice note"): built from PARTS (config.msg.parts), each [file, from, to, at, gain, kind]:
   a stretch of a take placed at `at` seconds into the message. kind "near" = Mirza into the phone, "far" = someone in his room
   (mama shouting "Mirza! Ručak!": low-passed, roomy, quieter). A faint room tone runs under the whole message (his flat).
   Then the phone-speaker EQ (clear) and, from config.msg.dreamAt, the muffled + echoey "dream" version as Kenan dozes off.
   Stand-in takes = edge-tts (source/mirza/parts/*.mp3); the user's own recording can replace them (same parts list). */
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
const out = P("assets/sfx", M.file);

const files = [...new Set(M.parts.map((p) => p[0]))];
const inputs = files.flatMap((f) => ["-i", P(f)]);
const roomIdx = files.length;
const total = Math.max(...M.parts.map(([, a, b, at]) => at + (b - a))) + 0.4;
const fc = [];
M.parts.forEach(([f, a, b, at, g, kind], i) => {
  const k = files.indexOf(f), ms = Math.round(at * 1000);
  const far = kind === "far" ? ",highpass=f=300,lowpass=f=2200,aecho=0.8:0.7:45|90:0.35|0.25" : "";
  fc.push(`[${k}:a]atrim=start=${a}:end=${b},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=mono,afade=t=in:d=0.015,afade=t=out:st=${(b - a - 0.03).toFixed(3)}:d=0.03${far},volume=${g},adelay=${ms}|${ms},apad=whole_dur=${total.toFixed(2)}[p${i}]`);
});
fc.push(`[${roomIdx}:a]aresample=48000,aformat=channel_layouts=mono,atrim=0:${total.toFixed(2)},volume=${M.room ?? 0.25},apad=whole_dur=${total.toFixed(2)}[room]`);
fc.push(`${M.parts.map((_, i) => `[p${i}]`).join("")}[room]amix=inputs=${M.parts.length + 1}:normalize=0,asplit=2[c0][d0]`);
const D = M.dreamAt, F = M.dreamFade, L = M.dreamLevel;
fc.push(`[c0]highpass=f=280,lowpass=f=5500,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,volume='if(lt(t,${D}),1,max(0,1-(t-${D})/${F}))':eval=frame[c1]`);
fc.push(`[d0]lowpass=f=650,lowpass=f=650,aecho=0.8:0.6:140:0.35,volume=1.6,volume='if(lt(t,${D}),0,if(lt(t,${D + F}),(t-${D})/${F},max(${L},1-(1-${L})*(t-${D + F})/2.5)))':eval=frame[d1]`);
fc.push(`[c1][d1]amix=inputs=2:normalize=0,loudnorm=I=-18:TP=-2:LRA=11[out]`);
execFileSync("ffmpeg", ["-v", "error", "-y", ...inputs, "-stream_loop", "-1", "-i", P(M.roomTone), "-filter_complex", fc.join(";"), "-map", "[out]", "-ar", "48000", "-ac", "2", out], { stdio: "inherit" });
const dur = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out]).toString().trim();
console.log(`glasovna.wav ${(+dur).toFixed(2)} s (dream from ${D} s, ${M.parts.length} parts)`);
