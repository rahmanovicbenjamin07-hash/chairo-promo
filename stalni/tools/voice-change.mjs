#!/usr/bin/env node
/* ElevenLabs Voice Changer (speech-to-speech): keeps the timing, pauses and pronunciation of a recording,
   swaps the voice.   node tools/voice-change.mjs <in audio> <voice id> <out.mp3> */
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
const [file, voice, out] = process.argv.slice(2);
const key = process.env.ELEVENLABS_API_KEY || execFileSync("powershell", ["-NoProfile", "-Command", '[Environment]::GetEnvironmentVariable("ELEVENLABS_API_KEY","User")']).toString().trim();
const form = new FormData();
form.append("model_id", "eleven_multilingual_sts_v2");
form.append("remove_background_noise", "true");
form.append("voice_settings", JSON.stringify({ stability: Number(process.env.STS_STABILITY || 0.5), similarity_boost: 0.8, style: 0, use_speaker_boost: true }));
form.append("audio", new Blob([readFileSync(file)]), path.basename(file));
const r = await fetch(`https://api.elevenlabs.io/v1/speech-to-speech/${voice}?output_format=mp3_44100_128`, { method: "POST", headers: { "xi-api-key": key }, body: form });
if (!r.ok) { console.error(`speech-to-speech ${r.status}: ${(await r.text()).slice(0, 400)}`); process.exit(1); }
writeFileSync(out, Buffer.from(await r.arrayBuffer()));
console.log("wrote", out);
