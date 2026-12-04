# Build 6 · Pljačka path A · 2026-12-03

**Built:** renders/v6.mp4 → renders/v6-final.mp4 → renders/v6-telegram.mp4 (1080×1920, crf 20). Length 33.82 s, −14.0 LUFS, TP −2.2 dBTP. `npm run check` passes. REVIEW.md Round 6 is filled in, with an empty „Your notes on v6". NARACIJA.md is updated.

## What changed (only the owner's v5c list)
- **config.js**
  - Voices: `senadScared` voice; v05 „…na sinu." (stand-in for „seenu"); v06 „Ja… ja sam se zakazao, preko aplikacije." with `shake`.
  - Cues: the kenan / look / harisPOV cues are gone, replaced by gasp / drop / clatter / harisCut. New huddle and booking cues: button, crowd, flowIn, flowCam, fTapK/N/D/T/Z, fNote, done, doneStripe.
  - Removed the bottles SFX. Added `Z.bookingFlow` (the client flow copy, one barber Kenan, Petak 23., 20:00). Documented the music swap at `music:`.
- **tools/build.mjs**
  - Applies the voice `shake` (tremolo + pitch wobble).
  - Music: the deflate/tense sections are removed. `music.file` gives one continuous read from `in` × `gain`, with a `fadeOut` (default 1.5 s) and a warning if the track is too short. The synth only runs when there is no `file`.
- **lib/phones.js:** segment F is Haris's booking flow, ported from ovako-zaradjujes-b. Z2 is gone. **tools/capture-screens.mjs:** captures pF.
- **lib/world.js** (v5c backup at scratchpad world-v5c.js, not kept):
  - Kenan: a cordless trimmer. `strokeAt` / `setClipper`, and a two-pass palm-on-trimmer grip.
  - Robbers: the huddle (`HUDDLE`, `HUD`), and Haris's phone with an IK thumb (`TH_*`, `TAPS`).
  - Senad: scared (`senadAt`).
  - Cameras: masks → Haris with no Kenan shot; Senad medium; a hard cut onto his phone (`ZK_D0/1`); the huddle from the front-left; the booking POV (`FL_D`).
  - Lighting: Haris's phone light on the faces.

## QA
- Whisper on the mix:
  - All lines are word-exact, except v05, which reads „na sino" (stand-in limit).
  - CTA: „dobije" for „dobij je" (homophone).
- Cuts at 30 fps: 2.37 · 10.00 · 13.13 · 16.70 · 17.83 · 18.63 · 22.60, with no flashes.
- Sheets are in scratchpad/qa6: sheet-025, sheet-senad-huddle-booking, sheet-trimmer-open, sheet-trimmer-back.

## Open
- The real v05 take must say „seenu" („siinu").
- Senad's tremble is synthetic. A real take with `[terrified] [trembling] [stammering]` is better.
- Music: the owner picks from source/music-candidates/, then sets `music.file` / `in` / `gain` and runs `npm run build` + `npm run render -- -o renders/v7.mp4`. No screen re-capture is needed (cues don't change).
- Weakest shots:
  - Huddle: the phone is near edge-on.
  - The thick stylised thumb.
  - The trimmer flick lifting high for a frame.
  - Senad's 0.3 s back-of-head before the swivel.
