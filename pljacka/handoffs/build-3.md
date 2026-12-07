# pljacka · handoff build-3 (Phase 6 fixes done: renders/v3.mp4, v3-final.mp4, v3-telegram.mp4; waiting on the owner's notes)

**Done.** Every BLOCKER/MAJOR in critique-2.md plus the orchestrator's list, except the ones marked NOT fixed in REVIEW.md Round 3
(the status table is there). 33.819 s, −14.0 LUFS / −1.3 dBTP, check 0/0, no 1-frame flashes (30 fps frame diff), music stem never
under −38 dB RMS / 50 ms.

**Files touched (all in pljacka/).** config.js (v01 spelling + gap, v03 + two layers, crew voices, cues: marks, counterCut, crewCut,
typeOut, phonePush, pushStripe, siren, fades, fadeLen; v05 gap 6.47; cta askGap 6.45 / lineGap 0.12 + the CTA override block after
`ChairoCTA.cues`; „sada"; pushStripe → flip-a) · tools/build.mjs (pad + sustained 808 block before the snare rolls) · lib/phones.js
(sletis `.lk` CSS, lock glyph, .qb buttons, stripe) · assets/screens/L (recaptured) · index.html (#hook CSS, title v3) · lib/film.js
(shot-bound type blocks) · lib/world.js (sign, KM notes, haircuts stepped/runway/bowl/halfBeard/fade/halfcut + fadeTex/topTex, cop
gear + polTex, makeGloveHold/taperTube/solveHold, the off-screen compression of the four, phone pose, Kenan poses, benchKenan
rewrite + BK_OFF/sideSign/wipeS, Senad hands, every camera block except masks/helmets, hookKey/copFill) · REVIEW.md · renders/v3*.
lib/cta.js NOT touched (shared CTA copy/voice unchanged). v1/v2 renders untouched.

**Re-run loop.** Same as build-2 (`npm run build` → `node tools/capture-screens.mjs` → `npm run check` → snapshot → render vN →
`node tools/final.mjs` → Telegram ffmpeg line). Voice check: `node tools/transcribe.mjs <file> --free --whole`; check the MIX too
(cut the segment out of assets/audio/mix.wav): the layered v03 passed alone but smeared in the mix at 130/200 ms, 150/300 ms works.

**What's left / open.**
- Bodies/limbs/claw mask glove (design #10) untouched.
- Phone hand reads better but the fingertips still look like a row of beads from the front; bench clipper hand rises above the head.
- „je" is never defined before the logo / the kicker „Besplatno za tvoj salon" ≠ the ask line: shared CTA copy (owner question).
- Logo draw still a 0.25 s „pop" (template drawDuration default); siren audible ≈ 1.6 s.
- Length 33.8 s (over the „~33 s" by 0.8 s): the cheapest trims are the bench wide (2 → 1.5 beats) or the phones wide (back to 2 beats).
- SPEC.md / NARACIJA.md were not updated for the v3 spellings („pljaćka", „fejd") or cue changes.
- No preview server was started (snapshot/render only).
