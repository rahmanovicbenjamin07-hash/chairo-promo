# Build 20 · Pljačka path A · 2026-12-04 · owner notes on v19 (brawl punches teleport; the guy in the back's hands jump)

**Built:** renders/v20.mp4 → renders/v20-final.mp4 → renders/v20-telegram.mp4 (1080×1920, crf 20). Full notes + numbers: REVIEW.md Round 20.

## Done
- lib/world.js (fight module only):
  - `evPh`: brawl punch = 0.27 s wind-up overlapping a 0.16 s sio extension + a 0.28 s recoil (was 0.09 s eo strike); t0/t1 window; big haymaker unchanged.
  - `fightBodies` / `contactOf` split out of `fightAt`; contact point cached per event at e.h (`FEV_W`), fist leaves from it after contact.
  - Elbow pole as an angle round the shoulder→hand axis, blended guard→strike, hooks forced to the outer side (big punch: plain vector blend); fist roll blended; hand bulges out round the shoulder.
  - `snapEnv(s, rise)` (brawl 0.1 s), `tailOut` so snap/stagger tails end at exactly 0.
  - Dino's swing: warped-phase cosine (smooth periodic, same period); Emir/Dino hop sin² instead of |sin|.
- tools/qa/noglass.sh: snapshots with the CTA glass/blur/phone hidden (scratch copy of index.html).
- Measurement harness (scratchpad, not in repo): puppeteer-core + chrome-headless-shell loading index.html over a local http.server, calling `window.__plRender(t)` and reading `__plDbg.KEN / robbers[i].P` arm joints at 30 and 120 fps.
- Brawl jump flags 0 at 30 and 120 fps (v19: 150 / 270); max brawl fist ≈ 24 cm/frame. Audio md5-identical to v19-final; fdiff only 20.53–30.47.

## Open issues
- Not watched in motion; the opening haymaker's strike is still 48 cm in one frame (kept on purpose, owner approved it).
- No preview server left running (the two local http.servers used for sampling were stopped). Nothing committed.
