# Skijanje Roblox: handoff build-3 (2026-11-30) — v3 DONE (delivered `video/Skijanje Roblox v3.mp4`; see REVIEW round 3)

State: v1 (`video/Skijanje Roblox.mp4`, 50.23 s) and v2 (`video/Skijanje Roblox v2.mp4`, 44.50 s, short meme) are delivered and
logged in REVIEW.md. The blocky world is `lib/slope3d.js` (see REVIEW "Roblox-like round 1"). qa: `tools/qa-snap.sh` / `.cjs`
(now times out after 120 s instead of hanging), `tools/qa-sheet.sh` (times must match the snap file names: "20" not "20.0").

## v3 request (user, via coordinator) — the plan being implemented
1. v01 → "Ti si frizer na skijanju."; DELETE v03 + v04 and the banner storm (`c.storm = []`).
2. First 5–6 s: 3 single banners (ting1 ≈ max(1.8, e(v01)+0.05), +0.9, +0.85), then an INCOMING CALL overlay (`c.call` = ting3 + 0.8):
   a dark full-width iOS-like card at the top (avatar "M", "Mirza", "mobitel", red decline + green accept circles), the banners
   slide down under it; a synthesized ringtone `assets/sfx/ringtone.wav` (~2.4 s) on `c.call` at ~0.12 (tings are 0.17). Camera
   wobble on the call; he veers right off the piste (KX: [c.call, -2] → [c.meme0 - 0.1, 12]). Stack + call swiped off at `c.cross`
   = meme0 − 0.12 (the existing whoosh).
3. `c.meme0 = 7.0` absolute; meme-short.wav as v2; crash = meme0 + 5.22 = 12.22. KX: right 26 by m_r1 + 1.15, left 19 by
   m_l1 + 0.55, then straight (zig dropped), jump kept (JA = m_straight + 0.6). Move the garland arch from s 96 to s 60 (the new
   veer passes s 96 near the right pillar).
4. Short turn: still = crash + 0.95, lastTing = still + 0.1, v05 with `who: "fast"` + `voices: { fast: { rate: "+24%" } }`, its gap
   chosen so v05 starts ≈ still + 0.4; freeze = s(v05) − 0.1, cap1/cap2/brandIn/wordIn as before, color = max(wordIn + 0.4, e(v05)).
   buzzes = [ting1, ting2, ting3, lastTing], buzzGain = [1, 1, 1, 1.1]; storm0 := call (used by vAt).
5. Rest unchanged. Expect ~33–36 s. Then build → check → qa from the render → renders/v3.mp4 → final →
   `video/Skijanje Roblox v3.mp4` → REVIEW.md entry.
