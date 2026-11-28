# Review — Barber, off the clock · B

A copy of `../off-the-clock` (left untouched), re-cut to the user's notes (2026-11-06).
Render: `renders/off-the-clock-b_2026-11-06.mp4` — 1080×1920, 30 fps, 816 frames, **27.2 s**. Quick look: `renders/preview-540p.mp4`. Stills: `renders/stills/`.

## What changed from A
- **Much less voice.** He drops onto the couch and exhales in silence (headline only). Five short lines in all:
  "Movie time." · "Meet Chairo." · "Clients join your barbershop by name." · "They book on their own." · "You just show up and cut."
- **Only movie night.** Game and coffee are gone; the DMs build inside the movie: one (4.9), two more (5.7, 6.1), he pauses
  the movie (6.4, cut to the TV), then the flood (7.0): he jolts, the popcorn flies out of the bowl and lands on the rug,
  six more bubbles, the table rattles, the counter runs to 17.
- **STOP has no voice.** Freeze into digital silence (8.90–9.02), then one hard hit at 9.02 (the bass impact + a cracking transient +
  a sub drop), it rings out, true silence (10.12–10.35), the swell into the white flash.
- **The usual end card**: fade to black, the chair draws itself stroke by stroke, "Chairo", chairo.app. No "CUT HAIR / NOT DMs",
  no "booking automation" (also removed from the phone's splash screen).
- Everything else (the room, the barber, the bubbles, join / booking / Today screens, the two chips) is A's.

## Measured
- `npm run check`: 0 errors, 0 warnings.
- Final mix **−16.0 LUFS, −1.4 dBFS peak**. The hook (0.2–2.9) has music and room tone only.
- Not heard: the sound and the temporary voice (Kokoro af_heart) were measured, not listened to.

## Still open (carried from A)
- Join by typing the shop's name follows the first brief; the app design shows QR / link joining.
- The voice is temporary until the real narration arrives (see A's REVIEW.md, "When the narration arrives").

## Edit points
- Times, bubbles, counter, voice lines, end card: `config.js`, then `node tools/build.mjs`, `npm run check`, `npm run render`.
- The movie-night choreography (pause, flood, popcorn): `poseAt` and "the flood" in `lib/room.js`. The STOP hit: `place("impact-bass-1…` in `tools/build.mjs`.
