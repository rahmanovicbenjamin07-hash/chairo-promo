# Dobro je · handoff after build 1 (2026-12-22)
Script: NARACIJA.md (approved, words are final). Phases A (pipeline, voices) and B (signature move) are done, plus the cast. Picture is finished only for 0–9.6 s (lines 1–9).

## Done
- `config.js` voices, end card text, note. `episodes/dj.js` all 29 spoken lines (id = the script's row number, row 3 = `echo`, row 31 = `cta`), all cues for the whole film, `window.TUN` (the tunnel's clock, shared by picture + sound).
- `npm run build` works: 48.4 s, −14.2 LUFS, −1.6 dBTP. Lines after ~9 s will move when the missing scenes need more or less time (change `gap`).
- `tools/audio.py`: new `hollow` (voice inside the mirrors, 0…1), per-voice `gain`, `echo` (line 2 again from levels 1–6, each deeper).
- `lib/tunnel.js`: the nested drawing. Level m sits in the glass of level m−1: scale R = 0.5 (script said ~0.45; 0.5 makes the seventh bigger and the flight calmer), fixed point F. Camera = { u, x, y, k }. `TUNL.at(C, m, x, y)` = screen position. `TUNL.over(C, m, on)` + `#lwX` = things that cross a mirror's plane.
- `episodes/dj-picture.js`: view(t), edAt / sevAt / kenAt, turnHead (any angle, ear fold), armP (arm with a given elbow), bubbles for l1–l10. The engine's own camera is held at 1:1 (cam(540,960,1)); each scene lays itself out in screen px.
- `lib/cast/cast.js`: Edin = copper crop, freckles, blue T-shirt. `hairEd(angle, { grow 0…1, step 1…0 })`: grow = three weeks later, step 0 = fixed.
- `lib/film.js`: root timeline + end card.

## Next, in order
1. **Tunnel, rest:** l10 teeth smile (mood `teeth`), "Mmmm!" from very deep at `c.mmm` (voice sedmi or a hum; not made yet), PAUZA = all reflections already look into the tunnel. l11 mirror lowered (`c.down`…`c.lay`).
2. **11→12:** the mirror itself comes at us, turns over (dark back fills the frame), goes on down and leaves the bathroom. One object, every frame checked.
3. **Bathroom** (new set in screen px, own `<div>` next to #tun, `W.SET`/shot `s`): tiles, wall mirror with the seventh (T-shirt, arms folded, `cA` cape off), Edin on the left facing us, shelf with the phone. Hand out of the mirror (15), tug (16), press (17). Evening light.
4. **App screens** `lib/app-poruka.js`, 390 × 844 pt, in `IPhone` + `HandPhone`. Values from the source: Screen padding 18, header 42 high, close button 40 round rgba(255,255,255,.12). Page: logo 84 round black with the shop icon 34, gap 12, Category 12/700 caps ls .7 ink 50 %, Title 28/36 600 ls −.7, visit line 15 ink 60 %, caption 12/16 max 300. Buttons 56 high r 28, gap 10, 17/700 ls −.2: Google = #515151 with the G icon 18, private = rgba(255,255,255,.08) with MailIcon 18, "Ne sada" the same. Sheet 75 % high (#1c1c1c, r 32, padding 20, handle 40×5), Category, title 22/28 600 ls −.4, field min 140 r 16 padding 16 text 15/21, counter 12 right, caption 12/16, footer two buttons gap 8; "Pošalji salonu" 45 % opacity until there is text. Opens in 300 ms ease-out cubic. Toast "Poruka je poslana salonu" (read `src/components/toast-host.tsx`, not read yet). Kenan's page: notification-detail-modal.tsx (still 07-06 detail). Placeholder "Šta je bilo dobro, a šta ne?". Stills: growth-features `docs/marketing/screens/07-04…07-06`. The keyboard is real when the field has focus: decide how much of it shows.
5. **19→20:** towel up to the face fills the frame, comes down = barber's towel, shop, `grow` 1, cape `cB`, snow (`snowW`, `skyW`, `sn0…23`: ids exist, not animated yet).
6. 21–24, close-up of the ear (step 1→0 under the clipper), 25–30: second flight on `c.count` (u reaches 1…6 on the words; `c.fly2`, `c.stop2`), the seventh checks both sides, nods; all shoulders drop; `c.rev2`.
7. **Sounds missing:** glass on wood, drip, phone buzz on glass, squeak, towel, breath in / out, clipper, snip, taps, keys, reverse tings, soft finger. Only tings, creaks and room tones are in. No licence noted yet for `ting.wav` (copied from platio-na-maturi). Freesound CC0 previews are the usual source; note ids in REVIEW.md.
8. check → render → `node tools/final.mjs` → review → REVIEW.md round 1, SPEC.md (both still the template).

## Decisions / deviations to report to the owner
- Ratio 0.5 instead of ~0.45. The flight takes 2.21 s (script ~2.0); mirrors pass every 0.22–0.28 s (script ~0.27).
- The sixth puts his hand over the SEVENTH's mouth at the end of line 8, before the way out. The script has it in the pause, but from the real shop the sixth is ~5 px big and nobody would see it.
- Of the six reflections turning round only the sixth is in frame (the camera has passed the others): the other five are only heard.
- "Dobro je." is written inside the drawing over each Edin, so it grows with him; not a screen bubble.

## Checked
Flight 1 and the way out: every frame looked at (small tiles). Dead still after the stop (background crop identical, 3 frames apart and 6 frames apart). Frame at 2.5 s identical when seeked to from 8 s. `npm run check`: 0 errors, 1 known `dead_stretch` warning.
## Not checked
Nothing heard. The hand over the mouth was lowered 5 units after the last look and after the test clip. No Whisper run on any line. Voice onsets not measured. No real HyperFrames render yet (the test clip is made from stills). Faces not looked at at 100 %.
## Known flaws
At 5.4–6.2 s the ear is partly hidden by the hand. During "Nije." the seventh's head is ~225 px wide: readable, not huge; k in `TWO` makes it bigger but pushes the sixth out of frame.
