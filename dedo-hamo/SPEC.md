# Dedo Hamo: SPEC (v1, 2026-12-03)

Made from the research in `../../reports/TikTok viral code animated app promos.md` and `../../reports/TikTok posting times and comments.md`.

## GOAL
Kill the #1 objection barbers give against booking apps: **"My clients are older, they won't use an app."** Chairo's answer is real:
clients book through the barber's **web link** (`chairo.app/book/<code>`) with no app download.

## AUDIENCE
Barbers in BiH (mostly men, 25–50, use Viber/Instagram DMs for bookings). Second audience: clients who send it to their barber.

## WHY THIS IDEA (the research)
- The objection is the main blocker in the barber niche (Booksy built a whole ad on "if they can order an Uber at 70…").
- **Native format:** a TikTok "reply to a comment" sticker as the first frame. It shows the conflict immediately, looks native (not an ad),
  and invites comments from barbers who disagree or agree.
- **The app as one magic moment** about a third of the way in (the link opens, no download), not a feature list.
- **Share to one named person:** "Pošalji ovo frizeru koji kaže da njegovi neće." (sends per reach = the strongest reach signal).
- **A genuine question at the end** (not like/follow bait, which TikTok blocks): "A koliko godina ima tvoj najstariji klijent?" Every
  barber has an answer and a story, so it pulls real comments.
- A human, warm character (an old man booking by himself) = relatable, funny without hurting anyone, and visible "effort" (real 3D),
  which avoids the low-effort AI penalty.

## OUTPUT
1080×1920, ~36–40 s, no captions (only the comment sticker as the hook picture, one brand card at the turn), safe box x 108–972, y 192–1728.

## ONE SELLING POINT
Your clients don't need the app: you send your link, they book themselves in a few taps, you just get "Novi termin".

## LOOK
The od-6-do-23 world: the same 3D barbershop and the SAME Kenan (never change his look). New: Dedo Hamo's living room (modern, clean,
minimal: one-colour floor, plain walls, oak slats, warm recessed light, a lamp, a window at evening, an armchair, a side table) and Dedo
Hamo himself (≈78, grey hair, white moustache, glasses, cardigan; a proper sculpted nose; relaxed, slow, natural acting; ONE hair layer).
Phones always centred, big, scene blurred behind, no hands. Camera moves between every shot (no cuts, nothing pops), gentle handheld drift.

## SCRIPT (stand-in voice: edge-tts bs-BA-VesnaNeural; final = ElevenLabs Sara, line by line, "Ceiro" spelling)
| id | line | picture |
|---|---|---|
| v01 | Kažeš da su tvoji klijenti prestari za aplikaciju? | Frame 0: the shop (Kenan cutting), blurred; a big centred TikTok-style "reply to comment" sticker: "Odgovor korisniku @berber.iz.mahale" + "Moji klijenti su stariji, neće oni preko aplikacije." It pops in at frame 0 already readable. |
| v02 | Upoznaj dedu Hamu. Ima sedamdeset osam godina. | The sticker flies past the camera → Dedo Hamo's living room, evening: he sits in his armchair, puts on his glasses, the phone on the side table lights up. |
| v03 | Ti mu pošalješ svoj link. | Camera dives onto the phone on the side table (the od-6-do-23 v14 orbit dive) → the 2D phone takes over: a generic messenger chat "Kenan frizer": "Dedo, evo link, zakaži se sam 👍" + a link card "chairo.app/book/kenan · Zakaži termin". |
| v04 | Ne mora ništa skidati. Samo klikne. | Tap on the link card → the browser page opens (web booking look below) — NO app store, no install. |
| v05 | Izabere tebe, šišanje i termin, | Izaberi frizera (Kenan) → Izaberi uslugu (Šišanje) → Izaberi dan i vrijeme (Sutra, 10:00). Every tap answers at once. |
| v06 | upiše svoje podatke, potvrdi, i gotovo. | Tvoji podaci (fields fill: Hamo / Hadžić / email / phone) → Nastavi → Upiši kod iz emaila (6 digits fill) → Potvrdi termin → "Termin je zakazan" (check). Fast but visible. |
| v07 | A tebi samo stigne: novi termin. | Rail pan to Kenan's phone (lock screen over the blurred shop): ONE push "Novi termin / Hamo: Šišanje, pet 4.12. u 10:00". |
| v08 | Bez aplikacije. Samo tvoj link. | The turn: logo + "Chairo" + yellow "Besplatno" label (all at once). Do NOT say "besplatno" in the voice. |
| v09 | Sutra u deset, dedo Hamo je prvi u stolici. | The 3D shop next morning: the analog wall clock at 10:00, Dedo Hamo in the barber chair under a cape (his own cape colour), Kenan cutting; Dedo smiles / gives a slow thumbs up. |
| v10 | Ako može dedo Hamo, mogu i tvoji klijenti. | Hold on the warm two-shot (slow push-in), Dedo winks. |
| v11 | Pošalji ovo frizeru koji kaže da njegovi neće. | The CTA messenger (reuse od-6-do-23 section 4): tap a barber chat → attach → send → video bubble ✓✓. |
| v12 | A koliko godina ima tvoj najstariji klijent? | End: the Chairo logo draws; below it a comment input field types "Moj ima 91 😄" (the picture of the question). |

## APP TRUTH (web booking, `Desktop/bsaas-landing/src/content/book.ts` + `src/components/booking/*`)
Near-black page, Geist-like font (use Inter if Geist isn't available), header: back arrow + shop name ("Kenan Barber") + a thin 5-step
progress bar; title 28 px bold ("Izaberi frizera", "Izaberi uslugu", "Izaberi dan i vrijeme", "Tvoji podaci", "Upiši kod iz emaila");
option rows = rounded-2xl bg white/8, avatar initial circle, name bold, chevron; services: name + "30 min" + price ("Šišanje · 30 min ·
10 KM"); time step: a row of day chips (weekday small + day number), a 3-column grid of time buttons (h 48, rounded-xl); details
fields: Ime, Prezime, Email, Broj telefona, button "Nastavi"; code: 6 boxes + "Potvrdi termin"; done: check + "Termin je zakazan" + a
summary card (Kada: Petak, 4. decembar u 10:00 · Frizer: Kenan · Usluga: Šišanje · Salon: Kenan Barber) + "Sljedeći put zakaži u
aplikaciji". The browser chrome on top shows the URL "chairo.app/book/kenan". Push copy: "Novi termin" / "Hamo: Šišanje, pet 4.12. u 10:00".
Today = Thursday 3 Dec (evening ~19:40 at Dedo's), tomorrow = Friday 4 Dec.

## SOUND
Stand-in voice Vesna; synthesized music from build.mjs (warm, light, ~110 BPM; no "bore" theme); quiet SFX (taps, one ting for the
push, a soft whoosh per camera move, a chime on "Termin je zakazan"); voice leads.

## BANNED (from memory "Never do")
Captions/subtitles; grey headline screens; "Znaš zašto?"; saying "besplatno" in VO; changing Kenan's look; ball noses; stacked hair
layers; arms raised at 90°; see-through 3D; empty stretches; idle holds between a pick and the next tap; app numbers that contradict
the screen; digital wall clocks; cluttered old-fashioned rooms; UI touching screen edges; phones pushed to one side; cuts/popping.

## QA
`npm run check` 0 errors; snapshots at every line start + every camera move (3 points each); 4 fps sheet of the whole render; safe-zone
check; frames at 10–15 fps around every tap (no idle holds).
