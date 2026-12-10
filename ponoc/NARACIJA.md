# Chairo — "Ponoć" · narration

The script, readable. `config.js → vo[]` is the machine copy: keep them identical.
Approved by the owner 2026-12-09 (with the suggested fixes: moonlit-readable first frame, the wife as a flat illustrated figure in the poziv look, no client reminder push).
Round 3 (owner): the intro is three lines back to back (v01, v02a, v02b; "a opet", not "i opet"); the call lines (v03–v07) run 0.1–0.25 s apart.

Target: ≈25 s story + FRIZER CTA (≤ 40 s). Round 5: the CTA is the narrator's own voice (no shared cta-comment take, no logo close). Round 6: v11 → v11a + v11b (≈0.15 s apart), cta1 → ctaQ + ctaC (the owner's new wording, ≈0.15 s apart). Round 7: v09 is one sentence ("…, dok ti spavaš."); ctaQ starts the outro (≈0.4 s after v11b). Round 12 (owner): v11b "Tvoj telefon šuti." is removed completely; ctaQ now follows v11a with the same ≈0.4 s pause.

| # | id | Who | Scene | Text (exactly as spoken) | Subtitle? |
|---|----|-----|-------|--------------------------|-----------|
| 1 | v01 | NAR | FRAME 1: Kenan + wife in bed, readable moonlit blue (not dark), both asleep, phone on the nightstand | Zamisli da si frizer. | no (hook type is the line) |
| 2 | v02a | NAR | straight on from v01, no gap: both asleep, moonlit | Ponoć je, ti i žena… | yes |
| 3 | v02b | NAR | straight on, strong, disappointed, a bit angry; on "A opet" cut to the phone ringing (00:12, "Mirza"); on "telefon!" the lamp clicks | A opet telefon! | yes |
| — | — | — | RE-HOOK on "telefon!": lamp click → full warm light, wife sitting up glaring at him; 3-frame freeze, music drop/hit | *(click)* | — |
| 3 | v03 | KENAN | half-asleep whisper; split screen: Mirza on top (hoodie, wide awake, chips), bed below | Halo…? | yes |
| 4 | v04a | MIRZA | loud, cheerful | Brate, jesi budan? | yes |
| 4b | v04b | MIRZA | straight on | Ima li šta sutra za fade? | yes |
| 5 | v05 | ŽENA | not looking at him | Reci mu da spavaš. | yes |
| 6 | v06 | KENAN | straight into the phone | Spavam, Mirza. | yes |
| 7 | v07 | MIRZA | unbothered | Dobro, u koliko onda? | yes |
| — | — | — | 2nd pattern break: tape rewind, everything flies backwards, clock 00:12 → 23:59 | *(rewind)* | — |
| 8 | v08 | NAR | same night, Mirza in his bed opens Chairo: Kenan → Fade → sutra → 17:00 | A mogao je zakazati sam. | no (the app talks) |
| — | — | — | "Zakazano" lands (stamp); Kenan's phone on the nightstand stays dark | *(taps, no voice)* | — |
| 9 | v09 | NAR | round 7: ONE sentence, one subtitle; the wife pulls the blanket over Kenan in ONE continuous motion over the whole line, he sleeps on | U ponoć, za deset sekundi, dok ti spavaš. | yes (one) |
| 10 | v10 | NAR | morning sun; lock screen push "Novi termin" · `Mirza: Fade, čet 10.12. u 17:00`; Kenan stretches, wife brings coffee | Ujutru samo vidiš: novi termin. | no (the push is on screen) |
| 11 | v11a | NAR | Raspored, Mirza's row at 17:00, white stripe over it on "zakazuju" | Klijenti zakazuju sami. | yes |
| 12 | ctaQ | NAR | round 7: the START of the outro, ≈0.4 s after v11a (round 12: v11b removed): the glass comes in on "Hoćeš" over the morning phone shot; the question is the CTA's own top line (where "Napiši u komentar" sits) | Hoćeš i ti da spavaš sa ženom? | no (the CTA's top line shows it) |
| 12b | ctaC | NAR | straight on (≈0.15 s): on "Napiši" the question cross-fades in place to the CTA block ("Napiši u komentar" / comment pill / "i dobij aplikaciju besplatno"); FRIZER types in on "frizer" | Napiši frizer u komentar… i dobij aplikaciju besplatno! | no (the CTA is on screen) |

## Alternatives (not picked)
- v02: "Ponoć je, žena spava… a telefon zvoni."
- v11: "Klijenti zakazuju sami. Ti spavaš mirno."
- v07: "Ma znam, al' samo da pitam…"

## On-screen copy (app truth, nothing invented)
Incoming call: "Mirza" (generic iOS call UI) · client flow: barber Kenan → Fade → sutra → 17:00 → "Zakazano" (service, price KM, Dan / Vrijeme / Plaćanje "U salonu", Gdje, "Gotovo") · barber push "Novi termin", body `Mirza: Fade, čet 10.12. u 17:00` (10.12.2026 is a Thursday) · Raspored row "Mirza · Fade · do 17:30 · 15 KM" (price as on the board).
Shop "Brko Barber", Ferhadija 12.

## Voices
Four speakers: NAR (Katie, as poziv), KENAN (sleepy), MIRZA (young, loud, cheerful), ŽENA (dry, sleepy). Stand-ins first; final = owner's recording or ElevenLabs v3 per line (as poziv, see poziv/TTS-PROMPTS.md).
**Round 9: the voice is the owner's ElevenLabs v3 takes** (`snimak/tts/`): v01-02.mp3 is ONE take (v01 + v02a + v02b, split at the real pauses with `to` + `join`, its own pacing), every other line its own file. Every take was transcribed and matches the text above word for word (REVIEW.md round 9). The delivery plays at 1.05× (`renders/ponoc-v18-1.05x.mp4`).
