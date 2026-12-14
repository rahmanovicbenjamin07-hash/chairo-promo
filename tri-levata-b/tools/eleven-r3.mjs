#!/usr/bin/env node
/* tri-levata-b round 3 (copied from jaran-bez-reda/tools/eleven-r5.mjs): every spoken role on ElevenLabs eleven_v4 (ported from telefon-otkaz/tools/eleven-v8.mjs), one request per take,
   3–4 candidate takes per line, every take transcribed back with Scribe (scribe_v1, word times, audio events).
     node tools/eleven-r5.mjs <prompts.json> <outdir> [lineId ...]   → <outdir>/<id>-<n>.mp3 + .json (Scribe words) + a report line
   prompts.json = [{ id, voice, say (the spoken words, for the check), takes: [{ text (with v4 audio tags), stability, speed }] }]
   Characters sent are added to <outdir>/chars.log. Output mp3_44100_128 (the account max). */
import { writeFileSync, existsSync, readFileSync, appendFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { needKey } from "./env.mjs";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const V = { tyler: "GyIXYY876myKNtA1j8NI", david: "DduhIyyKkOosbP8VefhP", davor: "kpx2bGcCm6NK1UJ5jxMH", ivan: "jJ1MUnCKtrOI23TlUUHc", slobodan: "adxhr4Ei7ASJ3Cz7fxwX", mihael: "jVBTQrP67HZEE22UqQGF",
  adnan: "FXFcxnjikw0naYO1PPrU", dominik: "5yVJCbHWDunWzfyT4PLW", martin: "CgDf4YS1Sotf0h6n2vtV", markoD: "peXmQaCErbfrWCM5FqjH" };
// NEVER Marko ocaele7kOTNS1wQzhbSM (echo room, telefon-otkaz round 7)
const [pf, od, ...only] = process.argv.slice(2);
const P = JSON.parse(readFileSync(path.resolve(ROOT, pf), "utf8")), OUT = path.resolve(ROOT, od);
mkdirSync(OUT, { recursive: true });
const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
for (const p of P) {
  if (only.length && !only.includes(p.id)) continue;
  for (const [n0, take] of p.takes.entries()) {
    const n = n0 + 1, base = path.join(OUT, `${p.id}-${n}`), voice = take.voice || p.voice;
    if (!V[voice]) throw new Error(`unknown voice ${voice}`);
    if (!existsSync(base + ".mp3")) {
      const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${V[voice]}?output_format=mp3_44100_128`, {
        method: "POST", headers: { "xi-api-key": needKey(), "Content-Type": "application/json" },
        body: JSON.stringify({ text: take.text, model_id: "eleven_v4", language_code: p.lang || "bs", voice_settings: { stability: take.stability ?? 0.5, similarity_boost: 0.75, ...(take.speed ? { speed: take.speed } : {}) } }),
      });
      if (!r.ok) { console.log(`${p.id}-${n}: HTTP ${r.status} ${(await r.text()).slice(0, 300)}`); continue; }
      writeFileSync(base + ".mp3", Buffer.from(await r.arrayBuffer()));
      appendFileSync(path.join(OUT, "chars.log"), `${p.id}-${n}\t${voice}\t${take.text.length}\t${take.text}\n`);
    }
    if (!existsSync(base + ".json")) {
      const form = new FormData();
      form.append("model_id", "scribe_v1"); form.append("language_code", p.lang === "en" ? "en" : "bs"); form.append("timestamps_granularity", "word"); form.append("tag_audio_events", "true");
      form.append("file", new Blob([readFileSync(base + ".mp3")]), "a.mp3");
      const r = await fetch("https://api.elevenlabs.io/v1/speech-to-text", { method: "POST", headers: { "xi-api-key": needKey() }, body: form });
      const j = await r.json();
      writeFileSync(base + ".json", JSON.stringify({ voice, text: j.text, events: (j.words || []).filter((w) => w.type === "audio_event"), words: (j.words || []).filter((w) => w.type === "word") }, null, 1));
    }
    const j = JSON.parse(readFileSync(base + ".json", "utf8"));
    const heard = j.words.map((w) => w.text).join(" ");
    const ok = fold(heard) === fold(p.say);
    const w = j.words; const span = w.length ? `${w[0].start.toFixed(2)}–${w[w.length - 1].end.toFixed(2)}` : "?";
    const ev = (j.events || []).map((e) => `${e.text}@${e.start.toFixed(2)}`).join(" ");
    console.log(`${ok ? "OK " : "XX "} ${p.id}-${n} ${voice.padEnd(8)} words ${span}s  "${heard}"${ev ? "  events: " + ev : ""}`);
  }
}
