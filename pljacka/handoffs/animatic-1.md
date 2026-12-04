# pljacka · handoff animatic-1 (Phase 4 path A done: renders/v1-final.mp4 + v1-telegram.mp4; waiting on the owner's notes)

**Done.** Owner decisions applied (v06 „u osam", pushes 18:00–19:30, lock 17:52 petak 23. oktobar, whips OK, ★ subtitle box,
flat cop light, ≤ 30 s). Full rough animatic: 3D world, real phone screens, hook type, ★ subtitle, CTA over the scene + logo close,
basic 128 BPM bed, CC0 door/duffel/siren/shields/velcro. Details, measurements, weakest shots: REVIEW.md Round 1.

**Files touched (all in pljacka/).** config.js (v06, pushes, v03 caption, lock, sfx → assets/sfx/dl), SPEC.md (owner changes,
whips, subtitle), NARACIJA.md, REVIEW.md, index.html (rewritten: canvas + hook + caps + CTA), lib/film.js (rewritten), NEW
lib/world.js, lib/kit.js (copy of out-partying), lib/heist.js (copy of directions/shared), lib/phones.js (new, L + K),
tools/capture-screens.mjs (from out-partying, 2 panes), tools/build.mjs (the 128 BPM F-minor bed block + minor-key logo bells),
assets/sfx/dl/*, assets/screens/{L,K} + manifest.js, capture/screens.html (generated), renders/v1*.

**Re-run loop.** `npm run build` → `node tools/capture-screens.mjs` (if cues/screens changed) → `npm run check` →
`npx hyperframes@0.9.94 snapshot --at <QA times> --no-end -o <dir>` → `npm run render -- -o renders/vN.mp4` → `node tools/final.mjs renders/vN.mp4`
→ Telegram re-encode.

**Next steps (Phase 5).** The three weakest shots in REVIEW.md; the full trap arrangement; the four varied CC0 cloth pulls + till
drawer + boots; final ElevenLabs takes (then re-snap the QA times: every cue moves with the voice); pose polish (peel arm, pointing,
the cops' run-in), the bench lighting.

**Open issues.** The face beats can't give ≥ 0.3 s full face AND a dolly between heads on one-mask-per-beat (now 0.32 s hold +
0.07 s whip). The logo close lines hold < 2 s (check warnings) because of the 30 s cap. Bodies still blocky in close shots.

**Decisions made here.** Lock time 17:52 so the 18:00–19:30 bookings and the 20:00 cops are all still ahead (night look = late-October
dusk). Kenan stands behind the counter at x 0.75 (out of the hook POV). Haris stays at the counter from the hook on (no walk).
The bench row order from the counter: Haris, Emir, Tarik, Dino, cop 1–3; fades on Haris, Emir, Tarik.
