# Build 19 · Pljačka path A · 2026-12-04 · owner notes on v18 (louder v01 hook; punch + brawl behind the CTA glass)

**Built:** renders/v19.mp4 → renders/v19-final.mp4 → renders/v19-telegram.mp4 (1080×1920, crf 20). Full notes: REVIEW.md Round 19.

## Done
- tools/build.mjs: per-line processing `vo[].fx = { eq, comp, drive, slap, gain, duck }` (RBJ biquads, feed-forward comp, tanh drive, optional slap taps, re-levelled; per-line fx/music duck); `sfxSeq` 5th element = duck dB under voice (own bus).
- config.js: v01 chain + duck; ctaL1–3 duck music −3 / fx −4; ctaL1 gap 4.75; `fight` pattern/gaps; cues fightCut/punchStep/punchWind/punchHit/cta/brawl(+Hits/Blocks/Miss); punch + brawl SFX; share dur 0:34.
- lib/world.js: fight module (fighterState/fighterBase/guardHands/fightAt, FT positions, dropped dryers, clipper), senad scared in the fight, kenan/robber early return after fightCut, FCAM close/wide, hit-stop in renderAt.
- assets/sfx/dl/punch-u1..u12 (unfa 259714, CC0), punch-k1..k4 (Kinoton 503277, CC0).
- NARACIJA.md timings updated (script unchanged).
- 33.82 s · −14.1 LUFS / −1.9 dBTP · check 0/0 · v01 voice over bed +2.0 → +9.3 dB · CTA narrator +10.3 / +9.4 / +11.2 dB.

## Open issues
- Not listened to; not watched in-app. Brawl punches are soft through the blur; Senad mostly hidden; arms overlap in the wide at moments.
- Backup of the v18 sources is in the session scratchpad (src18/), which is temporary.
- No preview server started; nothing committed.
