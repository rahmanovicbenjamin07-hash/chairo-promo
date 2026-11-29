# Chairo — "Koliko je fade?" · SPEC

GOAL:
Feel: you are mid-cut and the same question lands again and again ("Koliko je fade? Koliko brada?"), the tenth time today. Calm after: the price is already in the app.
Learn: in Chairo the services and KM prices are on the salon profile, so the client sees the price, books and comes; Kenan just cuts.
Viewer leaves with: **"Cijena je već tu, uz svaku uslugu. Ti samo šišaš."** Then: "Hoćeš li je za svoj salon? Napiši FRIZER u komentar i dobij je besplatno!"

AUDIENCE:
Barbers and salon owners in BiH on Instagram/TikTok. Bosnian (ijekavica). Sound often off, so the hook line is on screen (hook box, word by word), the app is self-explanatory (header first, stripe over the price), subtitles on the story part only (v02, v05).

OUTPUT:
HyperFrames, 1080 × 1920 portrait, 30 fps, ≤ 40 s (animatic v1: 25.1 s; build out toward ~28–30 s). Every time comes from the voice (config.js → cues).

ONE SELLING POINT:
Prices and services sit on the salon profile in Chairo: client home card "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM", service step "Kenan mi radi…" with the price (Fade + brada · 20 KM), then "Zakazano", and the barber gets "Novi termin" (`Mirza: Fade, pet 23.10. u 17:00`). Board: `dizajn.html` (client home, service step, Zakazano) and README §6 for the push copy.

LOOK:
Poziv world, direction A: flat illustrated shop (sage wall `#AFC4A3`, wooden arch mirror, shelf with three bottles, counter), Kenan (mustard sleeve) cutting Mirza (crop + beard, ink cape), phone in Kenan's left hand (`lib/iphone.js`, hands as in poziv). Screens verbatim from `dizajn.html` via `tools/dz-extract.py` → `lib/dz.js`. Question bubbles: generic speech bubbles (cream with ink text, some ink with cream text), Plus Jakarta Sans 800, no messenger look. Hook box / subtitles: solid dark box on the cape (y ≈ 660). End: dark ground, FRIZER CTA (komentar/poziv code), chair logo draws last, "Chairo", "Cijena uz svaku uslugu." / "Ti samo šišaš.", chairo.app.

OBJECTS:
- `shop`, `kenan` (arm + clippers, keeps buzzing), `mirza` (eyes follow the bubbles, then settle), `rig` (phone + hands), `counter` (empty).
- `bubbles` (12 in `config.js → bubbles`, "Koliko je fade?", "Koliko brada?", "Koliko košta?", "Fade + brada?", "A skin fade?", "Koliko je šišanje?", "Cijena?" …). Two are already up on frame 0; they pile up around Kenan and the phone, and lift away with the push.
- `phone layers`: `raspored` (barber, frame 0) → `home` ("Dobrodošlica u Brko Barber", "Usluge i cijene") → `service` ("Kenan mi radi…", Fade + brada 20 KM) → `done` ("Zakazano") → `lock` (the barber's push "Novi termin") → asleep.
- `stripe` (white band over key text, text keeps its colour), `fingerDot`, `hookBox`, `subBox`, `endCard`.

MOTION:
- One continuous camera (poziv framings): medium → push into the phone (beat-snapped, 1.1 s) → drift → pull back to the shop, phone lower right and asleep.
- Screens slide in from the right (0.45 s, power3.out); header first, then the band; taps = thumb dot + click; no labels above the phone.
- Bubbles pop in (0.34 s, scale 0.6 → 1, no boing), float slightly, dissolve upward. Nothing static: clippers buzz, bubbles drift.
- No stepped motion, no leftover frames, effects dissolve.

SHOTS (by voice line):
  v01  frame 0 full light, bubbles already on screen, hook box "Koliko je fade? / Koliko brada?" lands word by word  ·  NAR "Koliko je fade? Koliko brada?" · music + clippers + room from frame 0
  v02  more bubbles pile up (about every 0.3 s)  ·  NAR "Deseti put danas." (subtitle on the cape) · pops (quiet) per bubble
  v03  push into the phone, bubbles lift away; the phone shows the client side: home slides in, header, band over "Šišanje od 12 KM · brada od 8 KM"; thumb taps "Zakaži termin"; service step slides in  ·  NAR "U Chairu je cijena već tu, uz svaku uslugu." (no subtitle: the app talks) · click · groove lifts
  v04  band over "Fade + brada · 20 KM"; tap "Nastavi" → "Zakazano" (band over "Vidimo se u petak u 17:30") → the barber's lock screen: "Novi termin / Mirza: Fade, pet 23.10. u 17:00" drops in, band  ·  NAR "Klijent vidi, zakaže, dođe." · click · notification sound
  v05  pull back to the shop: calm, no bubbles, phone asleep, Kenan just cutting  ·  NAR "Ti samo šišaš." (subtitle on the cape)
  v06  dark, kicker "Besplatno / za tvoj salon" flips in  ·  NAR "Hoćeš li je za svoj salon?" · whoosh
  v07  comment pill, FRIZER typed, big FRIZER, chip, comment stream  ·  NAR "Napiši frizer u komentar… i dobij je besplatno!" · key-press per letter, pop on send
  brand  LAST: chair draws, "Chairo", two lines, chairo.app  ·  no voice, music resolves, soft chime

SOUND:
- Voice: edge-tts stand-in `bs-BA-VesnaNeural` +8 % (animatic); final: the user's recording or v3 takes.
- Music: 108 BPM energetic synth from poziv's `tools/build.mjs` (marimba 8ths, bass, kick, claps, shaker; lifts at the push (`lift1`) and at the push notification (`rowIn`); biggest under the CTA; resolves on the brand close). Never drops at a cut; ducked under the voice.
- SFX, one per beat, real and soft: bubble pops (`pop.mp3`, 0.16, quiet), taps `click-soft`, push `notification.mp3`, CTA `whoosh-short`, send `pop`, keys `key-press`, "Chairo" `chime`. Beds: `clipper`, `shop-ambience`.

BANNED:
WhatsApp/Viber/iMessage look (generic bubbles) · logo in a corner · titles/labels above the phone during the app flow · text that moves while read · running labels · closing slogans over the action · red circles · stacked SFX · invented app features or copy · dark void / glow / gradients / pill chips · emoji · two copies of a character · barber-less or client-targeted framing (audience = barbers).
Film-specific: no banner while the app is open (the push is shown on the lock screen) · no invented price list on screen (only the board's copy: "Šišanje od 12 KM · brada od 8 KM", "Fade + brada 20 KM") · no "Nova rezervacija".

QA (real seconds, animatic v1, 25.12 s):
- 0.0 frame 0: shop full light, 2 bubbles up, hook word 1 "Koliko" in the box, phone with Raspored
- 2.6 hook box whole ("Koliko je fade? / Koliko brada?"), no bubble behind it
- 4.2 "Deseti put danas." on the cape, bubbles readable, not covering the box
- 5.4 push mid-move, bubbles gone
- 6.9 home: header, band over "Šišanje od 12 KM · brada od 8 KM" (6.6–7.5)
- 8.9 service step, band over Fade + brada · 20 KM (8.75–9.6)
- 10.4 "Zakazano" with band; 11.7 lock screen with "Novi termin" + band
- 14.4 shop calm, "Ti samo šišaš." on the cape, phone asleep
- 17.2 kicker + pill; 19.9 big FRIZER + chip; 22.5 chair drawing; 24.9 last frame "Chairo" + lines + chairo.app
