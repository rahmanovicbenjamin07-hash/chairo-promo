# Chairo — "Koliko je fade?" · narration

The script, readable. `config.js → vo[]` is the machine copy: keep them identical.
Length (v4, edge-tts stand-ins): voices end 23.06 s, brand close last; film 28.97 s.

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
| 12 | v03 | NAR | push into Kenan's Raspored, four bubbles fly into their prices | U Chairu je cijena već tu. | no (the app talks) |
| 12b | v03b | NAR | whip to the client's phone, punch-in on "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM" | Uz svaku uslugu. | no (the app talks) |
| 13 | v04 | NAR | client: service step 20 KM → Nastavi → "Zakazano"; then back to Kenan: "Novi termin" | Klijent vidi, zakaže, dođe. | no |
| 14 | v05 | NAR | back in the shop, calm, Kenan smiles | Ti samo šišaš. | yes |
| 15 | v06 | NAR | "Besplatno za tvoj salon" | Hoćeš li je za svoj salon? | no |
| 16 | v07 | NAR | DM thread: FRIZER typed + sent, big FRIZER, chip | Pošalji nam FRIZER u DM… i dobij je besplatno! | no |
| — | — | — | LAST: chair draws, "Chairo", *Cijena uz svaku uslugu. / Ti samo šišaš.*, chairo.app | *(no voice)* | — |

Client lines overlap (`at` in config.js): q1 and q2 are heard alone, then 0.25–0.6 s over each other, at most 4 at once; Kenan's "Petnaest." (15 KM = Fade on his board) gets its own moment, and q8 asks the same question again right after it; all client lines are cut at the release. They are customer speech, not app copy.
v4: narrator stand-in livelier (Vesna +14 %, +3 Hz).
The stand-in speaks "DM" from the respelling "di-em" (config `say`); the user says "DM" naturally.

On-screen copy (all from `dizajn.html` / README §6): Raspored rows (Mirza Fade + brada 20 KM, Senad Klasično · gost 12 KM, Adnan Fade 15 KM, Dino Fade + brada 20 KM), "Ćao Dino", "Usluge i cijene", "Šišanje od 12 KM · brada od 8 KM", "Kenan mi radi…", "Fade + brada", "20 KM", "Nastavi", "Zakazano", "Vidimo se u petak u 17:30", push "Novi termin" / "Dino: Fade + brada, pet 9.10. u 17:30". Not app copy: bubbles, lock-screen DMs (customer speech), the DM thread ("Chairo", "Poruka…", "FRIZER", "Poslano").

Pronunciation: "Chairu" is said "Čeru" in Bosnian; if the stand-in garbles it, respell with `say` and keep `cap`.
