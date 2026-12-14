#!/usr/bin/env node
/* 2026-12-09: word times for the two Slovenian Sara takes (snimak/sl/ali.wav, inas.wav). Parakeet's Slovenian comes out garbled
   (Cyrillic, English look-alikes), which the build's letter matcher can't use. So each sentence is laid out by hand: the chunk
   edges are the measured silences (ffmpeg silencedetect −40 dB) and the clearly heard Parakeet words (snimak/sl/<take>.parakeet.json,
   80 ms grid); inside a chunk the words are spread by letter count. Output: snimak/sl/<take>.json (Scribe-style words).
     node tools/sl-words.mjs */
import { writeFileSync } from "node:fs";

const TAKES = {
  ali: [
    [["Ni več treba", 0.08, 0.84], ["klicati", 0.88, 1.46], ["ali", 1.5, 1.7], ["čakati,", 1.74, 2.26], ["da odgovorimo", 2.3, 2.98], ["na sporočilo.", 3.02, 3.77]],
    [["Termine", 4.15, 4.6], ["pri", 4.64, 4.88], ["Ali Fejds", 4.92, 5.74], ["zdaj", 5.92, 6.16], ["rezerviraš", 6.2, 6.8], ["v", 6.84, 6.92], ["aplikaciji", 6.96, 7.48], ["Čeiro.", 7.5, 7.96]],
    [["Prvič?", 8.3, 8.82]],
    [["Vpiši", 9.1, 9.5], ["našo", 9.52, 9.8], ["kodo", 9.84, 10.27], ["in že si pri nas.", 10.44, 11.55]],
    [["Pritisni", 11.88, 12.43], ["Zakaži", 12.53, 13.0], ["termin.", 13.04, 13.55]],
    [["Izberi", 13.89, 14.28], ["frizerja,", 14.3, 14.98], ["storitev", 15.02, 15.58], ["in", 15.6, 15.78], ["uro.", 15.82, 16.14]],
    [["In to je vse.", 16.46, 17.33]],
    [["Rezervirano.", 17.64, 18.48]],
    [["Zvečer pred terminom dobiš", 18.86, 20.44], ["opomnik.", 20.46, 20.9]],
    [["Ne moreš priti?", 21.25, 22.13]],
    [["Prestavi", 22.46, 23.06], ["ali", 23.08, 23.3], ["odpovej", 23.32, 23.94], ["ga v", 23.96, 24.04], ["Terminih.", 24.04, 24.55]],
    [["Nimaš aplikacije?", 24.93, 25.94], ["Rezerviraj kar prek naše", 26.3, 27.6], ["povezave.", 27.64, 28.16]],
    [["Se vidimo", 28.53, 28.96], ["na", 29.0, 29.16], ["stolu!", 29.18, 29.65]],
  ],
  inas: [
    [["Ni več treba", 0.08, 0.8], ["klicati", 0.82, 1.42], ["ali", 1.44, 1.66], ["čakati,", 1.7, 2.18], ["da odgovorimo", 2.2, 2.8], ["na sporočilo.", 2.84, 3.59]],
    [["Termine", 3.95, 4.38], ["pri", 4.46, 4.62], ["Inas", 4.65, 4.98], ["zdaj", 4.98, 5.25], ["rezerviraš", 5.27, 5.94], ["v", 5.96, 6.04], ["aplikaciji", 6.08, 6.78], ["Čeiro.", 6.8, 7.23]],
    [["Prvič?", 7.62, 8.12]],
    [["Vpiši", 8.43, 8.82], ["našo", 8.84, 9.14], ["kodo", 9.16, 9.54], ["in že si pri nas.", 9.78, 10.9]],
    [["Pritisni", 11.2, 11.86], ["Zakaži", 11.88, 12.32], ["termin.", 12.36, 12.78]],
    [["Izberi", 13.12, 13.44], ["frizerja,", 13.48, 14.26], ["storitev", 14.3, 14.8], ["in", 14.92, 15.12], ["uro.", 15.16, 15.48]],
    [["In to je vse.", 15.79, 16.7]],
    [["Rezervirano.", 16.98, 17.89]],
    [["Zvečer pred terminom dobiš", 18.18, 19.7], ["opomnik.", 19.72, 20.18]],
    [["Ne moreš priti?", 20.49, 21.34]],
    [["Prestavi", 21.68, 22.2], ["ali", 22.24, 22.44], ["odpovej", 22.48, 23.0], ["ga v", 23.02, 23.14], ["Terminih.", 23.16, 23.68]],
    [["Nimaš aplikacije?", 24.04, 25.04], ["Rezerviraj kar prek naše", 25.46, 26.72], ["povezave.", 26.76, 27.32]],
    [["Se vidimo", 27.68, 28.14], ["na", 28.26, 28.42], ["stolu!", 28.44, 28.76]],
  ],
};

const letters = (w) => (w.match(/\p{L}/gu) || []).length;
for (const [take, lines] of Object.entries(TAKES)) {
  const words = [];
  for (const line of lines) for (const [text, a, b] of line) {
    const ws = text.split(/\s+/), gap = 0.03, n = ws.length, total = ws.reduce((s, w) => s + letters(w) + 1, 0);
    let t = a;
    ws.forEach((w, i) => {
      const d = ((letters(w) + 1) / total) * (b - a);
      words.push({ text: w, start: +t.toFixed(3), end: +(i === n - 1 ? b : t + d - gap).toFixed(3), type: "word" });
      t += d;
    });
  }
  writeFileSync(`snimak/sl/${take}.json`, JSON.stringify({ text: words.map((w) => w.text).join(" "), words }, null, 1));
  console.log(`snimak/sl/${take}.json · ${words.length} words`);
}
