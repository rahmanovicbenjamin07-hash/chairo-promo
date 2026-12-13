#!/usr/bin/env node
/* Voice quality A/B (round 6): same lines, different model/settings/output format → snimak/ab/<line>-<cfg>.wav */
import { writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { needKey } from "./env.mjs";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const V = { nar: "4vkn1E85GfXGoH86xgU7", marko: "ocaele7kOTNS1wQzhbSM" };
const L = {
  v01: { voice: "nar", tags: "[excited] [knowingly, with a smile] ", text: "Zamisli da si frizer, usred šišanja, i opet telefon!" },
  v05: { voice: "marko", tags: "[smug] [confident] ", text: "Čero. Klijenti vide slobodne termine i zakažu sami." },
};
const C = {
  B_v4boost: { model: "eleven_v4", tags: true, vs: { stability: 0.5, similarity_boost: 0.9, style: 0, use_speaker_boost: true } },
  C_v3boost: { model: "eleven_v3", tags: true, vs: { stability: 0.5, similarity_boost: 0.9, use_speaker_boost: true } },
  D_mlv2: { model: "eleven_multilingual_v2", tags: false, vs: { stability: 0.4, similarity_boost: 0.9, style: 0.35, use_speaker_boost: true } },
};
for (const [id, l] of Object.entries(L)) for (const [cn, c] of Object.entries(C)) {
  const out = path.join(ROOT, `snimak/ab/${id}-${cn}.wav`); if (existsSync(out)) continue;
  for (const fmt of ["pcm_44100", "mp3_44100_192", "mp3_44100_128"]) {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${V[l.voice]}?output_format=${fmt}`, {
      method: "POST", headers: { "xi-api-key": needKey(), "Content-Type": "application/json" },
      body: JSON.stringify({ text: (c.tags ? l.tags : "") + l.text, model_id: c.model, ...(c.model === "eleven_multilingual_v2" ? {} : { language_code: "bs" }), voice_settings: c.vs }),
    });
    if (!r.ok) { console.log(`${id}-${cn} ${fmt}: HTTP ${r.status} ${(await r.text()).slice(0, 160)}`); continue; }
    const b = Buffer.from(await r.arrayBuffer()), tmp = out + (fmt.startsWith("pcm") ? ".raw" : ".mp3");
    writeFileSync(tmp, b);
    execFileSync("ffmpeg", ["-v", "error", "-y", ...(fmt.startsWith("pcm") ? ["-f", "s16le", "-ar", "44100", "-ac", "1"] : []), "-i", tmp, out]);
    execFileSync("rm", [tmp]); console.log(`${id}-${cn} ok (${fmt})`); break;
  }
}
