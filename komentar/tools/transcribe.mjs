#!/usr/bin/env node
/* Transcribe a recording with ElevenLabs speech-to-text (scribe_v1, Bosnian), word timestamps.

     node tools/transcribe.mjs snimak/naracija.m4a      → snimak/naracija.json  */
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const file = process.argv[2];
if (!file) throw new Error("usage: node tools/transcribe.mjs <audio file>");
const key = process.env.ELEVENLABS_API_KEY || execFileSync("powershell", ["-NoProfile", "-Command", '[Environment]::GetEnvironmentVariable("ELEVENLABS_API_KEY","User")']).toString().trim();
const form = new FormData();
form.append("model_id", "scribe_v1");
form.append("language_code", "bs");
form.append("timestamps_granularity", "word");
form.append("tag_audio_events", "false");
form.append("file", new Blob([readFileSync(file)]), path.basename(file));
const r = await fetch("https://api.elevenlabs.io/v1/speech-to-text", { method: "POST", headers: { "xi-api-key": key }, body: form });
const j = await r.json();
if (!r.ok) throw new Error(`speech-to-text ${r.status}: ${JSON.stringify(j).slice(0, 400)}`);
const out = file.replace(/\.[^.]+$/, ".json");
writeFileSync(out, JSON.stringify(j, null, 1));
console.log(j.text);
for (const w of j.words.filter((w) => w.type === "word")) process.stdout.write(`${w.start.toFixed(2)}-${w.end.toFixed(2)} ${w.text}\n`);
