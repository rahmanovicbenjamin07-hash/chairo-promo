#!/usr/bin/env node
/* dolazim-27 r8: hand word starts for the "27." lines (Whisper writes the number as digits, so the picker can't map
   "dvadeset sedmog" and mis-times the words around it). Starts set from the 20 ms envelope (all / >3.5 kHz / <1 kHz):
   the s of "dvadeset"/"sedmog" shows as a hi-only band, the d-closure of "sedmog" as a low-band dip, the č as hi after a gap.
   Each word ends where the next starts; the last ends at the take's span end. Kept by tools/v4-pick.mjs (entries with a `note`).
     node tools/fix-words.mjs   (after v4-pick) */
import { readFileSync, writeFileSync } from "node:fs";
const F = new URL("../assets/vo-takes/words.json", import.meta.url), W = JSON.parse(readFileSync(F, "utf8"));
const FIX = {
  f1: [0.04, 0.6, 1.16, 1.5, 2.15, 2.38, 2.49],   // Brate dolazim dvadeset sedmog čuvaj mi termin
  h1: [0.07, 0.58, 1.24, 1.56],                   // Dolazim dvadeset sedmog brate (brate trails off, quiet)
  e1: [0.06, 0.62, 1.22, 1.62],                   // Brate dvadeset sedmi čuvaj
  d1: [0.18, 0.26, 0.44, 0.96],                   // I ja dvadeset sedmog
};
for (const [id, st] of Object.entries(FIX)) {
  const e = W[id], w = e.words; if (w.length !== st.length) throw new Error(`${id}: ${w.length} words, ${st.length} starts`);
  w.forEach((x, i) => { x.start = st[i]; x.end = i + 1 < w.length ? st[i + 1] : e.span[1]; });
  e.note = "r8: Whisper wrote 27. as digits; word starts set by hand from the envelope (tools/fix-words.mjs)";
  console.log(id, w.map((x) => `${x.text}@${x.start}`).join(" "));
}
writeFileSync(F, JSON.stringify(W, null, 1));
