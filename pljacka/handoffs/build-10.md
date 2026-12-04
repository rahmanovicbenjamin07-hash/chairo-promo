# Build 10 · Pljačka path A · 2026-12-03 · internal QA on v9

**Built:** renders/v10.mp4 → renders/v10-final.mp4 → renders/v10-telegram.mp4 (1080×1920, crf 20). 33.83 s · −14.1 LUFS · TP −1.9 dBTP.
- `npm run check`: 0 errors / 0 warnings. The audio is bit-identical to v9.
- Full notes: REVIEW.md Round 10. „Your notes on v10" is empty.

## What changed (lib/world.js only)
1. **Huddle (17.83–18.62):** the stray arm was Senad's raised hand; his phone hand was also in the bottom-right corner.
   - `camAt`'s huddle branch returns `hideSen: true`. For those frames `renderAt` moves Senad's meshes to layer `SHADOW_ONLY` (5): his root, arms, legs, `CAPE.m`, `SEN_HOLD` and `SEN_PH.g`.
   - The key light's shadow camera has that layer enabled, so the shadows and light are unchanged. The layers are restored right after the render.
   - Note: kit `person()` arms and legs are separate scene children, not under `root`.
2. **Petak tap:** `TAPS` `c.fTapD` moved (152, 446) → (161, 470). „Petak", „23. oktobar", „Subota" and „20:00" are clear at the tap.

## Proof
- fdiff vs v9-final: DIFF only 17.83–18.13 and 19.53–20.07. Everything else is SAME, including the CTA and logo close (20.07–33.83, max 0.51).
- Sheets: renders/v10-sheet-huddle-30fps.jpg · v10-sheet-petak.jpg · v10-sheet-diff-v9.jpg.

## Open / weakest
- The dim „24. oktobar" picker row is still partly under the thumb at the Petak tap, as in v9. Clearing it would need a different grip/root for that tap.
- A pole change (knuckle bowing up off the glass) was tried and rejected: it put the shaft over the summary's „P".
- Background props (pink and red cylinders behind Haris, the dryer stand on the left edge) are in the huddle as in v9. They are scenery, untouched.
- No preview server was started. Nothing committed.
