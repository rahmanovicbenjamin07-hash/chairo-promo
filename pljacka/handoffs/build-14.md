# Build 14 · Pljačka path A · 2026-12-03 · orchestrator QA on v13 (3 notes)

**Built:** renders/v14.mp4 → renders/v14-final.mp4 → renders/v14-telegram.mp4 (1080×1920, crf 20).
- 31.006 s · −14.1 LUFS · TP −0.7 dBTP. The TP is the AAC encode at ≈ 12.2; the mix PCM there is identical to v13's.
- `npm run check`: 0 errors / 0 warnings. Full notes: REVIEW.md Round 14.

## Done
1. **The phone turn is never seen.** The show pose holds to the cut. The roll only starts in the last 0.1 s, then a hard cut at flowCam (unchanged) to the POV read pose. The taps are frame-identical to v13.
2. **Flood:**
   - The rise is 0.15 s, and the first banner comes only once the phone is up. The gaps are scaled so „Dolazimo." stays at 9.934.
   - The banners are clipped above the lock-screen buttons with a 44 pt fade, and the buttons sit on top.
   - A new banner fades in only after the push has opened its slot, so nothing overlaps.
3. **Scrub 8.5–18.0:** no other issue.

## Files touched
- config.js (cues dmUp, dmMsgs)
- lib/phones.js (D: `.nst` clip, opacity timing, pdur)
- lib/world.js (senadAt roll/pullIn)
- assets/screens/* recaptured
- REVIEW.md Round 14
- renders/v14*

## Proof
fdiff vs v13-final: DIFF only at 8.73–10.43 and 15.23–15.63; everything else is SAME.

## Open issues
- „Dolazimo." is visible about 2 frames after its ding.
- The final has a TP of −0.7 dBTP (an AAC artefact).
- Nothing was listened to.
- No preview server is running: the warm-check Chrome from this folder's check/snapshot was stopped. Nothing committed.
