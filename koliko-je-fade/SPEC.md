# Chairo — "Koliko je fade?" · SPEC

GOAL:
Feel: you are mid-cut and the same question lands again and again ("Koliko je fade? Koliko brada?"), the tenth time today. Calm after: the price is already in the app.
Learn: in Chairo the services and KM prices are on the salon profile, so the client sees the price, books and comes; Kenan just cuts.
Viewer leaves with: **"Cijena je već tu, uz svaku uslugu. Ti samo šišaš."** Then: "Hoćeš li je za svoj salon? Pošalji nam FRIZER u DM i dobij je besplatno!"

AUDIENCE:
Barbers and salon owners in BiH on Instagram/TikTok. Bosnian (ijekavica). Sound often off, so the hook bubbles carry the questions from frame 0, the app is self-explanatory (header first, band over the price, punch-in on the price row), captions on the story part only (v02, v05, cream boxes).

OUTPUT:
HyperFrames, 1080 × 1920 portrait, 30 fps, ≤ 46 s (v1 animatic 25.1 s; v2 build-out 30.1 s; v3 critic pass 28.8 s; v5 29.0 s; v6 with a real middle 39.5 s). Every time comes from the voice (config.js → cues).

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

- v6 `night` (split, seam y 760): `#night-svg` Kenan on the sofa (`#kh-head` with the phone light inside it, `#kh-torso`), `#rig3` his phone (left hand) with a generic thread (`#n-kb` keyboard, `#n-comp` composer, `#nb0–2` banners, `#n-out` his answer); `#dip` night-blue dip under it.
- v6 `entry` (door shot, Kenan's POV behind the counter): street through the doorway, `#dpanel` door (left hinge), `#dbell`, `#dw` Dino standing (people.js `standing`), `#dino-bub`. Dino replaces Mirza in the chair (`#dn-head`) while off screen.
- v6 `desk` (top-down counter): `#rig4` Kenan's phone lying flat with Raspored (`#L-ras`, moved here from his hand), comb, clippings, `#sunpatch`; `#shop-warm` warms the shop for the payoff.
- v6 removed: the Raspored "answers" bubble flight (the night replaces it).
MOTION:
- The camera never stops: hook = baked push-in on Kenan + Mirza (scale 1 → 1.15) with a shake that grows with the pile-up (smooth sine noise, up to 9 px / 0.7°); hard release on the narrator (0.32 s settle, no shake); beat-snapped push into the phone (1.0 s); drift; whip-pan to the client's room (0.42 s, shop pans out left as the room comes in from the right) and back; pull back to the shop; slow drift into the CTA.
- Bubbles pop on their voice (0.3 s, back.out(1.4)), float + jitter, then each flies into its price (0.42 s, shrinking) and dissolves; the price pulses (×1.45); the first hit on each row gets the white band.
- App screens slide in from the right (0.42 s, power3.out); header first, then the band; taps = thumb dot + click; no labels above the phone.
- No stepped motion, no leftover frames, effects dissolve.

SHOTS (by voice line, v6 times, 39.51 s):
  q1–q10  0.00–6.11  shop, Kenan mid-cut (as v5): hero bubble + one DM at frame 0; pile-up, Kenan's tired "Petnaest." (4.35), asked again; push-in + growing shake
  v02  6.11 (beat) hard release, bubbles dim, big cream "Deseti put danas."  ·  NAR "Deseti put danas."
  v02b 7.45 THE COST: the shop darkens to night blue (0.3 s), 7.70 the night fades up: split frame (seam y 760) — top: Kenan on the sofa (people.js, mustard shirt, dim warm lamp, moon in the window, phone light on his face, tired, eyes on the phone); bottom: his phone in his left hand, 22:41, a generic thread "Haris · Koliko je fade?"; banners drop 8.26 "Edin · Koliko brada?" and 9.04 "Tarik · A za dijete?" (haptic each); cream caption on the seam  ·  NAR "A navečer, opet isto."
       9.81–10.49 keyboard up, "Fade 15 KM" typed letter by letter (keys), 10.79 sent (yellow bubble, soft pop), 11.34 "Emir · Koliko je fade?" lands, 11.64 he closes his eyes and sighs (head drops, brows lift, shoulders sink, the phone sinks)
  v03  12.39 whip to the CLIENT's phone (the night pans out left); 12.79 punch-in ×3.1 on "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM", light white pass 13.24 (0.8 s, clipped to the card radius); punch-out 14.59  ·  NAR "U Chairu su usluge i cijene već na profilu."
  v04  15.04 tap "Zakaži termin" → service step (Fade + brada · 20 KM), pass 15.69 → tap "Nastavi" 16.44 → "Zakazano", pass 17.04  ·  NAR "Klijent vidi cijenu i zakaže."  (gap to v03 0.31 s measured)
  v04b 17.49 whip back to Kenan's lock screen in the shop; 17.86 "Novi termin / Dino: Fade + brada, pet 9.10. u 17:30" lands, camera pushes onto it, pass 18.26; held to 19.06  ·  NAR "Tebi stigne termin… i on dođe."  (gap 0.33 s)
  dino 19.06 THE PAYOFF: shop bell (chime ×1.5), we turn left to the door (0.6 s), the door swings open, Dino (denim, curly hair, beard: the client from the phone) walks in toward us 19.41–20.61 (bob + sway, legs behind the counter), says his line with his mouth on the vowels + a cream bubble; 22.13 he walks on out of frame right (toward the chair)  ·  DINO "Fade i brada, zakazao sam."
  v05a 22.63 turn back right to the chair: Dino in the cape (swapped while off screen), Kenan in the mirror calm, nods 23.18 and smiles, clipper on ("Bez pitanja."); 24.53 tilt down to the counter: Kenan's phone lies quiet (comb, clippings), Raspored "Petak, 9. oktobar", rows land 25.13 / 25.49 / 25.85 / 26.21 (Mirza, Senad, Adnan, Dino; soft pop each), status clock 17:31 → 19:40, a sun patch slides across, light pass on Dino's row 26.41; the shop gets warmer  ·  NAR "Bez pitanja. Bez poruka."
  v05  27.22 (beat) tilt back up, music lift; Kenan smiling, big cream caption on the cape 27.57; clipper pass on "šišaš" 27.78 (beat)  ·  NAR "Ti samo šišaš." (duck −4 dB)
  v06  28.89 (beat) dark; 29.19 chair mark + "Besplatno / za tvoj salon"  ·  NAR "Hoćeš li je za svoj salon?"
  v07  30.51 DM thread; FRIZER typed 31.41, sent 32.13; 32.78 big FRIZER + "Pošalji nam" / "u DM", chip 33.23, FRIZER pills float  ·  NAR "Pošalji nam frizer u DM… i dobij je besplatno!"
  brand  35.91 chair draws, "Chairo", two lines, chairo.app; ends 39.51

SOUND:
- Voices (edge-tts stand-ins): narrator `bs-BA-VesnaNeural` +8 %; clients `bs-BA-GoranNeural`, `hr-HR-SreckoNeural`, `sr-RS-NicholasNeural`, `hr-HR-GabrijelaNeural`, `sr-RS-SophieNeural` (+ pitch/rate variants), +12…+26 % rate, panned −0.7…+0.65, vol 0.85–0.92, placed with `at` so they overlap (build.mjs v2: `at`, negative `gap`, `pan`, `vol`, voice `pitch`). Final narrator: the user's recording.
- Music: 108 BPM synth (poziv). v6: K break release → nightIn; N night (nightIn → the whip): filtered Dm–Bb groove (kick 1+3, brushes, low-pass bass + stabs, dark motif, pad), tom fill + pickup into the drop at the whip; G groove from the fix through door/chair/counter; full groove (CTA level) from "Ti samo šišaš." (`rowIn`, `music.bigAtRowIn`), resolves on the brand close; ducked −11 dB under the narrator, only −5 dB under the client voices (the beat drives the hook) and −4 dB under "Ti samo šišaš." (per-line `duck`, build.mjs v3).
- SFX (v3): no pops on the client voices, a haptic on every second DM (0.16), four answer pops with ±6 % pitch jitter (0.30), client voices + clipper hard-cut at the release, whoosh on each whip (0.22), clicks on taps, `notification` on "Novi termin", whoosh at the CTA, key-press per letter, pop on send, chime on "Chairo". Beds: shop ambience + clipper in the shop shots.

BANNED:
WhatsApp/Viber/iMessage look (generic bubbles) · logo in a corner · titles/labels above the phone during the app flow · text that moves while read · running labels · closing slogans over the action · red circles · stacked SFX · invented app features or copy · dark void / glow / gradients / pill chips · emoji · two copies of a character · barber-less or client-targeted framing (audience = barbers).
Film-specific: no banner while the app is open (the push is shown on the lock screen) · no invented price list on screen (only the board's copy: "Šišanje od 12 KM · brada od 8 KM", "Fade + brada 20 KM") · no "Nova rezervacija" · the barber's phone never shows client screens (client screens are on the client's own phone).

QA (real seconds, v6, 39.51 s):
- 0.0 frame 0: hero "Koliko je fade?" bubble + one DM on screen, lock 12:10; 3.6 pile-up, Kenan frowning + sweat; 5.9 "Petnaest." bubble
- 7.3 "Deseti put danas." readable; 7.6 dip (no double exposure); 8.0 night split, caption on the seam, thread header readable
- 9.4 Tarik banner; 10.4 "Fade 15" in the composer; 11.0 yellow "Fade 15 KM" sent; 11.9 Emir banner + eyes closed (sigh)
- 12.55 whip (night out, client in); 13.5 / 14.0 punch-in on "Usluge i cijene", light pass (not held); 15.5 service step; 16.6 tap Nastavi; 17.3 "Zakazano"
- 17.9 Kenan's lock screen; 18.3–19.0 "Novi termin" banner ≈ 80 % width, held
- 19.3 turn to the door; 19.8 Dino in the doorway; 20.6 bubble "Fade i brada, zakazao sam."; 22.4 he is out of frame (only one Dino at any time)
- 22.9–24.3 Dino in the chair, Kenan nods + smiles in the mirror; 25.4 counter: Raspored rows landing, clock moving; 26.5 all four rows + pass on Dino
- 27.4 tilt back; 27.8 "Ti samo šišaš." on the cape, clipper pass
- 29.5 kicker; 31.0 thread; 32.3 sent FRIZER; 33.6 big FRIZER + chip + pills; 36.6 chair drawing; 39.4 last frame
