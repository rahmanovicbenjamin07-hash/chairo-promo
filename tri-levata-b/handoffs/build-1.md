# Build handoff 1: tri-levata-b (kod-njenih style), v1 rendered

## Done
- Project rebuilt on kod-njenih's engine: `lib/levati2d.js` (from kod-njenih `lib/njenih2d.js`: multiplane camera, drawArm, the centred
  speech bubbles, motion blur on pans), `lib/people2d.js` (kod-njenih copy + Levat looks: `capB`/`capS` backwards cap (+ shaved stripe),
  `hood`, `track` tracksuit, `pufferC` puffer + chain, `st.rot` whole-figure spin), `lib/film.js` (headline, light, fantasy HUD,
  tri-levata's held web-booking phone, kod-njenih's end card verbatim), `lib/iphone.js` + `lib/fit.js` (kod-njenih), `lib/screens.js`
  (tri-levata's copy: it has `reveal()`).
- `tools/build.mjs` = tri-levata's (edgeMix, line.af, line.speak) + kod-njenih's `music.edit.stops` block. qa-snap/qa-sheet from tri-levata.
- Assets: kod-njenih fonts (+ Geist), kod-njenih sfx set, `assets/audio/music-funk.wav`, `assets/img/chairo-icon.svg`; CC0 dl/es/x sfx
  copied from tri-levata (licences in tri-levata/REVIEW.md).
- Kod-njenih reference stills: scratchpad `ref/` (not in the repo).

## Layout (world units, people plane Z 1000, floor y 600; wall Z 1100)
window x −1110..−610 (car + cura `curaW`), bench under it (sitters BX −990/−860/−730), clock (−40,−440), mirror + LEO sign −560..−200,
chair CX −380, Leo LEO0 −180, L2 120 (→ chair), L1 290, L3 450, door 420..760 (sticker, OTVORENO), switch 880.
Street set: facade window (clock 20:00) −520..−120, door −20..260 (ZATVORENO), Leo from 60 → −380, car at −600.

## Next steps / open
- Owner review of v1. Sound not heard. v10 unison transcribes "maestro je"; v03 "na novo"; v05 "sturom" (stand-in edge voices).
- Possible polish: the 20:00 exterior figures are small (k 1.25); the mid-air shot hides L3's legs behind Leo partly; the fantasy wide
  (12–13 s) is k 1.2 (small figures under the HUD).
