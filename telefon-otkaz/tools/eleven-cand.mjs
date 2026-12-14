#!/usr/bin/env node
/* Candidate takes per line on ElevenLabs (every role a native-sounding BCS voice), each transcribed back with Scribe.
     node tools/eleven-cand.mjs [lineId ...]     → snimak/tts/cand/<id>-<voice>-<n>.mp3 + .json (Scribe words) + report
   Pick a take by copying it to snimak/tts/<id>.mp3 (+ .json). PROMPTS below = the spoken text with audio tags. */
import { writeFileSync, existsSync } from "node:fs";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { needKey } from "./env.mjs";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const V = {
  katie: "m4hBEimiy2ffkQ0hHMVD", davor: "kpx2bGcCm6NK1UJ5jxMH", marko: "ocaele7kOTNS1wQzhbSM",
  tomislav: "O9XgmQnaZveORWl6mTHm", slobodan: "adxhr4Ei7ASJ3Cz7fxwX", maja: "0jvpZ98RZwx5FBOSZAc3", nina: "FXlzTee7Zx2caYKIAwBF", sini: "7rIwwKpExfJ59KPHgRnT",
};
const P = JSON.parse(readFileSync(path.join(ROOT, "snimak/tts/prompts.json"), "utf8"));
const only = process.argv.slice(2);
const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
for (const p of P) {
  if (only.length && !only.includes(p.id)) continue;
  for (const who of p.voices) for (let n = 1; n <= (p.takes || 2); n++) {
    const base = path.join(ROOT, `snimak/tts/cand/${p.id}-${who}-${(p.model || "eleven_v3").replace("eleven_", "")}-${n}`);
    if (!existsSync(base + ".mp3")) {
      const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${V[who]}?output_format=mp3_44100_128`, {
        method: "POST", headers: { "xi-api-key": needKey(), "Content-Type": "application/json" },
        body: JSON.stringify({ text: p.text, model_id: p.model || "eleven_v3", language_code: "bs", voice_settings: p.settings || { stability: 0.5, similarity_boost: 0.75 } }),
      });
      if (!r.ok) { console.log(`${p.id} ${who}: HTTP ${r.status} ${(await r.text()).slice(0, 200)}`); continue; }
      writeFileSync(base + ".mp3", Buffer.from(await r.arrayBuffer()));
    }
    if (!existsSync(base + ".json")) {
      const form = new FormData();
      form.append("model_id", "scribe_v1"); form.append("language_code", "bs"); form.append("timestamps_granularity", "word"); form.append("tag_audio_events", "false");
      form.append("file", new Blob([readFileSync(base + ".mp3")]), "a.mp3");
      const r = await fetch("https://api.elevenlabs.io/v1/speech-to-text", { method: "POST", headers: { "xi-api-key": needKey() }, body: form });
      const j = await r.json();
      writeFileSync(base + ".json", JSON.stringify({ text: j.text, words: (j.words || []).filter((w) => w.type === "word") }, null, 1));
    }
    const j = JSON.parse(readFileSync(base + ".json", "utf8"));
    const ok = fold(j.text) === fold(p.say);
    const w = j.words; const dur = w.length ? (w[w.length - 1].end - w[0].start).toFixed(2) : "?";
    console.log(`${ok ? "OK " : "XX "} ${p.id}-${who}-${n}  ${dur}s  "${j.text}"`);
  }
}
