# build-2 · picture built, round 1 ready for the owner (2026-12-14)

State: the whole film plays the SPEC shot list. `npm run build` is OK (39.41 s, −14.1 LUFS, −1.9 dBTP). `npm run check` gives 0 errors and 1 deliberate warning (`.sweep` z-index). **No mp4 rendered yet** (the brief said not to). The next step is the owner's look, then `npm run render -- -o renders/v1.mp4`.

## Files
- `index.html`: the stage (`#cam > #stage > #glwrap > #w2d`, `#rig` hands+phone, `#bub`, `#hookA`; `#endg`/`#endq` glass CTA outside #cam). Script order: config, timing, people2d, iphone, cta, notif, world, film.
- `lib/world.js`: the 2.5D sets (room / shop / spot), LOOKs, poses, cameras `RC`/`SC`, speech bubbles `BUBS`, the station phone with the iOS banner. Exposes `window.World`.
- `lib/film.js`: the hand-held phone and its screens (story, DM, Kemo, inbox list, story tap-back plus zoom, web booking, Leo's 412 inbox), the hook, the CTA and the handheld shake.
- `lib/people2d.js`: added hoodie/hood, cap, shades, chain.
- Removed: `lib/people.js`, `lib/world2d.js`. `lib/screens.js` and `lib/fit.js` are still in the folder but unused.
- `tools/qa-snap.sh` / `qa-snap.cjs` were patched for macOS (chrome-headless-shell from `~/.cache/hyperframes`, puppeteer-core from the npx cache).
- This ffmpeg has no `drawtext`, so `tools/qa-sheet.sh` and `tools/safezone.mjs` fail. Contact sheets and the safe-zone overlay were made with PIL scripts in the session scratchpad (easy to rewrite: tile `snaps/<dir>/s-<t>.jpg`, then draw the zones top 0–200, right 900–1080 × 650–1600, bottom 1520–1920).

## Snapshots
- `snaps/sheet05/A.jpg` (0–13 s), `B.jpg` (13.5–26.5 s), `C.jpg` (27–39 s): every 0.5 s.
- `snaps/qa/s-<t>.jpg` at 0, 3.6, 7.9, 9.8, 11.5, 16, 17.3, 20, 22, 22.4, 23.2, 23.6, 24.3, 25.1, 26.1, 26.6, 27.8, 29.2, 31.2, 34.2, 36.5, plus `snaps/qa/safezone.jpg`.

## Open / next
1. Owner look plus ear checks (v03, v08, v09, v10, v13, v16). See REVIEW.md Round 1.
2. Weakest shot: the push banner is readable for only ~0.5 s (25.78→26.3). Options are in REVIEW.md.
3. v04 voice message: there is no recording UI on screen, and Emir says it into his phone. Ask the owner whether the phone should show a voice-message bubble.
4. Render v1 only after the owner says so. Then check the whips (25.48, 27.1, 33.08) in motion.
