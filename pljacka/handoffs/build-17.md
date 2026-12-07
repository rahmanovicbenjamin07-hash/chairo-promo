# Build 17 · Pljačka path A · 2026-12-04 · owner's 4 notes on v16

**Built:** renders/v17.mp4 → renders/v17-final.mp4 → renders/v17-telegram.mp4 (1080×1920, crf 20). A first pass (wide crew stagger) is in renders/v17-draft1/ (not delivered).
- 32.88 s · −14.1 LUFS · TP −2.0 dBTP · `npm run check` 0 errors / 0 warnings. Full notes: REVIEW.md Round 17.

## Done
1. Closer in the safe zone (lib/film.js): share phone scale 1.38 at y −40 → 322–1518 px; line-3 pose 0.92 at y −282 → 279–1077 px; ctaL3 type from 1130 px. ctaL1 and the logo close were already inside.
2. ctaL3 = „Klijenti se mogu i sami zakazati." (new take, Scribe json; the old take/json kept as ctaL3-v16.*). −18.1 LUFS on the stem. say / ctaLines / NARACIJA updated. Share bubble „0:33".
3. Crew v03b/c/d at −4.2/−5.3/−5.3 dB under Haris (vol 0.65/0.57/0.57, Haris 1.05), lp 7/6/6.5 kHz, pan −0.5/+0.55/+0.1, delays 0.07/0.05/0.06 (aligned on each take's „fejd"). Bus limiter −0.1 dB on v03. +7.7 dB over music.
4. Heist type outline: 14 px stroke under the fill (paint-order) = 7 px dark outline + a 44 px soft shadow, all three blocks.

## Files touched
- config.js (ctaL3 say + ctaLines, crew, v03 vol, share.dur), lib/film.js (closer poses), index.html (#hook .ln outline; length by build), tools/build.mjs (per-line bus-limiter report).
- snimak/tts/ctaL3.json (new Scribe), ctaL3-v16.json (old one kept).
- NARACIJA.md, REVIEW.md Round 17, snaps/r17a, snaps/r17b.

## Open issues
- Nothing listened to. Whisper reads „Hoćemo vejt!" on the mix (stem: „Hoćemo fejt.").
- Hook type top line at ≈ 235 px sits in the top UI band (not in the brief): `#hook` top 200 → 270 would fix it.
- No preview server started; nothing committed.
