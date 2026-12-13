#!/usr/bin/env node
/* Round 8 (v8): the 4 phone lines re-voiced ANGRY (no sigh) with Slobodan on eleven_v4, 4-5 candidate takes each, transcribed back with Scribe.
     node tools/eleven-v7.mjs [lineId ...]   → snimak/v8/cand/<id>-<n>.mp3 + .json (Scribe words) + a report line
   Prompts (text with v4 audio tags, per-take settings) live in snimak/v8/prompts.json. Pick a take by copying it to
   snimak/v8/<id>.mp3 (+ .json). Voice: phone = Slobodan (owner pick, round 7 audition). Same tags as v5. */
import { writeFileSync, existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { needKey } from "./env.mjs";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const V = { slobodan: "adxhr4Ei7ASJ3Cz7fxwX" };
const P = JSON.parse(readFileSync(path.join(ROOT, "snimak/v8/prompts.json"), "utf8"));
const only = process.argv.slice(2);
const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
for (const p of P) {
  if (only.length && !only.includes(p.id)) continue;
  for (const [n0, take] of p.takes.entries()) {
    const n = n0 + 1, base = path.join(ROOT, `snimak/v8/cand/${p.id}-${n}`);
    if (!existsSync(base + ".mp3")) {
      const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${V[p.voice]}?output_format=mp3_44100_128`, {
        method: "POST", headers: { "xi-api-key": needKey(), "Content-Type": "application/json" },
        body: JSON.stringify({ text: take.text, model_id: "eleven_v4", language_code: "bs", voice_settings: { stability: take.stability ?? 0.5, similarity_boost: 0.75, ...(take.speed ? { speed: take.speed } : {}) } }),
      });
      if (!r.ok) { console.log(`${p.id}-${n}: HTTP ${r.status} ${(await r.text()).slice(0, 300)}`); continue; }
      writeFileSync(base + ".mp3", Buffer.from(await r.arrayBuffer()));
    }
    if (!existsSync(base + ".json")) {
      const form = new FormData();
      form.append("model_id", "scribe_v1"); form.append("language_code", "bs"); form.append("timestamps_granularity", "word"); form.append("tag_audio_events", "true");
      form.append("file", new Blob([readFileSync(base + ".mp3")]), "a.mp3");
      const r = await fetch("https://api.elevenlabs.io/v1/speech-to-text", { method: "POST", headers: { "xi-api-key": needKey() }, body: form });
      const j = await r.json();
      writeFileSync(base + ".json", JSON.stringify({ text: j.text, events: (j.words || []).filter((w) => w.type === "audio_event"), words: (j.words || []).filter((w) => w.type === "word") }, null, 1));
    }
    const j = JSON.parse(readFileSync(base + ".json", "utf8"));
    const heard = j.words.map((w) => w.text).join(" ");
    const ok = fold(heard) === fold(p.say);
    const w = j.words; const span = w.length ? `${w[0].start.toFixed(2)}–${w[w.length - 1].end.toFixed(2)}` : "?";
    const ev = (j.events || []).map((e) => `${e.text}@${e.start.toFixed(2)}`).join(" ");
    console.log(`${ok ? "OK " : "XX "} ${p.id}-${n}  words ${span}s  "${heard}"${ev ? "  events: " + ev : ""}`);
  }
}
