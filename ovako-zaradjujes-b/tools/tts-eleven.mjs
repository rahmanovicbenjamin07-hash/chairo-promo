#!/usr/bin/env node
/* ElevenLabs v3 narrator takes, one file per line (prompts in TTS-PROMPTS.md, the table is parsed from there).
     node tools/tts-eleven.mjs              → every line in TTS-PROMPTS.md → snimak/tts/<id>.mp3
     node tools/tts-eleven.mjs v04 v11      → only those
     --takes 3                              → also keeps <id>.t1.mp3 … t3.mp3 (the first take is copied to <id>.mp3)
   Then: node tools/transcribe.mjs snimak/tts/<id>.mp3 (Scribe word times). The key comes from the repo-root .env. */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { needKey } from "./env.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const VOICE = "m4hBEimiy2ffkQ0hHMVD"; // Katie (the shared CTA narrator)
const args = process.argv.slice(2);
const ti = args.indexOf("--takes"), takes = ti >= 0 ? Number(args[ti + 1]) : 1;
const only = args.filter((a, i) => !a.startsWith("--") && !(ti >= 0 && i === ti + 1));
const md = readFileSync(path.join(ROOT, "TTS-PROMPTS.md"), "utf8");
const rows = [...md.matchAll(/^\| (v\w+)\.mp3 \| `([^`]+)` \|/gm)].map((m) => ({ id: m[1], text: m[2] }));
const key = needKey();
mkdirSync(path.join(ROOT, "snimak/tts"), { recursive: true });
for (const r of rows) {
  if (only.length && !only.includes(r.id)) continue;
  for (let k = 1; k <= takes; k++) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`, {
      method: "POST", headers: { "xi-api-key": key, "content-type": "application/json" },
      body: JSON.stringify({ text: r.text, model_id: "eleven_v3", voice_settings: { stability: 0.5 } }),
    });
    if (!res.ok) { console.error(`${r.id}: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`); process.exit(2); }
    const buf = Buffer.from(await res.arrayBuffer());
    const out = path.join(ROOT, "snimak/tts", takes > 1 ? `${r.id}.t${k}.mp3` : `${r.id}.mp3`);
    writeFileSync(out, buf);
    if (takes > 1 && k === 1) copyFileSync(out, path.join(ROOT, "snimak/tts", `${r.id}.mp3`));
    console.log(`${r.id}${takes > 1 ? ` take ${k}` : ""}: ${buf.length} bytes  ${r.text}`);
  }
}
