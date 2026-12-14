# Chairo — "Dvoboj u 17h" · SPEC (ulica style, lead shape)

GOAL:
Two clients, one time: Mirza and Senad hit the door together at 17:00. The style break turns it into a spaghetti-western
standoff. Then the barber's real fixes each fail (sveska → coffee on it, notes in the phone → it dies, free times in a story →
two take the same time), so both end up in one chair. The turn: in Chairo, a booked time disappears for everyone else. Senad
watches 17:00 vanish, takes 17:30 himself, and at 17:30 he strolls in on his own time. Viewer leaves with: "once a time is
booked, nobody else can take it."

AUDIENCE:
Barbers / shop owners in BiH, TikTok/Reels, sound on (one-word captions carry it with sound off too).

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, 34.0 s real (story 34.86 s at `config.speed` 1.025). Every time is a cue from the voice.

ONE SELLING POINT:
No double bookings: once someone books a time, it disappears for everyone else. The client sees only free times and books
himself (the real booking flow: Kenan → Fade → Danas 17:30 → Zakaži · 15 KM → Zakazano).

THE CHAIN:
  v01  Frizeru, dva klijenta, jedan termin. Sedamnaest nula nula. · both jammed in the doorway, burst in, "17:00" × 2, push into the clock
  —    THE BREAK (no voice, ~1.4 s) · the clock face becomes the town clock: sepia, letterbox, toll, wind, tumbleweed, "DVOBOJ U 17h"
  v02  Ko prvi sjedne, taj se šiša. · eye strips (Mirza / Senad), squint; hands twitching over holstered phones; the draw
  v03  Pa si termine pisao u svesku. I prolio kafu po njoj. · slide back ("Rekao si u pet!" / "I meni!"), sveska, coffee floods Mirza's row, Senad written in at 17:00
  v04  Pa si ih pisao u telefon. Telefon se ugasio. · Kenan's phone: "17:00 Mirza", 1 %, it dies
  v05  Pa si slobodne termine stavio na story. · story card SLOBODNO DANAS 17:00
  v06  Javila se dvojica. Za isto vrijeme. · two DMs at once: "Uzimam 17h!" / "Moje 17h!", Kenan boils
  v07  I opet obojica u pet. U jednoj stolici. · RE-HOOK: both in the one chair, shoving
  v08  Pa si prešao na Chairo. · slide into Senad's room, over his shoulder: Kenan → Fade
  v09  Kad Mirza zakaže pet, to vrijeme nestane za sve ostale. · 17:00 in the band, stripe; on "nestane" it vanishes, 17:30 rolls up
  v10  Senad vidi pola šest i sam ga uzme. · stripe on 17:30, Zakaži · 15 KM → Zakazano
  v11  U pet sjedne samo Mirza. · slide to the shop: 17:00, only Mirza walks in, sits, cape
  v12  A Senad dođe u pola šest. Na svoje vrijeme. · clock to 17:30, Senad strolls in with the cowboy hat, tips it; the whistle's last note
  —    glass blur + quick CTA "Napiši FRIZER u komentar · i dobij aplikaciju besplatno · chairo.app"

NEW PIECES (lib/film.js):
#west (the western: clock tower, false-front street, sun, mesas, tumbleweed, dust, film scratches, letterbox, Rye title),
eye strips, holster hands, cowboy hats (Mirza brown, Senad black), side table + sveska + coffee blob, Kenan's big phone,
story card, Senad's over-the-shoulder room (recepcija v6 rig, purple sleeve, a western poster on his wall).
Rye font (OFL, Google Fonts) in assets/fonts. Music: `music.western` in tools/build.mjs (synth whistle + Karplus-Strong twang).

SOUND:
Stand-in edge-tts Goran +15 %. CC0: toll (Freesound 73678), tumbleweed wind (666249), spurs (400593), spill (319418).
Hook pulse → western (toll, whistle, twang, clip-clop) → gallop groove (busier per fix) → C-major lift for the app →
one soft whistle note at 17:30 → light bed + closing hit under the CTA.

BANNED:
Alcohol/pork (the western town has no saloon), real brands (story + DMs generic), invented app features, important stuff in the bottom ~20 %.

QA (real s): 0 doorway jam · 1.6 "17:00" × 2 · 3.4 clock 17:00 · 3.75 dissolve · 4.3–4.9 the wide + title · 5.4 eyes ·
6.2 / 6.95 hands · 7.3 the draw slide · 7.7 "Rekao si u pet!" · 9.9 coffee · 12.6 dead phone · 16.6 DMs · 18.6 one chair ·
22.2 17:00 · 22.7 vanished · 24.6 17:30 · 26.4 Zakazano · 28.0 Mirza alone · 30.0 Senad + hat · 31.6 CTA.
