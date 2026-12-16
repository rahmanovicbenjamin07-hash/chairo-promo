# Evo me za pet · script (v1, 2026-12-16)

Idea card: `ideas/2026-12-16-2/ideas.md` §1 (picked by the owner, `ideas/log.md` 2026-12-16).
Style: kod-njenih (2.5D drawn, no moving mouths, dialogue in bubbles, narration without bubble or captions, funk track with dead stops),
frizer-me-ostavio glass outro. Target ~38–42 s. Pain: one late client wrecks the barber's whole Saturday.
Feature: client reminder "Termin uskoro" 2 h before + the client moves the booking himself; the freed slot gets booked.

## Cast (edge-tts stand-ins only; no ElevenLabs until the owner asks)
| Who | Role | Stand-in voice |
|---|---|---|
| Kenan | the barber; cool, never the fool; dry, doesn't look up | bs-BA-GoranNeural |
| Adnan | the late client, mid 20s, relaxed liar, not stupid | hr-HR-SreckoNeural (faster, lighter) |
| Edin | the 10:30 on the bench | a third male voice, quieter / further in the mix |
| Narrator | 3 short lines, no bubble | bs-BA-VesnaNeural (different from every in-scene voice) |

Spoken text drops the comma before a trailing "brate" (no pause). Bubbles keep punctuation and show the DM spelling.
"Chairo" is spoken "Čeiro" (TTS respelling only).

## Lines
| # | id | who | spoken | bubble / on screen | picture |
|---|---|---|---|---|---|
| 1 | a1 | Adnan | Evo me za pet minuta brate | DM on Kenan's phone: "evo me za 5 min brate" | Frame 0, split. Top: Adnan in bed, one sock on, typing; phone clock 10:02, SUBOTA. Bottom: Kenan mid-cut, his phone on the counter lights up. |
| 2 | k1 | Kenan | Znači pola jedanaest. | bubble | Kenan doesn't look up. Keeps cutting. Small nod. |
| 3 | a2 | Adnan | Krenuo sam | DM "krenuo sam" | Truth: Adnan, still in boxers + one sock, lifting sofa cushions looking for his keys. |
| 4 | a3 | Adnan | Skrećem | DM "skrećem" | Truth: at a kiosk/café counter, waiting for a coffee to go. |
| 5 | a4 | Adnan | Parkiram | DM "parkiram" | Truth: his car passes the shop window; again; the third time the whole bench follows it with their heads. |
| 6 | a5 | Adnan | Sorry brate malo sam zakasnio | bubble "Sorry brate, malo sam zakasnio..." | Wall clock 10:26. He comes in through the door he opens, coffee in hand, sits in the chair. |
| 7 | a6 | Adnan | A možeš mi i bradu? | bubble "...a možeš mi i bradu?" | ★ Dead stop (music cut). The bench (3 guys) turns, heads + eyes, to the analog wall clock. Kenan: a small flat look, no overacting. |
| 8 | e1 | Edin | Ja sam bio u pola jedanaest | bubble | The 10:30 on the bench, quieter. The domino starts. |
| 9 | n1 | Narrator | I tako ti ode cijela subota. | none | r4: the domino: the day's bookings as BIG cards (time, name, the client's face) on a "SUBOTA · TERMINI" board right over the bench; Adnan's red 10:00 knocks them over, each bench guy's face drops when his card falls. Then ONE steady shot (Kenan, chair, side window, clock): 16:40 he bites a sandwich mid-cut, the client taps his watch → one time jump on a clock tick (window dark, hands to 20:45, the 19:00 client dozing in the chair); r6: the pan to the door + the mate knocking are cut (owner: "not connected, no one understands"): from the steady shot straight to Kenan's phone: cura "?". Time only through the window and the clock, room light steady. |
| 10 | n2 | Narrator | Sljedeće subote Kenan radi preko Čeira. | none | Same bed, next Saturday, 08:00. Adnan's phone buzzes on the pillow. |
| 11 | n3 | Narrator | Dva sata prije termina Adnanu stigne podsjetnik. | push on Adnan's phone: **Termin uskoro** · `Fade + brada · Kenan, danas u 10:00` | Adnan SITS UP (not lying) to read it, real iOS banner at true scale, phone held in his hand in the scene. |
| 12 | a7 | Adnan | Ma bolje pola dvanaest | none (he says it to himself) | He moves it himself: Termini → Pomjeri → 11:30, real screens (lib/screens.js / kako-radi). |
| 13 | n4 | Narrator | A u deset mu je mjesto već zauzeto. | Kenan's lock screen in the shop: **Termin pomjeren** · `Adnan: Fade + brada, sub u 11:30`, then **Novi termin** · `Tarik: Fade, sub u 10:00` | One shot in the shop: the phone on the counter, Kenan glances, keeps cutting. Clock 10:00 sharp, Tarik in the chair. |
| 14 | k2 | Kenan | Tvojih pet minuta je moja subota. | bubble | ★ 19:00, Kenan locks the shop door on time, r6: the gym bag in his LEFT hand, hanging by its handles at his side (no shadow in the air), says it over his shoulder to camera. Cool, slight smirk (things went his way). |
| 15 | cta | Kenan | Koliko si ti najviše kasnio napiši u komentar (r4: no "?" in the TTS, it left 0.9 s of dead air) | glass outro (frizer-me-ostavio): big "Koliko si ti najviše kasnio kod frizera?" · gold "Napiši u komentar ↓" · white pill "Frizeri: Chairo je besplatan · link u biu" (r4: the comment ask for reach; "Pošalji ovo svom frizeru." and "Koliko ti je neko najviše kasnio?" removed) | Glass blur over the still-playing 19:00 scene, all at once, centred. Film ends ~0.6 s after the last word. |

## 70 / 90 beats
0 s DM + bed (hook, 70) · Kenan's "pola jedanaest" (laugh, 80) · three lies vs truth (a gag every ~1 s) · ★ "a možeš mi i bradu?" + bench to the clock (90, dead stop) ·
domino (70, fast) · cura "?" (80) · reminder + he moves it himself (75) · the slot refills (80) · ★ "Tvojih pet minuta je moja subota." (90) · outro.
