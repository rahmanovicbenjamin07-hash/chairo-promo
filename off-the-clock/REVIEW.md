# Review — Barber, off the clock

Render: `renders/off-the-clock_2026-11-06.mp4` — 1080×1920, 30 fps, 960 frames, **32.0 s**, delivery quality (~198 MB).
Quick look: `renders/preview-540p.mp4` (2 MB). Approval stills (scenes 1, 4, 5, 7): `renders/stills/`. QA frames: `snaps/t3`, `snaps/t4`.

## What was reused vs. built new
- **Reused** (from `../dm-deleted-vo-b`): the seconds-based config + generator pattern, the Kokoro voiceover pipeline
  (captions generated from the voice), the DOF post pass, the audio engine + look-ahead master, `lib/iphone.js`,
  the design's portrait SVGs, the self-drawing chair logo, fonts, sound effects (plus buzzes, thud, key-press,
  sparkle, chime, scrape, tick from `../chairo-307`).
- **New**: `lib/room.js` (the living room, the barber props, a new IK-rigged barber with face expressions, the TV picture,
  the props he holds, the 2D DM bubbles pinned to his phone), `lib/fx.js` (one screen shake shared by every layer),
  `compositions/overlay.html` (headline, counter chip, STOP, flash, chips, captions), `compositions/phone.html`
  (splash / join / booking / Today screens, finger, ripple, confetti), the cream end card, the music + effects in `tools/build.mjs`.

## Calls I made (the brief left these open, or they conflicted)
- **Brand spelled Chairo** everywhere, including the voice ("Meet Chairo").
- **Join by name** follows the brief's product rules. The design file shows joining by **QR / link**, not by typing the shop name;
  if the real app doesn't search by name, change the join screen (`phone.html`, `#s-join`) and line `j1` in `config.vo`.
  The switch rule is shown as a quiet note under the joined shop ("One barbershop at a time. To switch, leave this one first.")
  and an "ONLY HERE" lock tag on the booking header, instead of a separate 1 s beat (it didn't fit in 3 s).
- **English mock-up UI** (Fade Factory, 12-hour times, Mike/Dan/Alex), **no prices** on screen (avoids the KM/euro question).
- **32.0 s** instead of 35: the brief's scenes re-timed (hook 3 · movie 4 · game 3.2 · coffee 3.4 · STOP 1.8 · intro 3.4 · join 3.6 ·
  book 3.2 · today 3 · end card 3.4).
- **Phone in every problem shot**: in the game scene he holds the controller one-handed so the phone stays in the other hand.
- **The new booking in "Today"** is Sam at 4:00 PM, not the client's "Tomorrow 2:30 PM" (that one is tomorrow, so it can't appear today).
- **The pause** gets a 0.5 s cut back to the TV (the paused picture), so "he pauses the movie" reads.
- **End card**: cream ground so navy reads; "NOT DMs." is a darker gold (#B1812E) than the golden mood, for contrast (check flagged 1.9:1).
- House rules broken on purpose because the brief asks: pill chips, bloom/glow, one emoji in a DM ("hey 👋"), navy.

## Measured
- `npm run check`: 0 errors, 0 warnings.
- Final mix **−16.1 LUFS, −1.4 dBFS peak** (limiter at most 2.3 dB). The freeze (13.60–13.71) and the beat after "Stop."
  (14.65–14.95) measure digital silence.
- Voice lines all land inside their scenes (no line pushed late, none runs past its scene).

## Not heard
- Music, effects and the temporary voice were **measured, not listened to**. Kokoro sometimes stresses a word oddly;
  change the line's `say` or `speed` in `config.vo` and rebuild (only that line is re-spoken).

## Weakest shots
- The barber is a low-poly block figure: reactions (annoyed brows, wide eyes, exhale) read, but they're simple.
- During the coffee burst the stacked bubbles cover his face for ~1 s (kept: "buried in DMs").
- The over-the-shoulder shots put his head big and soft in the foreground, lit red by the pole lamp.
- The "Today" phone is smaller (so he shows underneath), so its rows are small; the chip carries the message.

## When the narration arrives
- Easiest: keep the timing. Put each supplied line in `assets/vo/<id>.wav` (ids in `config.vo`) and write a matching
  `<id>.json` with the same `say/voice/speed` the config has, so the build uses your file instead of re-speaking it; run the build.
- If the read is one long file: give me the file and I'll cut it per line, or re-time `at:` values in `config.vo` to it.
  Captions come from the line timings automatically.

## Edit points
- Every time, text, colour, camera shot and voice line is in `config.js`. Then `node tools/build.mjs`, `npm run check`, `npm run render`.
- Room / barber / props / poses: `lib/room.js` (poses: `poseAt`; set: "the room"; the barber: "the barber").
- Bubbles' look and stacking: `drawBubble` / `drawBubbles` in `lib/room.js`. Screen shake strength: `lib/fx.js`.
- App screens: `compositions/phone.html`. Sounds: the `place(...)` calls in `tools/build.mjs`.
