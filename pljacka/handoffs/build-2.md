# pljacka · handoff build-2 (Phase 5 round 2 done: renders/v2.mp4, v2-final.mp4, v2-telegram.mp4; waiting on the owner's notes)

**Done.** Script v2 built end to end (REVIEW.md Round 2 has the full list, measurements, weakest shots): hook mid-cut → door slam
drop → three word-by-word type slams → cash swat → four masks (exaggerated cuts) → Kenan → four phones up at once (true-scale iOS
banner, gloved full-width hands) → push into Haris's phone → siren (cut before the cop) → cops → bench with clipper passes → Senad
→ CTA with the ask line + full logo close. 32.88 s, −14.1 LUFS, check 0/0.

**Files touched (all in pljacka/).** config.js (voices with pitch, vo v2 incl. v03b/c/d layers, cues, sfx/sfxLists, cta ask,
hook lines, app/lock 19:41, maxLength 34) · tools/tts.py (pitch arg) · tools/build.mjs (pitch, `line.with` layers with
vol/pan/lp, sfx `until`/fadeOut, the v2 music block) · lib/phones.js (one screen L, sletis .nf banner at true scale) ·
tools/capture-screens.mjs (L only; assets/screens/K deleted) · lib/world.js (rewritten from the door on: see header) ·
lib/film.js (type blocks) · index.html (#hook CSS) · assets/sfx/dl/{boots,cloth,cloth2,cash}.mp3 (new CC0) · NARACIJA.md · SPEC.md
(v2 block at the top; the old v1 sections below it are historical) · REVIEW.md · renders/v2*.

**Re-run loop.** `npm run build` → `node tools/capture-screens.mjs` (if cues/screen changed) → `npm run check` →
`npx hyperframes@0.9.94 snapshot --at <SPEC QA v2 times> --no-end -o <dir>` → `npm run render -- -o renders/v3.mp4` →
`node tools/final.mjs renders/v3.mp4` → Telegram: `ffmpeg -i renders/v3-final.mp4 -vf scale=1080:1920,setsar=1 -pix_fmt yuv420p
-movflags +faststart -c:v libx264 -crf 20 -c:a aac -b:a 192k renders/v3-telegram.mp4`.

**Next steps.** The three weakest shots in REVIEW Round 2 (bench close-ups first); the full trap arrangement (808 slides, brass
hook); final ElevenLabs takes (prompts in NARACIJA.md) — then wire `line.with` layers into recording mode (fileLine in
tools/build.mjs only places by gap today) and re-snap every QA time.

**Open issues.**
- Whisper hears v01 as „Ovo je piacke" (Goran at +0 % and +6 % alike); not proven to be a real problem — listen.
- The hr layer voices read „Hoćemo" with a hard H („Koćemo") — quiet under Haris, but audible on solo.
- Haris carries no duffel any more (cut with the cash rewrite); the till on the counter is a prop only.
- SPEC.md still carries the v1 SHOTS/QA list below the new v2 block (marked as superseded).

**Decisions made here.**
- „till cash" built as a wad Kenan pulls from his apron and offers (he is at the chair, not the till); Haris swats it on „pare".
- Lock time 19:41 (night, before the cops' 20:00); the push timestamp „jučer" (it came before they decided to come).
- All four phones share one captured lock screen (same reminder on each, raise to wake + staggered banner).
- The phone hand is solved from the phone pose (upright, screen to Kenan's eyes) instead of from the forearm, so no phone tilts
  toward the lens; the robbers swap the dryer to the left hand while the camera is on Kenan.
- Cop stand-in = hr-HR-SreckoNeural −14 Hz (Kenan is the same voice +4 Hz, +10 %): only two Latin-script male voices pass the
  Whisper test (sr-RS-NicholasNeural works only with Cyrillic text).
- Fades every 2.5 beats (not 3) to land at 32.9 s.
- No preview server was started (snapshot/render only).
