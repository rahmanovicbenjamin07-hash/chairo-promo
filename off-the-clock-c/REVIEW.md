# Review — Barber, off the clock · C

A copy of `../off-the-clock-b` (left untouched), changed to the user's second round of notes (2026-11-06).
Render: `renders/off-the-clock-c_2026-11-06.mp4` — 1080×1920, 30 fps, 816 frames, **27.2 s** (same length as B). Quick look: `renders/preview-540p.mp4`.

## What changed from B
- **STOP is black, white and grey.** At the freeze (8.9) the whole picture drains to neutral grey in 0.1 s. On the hit (9.02) it drops darker.
  The DM bubbles and the "DMS TONIGHT" chip go grey with it; the red STOP sign is the only colour left. Back to colour on the white flash (10.8).
- **She opens with a question** (0.4–3.1): "Do you ever get interrupted when you're trying to relax?" It is also the on-screen headline
  (replacing "You're a barber. You're off the clock."), so it has no separate caption. A soft dark fade sits behind it so it reads over the barber pole.
- **She explains Chairo politely**: slower, neutral pitch (speed 0.98, no lift), not a hard sell:
  "Let me show you how Chairo works." · "First, your clients join your barbershop." · "Then they pick a day and a time," ·
  "and book on their own." (on the Book tap) · "And you simply see your whole day."
- "Movie time." is gone: the question ends right as the movie starts, and the two lines back to back felt crowded.

## Measured
- `npm run check`: 0 errors, 0 warnings. Final mix −16.9 LUFS, −1.4 dBFS peak.
- Not heard: the voice is still the temporary Kokoro af_heart, measured, not listened to.

## Still open
- The join screen shows typing the shop's name (from the first brief); the app design shows QR / link joining. The voice now says only "join your barbershop", which is true either way.
- Temporary voice until the real narration arrives.

## Edit points
- Voice lines, headline, times: `config.js` → `node tools/build.mjs` → `npm run check` → render.
- The grey STOP: `stopK` / `hitK` in `lib/room.js` (darkness = the `dim` values) and the chip filter in `compositions/overlay.html`.
