#!/usr/bin/env node
/* Word timestamps for a recording, so the picture can follow your voice.

     node tools/transcribe.mjs snimak/naracija.m4a            → snimak/naracija.json  (ElevenLabs Scribe, Bosnian, best)
     node tools/transcribe.mjs snimak/naracija.m4a --free     → snimak/naracija.json  (local Whisper via hyperframes, no account;
                                                              split at the pauses, each chunk on its own; --whole = one pass)

   Then in config.js:  voice: { provider: "recording", file: "snimak/naracija.m4a", words: "snimak/naracija.json" }
   The words only need to be timed right: tools/build.mjs aligns them to config.vo letter by letter, so split or
   misheard words ("Zam si" for "Zamisli") are fine. Whisper's Bosnian is rougher than Scribe's; check the cues. */
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import os from "node:os";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { needKey } from "./env.mjs";

const file = process.argv[2];
if (!file) { console.error("usage: node tools/transcribe.mjs <audio file> [--free]"); process.exit(1); }
const out = file.replace(/\.[^.]+$/, ".json");
let words;

if (process.argv.includes("--free")) {
  /* Whisper's word times drift around long pauses (a recording that opens with 1.5 s of silence got its first word at 0.08 s;
     a line after a 1 s pause came 0.9 s early). So, by default, the file is split at its pauses (silencedetect, ≥ 0.45 s
     under −38 dB), each speech chunk is transcribed on its own (0.25 s of room around it) and its times are put back on the
     file's clock, clamped inside the chunk. --whole transcribes the file in one go (the old way).
     First run downloads Whisper + the "medium" model (~1.5 GB) and takes several minutes; later runs a few seconds per chunk. */
  const dir = mkdtempSync(path.join(os.tmpdir(), "hf-transcribe-"));
  const whisper = (f, d) => {
    const r = spawnSync(process.platform === "win32" ? "npx.cmd" : "npx", ["--yes", "hyperframes@0.9.94", "transcribe", path.resolve(f), "--engine", "whisper", "--model", "medium", "--language", "bs", "--json", "-d", d], { encoding: "utf8", maxBuffer: 1 << 28, shell: process.platform === "win32" });
    if (r.status !== 0) { console.error(r.stderr.slice(-1500)); process.exit(1); }
    const j = JSON.parse(readFileSync(JSON.parse(r.stdout.trim().split("\n").pop()).transcriptPath, "utf8"));
    return (Array.isArray(j) ? j : j.words || []).map((w) => ({ type: "word", text: (w.text ?? w.word ?? "").trim(), start: w.start, end: w.end })).filter((w) => w.text);
  };
  if (process.argv.includes("--whole")) words = whisper(file, dir);
  else {
    const dur = Number(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file], { encoding: "utf8" }).stdout);
    const log = spawnSync("ffmpeg", ["-hide_banner", "-i", file, "-af", "silencedetect=noise=-38dB:d=0.45", "-f", "null", "-"], { encoding: "utf8" }).stderr;
    const sil = [...log.matchAll(/silence_start: (-?[\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map((m) => [Math.max(0, +m[1]), +m[2]]);
    const chunks = []; let at = 0;
    // chunks under 0.2 s are clicks / breaths (Whisper hallucinates whole sentences on them)
    for (const [a, b] of sil) { if (a - at > 0.2) chunks.push([at, a]); at = b; }
    if (dur - at > 0.2) chunks.push([at, dur]);
    words = [];
    chunks.forEach(([a, b], k) => {
      const s0 = Math.max(0, a - 0.25), f = path.join(dir, `c${k}.wav`);
      spawnSync("ffmpeg", ["-v", "error", "-y", "-ss", String(s0), "-to", String(Math.min(dur, b + 0.25)), "-i", file, "-ar", "16000", "-ac", "1", f]);
      const ws = whisper(f, path.join(dir, `o${k}`));
      for (const w of ws) {
        const st = Math.min(b, Math.max(a, s0 + w.start)), en = Math.min(b, Math.max(st + 0.03, s0 + w.end));
        words.push({ ...w, start: Math.round(st * 1000) / 1000, end: Math.round(en * 1000) / 1000 });
      }
      process.stdout.write(`chunk ${a.toFixed(2)}–${b.toFixed(2)}: ${ws.map((w) => w.text).join(" ")}\n`);
    });
  }
} else {
  const form = new FormData();
  form.append("model_id", "scribe_v1");
  form.append("language_code", "bs");
  form.append("timestamps_granularity", "word");
  form.append("tag_audio_events", "false");
  form.append("file", new Blob([readFileSync(file)]), path.basename(file));
  const r = await fetch("https://api.elevenlabs.io/v1/speech-to-text", { method: "POST", headers: { "xi-api-key": needKey() }, body: form });
  const j = await r.json();
  if (!r.ok) { console.error(`speech-to-text ${r.status}: ${JSON.stringify(j).slice(0, 400)}`); process.exit(1); }
  words = j.words.filter((w) => w.type === "word");
}
writeFileSync(out, JSON.stringify({ words }, null, 1));
for (const w of words) process.stdout.write(`${w.start.toFixed(2)}-${w.end.toFixed(2)} ${w.text}\n`);
console.log(`\n${words.length} words → ${out}`);
