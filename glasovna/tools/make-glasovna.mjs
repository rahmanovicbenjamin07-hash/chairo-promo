#!/usr/bin/env node
/* Mirza's voice message (the joke of the film) → assets/sfx/glasovna.wav
     node tools/make-glasovna.mjs

   v9 (user: "the voice message doesn't need to be listenable… make the sun rise and set WHILE he is talking; it can sound like
   rubbish"): the message is a TIME-LAPSE. config.msg:
     clear   the first act.ff seconds play clear ("Ćao Kenane, brate… je l' me…")
     ff      then all of his rambling (the takes, in order) goes into FAST-FORWARD: a tape that speeds up — stage 1 (rate × tempo)
             for a moment, then stage 2 (faster, higher) until the end. rate = speed + pitch together (a tape), tempo = extra speed.
             A light flutter (vibrato) makes it sound like a tape, "far" parts (mama in his room) stay low-passed + roomy.
     A faint room tone runs under it; phone-speaker EQ; from dreamAt the muffled "dream" version (Kenan is asleep). The film stops it
   dead at the grey freeze (config.meme.stopAt). Stand-in takes = edge-tts (source/mirza/parts/*.mp3). */
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const P = (...a) => path.join(ROOT, ...a);
const ctx = { window: {} };
vm.runInNewContext(readFileSync(P("config.js"), "utf8"), ctx);
const Z = ctx.window.Z, M = Z.msg, A = Z.act;
const out = P("assets/sfx", M.file);

// one -i per segment (a re-used input label ends early). Three ffmpeg passes (one graph with asplit cut the babble short):
//   1. the material: every segment → concat → the pauses removed → _ffsrc.wav
//   2. the two tape stages from it → _ff1.wav, _ff2.wav
//   3. the mix: the clear opening + the stages (placed) + the room tone → EQ / the dream → loudnorm → glasovna.wav
const FFL = Array.from({ length: M.ffLoops || 1 }, () => M.ff).flat();   // the material, looped (enough babble until the freeze)
const FF = A.ff, total = A.freeze + 0.6;
const [[r1, t1, len1], [r2, t2]] = M.stages;
const fl = M.flutter ?? 0.1;
const TMP = (n) => P("assets/sfx", `_${n}.wav`);
const ff = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
{ // 1.
  const fc = FFL.map(([f, a, b, kind], i) => {
    const far = kind === "far" ? ",highpass=f=300,lowpass=f=2200,aecho=0.8:0.7:45|90:0.35|0.25,volume=0.6" : "";
    return `[${i}:a]atrim=start=${a}:end=${b},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=mono,afade=t=in:d=0.015,afade=t=out:st=${(b - a - 0.03).toFixed(3)}:d=0.03${far}[f${i}]`;
  });
  fc.push(`${FFL.map((_, i) => `[f${i}]`).join("")}concat=n=${FFL.length}:v=0:a=1,silenceremove=stop_periods=-1:stop_duration=0.06:stop_threshold=-38dB[o]`);
  ff([...FFL.flatMap(([f]) => ["-i", P(f)]), "-filter_complex", fc.join(";"), "-map", "[o]", TMP("ffsrc")]);
}
// 2. (vibrato produced NaNs → the IIR filters blew up; tremolo = the tape flutter)
const tape = (r, t) => `asetrate=${Math.round(48000 * r)},aresample=48000,atempo=${t},tremolo=f=6.5:d=${fl}`;
const skip = (len1 * r1 * t1) / (r2 * t2);   // stage 2 picks up where stage 1 left the material
ff(["-i", TMP("ffsrc"), "-af", `${tape(r1, t1)},atrim=0:${(len1 + 0.2).toFixed(3)},asetpts=PTS-STARTPTS,afade=t=in:d=0.08,afade=t=out:st=${(len1 - 0.05).toFixed(3)}:d=0.2`, TMP("ff1")]);
ff(["-i", TMP("ffsrc"), "-af", `${tape(r2, t2)},atrim=start=${skip.toFixed(3)},asetpts=PTS-STARTPTS,afade=t=in:d=0.15`, TMP("ff2")]);
{ // 3.
  const d1 = Math.round((FF - 0.03) * 1000), d2 = Math.round((FF + len1 - 0.1) * 1000), T = total.toFixed(2);
  const D = M.dreamAt, F = M.dreamFade, L = M.dreamLevel;
  const fc = [
    `[0:a]atrim=start=${M.clear[1]}:end=${(M.clear[1] + FF + 0.14).toFixed(3)},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=mono,afade=t=out:st=${(FF - 0.04).toFixed(3)}:d=0.18,apad=whole_dur=${T}[cl]`,
    `[1:a]aformat=channel_layouts=mono,adelay=${d1}|${d1},apad=whole_dur=${T}[s1]`,
    `[2:a]aformat=channel_layouts=mono,adelay=${d2}|${d2},apad=whole_dur=${T}[s2]`,
    `[3:a]aresample=48000,aformat=channel_layouts=mono,atrim=0:${T},volume=${M.room ?? 0.25},apad=whole_dur=${T}[room]`,
    `[cl][s1][s2][room]amix=inputs=4:normalize=0:duration=longest,atrim=0:${T},asplit=2[c0][d0]`,
    `[c0]highpass=f=280,lowpass=f=5500,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,volume='if(lt(t,${D}),1,max(0,1-(t-${D})/${F}))':eval=frame[c1]`,
    `[d0]lowpass=f=900,lowpass=f=900,aecho=0.8:0.6:120:0.3,volume=1.5,volume='if(lt(t,${D}),0,if(lt(t,${D + F}),(t-${D})/${F},max(${L},1-(1-${L})*(t-${D + F})/2.5)))':eval=frame[d1]`,
    `[c1][d1]amix=inputs=2:normalize=0,loudnorm=I=-18:TP=-2:LRA=11[out]`,
  ];
  ff(["-i", P(M.clear[0]), "-i", TMP("ff1"), "-i", TMP("ff2"), "-stream_loop", "-1", "-i", P(M.roomTone), "-filter_complex", fc.join(";"), "-map", "[out]", "-ar", "48000", "-ac", "2", out]);
}
import("node:fs").then(({ rmSync }) => ["ffsrc", "ff1", "ff2"].forEach((n) => rmSync(TMP(n), { force: true })));
const dur = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out]).toString().trim();
console.log(`glasovna.wav ${(+dur).toFixed(2)} s (clear until ${FF} s, then ×${(r1 * t1).toFixed(2)} for ${len1} s, then ×${(r2 * t2).toFixed(2)}; dream from ${M.dreamAt} s)`);
