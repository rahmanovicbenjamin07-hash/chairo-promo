# Chairo — "Preko puta" · SPEC (ulica style)

GOAL:
A price war between two barbers facing each other, escalating gag by gag (5 KM / 4 KM → free coffee / free ćevapi → accordion
player / lamb on the spit → 30 bad reviews / the tax inspector) until both shops are full and nobody gets a haircut. Mirza can't
get a cut or even an answer. Kenan makes himself bookable: the next morning three clients sit on their times, no grill, no
accordion, the old price. Dino would be better off opening a ćevabdžinica (v2: his sign flips to ĆEVABDŽINICA DINO). Viewer leaves with: "Čestitam, upravo si napravio Chairo."

AUDIENCE:
Barbers / shop owners in BiH, TikTok/Reels, sound on (one-word captions carry it with sound off too).

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, 43.13 s real (v3; v2 was 42.19 s; story 43.24 s at `config.speed` 1.025; speech to 40.44 s story, then the
glass CTA for 2.8 s story). Every time comes from the voice (config.js → cues). Lines run end to end (squeeze). Longer than the ≤30 s preference: the
approved script is 13 lines.

ONE SELLING POINT:
Being bookable beats being cheaper: clients see your free times and book themselves (Mirza books 09:00 at 23:40 from bed); you
get "Novi termin" on the lock screen (`Mirza: Fade, pet 23.10. u 09:00`, `Senad: … u 09:30`, `Adnan: Klasično, … u 10:00`), each
sits down on his time, at the old price.

THE CHAIN (picture · bar):
See NARACIJA.md for the per-line table. Bar icons: shop, money, food, party, star, phone, clock.
gold as each gag starts (shop v01, money v02, food v03, party v04, star v05) → star red on "poreznu", money/food/party red in v06
→ phone green on Zakazano (v09), clock green as Mirza sits (v10), money green on "staroj" (v11). Bar to the top under phones.

NEW PIECES (lib/world.js, film.js):
v2: Mirza's wild hair (World HAIR.messy, .hMessy → .hFresh in v10), Dino's second sign face #dSignB (ĆEVABDŽINICA / DINO),
#dTable (ćevapi plates) and #dGrill (Dino's grill), lib/cta.js `quick` + `glass` end CTA (copied from out-partying's cta.js).
Dino's shop (DX 1900: pale-blue pinstripe facade, red wainscot, navy DINO BARBER sign, red chair, mirror, clock, bench), price
banners #banK/#banD (flip faces), ĆEVAPI GRATIS grill with smoke, lamb on a spit (crank, flames), KAFA GRATIS table, accordion,
bedroom (Mirza's home at night), dusk overlay with a phone-lit "light hole", review cards, poof clouds, music notes, hand props
(plate, cup). Cast: Dino, accordion player, inspector (od-kupatila look), crowd k1/k2/p1–p6, Mirza (street + in bed), Senad, Adnan.

SOUND:
Stand-in TTS voice; synth music bed 112 BPM; whooshes on whips, thuds on banners/spit/"poreznu"/the ćevabdžinica set-up, pops
(incl. Dino's sign flip), taps, sparkle on Zakazano / price flip / sign, haptic + notification on the pushes, end tone as the
glass comes down.

BANNED:
Alcohol, pork (lamb only), real people, real brand logos/apps (the chat is a generic messenger), invented Chairo features,
anything important in the bottom ~20%.

QA TIMES (real s, v2): 12.66 v04→v05 seam · 20.65 "haos čupav" (Mirza's hair) · 23.1 chat Dino · 23.7 chat Kenan · 24.1 ništa ·
25.5 grill · 26.8 Mirza in bed · 29.8 Mirza sits (wild hair) · 30.2 fresh cut · 35.0 whip to Dino's · 36.36 "otvori" (table, grill,
chair aside) · 36.7 sign flips ĆEVABDŽINICA · 39.0 Chairo flip · 39.53 glass + "Chairo" typed · 40.07 CTA fully on · 42.19 end.

QA TIMES (real s, v3): 14.6 cards falling · 16.6 wide (no cards) · 19.6 "šiša" (Dino clear of his chair) · 20.95 hand on hair, fed-up ·
23.3 chat Dino · 23.75 chat Kenan · 24.36 ✓ stripe (ništa) · 25.9 grill · 37.3 sign + banner ĆEVAPI, tongs, clock 10:05 · 38.37 whip to v13 ·
39.95 empty bed · 40.45 caption gone · 40.6 typed Chairo · 41.0 CTA (with chip) fully on · 43.13 end.
