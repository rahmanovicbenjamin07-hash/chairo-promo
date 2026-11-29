# Chairo — "Koliko je fade?" · narration

The script, readable. `config.js → vo[]` is the machine copy: keep them identical.
Length (v6, edge-tts stand-ins): voices end 33.6 s, brand close last; film 39.51 s.

| # | id | Who | Scene | Text (exactly as spoken) | Subtitle? |
|---|----|-----|-------|--------------------------|-----------|
| 1 | q1 | client (Goran) | pile-up starts, hero bubble | Koliko je fade? | no (bubble) |
| 2 | q2 | client (Srećko) | | Koliko je brada? | no (bubble) |
| 3 | q3 | client (Nicholas) | | A skin fade? | no (bubble) |
| 4 | q4 | client (Gabrijela) | | Koliko košta šišanje? | no (bubble) |
| 5 | q5 | client (Srećko, low) | | Fade i brada, koliko? | no (bubble) |
| 6 | q6 | client (Srećko, high) | | Brate, koliko je fade? | no (bubble) |
| 7 | q7 | client (Nicholas, high) | | Koliko za klasično? | no (bubble) |
| 7b | kenan | **KENAN** (stand-in: Goran, low + slow; owner records it, sighing) | mid-pile-up, his reflection answers, tired and flat; head still, mouth moves; mustard "Petnaest." bubble over him | Petnaest. | no (his bubble) |
| 8 | q8 | client (Sophie) | straight after his answer: asks again | Koliko je fade? | no (bubble) |
| 9 | q9 | client (Goran, high) | | Cijena za bradu? | no (bubble) |
| 10 | q10 | client (Gabrijela, high) | | Koliko je fade?! | no (bubble) |
| 11 | v02 | NAR | hard release, Kenan blinks | Deseti put danas. | yes |
| 12 | v02b | NAR | **v6 THE COST**: the shop's lights go out → Kenan at home on the sofa, 22:41 (split: him on top, his phone below); two DM banners drop on the words, he types "Fade 15 KM" again, sends, the next one lands, he sighs | A navečer, opet isto. | yes (on the seam) |
| 13 | v03 | NAR | **THE FIX**: whip to the client's phone on "Chairu", punch in on "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM" while it is said, light white pass | U Chairu su usluge i cijene već na profilu. | no (the app talks) |
| 14 | v04 | NAR | service step (band on "Fade + brada · 20 KM" on "cijenu") → tap "Nastavi" on "zakaže" → "Zakazano" | Klijent vidi cijenu i zakaže. | no |
| 15 | v04b | NAR | whip back to Kenan's lock screen: "Novi termin · Dino: Fade + brada, pet 9.10. u 17:30" lands on "termin"; on "dođe" (+0.2 s) the shop bell rings, we turn to the door | Tebi stigne termin… i on dođe. | no |
| 16 | dino | **DINO** (stand-in: Srećko +6 %, −3 Hz) | **THE PAYOFF IN THE STORY**: the door swings open, Dino walks in and says it himself; his bubble; no price talk | Fade i brada, zakazao sam. | no (his bubble) |
| 17 | v05a | NAR | **CALM AFTER**: Dino in the chair, Kenan nods in the mirror and starts ("Bez pitanja."); tilt down to the counter, Kenan's phone lies quiet, Raspored fills row by row, the clock runs 17:31 → 19:40 ("Bez poruka.") | Bez pitanja. Bez poruka. | no |
| 18 | v05 | NAR | tilt back up on the beat, music lift, Kenan smiling, clipper pass on "šišaš" | Ti samo šišaš. | yes |
| 19 | v06 | NAR | "Besplatno za tvoj salon" | Hoćeš li je za svoj salon? | no |
| 20 | v07 | NAR | DM thread: FRIZER typed + sent, big FRIZER, chip, floating FRIZER pills | Pošalji nam FRIZER u DM… i dobij je besplatno! | no |
| — | — | — | LAST: chair draws, "Chairo", *Cijena uz svaku uslugu. / Ti samo šišaš.*, chairo.app | *(no voice)* | — |

Client lines overlap (`at` in config.js): q1 and q2 are heard alone, then 0.25–0.6 s over each other, at most 4 at once; Kenan's "Petnaest." (15 KM = Fade on his board) gets its own moment, and q8 asks the same question again right after it; all client lines are cut at the release. They are customer speech, not app copy.
v4: narrator stand-in livelier (Vesna +14 %, +3 Hz).
v6 (owner R5: "made just to show the CTA"): a real middle — the cost (night), the payoff in the story (Dino walks in), a calm after. The app part is one continuous thought: v03 → v04 → v04b start 0.05 s after each other (measured silence 0.31 / 0.33 s). Deviation from the brief: "Klijent vidi cijenu, zakaže… i dođe." became "Klijent vidi cijenu i zakaže." + "Tebi stigne termin… i on dođe." so the voice covers "Novi termin" instead of a pause around it. The Raspored answers flight is gone (the night replaces it).
The stand-in speaks "DM" from the respelling "di-em" (config `say`); the user says "DM" naturally.

On-screen copy (all from `dizajn.html` / README §6): Raspored rows (v6: on the counter phone, day switched to "Petak, 9. oktobar" to match Dino's booking) (Mirza Fade + brada 20 KM, Senad Klasično · gost 12 KM, Adnan Fade 15 KM, Dino Fade + brada 20 KM), "Ćao Dino", "Usluge i cijene", "Šišanje od 12 KM · brada od 8 KM", "Kenan mi radi…", "Fade + brada", "20 KM", "Nastavi", "Zakazano", "Vidimo se u petak u 17:30", push "Novi termin" / "Dino: Fade + brada, pet 9.10. u 17:30". Not app copy: bubbles, lock-screen DMs, the night thread (generic messenger: "Haris", "Koliko je fade?", banners Edin "Koliko brada?", Tarik "A za dijete?", Emir "Koliko je fade?", his "Fade 15 KM"), Dino's bubble (customer speech), the DM thread ("Chairo", "Poruka…", "FRIZER", "Poslano").

Pronunciation: "Chairu" is said "Čeru" in Bosnian; if the stand-in garbles it, respell with `say` and keep `cap`.
