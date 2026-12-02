# Chairo — "Kako radi" · SPEC

<!-- Brief written by the orchestrator on 2026-11-29. The user asked for this film to be made end to end
     without questions, so the direction, script and defaults below were chosen, not picked by the user. -->

GOAL:
A barbershop posts this on its own Instagram to tell its community: "you don't have to call us or wait for a reply
any more, you book us in the app". The viewer FEELS the small relief of not phoning a busy shop, LEARNS the whole
client journey in Chairo (join with the shop's own CODE → Zakaži termin → barber, service, day, time → Zakazano →
reminder the evening before → move or cancel in Termini), and leaves with: "Vidimo se u stolici."

AUDIENCE:
The shop's CLIENTS (not barbers): men 16–45 in BiH who follow their barbershop on Instagram, scrolling Reels,
sound often off → Bosnian subtitles on the story part. The film is spoken BY THE SHOP ("kod nas", "naš kod").
Round 5: EVERY SHOP GETS ITS OWN VERSION. `config.js → shops` holds one entry per barbershop (name + join code from the
admin panel; address optional and never invented); `SHOP=<id> npm run build` picks one, `node tools/render-shops.mjs` renders
them all (`renders/kako-radi-<id>-final.mp4`). Master v6 = `stefan` (Barbershop Stefan, code MICA). NO QR in the film: clients join the app with the shop's code.
Round 13: WEB BOOKING exists (chairo.app/book/<code>, the SAME code as the join code; a client books in the browser, no app) and the film
shows it in one beat (w01) for clients without the app.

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
  phone, a small printed CODE card stuck on the mirror ("Kod salona" + the shop's code big, Plus Jakarta Sans 800 tracked,
  auto-fitted + a small chair mark "Zakaži preko Chairo"), and (round 5) the SHOP SIGN over the mirror: a dark-green painted
  lettering board with a brass inlay, the shop's name in cream capitals (auto-fitted; two lines when long), hung on two wires.
- phoneShop: the shop's phone on the counter, ringing / buzzing (generic call screen "Dolazni poziv", no brand).
- phoneMirza: Mirza's phone. Screens, all with REAL copy (bsaas-app i18n, see SHOTS):
  messenger (generic "Poruke" look) → "Pronađi svoj salon" with the code typed into "Kod salona" (iOS keyboard) → join confirm →
  welcome → Početna → booking flow →
  Zakazano → lock screen with reminder → Termini tab with the booking card.
- turn: the word "Chairo" with a thin bar BELOW the letters (not a highlighter).
- endCard (round 5): a COLLABORATION lockup on the dark card: the shop's name as a wordmark (capitals, 800, tracked; two lines when
  long) · "×" · the chair logo (draws itself) + "Chairo"; then "Termine sad zakazuješ preko Chairo", "Kod salona: {code}" (the code
  is the call to action: biggest, 800, tracked), chairo.app small.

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
  v03  (round 5) the mirror: the code card, sharp, readable ≈ 1.3 s ("Prvi put?") → the phone rises (the mirror racks out of
       focus) on "Pronađi svoj salon" / "Unesi kod svog salona ili skeniraj QR kod u salonu." / field "Kod salona" (focused,
       placeholder "npr. FADEKING") / "Nemaš kod? Pitaj svog frizera, nalazi se u profilu salona." / Nastavi / iOS keyboard. The
       code is TYPED letter by letter, the last letter as he finishes saying the code (key lights + pop-up, one soft key click each) →
       Nastavi (tap) → the keyboard drops as "Tvoj salon / Je li ovo tvoj salon?" comes up (shop row, message, "Pridruži se:
       {shop}" / "Nije moj salon") → tap Pridruži se (≈ on "nas") → Početna "Dobro došli u salon {shop}" → push into the phone.
       The app's "ili / Skeniraj QR kod" card, the camera and the friend-invite row are left out (the code is the one way in).
       ·  VO "Prvi put? Unesi naš kod {KOD} i odmah si kod nas.", key clicks, 2 taps
  v04  Početna: "Ćao Mirza", "Tvoj salon" Brko Barber card, stripe on "Zakaži termin", tap.
  v05  booking flow (use `lib/screens.js` flow; add a service step only if it matches the design board / app):
       barber Kenan → usluga → dan → vrijeme → "Zakaži".  ·  a tap sound per pick
  v06  "Zakazano" (service, price in KM, Dan / Vrijeme, Plaćanje "U salonu", Gdje = the address, or the shop's name without one,
       "Dodaj u kalendar", "Gotovo"); stripe over Dan / Vrijeme.  ·  payoff sound (big, clean)
  v07  lock screen, evening: notification "Sutra imaš termin" · "Fade · Kenan, sutra u 17:00"
       (copy.ts booking_reminder, kind evening — match the service/time to the booking shown in v05/v06).
  v08  Termini tab → the booking card → stripe over "Pomjeri" and "Otkaži".  ·  tap
  v09  back in the shop, same mirror (the sign with the shop's name above it): Mirza in Kenan's chair, Kenan smiles.
       ·  VO "Vidimo se u stolici."
  end  (round 5) "{shop} × Chairo": the shop's wordmark comes DOWN, the Chairo mark comes UP with the chair drawing itself,
       both accelerate into each other and LOCK on one frame: the × snaps in (scale + quarter turn), both marks recoil a few px,
       the music's one accent hit lands there. Then "Termine sad zakazuješ preko Chairo", "Kod salona: {code}", chairo.app.
       2.9 s as before. No voice on the end card.

SOUND:
Voice (round 9): the user's own voice (native Bosnian, phone recordings, `snimak/ja/`, see NARACIJA.md): r01 = the shared lines,
r02–r08 = one file per shop (v02 + v03). One file per line style (README §4 C): each line cut at the silences (from / to), tempo 1.0.
Light clean-up only: high-pass 80 Hz, mild FFT de-noise, mild 2:1 compressor; level-matched to −19 LUFS (per file, then per line,
±3 dB cap); short fades, no breaths or lip clicks. The picture is timed from his words (gaps + cues in config.js). He says the app
"Čairo" (r04: "Čero"). No subtitles (config `captions: false`).
(Rounds 1–3: edge-tts stand-in; rounds 4–8: an ElevenLabs stand-in, files kept in snimak/tts/, not used.)
Music: energetic, ~108 BPM, PERCUSSION ONLY synthesized in tools/build.mjs (kick, claps, shaker, knuckle knocks,
finger snaps, scissor snips) — no bass, no melody, no instruments (the user has asked before for no melodic music).
Builds at the turn and at Zakazano, never drops out at a cut, ducked under the voice. One sound per story beat:
buzz (v01), whoosh (v02), taps, payoff on Zakazano, notification (v07). Master −14 LUFS, ≤ −1 dBTP.
Voice ≥ 10 dB over the music under every line (measured per line, `assets/audio/levels.json`).

LOOK (round 4): no hands. Wherever the phone is held (messenger, QR scan, join) it floats centred in the frame, full phone
with margin, a soft shadow behind it, the scene behind it out of focus (CSS blur on the scene's focus wrapper, rack focus as
the phone comes forward). (Round 5: no camera view any more; the code card is read sharp before the phone comes up.)

BANNED:
WhatsApp/Viber/iMessage marks (generic messenger only) · logo in a corner · titles above the phone during the app demo ·
text that moves while it is being read · running labels · stacked sound effects · invented app features, copy, prices
or codes (round 5: only the shop's REAL code from config.shops; FADEKING = the app's own placeholder, test entry only;
no QR, no invented address; round 13: web booking only as the REAL page chairo.app/book/<code> with the site's own bs copy, no
browser brand marks) · red circles · melodic/instrumental music · glow, decorative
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

QA — real seconds (build 5, 2026-11-29, film 39.05 s, shop stefan "Barbershop Stefan" / MICA; frames in snaps/v6/, contact sheet
snaps/v6/contact-sheet-1.jpg, per shop snaps/shops/<id>.jpg):
frame 0 (sign + code card) → 0 · v01 messenger → 2.9 · v02 Chairo → 7.6 · v03 code card on the mirror (sharp) → 8.2–9.4 ·
v03 typing MICA → 10.50 / 10.66 / 10.82 / 10.98 · Nastavi → 11.49 · confirm sheet → 11.7–12.9 · Pridruži se → 12.94 · Početna →
13.22 · push → 13.66–14.46 · v04 stripe on Zakaži termin → 15.8 · v06b Zakazano → 24.0 · v07 reminder → 27.0 · v08 Pomjeri / Otkaži →
31.5 / 32.6 · v09 closing shot with the sign → 33.8 · end card → 36.15, lock "{shop} × Chairo" → 36.79, end → 39.05.

## Round 13 — web booking (2026-11-30, template Zile; the other shops after approval)
Source of truth for the page: `bsaas-landing` (read only) — copy = `src/content/book.ts` (`bs`, word for word); look =
`components/auth-card.tsx` (near-black page, "chairo." wordmark, card #181818 r 28 + top radial highlight + inset 1 px ring),
`booking/booking-ui.tsx` (StepHeader: back arrow from step 2, shop name 14 px bold 65 %, 4 px bar white/10, cream fill = step/5;
StepTitle 28 px bold −0.03em; OptionRow rounded-2xl white/8), `booking-steps.tsx`, `booking-summary.tsx`, `booking-flow.tsx`;
dates as `lib/booking-time.ts` writes them; font Geist (`assets/fonts/geist-latin*.woff2`).
  v08b  (unchanged) Termini, stripes on Pomjeri / otkaži.
  w01   VO "Nemaš aplikaciju? Zakaži preko našeg linka." (shared by every shop; the URL is on screen only, never spoken; STAND-IN edge-tts
        Goran until the user records it). One continuous phone-led scene on the app stage (same camera language, no hands, no titles):
        app switch (Termini out left, a GENERIC browser in from the right: dark toolbar, one plain rounded address bar with a lock, no
        Safari / Chrome marks) → a new tab, the bar focused above the keyboard, empty, on "Nemaš aplikaciju?" → `chairo.app/book/{code
        lower case}` typed letter by letter over "Zakaži preko našeg" (key light + pop-up + soft key click) → "Idi" on "linka" → the
        keyboard drops, the bar rides on it to the bottom (the link stays readable), the page fades up 6 px (animate-fade-up) →
        Izaberi frizera → tap Kenan · Izaberi uslugu → tap Fade + brada (45 min, 20 KM) · Izaberi dan i vrijeme → tap pet 11 → tap 17:30
        (fills cream) · ("Tvoji podaci" + "Upiši kod iz emaila" skipped: a clean eased swap) → "Termin je zakazan" + "Potvrdu s linkom za
        otkazivanje poslali smo na mirza@email.com." (a clearly generic demo address) + the summary card (Broj rezervacije K7M2QX demo ·
        Kada petak, 11. decembar 2026. u 17:30 · Frizer Kenan · Usluga Fade + brada · 20 KM · Salon = the shop's name; no address /
        phone: config has none) → white stripe over "Termin je zakazan". The montage runs on into the gap before v09 (v09 gap 3.5 s).
        Sound: key clicks, a tap click per pick, a light payoff (the chime at 0.5; Zakazano 1.15).
  v09   (unchanged) the shop. End card: the small line = `chairo.app/book/{code lower case}` (was chairo.app).
  maxLength 36 (target ≤ ~35 s).
QA — real seconds (build 13, Zile, film 34.93 s; snapshots snaps/v13/, contact sheet snaps/v13/contact-sheet-1.jpg):
v08b Termini → 22.6 · app switch → 22.83–23.33 · empty focused bar → 24.3 · URL typing 25.05–26.13 · "Idi" → 26.29 · page → 26.53 ·
Kenan → 27.03 · Fade + brada → 27.65 · pet 11 → 28.25 · 17:30 → 28.65 · "Termin je zakazan" → 29.10, stripe 29.40 · cut to v09 → 30.21 ·
end card with chairo.app/book/zile → 34.5.
