# What the six cards stand on (collected 2026-12-27)

Views and likes were read on 2026-12-27 on YouTube's own pages. "Frames" = preview stills and burned-in subtitles were looked at;
"page only" = title, description, comments; "list only" = channel list. No audio was heard. YouTube only, no TikTok numbers, no lead numbers anywhere.

| Card | Video | Views / likes | What happens | Seen |
|---|---|---|---|---|
| onaj-novi | Lhynix BALKAN (Bosnian), https://youtu.be/R85CbD2WTh8, 69 s, 2026-11-27 | 620,212 / 6,679 | Patients in the waiting room lecture a woman about the queue; she is the doctor and we can see it (scrubs) | frames |
| drzi-ovo | Salon 2CATS Belgrade, https://youtu.be/Mw1OcBWZqT8, 33 s, 2025-12-21 | 1,110,241 / 5,584 | The hairdresser goes to move her car; a caped client serves the next woman: "20 godina dolazim kod tebe, valjda znam" | frames |
| hrabar | Da One Stop, https://youtu.be/AIEnM1TgZ8c, 60 s, 2017 | 8,126,999 / 249,125 (3.1%) | The more hair comes off, the louder he gets; top comment (63K likes): "So confident he didn't even pay" | frames |
| hrabar | Pierre Dalati, https://youtu.be/7mXE1JHrJFE, 27 s, 2026-12-22 | 2,028,255 / 63,054 (3.1%) in five days | The confidence after a haircut | frames |
| ogledalo | Novke (regional), https://youtu.be/-8s3QNL_w6Q, 9 s, 2023 | 2,022,698 / 31,858 (1.6%) | The mirror at the barber (handsome) against the mirror at home (a monster) | frames |
| 37-2 | Samo Kod Nas (drawn 2D), https://youtu.be/FaUd8SQ1hb0, 17 s, 2026-11-13 | 367,589 / 2,286 | Husband with 37,2 says goodbye and forgives his debts | frames |
| 37-2 | Same channel, second version, https://youtu.be/2cx6kHPgeiA | 273K | Same premise again | list only |
| za-goste | Samo Kod Nas, "Ne diraj, to je za goste!", https://youtu.be/HvuvBa0Uyjg, 16 s, 2026-12-24 | 548,373 / 2,762 in three days | He dresses up as a guest to get a cake: "Gosti dolaze u pet" | frames |
| za-goste | seadhr (Bosnian), guests who don't announce themselves, https://youtu.be/hwzQmc9qQ2w, 99 s, 2021 | 962,478 / 12,472 (1.3%) | Panic cleaning before guests | page only |

Reading (Claude's opinion): the local drawn channel gets reach but few likes (0.5 to 0.6%). The confidence videos get about five times more likes per view, but they are not from here.

## App facts checked in bsaas-app (main) on 2026-12-27
- Booking starts with choosing the barber: "Odaberi frizera, uslugu, datum i vrijeme" (`src/i18n/locales/bs/help.ts:26`).
- Barber push "Novi termin", body like `Mirza: Fade, pet 23.10. u 17:00` (`_template/README.md:290`).
- Waiting list push "Oslobodio se termin", body "… Zakaži dok je slobodan." (`supabase/functions/send-push/copy.ts:420-435`).
- "Prekini stalni termin" exists for the client (`src/i18n/locales/bs/bookings.ts:232`); a Stalni termin repeats every 1 to 12 weeks, the barber makes it, the client accepts.
- Kartica vjernosti: the salon sets which visit is the reward; only finished visits count (`src/i18n/locales/bs/help.ts:182`).
- Not checked: whether ending a Stalni termin alerts the waiting list (37-2), and what a booking for two can hold (ogledalo).
