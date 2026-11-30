# Chairo — "Koliko je fade?" · narration

The script, readable. `config.js → vo[]` is the machine copy: keep them identical.
Length (v13: ALL voices are the owner's ElevenLabs v3 takes in `snimak/tts/`, one file per line): voices end 28.6 s, brand close last; film 34.51 s (v12 the same: narrator real, others edge; v11 stand-ins: 31.18 s, v10: 30.07 s, v9: 33.40 s).

| # | id | Who | Scene | Text (exactly as spoken) | Subtitle? |
|---|----|-----|-------|--------------------------|-----------|
| 1 | q1 | client A (ElevenLabs, young man) | pile-up starts, hero bubble | Koliko je fade? | no (bubble) |
| 2 | q2 | client B (ElevenLabs, man in his 30s; far) | | Koliko je brada? | no (bubble) |
| 3 | q4 | client C (ElevenLabs, mother) | | Koliko košta šišanje? | no (bubble) |
| 4 | q5 | client D (ElevenLabs, older man; far) | v13: take ×1.1, its breath before "Fade" skipped | Fade i brada, koliko? | no (bubble) |
| 5 | q6 | client A (ElevenLabs) | | Brate, koliko je fade? | no (bubble) |
| 6 | q9 | client B (ElevenLabs; far) | | Cijena za bradu? | no (bubble) |
| 7 | kenan | **KENAN** (ElevenLabs; v13: the take's [sighs] before the word is cut so "Petnaest." lands at 3.3 s) | v7: LAST-but-one in the pile-up (3.3 s), his reflection answers, tired and flat; head still, mouth moves; mustard "Petnaest." bubble over him | Petnaest. | no (his bubble) |
| 8 | q10 (+ q10b) | client C (ElevenLabs; ×1.15, the take's pause before "fejd" jump-cut so "Fe-" lands at 4.70, just before the rewind) | asks again over his tail; v10: the last DM lands at 4.76 and a DJ rewind spins the whole pile-up back (4.76 → 5.21 s): its "fade?!" is swallowed | Koliko je fade?! | no (bubble) |
| 9 | v02 | NAR | v12: starts AFTER the DJ rewind (line 4.98, the take's low hum before "D" skipped, first syllable 5.04 = +0.28, rewind 4.76 → 5.21), on its tail, with the break on beat 9; shake dies out, Kenan blinks, bubbles dim | Deseti put danas. | yes |
| 10 | v02b | NAR | **THE COST** (v10: ≈ 2.6 s, was 3.3): the shop's lights go out → Kenan at home on the sofa, 22:41 (split: him on top, his phone below); two DM banners drop on the words, he types "Fade 15 KM" fast while she says "opet isto", sends, the next one lands at once, he sighs → whip | A navečer, opet isto. | yes (on the seam) |
| 11 | v03 | NAR | **THE FIX**: whip to the client's phone on "Chairu", punch in on "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM" while it is said, light white pass | U Chairu su usluge i cijene već na profilu. | no (the app talks) |
| 12 | v04 | NAR | service step (band on "Fade + brada · 20 KM" on "cijenu") → tap "Nastavi" on "zakaže" → "Zakazano" | Klijent vidi cijenu i zakaže. | no |
| 13 | v04b | NAR | v12 take at ×1.1 (v03 and v04 too): whip back to Kenan's lock screen on "Tebi": "Novi termin · Dino: Fade + brada, pet 9.10. u 17:30" lands on "termin"; on "dođe" the shop bell rings, we turn to the door (no delay) | Tebi stigne termin i klijent dođe. | no |
| 14 | dino | **DINO** (ElevenLabs, ×1.15) | **THE PAYOFF IN THE STORY**: v10: straight after "dođe", the door swings open, Dino steps in, talks as soon as he is in, goes (door scene ≈ 1.9 s); his bubble; no price talk | E, imam zakazano. | no (his bubble) |
| 15 | v05a | NAR | **CALM AFTER** (v7 order; v12: ONE take "Bez pitanja, bez poruka." split in two, the comma pause cut to ≈ 0.06 s): on "Bez pitanja." tilt straight down from the door onto the counter: Kenan's phone lies quiet, Raspored fills row by row (Dino's row last) | Bez pitanja. | no |
| 15b | v05b | NAR | straight on, no pause: a sheen passes over Dino's row, the clock runs to 19:40, the tilt up starts on "-ka" (beat) | Bez poruka. | no |
| 16 | v05 | NAR | tilt up to the chair on the beat (v12: 20.56), music lift: Dino in the cape, Kenan calm in the mirror, nods and smiles, clipper pass on "šišaš" (v12: beat 39, 21.67: the layout snaps the word to the beat) | Ti samo šišaš. | yes |
| 17 | v06 | NAR | "Besplatno za tvoj salon" | Hoćeš li je za svoj salon? | no |
| 18 | v07 | NAR | DM thread: FRIZER typed + sent, big FRIZER, chip, floating FRIZER pills | Pošalji nam FRIZER u DM… i dobij je besplatno! | no |
| — | — | — | LAST: chair draws, "Chairo", *Cijena uz svaku uslugu. / Ti samo šišaš.*, chairo.app | *(no voice)* | — |

v10 (owner R9): client voices at different distances: close and loud (q1, q6 −2 dB, q4 −4 dB), far and quiet, darker and in a room (q2 −9, q9 −11, q5 −14 dB, low-passed + reverb), q10 −6 dB; Kenan dry and loudest. v03/v04/v04b at tempo 1.1 with overlapping tails (gap −0.1). v11 (owner R10: "too fast, ≈ 1.1× v9"): back to tempo 1.0, gap 0.
Client lines overlap (`at` in config.js): q1 and q2 are heard alone, then 0.45 s apart over each other, at most 4 at once. v7 (owner R6): seven voices (q3, q7, q8 cut), Kenan's "Petnaest." (15 KM = Fade on his board) comes last-but-one with q10 asking over his tail, then a tape-stop (the pile-up itself slows to a halt, tools/build.mjs) and "Deseti put danas." on beat 9 (5.00 s). They are customer speech, not app copy.
v4: narrator stand-in livelier (Vesna +14 %, +3 Hz).
v6 (owner R5: "made just to show the CTA"): a real middle — the cost (night), the payoff in the story (Dino walks in), a calm after. The app part is one continuous thought: v03 → v04 → v04b start 0.05 s after each other (measured silence 0.31 / 0.33 s). Deviation from the brief: "Klijent vidi cijenu, zakaže… i dođe." became "Klijent vidi cijenu i zakaže." + "Tebi stigne termin… i on dođe." so the voice covers "Novi termin" instead of a pause around it. The Raspored answers flight is gone (the night replaces it).
The stand-in speaks "DM" from the respelling "di-em" (config `say`); the user says "DM" naturally.
v13: Scribe on the new takes heard "Fade" as "Fed" (q5) and "Fejd" (q6, q10): said as English "fade", as intended; everything else word for word.
v12: the narrator's real takes (Scribe heard "Učeru" = "U Chairu" said "u Čeru", "frizeru DM" = "frizer u DM" run together, "dobije" = "dobij je"): the wording is unchanged. Tempo ×1.1 on v02b/v03/v04/v04b, ×1.08 on v07; the takes' trailing breaths/blips cut with `to`.

On-screen copy (all from `dizajn.html` / README §6): Raspored rows (v6: on the counter phone, day switched to "Petak, 9. oktobar" to match Dino's booking) (Mirza Fade + brada 20 KM, Senad Klasično · gost 12 KM, Adnan Fade 15 KM, Dino Fade + brada 20 KM), "Ćao Dino", "Usluge i cijene", "Šišanje od 12 KM · brada od 8 KM", "Kenan mi radi…", "Fade + brada", "20 KM", "Nastavi", "Zakazano", "Vidimo se u petak u 17:30", push "Novi termin" / "Dino: Fade + brada, pet 9.10. u 17:30". Not app copy: bubbles, lock-screen DMs, the night thread (generic messenger: "Haris", "Koliko je fade?", banners Edin "Koliko brada?", Tarik "A za dijete?", Emir "Koliko je fade?", his "Fade 15 KM"), Dino's bubble (customer speech), the DM thread ("Chairo", "Poruka…", "FRIZER", "Poslano").

Pronunciation: "Chairu" is said "Čeru" in Bosnian; if the stand-in garbles it, respell with `say` and keep `cap`.
