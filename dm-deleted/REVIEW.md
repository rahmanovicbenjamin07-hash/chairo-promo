# Review — What if every DM got deleted tonight? (draft 3)

## Draft 3 changes
- The countdown opens on 0:05 (was 0:08): `trimStart: 3` in config.js cuts the first 3 s off the head of the film,
  so the bubbles pop at 5 s and everything after moves up 3 s. Film = 61 s (1830 frames).
  **All times in config.js are on the story clock**: film time = config time − 3. Set `trimStart: 0` to get the 0:08 opening back.
  The title (3.1–7.4) and the two midnight captions were re-timed to fit; the intro music is laid out from the new start.
- "NO DMs" + the chair mark: a vinyl strip across the bottom of the Chairo barber's window, readable from the whip-pan
  landing through the freeze and the slam (`lib/world.js`, "the vinyl strip").
- Render: `renders/dm-deleted_2026-11-04_15-03-46.mp4` — −15.3 LUFS, −1.3 dBTP; the freeze (film 48.0–48.75 s) is still −91 dB.
  Stills re-pulled at the new film times.

## Draft 2 changes
- HUD "FAMILY PHOTOS LOST" → "MEMORIES LOST"; it climbs ~20% faster (to 7.49 bn instead of 6.24 bn over the same 11 s).
- End-card heading: "Don't waste your time in DMs." (was the opening title repeated). Change `endCard.title` in config.js to try another.

Render (current): `renders/dm-deleted_2026-11-04_15-03-46.mp4` — 1080×1920, 30 fps, 1830 frames, 61.0 s.
(Times quoted below this point are draft 1 story-clock times; subtract 3 s for the film.)
Stills: `renders/stills/` (one per beat, 21 frames, pulled from the MP4) + `contact-sheet.jpg`.

## Creative calls
- Built straight from the brief (no directions round, as asked). It's the first project here with a real 3D world:
  Three.js in the root `index.html`, one `renderAt(t)` in `lib/world.js`, seeked by HyperFrames' `hf-seek`.
  Overlays (title / HUD / captions / slam), the phone and the end card are ordinary sub-compositions on top.
- One continuous shot: the camera never cuts; it eases between eight named shots in `config.shots`, drifts, and pushes in
  while it holds. Depth of field is a real post pass (focus = the shot's look point), so the focus rule holds on every beat.
- Times are in **seconds**, not beats (the brief is in seconds). Only the feature section sits on a grid (120 BPM from the landing).
- The world keeps the house look: flat-shaded low-poly, the cream/ink brand only on the overlays, the real Raspored screen on the phone.
- Extra beats I added: the barber's empty "Chats" list floats by his phone; the HUD's "CLIENTS LEAVING" ticks in step
  with people walking off; the cut-off caption arrives word by word so the freeze catches it mid-line; the CHAIRO slam
  rides up to sit above the phone; the HUD snap says "BOOKINGS LOST 0 · WITH CHAIRO"; the Chairo barber's window has the
  little chair mark on the glass and its sign carries the chair icon (visible, but only noticed after the slam).
- Phone screen = Raspored for Subota, 7. novembar, fully booked — the answer to "Saturday is fully booked. With who?".

## Things to decide (the brief vs. the house rules)
- **"Every euro"** (the brief's caption) vs. **KM** (the app). The caption says euro, the app screen says KM, and the bars
  card shows no currency at all. Change `captions` in config.js if the film is for Bosnia.
- **"No-shows? Blocked."**: I haven't verified that blocking a client exists in the app (§5, "don't invent features").
  The card shows "2 no-shows" + a BLOCKED stamp. Swap the feature in `config.features` / `phone.html` if it doesn't exist.
- **Language**: captions, title, HUD and the feature cards are in English (the brief's copy); the phone screen is the real
  Bosnian app. The cards' micro-copy ("214 clients · only you", "every 3 weeks", "No-show", "BLOCKED", "bookings counted")
  is mine.
- Glowing bubbles: the brief asks for glow, and the house list bans it. I followed the brief (soft halos only on the DM bubbles,
  phones and street lamps).

## Measured
- `check`: 0 errors. 2 warnings kept on purpose: the HUD subline (21 px) and the end-card footnote (21 px) are under the
  28 px floor because the brief asks for "tiny uppercase" lines.
- Final mix on the render: **−15.5 LUFS integrated, −1.2 dBTP**, LRA 13.6 LU (the quiet bridge and the freeze are on purpose).
- Freeze: 51.05–51.70 s measures −91 dB on the render (digital silence), then the click + slam at 51.75, the whoosh at 52.5,
  the bass hit at 53.0 (−1.6 dB peak).
- Stems before mastering: music −14.6 LUFS, fx −14.9 LUFS. The master limiter takes at most 3.6 dB off (the bass hit).
- Render: 1 min 47 s on this machine (hardware GPU, screenshot capture).

## Only looked at, not heard
- The sound was measured, not listened to. Music, ticks, the midnight wipe, the crack, the tape-stop, the bells and the
  120 BPM groove are synthesized in `tools/build.mjs`. The ambiences and one-shots are the project's existing files:
  `street.mp3`, `shop-ambience.mp3`, `clipper.mp3` (from video2), `room-night.wav` (chairo-307), `pop`, `whoosh-short`,
  `impact-bass-1`, `click-soft`, `haptic` (kosa-raste). `street.mp3` is low-passed under the night; if it reads as traffic,
  lower its envelope in `place("street.mp3", …)`.
- No voiceover file exists in the project, so the captions run on their own, as in the reference.

## Weakest shots
- The people are simple block figures. Their reactions (looking at phones, then at each other; the clients' glances)
  read at 1080 px but are small.
- 22.6 s: a walker crosses close to the camera in front of the family window. It's out of focus and only for a moment, but it's there.
- The whip-pan is a 0.5 s ease plus a shutter smear. It reads as fast, but there's no motion blur on the 3D objects themselves.

## Edit points
- Every caption, HUD label/range, time, camera shot, light key and story event is in `config.js`.
  Run `node tools/build.mjs` after changes (rewrites the timeline + re-synthesizes and re-masters the sound), then `npm run check`.
- Camera framing: `shots` (pos / look / fov / aperture). The look point is also the focus point.
- Time of day: `light` keys; the presets themselves are `PRESETS` at the top of `lib/world.js`.
- The town layout and people are in `lib/world.js` (buildings ~line 200, people/walkers ~line 470, story props ~line 600).
- Sound levels: `audio.musicVolume / fxVolume / ceiling` in config.js. Individual sounds: the `place(...)` calls in `tools/build.mjs`.
- `npm run render`. Stills: see the ffmpeg loop in this review's history or pull frames from `renders/*.mp4`.
