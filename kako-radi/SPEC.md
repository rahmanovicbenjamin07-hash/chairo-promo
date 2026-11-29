# Chairo — "Kako radi" · SPEC

<!-- Brief written by the orchestrator on 2026-11-29. The user asked for this film to be made end to end
     without questions, so the direction, script and defaults below were chosen, not picked by the user. -->

GOAL:
A barbershop posts this on its own Instagram to tell its community: "you don't have to call us or wait for a reply
any more, you book us in the app". The viewer FEELS the small relief of not phoning a busy shop, LEARNS the whole
client journey in Chairo (join with the shop's QR or code → Zakaži termin → barber, service, day, time → Zakazano →
reminder the evening before → move or cancel in Termini), and leaves with: "Vidimo se u stolici."

AUDIENCE:
The shop's CLIENTS (not barbers): men 16–45 in BiH who follow their barbershop on Instagram, scrolling Reels,
sound often off → Bosnian subtitles on the story part. The film is spoken BY THE SHOP ("kod nas", "naš kod").
It must work for any shop: shop name / address come from `config.js` (demo shop "Brko Barber", Ferhadija 12).

OUTPUT:
HyperFrames, 1080 × 1920 portrait, 30 fps, target ~35 s, hard max 42 s (`maxLength: 42`; an explainer of the whole
journey needs a bit more than the 30 s house default). Instagram Reels safe zone: keep text/UI out of the bottom
~420 px and the right ~150 px. Every time comes from the voice (config.js → cues), none typed by hand.

ONE SELLING POINT:
Booking your barber takes a few taps in Chairo, no phoning ("za par sekundi i bez telefoniranja" is the app's own
share text, shop.ts → share.message). The journey around it (join, reminder, move/cancel) is shown as quick
supporting beats, not separate selling points.

LOOK:
Two worlds, both warm and colourful (no dark empty void):
- STORY (v01–v03, v09): flat illustrated barbershop in a fresh palette (warm terracotta wall, teal-green tiles,
  brass mirror frame), cream paper texture; the shop's big mirror is the recurring object. People as few as possible
  and drawn with `lib/people.js` at the "realistic/detailed" level: client Mirza (navy hoodie), barber Kenan
  (mustard shirt + brown leather apron). Hands holding a phone must be anatomically right (see memory "Never do").
- APP (v04–v08): phone-led like `poruke-vs-chairo-b` (the quality bar): one 3D-feeling iPhone on a soft sage/cream
  stage, camera moves on the stage (push-ins, a short glide), the phone never jumps. Header first, then a white
  stripe over the key text. No titles or subtitles over the app.
- Type: Plus Jakarta Sans 600–800, tight tracking. End card: dark, chair logo draws stroke by stroke.
Do NOT reuse earlier films' frames (shop + zoom into phone, navy turn card with blobs, split-screen caller, teal
dotted stage): design these scenes fresh.

OBJECTS:
- shop: terracotta wall, tiles, barber chair (empty, then Mirza in it), big brass mirror, counter with the shop
  phone, a small printed QR card stuck on the mirror ("Zakaži preko Chairo" + QR that really encodes
  https://chairo.app — viewers may scan it).
- phoneShop: the shop's phone on the counter, ringing / buzzing (generic call screen "Dolazni poziv", no brand).
- phoneMirza: Mirza's phone. Screens, all with REAL copy (bsaas-app i18n, see SHOTS):
  messenger (generic "Poruke" look) → camera/QR scan → join confirm → welcome → Početna → booking flow →
  Zakazano → lock screen with reminder → Termini tab with the booking card.
- turn: the word "Chairo" with a thin bar BELOW the letters (not a highlighter).
- endCard: chair logo, "Chairo", two lines, chairo.app.

MOTION:
One continuous smooth move per shot, eased (never linear, never stepped). Hard cut or a physical transition
(a match move through the mirror) between story and app — never a 1-frame leftover. Taps = finger dot + soft click
+ haptic, timed to the spoken word. Words of the subtitle land as spoken. Text never moves while being read.
Effects dissolve, never vanish in one frame.

SHOTS (by voice line):
  v01  hook, frame 0 already full: busy shop, Kenan mid-cut with clippers; on the counter phoneShop rings and
       buzzes, unanswered. Cut/glide to Mirza's phone: messenger chat "Brko Barber", his bubble
       "Imaš li slobodno sutra?" · "Viđeno", no reply.  ·  VO + subtitle, phone buzz
  v02  turn: the messenger dissolves; "Chairo" builds, thin bar draws under it.  ·  VO, one soft whoosh
  v03  the mirror: QR card on the mirror; Mirza's phone camera frames it → join confirm
       "Tvoj poziv vodi u" Brko Barber, "Pridruži se" (tap) → "Dobro došli u salon Brko Barber" /
       "Sve je spremno za tvoj prvi termin."  ·  VO, tap
  v04  Početna: "Ćao Mirza", "Tvoj salon" Brko Barber card, stripe on "Zakaži termin", tap.
  v05  booking flow (use `lib/screens.js` flow; add a service step only if it matches the design board / app):
       barber Kenan → usluga → dan → vrijeme → "Zakaži".  ·  a tap sound per pick
  v06  "Zakazano" (service, price in KM, Dan / Vrijeme, Plaćanje "U salonu", Gdje "Ferhadija 12",
       "Dodaj u kalendar", "Gotovo"); stripe over Dan / Vrijeme.  ·  payoff sound (big, clean)
  v07  lock screen, evening: notification "Sutra imaš termin" · "Fade · Kenan, sutra u 17:00"
       (copy.ts booking_reminder, kind evening — match the service/time to the booking shown in v05/v06).
  v08  Termini tab → the booking card → stripe over "Pomjeri" and "Otkaži".  ·  tap
  v09  back in the shop, same mirror: Mirza sits down in Kenan's chair, Kenan smiles.  ·  VO "Vidimo se u stolici."
  end  dark end card: the chair draws itself, "Chairo", lines "Brko Barber · Ferhadija 12" / "Zakaži za par sekundi",
       chairo.app. No voice on the end card.

SOUND:
Voice (round 4): ElevenLabs Eleven v3, voice "Sarah" (sharp, professional), one prompt per sentence with emotion tags
(`snimak/tts/prompts.json`), one file per line (README §4 C), natural speed (no tempo change). Light clean-up only: high-pass
80 Hz + a mild 2:1 compressor; every take level-matched to −19 LUFS; short fades, cuts in silence. The picture is timed from
her words (gaps + cues in config.js). "Chairo" is spoken "Čero", spelled Chairo in subtitles; "QR" prompted "ku-er".
(Rounds 1–3: edge-tts stand-in `bs-BA-GoranNeural`.)
Music: energetic, ~108 BPM, PERCUSSION ONLY synthesized in tools/build.mjs (kick, claps, shaker, knuckle knocks,
finger snaps, scissor snips) — no bass, no melody, no instruments (the user has asked before for no melodic music).
Builds at the turn and at Zakazano, never drops out at a cut, ducked under the voice. One sound per story beat:
buzz (v01), whoosh (v02), taps, payoff on Zakazano, notification (v07). Master −14 LUFS, ≤ −1 dBTP.
Voice ≥ 10 dB over the music under every line (measured per line, `assets/audio/levels.json`).

LOOK (round 4): no hands. Wherever the phone is held (messenger, QR scan, join) it floats centred in the frame, full phone
with margin, a soft shadow behind it, the scene behind it out of focus (CSS blur on the scene's focus wrapper, rack focus as
the phone comes forward); the phone's own camera view shows the QR card sharp.

BANNED:
WhatsApp/Viber/iMessage marks (generic messenger only) · logo in a corner · titles above the phone during the app demo ·
text that moves while it is being read · running labels · stacked sound effects · invented app features, copy, prices
or codes (no fake 6-character shop code on screen) · red circles · melodic/instrumental music · glow, decorative
gradients, pill chips · wrong hands (left fingers on a right forearm), phone frame drawn over the fingers ·
1-frame leftovers / double exposures between scenes · a zoomed phone pushed against the top edge.

QA (check these moments in snapshots):
frame 0 (thumbnail) · v01 ringing phone · v01 "Viđeno" · v02 Chairo + bar · v03 QR framed · v03 welcome ·
v04 stripe on Zakaži termin · v05 each pick · v06 Zakazano stripe · v07 reminder · v08 Pomjeri/Otkaži stripe ·
v09 Mirza in the chair · end card fully drawn. Replace with real seconds after the first build.

QA — real seconds (build 1, 2026-11-29, film 38.23 s; snapshots in snaps/v1/):
frame 0 → 0 · v01 ringing phone → 1.0 · v01 "Viđeno" → 2.9 · v02 Chairo + bar → 6.95 · v03 QR on the mirror → 7.9 ·
v03 QR in the scanner → 9.3 · v03 confirm sheet → 10.2 · v03 welcome (Početna) → 11.5 · v04 stripe on Zakaži termin → 14.6 ·
v05 picks → 16.7 (Kenan) / 18.7 (Fade + brada) / 20.45 (Pet 9.) / 21.9 (17:30, sentence full) · v06 Zakazano stripe → 23.6 / 24.05 ·
v07 reminder → 26.6 · v08 Termini tab tap → 29.45 · Pomjeri / Otkaži stripes → 30.3 / 31.0 · v09 Mirza in the chair → 33.6 / 34.6 ·
end card fully drawn → 38.1.

QA — real seconds (build 2, 2026-11-29, film 36.33 s; frames in snaps/v2/frame-at-*.png, contact sheet snaps/v2/contact-sheet-1.jpg):
frame 0 → 0 · v01 ringing phone → 1.0 · v01 "Viđeno" → 2.9 · v02 Chairo + bar → 6.9 · v03 QR on the mirror → 7.6 ·
v03 QR in the scanner → 9.4 · v03 confirm sheet → 10.3 · v03 welcome (Početna) → 11.9 · v04 stripe on Zakaži termin → 14.5 ·
v05 picks → 16.1 (Kenan) / 18.4 (Fade + brada) / 20.9 (Pet 11., 17:30, sentence full) · v06 Zakazano stripes → 22.2 (headline) / 23.0 (Dan) ·
v07 reminder → 25.9 · v08 Termini tab → 28.8 · Pomjeri / Otkaži stripes → 29.2 / 30.1 · v09 Mirza in the chair → 31.6 / 32.3 ·
end card fully drawn → 35.5.

QA — real seconds (build 4, 2026-11-29, film 37.88 s, voice Sarah; frames in snaps/v4/at-*.png, contact sheet snaps/v4/contact-sheet-1.jpg):
frame 0 → 0 · v01 floating messenger (room in soft focus) → 2.9 · v02 Chairo lands on "Čero" → 7.6 · v03 QR on the mirror (sharp) → 8.6 ·
v03 QR in the viewfinder (mirror soft) → 10.3 · v03 confirm sheet → 11.5 · push + stage wipe → 13.4 · v04 stripe on Zakaži termin → 15.4 ·
v05 picks → 17.3 (Kenan) / 18.9 (Fade + brada) / 20.9 (Pet 11., 17:30) · v06b "Zakazano!" stripe → 23.4 (label) / 24.2 (headline) ·
v07 reminder → 26.9 · v08 Pomjeri / Otkaži → 30.2 / 31.6 · v09 Mirza in the chair → 33.8 · end card fully drawn → 36.5.
