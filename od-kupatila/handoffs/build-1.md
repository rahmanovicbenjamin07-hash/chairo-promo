# od-kupatila · build handoff 1 (2026-12-07)

**Done:** SPEC.md, NARACIJA.md, config.js (vo[] + cues + sfx + bar + cast/looks), lib/world.js (bathroom flat, game corner,
figure options pack/tie/stache/board/bob/cap/armsPad/armUpR+L, towel), lib/film.js (all 12 beats), index.html (.sb bubble,
#stamp, .lkK lock screen, .zz), tools/build.mjs (`line.speak`, `music.lift`), snimak/tts/PROMPTS.md (the owner's take),
REVIEW.md round 1. `npm run check` 0 errors. Render: renders/v1.mp4 (25.47 s). Snapshots in snaps/a–f.

**Decisions:**
- The opening build runs from line 4: config.js `open(b)` returns block 1's cues unchanged from `c.build = L.s("v04") + 0.02`;
  `c.barIn = 0.05` so the bar is up from the hook. film.js starts the camera on the bathroom by setting the kit's SH.wide0
  object to S.BATH (copy of the real wide0 kept as W0 for the whip on line 4). kit.js untouched.
- The mate sits IN the dry bathtub (tub z 21 over him) because sitting on the rim read as standing.
- TV + console on a cabinet at the shop's left end (x 26–254), not on the wall (clients look left at it). Speakers on the wall.
- Raised hands are separate `armUpR/L` groups drawn over the head (a rotated arm hid behind the head in a crowd).
- Booking feedback over heads = green ✓ badges (time chips overlapped between neighbours 90 px apart).
- Music: kit synth, keys + bass until `spk6`, full groove from there.

**Next steps:** owner review of v1 → round 2; the owner's ElevenLabs take (PROMPTS.md) → split-take → `provider: "recording"`,
remove `speak` fields, re-check holds/cues; Whisper `--free` caption check on the mix; Telegram copy (vN-tg.mp4) + `npm run final`.

**Open issues:** see REVIEW.md "Weakest shot"; music bed / spoken CTA still open (STYLE §13).
