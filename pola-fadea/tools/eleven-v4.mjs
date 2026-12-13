#!/usr/bin/env node
/* Round 4: ElevenLabs eleven_v4 takes (with audio tags), each read back with Scribe.
     node tools/eleven-v4.mjs <prompts.json> [id ...]
   prompts.json = [{ id, say, takes: [{ name, voice, text, stability }] }]; say = the words that should be heard (speak spelling).
   Writes assets/vo/candidates/el/<id>/<name>.mp3 + .align.json (/with-timestamps character alignment, tags included)
   + .scribe.json (Scribe words) and prints a report line per take. Existing files are not re-made. */
import { writeFileSync, existsSync, readFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { needKey } from "./env.mjs";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const VOICES = {
  ivan: "jJ1MUnCKtrOI23TlUUHc", mihael: "jVBTQrP67HZEE22UqQGF", ownnar: "4vkn1E85GfXGoH86xgU7", markoE: "ErUfHRm63bBA07FTUPZG",
  davor: "kpx2bGcCm6NK1UJ5jxMH", martin: "CgDf4YS1Sotf0h6n2vtV", dominik: "5yVJCbHWDunWzfyT4PLW", luka: "olecVpv03asgm9w2Vs6l",
  marko: "ocaele7kOTNS1wQzhbSM", markoD: "peXmQaCErbfrWCM5FqjH", adnan: "FXFcxnjikw0naYO1PPrU",
  katie: "m4hBEimiy2ffkQ0hHMVD",
};
const [pf, ...only] = process.argv.slice(2);
const P = JSON.parse(readFileSync(path.resolve(pf), "utf8"));
const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/\[[^\]]*\]/g, " ").replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
for (const p of P) {
  if (only.length && !only.includes(p.id)) continue;
  const dir = path.join(ROOT, "assets/vo/candidates/el", p.id); mkdirSync(dir, { recursive: true });
  for (const take of p.takes) {
    const base = path.join(dir, take.name);
    if (!existsSync(base + ".mp3")) {
      const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICES[take.voice]}/with-timestamps?output_format=mp3_44100_128`, {
        method: "POST", headers: { "xi-api-key": needKey(), "Content-Type": "application/json" },
        body: JSON.stringify({ text: take.text, model_id: "eleven_v4", language_code: "bs", voice_settings: { stability: take.stability ?? 0.5, similarity_boost: 0.75, ...(take.style != null ? { style: take.style } : {}) } }),
      });
      const j = await r.json().catch(() => ({}));
      if (!j.audio_base64) { console.log(`${p.id}/${take.name}: HTTP ${r.status} ${JSON.stringify(j).slice(0, 300)}`); continue; }
      writeFileSync(base + ".mp3", Buffer.from(j.audio_base64, "base64"));
      writeFileSync(base + ".align.json", JSON.stringify({ text: take.text, voice: take.voice, voice_id: VOICES[take.voice], stability: take.stability ?? 0.5, alignment: j.alignment }));
    }
    if (!existsSync(base + ".scribe.json")) {
      const form = new FormData();
      form.append("model_id", "scribe_v1"); form.append("language_code", "bs"); form.append("timestamps_granularity", "word"); form.append("tag_audio_events", "true");
      form.append("file", new Blob([readFileSync(base + ".mp3")]), "a.mp3");
      const r = await fetch("https://api.elevenlabs.io/v1/speech-to-text", { method: "POST", headers: { "xi-api-key": needKey() }, body: form });
      const j = await r.json();
      writeFileSync(base + ".scribe.json", JSON.stringify({ text: j.text, events: (j.words || []).filter((w) => w.type === "audio_event"), words: (j.words || []).filter((w) => w.type === "word") }, null, 1));
    }
    const s = JSON.parse(readFileSync(base + ".scribe.json", "utf8"));
    const heard = s.words.map((w) => w.text).join(" ");
    const ok = fold(heard) === fold(p.say);
    const w = s.words, span = w.length ? `${w[0].start.toFixed(2)}–${w[w.length - 1].end.toFixed(2)}` : "?";
    const ev = (s.events || []).map((e) => `${e.text}@${e.start.toFixed(2)}`).join(" ");
    console.log(`${ok ? "OK" : "XX"} ${p.id}/${take.name.padEnd(16)} ${span.padEnd(10)} "${heard}"${ev ? "  ev: " + ev : ""}`);
  }
}
