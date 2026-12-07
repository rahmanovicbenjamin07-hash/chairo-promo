# Slobodni dani — SPEC (v3, 2026-12-04; round 3: thumb POV, Mirza phone on the sofa, no CTA)

Marketing film (the user's brief, no story): days off without texting every client. A hook that holds viewers, then a fast app demo
with a zoom onto everything that is tapped, and camera flow between phones (rail pans, a drop-away, a dive). The "something
important" is Mama's birthday party (real 3D).

Round 2: the hook, the texting part and the client part are 3D people (lib/people3d.js + lib/world3d.js); phone screens only for the app demo and the CTA.

## SCRIPT (stand-in voice: edge-tts bs-BA-VesnaNeural +15%; Sara only after the user likes the film)
| id | line | picture |
|---|---|---|
| v01 | Nikad nije bilo lakše uzeti slobodan dan. | 3D: Mama (crown, glasses) + Kenan behind the cake, the family clapping; pull back to the whole table of six; on "slobodan" everyone cheers, confetti. |
| v02 | Prije si morao pisati svakom klijentu posebno, | Grey rewind → whip into Kenan’s shop at night (wide, in the barber chair) → the camera flows over him into his POV: his thumb types "Brate, moram pomjeriti subotu 🙏" and sends it to Mirza, Senad, Adnan, Tarik, Edin (one chat after another). |
| v03 | i dogovarati novi termin, jedan po jedan. | The chat list: every reply jumps to the top with an unread badge → whip-cut out: he puts his hand on his forehead. |
| v04 | Samo zato što imaš nešto važno, nešto što ne smiješ propustiti. | Whip to the party without him: his empty chair → Mama (crown, glasses) → her face, the candles. Nobody says it is Mama’s birthday. |
| v05 | Sa Ceirom, o tome više ne razmišljaš. | Logo + Chairo + Besplatno, all at once, over the dark party. |
| v06 | Ceiro ima pametan sistem: otvoriš subotu, dodirneš termin i izabereš novi dan. | Raspored (Pon 7.) → zoom on the week, tap Sub → Mirza 09:00 → drawer → Pomjeri → "Predloži novo vrijeme": Pon 14. → 17:00. |
| v07 | Pošalješ, i to je to. Bez ijedne poruke. | "Pošalji prijedlog · 17:00" → toast "Prijedlog je poslan klijentu" → "Predloženo" on Mirza, then on the other four. |
| v08 | A kako klijent zna da mu je termin pomjeren? | Rail pan to Mirza's lock screen (18:42), quiet. |
| v09 | Ceiro mu sam pošalje obavijest s novim terminom. | Mirza on the sofa watching TV, his phone face-up beside him: it lights up and buzzes, he glances → the camera flows down into it: the lock screen with the real push. |
| v10 | On samo prihvati, i termin je pomjeren. | Tap → the change card (Sada / Novo) → zoom on Prihvati → confirmed (Pon 14.12. u 17:00) → back out: he smiles, thumbs up. |
| v11 | Na kraju označiš subotu kao slobodan dan, i ti si tamo gdje trebaš biti. | Phone back: the Saturday empties → Slobodno → "Neradni dan" → the dive onto his phone on the party table → he is there; Mama blows the candles, confetti → the brand (logo + Chairo + Besplatno). |

## APP TRUTH (C:\Users\Korisnik\Desktop\bsaas-app)
- A barber moving a client's (app) booking = a PROPOSAL (move-booking-drawer.tsx `proposes`): "Predloži novo vrijeme", "Pošalji prijedlog · {time}", toast "Prijedlog je poslan klijentu"; the booking stays until the client accepts.
- Push (send-push/copy.ts booking_change_requested): "Salon predlaže novo vrijeme", body `${service}: ${proposed} (${new}) umjesto ${previous} (${old}). Prihvati ili odbij.`
- Client drawer (booking-change-drawer.tsx, bookings.change): "Promjena termina", "{shop} predlaže novo vrijeme", Sada / Novo, "Predlaže", message, Odbij / Prihvati.
- Days off (time-off-add-modal.tsx, timeOff.ts): Slobodno "Ne radi taj dan ili period", Kada, Razlog (Godišnji, Praznik, Bolovanje, Privatno), Sačuvaj; Raspored "Neradni dan" / "Ovaj dan je slobodan." If the days still hold bookings the app first asks what to do with them (cancel + notify) — so the film moves them first.
- Dates: Mon 7 Dec 2026 is today; Sat 12 Dec = Mama's birthday; Mirza → Mon 14 Dec 17:00.
- "Predloženo" pill on the agenda rows is our visual shorthand (the drawer says "Predloženo {when}").
