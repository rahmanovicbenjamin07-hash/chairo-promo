# Na nulu · round 4 (owner's note on v9, 2026-12-24)

Owner, verbatim: > "dodji na nulu" and they should laugh, that is the only thing i notice for now, generate voices

Build ONLY the laugh and the voice change. Everything else in v9 is accepted: same words, shots, bubbles, jokes. No new ideas; recommend them. Read `handoffs/build-5.md`, `REVIEW.md` round 3 + v9, `NARACIJA.md`.

## 1. After "Dođi na nulu!" they laugh
- Edin and Tarik on the bench burst out laughing on Kenan's last word. The sound starts on "-lu", the straight cut to them comes right after his line. Shot about 0.9-1.1 s, two big faces, full-body laugh (as the "roar" in the call, but bigger: one slaps his knee or bends over, Edin points at Dino). Clock 17:00 readable if it fits, never wrong.
- First choice: Dino in the same frame by the door, stiff, furious, his quiff still perfect (his face next to two laughing ones is the joke), Haris beside him smiling, he doesn't know why they laugh. No head may cover another face. If that gets crowded or small: only the two on the bench, big.
- Kenan: a small pleased smile after his line, no laugh.
- The laughter goes on quieter under the chair shot and ends when the clipper starts. Dino in the chair stays as in v9.
- Sound: the real laughs already in the film (`dl/44884.mp3`, `dl/859265.mp3`), other passages than in the call so it isn't the same laugh twice, or another CC0 laugh from `assets/sfx/dl/`. Friends laughing at a lost bet, warm, not nasty.

## 2. ElevenLabs voices
The takes are DONE: `assets/vo-takes/raw/{dino,kenan,haris}-all.mp3` (texts in `prompts.json`; Dino = Dominik, Kenan = Ivan, Haris = Luka). Every line was word-right by large-v3 on the raw files. **Make no ElevenLabs call of any kind** (credits). If a take can't be used, say so in the report.
- Cut one wav + json per line with `tools/v4-cut.py`: copy it from `../promaha/tools/v4-cut.py` (same EQ, the owner's), new cut table. Line ids as in `episodes/na-nulu.js`. `cta` = the ready take: copy `../sjedi/assets/vo-takes/cta.{wav,json}` (same sentence, Ivan). `config.js`: `takes: { dir: "assets/vo-takes", tempo: {...} }` as in `../promaha/config.js`; `tools/build.mjs` already reads it. Keep the free voices in place so that removing `takes` brings them back.
- Silences in the raw files (s): dino 2.53-2.92, 6.22-6.44, 8.92-9.28, [~10.4 gdje si | laugh ~10.5-12.1 | "Znači" from ~12.12], 13.91-14.15, [~15.8-16.2], [auto? | Siguran? ~17.4], 18.19-18.47, 20.15-20.43, 21.27-21.53, 22.63-22.92 · kenan .75-1.16, 1.62-1.97, 3.09-3.49 · haris 1.40-1.78, 2.42-2.79, 3.32-3.64, 4.29-4.66, 5.52-5.70 (inside "Pet i tri! | Kasniš!"), 6.43-6.79, 8.29-8.44 (inside "ranije, | meni"). Keep about 50 ms before the first sound; don't cut a soft first or last consonant.
- Dino's own laugh is in his take ("Hahahahaha!", about 10.5-12.1): use it for his laughs in the call instead of the stranger's `dl/450528.mp3`, if it sounds like a laugh (level, no speech in it). Otherwise keep the old one and say so.
- Word starts: cues hang on words (`w("l1",7)`, `w("l2",2/4/7)`, `w("l4",3/4)`, `w("l6",1)`, `w("l10",2)`, `w("l18",3)` and others). Check each of these against the waveform, not only Whisper.
- Tempo: the pace of v9 is approved ("maybe speed it up a bit" → v9). Target 5.6-5.9 syll/s over the film, no line above about 6.8, tempo at most about 1.25. The wordless beats and gaps stay as in v9. Expected length about 44-45 s with the laugh. The mouth, nods and pointing follow the new words.
- The voices should sound like one room: phone filter on l7, glass on l9, "low" on l9b as before. Every line about equally loud, no line swallowed. Voice over effects ≥ 9 dB.

## Check and deliver
- `npm run build` → `npm run check` (0 errors) → look at the new laugh shot at 30 fps and full size, the retimed film at ≥ 5 fps, all cuts, the clock everywhere, every bubble (≥ 0.8 s; more than two words ≥ 0.95 s).
- Whisper large-v3 on the voice track per line AND on the final mix. A misheard word on a key line is a fault to fix (effect on top of it, cut, level), not a mishearing: "minut", "kasnio dva sata", "Dođi na nulu", "dva sata ranije". In v9 the cloth sound at `shrS` sat on "kasnio" and was lowered to -24.
- One render `renders/v10.mp4` → `node tools/final.mjs` → `v10-final.mp4` (target -14 LUFS, true peak ≤ -1). A second (v11) only for a real fault. Don't touch older renders.
- Update `SPEC.md` (voices, the laugh), `REVIEW.md` "Round 4" (line times, measured, NOT verified, weakest shots), header comment of `config.js`, `snaps/v10-contact.jpg`, `snaps/v10-cuts.jpg`, handoff `handoffs/build-6.md`.
