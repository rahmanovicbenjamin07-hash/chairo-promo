# Chairo — "Sletiš s mora" · narration

Script as built (config.js → vo[] is the machine copy; keep identical).
**Voice (v12): every voice is ElevenLabs v3.** Narrator = **ElevenLabs v3, Katie** (same as poziv), one file per line in `snimak/tts/` (prompts in TTS-PROMPTS.md), sped ×1.08 (atempo, pitch kept), word times from ElevenLabs Scribe. v01, v04 and v06 are one take each, cut at the take's own pauses (v01a/b, v04a/b/c, v06a/b) and played straight through. v02's opening [sighs] is skipped. **Clients q1–q5** (v12) = the owner's ElevenLabs v3 takes `snimak/tts/q1–q5.mp3` (Scribe words `qN.json`), trimmed to their speech, sped ×1.1, v6 mix (q1 lead, q2/q3 medium, q4/q5 quiet + wide + low-passed). **CTA** (v12) = the shared component `lib/cta.js`: `ctaAsk` / `ctaLine` = Katie's takes in `assets/vo/cta/` (the same files as v11's v07/v08), ×1.08.
Length (v12): voice 0.00–28.57 s, brand close at 30.00 s, **film 33.35 s**.

| # | id | Who | Scene | Text (exactly as spoken) | Starts | Subtitle? |
|---|----|-----|-------|--------------------------|--------|-----------|
| 1 | v01a | NAR | frame 0: beach, Kenan on the lounger, phone lying flat on the towel; big type "FRIZER NA MORU." already up | Frizer na moru. | 0.00 | no (big type = the words) |
| 2 | v01b | NAR | "A KLIJENTI" slams in, then "OPET ZOVU." on "opet"; the phone lights up with the call and buzzes | A klijenti opet zovu. | 1.44 | no (big type = the words) |
| — | — | — | the hook finishes → camera pushes into the phone as it lifts off the towel → match cut → pull out from the phone at stressed Kenan's ear (2.84–3.8 s) | — | — | — |
| 3 | q1 | client (EL v3) | message bubble | Kenane, ima li šta u petak? | 3.72 | no |
| 4 | q2 | client (EL v3) | call card "Senad" | Jesi li otvoren u subotu? | 4.38 | no |
| 5 | q3 | client (EL v3) | message bubble | Možeš li me ubaciti sutra? | 4.76 | no |
| 6 | q4 | client (EL v3) | call card "Edin" | Brate, kad se vraćaš? | 5.16 | no |
| 7 | q5 | client (EL v3) | message bubble | Ima li termin za bradu? | 5.38 | no |
| 8 | v02 | NAR | cuts through; sunset, still on the phone | Pola godišnjeg potrošiš na dogovaranje termina. | 6.63 | yes |
| 9 | v03 | NAR | split frame (top relaxed + two pushes float big above the towel phone, bottom stressed), no labels | Ili se odmaraš, a Chairo zakazuje za tebe. | 9.38 | yes |
| 10 | v04a | NAR | top takes the frame, camera cranes over the towel phone (top-down), push 3 | Novi termin. | 12.49 | no (app) |
| 11 | v04b | NAR | push 4, the stack grows | I opet. | 13.70 | no (app) |
| 12 | v04c | NAR | push 5, then the dive into the dark screen | I opet. | 14.75 | no (app) |
| 13 | v05a | NAR | vertical 3-panel split (Mirza in a café, Adnan on the bus, Dino on his couch) slides in panel by panel; one panel per word (Mirza "Klijenti", Adnan "zakažu", Dino "sami"), a "Zakazano" card pops next to each as it lands; subtitle on the middle panel; wipe up to the beach as soon as the line ends | Klijenti zakažu sami. | 15.92 | yes (box on the middle panel) |
| 14 | v05b | NAR | Kenan asleep under a hat, phone lights up unanswered on the towel | Ti ne podigneš ni slušalicu. | 17.74 | yes (lower, on the sand) |
| 15 | v06a | NAR | the shop: Kenan walks in through the door toward us, tanned, shades on his head | Vratiš se odmoran. | 19.75 | yes |
| 16 | v06b | NAR | full Raspored, week strip flips Pon–Sub, all full | A sedmica već puna. | 21.51 | no (app) |
| 17 | ctaAsk | NAR (lib/cta.js) | CTA: kicker "Besplatno / za tvoj salon" | Hoćeš li je za svoj salon? | 23.37 | no |
| 18 | ctaLine | NAR (lib/cta.js) | comment pill → big FRIZER → comment stream | Napiši frizer u komentar… i dobij je besplatno! | 25.02 | no |
| — | — | — | LAST: chair draws, "Chairo", two lines, chairo.app (brand at 30.00 s) | *Termini idu i kad ti odmaraš. / Chairo zakazuje za tebe.* | — | — |

Hook, v04, v05, v06 are split into short lines (one cue per beat). On-screen hook type is the spoken words, word for word.
Push bodies (app format): Edin: Brada, čet 22.10. u 16:30 · Mirza: Fade, pet 23.10. u 17:00 · Senad: Klasično, pet 23.10. u 18:00 · Adnan: Fade + brada, sub 24.10. u 10:30 · Dino: Fade, sub 24.10. u 11:30.
Client "Zakazano" cards (v4): Mirza — Fade, pet 23.10. u 17:00 · Adnan — Fade + brada, sub 24.10. u 10:30 · Dino — Fade, sub 24.10. u 11:30.
