# Chairo — "Ponoć" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 10b · two leftover hands (2026-12-10), "fewer hands"
- The morning stretch: Kenan's raised arms ended in round skin-dot fists (the rejected "tube with a dot tip"); the wife's mug was held by two oval hands.
- Mirza's controller hand in the split was a sausage mitten.

**Changed** (renders/v20.mp4 38.45 s → v20-final.mp4 → **renders/ponoc-v20-1.05x.mp4, 36.63 s**, the delivery; no voice, timing or cue change):
- **Morning, Kenan**: no arm raise. The #ksArms group is gone; his torso + head are a new group `#ksBody`. In the old stretch window (cues.stretch → +1.07 s) the body rises 44 px (one sine.inOut) and the head comes from −5° to +2° (#ks-all). His eyes are shut, open at +0.67 s (looking at her), then his smile fades in over 0.3 s (#ks-smile in, #ks-lips out).
- **Morning, the wife**: "sweater paws". The ellipse hands are gone; the pyjama sleeve ends wrap the mug sides (sleeve colour #8FAE96, a darker cuff line, two fold creases on the mug side). The mug still moves out to him at cues.coffee.
- **Split, Mirza**: the controller hand and the arm to the lap are gone. The controller lies on the couch cushion beside him (pad at 1012, 792, −10°, 0.64), partly behind his left arm. The arm (viewer right) hangs relaxed down his side, a hoodie sleeve with one dark crease line that goes out of the bottom of the frame. The "button taps" tween on #mzPad is removed.

**Measured / checked:**
- 100 % crops in `snaps/r10b/`: 01–03 Mirza's side in the split (start/mid/end), 04–06 the morning (start/mid/end). Each was looked at: no visible hand in either shot. The mug reads as held in sleeves.
- check: 0 errors (the warnings are as before: safe-zone, the rewind digits, the question).
- Loudness: −14.1 LUFS / −1.2 dBTP for both v20-final and the 1.05× file (36.63 s).
- Flash scan of the 1.05× file: the same spikes as v19 (planned cuts and transitions), and nothing new in the morning shot.

**Not verified:** nothing was listened to (the audio is unchanged).

**Weakest point:** the wife's sleeves are the same colour as her torso, so the arms disappear into the body and only the paws + cuff lines read. Mirza's hanging arm also reads partly as the edge of his torso.

## Round 12 · owner notes on ponoc-v21-1.05x.mp4 (2026-12-10)
- "Tvoj telefon šuti" is such a bad line: remove it completely.
- The video game on Mirza's TV glitches/resets about every 0.5 s.
- Transitions between most scenes are rough and hard to watch.

**Changed** (one render: renders/v22.mp4 36.55 s on the recorded clock → **renders/ponoc-v22-1.05x.mp4, 34.83 s, −14.2 LUFS / −1.2 dBTP**, the delivery; the intermediates were deleted):
- **v11b "Tvoj telefon šuti." is gone**: its vo entry, its subtitle and its cue (`cues.proof`, the chained band over the Adnan/Mirza rows on "Tvoj"). ctaQ follows v11a with gap 0.32 → **0.40 s heard** (silence < −45 dB in vo.wav; the approved v11b → ctaQ pause in v21 measured 0.40 s). NARACIJA.md, TTS-PROMPTS.md updated (snimak/tts/v11b.mp3 is unused). Everything after v11a is 1.90 s earlier (recorded clock).
- **The TV game** (lib/film.js `game()` + the bake after the split): the cause was `x = −((t·90) % 160)` baked at 15 fps over a world of 8 *different* tiles, so the world jumped back every 1.78 s, and the 15 fps steps stuttered. Now ONE long world (enough tiles for the whole film + the screen width), scrolled linearly on the film clock (`x = −60·t`, no modulo); the coins are their own group (same scroll + a 3-unit sine bob, 1.1 s); the player hops on a smooth `(1 − cos)` sine (16 units, 1.4 s). Baked at 30 fps for both TVs from the same `gameAt(t)`, so the split TV (g1) and the 23:59 TV (g2) show the same clock and nothing resets at the rewind cut.
- **Transitions**: a new veil `#xf` (index.html, z 28: over every scene layer, under the rewind clock, the hook, the subtitles and the CTA) and `dip(T, colour, clip)` in lib/film.js. It is a 0.36 s eased dissolve through a background colour (`cues.xfD`): the veil rises over 0.17 s (sine.inOut), is fully opaque ON the cue, where the picture swaps (so no frame of two scenes is ever double-exposed, no ghosting), then clears over 0.17 s. Each transition has its own cue in config.cues (`xfSplit`, `xfRwIn`, `xfRwOut`, `xfBed2`, `xfMorning`, `xfLockAM`), which equal the old cut cues, so the voice timing is unchanged.

| Time (recorded / 1.05×) | Change | Old | New |
|---|---|---|---|
| 4.48 / 4.27 | the lamp re-hook (same shot) | hard light swap on "telefon!" | kept as is (the planned pattern break); the camera path runs through it, no frame jump (checked frame by frame) |
| 5.61 / 5.34 | bed → split (Mirza on top) | Mirza's half slid down 900 px in 0.6 s | the top half dissolves through dark (veil clipped to the top 860 px) into Mirza's room, which is in place on the cue; the bed's camera keeps its gentle 0.6 s glide into the bottom half |
| 16.26 / 15.48 | split → rewind | Mirza's half flew up 900 px in 0.45 s, the bed slid up | full-frame dissolve through dark; the bed is home under the veil (scale 1.05, so the shudder never shows the frame edge); the v07 subtitle fades with the veil (it overlapped the clock before); the clock fades in over 0.25 s; the shudder has a sine envelope (starts and ends calm, ±8 px, ±1° skew) |
| 16.76 / 15.96 | inside the rewind | the lamp light swapped in one frame | the light goes back in 0.2 s (eased); the wife/Kenan pose swaps stay hard under the shudder (it is a rewind) |
| 17.26 / 16.44 | rewind → Mirza's room 23:59 | hard cut under the clock | full-frame dissolve through dark; the clock stays over the veil and fades out (0.25 s) as the room comes in |
| 21.27 / 20.26 | Mirza's room → the bedroom, night | hard cut | full-frame dissolve through dark |
| 24.92 / 23.73 | night → morning (same bedroom) | hard cut | full-frame dissolve through dark (time passes) |
| 26.42 / 25.16 | morning wide → his phone POV | hard cut + the phone lift | dissolve through the warm wall colour (#E8D9BE); the phone lift runs under the second half |
| 27.85 / 26.53 | lock screen → Raspored | swipe-up unlock inside the phone | unchanged (same-place action) |
| 29.91 / 28.49 | the CTA glass | glass over the playing shot | unchanged |

Every shot is still ≥ 1 s (the shortest is the morning wide, 1.50 s on the recorded clock).

**Measured / checked:**
- Snapshots every frame (30 fps) ±0.25 s around every transition, in `snaps/r12/f/`, with contact sheets `snaps/r12/sheet-*.png` (lamp, split, rwin, rwmid, rwend, rwout, bed2, morning, lockAM). Each was looked at frame by frame. Fixes that came from them: the rewind entry first slid the bed up into an empty dark band (→ a full-frame dip with the camera set under the veil); the v07 subtitle overlapped the 00:12 clock (→ it fades with the veil); the shudder showed a 1-px frame edge (→ scale 1.05, smaller amplitude).
- TV: every frame for 2 s on each TV (8–10 s on g1, 18–20 s on g2), `snaps/r12/tv-g1a/b.png`, `tv-g2a/b.png`. The world moves ≈2 px a frame, always left, with no jump. The frame-to-frame difference in the TV crop is flat (g1 0.41–0.57, g2 0.37–0.73 mean abs on 0–255). The old render's TV is in `snaps/r12/old/tv-old.png` (the jump is visible there).
- check: 0 errors (warnings as before: the rewind digits, "Ima li šta…", the question).
- Frame-difference scan of the delivery at 30 fps (135×240 grey, threshold 6 on 0–255, median 0.11): the only single-frame spike is the lamp at 4.30 s (planned). Every other spike is a 5–10-frame bell: the dips (5.2–5.7, 15.37–15.67, 16.33–16.6, 20.13–20.4, 23.6–23.9, 25.03–25.33), the rewind (15.9–16.03), Mirza's phone lift (17.0–17.27), the unlock swipe (26.67–26.83) and the CTA glass (28.5–28.63). The largest steps (≈45–53) are the middle frames of a dip between a bright scene and black, so they are not cuts. No hard cuts are left except the lamp.
- Loudness: v22-final −14.1 LUFS / −1.2 dBTP; the 1.05× file −14.2 LUFS / −1.2 dBTP, 34.83 s.

**Not verified:** nothing was listened to. The ctaQ pause was measured on vo.wav (0.40 s), not heard. Whether the owner reads the dark dips as "calm" was not tested; there is one look for every place change.

**Weakest point:** five of the six changes dip through near-black. It is calm and clean, but repeated, so the bed2 and morning dips (two in 3.6 s) can feel like blinks. If so, a true cross-dissolve for night → morning (same room, faces in the same place) would be the next try. The split still has the bed glide 330 px in the bottom half while the top half dissolves.


## Round 11 · owner (2026-12-10) on ponoc-v20-1.05x.mp4
- The hand holding the phone was done flawlessly in previous videos (poziv / ne-dodje-b over-the-shoulder rig: thumb + curled fingertips on the edges, sleeve). Don't remove it: put that rig back.
- ONE render per iteration, not many files per round.

**Changed** (one render: renders/v21.mp4 → **renders/ponoc-v21-1.05x.mp4, 36.63 s, −14.1 LUFS / −1.2 dBTP**, the delivery; the intermediates were deleted; no voice, timing or cue change):
- **The rig is back, ported as is from `ne-dodje-b/lib/film.js` `hand()`** (poziv v11 geometry), as `rigHand(back, front, id, skin, sleeve, mirror)` in lib/film.js. The back layer is the sleeve/forearm from the bottom corner, the wrist and the palm behind the phone. The front layer is the thumb up one edge and four fingertips stacked on the other edge.
  - Mirza, "A mogao je zakazati sam" (23:59 booking): `mirror` = his RIGHT hand (fingertips on the left edge, the thumb at the bottom right), with the hoodie sleeve + cuff. The framing is ne-dodje-b's MAPP: RIG { x −20, y −40, scale 1.4, rotation 2 } (it was 1.62). The gaming room is sharp around it: the blur ramp and the 0.3 dim on #mroom-in/#mdim are removed. The flow, the taps and the cues are unchanged.
  - Kenan's morning (the lock push → Raspored, Mirza's row stripe): his LEFT hand (as ne-dodje-b's Kenan), skin KEN.skin. The forearm is bare (t-shirt): the same forearm band, drawn in skin, with no cuff. KAM { scale 1.4, y −40, rScale 1.45, rY −50 } (it was 1.6 / 1.64). The bedroom behind is sharp: the static blur(14px) + scale on #k-am are removed. The glass CTA still runs over this shot.
- **Phone to the ear** (Kenan in bed, Mirza on the couch): `earHand` is now ne-dodje-b's night-call hand (round 2 there, "fix the hand"), ported as is. It has the back of the hand, the thumb on the edge, the phone's back in the grip and three curled fingers. It is turned −90° for the upright forearm (the curled fingers are on the face side) and scaled ×1.62. Mirza's arm keeps its one elbow; the wide cuff block is replaced by ne-dodje-b's cuff band, and the wrist moved 37 px toward his ear (the phone sits against the ear). Kenan's reach/put-down arm is unchanged (the hand reaches empty, then the phone appears in it).
- Kept from round 10/10b: the wife's lean, the morning sit-up without arms, the coffee in her sleeves, and the controller on the couch.
- `lib/hand.js` and `lib/blanket-hand.js` are deleted (unused).
- tools/final.mjs: after writing the speed file it deletes the source render and its -final file (`--keep` keeps them).

**Measured / checked:**
- 100 % crops in `snaps/r11/`:
  - 01–06 the ear hands: Kenan's reach, raise, call, rewind; Mirza's call start/end.
  - 07–09 Mirza's rig (start/mid/end) and 10–12 Kenan's rig (start/mid/end).
  - Side by side with ne-dodje-b v12: `cmp-rig.png` (ne-dodje-b 17.8 s over Mirza 19.5 s and Kenan 27.2 s) and `cmp-ear.png` / `cmp-ear2.png` (ne-dodje-b 7.0 s next to the ponoc ear hands). The reference frames are in `ref-ndb-*.png`.
  - Mirza's hand is pixel-for-pixel ne-dodje-b's drawing. Kenan's is the same drawing in his skin, with a bare forearm.
- check: 0 errors. The warnings are as before (safe-zone on phone rows / the question, the rewind digits, "Ima li šta…").

**Not verified:** nothing was listened to (the audio is unchanged).

**Weakest point:** Kenan's bare forearm is the one part not in ne-dodje-b (there it was a mustard sleeve). It is the same band shape in skin, so it reads a little wide for a bare arm. Mirza's 1.4 phone puts "Zakaži · 15 KM" near the bottom safe line (as in ne-dodje-b).

## Round 10 · owner notes on renders/ponoc-v18-1.05x.mp4 (2026-12-10), screenshots in source/review-r10/
- 00:22 the wife's blanket hand: the hand is broken (grey claw fingers) and the size is insane ("is she Shrek").
- 00:19 Mirza's hand holding the phone: three fingers on the right side, far too high up, not normal at all.
- 00:07 Kenan's hand holding the phone to his ear (bottom) and Mirza's (top): make them look simple and nice.
- 00:27 Kenan's morning POV hand: the same three-finger problem.
- The owner chose **"Fewer hands"**.

**Changed** (renders/v19.mp4 38.45 s on the recorded clock → v19-final.mp4 → **renders/ponoc-v19-1.05x.mp4, 36.63 s**, the delivery; no voice or timing change):
- **The wife, "U ponoć, za deset sekundi, dok ti spavaš."**: no arm, no hand, no blanket pull. `lib/blanket-hand.js` is no longer loaded (index.html), and #kBlanket / #zArm are gone. The file itself is kept on disk but unused.
  - She leans her head and shoulders onto his shoulder in ONE sine.inOut move over the whole line (cues.blanket → blanketEnd = the morning cut). It is a new inner group `#znLean`: x +32, y +40, rotation 18° round her body under the blanket (370, 1260).
  - Her lying figure is now drawn after Kenan, so her head is in front of his shoulder.
  - He tilts his head 4° toward her (#kl-all).
  - Her small smile (#zlSmile) cross-fades in over 0.4 s at 55 % of the move (#zl-lips out).
  - Nothing changes size. His blanket stays put.
  - His nightstand phone stays dark: #nsLit was still lit from the ring and is now switched off when the phone is put back in the rewind.
  - `cues.letGo` is still computed in config.js but is unused.
- **POV phone shots** (Mirza booking, Kenan lock screen + Raspored): `lib/hand.js` was rewritten.
  - There are no fingers on the right edge and no slab thumb.
  - ONE silhouette for the forearm, the heel and the thumb. The heel shows under the phone, with a small notch before the thumb. The thumb rises up-right from the thenar to a round tip resting on the bezel at the bottom-left corner: its nearest points are 57–62 pt from the screen-corner centre, so it is never over the screen.
  - The front layer is the same silhouette clipped to the thumb (seamless), with a 3 px contact shadow on the bezel. The phone casts a soft blurred shadow on the heel.
  - Mirza: hoodie sleeve + ribbed cuff going out of the bottom of the frame. Kenan: bare forearm.
  - The phones are bigger, upright and centred: Mirza RIG scale 1.36 → 1.62 (rotation −1°, x 0, y −70); Kenan lock 1.44 → 1.6 (y −70) and Raspored 1.5 → 1.64 (y −76). The whole phone stays in frame with ≥ 200 px top margin; the bottom sits at ≈1610.
- **Phone to the ear** (lib/film.js `earHand`): one plain rounded fist (no knuckle bumps, no separate fingers) with one soft shade and one curved crease for the folded thumb. The slim phone stands in front of it on the face side, its top at the ear and its bottom poking out below.
  - Mirza: shoulder (530, 600) → ONE bend at the elbow (462, 745) → wrist (535, 507). It is a 74 px hoodie sleeve all the way, with a darker cuff at the wrist. The fist is at scale 0.95, beside his face; the phone covers the edge of his cheek/ear, never an eye or the mouth.
  - Mirza's controller hand: one smooth mitten shape (thumb toward the stick) instead of the ellipse + stroke.
  - Kenan: the same arm all the way. The fist reaches out (phone hidden) → closes on the nightstand phone (HA moved to 958, 1092, so the reach is a mild bend instead of a V) → up to his ear (HB 848, 1076, −6°).
    - Sleeve: a straight-hem t-shirt sleeve to 55 % of the upper arm, with a round shoulder cap; the forearm is 36 px.
    - Colours are the lamp-lit ones, measured on a frame (skin #D49865, t-shirt #B97A21). #bed-front is not tinted by the lamp overlay, so the old arm read paler and greyer than his face.
    - The rewind now takes the arm back to the nightstand only: the phone is put down at RW + 0.45 and the arm is gone on the rewind swap. The folded-elbow pose that hung below the blanket edge is gone.

**Measured / checked:**
- 100 % crops (no downscale), start / middle / end of every shot with a hand or arm, in `snaps/r10/`: 01–03 Kenan reach → ear; 04–06 call (a Mirza ear, b Mirza controller, c Kenan ear); 07–09 rewind arm; 10–12 Mirza phone hand; 13–15 the lean; 16–18 morning stretch/coffee (unchanged); 19–21 Kenan lock hand; 22–24 Raspored hand (24 is behind the CTA glass). Each was looked at; the fixes in the list above came from them (lamp-tint colour, V-shaped reach, sleeve over the blanket band, the heel's square corner, the thumb tip off the bezel).
- check: 0 errors, 7 warnings (as before: the rewind digits, "Ima li šta…", the question).
- Loudness: v19-final and the 1.05× file are both −14.1 LUFS / −1.2 dBTP; the 1.05× file is 36.63 s.
- Flash scan of the 1.05× file (30 fps frame-diff, whole film): every spike is a planned cut (lamp 4.30, mroom 16.43, bed2 20.30, morning 23.73, lockAM 25.17, CTA 30.33) or a planned transition (the split, the rewind, the unlock). There are no 1-frame blips.

**Not verified:** nothing was listened to (the audio is unchanged).

**Weakest point:** the morning stretch/coffee arms (round 2) still use round skin-dot fists and ellipse hands on the mug. The owner never flagged them, and they were not in this round's notes, so they were left unchanged (crops 16–18). Also, the ear fists are plain shapes by design and can read as a little stylised next to the detailed faces.

## Round 9 · owner (2026-12-10)
- Final voices delivered (ElevenLabs v3, made by the owner): `snimak/tts/` (v01-02 = v01+v02a+v02b joined in one take; ctaQ, ctaC; v03–v11b). Use them.
- Play the whole video at 1.05× instead of normal speed.

**Changed** (renders/v18.mp4 38.48 s on the recorded clock → v18-final.mp4 → **renders/ponoc-v18-1.05x.mp4, 36.63 s**, the delivery):
- `config.voice` = recording mode, one file per line (`snimak/tts/{id}.mp3`), no tempo. The edge `voices{}` and per-line edge overrides (v02b gain/voice, v06 voice) are no longer used.
- v01-02.mp3 (one take) split with `to` + `join`: v01 = file 0.064–1.919 (cut in the quiet after the breath following "frizer.", 1.82–1.94 s under −57 dB), v02a joins sample-exact to 4.025 (the silence before "A", 4.00–4.04 s under −67 dB), v02b = the rest. No gaps, no fades, one level: the take's own pauses (0.165 s and 0.21 s heard) are kept.
- `tools/build.mjs`: `maxPause` now works on recorded lines too (fileLine). v09's two ≈0.2 s comma pauses ("U ponoć, | za deset sekundi, | dok…") → 0.12 s; longest pause left inside v09 in vo.wav: 0.07 s (< −40 dB). Recorded lines also take `gain`.
- v11a `to: 1.72`: the take ends with the start of a breath/click in its last 30 ms (−41 dB at the file end); cut off before it.
- Gaps re-set for the real takes: v11b 0.02 → 0.08, ctaQ 0.27 → 0.33, ctaC 0.05 → 0.08 (the rest unchanged).
- `tools/final.mjs`: delivery speed (`config.delivery.speed` = 1.05, or `--speed`): writes `renders/ponoc-<name>-1.05x.mp4` (setpts=PTS/1.05 + fps=30, x264 High yuv420p CRF 17; mix.wav through atempo=1.05, AAC 256k; re-trimmed to the mix LUFS if it moves > 0.2 LU). The newest-render pick skips `-final` and `-<n>x` files. The film itself stays on the recorded clock.

**Word check** (snimak/tts, local Whisper medium `--free`, cross-checked with large-v3 on 1 s-padded copies; raw output kept as `<id>.whisper.json`; the `.json` fixed by hand from the loudness envelope):

| id | Script | Heard (Whisper) | Verdict |
|---|---|---|---|
| v01-02 | Zamisli da si frizer. Ponoć je, ti i žena… A opet telefon! | "Zamisli da si frizer! Ponoć je, ti i žena, a opet telefon." | match ("a" start 3.94 → 4.07, "žena" end → 3.66 fixed) |
| v03 | Halo…? | "Halo?" | match (start 0.37 → 0.28: whispered H) |
| v04a | Brate, jesi budan? | "Brate, je si budan?" | match ("je"/"si" mis-split over the comma pause; fixed: jesi 0.92) |
| v04b | Ima li šta sutra za fade? | same | match |
| v05 | Reci mu da spavaš. | medium "Recimo da spavaš." / large-v3 "Reci mu da spavaš." | merge, not a wrong word (split by hand) — listen once |
| v06 | Spavam, Mirza. | "Spavam, mirza." | match |
| v07 | Dobro, u koliko onda? | "Dobro, ukoliko onda?" | merge (split by hand) |
| v08 | A mogao je zakazati sam. | "a mogao je zakazati sam." | match (times fixed: the take starts at 0.24) |
| v09 | U ponoć, za deset sekundi, dok ti spavaš. | "Uponoć za 10 sekundi dok ti spavaš." | merge + digits (fixed) |
| v10 | Ujutru samo vidiš, novi termin. | same | match ("novi" 1.64 → 1.56 from the pause) |
| v11a | Klijenti zakazuju sami. | same | match ("zakazuju" 0.61 → 0.66) |
| v11b | Tvoj telefon šuti. | "Tvoj telefon šuti!" | match |
| ctaQ | Hoćeš i ti da spavaš sa ženom? | "Hoćeš i ti da spavaš sa ženom?" | match (Whisper wrote "?": heard as a question) |
| ctaC | Napiši frizer u komentar… i dobij aplikaciju besplatno! | medium "…i dobiji aplikaciju besplatno." / large-v3 "dobij" | match ("frizer" 0.45 → 0.52, the "f" onset) |

No wrong word in any take.

**Measured:**
- Heard silences in vo.wav (5 ms RMS, < −50 dBFS / < −40): v01→v02a 0.165 / 0.245 and v02a→v02b 0.21 / 0.255 (the take's own); v02b→v03 0.395; call lines v03→v04a 0.175, v04a→v04b 0.23, v04b→v05 0.175, v05→v06 0.20, v06→v07 0.17; v11a→v11b 0.15 / 0.175; v11b→ctaQ 0.40 / 0.555; ctaQ→ctaC 0.15 / 0.175. (All on the recorded clock; ÷1.05 in the delivery.)
- Last 20 ms of every line: −62 dB or lower (no chopped word at any cut or split).
- Subtitles from the real word times; wording as the script. Each starts 0.12–0.17 s before its first word (Halo: ≈0.3 s before the voiced vowel, the whispered H starts earlier).
- Cues (recorded clock): ring 3.93 ("A" 4.006); lamp/hit 4.484 ("telefon!" 4.504); blanket pull 21.42 → letGo 24.617 = end of v09, cut to morning 24.917; rowStripe 28.516 ("zakazuju" 28.566); glass 31.806 ("Hoćeš" 31.866); swap 33.575 ("Napiši" 33.635); FRIZER 34.065 ("frizer" 34.085).
- Music duck: −11 dB code unchanged; music.wav ≈ −25 dB under the voice vs ≈ −17 in the gaps.
- Loudness: mix −14.1 LUFS, true peak −1.2 dBTP; v18-final and the 1.05× file both −14.1 LUFS / −1.2 dBTP (no re-trim needed).
- check: 0 errors, 7 warnings (the rewind digits, "Ima li šta…" 1.50 s on screen, the question 1.83 s).
- 1.05× file: 1080×1920, 30 fps, 1099 frames, h264 High + AAC 48 kHz, 36.63 s.
- Frames of the 1.05× file every 0.5 s (contact sheets), plus 30 fps around the lamp (3.6–4.4) and the CTA (31.85–32.65): lamp on at 4.300 (voice "telefon" 4.29), caption swap "A opet telefon!" at 3.667; "Napiši u komentar" fades in 32.10–32.15 (voice 32.03); first FRIZER letter 32.417 (voice "frizer" 32.46). 30 fps whole-film frame-diff: no 1-frame blips; big changes only at the planned cuts.

**Not verified:** nothing was listened to (v05 "Reci mu" vs "Recimo" by ear; whether the question rises; the feel at 1.05×).

**Weakest point:** the film is 7.5 s longer than v17 (the real takes are slower than the edge stand-ins), so the 1.05× file is 36.6 s, not ≈30. The longest voice-free stretches are the booking (2.27 s before v09) and the rewind (1.26 s). The 1.05× file re-encodes the picture (CRF 17), so it is a second encode of the render.

## Round 8 · owner notes on renders/v16.mp4 (2026-12-10)

**Your notes:**
- 00:18, the wife's arm moving the blanket looks weird (a green tube with a round skin tip; "looks like a penis moving"). Make it a hand nicely moving the blanket.

**Changed** (renders/v17.mp4, 31.00 s; no timing change except the new cue):
- **New `lib/blanket-hand.js`** (`BlanketHand.defs` / `BlanketHand.pose(u, rel)`), loaded in index.html; the round-7 `#zArmP` stroke + `#zHand` dot are gone.
  - Her RIGHT arm in her sage pyjama sleeve, from her shoulder: a tapered sleeve (upper arm → elbow → forearm) with a darker cuff. The arm goes across her chest and passes behind her chin (the sleeve is clipped by her face ellipse), so it never covers her face.
  - A flat back-of-the-hand in her skin tone, 1.36× a 100-unit hand: the knuckles sit just above his blanket edge, the four fingers bend over the edge and go UNDER it (their tips are hidden by a bunched lip of the sheet), and the thumb lies on the front of the sheet.
  - His blanket flap `#kBlanket` is rebuilt from the grip point every frame (edge spline L → grip → his chin → his right shoulder → R, a small pinch at the hand, tension folds from the hand). The edge lifts and bends WITH the hand, from his chest up to under his beard.
  - The hand and sleeve take the night-overlay colours themselves (`#ovNight` multiply sits under `#bed-front`), so they match her face and pyjamas. The old arm was un-tinted (bright).
- **Motion:** ONE power1.inOut pull from `blanket` (17.14) to the new cue **`letGo` = L.e(v09)** (19.61): the line's whole length. Then she lets go over 0.15 s (her fingers come out from under the edge onto the sheet; the hand settles 3 px), and a small smile (`#zlSmile`, her lips hidden) until the morning cut (19.905).
- Study: `snaps/wife-hand-study.png` (`snaps/study/wife-hand-study.html`): u 0 / 0.5 / 1 / let go at 100 %, three at 200 %. Tried and dropped: elbow down (the forearm came in from below, the cuff floated on top of the hand); an upright hand (the wrist reached her chin).

**Measured:**
- check: 0 errors (warnings as before).
- Render 31.00 s, `--no-browser-gpu`.
- Frames every 0.1 s over 17.0–20.0 at full res (crop of the arm/blanket): the hand stays on the edge in every frame, with no gaps and no pops.
- 30 fps frame-diff in that crop over 17.1–19.95: it ramps smoothly 0.24 → 1.29 → 0.45 (mean grey levels). There is a bump of 1.3–1.55 for the 0.15 s let-go, and the only big jumps are the two cuts.

**Not verified:** nothing was listened to (the audio is unchanged).

**Weakest point:** at phone size the hand is small (≈110 px wide on screen) and night-tinted, so it reads by its shape more than by contrast. The sleeve across her neck can read a little like a scarf. The let-go has 1–2 frames with the sheet half-faded over her fingertips.

## Round 7b · two glitch fixes before the owner sees it (2026-12-10)

**Changed** (renders/v16.mp4, 30.98 s):
- **Swap ghost:** "Napiši u komentar" now starts at ctaSwap + 0.17, after the question's 0.16 s fade-out ends, and fades in over 0.18 s. Before, it started at +0.08, so the two texts overlapped. The pill and the l2 line still fade in from +0.04; they sit below, so they never overlap the question. Checked frame by frame at 30 fps over 26.90–27.40: the question fades alone, then "Napiši" fades alone, with no double text.
- **Subtitle overhang:** in `lib/film.js` a subtitle now ends on the first cut after it starts (CUTS: split, mroom, bed2, morning, lockAM). This applies to every line.
  - v09 is gone by the morning cut (19.905; was 20.055).
  - v02b "A opet telefon!" is gone by the split (3.787; was 3.887).
  - No other line crosses a cut. v07 already leaves on the rewind (its own opacity set), and v11b ends 24.97, before the glass.
  - Frames checked around the split (3.60–3.83) and the morning cut (19.80–20.03): no subtitle in the next shot.
- check: 0 errors. Whole-film 30 fps scan: no 1-frame blips.

## Round 7 · owner notes on renders/v13.mp4 (2026-12-10)

**Your notes:**
- After "Tvoj telefon šuti." a slight pause, then "Hoćeš i ti da spavaš sa ženom?" as the START of the outro.
- v09 becomes one continuous sentence and motion: "U ponoć, za deset sekundi, dok ti spavaš." No stop, no sentence switch in the middle.

**Changed** (renders/v15.mp4, 30.98 s; v14 = the first pass, the same but the v09 subtitle box hid the blanket pull):
- **Outro starts on the question (note 1):**
  - ctaQ gap 0.3 → 0.27: heard pause after "Tvoj telefon šuti." ≈0.4 s.
  - ctaQ has no subtitle any more (noCap). It is the CTA's own top line: `lib/cta.js` focus `question` (config `cta.question`). It sits in the "Napiši u komentar" slot, same centre and same style, one step larger (50 px vs 46). Measured x 194–888, y 815–863.
  - cues.cta = "Hoćeš" − 0.06 (25.01): the glass and the question come in together, with the existing 0.22 s fade and 16 px rise. The whoosh moves with it.
  - New cue `ctaSwap` = "Napiši" − 0.06 (26.95). The question fades out (0.16 s), and "Napiši u komentar" fades in on the same centre (+0.08 s, 0.2 s). The pill and "i dobij aplikaciju besplatno" fade in where they always sit. Opacity only, nothing moves.
  - FRIZER still types on "frizer" (ctaType 27.37). The caret blink starts after the swap.
- **v09 one sentence (note 2):**
  - "U ponoć, za deset sekundi, dok ti spavaš." is one edge take (narrator settings) with one subtitle (two lines in the box).
  - New `maxPause` per vo line in `tools/build.mjs` (closePauses). It closes any silence inside the take that runs over 0.12 s (5 ms frames under −40 dBFS) and shifts the letter times with it. Here: 2 comma pauses, 0.16 and 0.17 s → 0.12 s. The cached mp3/json stay as spoken.
  - Blanket shot: the old two-part move keyed to "A" (reach, then pull, then the arm fading) is now ONE power1.inOut move from cues.blanket (= max(line start − 0.05, bed2)) to the new cue blanketEnd (= the cut to the morning). Her hand runs one quadratic curve through the old mid point, and his blanket edge rises with the same progress.
  - The two-line subtitle box covered the whole pull (y ≈1070–1230), so for this shot `#caps` sits 200 px lower, on the blanket (≈1270–1430, above the bottom 20 %).
  - Everything after re-cued from the voice: v10 20.21, v11a 22.28, v11b 23.71, ctaQ 25.07, ctaC 27.01, filmEnd 30.98 (was 31.83).
  - Transcribed back (`tools/transcribe.mjs --free` on a scratchpad cut of vo.wav; assets/vo/v09.json md5 unchanged): "Uponoć za deset sekundi dok ti spavaš." (Whisper merges "U ponoć").
  - NARACIJA.md and TTS-PROMPTS.md (v09 prompt, ctaQ note) updated.

**Measured** (assets/audio/vo.wav, 5 ms RMS frames):
- v11b→ctaQ: 0.39 s under −50 dBFS, 0.425 s under −40.
- ctaQ→ctaC: 0.15 s / 0.185 s.
- Longest silence inside v09: 0.095 s / 0.11 s.
- check: 0 errors. New warning: "Dodaj komentar…" is on screen 0.33 s, from the swap to the first FRIZER letter.
- Mix −14.1 LUFS, true peak −1.4 dBTP. Render 31.00 s, `--no-browser-gpu`.
- Frames:
  - The v09 shot every 0.25 s (17.0–20.0) and the last 9 s every 0.25 s at full res. The swap was also checked frame by frame at 30 fps.
  - Frame-diff in the arm/blanket crop over 17.2–19.9: it changes on every frame, with no still frame mid-line.
  - Whole-film 30 fps scan: no 1-frame blips. Glass fade 25.03–25.13.

**Not verified:** nothing was listened to (whether 0.12 s comma pauses sound natural; whether ≈0.4 s before the question feels right).

**Weakest point:** the swap has ~2 frames where the fading question and "Napiši u komentar" overlap as a ghost. It could start "Napiši" 0.04 s later. Also, the v09 subtitle is still on screen ≈0.1 s into the morning cut (as in v13).

## Round 6 · owner notes on renders/v12.mp4 (2026-12-10)

**Your notes:**
- "Klijenti zakazuju sami. / Tvoj telefon šuti.": the pause between the two sentences is far too long; it shouldn't be there.
- Outro wording: "Hoćeš i ti da spavaš sa ženom?" then "Napiši frizer u komentar… (i dobij aplikaciju besplatno!)".

**Changed** (renders/v13.mp4, 31.83 s):
- **v11 pause (note 1):** v11 is now two lines, v11a "Klijenti zakazuju sami." and v11b "Tvoj telefon šuti." (gap 0.02 + the build's 0.08 s tail / 0.02 s head pad).
  - The subtitles re-cue from the voice: "Klijenti zakazuju sami." 22.99–24.43, "Tvoj telefon šuti." 24.41–25.83.
  - Cues: rasp = L.s(v11a), rowStripe = "zakazuju" (v11a), proof = "Tvoj" (v11b, now 24.49; it was later in v12).
- **Outro wording (note 2):** cta1 is replaced by two narrator lines (edge Vesna, the narrator settings).
  - ctaQ "Hoćeš i ti da spavaš sa ženom?" runs 25.93–27.81 over the clear morning Raspored in Kenan's hand. Its subtitle runs 25.81–27.76.
  - ctaC "Napiši frizer u komentar… i dobij aplikaciju besplatno!" runs 27.86–30.64 with no subtitle (noCap).
  - The glass + focus block come in on "Napiši" (cues.cta 27.81), and FRIZER types in on "frizer" (28.23). filmEnd = L.e(ctaC) + 1.2 = 31.83.
  - Transcribed back with `tools/transcribe.mjs --free`, run on copies in the scratchpad (the build's assets/vo/*.json are untouched, md5 checked):
    - v11a: "Klijente zakazuju sami."
    - v11b: "Tvoj telefon šuti!"
    - ctaQ: "Hoćeš i ti da spavaš sa ženom." (Whisper heard a statement)
    - ctaC: "Napiši Frizeru komentar i dobiji aplikaciju bezplatno." (Whisper's usual merge/spelling, as in round 5)
  - NARACIJA.md and TTS-PROMPTS.md are updated (v11a/v11b, ctaQ/ctaC; the cta1 and v11 prompts are gone).

**Measured:**
- Silences, from the built assets/audio/vo.wav (5 ms RMS frames):
  - v11a→v11b: 0.135 s under −50 dBFS, 0.180 s under −40 dBFS.
  - ctaQ→ctaC: 0.145 s under −50 dBFS, 0.180 s under −40 dBFS.
- check: 0 errors. New warning: the ctaQ subtitle is on screen 1.86 s, under its 1.95 s floor (it follows the voice; the next line starts 0.05 s after).
- Mix −14 LUFS, true peak −1.4 dBTP. Rendered with `--no-browser-gpu`, 31.87 s file.
- Frames:
  - Every 0.25 s from 21.84 to 31.59 at full res (1080×1920).
  - Frame-diff scan at 30 fps over the same span: only the planned changes (lockAM 22.23, the Raspored unlock 23.4–23.67, the subtitle swap 25.85, the glass fade 27.73–28.07). No 1-frame flashes.

**Not verified:** nothing was listened to.
- The question's pitch: an F0 estimate of ctaQ shows it FALLING on "ženom" (≈160 → 133 Hz, a small uptick at the very end), and Whisper wrote it with a full stop.
  - Edge Vesna has no question contour. Punctuation variants ("?", "??", "ti, da") gave the same fall, and edge-tts takes no SSML contour.
  - The real rise needs the final voice (TTS-PROMPTS.md ctaQ prompt).
- Whether 0.18 s between the sentences feels right by ear.

**Weakest point:** ctaQ reads as a statement in the edge stand-in. The subtitle also wraps "ženom?" alone onto line 2 and is a little under its reading floor.

## Round 5 · owner notes on renders/v10.mp4 (2026-12-10)

**Your notes:**
- The outro CTA is again overcrowded: too much branding and big letters, "I don't know what to look at".
- Add the recommended drift (camera drifts toward Kenan's nightstand on "A opet").
- Reword the outro voice, something like: "Spavaj i ti sa ženom, napiši frizer u komentar i dobiješ aplikaciju besplatno."

**Changed** (renders/v12.mp4, 32.60 s; v11 = the first pass of this round, the same with a smaller, slower drift):
- **Drift on the ring (note 2):** the bed camera is now ONE baked path from frame 0 to the split (`lib/film.js`, `CAM1`).
  - The slow push-in (sine.inOut over the whole hook) plus, from cues.ring ("A opet"), a drift toward his nightstand: x −130 px, +0.02 zoom.
  - The drift's ease has velocity 30u(1−u)⁴: it starts from rest on "A opet", peaks ≈0.25 s later, is ≈2/3 there on the lamp click and settles into the split. No snap-wide or hold on the click any more (that `tl.set` is gone); the split then brings x home with its own power2.inOut move.
  - Measured phone margin to the right frame edge: 3 px at the ring → 39 px at 2.8 s → 85 px on the click (3.0) → 120 px when he grabs it.
  - The wall, floor and his nightstand are drawn 320 px past the right edge, and #ovNight/#ovLamp are 1400 px wide, so the drift never shows an empty edge.
  - Cost: the lamp (far left) is out of frame on the click; the click reads from the whole room going warm and the wife sitting up.
- **CTA (note 1):** a new `focus` layout in `lib/cta.js` (config `cta: { focus: true, glass: true }`):
  - Removed: the chair icon + "Chairo" wordmark, the 3D FRIZER, the yellow chip, chairo.app.
  - Centred block (top 806): "Napiši u komentar" (46 px, regular, cream) / a comment pill (760 × 132, dark translucent rgba(20,20,22,.62), thin cream inset edge, no avatar, no send button) with FRIZER typed into it (68 px, 800, cream, a cream caret) / "i dobij aplikaciju besplatno" (40 px, cream 80 %).
  - The glass (blur 14, dark .5) and the whole block fade in together on "Napiši" (cues.cta, 0.22 s fade + 16 px rise). The pill shows the dim "Dodaj komentar…" placeholder until FRIZER types in with the spoken "frizer" (cues.ctaType, one letter per 0.06 s). The caret blinks calmly; nothing else moves. Held to the last frame.
- **CTA voice (note 3):** new vo line `cta1` (who: nar, the narrator's edge Vesna settings): "Spavaj i ti sa ženom. Napiši frizer u komentar… i dobij aplikaciju besplatno!". The shared cta-comment take is no longer pushed (config.js).
  - "Spavaj i ti sa ženom." (26.54–27.9 s) plays over the clear morning Raspored with a subtitle; the CTA part has none (build.mjs skips empty `cap` parts).
  - Glass + text on "Napiši" (28.57). The voice ends 31.40; filmEnd = +1.2 s = 32.60.
  - Transcribed back (`tools/transcribe.mjs --free`): "Spavaj i ti sa ženom. Napiši Frizeru komentar i dobiji aplikaciju bezplatno." Whisper merges "frizer u" and spells dobij/besplatno its own way; by ear-free check the words match the script.
  - NARACIJA.md and TTS-PROMPTS.md (cta1 prompt) updated.

**Measured:**
- check: 0 errors. New warning: "i dobij aplikaciju besplatno" touches TikTok's right-rail safe zone (centred line, ends x 783).
- Length 32.60 s (was 31.84). Mix −14.1 LUFS, true peak −1.3 dBTP. Rendered with `--no-browser-gpu`.
- Frame-diff scan at 30 fps: only the planned jumps (3.0 lamp, split, rewind, 17.17, 20.73, 22.23) and the 0.3 s glass fade at 28.6. No 1-frame flashes.
- Frames looked at: every 0.25 s over 1.5–4.5 s and 24.6–32.6 s, every 0.5 s elsewhere, plus full-res 2.85 s (the ring) and 31.5 s (the CTA).

**Not verified:** nothing was listened to (the cta1 read, the 0.8 s edge pause between "ženom." and "Napiši", the music under it).

**Weakest shot:** the first ≈0.2 s of the ring (2.57–2.75 s): the phone is still at the frame edge until the drift gets going. The ~0.8 s silence after "Spavaj i ti sa ženom." (an edge-tts sentence pause) may feel slow; the final voice take should close it.

## Round 4 · owner notes on renders/v8.mp4 (2026-12-10)

**Your notes:**
- Remove the ringing-phone close-up (00:12 / Mirza): just the ringtone, then the barber answering. No scene in between.
- Outro CTA: blur the background and show our usual CTA (the glass-blur quick CTA of preko-puta / out-partying), not this full black one.
- The rewind sound feels out of place / weird.

**Changed** (renders/v10.mp4, 31.84 s; v9 = the first pass of this round, the same minus the nightstand glow):
- **No phone close-up (note 1):** the cut to the 00:12 / Mirza lock screen is gone, so we never leave the bed.
  - The ringtone still starts on "A opet" (cues.ring). Over the bed shot, the nightstand phone lights up (its edge strip plus a soft blue halo, `#nsGlow`) and buzzes.
  - The lamp re-hook on "telefon!" is unchanged.
  - Then Kenan reaches, the phone goes to his ear, and the split to Mirza comes in. Nothing in between.
  - The freed time is closed:
    - the v03 gap went from 0.5 to 0.3 s
    - the reach is tighter: grab = hit + 0.22 (was 0.3), ear = grab + 0.62 (was 0.75)
    - "Halo?" now starts 1.0 s after the lamp click (it was ≈1.2 s)
  - The bed push-in now runs to the lamp click instead of stopping at the ring.
  - The ring and the lamp are no longer counted as cuts for the subtitles, so "A opet telefon!" shows from its own first word.
  - The rewind clock box is untouched.
- **Glass CTA (note 2):** `lib/cta.js` is now preko-puta's copy, which is a superset of the old one. Only film.js used it, and only through mount/animate. notif.js uses `chairSvg`, which is still exported.
  - config.cta is preko-puta's quick + glass CTA:
    - `glassDark 0.5`, `glassBlur 14`, `ask: false`, `kicker: false`, `zIndex 75`
    - the chip "i dobij aplikaciju besplatno"
    - chairo.app
  - The cues are preko-puta's: `cta = card = L.e(v11) + 0.08`, `ctaType = +0.08`, `ctaAll = +0.3`. `filmEnd = max(L.e(ctaLine) + 1.5, ctaAll + 3.2)`.
  - Kenan's Raspored keeps playing behind the glass: the hand sway and the slow push now run to filmEnd.
  - On screen: the chair + "Chairo" typed (≈0.25 s), then the whole block (Napiši / FRIZER / u komentar / chip / chairo.app) at once. It holds to the last frame, with no brand close and no black ground.
  - The CTA sounds that belonged to the old pill (the key presses, the pop and the brand chime) are gone. Only the whoosh at cta is left.
  - **Voice choice (veto if you want it back):** ONE line, the shared `cta-comment` take ("Napiši frizer u komentar… i dobij je besplatno!"), 0.3 s after v11. The "Hoćeš li je za svoj salon?" ask is dropped.
  - The film is now 31.84 s (was 37.23): the old pill + 3D FRIZER + brand close ran ≈5 s longer.
- **Rewind sound (note 3):** the freesound DJ sample is out of config.sfx. The file `assets/sfx/dj-rewind.wav` is kept, unused.
  - Instead, `tools/build.mjs` spins the bed itself backwards. It takes the last 1.2 s of the mixed bed (with reverb) before cues.rewind and reads it backwards with a varispeed, where speed and pitch move together like vinyl.
  - The rate ramps from ×2.56 down to ×0.5 (curve `(1−u)^1.3`, fast first, slowing at the end), so the 1.2 s of bed plays in 0.86 s.
  - It has a 12 ms grab fade and a 90 ms stop fade, then 0.14 s of silence. The groove comes back (30 ms fade-in) on the 23:59 scene (cues.mroom).
  - Done in JS rather than ffmpeg areverse + asetrate segments: one continuous ramp, with no steps between segments. It runs before the voice duck (no voice runs under it), at gain 0.95.

**Measured:**
- check: 0 errors (the 7 warnings are the same as v8's: the rewind clock digits, the overflow of #k-am, the safe zones in the booking UI).
- Length: 31.84 s.
- Mix: −14.1 LUFS, true peak −1.4 dBTP. Rendered with `--no-browser-gpu`.
- Loudness of the rewind:

  | Section | LUFS | Peak (dBFS) | RMS |
  |---|---|---|---|
  | Rewind (12.47–13.31 s) | −14.5 | −2.7 | −16.2 |
  | v07 (Mirza + ducked bed) | −14.1 | −2.1 | −16.3 |
  | v08 (narrator + bed) | −12.9 | −2.5 | |

  - The rewind sits at the bed's level and under the voice peaks.
  - On the music stem, its RMS is −21.2 dB. The open bed is −18.6 (2.6 dB louder) and the bed ducked under the voice is −28.9.
- Frame-diff scan of v10 at 30 fps:
  - No 1-frame flashes.
  - The jumps are only the planned ones: 3.00 lamp, 12.97 and 13.47 rewind, 17.17 bed2, 20.73 morning, 22.23 lockAM.
  - The 2.60 cut to the phone is gone.
- Frames looked at:
  - every 0.25 s over 0–8 s (v9) and over the last 10 s (21.84–31.84)
  - every 0.5 s in between
  - 2.55–3.85 s again on v10 (the glow)
  - one full-res CTA frame (29 s)
- What the frames show:
  - No phone close-up frame.
  - The CTA reads cleanly over the dark phone in the blurred room.
  - The glass covers the whole frame, so there are no hard edges.
  - "Tvoj telefon šuti." fades out before the glass comes in.

**Not verified:** nothing was listened to. In particular, whether the spun-back bed reads as a "rewind" rather than a glitch, and whether the groove re-entry at 23:59 lands well. The groove resumes on its running beat grid, not on a fresh downbeat. The glow on the nightstand phone is small (the phone sits at the right edge of the frame).

**Weakest shot:** the ring on the bed (2.57–2.99 s): the only sign of the phone is the ringtone and a small blue glow at the right edge of the frame. If the ring doesn't read as "his phone", recommended (not built): push the camera slightly toward his nightstand on "A opet".

## Round 3 · owner notes on renders/v7.mp4 (2026-12-09)

**Your notes:**
- "A mogao je zakazati sam": Mirza's fingers and hand look all wrong.
- Intro timing/tone: "Zamisli da si frizer." → right after "Ponoć je, ti i žena…" → right after, strong, disappointed / a bit angry: "a opet telefon!" (owner's wording: "a opet", not "i opet"). Three lines back to back, no gaps.
- The gaps between the phone-call lines (v03–v07) are too long: the dialogue should flow smooth and easy-going.
- "Ujutru samo vidiš": Kenan's mouth flicks weirdly; the beard disappears around the mouth for a frame (blip).
- End: put the phone in hand again (Kenan holding it in the morning), not lying on the table.

**Changed** (renders/v8.mp4, 37.23 s):
- **Mirza's hand (note 1):** redrawn from scratch as `lib/hand.js` (`PhoneHand.make`), a flat-illustration left hand in phone points.
  - ONE continuous silhouette path (forearm, heel of the palm, thenar, thumb, three fingertips), one skin tone + one shade tone, no outlines.
  - The thumb rests on the left bezel, angled up, with a rounded nail-less tip; it is the same silhouette drawn again over the phone, clipped to the thumb. It stays off the screen, so it never covers the app's left column.
  - Three tapered fingertips of different lengths (index, middle longest, ring) peek past the right edge, with a shade line under each.
  - The heel sits under the phone with the phone's contact shadow on it. The wrist goes into a ribbed hoodie cuff and sleeve.
  - Study first: `snaps/hand-study.png` (source `snaps/study/hand-study.html`, 4 iterations: balloon fingertips → tapered; a vertical blob thumb → an angled thumb; the thumb over the screen → on the bezel).
  - In the film the rig is ×1.36 (was ×1.5) and 110 px higher, so the wrist and the cuff are in frame.
- **Intro (note 2):** three lines back to back: v01 "Zamisli da si frizer." → v02a "Ponoć je, ti i žena…" → v02b "A opet telefon!" (the owner's "a opet").
  - Measured silences: 0.09 s and 0.11 s.
  - The ring starts on "A opet": a cut to his phone ringing on the nightstand (00:12, Mirza). The lamp click and the re-hook land on "telefon!". The phone shot is 0.42 s, and the call banner is in place in 0.14 s.
  - v02b uses Vesna at rate +22%, pitch −14 Hz, volume +40%, plus +2.5 dB in the mix (`line.gain`, new in build.mjs; `voice.volume`, new in tts.py).
  - Transcribed back (`tools/transcribe.mjs --free --whole`): v02a "Ponoć je, ti i žena." · v02b "A opet telefon." · v04a "Brate, jesi budan?" · v04b "Ima li šta sutra za fade?". All match word for word.
  - **The real anger/disappointment will only come with the final voice:** edge-tts can't act. TTS-PROMPTS.md has v02b: `[frustrated] [disappointed] [angry] A opet telefon!`.
- **Call gaps (note 3):** build.mjs now trims edge lines to the voice itself (first/last sample over −50 dBFS, + 0.02 s head / 0.08 s tail). Edge's word boundaries used to leave 0.3–0.4 s of hidden silence.
  - v04 is split into v04a/v04b, which removes the 0.8 s pause inside it.
  - Measured silences between the call lines: v03→v04a 0.21 · v04a→v04b 0.19 · v04b→v05 0.21 · v05→v06 0.20 · v06→v07 0.19 s. Before: 0.31 / 0.80 / 0.36 / 0.35 / 0.19.
  - Shots and subtitles follow the cues. By construction the trim can't chop a word (the cut is 80 ms after the last sample over −50 dB).
- **Kenan's mouth (note 4):** the cause was the smile group. It drew a skin-coloured ellipse over the mouth, which erased the beard round his mouth when he smiled in the morning. The yawn mouth also opened and shut during the narrator's "Ujutru samo vidiš".
  - Mouth shapes are now only drawn ON TOP of the beard. A smile swaps with the face's own lips (`#<id>-lips`, new in people.js) and never covers anything.
  - The yawn is gone: a mouth moves only on its own line.
  - Checked every 0.25 s talking frame of Kenan, Mirza and the wife (4.5–12.75 s) and the morning faces in 100% crops: the beard is whole in all of them.
- **End (note 5):** "Novi termin" and Raspored are now on the phone in Kenan's hand (his POV, the same hand component, his skin, bare forearm since he wears a t-shirt). The thumb is on the bezel.
  - Behind it is the morning bedroom from where he sits up (window and sun, the blanket over his legs), with a static 14 px blur. The wooden table is gone for these shots; the night ring shot keeps the nightstand.
  - The phone is upright and centred: ×1.44 on the lock screen and ×1.5 on Raspored, with ≈230 px margin left and right. The rows read: the names are ≈19 px at 1080. The white stripe on Mirza's 17:00 row is kept, as are the proof stripes.
  - He lifts the phone into view at lockAM. The floor shadow is off in his hand. The subtitle sits under the phone over his wrist.

**Measured:**
- check: 0 errors.
- Length 37.23 s (was 39.97).
- Mix −14.1 LUFS, true peak −1.3 dBTP.
- Rendered with `--no-browser-gpu`.
- Frame-diff scan of v8 at 30 fps: no one-frame outliers. The jumps are the planned cuts (2.60 ring, 3.00 lamp, 13.17/13.67 rewind, 17.37, 20.93, 22.43) and the planned moves.
- Frames looked at: every 0.25 s over 0–13, 13.6–17.6 (the hand) and 19.5–27.5 s (the morning; v7's 15.5–20 and 22–30 windows moved 2.2 s earlier), and every 0.5 s elsewhere. Hands and faces were also checked in 100% crops.

**Not verified:**
- Nothing was listened to. That includes how angry v02b sounds (the stand-in can only be lower, faster and louder) and whether the 0.42 s phone shot reads at speed.
- Whisper confirms the words, not the tone.

**Weakest shot:** the 0.42 s phone cut on "A opet" (2.60–3.02 s). It is short, because the ring has to start on "A opet" and the lamp land on "telefon!".
- Recommendation (not built): let the ring start on the bed (the nightstand lights and buzzes on "A opet"), and show the 00:12 / Mirza close-up after the lamp, while he reaches.
- Also still there: the empty over-the-shoulder room for ≈0.35 s at 13.7 s before Mirza's phone comes up (round 2b).

## Round 2b · 2026-12-09 · renders/v7.mp4 (39.97 s)

**Notes** (orchestrator's frame check of v6):
- (1) "U ponoć, za deset sekundi." showed over Mirza's Zakazano screen at ~19.5 s.
- (2) Mirza's hand looked crude: pill fingers, a blob thumb and palm, no sleeve.

**Changed:**
- Subtitles never start on the shot before their own. If a cut (ring, bedLit, split, mroom, bed2, morning, lockAM) comes within 0.45 s after a subtitle's start, the subtitle starts on the cut. This moves v09 to the bedroom cut and "Ponoć je." to the phone cut.
- I checked every subtitle across every cut in the v7 frames (0.5 s steps). None sits over phone UI: they are under the phone on the phone shots and on the bed in the bedroom.
- Mirza's hand is redrawn:
  - four fingers of different lengths (index highest and longest, little finger lowest and shortest), curling over the right edge in one skin tone, with knuckle creases
  - the thumb up the left edge, sized to the fingers
  - a small palm with the phone's contact shadow line on it
  - a ribbed hoodie cuff, and the sleeve going down-left out of frame
  - the phone moved 80 px up so the cuff is in frame
  - the phone's 140 px floor shadow is off in his hand: it darkened the palm
- I looked at it at 100% before rendering.

**Measured:** check 0 errors. Length 39.97 s. I looked at every 0.5 s of v7.

**Not verified:** sound unchanged since v6; still measured, not heard.

**Weakest shot:** the empty over-the-shoulder room for about 0.4 s at 16.0 s, before his phone comes up.

## Round 2 · 2026-12-09 · renders/v6.mp4 (39.97 s; v3–v5 = internal passes of this round)

**Notes:** the owner's round-1 notes (below), relayed by the coordinator, with the morning fix Claude recommended.

**Changed:**
- **Voices (gibberish):** every non-CTA line is now a Bosnian voice.

  | Speaker | Voice | Rate | Pitch | Note |
  |---|---|---|---|---|
  | NAR | bs-BA-Vesna | +14% | – | |
  | KENAN | bs-BA-Goran | +0% | −6 Hz | v06 at −6% / −3 Hz |
  | MIRZA | bs-BA-Goran | +16% | +14 Hz | |
  | ŽENA | bs-BA-Vesna | +0% | −6 Hz | |

  - Tempo is ×1.05 for all of them (it was ×1.08).
  - `tools/tts.py` and `build.mjs` now take a `pitch` and a per-line `voice` override.
  - v10 is spoken "vidiš, novi termin": the colon version came back from Whisper as "vidiš joj"; the words are unchanged.
- **Icons:** the cause was one CSS rule, `#kshot svg` / `#mroom svg { position:absolute; left:0; top:0 }`. It caught every icon inside the phones (status-bar signal and wifi, the call buttons' handsets, the push's chair icon) and pinned them to the top-left corner.
  - The rule is now scoped to `> svg`.
  - The Raspored sat inside DZ's `.scr` padding (58 px down, a blank band at the bottom). It is now a plain full-screen wrapper.
  - All screens were checked in 100% crops (call banner, Mirza's status bar, Raspored header + tab bar, push).
- **Phones:**
  - Kenan's phone is upright (rotation 0), centred, and the whole phone is in frame with even margin: ×1.55 on the lock screens, ×1.6 on Raspored. The rows read: name text ≈ 21 px at 1080.
  - The Pauza row is back.
  - The unlock is an opaque swipe-up that reveals the full Raspored. In v3 the lock screen cross-faded over it, a ghost.
- **Eyebrows:** the face's own brows are now hidden whenever the angry brows show (Kenan and the wife), and restored at the rewind.
  - The wife's long hair is drawn behind her torso now. It used to sit over her pyjamas like a bib.
- **Mirza's room:** a lived-in gaming room.
  - Navy wall, purple LED strip.
  - A wall TV playing a generic platformer: flat shapes, no text, no real IP, scrolling.
  - A console, an energy drink (no text), a rust couch, a poster, a chips bag.
  - Mirza on the couch with a headset round his neck and the controller in his other hand (button taps on "Ima").
  - The same room is used for the split and for the booking.
- **"A mogao je zakazati sam":** no floating phone.
  - We are over his shoulder: the TV still playing in front of him, the controller set aside on the couch arm.
  - The phone comes up in his LEFT hand (poziv's hand rig, hoodie sleeve): thumb on the left edge, fingers wrapping the right edge, forearm down-left.
  - Phone ×1.5, −2° hand tilt, whole phone in frame, screen readable. Same flow: Kenan → Fade → Sutra 17:00 → Zakaži → Zakazano.
- **Rewind SFX:** a DJ vinyl rewind replaces the reversed music, and the music stops dead under it.
  - Sound: "record rewind.mp3" by richienoodles, **CC0**, https://freesound.org/people/richienoodles/sounds/178555, via media-use / Openverse.
  - Trimmed to 0.27–1.63 s and ×1.3, saved as `assets/sfx/dj-rewind.wav`, gain 0.85.
  - Rewind is now 1.0 s.
- **Morning:** stretch first (23.47), the coffee as his arms come down (24.17), then his phone (24.92), the push (25.2). v10 gap 0.2 → 0.6.

**Voice check: every line transcribed back** (local Whisper medium, `tools/transcribe.mjs --free --whole`, on the ×1.05 audio):

| id | script | heard | ok |
|---|---|---|---|
| v01 | Zamisli da si frizer. | Zamisli da si frizer. | yes |
| v02 | Ponoć je. Ti i žena… i opet telefon! | Ponoć je. Ti i žena i opet telefon. | yes |
| v03 | Halo…? | Halo? | yes |
| v04 | Brate, jesi budan? Ima li šta sutra za fade? | Brate, jesi budan! Ima li šta sutra za fade? | yes |
| v05 | Reci mu da spavaš. | Reći mu da spavas. | yes (Whisper diacritics; the first take "spalaš" was regenerated) |
| v06 | Spavam, Mirza. | СПАВАМ, МИРЗА! | yes (Cyrillic output; the ×1.05 take came back "Vzpa vam" and was regenerated) |
| v07 | Dobro, u koliko onda? | Dobro, ukoliko onda. | yes |
| v08 | A mogao je zakazati sam. | a mogao je zakazati sam. | yes |
| v09 | U ponoć, za deset sekundi. A ti spavaš. | Uponoć za deset sekundi. A ti spavaš. | yes |
| v10 | Ujutru samo vidiš: novi termin. | Ujutru samo vidiš, novi termin. | yes (the "vidiš:" take came back "vidiš joj" and was regenerated) |
| v11 | Klijenti zakazuju sami. Tvoj telefon šuti. | Klijenti zakazuju sami. Tvoj telefon šuti. | yes |

**Built / measured:**
- Length 39.97 s. Mix −14.1 LUFS, true peak −1.2 dBTP. Check: 0 errors.
- Rewind window: mean −16.8 dB, peak −1.0 dB, with the music silent, so the scratch is the loudest thing there.
- Every subtitle starts inside its line.
- Frame-diff scan of v6 (30 fps): no isolated one-frame spikes. The spikes are the planned cuts (1.50, 2.87, 3.90, 15.4, 15.85, 19.6, 23.4, 24.9); the runs are the planned moves (split, shudder, phone up, unlock).
- Every 0.5 s of the render was looked at; phone screens and faces were checked in 100% crops.

**Not verified:**
- Nothing was listened to. Whisper confirms the words, not how natural Goran sounds pitched up as Mirza, or whether the DJ rewind feels right.
- Edge stand-ins are still stand-ins.

**Weakest shot:** the over-the-shoulder hand is poziv's rig as is. The thumb reads large and flat against a dark phone, and the palm under the phone is a big beige area. Fix next: a smaller thumb, a shadow line between the palm and the phone back, and a hoodie cuff over the wrist.
Next: at 16.0 s, for about 0.4 s before his phone comes up, the POV is an empty room with a lot of plain floor.

## Round 1 · 2026-12-09 · renders/v2.mp4 (v1.mp4 = the first pass, same cut; v2 fixes two subtitle positions)

**Your notes** (owner, 2026-12-09, angry: "how the hell are you failing so much"):
- Icons are all over the place (call banner, Raspored header/tab icons, status bars: misplaced/misaligned).
- The client (Mirza) talks gibberish, not an actual language.
- Phone frames are shifted and not made nicely (tilted, off-centre, cut at the edge, Raspored tiny and rotated).
- The barber (Kenan) has 2 sets of eyebrows.
- Mirza's room doesn't look casual enough: the viewer should feel his day is completely normal: a video game on a TV in the background, headphones, a different room setup.
- The rewind SFX should be a DJ mixing sound (vinyl rewind/spin-back), not the random one.
- "A mogao je zakazati sam": too much focus on a full-screen phone; show it in his hand / in the scene. Looks weird.

**Changed / built (first build, from NARACIJA.md, words unchanged):**
- The whole film is built on the poziv flat look: the bedroom (moon, phone light, lamp and sun as overlays on one drawing), Kenan
  (stalni face), his wife and Mirza (new, same style), the split call with Mirza on top, a tape rewind 00:12 → 23:59, Mirza's own
  booking (Kenan → Fade → sutra 17:00 → Zakazano), the blanket, the morning (stretch + coffee), the push, Raspored with Mirza's 17:00
  row striped, then the shared comment CTA and the logo draw.
- Internal passes (snapshots r1a–r1d) fixed:
  - Kenan's arm bent the wrong way (elbow at his chin); it is now a two-bone arm from the shoulder, elbow out on the mattress, sleeve + skin forearm.
  - The call banner covered 00:12; it now sits under the clock, the phone is smaller, and the subtitle sits under the phone.
  - The phone light read as a white blob; it is softer now.
  - "A ti spavaš." stayed up over the morning cut; the morning now waits for the line.
  - The morning Raspored lost its Pauza row, its 14:00 slot and its ticks (it is 07:31), so the 17:00 row is clear of the tab bar.
  - Both of them smile in the morning.
  - v07's subtitle was left on screen into the rewind; it now leaves as the tape starts.
  - "Klijenti zakazuju sami." sat over the lock screen; it now sits under the phone.
- Timing: tighter flow taps, rewind 0.8 s, gaps v08 0.9 / v09 2.75 / v10 0.2 to fit ≤ 40 s.

**Built / measured:**
- Length 39.92 s (v2) · mix −14.1 LUFS, true peak −1.1 dBTP · check 0 errors (warnings: the rolling rewind digits, on purpose).
- Voice: STAND-IN (edge-tts; no ElevenLabs key in `.env`). NAR bs-BA-Vesna, KENAN bs-BA-Goran, MIRZA sr-RS-Nicholas, ŽENA hr-HR-Gabrijela, all ×1.08.
- Subtitles: 12 caps, each inside its line's time (T.caps vs T.lines). The last 20 ms of every line is silent (≤ −73 dB), so no word is cut at a split.

**Not verified:**
- Sound is measured, not heard: the ring, the lamp-click music hit, the reversed-music rewind and the duck level.
- The stand-in voices: Mirza (Serbian) and the wife (Croatian) are not Bosnian voices.
- The rewind digits and the stamp were only seen in single frames and on a 2 fps strip of the render.

**Weakest shot:** the morning (23.3–25.0 s). It is short, and the stretch and the coffee hand-off happen at the same time. Fix:
give v10 more room (cut v09's gap), stretch first, then the coffee as he lowers his arms, then the cut to the phone.
Next: the rewind (15.0–15.9 s) reads as a shudder plus a clock more than "things flying back".

**Edit points:** the copy → `config.js vo` · the timing → `config.js cues` · the voices → `config.js voices` (final:
`TTS-PROMPTS.md`) · the push / Raspored copy → `config.js push`, `rasp` · the CTA close lines → `config.js cta.closeLines`.

