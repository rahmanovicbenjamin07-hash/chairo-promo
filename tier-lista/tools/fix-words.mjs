/* anketa v5: word starts set by hand from the envelope / spectrogram where Whisper is off. Run after tools/v4-pick.mjs */
import { readFileSync, writeFileSync } from "node:fs";
const F = { l2: { Samo: 0.04, mu: 0.37, "pišem": 0.5 }, l4: { Odgovaram: 1.23 }, l6: { Uvijek: 1.17 }, l8: { Zove: 1.22 }, l13: { "Stojećih": 0.75 }, l15: { Petak: 1.04, pet: 1.72, sati: 1.95 }, l17: { Zakazano: 0.92 }, l20: { A: 0.25, on: 0.7, se: 0.87, sam: 1.02, upisao: 1.42 }, cta: { i: 1.78, "šaljemo": 1.88 } };
const f = "assets/vo-takes/words.json", J = JSON.parse(readFileSync(f, "utf8"));
for (const id in F) { J[id].fix = F[id]; J[id].note = "word starts by hand (envelope)"; }   // the build applies `fix`; `words` itself is rewritten by it
writeFileSync(f, JSON.stringify(J, null, 1));
