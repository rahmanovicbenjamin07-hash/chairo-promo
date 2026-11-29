# Chairo — "Sletiš s mora" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 2 · 2026-11-29 · renders/v2.mp4 → renders/v3.mp4

**Your notes** (on v2):
1. Mouth glitch: while stressed Kenan talks on the phone on the beach (~3–11 s, also in the bottom half of the split), his mouth glitches and jumps up and down. It must stay on the face and move as one with the head; a talk animation should be a subtle open/close in place (scaleY about its own centre, inside the head group), never a translate.
2. "Klijenti zakažu sami": v1 was better because it was FULL SCREEN (whole illustrated scenes: a client at a café table, a client at home on the couch). v2's small cards on black are too small. Rebuild: each client a full-screen scene that moves in as a whole right after they book (tap → "Zakazano" → next scene slides in over it). Clean stagger, no bugginess (v1's strips overlapped/flickered), one smooth eased move per scene, black only as the ground during the move. Keep Mirza / Adnan / Dino, real "Zakazano" copy, the voice timing.
3. Delivery: the video arrived STRETCHED in Telegram. Render `renders/v3.mp4`, re-encode with ffmpeg (H.264 High, yuv420p, `scale=1080:1920,setsar=1`, 30 fps, AAC 192k, faststart), < 45 MB, verify with ffprobe; loudness unchanged (~−14 LUFS, TP ≤ −1 dBTP).

**Changed** (v3 = `renders/v3.mp4`):
- Note 1 · Cause: the talking-mouth ellipse lives inside the head's local coordinates (head translated to 540/930 and scaled 1.15), but its scale origin was given in scene coordinates (`svgOrigin: "540 1005"`), so every scaleY step also moved it hundreds of px — it jumped between the beard and the chest. Now the origin is its own centre in head coordinates (`svgOrigin: "0 68"`), scaleY 0.3 ↔ 1 only, slightly smaller (13×8). It stays inside `#ks-hg`, so it turns with the head jitter. Checked every frame 3.2–11.1 s (full frame and the split's bottom half): the mouth stays on the lips.
- Note 2 · `#M` rebuilt as three solid 1080×1920 panels: **Mirza in a café** (striped wall, window on the city, pendant lamp, table + coffee cup in front), **Adnan on the bus** (two windows with the city, hand straps, yellow pole, floor), **Dino at home on the couch** (framed picture, floor lamp, cushion). Each client is a big bust (head 2×) showing us their phone with both hands (palms + fingers behind the phone, the two thumbs on the front bezel, forearms foreshortened toward us from the elbows; mirrored so the right hand is on the viewer's left). Screen: "Brko Barber / Fade / pet 23.10. / 17:00 / Zakaži" → tap (button press + ripple) → "Zakazano" ✓ + service + day + time covers the screen in one frame (no crossfade/ghosting). Each scene pushes in from the right over the previous one in one move (0.44 s, power3.inOut), the previous drifts 320 px left underneath, so the frame is always fully covered; `#0b0b0b` shows only under the first push (right after the dive into the phone). Then the black-free wipe up to Kenan asleep (unchanged).
- Note 2 · timing: the voice lines are unchanged; the pause before "Ti ne podigneš ni slušalicu." is 0.75 s instead of 0.4 s so each scene gets ~0.66 s and the last "Zakazano" holds ~0.5 s before the wipe. Everything after shifts +0.35 s; film 31.78 → 32.34 s.
- Note 3 · `renders/v3-raw.mp4` = HyperFrames render; `renders/v3.mp4` = delivery re-encode: `ffmpeg -i v3-raw.mp4 -c:v libx264 -profile:v high -pix_fmt yuv420p -vf "scale=1080:1920,setsar=1" -r 30 -crf 18 -preset slow -c:a aac -b:a 192k -movflags +faststart v3.mp4`.
- Removed the old card code (`cardArt`, `fingers`, `.card/.cph`); new: `panelBody / panelArms / panelThumbs / SCENE_BG / TABLE` in `lib/film.js`, `.pan / .fph` in `index.html`.

**Built / measured:**
- `renders/v3.mp4`: 32.37 s · 7.7 MB · ffprobe: `h264 High · 1080x1920 · SAR 1:1 · DAR 9:16 · yuv420p · 30/1 fps` · AAC 48 kHz stereo 194 kb/s · no side data / no rotate tag · faststart.
- Loudness: v3.mp4 −14.2 LUFS integrated, true peak −1.4 dBTP (raw render −14.1 LUFS / −1.3 dBTP; mix.wav −14.1 / −1.4).
- check: 0 errors · 66 layout warnings (safe-zone notices on bubbles / phone text, mostly carried from v2) + 1 negative z-index (stripe wave, carried). Craft/contrast notes on the panel phones are on frames where a panel is mid-push or covered.
- Line starts: … v05a 14.88 · v05b 17.14 · v06a 18.99 · v06b 20.46 · v07 22.22 · v08 24.05 · brand 28.89. Scenes push in at 14.64 / 15.31 / 15.97; "Zakazano" at 15.17 / 15.84 / 16.50; wipe to the beach 17.02.
- Frame audit (render, 30 fps): mouth crop every frame 3.2–8.6 s and the split's bottom half 8.5–11.5 s (stays on the lips, moves with the head); every frame 14.3–17.6 s (dive → black → three pushes → wipe to beach): no 1-frame leftovers, no ghosting, the "Zakazano" swap is a clean cut; strips around the shifted cuts 16.95, 18.8, 20.25, 22.15: clean. ffmpeg scene scan (>0.25): only 3.2 (match cut) and 14.87 (first push over black), both intended.

**Not verified:** sound is measured, not heard (no new sounds; the pop on each "Zakazano" is the existing `ticks` list, retimed). Telegram playback itself not tested — the file is now standard square-pixel 9:16 with no rotation metadata, which is what Telegram expects. Studio backward scrubbing can still show stale scenes (as v1/v2).

**Weakest shot:** the client scenes are fast — ~0.66 s each, "Zakazano" readable for ~0.3 s before the next scene starts covering it (the last one ~0.5 s). If it feels rushed: raise `v05b.gap` in config.js (each +0.3 s gives every scene +0.1 s). Second: the hands are simple (two thumbs + palm edges); the shoulders read as sleeve tubes.

**Edit points:**
- Mouth talk → `lib/film.js` S section (`#ks-mo`, `svgOrigin "0 68"`).
- Client scenes art → `lib/film.js` `SCENE_BG[i]`, `panelBody/panelArms/panelThumbs`, `TABLE`; phone screen → `index.html .fph`; copy → `config.js cards`.
- Client scene timing → `config.js cues`: `panelD`, `cards` (first/last), `taps`, `ticks`; the pause → `vo v05b.gap`.

## Round 1 · 2026-11-29 · renders/v1.mp4

**Your notes** (Telegram, 2026-11-29):
- Hook is bad. New hook (owner picked): big type = voice, word for word, two punches: "FRIZER NA MORU." / "A KLIJENTI OPET ZOVU."
- Phone on the towel in the first scene looks weird because it's vertical (standing up) → lay it flat, angled on the towel.
- The calls scene insta-cuts before the first scene finishes → let the hook finish, then flow into the pile-up.
- "Novi termin" ×3 is weird → "Novi termin. I opet. I opet."
- "Klijenti zakažu sami" scene: all black background, clients slide in as they book; currently looks buggy.
- Split-frame labels / length questions: not answered → no labels, keep it fast (~31–33 s).

**Changed** (v2 = `renders/v2.mp4`):
- Note 1 · New hook: v01 is two lines, "Frizer na moru." (v01a) + "A klijenti opet zovu." (v01b). Big cream-on-ink slabs, word for word: "FRIZER NA MORU." is up on frame 0 (beach + Kenan + phone already there, so the thumbnail reads); "A KLIJENTI" slams in on its first word, "OPET ZOVU." on "opet", each with a small frame shake, as the phone lights up and starts buzzing. The type sits in the sky at y 400–700 (in the umbrella's arc, not at the top edge), 96 px. Nothing else is written on the hook.
- Note 2 · The towel phone lies flat: towel, phone and its shadow are in a CSS 3D tilt (57°) seen from above at an angle, screen up; the screen is off on frame 0 and lights up with the call. Buzz = a small turn in the towel's plane + arcs.
- Note 3 · No insta-cut: the hook line ends (2.74 s), the type lifts away, then one camera move: push into the phone while it lifts off the towel (Kenan picks it up) → match cut on the phone → pull out from the phone at stressed Kenan's ear. The client voices start at 3.12 s, right as the move lands.
- Note 4 · v04 is "Novi termin." / "I opet." / "I opet." (three cues). The camera cranes over the towel (tilt → 0, top-down), the phone is at 1.9× (full phone in frame), and one push lands per cue; the stack grows to five and the phone frame bumps on each.
- Note 5 · "Klijenti zakažu sami": dive into the dark lock screen → full black (#0b0b0b). Three client cards (Mirza, Adnan, Dino, flat illustrated) slide in one by one from alternating sides (0.5 s each, ~0.48 s apart); each client holds up their own phone and "Zakazano" + service + day + time pops on it 0.36 s after the card lands (pop sound). The cards then wipe up to Kenan asleep ("Ti ne podigneš ni slušalicu.", kept).
- Note 6 · No labels on the split. Length 31.78 s.
- Kenan's walk: he now walks in through the shop door toward us (front walk: legs lift in turn, arms swing, body bobs, he grows as he comes closer), then stops and smiles. No sliding figure.
- The shop is at poziv's level: arch mirror over a counter (clippers, comb, bottle), black barber chair with a chrome base, open door with a "BRKO BARBER" sign, barber pole, shelf with bottles, a poster, a plant, two pendant lamps, a plank floor in perspective. Kenan wears his shades pushed up on his head.
- Subtitles: solid dark box just below the centre (y 1080) for v02, v03, v06a; v05b sits lower (y 1400, on the sand) so it doesn't cover the phone on the towel. None during the hook type, the pushes, the cards or the Raspored. Subtitles wait for the scene wipe (v05b, v06a), so two never cross.
- Push readability: the floating copies in the split are 580 px wide (31/26 px type); the lock-screen cards are bigger (18/15 px at 1.9× = 34/28 px on screen).
- Hands: stressed Kenan's right hand holds the phone at his right ear (fingers curl round its back, pinky shortest, forearm down to the elbow); the left hand is on his forehead (palm at the temple, fingers across, thumb down). The client cards use the left hand: palm behind the phone, thumb over the left edge, fingertips over the right edge, forearm up from below.
- Pile-up bubbles moved out of the subtitle band; the top three fade at the split (they'd be cut by the seam).
- Fixed a v1 bug: the sunset never played (wrong element ids); the sky, sea and sun now turn during v02.
- Sound: CC0 sea ambience on the beach shots (`assets/sfx/sea-waves.mp3`, "sea waves beach Poland Sopot" by blukotek, https://freesound.org/people/blukotek/sounds/276535/ , CC0 1.0, found via Openverse); `door-bell.mp3` pulled from LFS (video2/) and used softly as he walks in; one soft whoosh on the match move.

**Built / measured:**
- 31.78 s · 1080×1920 H.264 + AAC, 30 fps · 11.4 MB · −14.1 LUFS integrated, true peak −1.3 dBTP (render file measured; equals mix.wav).
- check: 0 errors · 59 warnings (58 safe-zone notices on bubbles / phone text near the platform edges, 1 negative z-index on the stripe wave — both carried from v1 patterns).
- Line starts: v01a 0.00 · v01b 1.21 · q1–q5 3.12–5.00 · v02 5.97 · v03 8.72 · v04a 11.43 · v04b 12.56 · v04c 13.72 · v05a 14.88 · v05b 16.79 · v06a 18.64 · v06b 20.11 · v07 21.87 · v08 23.70 · brand 28.33.
- Cut audit: frame strips (30 fps) around 3.2, 8.57, 11.06, 14.34, 16.67, 18.52, 19.97, 22.22, 28.33 and a scene-change scan: no 1-frame leftovers, no double exposures, no look switches; face parts move with the heads.
- voice: stand-in (edge-tts), not final.

**Not verified:** sound is measured, not heard: the sea bed level under the music (0.45–0.55), the door bell, the whoosh on the match move, and whether the five overlapping stand-in client voices still read. Studio scrubbing BACKWARDS can show stale scenes (zero-length show/hide sets don't always revert on a backward seek); forward playback and the render are correct (also true of v1).

**Weakest shot:** the client cards' hands — the fingertips read as a hand, but the thumb is a short stub at the phone's lower-left corner. Next: draw a real palm + wrist under the phone (taller card or phone lifted 40 px). Second: the walk is a short front walk (1.25 s); the arms swing only a little.

**Edit points:**
- Hook copy/split into slabs → `config.js hook.punches`; slab size/position → `index.html #hook / .hl span`; punch timing → `cues.punch2 / punch3`.
- Match move (hook → pile-up) → `cues.matchIn / matchD`; client voices' starts → `vo[].at` on q1–q5.
- Phone tilt on the towel → `lib/film.js TILT / YAW / TYAW`; top-down push scale → `ZS` (1.9×).
- Pushes → `cues.pushA` (split) and `cues.pushes` (v04); copy → `config.js pushes`.
- Client cards → `config.js cards`; timing → `cues.cards / ticks`; card look → `index.html .card / .cph`.
- Walk → `lib/film.js` section 4 (`WD`, `F0/F1`, `S0/S1`); shop art → `SH` block.
- Subtitle position per line → `vo[].capY`; wait for a wipe → `vo[].capAt`.
- Sea / door / whoosh levels → `config.js ambience / sfx`.
