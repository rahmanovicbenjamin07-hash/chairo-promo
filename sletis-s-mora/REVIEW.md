# Chairo — "Sletiš s mora" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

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
