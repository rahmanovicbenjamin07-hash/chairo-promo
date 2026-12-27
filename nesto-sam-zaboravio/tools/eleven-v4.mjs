#!/usr/bin/env node
/* nesto-sam-zaboravio (from kolika-je-plata, sjedi): ONE call per character on eleven_v4, cut per line by tools/v4-cut.py (credits are scarce: no candidates).
   API call from tri-levata-b/tools/eleven-r3.mjs (model eleven_v4, language bs, mp3_44100_128, similarity 0.75), minus Scribe:
   takes are checked with free local Whisper (tools/transcribe.mjs --free).
     node tools/eleven-v4.mjs                      → assets/vo-takes/raw/<id>.mp3 for every line that has no take yet
     node tools/eleven-v4.mjs --retry <id> "<text>" → assets/vo-takes/raw/<id>-r.mp3 (the one allowed retry, with a fixed text)
   An existing file is never re-requested. Characters sent are appended to assets/vo-takes/raw/chars.log. */
import { writeFileSync, existsSync, readFileSync, appendFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { needKey } from "./env.mjs";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RAW = path.join(ROOT, "assets/vo-takes/raw");
const V = { teddy: "XjGYkUkzth8BPs29fmcV", valf: "loY1uopAz31XyhAEhNSa", maja: "0jvpZ98RZwx5FBOSZAc3", ivan: "jJ1MUnCKtrOI23TlUUHc", sara: "4vkn1E85GfXGoH86xgU7", dominik: "5yVJCbHWDunWzfyT4PLW", davor: "kpx2bGcCm6NK1UJ5jxMH", slobodan: "adxhr4Ei7ASJ3Cz7fxwX", martin: "CgDf4YS1Sotf0h6n2vtV", adnan: "FXFcxnjikw0naYO1PPrU", jusuf: "mP6GNwIkel9neaN9zZIg", markoc: "peXmQaCErbfrWCM5FqjH", luka: "olecVpv03asgm9w2Vs6l", boris: "ORj2QX1ZOw3xbwFO9F41" };   // ep2 r11: markoc = Marko "Conversational, Detached" (NOT the echoey Marko ocaele7k…)
const P = JSON.parse(readFileSync(path.join(RAW, "prompts.json"), "utf8"));
const args = process.argv.slice(2);
const jobs = [];
if (args[0] === "--retry") {
  const p = P.find((x) => x.id === args[1]); if (!p || !args[2]) throw new Error("usage: --retry <id> \"<text>\"");
  jobs.push({ ...p, text: args[2], out: `${p.id}-r` });
} else for (const p of P) jobs.push({ ...p, out: p.id });
const one = async (j) => {
  const f = path.join(RAW, `${j.out}.mp3`);
  if (existsSync(f)) { console.log(`${j.out}: exists, skipped`); return; }
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${V[j.voice]}?output_format=mp3_44100_128`, {
    method: "POST", headers: { "xi-api-key": needKey(), "Content-Type": "application/json" },
    body: JSON.stringify({ text: j.text, model_id: "eleven_v4", language_code: "bs", voice_settings: { stability: j.stability ?? 0.3, similarity_boost: 0.75, speed: j.speed ?? 1.1 } }),
  });
  if (!r.ok) { console.log(`${j.out}: HTTP ${r.status} ${(await r.text()).slice(0, 300)}`); return; }
  writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  appendFileSync(path.join(RAW, "chars.log"), `${j.out}\t${j.voice}\t${j.text.length}\t${j.text}\n`);
  console.log(`${j.out}: ok ${j.voice} ${j.text.length} chars`);
};
await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await one(jobs.shift()); }));   // three at a time
