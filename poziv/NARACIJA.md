# Chairo — "Poziv" · narration

The script, readable. `config.js → vo[]` is the machine copy: keep them identical.

Length (v3 build, 2026-11-28, per-speaker stand-ins): **voice ends 32.20 s, FRIZER card held to 35.00 s, + 3.4 s brand close = 38.40 s** (≤ 40 s, user OK past 30 s).
That includes ~2.3 s with no voice while Kenan taps through the booking; v04 and v10 are now two lines each (same words) so their mid-line pauses are short.
**v6 (2026-11-28): ElevenLabs v3 takes, one file per line in `snimak/tts/` (narrator Katie, Kenan Will, Senad an older library voice; prompts in TTS-PROMPTS.md). Film 39.51 s; voice 0.00–34.28 s.**
Earlier: edge-tts stand-ins, one per speaker (NAR "Vesna", KENAN "Goran", SENAD Croatian "Srećko", since there is no third Bosnian voice).
Final: your recording.

| # | id  | Who | Scene | Text (exactly as spoken) | Subtitle? |
|---|-----|-----|-------|--------------------------|-----------|
| 1 | v01 | NAR | shop, mid-cut, phone in hand | Zamisli da si frizer. | no (the hook box is the line) |
| — | —   | —   | the phone rings | *(ring)* | — |
| 2 | v02 | NAR | ring; Kenan glances at the notebook | Usred šišanja, i opet telefon! (v6: as generated; v9: v01 + v02 are one take, `snimak/tts/v01-02.mp3`, no pause between) | yes |
| 3 | v03 | KENAN | taps accept | Reci, Senade. | yes |
| 4 | v04a | SENAD | split screen: Senad at home on top, the shop below | Kenane, sine… ima li šta danas? (subtitle: "Kenane, sine, ima li šta danas?") | yes |
| 4b | v04b | SENAD | split screen | Ma ja ti te aplikacije… ne znam. (opens with a chuckle; subtitle without "…") | yes |
| 5 | v05 | KENAN | push into Raspored | Čekaj da vidim… | no (the app talks) |
| 6 | v06 | KENAN | stripe over 14:00 "Slobodno · 30 min" | U dva? | no |
| 7 | v07 | SENAD | hold on the free row | Može. | no |
| 8 | v08 | KENAN | taps "Zakaži", "Kome zakazuješ?" | Evo, upisujem te. | no |
| — | —   | —   | Gost → "Senad" → Dalje → row lands at 14:00 | *(taps, no voice)* | — |
| 9 | v09 | NAR | stripe over Adnan and Dino (booked in the app) | Neko zove… neko zakaže u aplikaciji. | no |
| 10 | v10a | NAR | back in the shop, it dims; sveska + pen to the centre | A ti sve vidiš — na jednom mjestu. (subtitle without "—") | yes |
| 10b | v10b | NAR | the sveska + pen struck through | Bez sveske… i olovke. (subtitle without "…") | yes |
| 11 | v11 | NAR | "Besplatno za tvoj salon" | Hoćeš li je za svoj salon? | no |
| 12 | v12 | NAR | FRIZER typed into a comment, big FRIZER, comments pour in | Napiši frizer u komentar… i dobij je besplatno! | no |
| — | — | — | LAST: chair draws itself, "Chairo", *Jedan raspored. / Za sve klijente.*, chairo.app | *(no voice)* | — |

## Alternatives (pick one of each; the first one is in config.js)
**Hook follow-up (v02)**
- **A:** "Ruke pune, a telefon zvoni." — 1.9 s. Says the stress directly: you can't answer, you can't write.
- **B (picked):** "Usred šišanja… i opet telefon." — 1.9 s. "opet" says it happens all day.

**Payoff (v09 + v10)**
- **A:** "Stariji te zovu, mlađi zakažu sami." / "Sve u jednom rasporedu. Bez teke." — 5.5 s.
- **B (picked):** "Neko zove, neko zakaže u aplikaciji." / "A ti sve vidiš na jednom mjestu. Bez sveske i olovke." — 6.3 s (+0.8 s, total ≈ 29.5 s, tight against the 30 s limit).

## On-screen copy (all from `dizajn.html`, nothing invented)
Incoming call banner: "Senad" only (generic iOS call UI) · Raspored header "Srijeda, 7. oktobar" · "Slobodno · 30 min" · "Zakaži" ·
"Kome zakazuješ?" · "Iz aplikacije" · "Gost" · "Ime ili broj telefona" · "Dalje · usluga i vrijeme" · new row
"G · Senad · Klasično · gost · do 14:30 · 12 KM" (the board's own row) · existing rows "Adnan · Fade · do 16:30 · 15 KM",
"Dino · Fade + brada · do 18:15 · 20 KM", "Mirza · Fade + brada · do 13:45 · 20 KM".

Pronunciation: "U dva" = 14:00, the way people say it. "Senade" / "Kenane" are vocatives. "Sveska" = notebook (user: more natural than "teka").

## Recording it yourself
1. Quiet room, phone 20 cm from your mouth, Voice Memos.
2. Three voices: narrator, Kenan (relaxed, busy), Senad (older, slower, a bit loud like on the phone). Either one take with all lines
   in order, or one take per speaker; leave ~0.5 s between lines. Don't stop on a mistake: start that take again.
3. Save in `snimak/` and follow README → "Voiceover → C". (One file per speaker works since v5: `voice.files` in config.js, see README → "Voiceover → C".)
