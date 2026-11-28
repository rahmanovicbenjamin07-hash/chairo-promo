#!/usr/bin/env node
/* Word timestamps for a recording, so the picture can follow your voice.

     node tools/transcribe.mjs snimak/naracija.m4a            → snimak/naracija.json  (ElevenLabs Scribe, Bosnian, best)
     node tools/transcribe.mjs snimak/naracija.m4a --free     → snimak/naracija.json  (local Whisper via hyperframes, no account)

   Then in config.js:  voice: { provider: "recording", file: "snimak/naracija.m4a", words: "snimak/naracija.json" }
   The words only need to be timed right; tools/build.mjs matches them to config.vo by order, not by spelling. */
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { needKey } from "./env.mjs";

const file = process.argv[2];
if (!file) { console.error("usage: node tools/transcribe.mjs <audio file> [--free]"); process.exit(1); }
const out = file.replace(/\.[^.]+$/, ".json");
let words;

if (process.argv.includes("--free")) {
  const r = spawnSync("npx", ["--yes", "hyperframes@0.9.94", "transcribe", file, "--engine", "whisper", "--model", "medium", "--language", "bs", "--json"], { encoding: "utf8", maxBuffer: 1 << 28 });
  if (r.status !== 0) { console.error(r.stderr.slice(-1500)); process.exit(1); }
  const j = JSON.parse(r.stdout);
  const list = Array.isArray(j) ? j : j.words || j.transcript || j.segments?.flatMap((s) => s.words || []) || [];
  words = list.map((w) => ({ type: "word", text: (w.text ?? w.word ?? "").trim(), start: w.start, end: w.end })).filter((w) => w.text);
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
