# Review — Barber, off the clock · D

A copy of `../off-the-clock-c` (left untouched), changed to the user's third round of notes (2026-11-06).
Render: `renders/off-the-clock-d_2026-11-06.mp4` — 1080×1920, 30 fps, 27.2 s (same length as C).

## What changed from C
- **New opening line**: "Are you the barber who's getting interrupted?" (0.4–2.4 s), also the on-screen headline
  ("Are you the barber / who's getting *interrupted?*").
- **Blank back wall**: the barber-pole lamp (and its red light), the BARBER poster, the shelf of tools and the window + curtain
  are gone from `lib/room.js`. Behind him is only the plain wall and the couch; the floor lamp and plant at the sides stay.

## Measured
- `npm run check`: 0 errors, 0 warnings. Snapshots in `snaps/`.
- Voice is still the temporary Kokoro af_heart.

## Edit points
- Voice lines, headline, times: `config.js` → `node tools/build.mjs` → `npm run check` → render.
