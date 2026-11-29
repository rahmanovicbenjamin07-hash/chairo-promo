# Chairo — "Kako radi" · narration

<!-- The script, readable. config.js → vo[] is the machine copy: keep them identical. -->

Spoken BY THE SHOP to its clients ("kod nas"). Film: 36.3 s (round 2: ~33.4 s of voice + gaps, 2.9 s silent end card; max 42 s).
Voice now: stand-in, edge-tts **"Goran"** (`bs-BA-GoranNeural`, rate +10 %). Final: your own recording (README §4 C).

| # | id | Scene | Text (exactly as spoken) | Subtitle |
|---|----|-------|--------------------------|----------|
| 1 | v01 | the shop: the phone rings, nobody picks up → his unanswered message | Ne moraš nas više zvati, ni čekati da odgovorimo na poruku. | yes (3 chunks) |
| 2 | v02 | turn: the chat dissolves, "Chairo" builds | Termine kod nas sad zakazuješ preko aplikacije Čero. | yes (2 chunks), spelled "Chairo" |
| 3 | v03a | the mirror with the QR card | Prvi put? | yes |
| 4 | v03b | scan → "Je li ovo tvoj salon?" → Pridruži se → Početna | Skeniraj ku-er kod u salonu i odmah si kod nas. | yes, spelled "QR" |
| 5 | v04 | Početna → Zakaži termin | Na Početnoj dodirni Zakaži termin. | no (the app talks) |
| 6 | v05a | 1/3 Frizer: Kenan | Odaberi frizera, | no |
| 7 | v05b | 2/3 Usluga: Fade + brada | uslugu, | no |
| 8 | v05c | 3/3 Vrijeme: Pet 11., 17:30 | dan i vrijeme. | no |
| 9 | v06 | Zakazano | I to je to. Zakazano. | no |
| 10 | v07 | lock screen, Četvrtak 10. decembar 18:00: "Sutra imaš termin" | Uveče prije termina stiže ti podsjetnik. | no |
| 11 | v08a | | Ne stižeš? | no |
| 12 | v08b | Termini → Pomjeri / Otkaži | U Terminima ga pomjeriš ili otkažeš. | no |
| 13 | v09 | the shop: Mirza sits down in Kenan's chair | Vidimo se u stolici. | yes |
| — | end | end card, no voice | Chairo · Brko Barber · Ferhadija 12 · Zakaži za par sekundi · chairo.app | — |

Wording: identical to the brief. Only the way the lines are cut changed (v03, v05, v08 split at "?" / commas, no words changed):
edge-tts leaves a fixed ~1.3 s pause after every "?", and the booking picks need their own moment on screen.

Pronunciation: "Chairo" is read **"Čero"** (`say`), shown "Chairo" (`cap`). "QR" is read **"ku-er"** (edge-tts swallowed "QR" in 0.16 s).

## Another shop
`config.js → shop: { name, address }`, then `npm run build` and render. The voice never says the shop's name.

## Recording it yourself
1. Quiet room (a wardrobe or a car works), phone 20 cm from your mouth, Voice Memos.
2. One take, the whole script, top to bottom, ~0.5 s between lines. Don't stop on a mistake: start again.
3. Save as `snimak/naracija.m4a`, then README → "Voiceover → C" (the picture re-times itself).
