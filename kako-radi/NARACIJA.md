# Chairo — "Kako radi" · narration

<!-- The script, readable. config.js → vo[] is the machine copy: keep them identical. -->

Spoken BY THE SHOP to its clients ("kod nas"). Film: 37.9 s (≈ 34.6 s of voice + gaps, 0.4 s hold, 2.9 s silent end card; max 42 s).

**Voice (round 4): ElevenLabs Eleven v3, voice "Sarah"** (sharp, professional), **one prompt per sentence** with emotion tags,
3 takes each (`snimak/tts/prompts.json`, generator `tools/eleven-lines.mjs`; don't re-run it, it costs credits). `sNN.mp3` = the pick,
`sNN-tN.mp3` = the takes, word times by ElevenLabs Scribe in the `.json` next to each file (all 12 transcribe word-perfect).
Light clean-up only: high-pass 80 Hz + a mild 2:1 compressor, then every take is level-matched to −19 LUFS before the mix.

| # | id | take | prompt (tags not spoken) | Scene | Subtitle |
|---|----|------|--------------------------|-------|----------|
| 1 | v01 | s01 | [warmly] [confident] Ne moraš nas više zvati, ni čekati da odgovorimo na poruku. | the shop: the phone rings, nobody picks up → his unanswered message | yes (3 chunks) |
| 2 | v02 | s02 | [excited] Termine kod nas sad zakazuješ preko aplikacije Čero. | turn: the chat dissolves, "Chairo" builds | yes (2 chunks), spelled "Chairo" |
| 3 | v03a | s03 (to 0.78: no breath) | [playful] [curious] Prvi put? | the mirror with the QR card | yes |
| 4 | v03b | s04 (70 ms fade on the final "s") | [confident] Skeniraj ku-er kod u salonu i odmah si kod nas. | scan → "Je li ovo tvoj salon?" → Pridruži se → Početna | yes, "QR" |
| 5 | v04 | s05 (from 0.85: skips a stray sound) | [clear] [professional] Na Početnoj dodirni Zakaži termin. | Početna → Zakaži termin | no (the app talks) |
| 6–8 | v05a / v05b / v05c | s06, ONE take cut at Sarah's own pauses (1.45 / 2.37 s, in −70 dB silence) | [upbeat] Odaberi frizera... uslugu... dan i vrijeme. | 1/3 Kenan · 2/3 Fade + brada · 3/3 Pet 11., 17:30 | no |
| 9 | v06a | s07 | [satisfied] I to je to. | the full sentence on 3/3 → tap Zakaži · 20 KM | no |
| 10 | v06b | s08 (to 1.22: no end click) | [excited] Zakazano! | Zakazano: the check pops, the stripe runs over "Zakazano" on the word | no |
| 11 | v07 | **s09-t3** (take 1 stops mid-"k") | [reassuring] Uveče prije termina stiže ti podsjetnik. | lock screen, Četvrtak 10. decembar 18:00: "Sutra imaš termin" | no |
| 12 | v08a | s10 | [playful] Ne stižeš? | the unlock | no |
| 13 | v08b | s11 (70 ms fade on the final "š") | [calm] [professional] U Terminima ga pomjeriš ili otkažeš. | Termini → Pomjeri / Otkaži | no |
| 14 | v09 | s12 | [warmly] [cheerful] Vidimo se u stolici. | the shop: Mirza in Kenan's chair | yes |
| — | end | — | — | end card, no voice: Chairo · Brko Barber · Ferhadija 12 · Zakaži za par sekundi · chairo.app | — |

Wording: identical to the brief. Sarah's takes: s04 and s11 end mid-fricative in all three takes (the file stops while the "s" / "š"
still sounds), so those two get a 70 ms fade-out instead of a hard stop.

Pronunciation: "Chairo" is read **"Čero"** (prompt + `say`), shown "Chairo" (`cap`). "QR" is prompted "ku-er"; Scribe hears "QR".

## Another shop
`config.js → shop: { name, address }`, then `npm run build` and render. The voice never says the shop's name.

## Recording it yourself (alternative to Sarah)
1. Quiet room (a wardrobe or a car works), phone 20 cm from your mouth, Voice Memos.
2. One take, the whole script, top to bottom, ~0.5 s between lines. Don't stop on a mistake: start again.
3. Save as `snimak/naracija.m4a`, then README → "Voiceover → C" (the picture re-times itself).
