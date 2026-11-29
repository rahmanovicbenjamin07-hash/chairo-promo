# Chairo — "Koliko je fade?" · SPEC

GOAL:
Feel: you are mid-cut and the same question lands again and again ("Koliko je fade? Koliko brada?"), the tenth time today. Calm after: the price is already in the app.
Learn: in Chairo the services and KM prices are on the salon profile, so the client sees the price, books and comes; Kenan just cuts.
Viewer leaves with: **"Cijena je već tu, uz svaku uslugu. Ti samo šišaš."** Then: "Hoćeš li je za svoj salon? Pošalji nam FRIZER u DM i dobij je besplatno!"

AUDIENCE:
Barbers and salon owners in BiH on Instagram/TikTok. Bosnian (ijekavica). Sound often off, so the hook bubbles carry the questions from frame 0, the app is self-explanatory (header first, band over the price, punch-in on the price row), captions on the story part only (v02, v05, cream boxes).

OUTPUT:
HyperFrames, 1080 × 1920 portrait, 30 fps, ≤ 36 s (v1 animatic 25.1 s; v2 build-out 30.1 s; v3 critic pass 28.8 s). Every time comes from the voice (config.js → cues).

ONE SELLING POINT:
Prices and services sit on the salon profile in Chairo: client home card "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM", service step "Kenan mi radi…" with the price (Fade + brada · 20 KM), then "Zakazano", and the barber gets "Novi termin" (`Mirza: Fade, pet 23.10. u 17:00`). Board: `dizajn.html` (client home, service step, Zakazano) and README §6 for the push copy.

LOOK:
Poziv world, direction A: flat illustrated shop (sage wall `#AFC4A3`, wooden arch mirror, shelf with three bottles, counter), Kenan (mustard sleeve) cutting Mirza (crop + beard, ink cape), phone in Kenan's left hand (`lib/iphone.js`, hands as in poziv). Screens verbatim from `dizajn.html` via `tools/dz-extract.py` → `lib/dz.js`. Question bubbles: generic speech bubbles (cream with ink text, some ink with cream text), Plus Jakarta Sans 800, no messenger look. Hook box / subtitles: solid dark box on the cape (y ≈ 660). End: dark ground, FRIZER CTA (komentar/poziv code), chair logo draws last, "Chairo", "Cijena uz svaku uslugu." / "Ti samo šišaš.", chairo.app.

OBJECTS:
- `shop`, `kenan` (arm + clippers, keeps buzzing; his FACE in the arch mirror: neutral → frown, brows down, squint, sweat drop, head shake → long blink at the release → smile at the payoff), `mirza` (eyes dart after the voices, settle), `rig` (Kenan's phone in his LEFT hand), `counter`.
- `bubbles`: 10, one per client voice line (q1–q10, `config.bubbles`), popping on the voice; the first ("Koliko je fade?") is the hero size. Four have a target row in Raspored (`config.bubbles[i][1]`), the other six dissolve at the push.
- `dms`: 10 customer DM cards stacking on Kenan's lock screen during the hook (generic: initial avatar, name, "sada", text), the phone buzzes each time.
- Kenan's phone layers: `L-dms` (lock + DMs) → unlock → `L-ras` (Raspored, `dizajn.html`) → `L-lock` ("Novi termin / Dino: Fade + brada, pet 9.10. u 17:30") → `L-sleep`.
- `client`: the client's room (sand wall, window, lamp, plant), the client's RIGHT hand (Kenan's hand mirrored, darker skin, denim sleeve), a terracotta-cased phone: `L-home` ("Ćao Dino", "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM") → `L-svc` (Fade + brada · 20 KM) → `L-done` ("Zakazano · Vidimo se u petak u 17:30").
- `stripe` (white band, text keeps its colour), `touch` (thumb dot on the client's phone), `caps`, CTA: `k-free`, `dmp` (generic DM thread: "Chairo" header, composer "Poruka…", send button, sent bubble "FRIZER" + "Poslano"), big 3D `FRIZER`, "Pošalji nam" / "u DM", yellow chip, other salons' FRIZER cards rising; `brand` last.

MOTION:
- The camera never stops: hook = baked push-in on Kenan + Mirza (scale 1 → 1.15) with a shake that grows with the pile-up (smooth sine noise, up to 9 px / 0.7°); hard release on the narrator (0.32 s settle, no shake); beat-snapped push into the phone (1.0 s); drift; whip-pan to the client's room (0.42 s, shop pans out left as the room comes in from the right) and back; pull back to the shop; slow drift into the CTA.
- Bubbles pop on their voice (0.3 s, back.out(1.4)), float + jitter, then each flies into its price (0.42 s, shrinking) and dissolves; the price pulses (×1.45); the first hit on each row gets the white band.
- App screens slide in from the right (0.42 s, power3.out); header first, then the band; taps = thumb dot + click; no labels above the phone.
- No stepped motion, no leftover frames, effects dissolve.

SHOTS (by voice line, v3 times, 28.76 s):
  q1–q10  0.00–5.56  shop, Kenan mid-cut; frame 0 already has the hero bubble + one DM. q1 "Koliko je fade?" and q2 "Koliko je brada?" are heard alone, then the pile-up gets dense (≤ 4 voices at once); bubbles pop on the voices (no pop sound), DMs stack, haptic on every 2nd DM; push-in + growing shake; Kenan's reflection (raised clipper arm going behind Mirza's head) frowns + sweats
  v02  5.56 (beat) hard release: client voices + clipper cut, shake stops, all bubbles dim to 42 % / 0.86, Kenan blinks; big cream caption "Deseti put danas." (y ≈ 1010)  ·  NAR "Deseti put danas." (+2 dB)
  v03  6.67 (beat) push into Kenan's phone; the six non-answer bubbles dissolve, four park small at the left edge; lock slides up (solid cards) → Raspored; 7.86–8.70 four landings on 8th notes (Adnan 15 KM, Mirza 20 KM, Senad 12 KM, Dino 20 KM), price pulse ×1.95 + band; clean "answered" state 8.9–9.5  ·  NAR "U Chairu je cijena već tu."
  v03b 9.50 whip to the CLIENT's phone (home), 9.90 punch-in ×3.1 on "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM" (row centred), held full-row band 10.35–11.65  ·  NAR "Uz svaku uslugu."
  v04  punch out, tap "Zakaži termin" 12.10 → service step (only the picked card: Fade + brada · 20 KM), band 12.92 ("vidi") → tap "Nastavi" 13.67 ("zakaže") → "Zakazano", band 14.27 ("dođe")  ·  NAR "Klijent vidi, zakaže, dođe."
  —    14.82 whip back to Kenan's lock screen; 15.19 "Novi termin / Dino: Fade + brada, pet 9.10. u 17:30" drops in, camera pushes onto it (banner ≈ 80 % width), band 15.64  ·  notification sound
  v05  16.67 (beat) pull back to the shop, Kenan lowers the phone out of frame; music lift; slow push toward Kenan's smile + Mirza; big cream caption on the cape (17.52–19.6); clipper pass on "šišaš" (17.60)  ·  NAR "Ti samo šišaš." (music duck only −4 dB)
  v06  19.44 (beat) dark crossfades in; 19.74 chair mark + "Besplatno / za tvoj salon" flips in  ·  NAR "Hoćeš li je za svoj salon?"
  v07  21.18 phone-width DM thread (980 px, 64 px header, 72 px composer); FRIZER typed 22.11, sent 22.83 (solid yellow 120 px bubble + "Poslano"); 23.28 big FRIZER + "Pošalji nam" / "u DM"; chip 23.93; other salons' FRIZER cards pop into the band y 1300–1710  ·  NAR "Pošalji nam frizer u DM… i dobij je besplatno!"
  brand  25.36 chair draws while the salon cards are still up (no black gap), "Chairo", two lines, chairo.app; ends 28.76

SOUND:
- Voices (edge-tts stand-ins): narrator `bs-BA-VesnaNeural` +8 %; clients `bs-BA-GoranNeural`, `hr-HR-SreckoNeural`, `sr-RS-NicholasNeural`, `hr-HR-GabrijelaNeural`, `sr-RS-SophieNeural` (+ pitch/rate variants), +12…+26 % rate, panned −0.7…+0.65, vol 0.85–0.92, placed with `at` so they overlap (build.mjs v2: `at`, negative `gap`, `pan`, `vol`, voice `pitch`). Final narrator: the user's recording.
- Music: 108 BPM synth (poziv), lift at the push (`lift1`), full groove (CTA level) from "Ti samo šišaš." (`rowIn`, `music.bigAtRowIn`), resolves on the brand close; ducked −11 dB under the narrator, only −5 dB under the client voices (the beat drives the hook) and −4 dB under "Ti samo šišaš." (per-line `duck`, build.mjs v3).
- SFX (v3): no pops on the client voices, a haptic on every second DM (0.16), four answer pops with ±6 % pitch jitter (0.30), client voices + clipper hard-cut at the release, whoosh on each whip (0.22), clicks on taps, `notification` on "Novi termin", whoosh at the CTA, key-press per letter, pop on send, chime on "Chairo". Beds: shop ambience + clipper in the shop shots.

BANNED:
WhatsApp/Viber/iMessage look (generic bubbles) · logo in a corner · titles/labels above the phone during the app flow · text that moves while read · running labels · closing slogans over the action · red circles · stacked SFX · invented app features or copy · dark void / glow / gradients / pill chips · emoji · two copies of a character · barber-less or client-targeted framing (audience = barbers).
Film-specific: no banner while the app is open (the push is shown on the lock screen) · no invented price list on screen (only the board's copy: "Šišanje od 12 KM · brada od 8 KM", "Fade + brada 20 KM") · no "Nova rezervacija" · the barber's phone never shows client screens (client screens are on the client's own phone).

QA (real seconds, v3, 28.76 s):
- 0.0 frame 0: hero "Koliko je fade?" bubble + one DM already on screen, lock 12:10
- 1.2 "Koliko je brada?" bubble, q2 heard alone; 3.6 six bubbles, Kenan frowning + sweat, shake; 5.2 ten bubbles, face clear
- 5.9 release: bubbles dimmed, "Deseti put danas." cream caption readable, Kenan blinking
- 7.3 push mid-move, no ghosting at the unlock; 8.0–8.8 one bubble at a time into its price, price pulse readable; 9.1 Raspored clean
- 10.8 / 11.3 client home punched in, full-row band over "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM" (≥ 24 px at 720p)
- 13.1 service step: only the Fade + brada · 20 KM card; 13.7 tap "Nastavi"; 14.4 "Zakazano" + band
- 15.0 whip back; 15.7 / 16.2 "Novi termin" banner ≈ 80 % of the width + band
- 17.0 phone going down out of frame; 17.9 shop calm, big "Ti samo šišaš." on the cape, Kenan smiling, no phone
- 20.2 chair mark + kicker; 22.3 typing; 22.9 solid sent FRIZER; 24.2 big FRIZER + chip + salon cards (nothing clipped)
- 25.5 chair drawing over the last salon cards (no black frame); 28.7 last frame "Chairo" + lines + chairo.app
