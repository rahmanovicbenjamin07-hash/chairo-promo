#!/usr/bin/env node
/* ElevenLabs Voice Changer (speech-to-speech): keeps the timing, pauses and pronunciation of YOUR recording
   and swaps the voice. Costs ElevenLabs credits (roughly 1 credit per character-equivalent of audio).

     node tools/voice-change.mjs snimak/naracija.m4a <voice id> snimak/naracija-will.mp3

   STS_STABILITY=0.4 node tools/voice-change.mjs …   lower = more expressive, higher = flatter and safer.
   Voices used before: Will (soft, friendly male), Brian, Sarah. Copy a voice id from
   elevenlabs.io → Voices → (voice) → "Copy voice ID". */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { needKey } from "./env.mjs";

const [file, voice, out] = process.argv.slice(2);
if (!file || !voice || !out) { console.error("usage: node tools/voice-change.mjs <in audio> <voice id> <out.mp3>"); process.exit(1); }
const form = new FormData();
form.append("model_id", "eleven_multilingual_sts_v2");
form.append("remove_background_noise", "true");
form.append("voice_settings", JSON.stringify({ stability: Number(process.env.STS_STABILITY || 0.5), similarity_boost: 0.8, style: 0, use_speaker_boost: true }));
form.append("audio", new Blob([readFileSync(file)]), path.basename(file));
const r = await fetch(`https://api.elevenlabs.io/v1/speech-to-speech/${voice}?output_format=mp3_44100_128`, { method: "POST", headers: { "xi-api-key": needKey() }, body: form });
if (!r.ok) { console.error(`speech-to-speech ${r.status}: ${(await r.text()).slice(0, 400)}`); process.exit(1); }
writeFileSync(out, Buffer.from(await r.arrayBuffer()));
console.log("wrote", out, "→ now transcribe it: node tools/transcribe.mjs", out);
