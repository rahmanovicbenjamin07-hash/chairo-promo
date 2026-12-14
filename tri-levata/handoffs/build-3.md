# Build handoff 3: picture built, v1 rendered

Read build-1 / build-2 for history. This pass built the whole picture and the music, then rendered v1.

## What exists now
- **config.js**: v10 gap 1.7 (the 20:00 exterior is ONE ~1.08 s shot: `ext` → `morning`, the whip lands on the bench).
  Cues for the booking rebuilt (`scan` = sticker + 0.45, `webIn` + 0.2, taps 0.30–0.32 apart, `done` + 0.2, `outrage` ≥ done + 0.5).
  Full `sfx` + `ambience` list (paths with a "/" are from the project root: `assets/sfx/dl/...`). `booking.appFont` +
  `window.CHAIRO.booking` only so lib/screens.js loads (only `Screens.reveal()` is used).
- **tools/build.mjs**: music style `"fight"` (trap 140 → arcade 170 from `fight` with kick + crash on every impact, dead cut at
  `snap`, trap back at `pointDoor`, lift from `dark`, riser + crash into `morning`).
- **lib/people2d.js**: `st.rot` (spin about the body centre).
- **lib/world.js** (new; the ja-sam-prvi engine, compact): sets `shop` (night + fantasy), `street` (20:00), `shopD` (morning).
  Layout: window x −860..−580 (the cura's car behind it), clock (−560, −170), chair x −330, Leo −150, the three at 50 / 170 / 290
  (they walk in from the door, x 505), door x 400..610 (sticker high on the glass, OTVORENO/ZATVORENO under it), switch x 680,
  price board x 760+, bench x −900..−540. Overlays per figure: cap, hood, chain, gum, stripe, wrap (burrito), stars, birds,
  nose-pick arm, seated legs (`seat()`), phone in L1's right hand. Bubbles for every in-scene line (v10 = one bubble, three tails).
  All shot timing is in `shot()`; all acting in `poseShop()` / `poseStreet()`.
- **lib/film.js**: headline, fantasy (tint, HUD, announcer type, flashes, speed lines, spray), the held phone rig (#rigP, scale
  1.75, hands + tracksuit sleeves from the bottom edge) with the web booking, glass quick CTA, handheld camera.
- **index.html**: rewritten (ja-sam-prvi head + this film's CSS/DOM).
- Snapshots: `snaps/r1` (first look), `snaps/r2`, `snaps/r3` (after fixes).

## Process notes
- `tools/qa-snap.sh` needs `bash tools/qa-snap.sh ...` (no exec bit).
- Contact sheets: ffmpeg here has no drawtext; a 6-column xstack sheet script was used from the scratchpad.
- transcribe.mjs `--free` (chunked) returned 0 words on ann3; `--free --whole` works (run on a scratch copy).
