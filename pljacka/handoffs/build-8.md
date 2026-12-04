# Build 8 · Pljačka path A · 2026-12-03

**Built:** renders/v8.mp4 → renders/v8-final.mp4 → renders/v8-telegram.mp4 (1080×1920, crf 20). 33.83 s · −14.1 LUFS · TP −1.9 dBTP. `npm run check`: 0 errors / 0 warnings.
Full notes: REVIEW.md Round 8 (Built / Measured / Not heard-verified / Weakest / Edit points). The owner's „Your notes on v8" is empty.

## What changed (only the four Round 8 items)
1. **Cape:** lib/world.js `CAPE` / `capeAt(arms)` / `paintCape()`, which replace the v7 lathe.
   - Cloth strings per column over obstacle spheres (chest, shoulders, arms up to `lim`, legs, chair); the hem length is constant at 0.86.
   - Alpha holes where the out-part of an arm leaves the cloth. Their radius grows with the exit (`0.062 * smooth(2.9, 2.35, lim)`).
   - `senadAt` rests the hands on the armrests; the arms are always visible. The logo is the chair from `ChairoCTA.CHAIR`, painted once on a 4096 canvas.
2. **Collars:** `softHoodie` gets a new profile, an open collar band plus a rolled edge, a half-ring hood and a dark neck disc. The mask neck tube (0.074/0.086) ends inside the collar.
   - The body must stay one-sided: the camera passes through Haris at 13.1–17.8 (the first v8 render showed his hoodie's inside there).
3. **Shoulders:** no `shoulders()` balls on the robbers or Kenan (only Senad's are still created, under the cape).
4. **CTA:** config.js has `voices.narr` (Vesna stand-in), vo `ctaL1–3`, `ctaLines`, `cta.ask: false`, and the cues `c.ctaLines`, `c.brand`. The dummy cues keep lib/cta.js `animate()` well-formed.
   - lib/film.js has the `#cc-say` line layer and CSS that hides the shared comment-mode parts. lib/cta.js is untouched.
   - The pop and key-press sounds are removed.

## QA tools (QA only, never in the film)
- `tools/qa/cam.sh <outdir> <times> <cam.js>` snapshots a scratch copy of index.html with `window.__plCamQA` (close-up cameras in `tools/qa/cams/`: senF/L/R/B/Low, rob{0-3}{F,B,W}, kenW).
  - `lib/world.js` reads that hook only if it is set.
- `tools/qa/sheet.py <dir> [cols] [width]` makes a labelled sheet; `tools/qa/fdiff.py a.mp4 b.mp4` gives per-frame diff runs.

## Sheets
renders/v8-sheet-cape.jpg (film frames: hands down / raising / up, the phone, back to work, behind the CTA) · v8-sheet-cape-close-front.jpg (QA close-up; made before the hole-radius ramp) · v8-sheet-collars.jpg · v8-sheet-shoulders.jpg · v8-sheet-shoulders-close.jpg · v8-sheet-cta.jpg · v8-sheet-diff-v7.jpg (v7 / v8 / diff).

## Open
- The stand-in's „frizer" comes back from Whisper as „frizeru" / „freezer" on the mix, so it needs a listen. The Katie takes (NARACIJA.md „CTA v8") replace it. In recording mode, re-run build and check that the word-by-word type follows the new word times.
- Weakest: the logo bends into a V when both arms are up (hook, 0.9–2.3); the cape and logo are a busy backdrop behind the Zakazano phone (16.6–17.8); a ~3-frame shirt cuff at the cape edge on the surrender (13.40).
- No preview server was started. Nothing committed.
