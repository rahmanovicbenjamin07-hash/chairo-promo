# Chairo — Stalni termin (narration)

Length: 38.7 s (34.7 s of voice and pauses, plus a 4 s silent end card). No background music — voice and sound effects only.

Current voice: a stand-in, Microsoft's free Bosnian neural voice "Vesna" (edge-tts, +12% speed).
It will be replaced by your own recording.

## Script (one line = one take; read "17:30" as "pola šest")

| # | Scene | Text |
|---|-------|------|
| 1 | Shop, wall calendar | Zamisli da si frizer. |
| 2 | Red circles on every second Friday, 17:30, scissors | Dino dolazi svake dvije sedmice. Isti dan, isto vrijeme, isto šišanje. |
| 3 | The same chat, over and over | I svaki put — ista poruka. |
| 4 | Kenan, chats popping up around him, "20" | A nije samo Dino. Takvih je dvadeset. |
| 5 | More chats, Kenan sighs | Pišeš isto… opet i opet. |
| 6 | A repeat arrow sweeps the frame dark | Ako ti se ovo dešava… |
| 7 | (shown as "Chairo je tu da pomogne.") | Chairo je tu da pomogne. (say "Čero") |
| 8 | Kenan's phone: Stalni termin → Dino | Dinu napraviš stalni termin… |
| 9 | Pet 13. · 17:30, "2" (every 2 weeks), Pošalji Dinu | petkom u pola šest, svake dvije sedmice. |
| 10 | The phone turns over: Dino's side, Prihvati | On prihvati jednim dodirom… |
| 11 | Dino's Termini: the Fridays fill in | …i svaki sljedeći termin je već zakazan. |
| 12 | Shop again, the calendar filled in, Kenan with a coffee | Manje dopisivanja. Više vremena za tebe. |
| — | End card (no voice) | Chairo · Šišaj. Ne dopisuj se. · chairo.app |

Note: the app repeats a regular appointment every 1–12 **weeks** (not days), so the script says
"svake dvije sedmice". The barber makes it; the client accepts it in Obavijesti.

To change a line: edit `vo[]` in `config.js`, run `node tools/build.mjs` (only changed lines are
re-spoken), then render again. Picture and sound follow the new timing automatically.
