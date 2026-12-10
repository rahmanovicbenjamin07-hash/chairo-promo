# Chairo — "Ponoć" · SPEC

GOAL:
Feel: midnight, you and your wife asleep, and the phone rings again: a client wants a fade "sutra". Your wife glares; you are the
barber who never gets to switch off.
Learn: Mirza could have booked himself in ten seconds (Chairo: Kenan → Fade → sutra → 17:00 → "Zakazano"), and you'd have slept.
Viewer leaves with: **"Klijenti zakazuju sami. Tvoj telefon šuti."** Then the shared CTA: "Hoćeš li je za svoj salon? / Napiši
frizer u komentar… i dobij je besplatno!"

AUDIENCE:
Barbers and salon owners in BiH (Instagram / TikTok), Bosnian (ijekavica). Sound often off: subtitles on the story (v02–v07, v09,
v11); the app flow and the push read on their own.

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, ≤ 40 s (round 1 build: 39.77 s with stand-in voices). Every time from the voice
(`config.js → cues`), none typed in `lib/film.js`.

ONE SELLING POINT:
The client books himself, any hour, in the app (client flow: barber → service → day + time → "Zakazano"), and the barber only sees
it in the morning: lock-screen push "Novi termin" · `Mirza: Fade, čet 10.12. u 17:00`, then the row in Raspored. (README §6 app truth.)

LOOK:
The poziv look (direction A, flat illustrated, `lib/people.js` faces with soft shading, one light). Bedroom: cream wall, wood
headboard, sage curtains, a framed sage print, two nightstands (her lamp left, his phone right), blue duvet. The bedroom is ONE
drawing in true colours; the light is overlays: moon (`#ovNight`, multiply `#7088C6`: a readable mid blue, never a dark mush),
the phone's cool light on the faces, the lamp (warm multiply), the morning (sun, window day). Mirza's room: teal wall, poster
(no text), speaker, his lamp on, charcoal hoodie, green duvet, a red chips bag (no text). Phones: `lib/iphone.js`; Kenan's lies
top-down on the wood nightstand; Mirza's flow is screen-space, centred, the room blurred + dimmed behind. Screens: client flow +
"Zakazano" from `lib/screens.js`; Raspored = the board's own (`lib/dz.js`, poziv) with the dated edits below. Push = `lib/notif.js`.
Type: Plus Jakarta Sans 700–800, solid dark boxes (hook box, subtitles). End: `lib/cta.js` comment CTA, logo draw last.

OBJECTS:
- `kenan`: stalni/pomjeranje face (crop + beard), mustard t-shirt. Lying (`#knLie`), arm + hand + phone to the ear (`#kArm`,
  two-bone arm from the shoulder, elbow out on the mattress), sitting up in the morning (`#knSit`, stretch).
- `wife`: new, same flat style: long dark hair (behind the head + a side fringe, all inside her head group), sage long-sleeve
  pyjamas (modest). Lying (`#znLie`), sitting up glaring (`#znSit`: angry brows, narrowed eyes, frown), morning smile + mug.
- `mirza`: new, young: quiff, no beard, charcoal hoodie with drawstrings, phone at his ear (poziv's Senad hand), other hand in
  the chips bag; at 23:59 both hands low with his phone (`#mzLook`).
- `kph` (Kenan's phone): lock 00:12 "Četvrtak, 10. decembar" + generic iOS call banner "Mirza / mobitel" (poziv's, under the
  clock) · lock 07:30 + push "Novi termin" / "Mirza: Fade, čet 10.12. u 17:00" · Raspored "Četvrtak, 10. decembar",
  "6 termina · 91 KM" (Haris, Emir, Faruk, Tarik 13:00 20 KM, Adnan 16:00 15 KM, Mirza 17:00 "Fade · do 17:30" 15 KM; 15:30
  Slobodno; no Pauza row, no 14:00 slot, no ticks: it is 07:31), day strip Pon 7 … Sub 12 with Čet 10 picked.
- `mph` (Mirza's phone, 23:59): flow 1/3 "Kod koga ćeš?" Kenan → 2/3 Fade 15 KM → 3/3 Sutra · 17:00 → "Zakaži · 15 KM" →
  "Zakazano" (Vidimo se / sutra u 17:00, Fade · 30 min, 15 KM, Dan Četvrtak 10. decembar, Vrijeme 17:00 – 17:30, Plaćanje U salonu,
  Gdje Brko Barber, Dodaj u kalendar, Gotovo).
- `rw`: the rewind box (◀◀ + digits 00:12 → … → 23:59).
- `hookbox`, `caps` (solid dark boxes), `stripe` (white band, behind the text), touch dots.

MOTION:
- Hard cuts between places (bed ↔ phone ↔ Mirza), soft pushes inside a shot (≤ 1.12×). The split (Mirza on top, 860 px) slides in
  in one 0.6 s move; the bed slides down under it.
- RE-HOOK on "telefon!" (beat-snapped): one frame from moonlight to full lamp light, the wife already sitting up; the frame
  holds still 3 frames (no move), then a slow push.
- Rewind: everything goes back at once (split up, arm back, lamp off, she lies down) under a 0.8 s sideways shudder; the clock rolls
  back one minute per step.
- Taps answered at once (≤ 0.05 s); the drums roll with a short settle; stripes sweep and leave.
- Mouths move only on their own lines; sleepers breathe; face parts live inside the head group.

SHOTS (by voice line, round 1 stand-in seconds):
  v01  0.0  bedroom, moonlit blue, both asleep, his phone dark on the nightstand; hook box "Zamisli da si / frizer." (word 1 on frame 0)
  v02  1.47 "Ponoć je." cut to his phone top-down: 00:12, "Mirza" banner drops, buzz + ring · 2.78 "Ti i žena…" back on the bed, the
       phone's light on both faces, he frowns · 3.89 "telefon!" LAMP CLICK: warm light, she sits up glaring, freeze, the drums drop in
  gap  4.19 his arm to the nightstand, the phone to his ear (4.94)
  v03  5.06 split: Mirza on top (awake, hoodie, chips), the bed below · KENAN "Halo…?"
  v04  MIRZA "Brate, jesi budan? Ima li šta sutra za fade?" (hand in the chips)
  v05  ŽENA "Reci mu da spavaš." (eyes shut, turned away from him)
  v06  KENAN "Spavam, Mirza." (eyes close)
  v07  MIRZA "Dobro, u koliko onda?" (she glares again)
  gap  ~15.0 the tape rewind, 00:12 → 23:59
  v08  15.89 Mirza's room, 23:59, phone in his hands · NAR "A mogao je zakazati sam." · 16.25 the phone rises, the room blurs
  gap  16.85 Kenan → 17.55 Nastavi (Fade) → 17.85 17:00 → stripe → 18.80 Zakaži → 18.98 "Zakazano" (stamp) + stripe on "sutra u 17:00"
  v09  19.88 the bedroom, moonlit, both asleep, his phone dark · "U ponoć, za deset sekundi. A ti spavaš." · 22.26 she pulls the
       blanket up over him
  v10  23.4 morning: sun, he sits up and stretches, she hands him a coffee · 24.48 his lock screen 07:30 · 24.78 "Novi termin" lands
  v11  25.72 unlock → Raspored (header first) · 26.16 stripe over Mirza 17:00 · 27.79 bands over Adnan / Tarik
  CTA  29.19 lib/cta.js (comment, ask) → 35.9 brand close (chair draws, "Chairo", "Klijenti zakazuju sami." / "Ti spavaš.", chairo.app) → 39.77

SOUND:
- Voice (round 2, Bosnian stand-ins only, edge-tts, `config.js → voices`, ×1.05): NAR bs-BA-Vesna +14 %, KENAN bs-BA-Goran
  0 % −6 Hz, MIRZA bs-BA-Goran +16 % +14 Hz, ŽENA bs-BA-Vesna 0 % −6 Hz; every line transcribed back (REVIEW.md round 2). CTA = the shared Katie takes.
  Final: ElevenLabs v3 per line (TTS-PROMPTS.md) or the owner's recording.
- Music: poziv's synthesized 108 BPM groove in F (marimba 8ths, upright bass, shaker). Night = marimba + bass + light shaker; the
  drums (kick, claps, open brush) DROP IN on the lamp click (`cues.hit`, beat-snapped) with a bass hit + chord stab; the music stops
  dead for the rewind under a DJ vinyl rewind SFX (`assets/sfx/dj-rewind.wav`, CC0 richienoodles, freesound 178555); "Zakazano" adds a bell + high runs; the CTA is the biggest; the brand
  close resolves on a held F chord. Ducked −11 dB under every voice line.
- One sound per beat (repo SFX): ring (generic two-tone trill, synthesized as poziv) × 2 · lamp `click-soft` · phone off the
  nightstand `flap-short` (soft) · taps `click-soft` · Zakazano `thud` · blanket `flap-short` · push `haptic` · unlock `click-soft`
  · CTA whoosh / pop / chime. Beds: `room-night.wav` under the night stretches.

BANNED:
House list (README §5): titles over the phone during the app flow, running labels, closing slogans over action, red circles,
stacked sounds, synthesized strike/swipe noise, glow sprites, emoji, WhatsApp/Viber look, two copies of a character, invented
features or copy. Film-specific: alcohol (coffee only), "Nova rezervacija", a client reminder push, a banner while an app is open,
readable text on the poster / chips bag, a dark unreadable first frame.

QA (round 1 build, seconds):
- 0.0 readable moonlit frame + "Zamisli" · 1.2 the whole hook box · 2.0 phone top-down: 00:12 clear, "Mirza" banner under the
  clock, subtitle under the phone · 3.2 faces lit by the phone · 3.95 lamp on, she glares (freeze) · 4.5 / 4.9 arm reach / phone at ear
- 5.9 split settled + "Halo?" under the seam · 8.0 Mirza talking · 10.8 "Reci mu da spavaš." (she looks away) · 13.8 v07
- 15.4 rewind box mid-roll · 16.2 23:59 · 16.8 / 17.6 / 18.4 flow steps · 19.5 Zakazano · 20.2 bedroom, no caption on the phone
- 22.6 blanket over him · 23.7 / 24.3 morning stretch + coffee · 25.3 push · 26.6 Mirza 17:00 stripe, clear of the tab bar
- 28.3 v11 under the phone · 30.2 / 33.0 / 35.5 CTA · 37.6 / 39.6 brand close

ROUND 2 LOOK CHANGES: Mirza's room = a gaming room (TV with a generic platformer, console, energy drink, headset round his neck,
controller, rust couch, purple LED strip); the booking is over his shoulder with the phone in his left hand (#mrig, poziv's hand rig);
Kenan's phones upright and centred (×1.55 lock screens, ×1.6 Raspored); the unlock is an opaque swipe-up.
