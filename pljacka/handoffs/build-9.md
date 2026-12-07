# Build 9 · Pljačka path A · 2026-12-03 · internal 3D QA on v8

**Built:** renders/v9.mp4 → renders/v9-final.mp4 → renders/v9-telegram.mp4 (1080×1920, crf 20). 33.83 s · −14.1 LUFS · TP −1.9 dBTP.
- `npm run check`: 0 errors / 0 warnings. The audio is bit-identical to v8.
- Full notes: REVIEW.md Round 9. „Your notes on v9" is empty.

## What changed (lib/world.js only)
1. **Necks / collars:**
   - `softHoodie` adds a normal neck (`NECK_K` 1.28, plus a short neck piece in the head frame) and a soft ribbed band whose rolled edge rests on the neck.
   - `setCollar(R.col, k)` moves that edge from the mask's tube (`rMask`) to the bare neck (`rBare`) after each peel.
   - The hood is a rim thinning toward the sides plus a fabric pile on the back.
   - The mask neck tube is now r 0.070/0.074, centred. The body stays one-sided.
2. **Senad's arms:**
   - `senadAt`: blue sleeves to the wrist; new `upH` / `surrH` targets and up poles.
   - Elbows ≈ 90–100°, wrists at head-top height.
   - Cloth exit `CAPE_UP_EX` / `CAPE_SURR_EX` = 0.7.
3. **Thumb:**
   - `gloveTM` is matte, on the thumb and Haris's whole hold. It is tapered (`TH_RAD`) with a low root (`TH_R` y −0.0657).
   - New `TAPS` sit off the text; the tip bows over the left margin to and from the buttons.
   - It has its own `thumbIK` (min reach 1.2 cm; kit `ik` clamps at 5 cm).

## QA tools (QA only, never in the film)
- New cams in tools/qa/cams: `neck{0-3}{F,Q,A,B}` (neck close-ups: front, 3/4, from above, back), `WsenF/L/R` (Senad wide), `senNCF/L` and `WsenNCF/L` (Senad with the cape hidden), `film` (the film camera through cam.sh).
- Sheets: renders/v9-sheet-necks.jpg · v9-sheet-arms-30fps.jpg · v9-sheet-arms-close.jpg · v9-sheet-thumb.jpg · v9-sheet-diff-v8.jpg (v8 | v9 | diff).

## Open / weakest
- The Petak tap partly covers the grey „23. oktobar" sub-label (~0.3 s).
- The hook raise has ~3 frames of hem lift with a folded logo (as in v8).
- The hood from straight behind is a shelf (not seen in the film).
- The thumb reads brown-grey under the warm phone light.
- No preview server was started. Nothing committed.
