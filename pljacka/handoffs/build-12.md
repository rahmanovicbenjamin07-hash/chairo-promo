# Build 12 · Pljačka path A · 2026-12-03 · orchestrator 3D QA on v11

**Built:** renders/v12.mp4 → renders/v12-final.mp4 → renders/v12-telegram.mp4 (1080×1920, crf 20). **34.756 s · −14.2 LUFS · TP −1.8 dBTP.**
`npm run check`: 0 errors / 0 warnings. Audio bit-identical to v11-final. Full notes: REVIEW.md Round 12.

## Done
1. **Guns (15.52–17.05):**
   - The four jump to close gun marks round the chair on the cut (`GUNMK`).
   - Dryers in a pistol grip (handle down, barrel level, nozzle aimed at his face; `AIM_DY` stacks the barrels).
   - New eye-line camera inside Haris's arm (`GUNCAM`), with a whip-in on the click.
   - Readable barrels: red + white on the left, black + a pink stub on the right; his hands are up.
2. **„Aplikacija" (17.05–18.59):**
   - New camera (`SEN2CAM`, a fixed look point).
   - The phone is held up beside his face with its screen out to the four (`SEN_SH`), then turned back to the read pose just before the POV.
   - The phone arm leaves the cape up the upper arm, and the cut is soft (smooth opening) from `gunsUp` to `backCut`.
   - Senad's phone light is off before the POV (that was the white ear/cheek). His surrender hand is higher.
3. **POV (18.59–22.24):** the robbers' free hands hang out and back (Haris's glove had hung into the top-left).

## Files touched
- lib/world.js only:
  - `GUNPOS` / `GUNPOS2` / `GUNMK` / `GUNMK2` / `AIM_DY`
  - `robberAt`: gunOn marks, yaw, reach, the pistol quaternion, POV hands
  - `senadAt`: `SEN_SH`, `surrHR`, the cape exit
  - `capeAt(arms, soft)`
  - `camAt`: the guns and „aplikacija" branches, `GUNCAM` / `SEN2CAM`
  - `lightAt`: the phone light
- REVIEW.md: Round 12. renders/v12-sheet-guns-aplikacija.jpg.
- No config / cue / sound changes.

## Measured
- fdiff vs v11-final:
  - SAME 0–15.50 and 22.63–end.
  - DIFF 15.50–22.63 (22.24–22.63 = the dryers relaxing behind the CTA glass).

## Open issues
- Robbers' faces are not in the „aplikacija" frame (only barrels and sleeves; Kenan's face at the edge).
- Emir's pink is only a stub in the guns shot.
- The phone screen is small (~120 px).
- The sleeve blocks in the lower corners of both shots are big and flat.
- Not watched in real time; the click sound is unchanged (may read as a keyboard key).
- No preview server started. Nothing committed.
