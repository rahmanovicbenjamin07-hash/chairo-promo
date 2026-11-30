#!/usr/bin/env node
/* One ElevenLabs v3 take per SENTENCE, emotion via [tags], several takes each, best one picked automatically.

     node tools/eleven-lines.mjs            generate missing takes, transcribe, pick → snimak/tts/<id>.mp3 + <id>.json
     node tools/eleven-lines.mjs s04 s06    redo only these sentences (their old takes are deleted first)

   Prompts live in snimak/tts/prompts.json. Every take is transcribed with Scribe (word times) and scored:
   letters matching the prompt's words (tags removed), then no long dead pause inside the take, then the
   speaking rate closest to the median of the takes (no rushed or dragged outlier). The winner is copied to
   <id>.mp3, its word times to <id>.json (the format tools/build.mjs reads for voice.provider "recording").
   All takes stay as <id>-t<n>.mp3 / .json so a different one can be chosen by hand: copy it over <id>.mp3/.json. */
import { readFileSync, writeFileSync, existsSync, copyFileSync, unlinkSync, readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { needKey } from "./env.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.join(ROOT, "snimak", "tts");
const cfg = JSON.parse(readFileSync(path.join(DIR, "prompts.json"), "utf8"));
const only = process.argv.slice(2);
const key = needKey();

const plain = (s) => s.replace(/\[[^\]]*\]/g, " ").replace(/ku-er/gi, "qr").replace(/\.\.\./g, ",");
// diacritics are kept on purpose: "Cero" (ts) vs "Čero" (ch) is a real mispronunciation of Chairo
const letters = (s) => s.toLowerCase().replace(/[^a-zčćšžđ]/g, "").replace(/kuer|qr/g, "qr").replace(/chairo/g, "čero");
// the sentence's melody: a statement heard as a question (or the reverse) means the intonation went wrong
const endMark = (s) => (s.trim().match(/[.?!]["“”„]*$/) || ["."])[0][0];
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

async function tts(text, file) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${cfg.voice}?output_format=mp3_44100_128`, {
    method: "POST", headers: { "xi-api-key": key, "Content-Type": "application/json" },
    body: JSON.stringify({ text, model_id: cfg.model, language_code: cfg.language, voice_settings: cfg.settings }),
  });
  if (!r.ok) throw new Error(`TTS ${r.status}: ${(await r.text()).slice(0, 300)}`);
  writeFileSync(file, Buffer.from(await r.arrayBuffer()));
}
async function stt(file) {
  const form = new FormData();
  form.append("model_id", "scribe_v1"); form.append("language_code", "bs");
  form.append("timestamps_granularity", "word"); form.append("tag_audio_events", "false");
  form.append("file", new Blob([readFileSync(file)]), path.basename(file));
  const r = await fetch("https://api.elevenlabs.io/v1/speech-to-text", { method: "POST", headers: { "xi-api-key": key }, body: form });
  const j = await r.json();
  if (!r.ok) throw new Error(`STT ${r.status}: ${JSON.stringify(j).slice(0, 300)}`);
  return j.words.filter((w) => w.type === "word");
}

const report = [];
for (const line of cfg.lines) {
  if (only.length && !only.includes(line.id)) continue;
  if (only.length) for (const f of readdirSync(DIR)) if (f.startsWith(`${line.id}-t`)) unlinkSync(path.join(DIR, f));
  const want = letters(plain(line.prompt));
  const takes = [];
  for (let n = 1; n <= cfg.takes; n++) {
    const mp3 = path.join(DIR, `${line.id}-t${n}.mp3`), js = mp3.replace(/\.mp3$/, ".json");
    if (!existsSync(mp3)) await tts(line.prompt, mp3);
    let words;
    if (existsSync(js)) words = JSON.parse(readFileSync(js, "utf8")).words;
    else { words = await stt(mp3); writeFileSync(js, JSON.stringify({ words }, null, 1)); }
    const heard = words.map((w) => w.text).join(" ");
    const err = lev(want, letters(heard)) / Math.max(1, want.length);
    const span = words.length ? words.at(-1).end - words[0].start : 99;
    let gapMax = 0; for (let i = 1; i < words.length; i++) gapMax = Math.max(gapMax, words[i].start - words[i - 1].end);
    const wantQ = endMark(plain(line.prompt)) === "?", heardQ = endMark(heard) === "?";
    // a take whose last 50 ms is still loud was cut off mid-sound (v3 sometimes stops inside a final "s"/"š")
    const tailDb = Number((spawnSync("ffmpeg", ["-hide_banner", "-sseof", "-0.05", "-i", mp3, "-af", "astats", "-f", "null", "-"], { encoding: "utf8" })
      .stderr.match(/RMS level dB:\s*(-?[\d.]+|-inf)/) || [0, "-99"])[1].replace("-inf", "-99"));
    takes.push({ n, mp3, js, heard, err, rate: want.length / span, span, gapMax, tune: wantQ === heardQ ? 0 : 1, cut: tailDb > -40 ? 1 : 0, tailDb });
  }
  const rates = takes.map((t) => t.rate).sort((a, b) => a - b), med = rates[Math.floor(rates.length / 2)];
  // dots in a prompt ("frizera... uslugu...") ask for pauses on purpose, so a long gap only counts against plain sentences
  const pauseOk = /\.\.\./.test(line.prompt) ? 1.2 : 0.6;
  const score = (t) => t.err * 10 + t.tune * 2 + t.cut * 2 + (t.gapMax > pauseOk ? 1 : 0) + Math.abs(t.rate - med) / med;
  takes.sort((a, b) => score(a) - score(b));
  const best = takes[0];
  copyFileSync(best.mp3, path.join(DIR, `${line.id}.mp3`));
  copyFileSync(best.js, path.join(DIR, `${line.id}.json`));
  report.push({ id: line.id, for: line.for, pick: `t${best.n}`, err: +best.err.toFixed(3), span: +best.span.toFixed(2), heard: best.heard,
    others: takes.slice(1).map((t) => `t${t.n} err ${t.err.toFixed(2)} ${t.span.toFixed(2)}s`).join(" | ") });
  console.log(`${line.id} (${line.for}) → t${best.n}  err ${best.err.toFixed(3)}  ${best.span.toFixed(2)} s  tail ${best.tailDb.toFixed(0)} dB  "${best.heard}"`);
}
if (!only.length) writeFileSync(path.join(DIR, "picks.json"), JSON.stringify(report, null, 1));
