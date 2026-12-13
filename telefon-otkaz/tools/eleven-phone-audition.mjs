#!/usr/bin/env node
/* Round 7: audition other male voices for the phone (Marko sounds roomy/echoey). eleven_v4, same tags as v5,
   output → snimak/phone-audition/<voice>-<line>.mp3 and an "_eq.wav" with the owner's voice EQ (config.voiceEq). */
import { writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { needKey } from "./env.mjs";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const EQ = "highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2";
const V = { tomislav: "O9XgmQnaZveORWl6mTHm", slobodan: "adxhr4Ei7ASJ3Cz7fxwX", mihael: "jVBTQrP67HZEE22UqQGF", martin: "CgDf4YS1Sotf0h6n2vtV",
  adnan: "FXFcxnjikw0naYO1PPrU", dominik: "5yVJCbHWDunWzfyT4PLW", markoD: "peXmQaCErbfrWCM5FqjH" };
const L = { v02: "[sighs] [exhausted] Brate... Četrdeset sedmi poziv danas.", v05: "[smug] [confident] Čero. Klijenti vide slobodne termine i zakažu sami." };
for (const [vn, vid] of Object.entries(V)) for (const [id, text] of Object.entries(L)) {
  const out = path.join(ROOT, `snimak/phone-audition/${vn}-${id}.mp3`);
  if (!existsSync(out)) {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${vid}?output_format=mp3_44100_128`, {
      method: "POST", headers: { "xi-api-key": needKey(), "Content-Type": "application/json" },
      body: JSON.stringify({ text, model_id: "eleven_v4", language_code: "bs", voice_settings: { stability: 0.5, similarity_boost: 0.75 } }),
    });
    if (!r.ok) { console.log(`${vn}-${id}: HTTP ${r.status} ${(await r.text()).slice(0, 160)}`); continue; }
    writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  }
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", out, "-af", EQ, out.replace(/\.mp3$/, "_eq.wav")]);
  console.log(`${vn}-${id} ok`);
}
