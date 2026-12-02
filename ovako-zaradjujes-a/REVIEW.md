# Chairo — "Ovako zarađuješ · A toon" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 1 · 2026-11-30 · renders/v1.mp4

**Your notes** (timestamp + what you felt, in your own words; "feels slow at 0:07" is perfect):
-

**Changed:**
-

**Built / measured** (filled in by Claude after each build):
- length · LUFS · true peak · check: errors / warnings
- voice: stand-in / final

**Not verified:** <!-- sound is measured, not heard: name anything you still need to listen to -->

**Weakest shot:** <!-- the one thing Claude would fix next, and how -->

**Edit points:** <!-- where to change what: "the tap timing → config.js cues.tap", "the hook copy → config.js hook" -->

## Round 0: direction sample (Direction A, toon / cel-shaded 3D)
- Built: `renders/v1.mp4` → `renders/v1-final.mp4` (11.5 s, −14.1 LUFS, true peak −1.5 dBTP) + `renders/v1-tg.mp4`. Stills in `snaps/`.
- Measured: `npm run check` 0 errors (safe-zone warnings: the hook type sits close to the left and right edges; the cards end at y ≈ 1505, above the 20 % bottom band but inside TikTok's stricter mask). Per-frame diff audit over all 345 frames: no one-frame flashes; largest step is the hook → shop pan (slowed to 1.3 s, smoothstep).
- Fixed during the audit: hair covered faces (now caps tilted back), hook type covered her mouth, a pan that read as a whip, Kenan's left arm across his own face, scissors at Kenan's mouth (he looked like he was trimming his brko), a phone facing the camera in Kenan's hands, Mirza's hand behind his phone (now over the frame), cards cut off at the frame edge.
- Not verified: the sound is measured, not heard. The stand-in voice is edge-tts Vesna.
- Weakest shot: AFTER: the scissors hand is small, and the snip reads only on a close look.
