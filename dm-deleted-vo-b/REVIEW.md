# Review — What if every DM got deleted tonight? · SHORT VOICEOVER VERSION (B)

A copy of `../dm-deleted-vo` (left untouched): the couple is replaced by a teenager, and the whole film is tightened.
Render: `renders/dm-deleted-vo-b_2026-11-04_15-44-34.mp4` — 1080×1920, 30 fps, 1488 frames, **49.6 s**. Stills in `renders/stills/`.

## What changed
- **The teenager** (3rd-floor window, now his bedroom: bed, pillow, posters, a purple LED strip). He lies on his back with his phone
  glowing over his face, thumbs going, her heart bubble above him. On her "Gone…" the heart cracks; he bolts upright, grabs his head and
  shakes it "no no no", then flops back onto the mattress (a soft thump in the sound), kicks and flails, and ends with a hand on his forehead.
  VO: "Teenagers take it hardest." / "Three months of texting his crush." / "Gone… right before she said yes."
  Code: `lib/world.js` → "the teenager"; timing: `config.teen` (heartIn, crack = the VO's "Gone").
- **Shorter: 63.5 s → 49.6 s.** Teen 7.5 s, family 8 s (same four beats, VO a touch quicker), bridge 2.8 s, barbers 10 s
  ("Barbers." folded into "Their whole week lived in DMs."; the "same time?" line dropped — its bubbles still float),
  features 1.8 s apart on a 133 BPM groove (4 beats each), end card 4 s.
- The sound is now arranged from `config.sections` (dawn piano, bridge pad, barber pulse at `audio.barberBpm` 104, its layers entering at
  fractions of the section, ambience and clipper cues), so moving a section in config moves its music.
- Fixed here: the bedroom's and the family room's back walls sat exactly on the building's inner face and flickered in diagonal stripes
  (z-fighting); they are 5 cm forward now. (The earlier versions still have it, faintly, in the couple's and family windows.)

## Measured
- `check`: 0 errors (warnings: the deliberately tiny HUD subline + footnote, and one 3-info layout note).
- Final mix **−15.4 LUFS, −1.3 dBTP**; the freeze still measures −91 dB. The freeze cuts her at "The one who books thr—" (0.83 s of 1.04 s).
- Not heard: the voice and the new flop/thump were measured, not listened to.

---

# (Notes inherited from ../dm-deleted-vo)

# Review — What if every DM got deleted tonight? · VOICEOVER VERSION

A copy of `../dm-deleted` (draft 3, left untouched) with an American female voiceover.
Render: `renders/dm-deleted-vo_2026-11-04_15-25-58.mp4` — 1080×1920, 30 fps, 1905 frames, 63.5 s. Stills in `renders/stills/`.

## The voice
- One woman throughout: Kokoro-82M voice **af_heart** (American English, female), generated locally with
  `npx hyperframes tts` (Python 3.12 + kokoro-onnx in `%USERPROFILE%\.venvs\kokoro`, found automatically by the build).
- Kokoro has no emotion control, so the mood is in the delivery: speed + a small pitch shift per mood (`config.vo.moods`):
  **sad** (midnight → the bridge) 0.92× and 2.5 % lower; **tense** (the barbers) 1.12×; **happy** (from the CHAIRO slam on) 1.12× and 3.5 % higher,
  with exclamation/question marks in the spoken text where she should lift.
- She reads every caption, says "Chairo!" on the slam, and on the end card "Don't waste your time in DMs." and "Chairo dot app."
  Spoken text is spelled for speech (`say`), the caption keeps the written form (`show`), e.g. "four hundred" / "400", "ten o'clock" / "10:00".
- The freeze cuts her off mid-word: "The one who books thr—" (0.80 s of the 1.04 s line), then total silence until the slam.

## What changed from the original (only in this copy)
- Captions are generated from her timing: `node tools/build.mjs` speaks `config.vo.lines` (only new or changed lines are re-spoken,
  cached in `assets/vo/`), trims the TTS padding, levels each line to the same speech RMS, schedules them so none overlap, and writes
  `vo-timing.js` (the captions). Edit lines in `config.vo`, never `vo-timing.js`.
- Features are 2 s apart (54 / 56 / 58 / 60 story) instead of 1.5 s, so each of her lines fits its card; the film is 2.5 s longer (63.5 s).
- The heart cracks on her "gone" (17.53 story).
- Mix: the music dips 7 dB and the effects 3 dB while she speaks (`audio.duckMusic / duckFx`). Voice stem −17.5 LUFS; final render
  **−15.8 LUFS, −1.3 dBTP**; freeze measures −91 dB.

## Not heard
- The voice was generated and measured, not listened to. Kokoro sometimes stresses a word oddly; if a line lands wrong, change its
  `say` (punctuation changes the prosody) or its `speed`, run the build — only that line is regenerated.
- Other American female voices to try in one line (`vo.voice`): af_nova, af_sky. Every line is then re-spoken (~1.5 min).

---

# (Original project notes, inherited from ../dm-deleted)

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
