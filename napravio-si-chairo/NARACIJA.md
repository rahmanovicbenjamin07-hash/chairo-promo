# Napravio si Chairo: script (stand-in voice, v5)

A beat-for-beat Bosnian remake of `source/reference.mp4` ("…Congrats, you just built Ehleqli"). Each line keeps the reference line's slot and its on-screen action. Reference times come from `source/reference-words.json`.

| # | ref time | Bosnian line | Picture (same as the reference unless noted) |
|---|---|---|---|
| 1 | 0.10–1.12 (v5: 0.04–1.20) | Otvorio si frizerski salon. | Street wide shot, push in to the shop |
| 2 | 1.34–3.90 (v5: 1.25–3.88) | Prvi klijent je došao, sjeo, ošišao se, otišao. | One client: walks in, sits, gets the cut, leaves |
| 3 | 4.18–6.96 (v5: 3.93–6.64) | Ali salon je eksplodirao, i svi su počeli dolaziti odjednom. | Crowd pours in |
| 4 | 7.28–9.36 (v5: 6.69–8.80) | Pa si dodao kauč, i kauč se napunio. | Couch appears and fills up (couch icon joins the bottom bar) |
| 5 | 9.56–12.30 (v5: 8.85–11.39) | Sad ljudi čekaju dva sata, smore se i odu. | Clock spins, they slump; one boils over (red face, steam puffs, stress hops); then all of them leave fast |
| 6 | 12.58–14.64 (v5: 11.44–13.61) | Pa si rekao: "Svakog ću upisati u svesku." | **Chairo change:** a notebook ("sveska") opens; names and times are written in pen, all four on the SAME time (Mirza 17:00, Senad 17:00, Adnan 17:00, Edin 17:00); each client walks back in and sits as his name is written (notebook icon in the bar) |
| 7 | 14.84–17.32 (v5: 13.66–16.42) | Ali opet su svi tu. Sva četvorica u isto vrijeme. | **Pain point = double-booking:** "?" bubbles over the heads on "svi"; on "četvorica" they look at each other, annoyed, and shrug; on "isto vrijeme" the four 17:00s pulse together |
| 8 | 17.60–19.64 (v5: 16.47–18.20) | Pa im termin odleti na telefon. | **Chairo change:** the app gives each his own time: one row after another the written 17:00 rolls out and his time rolls in, green (Mirza 17:00, Senad 17:30, Adnan 18:00, Edin 18:30); then each line flies off the page into his phone |
| 9 | 19.92–20.74 (v5: 18.25–19.57) | Sad čekaju kod kuće. | Client at home on his couch, with his phone |
| 10 | 20.98–23.92 (v5: 19.62–20.88) | Svako ima svoje vrijeme. | Shop with an empty couch, the barber cutting; the client's phone (small, lower middle) shows his Chairo booking |
| 11 | 24.14–27.88 (v5: 20.93–23.23) | Aplikacija zna koliko traje svako šišanje. | Home; the "Vrijeme 17:00 – 17:30 · 30 min" row; the countdown ticks down |
| 12 | 28.04–31.14 (v5: 23.28–25.81) | Kad se termin približi, stigne: "Termin uskoro." | He locks the phone; the real Chairo push (shared `lib/notif.js` card) "Termin uskoro", body "Fade · Kenan, danas u 17:00", lands on the lock screen (no banner inside the open app) |
| 13 | 31.36–33.34 (v5: 25.86–27.54) | Uđe i sjedne pravo u stolicu. | He walks in and sits straight in the chair |
| 14 | 33.56–35.42 (v5: 27.59–29.59) | Čestitam, upravo si napravio Chairo. | Pull back to the street; the shop sign turns into the Chairo logo |
| 15 | end card | (written, not spoken) FRIZER CTA + chairo.app | End card in the reference's card style |

App-truth notes: Chairo has no live queue that moves up, and its reminder is time-based. That's why lines 10–12 drop the reference's "the line moves up by itself / when one guy is left in the chair" and use Chairo's real booking time and its "Termin uskoro" reminder.

v4 voice: from line 7 on the lines are shorter and all spoken at the stand-in's base rate (edge-tts Goran +15 %, no per-line speed-up or tempo); they run end to end (0.1 s apart) instead of waiting for the reference slots, so the film is 37.7 s (v3: 40.3 s). Lines 1–6 are unchanged.

v5 voice (owner: "no waiting… fully dynamic, no stopping"): every line follows the previous one at once (0.05 s after its trimmed tail, no reference slots), and the pauses inside a line are cut to 0.13 s (after "svi tu." −0.68 s, "Čestitam," −0.06 s, "kauč," −0.04 s). Longest silence between words in the speech: 0.15 s. Film 33.5 s (v4: 37.7 s).
