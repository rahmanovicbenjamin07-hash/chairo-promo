# Chairo — "Ovako zarađuješ · C blocky" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 1 · 2026-11-30 · renders/v1.mp4

**Your notes** (timestamp + what you felt, in your own words; "feels slow at 0:07" is perfect):
-

**Changed:**
-

**Built / measured** (filled in by Claude after each build):
- length · LUFS · true peak · check: errors / warnings
- voice: stand-in / final

**Not verified:** <!-- sound is measured, not heard: name anything you still need to listen to -->

**Weakest shot:** <!-- the one thing Claude would fix next, and how -->

**Edit points:** <!-- where to change what: "the tap timing → config.js cues.tap", "the hook copy → config.js hook" -->

## Directions sample v1 (2026-11-30): direction C, Blocky
- Built: `lib/world.js` (Three.js toy world, 4 rigged characters, 3 sets), `lib/film.js` (hook type, DM bubbles, Chairo cards, logo close),
  `config.js` (3 lines, cues), `tools/build.mjs` ("bouncy" music style, duck −11 dB). Render 11.9 s in ~9 s.
- Measured: `npm run check` 0 errors (warnings: DM bubbles shorter than the reading floor, by design for the ~1.5 s BEFORE; cards near the
  Reels/Shorts top edge); final −14.0 LUFS, TP −1.5 dBTP; Telegram copy −14.0 LUFS, TP −1.2.
- Audited: frame diff over all 358 frames, no one-frame flashes (the only big diffs are the 0.35 s fade to the brand close); contact sheets of
  every 3rd frame: faces stay on the heads, hair parented, the clipper stays outside the client's head, thumb reads as a thumb (moved to the
  fist's inner edge after it read like a pointing finger).
- Not verified: sound was measured, not heard. Mouth sync is from letter times, checked only on stills.
- Weakest shot: the AFTER: the "cutting" is a clipper moving at the client's temple, and Kenan's head sits close to the card.
