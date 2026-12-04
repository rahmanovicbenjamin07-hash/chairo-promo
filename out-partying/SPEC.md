# Chairo — "While they're out partying" · SPEC

<!-- v7 (round 7, 2026-12-02): the owner's v6 notes → (1) every huss segment is a longer raw stretch of trend.mp3 (bed pre-roll + the
     whole breath + its tail, 30 ms in / 80 ms out, adjacent non-overlapping source stretches), the per-breath music duck is gone,
     the music sits at one fixed −4 dB; (2) the CTA plays over the continuing scene: on the 8.25 hit the camera eases back out of the
     POV (the orbit reversed) to frame 0's wide framing by 9.45, a dark glass (50 % deep + 14 px backdrop blur) comes over it, he
     keeps breathing (three whole raw triplets, chest heaves), the four lines come ~0.4 s apart on huss / beat hits, the logo
     draws on deep; (3) the caption is "dok su svi / u izlasku btw". 15.79 s. SHOTS (v7) / SOUND (v7) / CLOSE (v7) below. -->
<!-- v6 (round 6, 2026-12-02): the owner's v5 notes → (1) the hand + phone keep v1's hook pose for the whole film (no wrist turn or
     roll toward the lens); the POV camera is placed in the phone's frame (config.js rig.pov a 20 / phi 75 / D 1.2: above his
     forehead, screen 0.2° rolled, 20° off-axis), orbit 1.0–2.0, push to 2.32; (2) booking 1 tightened to 0.53 / 0.50 s between
     huss (was 0.83 / 0.635), everything after it 0.435 s earlier; (3) the CTA has no voice: "Napiši" → FRIZER → "u komentar" →
     the chip, one line per music beat, the sender pills dim behind, logo on a beat; 16.75 s. SHOTS / SOUND / CLOSE below are v6. -->
<!-- v5 (round 5, 2026-12-02): the owner's v4 note ("why did you change the huss … cut it out from the old sound and put it on top")
     → the huss is v3's trend.mp3 audio, raw, at v3's exact film times (config.js huss.segs; no filter/gate/compressor/rate, one gain
     + 8 ms edge fades), on top of the continuous music; the music gives way under each breath (music.hussDuck). Picture = v4. -->
<!-- v4 (round 4, 2026-12-02): the owner's v3 note → the background is only source/music.mp3 (one read from track 2.193 s), the
     trend.mp3 bed and its loops are gone, the huss breaths are clean one-shots on the hook triplet, every booking tap, the dark and
     the logo hit; the chip rises on "i dobij"; the phone no longer goes edge-on mid-orbit. SOUND is v4; the rest v3. -->
<!-- v3 (round 3, 2026-12-02): the owner's v2 notes → the music bed source/music.mp3 under everything (start 0.27 s, 62.4 BPM; the
     huss edit on top), v1's hook pose back (phone facing his eyes, v1's finger/thumb thickness and skin in the wide shot, easing to
     the v2 hand in the orbit), a CTA voice (edge-tts stand-in, ElevenLabs TTS not allowed by the key), a smaller/darker POV hand on a
     tighter over-the-shoulder lens, a pass over Mirza. OUTPUT / SHOTS / SOUND / QA are v3; the rest v2. -->
<!-- v2 (round 2, 2026-12-02): the owner's v1 notes → the clip re-edited from its own pieces so each booking reads (~2.45 / 1.95 /
     1.6 s), a fast FRIZER comment CTA on reused triplets before the logo, over-the-shoulder POV, slimmer hand, gold in the room.
     OUTPUT / SHOTS / SOUND / CLOSE / QA are v2; LOOK / MOTION are v1 except where SHOTS (v2) says otherwise (POV over the shoulder,
     push 1.05× + creep 1.08×, slimmer hand, the shop front + second chair, gold in the room).
     Phase 3, 2026-12-02. Direction A "Zadnji u radnji" + B's light escalation (owner's pick). No voice: the film is timed
     from the owner's clip source/trend.mp3 (beats measured, see SOUND). Copy checked against dizajn.html + poziv/directions/shared/dz.js. -->

GOAL:
Feel: the trend joke, aimed at barbers. Everyone's out partying, and Kenan is sitting in his own barber chair in the dark shop, filling
Friday so fast it's funny. It's a little smug and grinding, never sad: the light warms with every booking.
Learn: booking a regular takes **three taps** in Raspored: "Zakaži" on a free row, the client from "Nedavni klijenti", "Dalje". Do it three
times and the day is full.
Viewer leaves with: the caption itself, **"dok su svi u izlasku btw"** (v7; v1–v6 "while they're out partying btw"), a Friday with no "Slobodno" left, the ask **"Napiši FRIZER u
komentar · i dobij aplikaciju besplatno"**, then the Chairo logo.

AUDIENCE:
Barbers and shop owners in BiH, scrolling TikTok/Reels. They know the trend sound. v7 (owner): the caption is Bosnian, "dok su svi u
izlasku btw" (v1–v6 kept the trend's English, word for word). All app copy is Bosnian (board copy). Sound-on is the trend's point, but the film also reads with sound off:
caption → POV → rows landing → the light going gold.

OUTPUT:
HyperFrames, 1080 × 1920 portrait, 30 fps, **15.79 s** (v7; v6 16.75, v3–v5 15.65, v2 14.69). No voice (v6); the CTA lines sit on huss / music-beat hits (`config.js ctaPlan`); every other time comes from the clip's
measured beats mapped through the arrangement (`config.js arr` → `arrange()` → `Z.beats` in film seconds → `cues()`); none are typed
into `lib/film.js`. Low-poly night 3D (Three.js, `lib/world.js` + `lib/kit.js`). Phone screens are real DOM screens captured as
textures (`lib/phones.js` + `tools/capture-screens.mjs`).

ONE SELLING POINT:
**The barber books a regular client into a free slot in Raspored in three taps**: free row "Slobodno · 30 min" → **"Zakaži"** →
sheet "Kome zakazuješ?" → a name under **"Nedavni klijenti"** → **"Dalje · usluga i vrijeme"** → the booked row lands, e.g.
"Haris · Fade · do 16:30 · 15 KM". (Board: `dizajn.html` Raspored + sheet; memory.md app truth "Barber books a caller". As in poziv,
the service/time step after "Dalje" is **not shown**, because it isn't designed.)

LOOK:
- Direction A's set (`directions/a/scene.js`): the ovako shop after closing. Lights off, only the LEFT wall sconce lit (warm shade, no halo
  sprite), the right one off, a cold city window with the moon, the broom leaning on the wall, the bench, the chequer floor. Cold blue/violet grade.
- Kenan (dark tee, no apron) sits back in his own chair, the phone in his RIGHT hand, the screen lighting his face cool-white. Bend his left
  arm on the armrest a little (A's weak point).
- **B's light escalation**: cold → warmer → warm → **gold**, one step per booking (grade + phone light + sconce). This is the
  off-the-clock/ovako "gold flood", growing out from the phone. No bloom, no glow blobs.
- Phone: one rounded iPhone (the `lib/iphone.js` look, one clean bezel), the same object from wide to POV. Its screen is the board's
  **dark Raspored** (dz.js `raspored` markup, background `#0b0b0b`, cream text), with the status-bar clock at **23:40**.
- Hook caption (A's style): white, Plus Jakarta Sans 700, 76 px, lowercase, a thin dark outline (2 px, 55 % black, paint-order stroke)
  + a soft shadow, two lines, centred above his head on the dark wall, box y ≈ 215–390, inside the safe zone (top 192 / right 140 /
  bottom 384 px clear).
- End: dark ground `#0b0b0b`, the chair logo draws stroke by stroke, "Chairo", `chairo.app` (the `lib/cta.js` brand close, alone).

OBJECTS:
- `shop`: A's set as built in `directions/a/scene.js` (walls, wainscot, mirror + station, window with the night city, sconce L lit / R off,
  broom, bench, chequer floor). Nothing else in it.
- `chair`: the barber chair at the origin (black leather, chrome base), facing +z.
- `kenan`: sitting back, relaxed. Elbows down, wrists nearly straight. Right hand grips the phone (palm on the back, thumb over the near
  edge, four fingertips over the far edge; `a/qa-hand*.png`). The thumb is the only thing that taps. Face in the upper third in the wide shot.
- `phone`: rounded iPhone in his right hand; the screen texture is the captured DOM screen for time t.
- `raspored` (before, Friday): the board's dark Raspored, verbatim markup, with the **before-state edits below** (as poziv did):
  - title "Raspored"; week strip Pon 5 · Uto 6 · Sri 7 · Čet 8 · **Pet 9 (selected)** · Sub 10
  - day "**Petak, 9. oktobar**" (string from the board's client side), count "**5 termina · 85 KM**"
  - rows: 09:00 Faruk · Skin fade · do 09:40 · 18 KM / 11:00 Tarik · Fade + brada · do 11:45 · 20 KM / 12:00 Pauza · ručak · do 13:00 /
    13:00 Adnan · Fade · do 13:30 · 15 KM / **16:00 Slobodno · 30 min · Zakaži** / **16:30 Slobodno · 30 min · Zakaži** /
    **17:00 Slobodno · 30 min · Zakaži** / 17:30 Dino · Fade + brada · do 18:15 · 20 KM (Dino's own Friday 17:30 booking from the board's
    client flow) / 18:15 Edin · Klasično · do 18:45 · 12 KM
  - no now-line ("SAD") because Friday is in the future; bottom bar as the board's ("Raspored" active, "Zakaži klijentu" button).
- `kome`: the board's sheet, verbatim: "Kome zakazuješ?" · Iz aplikacije · Gost · "Ime ili broj telefona" · **Nedavni klijenti**:
  Dino "Fade + brada · prošli put 23. sep", Mirza "Fade + brada · danas 13:00", Haris "Fade · danas 09:00", Emir "Samo brada · 2 sedmice"
  · "Dalje · usluga i vrijeme". Up for ~0.4 s per booking; not meant to be read.
- `rows` (landed, the only text that must read):
  1. 16:00 **Haris · Fade · do 16:30 · 15 KM** → count "6 termina · 100 KM"
  2. 16:30 **Emir · Samo brada · do 16:50 · 8 KM** → count "7 termina · 108 KM"
  3. 17:00 **Mirza · Fade · do 17:30 · 15 KM** → count "8 termina · 123 KM"
  (Prices are the board's: Fade 15, Fade + brada 20, Skin fade 18, Klasično 12, Samo brada 8 KM. Check: Wednesday's "7 termina ·
  108 KM" = 15+8+18+20+12+15+20. Durations come from the board's rows: Fade 30 min, Samo brada 20, Skin fade 40, Fade + brada 45, Klasično 30.)
- `stripe`: the white highlight pass (thin, soft-ended, left → right, clipped to the row's radius), once per landed row.
- `caption` (`hook`): "dok su svi / u izlasku btw" (v7, owner; v1–v6 "while they're out / partying btw").
- `light`: the grade + phone light + sconce state: `cold` → `warm1` → `warm2` → `gold`.
- `ground` + `brand`: `lib/cta.js` dark ground and brand close (chair, "Chairo", `chairo.app`).

MOTION:
- **One continuous camera, no cuts** until the dark fade. The wide shot (A's hook cam: front three-quarter from his left, waist-to-knees,
  face ≈ 31 % height) drifts ~0.5 % from frame 0.
- Triplet 1: three breath heaves of his chest/shoulders, one on each huss, plus a tiny camera "breath" (≤ 1.5 % push each, eased back).
- The move (1.00–2.20): one eased **orbit** around his right side, constant ~0.9 m radius, rising, ending ~0.35 m above/behind his right
  shoulder and looking down at the phone. His shoulder edge stays just in frame, the camera never crosses his head, no roll. It flows straight
  into a gentle **push to 1.10×** that settles at 2.20. Then a barely-there continuous creep to **1.15×** by 5.62 (never stepped, so text
  doesn't visibly move while it's read). In POV the whole phone is in frame with margin and the free rows sit near frame centre.
- Caption: on screen from frame 0 at full opacity (it's the thumbnail), never moves, **dissolves 1.15–1.60** while the orbit is still
  gentle, so it's gone before the phone takes the centre (house rule: no titles over the app).
- Taps: Kenan's real thumb dips onto the target on each huss **onset** (the onset rises 10–20 ms before the peak), with a small press state on
  the tapped element. No finger dot (it's his thumb in 3D).
- Booking (three taps, ~0.45 s): tap 1 "Zakaži" on the next free row → the sheet slides up (0.18 s, power3.out) · tap 2 the name in
  Nedavni klijenti (row highlights) · tap 3 "Dalje · usluga i vrijeme" → the sheet slides down, the free row's contents fade out and the
  booked row **staggers in element by element** (avatar → name → service · do → price, 0 → 100 %, ~0.04 s apart; never a full frame
  first) with a short settle and no bounce → the header count changes on the landing → the white stripe passes over the new row.
- Light: one eased step per landing (≈ 0.4 s, sine.inOut): grade warmer, phone light from cool-white to warm, sconce up a notch. Booking 3
  lands in full gold.
- Close: the dark ground dissolves in over 5.62–6.05 (≥ 0.4 s, no leftover frame), then the brand close.
- Rules: effects dissolve and never vanish in one frame; only one Kenan; nothing clips (thumb/phone/arm); his face parts move with his head.

SHOTS (v7, film seconds; 0–8.25 = v6 except the caption text):
  b0/b1 0.00–1.00 wide hook, caption **"dok su svi / u izlasku btw"** (same style, box, dissolve 1.15–1.60)
  b3–b5 bookings as v6 (2.675 / 3.205 / 3.705 · 4.685 / 5.31 / 5.71 · 6.65 / 7.04 / 7.39), 7.70 payoff
  b6  **8.25 hit**: the camera eases back out of the POV along the orbit reversed (sine in-out, 8.25–9.45) to frame 0's wide framing
      exactly (drift / push / creep back to 1, DoF back to the hook's); his hand + phone never change pose (only the hand's look eases
      back to the hook's thicker fingers / v1 skin). The light stays gold. 8.25–9.25 a dark glass fades over the scene
      (`cta.glass`: rgba(11,11,11,0.5) + backdrop-filter blur 14 px, saturate 0.85). He keeps breathing: a chest heave on every CTA huss.
  b6' lines: **9.256** "Napiši" · **9.656** FRIZER (music beat + triplet A huss 1) · **10.101** "u komentar" (A huss 3) · **10.521**
      chip "i dobij aplikaciju besplatno" (triplet B huss 1); rises 0.36–0.48 s (power3/power4 out), then still. Full stack 10.52–12.44.
      Sender pills from 9.81, dim, between the glass and the lines (10 % behind them). Triplet C 11.58 (music beat) in the hold.
  b7  12.44 the stack lifts away while deep fades over the glass (0.45 s) → **12.49** (beat) logo hit, the chair draws 12.69, "Chairo"
      13.09, chairo.app 13.59, held to 15.79; music fades over the last 1.3 s

SHOTS (v6, film seconds):
  b0/b1 0.00–1.00 wide hook, v1's pose (unchanged), triplet 0.61 / 0.825 / 1.01
  b2  1.00–2.00 orbit round his right side and up to **above his forehead** (`rig.pov` a 20° off the screen normal toward the phone's
      top, D 1.2 m, fov 10.5°), push to 1.10× by 2.32. **The hand and phone never change pose**: the screen faces his eyes from frame 0
      to the end; the camera finds the angle where it reads upright (0.2° image roll, no camera roll). 2.36 pass over 16:00
  b3  booking 1: **2.675** Zakaži · **3.205** Haris · **3.705** Dalje (0.53 / 0.50 s; v5 0.83 / 0.635) · 3.815 lands · 4.115 row pass
  b4  booking 2: 4.685 · 5.31 · 5.71 · lands 5.82 · pass 6.13
  b5  booking 3: 6.65 · 7.04 · 7.39 · lands 7.50 · pass 7.81 · 7.70 payoff
  b6  CTA 8.19–13.45, no voice: **8.25 hit** the dark · **8.69** "Napiši" · **9.66** FRIZER (letter by letter, gold extrusion) ·
      **10.62** "u komentar" · **11.58** chip "i dobij aplikaciju besplatno" — each on a beat of the song, words rising 0 → 100 %
      (power3/power4 out), then still; sender pills float up behind from 9.81 (64–76 % size, ≤ 44 % opacity, 10 % behind the lines)
  b7  logo 13.45–16.75: 13.50 (beat) the stack lifts away, the chair draws, "Chairo" 14.05, chairo.app 14.55, held; music fades
      over the last 1.3 s

SHOTS (v3, film seconds; 0–8.69 unchanged from v2 except as marked; the full beat table is NARACIJA.md):
  b0  0.00–0.55  wide hook, **v1's pose**: the phone faces his eyes (`rig.hookTurn: 0`; v2's 0.32 turn read as a flat strip of screen),
      v1's finger (r 8.4 mm) and thumb (Ø 22/20/18 mm) thickness and v1's skin 0xa8714c; all ease to the v2 hand/skin in the orbit
  b2  1.00–2.20  orbit to over his right shoulder, now ending further out to his right (`rig.pov.sh [-0.56, 0.46, -0.36]`) on a
      tighter lens (fov 11°, look 2 cm under the phone's centre): the phone is ~55 % of the frame width, the hand recedes (palm 12 %
      narrower, forearm Ø 8 → 6.6 cm, hand/forearm skin 36 % darker, thumb Ø 14.8/14.2/13.6 mm)
  b5  booking 3: sheet up 0.16 s (was 0.195), **7.26 a quick white pass over Mirza** (0.18 s, ends before the 7.47 tap)
  b6  CTA 8.69–12.49 (voice-timed, see SOUND): **8.69 hit** dark + comment pill · 8.86 "Napiši" · **9.24** FRIZER typed on "frizer" ·
      9.50 sent · **9.64** big FRIZER + "Napiši" / "u komentar" on "komentar" · **11.04** chip "i dobij aplikaciju besplatno" on
      "besplatno" · 11.19 sender pills · 11.33 chip pulse · voice ends 11.52
  b7  logo 12.49–15.65: **12.54 hit, on a music beat (4 beats after the dark hit)**: CTA lifts away, the chair draws, "Chairo", chairo.app,
      held; clip bed + music fade out over the last 1.3 s

SOUND (v7; owner on v6: "the huss is so cut and short its barely understandable, sounds low quality bcs its adjusted"):
- **Huss segments are longer, still raw** (`config.js huss.segs`): each is the clip's own bed before the onset + the whole breath + its
  tail, `fadeIn` 30 ms / `fadeOut` 80 ms raised cosine (both in the bed), one gain −2 dB. Neighbours from one original triplet are
  adjacent, non-overlapping source stretches (no source second used twice inside the bookings). Booking 1: Zakaži 2.10–2.40 ·
  Haris 2.40–2.70 · Dalje → accent → b2 Zakaži 2.70–3.83 (one stretch: v3 played it continuously, same offset). Emir 3.83–4.06 and
  Mirza 4.94–5.10 can't be longer (the next huss follows 0.16 s after in the source). No filter / gate / compressor / rate / reorder.
- **No per-breath music duck** (`music.hussDuck` removed). Music at one fixed level `music.gain −4` dB.
- **CTA**: three whole original triplets with tails (A 2.18–2.95, B 3.58–4.40, C 4.68–5.40), 6 dB under the booking huss
  (`huss.cta`), then the logo thump (5.45–5.76). Table + measurements: REVIEW.md round 7.

SOUND (v4; owner on v3: "why is the mp3 in background still this one … this one you put is repeating constantly sounds bad, use the
new one, and apply the huss huss sound where needed"):
- **The background is only `source/music.mp3`** (owner's track, "do i clench my fists (slowed + reverb)", commercial song, owner's
  choice; mute / copyright-claim risk on TikTok/IG/YT). One continuous, unlooped, uncut read from track **2.193 s** at film 0 to the
  end, at its own level (`music.gain 0`), the last 1.3 s faded. 2.193 = v3's 0.27 + 2 beats: at 0.27 the track's own 2.5 s fade-in
  left the hook 20–35 dB under the song; at 2.193 it is ≈ −3 dB at film 0 and full by 0.5 s. Measured 62.4 BPM (0.9615 s, first
  beat at track 0.31 s): beats still land on the dark hit (8.69) and the logo hit (12.54); the song's break (track 6.8–7.8) falls at
  film 4.6–5.6 and its drop (track 8.0) at film 5.81, on booking 2's Emir tap. Ducks: −8 dB under the CTA voice, −5 dB for ~0.12 s
  on each huss (30 ms in, 0.23 s back). `config.js music`.
- **No trend.mp3 bed, no loops.** `config.js arr` (v2's re-edit of the clip) only maps beats to film time now; no clip audio is
  played from it.
- **Huss (v5): v3's segments of trend.mp3, raw** (`config.js huss.segs` → `tools/build.mjs`; v4's `tools/huss.mjs` and
  `assets/sfx/huss/` are deleted). Each segment = the clip audio from ~20 ms before a breath's onset to the end of its tail (back at the
  clip's bed), placed at the film time v3's arrangement played it (film = beat − source second + a); triplets v3 played whole (hook
  t1, CTA T3, CTA T4) stay whole. No trend audio between segments. No processing: one gain (−2 dB) + 8 ms raised-cosine fades at the
  cut edges; the CTA triplets −6 dB more under the voice (v3's duck). Placement table + measurements: REVIEW.md round 5. The music
  ducks under each breath only as much as needed to sit it 10 dB on top (`music.hussDuck`, ≤ 8 dB, 4 ms / 80 ms); no fixed dip.
- **v6: no CTA voice** (owner: "ditch narrator"), no duck under it. CTA huss = one raw breath on FRIZER (src 3.6525–3.83) and one
  on the chip line (src 5.085–5.25), then the logo thump; the music is unchanged (one read from 2.193 s).
- **CTA voice (v3–v5, removed in v6)**: unchanged edge-tts stand-in bs-BA-VesnaNeural +18 % (`snimak/tts/v01.edge18.mp3`), "frizer" on the old T3 beat
  (9.255); level = the music's LUFS + 1 dB (`vo.lead`), the music −8 dB under it.
- Mix (`tools/build.mjs` → `assets/audio/mix.wav`, stems in `assets/audio/stems/`): music + huss + voice summed per sample, one gain
  + soft limiter to −14 LUFS, true peak ≤ −1 dBTP.
- **Picture (v4):** the chip "i dobij aplikaciju besplatno" rises on "i dobij" (10.17, was 11.04 on "besplatno") and pulses on
  "besplatno" (11.05); the stream stays at 11.19. Mid-orbit, his wrist turns the phone toward the lens from the orbit's start with a
  bump while the camera is beside it (`rig.orbitTurn` 0.3, back to v3's 0.35 by the POV), so the screen is never edge-on (~1.4 s).
  Nothing before 1.0 s changes.

CLOSE (v7): `cta: { …v6, glass: true, glassDark: 0.5, glassBlur: 14, brandDeep: 1 }` → lib/cta.js `.cc.glass .cc-ground` (dark
glass over the live 3D canvas instead of the opaque ground), faster `stack()` moves, `#cc-deep` fading in under the logo (the logo
draws on deep: thin cream strokes read cleaner on flat deep than over the blurred scene).

CLOSE (v6): `cta: { mode: "comment", stack: true, lines: { l1: "Napiši", l2: "u komentar" }, chip: "i dobij aplikaciju besplatno",
closeLines: [] }` → lib/cta.js `stack()` (four lines, `c.ctaLines`) + `stream(true)` + the brand close. No pill, no typing, no kicker.

CLOSE (lib/cta.js, v2):
- `cta: { mode: "comment", fast: true, ask: false, kicker: false, lines: { l1: "Napiši", l2: "u komentar" }, chip: "i dobij aplikaciju
  besplatno", closeLines: [] }`. `fast` = the comment CTA on a beat grid: the film's `cues()` sets cta, ctaGround, ctaIn, ctaKeys[6],
  ctaPost, ctaFinal, ctaChip, ctaStream, ctaPulse, brand, endLogo/endWord/endUrl, filmEnd (each on a huss); the component compresses
  its moves (pill 0.28 s, FRIZER slam 0.4 s, lift 0.3 s, stream 0.11 s apart). `kicker: false` skips "Besplatno / za tvoj salon".
  `closeLines: []` now renders no line divs in comment mode too. `mode: "brand"` (v1) still works. Not ported to `_template/lib/cta.js`.

BANNED:
WhatsApp/Viber/iMessage marks · logo in a corner · titles or labels over the phone during the app flow (the caption is gone by 1.60) ·
text that moves while it's read · running labels · closing slogans · stacked sound effects · invented app features or copy · dark void /
glow / decorative gradients / pill chips · emoji · two copies of a character.
Film-specific: no voice except the one CTA line (v3), no music except the owner's `source/music.mp3` (v3), no trend.mp3 audio except v3's raw huss segments (v5) (v2: the fast FRIZER comment CTA is IN, owner's note) · no push banner / "Novi termin" / "Nova rezervacija"
(the app is open) · no service/time screen after "Dalje" · no "Slobodno" left after booking 3 · no copy beyond the board's plus the
before-state edits listed in OBJECTS · no bloom/halo sprites on the sconce or the screen · no camera roll, whip or zoom-through, no camera
through his head · no sharp-cornered phone, no second phone rim · no thumb that isn't attached to the hand, no fingers through the phone ·
no client-side screens · the caption is never translated, re-cased or re-worded · no gold ring/halo at the light flood front.

QA (v3): stills of every beat in `snaps/v3/` (contact.jpg = 37 beats, 0 → 15.5); frame-0 crop vs `snaps/v1/t00.82.png`; frame diff
over all 470 frames; loudness + voice/bed levels in REVIEW.md round 3.

QA (v2): stills of every new beat in `snaps/v2-final/` (contact.jpg); frame diff over all 441 frames; seam table in REVIEW.md round 2.

QA (v1, kept for reference; v1 times):
- 0.00 frame 0 / thumbnail: caption whole and inside the safe zone, his face in the upper third, phone glow, sconce lit with no halo
- 0.82 triplet 1 mid: a chest heave is visible, the grip is correct (thumb over the near edge, fingertips over the far edge)
- 1.40 caption half-dissolved, orbit under way, the camera clear of his head
- 1.85 the orbit ends and the push starts: his shoulder edge in frame, no roll, phone upright
- 2.20 POV settled: whole phone with margin, "Raspored" + "Petak, 9. oktobar" + "5 termina · 85 KM", three Slobodno rows near centre, no caption
- 2.40 sheet "Kome zakazuješ?" up, thumb on the way to Haris
- 2.95 Haris row landed (staggered in, no full-frame pop), "6 termina · 100 KM"
- 3.30 stripe over the Haris row, the light visibly warmer than at 2.20
- 3.95 booking 2 sheet up; 4.40 Emir row + "7 termina · 108 KM" + stripe
- 5.05 booking 3 sheet up, thumb on Mirza
- 5.45 payoff: all three rows booked, no "Slobodno" anywhere, full gold, rows readable
- 5.85 the dark dissolve mid-way: no leftover frame, no double exposure
- 6.40 chair half drawn (no round-cap dot on its first frame)
- 7.20 "Chairo" + `chairo.app` settled; 7.97 last frame
- Audio (measured): huss onsets vs. tap frames within 1 frame; loop seams at ≈ 6.18 / 6.66 / 7.14 / 7.62 s without clicks
  (no level spike > 1 dB); −14 LUFS, TP ≤ −1 dBTP; silence at 8.00
- Every frame 2.20–5.62: frame diff for screen pops (memory 2026-12-01: no full-opacity content before the stagger)
