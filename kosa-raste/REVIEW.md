# Review — Kosa raste (draft 1)

## Creative calls
- Direction A (tear-off calendar, lo-fi barbershop) with B's deadpan field-journal lines. Directions B (nature doc) and C (hard cuts) were not built.
- 100 BPM instead of ~90 so the whole story fits in 34 beats = 20.4 s; one beat = 18 frames exactly.
- The client is the design's "short" portrait (no beard, so the mouth reads), with dot eyes, mouth and brows added (approved).
- Extra jokes: he nods to the beat until the nest arrives, then stops dead; the counter snaps back to "Dan 1" with "Svjež fade. Opet."; the bird grabs the whole nest (chicks included) and leaves; one feather lands on the fresh fade; the frame tears off like a calendar page into the end card.

## Measured
- `check`: 0 errors. Warnings kept: growth.html is long (one procedural rig, by design), and the bird's pivot "drifts" because it flies.
- Music onsets fall on the 0.6 s grid, with swung off-beats at +0.35 s. There's a gap under the scratch (b7.75–b9), silence from the push to the snap (10.8 → 15.0), and the downbeat back at 14.99 s.
- Music file: −11.9 LUFS, −2 dBTP before the 0.8 clip volume. The full mix gets measured on the render.

## Only looked at, not heard
- The sound was measured, not listened to. The synthesized bed comes from the same engine as chairo-307. The effects are real CC0 recordings from Freesound (birds, chicks, wings, page flips, paper tear, record scratch) plus Chairo's own UI sounds.

## Weakest shot
- Day 1 → 14 (b3–b6): the hair creeps but the frame is calm, so the calendar flips carry it. With more time I'd add a "scratch the head" hand gesture.
- The finger in the tap is a plain circle.

## Edit points
- Every time is a beat in `config.js`. Run `node tools/build.mjs` after changes: it rewrites the timed clips in index.html and the music.
