# Chairo — "Ovako zarađuješ · B low-poly" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 10 · final · 2026-12-01 · renders/v10-final.mp4 → renders/ovako-zaradjujes-final.mp4 (+ -tg.mp4)

**Your notes:**
-

**Changed (only the two notes after the Round 9 final):**
1. 0:10, the wait after "Aplikacija za salon.": root cause: the v05 take holds 0.28 s of near-silence after "salon." and a click
   at 1.945 s (its very end). The trim looks for the last sample over −50 dBFS starting from the file's end, so the click kept the
   whole tail in; with the 0.4 s gap that left ≈ 0.70 s of dead air between the word dying away and v06. Now v05 `to: 1.70`
   (the decay is under −50 dBFS from 1.661 s; Scribe puts the end of "salon." at 1.62 s), tail 0.06 s as before, and v06
   `gap: 0.04` (was 0.4). v06 starts 0.10 s after "salon." has died away (its first sound 0.015 s later). Everything after moves
   0.60 s earlier, cued from the words as before: the booking flow, the music's hard return (`mBack` = v06 − 0.02), Kenan, Mirza,
   the CTA. The phone reveal (to 9.44), the gold flood (to 10.02) and the phone light's fade (to 10.52) still finish before v06
   (10.54). The first screen (Kenan's card, "Nastavi") is shown still from the reveal, with no fade, and the first sweep starts
   10.42. The type "APLIKACIJA / ZA SALON." leaves 0.06 s into v06, as it did after v05 before.
2. 0:20, Mirza's phone hand: root cause: his hand was the narrator's phone grip (`makeGrip`) re-used. That grip's fingers run
   ACROSS the phone (sideways) while its wrist sits under the phone's bottom edge, so there was a 90° bend inside the hand. To
   keep the sleeve's round 4 cm end out of the phone, his forearm was ended 4 cm BEHIND the grip's wrist and 1 cm lower. The hand
   sat beside the sleeve, and its wrist piece ran from in front of the sleeve to behind it (the "parts in front, parts behind"
   you saw). Now his hand is built from his forearm, the same way as the rig hands (lib/world.js `mHandFrame`, `mHand`):
   - the wrist is on the forearm's axis at the sleeve's end (offset from the axis: 0), with a flattened wrist piece between the
     sleeve and the palm;
   - the palm (the rig's rounded palm) continues the forearm, bent back 10° and toward the little finger 10° (14.1° measured);
   - the phone lies on the palm, screen to his eyes, turned 38° in the palm's plane;
   - the four fingers cross its back and curl round the far long edge in 45° steps, with their tips over the frame;
   - the thumb runs up the near long edge, and its tip with a nail comes over the frame;
   - it is one connected hand.
   The phone's pose now comes from the hand. The old grip stays on the narrator's phone only (unchanged). The thumbs-up arm is
   untouched.

**Built / measured:**
- 29.73 s (container; film 29.71), 1080×1920, 30 fps, 892 frames (v9: 30.31).
- Lines (film s): v01 0.10–2.82 · v03 3.42–4.75 · v04 7.51–8.51 · v05 8.81–10.50 ("salon." audible to 10.44) · v06 10.54–13.73 ·
  v07 14.28–17.20 · v08 18.40–20.98 · ctaAsk 22.68–24.40 · ctaLine 24.55–28.36 · end 29.71.
- Bed silent 8.75–10.52 (under v05), back on v06. Booking: Nastavi 10.84, roll 11.14, Zakaži 12.14, Zakazano 12.34. Camera to
  Kenan 13.58–14.98, home 17.65, reminder 18.60, thumbs-up 19.72. CTA song from 22.63 (0.05 before "Hoćeš li…"). FRIZER typed
  from 25.19 ("frizer" ≈ 25.24), sent 26.58 in the pause after "komentar…", big FRIZER 27.03, chip 27.48 on "besplatno".
- The hand, audited at 9 times between 18.75 and 20.95 s: phone ≥ 1.3 cm from the sleeve; fingers ≥ 1 mm from the sleeve; every
  finger/thumb piece touches the phone within ±0.4 mm (the wrist 0.65 mm); no sample of the phone or hand inside his body, the
  couch or the pillow (64–70 nearby meshes, ray-parity test); the thumbs-up arm ≥ 13.5 cm from the phone. Close-ups from 7
  angles + 4 near the film angle (snaps/v10-hand-angles.png); 3× crops; a contact sheet of every 2nd frame 17.65–21.08 (steady,
  no pops).
- Final: −14.1 LUFS, true peak −2.8 dBTP. Telegram copy: −14.1 LUFS, −2.5 dBTP, CRF 20 (36 MB; side-by-side looks the same,
  only the film grain differs), yuv420p, SAR 1:1, AAC 192k, faststart.
- `npm run check`: 0 errors; warnings as v9 (`negative_z_index`, the 3D FRIZER contrast layers).
- Frame audit (892 frames): no A→B→A flicker. Hard changes only at the camera moves and dips (hook → wide, the clip end, the
  gold flood, the move to Kenan 13.7–14.2, the dips home/back), the same as v9 but 0.6 s earlier after v05.
- Stills: snaps/v10-10.55.png, v10-19.5.png, v10-20.6.png.

**Not verified:** I only measured the v05 → v06 seam; I did not listen to it (cut at 1.70 s in the take, 0.04 s under −50 dBFS, with
the 50 ms fade-out). The hand I checked only as stills and sheets, not at speed.

**Edit points:** v05 tail → `vo[v05].to`; the pause → `vo[v06].gap`. Mirza's hand → lib/world.js `MH_EXT` / `MH_ULN` (wrist bend),
`MH_PHI` (the phone's turn in the hand), `MH_C` (the phone on the palm), `MH_IN` (the wrist inside the cuff), and the finger/thumb
chains in the `mHand` block.

## Round 9 · final · 2026-12-01 · renders/v9-final.mp4 → renders/ovako-zaradjujes-final.mp4 (+ -tg.mp4)

**Your notes (after the final):**
- 0:10: after "Aplikacija za salon." she waits weirdly before the next scene; start the next line/scene instantly.
- 0:20: Mirza's phone hand is still weird: the wrist must fit onto the arm cleanly; now it's twisted (parts in front, parts behind), looks like breaking bones.


**Your notes:**
- v8 approved for picture; the real narrator voice (ElevenLabs v3, one voice for everything) in `snimak/tts/`, make the final.

**Changed:**
1. Voice: recording mode, one file per line (`voice: { provider: "recording", lines: "snimak/tts/{id}.mp3" }`), v01–v08 + this
   film's own CTA takes (`snimak/tts/cta-ask.mp3`, `cta-comment.mp3`, set in config.js after `ChairoCTA.vo()`; the shared
   `assets/vo/cta/` Katie takes and `_template/` untouched). Each file trimmed to its speech (−50 dBFS, 15 ms head, 60 ms tail);
   v04 `from: 0.3` skips a 0.35 s breath before "Šalim". Gaps unchanged from v8 (v8's pacing; picture re-timed from the words).
2. Word times: ElevenLabs Scribe now works with the repo key (no `--free` needed); every word came back right, no JSON fixes.
3. Levels: tools/build.mjs gained `vo[].gainDb` (a per-line trim after the RMS levelling); v04 "Šalim se." +4 dB (the soft
   deadpan take read ≈ 5 dB under the others: −24.6 → −20.6 LUFS on the voice stem).
4. No line sped up. v07 "Ne kucaš poruke, nego šišaš." is the slowest vs the stand-in (2.92 s vs 2.34, the pauses after "poruke,"
   and before "šišaš." are her emphasis); left at ×1, the picture follows (camera to Kenan, home cut at its end + 0.45).

**Built / measured:**
- 30.31 s (container 30.33), 1080×1920, 30 fps, 910 frames (v8 29.28: +1.0 s, mostly v07 + v06).
- Lines (film s): v01 0.10–2.82 · v03 3.42–4.75 · v04 7.51–8.51 · v05 8.81–10.73 · v06 11.13–14.33 · v07 14.88–17.80 ·
  v08 19.00–21.58 · ctaAsk 23.28–25.00 · ctaLine 25.15–28.96 · end 30.31.
- Clip in 4.06; "cijene." ends 4.69 (speech), hit 1 at 4.87 (0.18 after); "Šalim se." at the clip's tail (7.51). Bed silent
  8.75–11.12 (under "Aplikacija za salon."), back on v06. CTA song (daytona-full from 26.0 s) from 23.23. FRIZER typed from 25.79
  ("frizer" 25.84), sent 27.18 in the pause ("komentar…" ends ≈ 26.94, "i" 27.28), big FRIZER 27.63, chip on "besplatno" 28.06.
- Voice stem per line −18.6…−20.8 LUFS (all within 2.2 dB); source files peak −6.7…−14.3 dBFS (no clipping). Bed under the
  voice ducked −11 dB as before; CTA song vs voice: −11.4 dB under "Hoćeš li…", −8.5 dB under the CTA line (integrated per line).
- Final: −14.1 LUFS, true peak −2.9 dBTP; Telegram copy: −14.1 LUFS, −2.3 dBTP (yuv420p, SAR 1:1, AAC 192k, faststart).
- `npm run check`: 0 errors; warnings as v8 (`negative_z_index`, the 3D FRIZER contrast layers).
- Frame audit (910 frames): only A→B→A candidate 6.10 s (hit 4: light pulse + CIJENE. punch, intended); hard changes only at the
  clip end (7.73), the gold flood (9.40) and the camera move to Kenan (14.43–14.73).
- Stills: snaps/v9-*.png (0.3, 1.8, 3.9, 4.9, 5.75, 7, 8, 9.9, 10.5, 12, 13, 15.6, 16.9, 19.3, 20.6, 22.4, 24, 26.2, 27.9, 29.9).

**Not verified:** not listened to (measured only): the voice's Bosnian stress/accent, the seams at each line's head/tail, the
mouth sync at speed (it reads the new letter times; stills only). "Hoćeš li je za svoj salon?" sits 1.4 dB further over the song
than the 7–10 dB target (left: the duck is unchanged from v8).

**Edit points:**
- A line's take → `snimak/tts/<id>.mp3` + `node tools/transcribe.mjs snimak/tts/<id>.mp3` → `npm run build`.
- Trim a breath → `vo[].from` / `to`; level → `vo[].gainDb`; speed → `vo[].tempo` (atempo, pitch kept); pauses → `vo[].gap`.
- CTA takes → the override loop at the bottom of config.js; song under the CTA → `clipCta` (`gain`, `duck`).

## Round 8 · 2026-12-01 · renders/v8-final.mp4 (fixes only: her hands, the phone shot's type + lines, Kenan's scissor grip, Mirza's hands)

**Your notes:**
-

**Changed (owner notes 1–4 from Round 7):**
1. Her hands (opening): root cause: her left hand was given a palm-FORWARD normal (−0.2, 0.3, 1) while the right one faces
   back (0.2, 0, −1), so the left hand's splayed thumb lay across a palm turned to the camera (the inverted look). The left hand
   is now the exact mirror of the right (−0.2, 0, −1): palm toward the thigh/back, thumb toward the body, fingers relaxed. For
   her open-hand gesture to the board (3.5–7.4 s) it now turns palm-up the natural way (back → out → up, a supination arc), never
   flipping through the forearm. The phone hand is the built grip (thumb over one edge, fingers over the other: unchanged, its
   palm is now rounded, see 4). Checked: hook + wide (every 3rd frame 0–2.8 s), the gesture, the phone shot.
2. 0:10: "APLIKACIJA / ZA SALON." moved down from top 640 to 860 (block centre ≈ 915 of 1920), still left of the phone, off her
   mouth and the screen (≥ 60 px from the phone), with the dark backing, inside the safe area. The lines at the phone's top-right
   corner and the "rounded thing with lines" above it: root cause: the bloom. The phone's polished rim (and in this shot her lit
   fingertip knobs) went far over the bloom threshold, and the bloom's 24 sparse taps (10–60 px out) copied that thin bright
   curve 24 times: a fan of thin reddish ghost arcs over her hair/neck at the corner and dotted smears beside the grip. Fixes:
   the bloom taps now read an 8 × 8 px average (mip level 3), so a thin highlight can't make sharp ghost copies (broad bright
   areas would still bloom; nothing else in the film changed, see the v7 diff below), and her phone's rim is satin (roughness
   0.32 → 0.55, her phone only): one clean rounded edge. Not z-fighting, not a stray mesh: hiding the phone, her hair or her body
   one at a time located it.
3. Kenan's scissors: root cause: v7 put the finger rings INSIDE his rig fist (rings 6.5 cm past the wrist, i.e. in the palm),
   and the fist's curled fingers ran through the shanks. Now the scissors are two crossing pieces (blade one side of the pivot,
   shank + a 2 cm finger ring the other) and his right hand is built around them: ring finger through the still piece's ring,
   thumb through the moving piece's ring, index along the shank behind it, middle + little finger tucked under the rings. Only
   the thumb piece moves (the thumb follows its ring: a two-bone thumb solved to the ring every frame); total opening as v7
   (0.67 rad), same snip timing. The pivot sits 3.6 cm further from the wrist to make room; the wrist is solved on the same line
   (elbow → blade point), so the scissors (pivot, blades, direction) and his left hand on the client's head are exactly where v7
   had them (v7 vs v8 diff: no change outside the hand). Clearance audit (every 2nd frame 15.3–17.3 s, every capsule of the hand
   vs both rings, shanks and blades): no part passes through; closest = the ring finger touching its ring (0.4 mm).
4. Mirza: phone hand: root cause: the built grip's palm was a 5.6 × 7.4 × 2.2 cm box (it shows from his side: you see the phone's
   back); it is a rounded palm (flattened capsule, as every rig hand) + a soft heel now (also behind her phone, not visible there).
   Thumbs-up: the forearm leans 15° to the screen's right, the wrist bends back ≈ 11° toward vertical so the thumb points up, and
   once it has arrived it sways slightly (forearm ±2°, wrist ±2.5°, 0.55 Hz, fading in over 0.4 s). The rise: root cause of v7's
   2–3 bad frames: the arm turned as one piece by the shortest rotation, which carried the hand ≈ 12 cm over its end height; v7
   pulled the hand down and the IK folded the elbow (≈ 66°) while the fist swept over his head sideways. Now a swing + twist: the
   upper arm swings from behind his head to over his chest, the forearm turns about it by one eased angle, the elbow angle goes
   straight from 74° to 88° (measured per frame: 74–88°, no fold), no cap, same 0.5 s eio timing. (The other twist direction was
   tried: it brings the forearm through his face.) Head clearance through the rise ≥ 0 (forearm surface; the rest pose behind his
   head is the closest, ≈ 1 cm), fist ≥ 1.7 cm.

**Built / measured:**
- 29.28 s (container 29.30), 1080×1920, 30 fps, 879 frames; timing, audio, camera and CTA untouched (the final's audio stream is
  bit-identical to v7's).
- v8-final: −14.0 LUFS, true peak −2.0 dBTP; v8-tg: −14.1 LUFS, −1.6 dBTP (AAC 192k, yuv420p, faststart).
- `npm run check`: 0 errors; warnings as v7 (the `.bk` z-index lint, the 3D FRIZER contrast layers).
- Frame audit (879 frames, luma diff): the only A→B→A candidate is 5.00 s (hit 1's light pulse, same as v6/v7). v8 vs v7 differs
  (mean luma diff > 1.5) only at 9.00–10.73 (the type + bloom/rim in the phone shot) and 19.53–20.83 (Mirza); the hands at 0:00
  and Kenan's grip differ below that threshold (small areas).
- Contact sheets (every 3rd frame) checked: the opening hands 0–2.8, the phone reveal + shot 8.5–11, Kenan's cut 15.3–17.4 (hand
  crop), Mirza 19.2–20.8; stills at 3× density of the scissor hand (open/closed) and the phone hand. Stills: snaps/v8-*.png
  (0.3, 3.9, 9.85, 10.5, 16.0, 16.1, 19.6, 20.3).

**Not verified:** watched as stills/sheets, not at speed in a player: the snipping thumb (it swings ≈ 2.5 cm with the ring) and
Mirza's sway; whether the "rounded object with weird lines above the iPhone" is the bloom ghosting I fixed (my reading: the
ghost arcs over the dark gap between her jaw and hair above the phone's corner); if you meant her low-poly chin facets, those are
unchanged. The type at 860 crosses her arm/shoulder during the camera move in (9.0–9.7 s), as v7's did at 640.

**Weakest shot:** Kenan's cut: the grip reads at 1080 but the thumb's knuckle bulges out when the scissors open, and the hand is
still chunky low-poly at this size. Second: the phone shot's fingertip knobs (unchanged from v7).

**Edit points:**
- Her hands → lib/world.js `poseNarrator` `palm` (left-hand normal + the gesture's turn), thumb pose in `apply()`.
- Type → index.html `#t5` (top). Bloom → the post shader's bloom loop (`texture2D(tC, …, 3.)`, mipmaps on `rt.texture`); her
  phone's rim → `phoneTiSatinM`.
- Scissors → lib/world.js `SC_PIV`, `SC_RING`, `SC_RR/SC_RT`, `blades`; the hand → `KGRIP` (finger chains), thumb `KT_B/KT_A/KT_P`,
  `kenThumb()`; opening (`b0`) and the grip/fist switch (`gOn`, while the scissors are in his hand) in `renderAt`.
- Mirza → `makeGrip` (palm), `M_TILT` / `mF1` (forearm lean), `mThumbArm` (swing + twist), sway + wrist in `poseMirza`, the wrist
  bend in `renderAt` (the fist block).

## Round 7 · 2026-12-01 · renders/v7-final.mp4 (fixes only: CTA song, no urgency line, phone shot, Kenan's stance, Mirza's arms)

**Your notes:**
- Opening frame: the narrator's one hand is OK, the other is inverted. Make both like her right hand (natural human form).
- 0:10 "APLIKACIJA ZA SALON": move it down a bit, more toward the centre of the screen, easier to read. The iPhone has weird lines at its top-right corner; above the iPhone there is a rounded object with weird lines inside.
- 0:16 Kenan: the scissors still go through his hand. Hold them properly, fingers through the scissor rings. Scissor location and the other hand's location are perfect: keep them.
- 0:19 Mirza: the right hand holding the phone has a rectangular block for a palm, looks off. Thumbs-up: the forearm shouldn't be straight up but slightly tilted to the right, the wrist slightly angled: natural, not "a perfect still tower".

**Changed (owner notes 1–5 from Round 6):**
1. CTA song: the looped 3.66 s clip under the CTA is gone. The owner's full track `source/daytona-full.mp3` plays from 26.0 s into
   the mp3, straight through (no loop, no repeat) from 22.33 s (0.05 s before "Hoćeš li je za svoj salon?", where the CTA clip
   started; the bed is out from there) to the film's end, with a 0.9 s fade-out into the last frame (+ the master's 0.5 s fade).
   It ends at ≈ 32.95 s of the mp3. Config: `clipCta: { on, file, from: 26.0, gain: 0.42, duck: -14, hiKeep: 0.35, pre: 0.05,
   fadeIn: 0.02, fadeOut: 0.9, hits }` (the loop options are removed; mix in tools/build.mjs, the `CC` block). Same carve as v6
   under every CTA word (−14 dB here, highs to 35 % via the 900 Hz low-pass blend, 50 ms / 180 ms), full again in the gaps.
   The FRIZER pulses are re-derived from onsets measured in this track from 26 s (5 ms frames, sharpest rise): in film time
   22.67 · 23.84 · 24.24 · 25.05 · 25.52 · 25.74 · 26.57 · 27.21 · 28.06 · 28.46; the stream pulses on those after the comment is
   sent (26.57, 27.21, 28.06, 28.46), the big FRIZER on 28.06 and 28.46. The 3.66 s clip at "Digni im cijene" is unchanged.
2. "Ostalo je još malo mjesta." is removed (the v11 line, its type `#urg`, the stream's clear band `cta.clear`). The film ends
   1.35 s after "…i dobij je besplatno!" (27.93 → 29.28 s) on FRIZER + the chip + the comment stream; no logo close.
   vo[], cues (`filmEnd = L.e("ctaLine") + 1.35`), NARACIJA.md and SPEC.md updated.
3. Phone shot: the phone now sits in the middle: x ≈ 411–786 of 1080 (centre ≈ 598; v6: 116–514), y ≈ 690–1490, the same size
   (≈ 375–405 px wide). She holds it straight out in front of her chest (`PH_HOLD` x −0.07 → −0.002, 5 cm lower), the camera sits
   4 cm lower and 1.7 cm right (`PHC`) so her face is high and her mouth stays clear above the phone. "APLIKACIJA / ZA SALON.":
   right of the centred phone there are only ≈ 130 px inside the safe area, so (as allowed) it sits LEFT of the phone at the
   same height, just under her lips (top 640, left 56, 56 px, ≈ 37 px at 720p, the soft dark backing), over her hair/shoulder:
   not on her mouth, not on the screen (≈ 50 px from the phone's corner).
4. Kenan: v6 stood him beside the client facing the camera with the head off his right shoulder: the right arm stretched out
   sideways, the left fist + comb in front of his chest, leaning 0.2 rad (the "running" look). Now he stands behind-right of the
   client FACING the head (yaw −0.85, the head 0.56 m in front of him), upright (lean 0.08), feet under the hips, elbows hanging
   down. The comb is gone. His LEFT palm rests on the client's crown (placed on the hair, the hand turned onto the head's
   surface, fingers relaxed; wrist bend 19°); the scissors hand works at the temple on the camera's side (blades at the hair,
   opening/closing as before). Elbows 76–113° in every cutting frame. Same pose at 0:21: he only turns his head/shoulders for
   the double-take. The cut shot re-aims between him and the client (both heads in frame, his face visible).
5. Mirza: phone arm built from the elbow out: the elbow rests on his side by the waist, the forearm rises off his body (elbow
   ≈ 66°), the phone continues the forearm (wrist straight), screen turned to his eyes, palm behind it, thumb/fingers over the
   edges. Thumbs-up: one bend (upper arm out over his chest, about level; forearm vertical; elbow 82°), a LEFT fist (the model
   mirrored), side-on, palm side + thumb root toward his face, thumb straight up and finger-sized (radius 1.12 cm vs the fingers'
   1.18, ≈ 5 cm above the fist; v6: 1.28 cm, 9.5 cm). The rise is one eased 0.5 s move: the whole arm turns about the shoulder
   (the bend stays ≈ 81°, so no Z and no straightening), with a ≈ 6 cm settle at the top; then held until the dip.

**Built / measured:**
- 29.28 s (container 29.30), 1080×1920, 30 fps, 879 frames (everything before the CTA unchanged in timing).
- v7-final: −14.0 LUFS, true peak −2.0 dBTP; v7-tg: −14.1 LUFS, −1.6 dBTP (AAC 192k, yuv420p, faststart). The build's limiter
  ceiling went from −2.3 to −3.2 dBFS: with the dense full track the first final came out at −0.9 dBTP after AAC.
- CTA song level (the mix, before delivery): the CTA section (22.33 → end) −14.9 LUFS vs the film before it −13.7 (1.2 dB under;
  the gaps between the lines are short and the voice must win). Track vs voice (stems, RMS): under "Hoćeš li…" voice −21.2 /
  track −31.1 (9.9 dB under), under "Napiši frizer…" −21.6 / −29.0 (7.4 dB under), in the gap −23.8, the 1.35 s tail −17.7.
  The track never clips (gain 0.42 on its +2.8 dBFS master; stem peak −13 dBFS before the master).
- `npm run check`: 0 errors; warnings: the `.bk` z-index lint and the 3D FRIZER contrast layers (as v6); the safe-zone warnings
  on the urgency line are gone with it.
- Frame audit (879 frames, luma diff): the only A→B→A candidate is 5.00 s, hit 1's light pulse (identical in v6); spikes only on
  the clip hits, the dip home (17.4) and the CTA ground (22.6), as in v6.
- Limb audit (every 3rd frame: hook, the cut, the arrival, Mirza 17.4–20.8; arm axis vs chest capsule, vs heads): Kenan 0 arm
  inside his chest, hands at most 4 mm into the client's hair (contact), elbows 76–113°, left wrist ≤ 19° in the cut/arrival;
  Mirza's thumbs-up arm ≥ 6 mm from his head through the whole rise (the rest pose behind his head is the closest).
- Contact sheets (every 3rd frame) checked: the phone reveal + phone shot 8.5–14.3, the move to Kenan + the cut 13.9–17.4,
  Mirza 17.4–20.8, the arrival 20.7–22.5, the CTA 22.2–29.3. Stills: snaps/v7-*.png.
- Voice unchanged (Vesna stand-in + the shared CTA voice).

**Not verified:** sound is measured, not heard: the switch from the bed into the track at 22.33 s lands wherever 26.0 s of the mp3
falls (not on a downbeat of ours), and whether the rap vocal still distracts under "Napiši frizer…" at −7.4 dB with the highs cut;
the scissors snipping at speed (checked in stills); whether you want the type left of the phone (right of it doesn't fit the safe
area with the phone centred).

**Weakest shot:** the phone shot: with the phone centred, her right forearm comes across the bottom of the frame as a big flat
grey sleeve, and the grip's fingertips are still chunky low-poly knobs at this size. Second: Mirza's thumbs-up rise: for 2–3
frames mid-rise the elbow tightens to ≈ 66° and the fist arrives a little tilted before it stands up.

**Edit points:**
- CTA song → config.js `clipCta` (from, gain, duck, hiKeep, fadeOut, hits; on: false = the bed back); mix in tools/build.mjs (the
  `CC` block); pulses → lib/film.js (after `ChairoCTA.animate`). End tail → config.js `cues` (`filmEnd = L.e("ctaLine") + 1.35`).
- Phone shot → lib/world.js `PHC` (camera), `PH_HOLD`, `PH_TWIST`; type → index.html `#t5`.
- Kenan → lib/world.js `KYAW`, `K_HEAD` (where the client's head sits in front of him), `kenanCut()` (X = the blades' point, LP/LN =
  the left palm on the head), the base pose in `poseKenan` (lean, feet, poles), the left-palm solve in `renderAt`; the cut camera
  `CAMS.cut`.
- Mirza → lib/world.js `M_EL` / `M_FA` (phone arm: elbow + forearm), `mPhonePose`; thumbs-up `M_U1` / `M_F1` (end bones), `mThumbArm`
  (the turn + the settle cap), the fist model `fistG` (thumb), its orientation in `renderAt`; timing `cues.thumb` (config.js).

## Round 6 · 2026-12-01 · renders/v6-final.mp4 (fixes only: hair, phone shot, scissors, Kenan's arm/plate, Mirza, screens, CTA clip)

**Your notes:**
- CTA song: use the full track `source/daytona-full.mp3` (owner's file, 160 s) from 26.0 s in the mp3 until the video ends; do NOT repeat/loop. (Replaces the looped 3.66 s clip under the CTA; the 3.66 s clip at "Digni im cijene" stays.)
- 0:10 "APLIKACIJA ZA SALON" is hardly noticeable (bad placement): put it to the right of the phone, a bit under her lips. And the phone was NOT moved to the right in v6 (it moved up/closer only, still on the left at x≈116–514): move it right.
- Kenan cutting looks like he's running: move the scissors hand a bit forward, the left hand not so angled; easier: his left hand holds the client's head. The comb clips through his hand: drop it. Same at 0:21.
- 0:19 Mirza: the wrist of the phone hand looks like it'll break; fix the wrist and the whole arm setup. The thumbs-up arm is still bent too much (a Z), the thumb is too big, the hand is inverted: not natural.
- Remove "Ostalo je još malo mjesta." (line + type).

**Changed (owner notes 1–7 from Round 5 + the text backing):**
1. Her hair: the hair caps are open sphere slices with a single-sided material, so from below / the side you looked through
   the rim into the culled inside (the wall showed through at the top of her head), and the bob's lit top took the wall's tone.
   Every hair mesh is double-sided now (`person()` HAIR material): solid from every angle (checked in the hook, the wide, the
   push and the phone close-up).
2. The phone shot: same shot, the phone ≈ 16 % bigger (≈ 405 px wide at 1080, was 350), 4 cm closer to the camera, 5 cm higher,
   2 cm right: it sits at x ≈ 120–525, bottom above 1500 (inside the TikTok/Reels area, the fingers ≥ 100 px from the edge), her
   face free above/right of it. She turns her chest 0.28 rad (head counter-turned) so her right shoulder comes forward: the arm
   reaches 0.48 m of its 0.56 m (no stretch, the grip and forearm stay joined). `PH_HOLD`, `PH_TWIST` in lib/world.js.
3. Kenan's scissors: v5 aligned them with his forearm 7 cm past the wrist while his hand was raised over the head, so the blades
   pointed at the ceiling and ran through his curled fingers. Now real scissors sit in his right fist (finger rings + shanks
   inside the curled fingers, pivot just past the knuckles), the arm IK puts the wrist on the line from his elbow through a point
   on the side of the client's hair (in the client's head space, it drifts slowly along the side), the hand turns to point there,
   and the blades open/close on the hair with a smooth cosine (2.2 snips/s). He stands 15 cm further from the client (his
   shoulder was 20 cm from the hair: no room for a hand). His left hand holds a comb in front of his left chest.
4. 0:16: the "plate" was his apron, a flat 0.3 × 0.62 m box standing off the chest (seen edge-on it floated in front of him); it
   is now a curved bib that hugs the chest. The left arm went through his torso because his left hand reached across to the
   client's head; it now holds the comb on his own side. Limb-in-torso audit (arm axis inside the chest capsule) on every Kenan
   pose: 0 hits (v5: the left arm 4 cm inside the chest in every cutting frame).
5. Mirza: the phone is held by the same built right-hand grip as hers (palm on the back, thumb over one edge, fingers over the
   other; the forearm ends behind its wrist): nothing passes through. Thumbs-up: v5 lerped the hand in a straight line from
   behind his head to the fist, so the arm swept through his head/chest. Now one eased 0.5 s arc (up and out past his head, then
   down beside his face, elbow out to his left), the fist side-on, a longer slimmer thumb standing clear of the knuckles with a
   nail, held 0.8 s+ until the dip (thumb = react + 0.15, thumbEnd = thumb + 1.3; the dip time is unchanged). Every frame of the arc
   audited: arm vs torso 0 hits, arm vs head ≥ 0.128 m from the head centre (head radius ≈ 0.12).
6. Screen changes: at "Zakazano" v5 showed the new screen at full opacity while its parts only got their "from" state when each
   delayed tween began: one full frame, then a jump up (y −25) + blink to 0. Now (lib/phones.js, captured by
   tools/capture-screens.mjs) every change is old-out first, then a stagger: Kenan → 3/3: title lines, the drum band + drums,
   chip, note, button label, each 0 → 1 with a 10 px eased rise (all set to 0 before the step container returns); the title +
   note swap on "Petak 17:00" is a crossfade; Zakazano: check, title, card, its rows one by one, buttons (14 px rise). Checked on
   every captured frame: no element appears at full opacity first; at most one frame of empty app background between screens.
7. The clip under the whole CTA (`config.js clipCta: { on, gain 0.42, duck −12, hiKeep 0.35, loopHits 4, pre 0.05, xf 0.035 }`):
   hit 1 at 22.33 s (just before "Hoćeš li je za svoj salon?"), the hit section (hits 1–4, period 1.637 s) loops 4× with a 35 ms
   equal-power crossfade in the quiet gap 7 ms before the next hit, the 5th pass plays on to the clip's own ending (last hit at
   31.0 s, then the master fade). The bed is out from 22.32 s. Under every CTA line it is ducked −12 dB and its highs pulled to
   35 % (900 Hz low-pass blend, 50 ms attack / 180 ms release), full again in the gaps. The comment stream (2.2 %) and the big
   FRIZER (3.5 %) punch on its hits and settle in 0.22 s. Urgency line ≥ 2 s, no logo close (unchanged).
+ "APLIKACIJA / ZA SALON.": moved off her grey top to the calm night window left of her face (top 395, left 62, 62 px), with the
   same soft dark backing as the other blocks; inside the safe area (check: no safe-zone warning on it).

**Built / measured:**
- 31.44 s (container 31.47), 1080×1920, 30 fps, 944 frames (length and every cue before the CTA unchanged from v5).
- v6-final: −14.0 LUFS, true peak −1.5 dBTP; v6-tg: −14.1 LUFS, −1.3 dBTP (AAC 192k, yuv420p, faststart).
- CTA clip vs the voice (stems, RMS, before the master gain): under "Hoćeš li…" voice −21.2 / clip −30.8 dB (9.6 dB under), under
  "Napiši frizer…" −21.7 / −29.8 (8.1 dB under), under "Ostalo je još…" −21.5 / −30.0 (8.5 dB under); in the gaps the clip comes
  up to −18.5 / −20.4 dB, the play-out after the last line −24.3 dB. For reference the v5 bed under the voice sat only ≈ 2.5 dB
  under it (−24.7 vs −22.2).
- `npm run check`: 0 errors; warnings as v5 (the `.bk` z-index lint, safe-zone edges on "DA ZARADIŠ VIŠE" and the urgency line,
  the 3D FRIZER contrast layers); none on the moved APLIKACIJA block.
- Frame audit (944 frames, luma diff): 0 A→B→A flashes; the biggest changes are the eased move to Kenan (14.2–14.5) and the gold
  flood (9.5), as in v5.
- Limb audit (stills at every Kenan pose, every 3–4 frames of Mirza's arc): arm axis inside a chest 0 hits; Mirza's forearm ≥ 0.128 m
  from his head centre through the arc (v5: Kenan's left arm 4 cm inside his chest in every cutting frame).
- Phone shot at 12.0 s: phone body x ≈ 116–514, y ≈ 622–1460 at 1080 (v5: x ≈ 64–416, y ≈ 894–1652), fingertips ≈ 64 px from the
  left edge (v5: touching it); the arm reaches 0.48 of 0.56 m.
- Contact sheets (every 3rd frame) checked: Kenan 14.2–17.4 + the hook + the arrival, Mirza 17.4–20.8, the phone shot 8.7–14.3,
  the CTA 22.2–31.4, every captured booking-screen frame around both screen changes.
- Voice unchanged (Vesna stand-in + the shared CTA voice).

**Not verified:** sound is measured, not heard (the loop seams of the clip, whether its rap vocal still distracts under the CTA
lines at −8 to −10 dB with the highs cut, the hard switch from the bed to the clip at 22.33 s); the scissors read as scissors at
phone size (thin blades, ~2 cm of shank showing) and the snip is checked in stills, not at speed; the comb in his left hand is a
small dark detail.

**Weakest shot:** still the phone shot: to make the phone bigger AND higher inside the safe area, its top-right corner now covers
her lower right cheek (eyes, nose, mouth stay clear) and the grip's fingertips are chunky low-poly knobs at this size. Second: Mirza's
finished thumbs-up pose has the elbow far out to the side (an L-shaped arm); the fist and thumb read, the arm shape is a bit stiff.

**Edit points:**
- Hair → lib/world.js `person()` (HAIR material, double-sided). Apron → the `o.apron` bib in `person()`.
- Phone shot → lib/world.js `PH_HOLD` (x right, y up, z toward the camera), `PH_TWIST` (her chest turn; the head counter-turns).
  APLIKACIJA → index.html `#t5`.
- Scissors / cut → lib/world.js `kenanCut()` (X on the client's hair in his head space, snip rate), the solve in `renderAt`
  (two IK passes, `SC_PIV`, `SC_TIP`), the blade/ring model above `capsule()`; Kenan's place `KX, KZ`; comb `COMB_AT`.
- Mirza → `mPhonePose()` + `makeGrip()` (phone grip); the arc in `poseMirza` (`out` control point, 0.5 s), fist model `fistG`,
  timing `cues.thumb / thumbEnd` (config.js).
- Screens → lib/phones.js (the step change: `stag`, the swap: `settled`, Zakazano: `D0`, `seq`); `npm run build` recaptures.
- CTA clip → config.js `clipCta` (gain, duck, hiKeep, loopHits, pre, xf; on: false = the bed back); mix in tools/build.mjs (the
  `CC` block); the hit pulses → lib/film.js (after `ChairoCTA.animate`).

## Round 5 · 2026-12-01 · renders/v5-final.mp4 (owner's clip, phone held out, no Senad)

**Your notes:**
- The narrator's hair is transparent at the top through the whole video.
- Claude's #1 yes, but don't change it too much: phone a bit bigger, respect the padding more → move the phone a bit closer to the camera and more to the right.
- Kenan cuts with his fingers all film: the scissors go through his hand and point at the ceiling. He must hold them properly and actually cut hair.
- 0:16 Kenan close-up: his left arm goes through his torso; a weird rectangular plate in front of his body (bug?).
- 0:18 Mirza: the phone in his right hand clips through it; the phone should sit under/in his hand properly. 0:20 thumbs-up: the whole arm clips through his body with a weird motion, and the thumbs-up is hardly recognisable.
- 0:14 app: the whole content jumps up while fully visible, then goes 0 → 100 opacity (blinks and jumps). Stagger properly: never a full-opacity frame first; elements fade 0 → 100 one after another.

**Changed (owner notes 1–4 from Round 4):**
1. The clip: `source/daytona.mp3` is a config slot, `clip: { file, at: "clipIn", gain, hits, lead, tail, fadeIn, fadeOut }`
   (config.js). Hits measured (5 ms energy frames, sharpest full-band rise): 0.810 · 1.229 · 1.631 · 2.021 · 2.447 · 2.925 s into
   the file (the owner's ear: 0.8 / 1.2 / 1.6 / 2.0 / 2.45 / 2.9). Her "Digni im cijene." ends over the clip's quiet intro
   (0.3 s fade-in), hit 1 lands 0.12 s after her last word. Film: clip 4.17–7.83, hits 4.98 · 5.40 · 5.80 · 6.19 · 6.62 · 7.10.
   The bed cuts out at clipIn and comes back on "Šalim se." (one kick + 808). Type: DIGNI IM / CIJENE. beside her (right of her
   face, on the calm wall, dark backing), slams in with her words and is still for 0.9 s before hit 1; then hit 1 punches the
   block, hits 2–4 punch DIGNI, IM, CIJENE., hit 5 shakes it, hit 6 is the biggest punch; every punch settles in ≤ 0.24 s.
   On the hits: a small camera punch-in (fov −2.8 %), a light pulse, the bored client nods, Kenan nods at the board; he chalks
   "+5 KM" over the last three hits and the LAST hit pops it on the board (swell + settle) and the bench walks out.
   The old song slot (synth drop, songIn/songEnd/flood cues, the riser and the tape-stop) is removed entirely.
2. Music silent under "Aplikacija za salon." (`cues.musicOut` gates the bed: −91 dB in the stem from 8.89 to 10.97, room tone
   only), back hard on "Kad je zakazivanje lako…" (crash, kick, 808, bells). The riser into it is gone (the silence is the hit).
3. Senad, his stool, his phone and the phone-to-phone slide are deleted. "Šalim se.": push in on her (0.8 s), her right hand goes
   behind her back (the phone is in it, hidden by her body). "Aplikacija za salon.": she swings it out round her right side and
   stretches her right arm toward the camera; the camera pushes in on her (1.0 s, eased, no other character). Her phone = the
   rounded 3D iPhone (lib/iphone.js proportions) with the real app screen (lib/phones.js → tools/capture-screens.mjs). Hand: a
   right-hand grip built in the phone's space (palm on the back, thumb round the camera-right edge onto the frame, four
   fingertips over the other edge), the arm attached (its IK ends 4 cm behind the grip's wrist: at the wrist itself the sleeve's
   round end poked through the screen as a lump), elbow down and out. The screen faces the camera, ≈ 720 px tall at 1080 (≈ 480
   at 720p), left of her face, inside the safe area. The gold floods out of it. "Kad je zakazivanje lako…": the screens run on
   their own (no finger): sweep on Kenan's card → Nastavi gives → drums roll to Petak / 17:00 (sweep) → Zakaži → Zakazano
   (sweep). Then "Ne kucaš poruke, nego šišaš.": an eased 1.4 s move within the shop from her to Kenan cutting (it eases back
   first and turns its look early so her arm doesn't fill the frame), his face visible; his trolley phone lights with one
   "Novi termin" card (the established look; small, it's a background detail). Mirza at home → shop → CTA → urgency, no logo.
4. Flow / docs: SPEC.md, NARACIJA.md, config cues (clipIn, hits, bedBack, handBack, reveal, toPhone/phoneIn, flood, silence,
   mBack, toKen/kenIn, lower, kBack…), memory.md (the clip + the held-out phone grip).

**Built / measured:**
- 31.44 s (container 31.47), 1080×1920, 30 fps, 944 frames.
- v5-final: −14.1 LUFS, true peak −1.2 dBTP; v5-tg: −14.2 LUFS, −1.2 dBTP (AAC 192k, yuv420p, faststart). The build's limiter
  ceiling went from −1.5 to −2.3 dBFS (the wav sits at −2.1 dBTP) because the AAC encode added ~1.5 dB (first final was −0.6).
- Clip level (stems, before the master gain): clip short-term max −12.7 LUFS vs the bed's loudest −15.1 (+2.4 dB); momentary
  −8.6 vs −10.2 (+1.6 dB); clip stem peak −1.3 dBFS (gain 0.72 = −2.9 dB on the hot master), no clipping.
- `npm run check`: 0 errors; warnings as v4: the `.bk` z-index lint, safe-zone edges on "DA ZARADIŠ VIŠE" and the urgency
  line, the 3D FRIZER contrast layers.
- Frame audit (944 frames, luma diff): 0 A→B→A flashes; the biggest changes are the move to Kenan (14.2–14.5) and the push
  wide → her (7.8–7.9), both eased camera moves.
- Camera-in-body audit (draft render with `window.__AUDIT_CAM`): 0 flagged frames.
- Contact sheets (every 3rd frame) checked through the clip (4.1–7.7), the push (7.3–8.5), the arm-out reveal (8.7–10.0) and the
  move to Kenan (13.8–15.5): no intersecting limbs, the hand stays on the phone, rounded phone, no glow blobs, type off faces.
- Voice: v01 0.10–2.89 · v03 3.49–4.86 · v04 7.62–8.65 · v05 8.95–10.59 · v06 10.99–14.05 · v07 14.60–16.94 · v08 18.14–20.68 ·
  ctaAsk 22.38–23.98 · ctaLine 24.13–27.93 · v11 28.23–30.02. ElevenLabs not retried (as asked): Vesna stays.

**Not verified:** sound is measured, not heard (the clip's level against her voice in the overlap, the cut into the clip, the
silence and the hard return on v06); the type punches and camera kicks are checked in sheets, not watched at speed; the hand is
low-poly capsules (reads as a hand in stills, big knobby fingertips at close range); whether the sweep on the full-width
"Petak … 17:00" line reads; Kenan's trolley card is too small to read (background only).

**Weakest shot:** the phone shot (9.6–13.9): her face is a close-up and the phone sits low-left over her shoulder; the
fingertips over the left edge are chunky low-poly knobs, and the screen is ≈ 480 px tall at 720p (readable headings, small
rows). Next: a longer lens from further back with her arm more to the side, or a finer hand (more segments, thinner fingers).
Second: the wide during the clip holds 3.5 s on one framing (only the hits move it).

**Edit points:**
- The clip → `config.js CLIP` (file, gain, hits in file seconds, lead = where hit 1 sits after her line, tail = where "Šalim se."
  starts, fades); the type punches → `lib/film.js` (the block after `slam("#t3"…)`); the board pop → `world.js drawBoard` (pop);
  the camera kick → `camAt` (`0.028 * beatHit`).
- The music gates → `cues.musicOut` (config.js), the re-entry hits → `tools/build.mjs` (bedBack kick, lift1 accents).
- Her phone → `lib/world.js` `narPhone` (back / side / hold points, `PHC` = the camera it faces), grip `gripN`, arm `armTarget`;
  cues `handBack/handBackEnd, reveal/revealEnd, toPhone/phoneIn, lower`; screens → `lib/phones.js` S (sweeps), capture runs in
  `npm run build`.
- Type positions → index.html `#t3` (beside her in the wide) / `#t5` (beside the phone).

## Round 4 · 2026-12-01 · renders/v4-final.mp4 (new script, one-object phones, Vesna voice)

**Your notes:**
- 0:04 "Digni im cijene.": play the owner's clip `source/daytona.mp3` (3.66 s rap: "…koliko košta Daytona? …50…", Whisper words in `source/daytona.json`), and play with the text "DIGNI IM CIJENE" on the clip's hits; then continue normally. The clip replaces the placeholder song (song slot at the gold flood removed).
- Music: drops out on "Aplikacija za salon." (Claude's reading: the bed is silent under that line, comes back on the next line).
- 0:08 "Šalim se. Aplikacija za salon.": remove the move to the guy with the phone (Senad), too complex. Instead she stretches her hand out toward us holding a phone with the app turned on.
- Claude's #4 OK: move "DIGNI IM CIJENE" off the top, beside her.

**Changed (owner notes 1–7 from Round 3 + the open v3 issues):**
1. Script: "Pod dva: dobar ambijent" is cut (quiet shop, radio, speaker gag, party lights: all removed from the scene and the
   music), no "Pod jedan" anywhere. Lines: "Najbolji način da zaradiš više kao frizer?" (question; her brows go up on "frizer?",
   type KAO FRIZER?) → "Digni im cijene." (the camera eases straight from her to the wide: board + Kenan behind, he walks to the
   board during the move, +5 KM, the bench walks out, tape-stop) → "Šalim se." → "Aplikacija za salon." → the rest unchanged.
   config.js `vo` + cues, NARACIJA.md, SPEC.md, TTS-PROMPTS.md updated.
2. Song slot on the gold flood. Choice: the line lands first, THEN the song. "Aplikacija za salon." is spoken over the riser + roll
   while the camera moves to Kenan; the riser stops dead and the 1.8 s drop (still the synthesized placeholder: `song.file` null)
   plays alone exactly as the gold floods out of his phone (flood = songIn − 0.03); the bed is out under it and comes back hard
   (crash, kick, bells) at its end, with v06. The voice and the song never overlap. Kenan nods on its beat; the gold pulses on it.
3. Senad's booking push, rebuilt: one rounded 3D iPhone from the over-the-shoulder to the close-up; its screen is the real DOM
   booking flow captured to frames (lib/phones.js → tools/capture-screens.mjs → assets/screens/S/) and mapped onto the 3D screen,
   so nothing pops on top and there is no 3D-block/DOM switch. Hands: his LEFT hand holds the phone (palm behind it, thumb round
   the left edge onto the frame, four fingertips curled over the right edge; built in the phone's own space), his RIGHT index
   finger (the rig's arm + pointing hand) taps "Nastavi", drags the drums, taps "Zakaži"; the fingertip is placed on the glass
   (checked with debug markers). Camera: Kenan → over Senad's left shoulder at eye level (1.5 s, the look stays at head height
   until the last half, so it no longer sweeps across the floor) → a curved 1.0 s push past the left side of his head onto the
   phone (≥ 0.25 m from his head on the whole path), no roll; a longer lens (37°, 0.4 m) so his hands don't balloon.
4. Kenan's phone on the trolley: the same rounded iPhone; the lock screen = the sletis-s-mora notification look (translucent
   rounded cards, 88 pt tall, 8 pt gaps, the dark icon with the cream chair, Inter), "Novi termin" / "Mirza: Fade, pet 23.10. u
   17:00" + Senad + Adnan. The tilt to Kenan now first pulls straight back off the phone (a rounded iPhone on the trolley), then
   tilts up to him.
5. Lamps: no halo anywhere. The sconce shade + bulb are unlit warm materials (exactly that warm tone, never blown out), the point
   lights moved off the shades, the bloom threshold went from 0.85 to 1.8 (nothing on screen reaches it), the mirror is matte (its
   gloss caught the lamps as a bright defocused disc); the sconces moved out to ±0.88 so the hook lamp no longer touches her head;
   hook DOF softer (ap 9 → 6). Mirza's phone light is off (no glow at his phone).
6. Mirza: the reminder on his rounded iPhone uses the same lock-screen card; the enlarged card under him = the sletis .ff card.
   Thumbs-up: a dedicated fist (four curled fingers stacked, thumb straight up, nail) seen from the side, turned to the camera,
   beside his face (screen right, never over it), up in 0.3 s and held ~0.95 s until the dip; elbow down; pleased face (big
   smile, eyes narrowed) with a soft warm key on his face.
7. 0:10 grey patch: cause = her blazer was a static capsule while the dark shirt capsule under it "breathed" (scale per frame), so
   the shirt dipped behind the blazer and the grey showed on her chest. The blazer + shirt front are now children of the chest
   (same breathing scale, a fixed margin behind the shirt): her top is the same on every frame.
Carried v3 issues: type beside faces on calm areas with a soft dark backing (DIGNI IM / CIJENE. right of her face on the wall,
APLIKACIJA / ZA SALON. on the dark upper wall, the hook under her face); the move toward Senad is 1.5 s at eye level; the tilt to
Kenan starts from a pulled-back view; her face lit warmer and brighter (a warm key light 2.8 → 4.2, no sprite). The DOM phone,
the SVG thumbs, the radio and the party lights are deleted.

**Built / measured:**
- 31.70 s (container 31.73), 1080×1920, 30 fps, 952 frames (shorter than v3: the "dobar ambijent" beat is gone).
- v4-final: −14.1 LUFS, true peak −1.2 dBTP (no limiter pass needed). v4-tg: −14.1 LUFS, −1.0 dBFS (AAC 192k, yuv420p, faststart).
- `npm run check`: 0 errors; warnings: the `.bk` backing's z-index −1 (lint; the parent has `isolation: isolate`, it renders),
  safe-zone edges on "DA ZARADIŠ VIŠE" (TikTok right) and the urgency line (bottom, as in v3), 5 × the 3D FRIZER contrast layers.
- Frame audit (952 frames, luma diff): 0 A→B→A flashes. Biggest changes = the camera moves: 11.5–11.6 (the push past Senad's head),
  14.7–14.9 (the lift to Kenan's phone), 17.1 (the pull back off it), 17.7–17.8 (the tilt to Kenan).
- Camera-in-body audit (draft render with `window.__AUDIT_CAM`, red flag when the camera is < 0.17 m from a head, < 0.22 m from a
  chest, < 0.12 m from an arm bone): 0 flagged frames. Contact sheets of every 3rd frame through every camera move and phone shot
  checked for pops, intersections, detached fingers, sharp phones, glow blobs.
- Voice timings: v01 0.10–2.89 · v03 3.49–4.86 · v04 5.86–6.89 · v05 7.19–8.83 · song 8.85–10.65 · v06 10.80–13.86 · v07 14.86–17.20
  · v08 18.40–20.94 · ctaAsk 22.64–24.24 · ctaLine 24.39–28.19 · v11 28.49–30.29.
- ElevenLabs re-tried: still HTTP 401 "missing the permission text_to_speech", so Vesna stays.

**Not verified:** sound is measured, not heard (the riser stopping into the song slot, the placeholder drop, the bed's return, the
tape-stop); the voice still switches Vesna → Katie at the CTA; the hands are checked in stills and contact sheets, not watched at
speed by a human; the edge-tts question intonation on v01 (it may not rise).

**Weakest shot:** the lift from Senad's phone to Kenan's phone (≈14.1–15.5): the camera rises 0.9 m so the floor passes slowly, but
it is still a top-down slide over the checker floor. Next: put Kenan's phone closer to Senad (or on the bench shelf behind him) so
the move is a short pan, or turn it into a crane that looks across the room at eye level. Second: Senad's hands are low-poly
blocks close to the lens (they read as hands, but are big in frame).

**Edit points:**
- Script / voice → `config.js vo[]` (then `npm run build`: it also re-captures the phone screens). One voice → fix the key, then
  `node tools/tts-eleven.mjs` (prompts updated in TTS-PROMPTS.md) and the Round 3 steps.
- The song → `config.js song` (file/from/bpm/gain, as before); its slot = `c.songIn` (after v05); `vo[v06].gap` = dur + 0.17.
- Phone screens → `lib/phones.js` (S: booking flow, K: Kenan's pushes, M: Mirza's reminder), then `node tools/capture-screens.mjs`
  (runs inside `npm run build`); the 3D phone → `lib/world.js makePhone` (PT, radii).
- Senad's hands → `lib/world.js` `gripL` (left hand on the phone) and `TR` / `senRightHand` (index path in screen points +
  hover height); his camera → `CAMS.senM / senP`, `SEN_C` (the curve), `SEN_D / SEN_FOV`.
- Moves → `MOVES` + config.js cues `toWide/wideIn, push4, toKen/kenIn, toSen/senMid/senIn, swap/trolIn, tilt/tiltEnd`.
- Mirza's thumbs-up → `fistG`, `FIST_AT` (where), cues `thumb / thumbEnd`.
- Type positions → index.html `#hook / #t3 / #t5`; the backing → `.bt .bk`.
- Lamps → `shadeM / bulbM` colours, `sconceL/R`; bloom threshold in the post shader (`vec3(1.8)`).

## Round 3 · 2026-12-01 · renders/v3-final.mp4 (one room, Vesna voice)

**Your notes:**
- Ditch "Pod dva: dobar ambijent". Lines (no countdown, no "Pod jedan"): "Najbolji način da zaradiš više kao frizer?" → "Digni im cijene." (the real killer) → "Šalim se." → "Aplikacija za salon." → rest as before. The song (placeholder) moves to the gold flood on "Aplikacija za salon."
- Top-down push into the phone in Senad's hands is bugged: the camera goes through the character, the phone appears above everything, it has sharp corners, the "thumbs" are two sticks not attached to any hand, and during the move the phone slides behind what look like fingers.
- Phone on the table during "Ne kucaš poruke…": sharp corners again; the notifications have no spacing between them; the look is off; the logo is inverted. Reuse the notification look from the earlier films (it looked nice). When zooming out, the phone is a rectangular block: it must be a nicely rounded iPhone.
- Wall lamps: their glow sits over the narrator's head (and over the characters across the film). No glow blobs: make the lamp itself warm so it looks lit, nothing more.
- 0:24 (Mirza): wrong notification look again; the phone he holds looks weird and has the glow blob; the thumbs-up is not understandable.
- 0:10 just before "Šalim se": grey patch on the narrator's chest, then it fills in with the dark top colour. Bug.

**Changed (owner notes 1–11 from Round 2):**
1. Framing zoomed out everywhere: people waist-up to almost full body, faces in the upper third, head tops ≥ ~380 px from the top; phone shots ~1075 px tall, a bit above centre; type moved into the safe area.
2. Narrator: mid-thigh-up medium-wide (lib/world.js `CAMS.hook`), face high, room above and at the sides; hook type just under her face in 3 lines: NAJBOLJI NAČIN / DA ZARADIŠ VIŠE / KAO FRIZER. (no lone "DA").
3. Every shop shot re-aimed at upper bodies/faces (`CAMS.shop / wide / ken / cut / arrive`).
4. One room: no dips inside the shop. The camera moves between beats (eased, 1.0–1.25 s): her → Kenan → wide on her → push on her → past her to Kenan (gold flood in the same room) → Senad's phone → Kenan's phone → tilt to Kenan. Only dips: home and back (0.45 s).
5. Line 3 is "Pod jedan: digni im cijene." (config vo + NARACIJA). Wide on her (almost full body), board + Kenan behind; Kenan walks to the board during the move (scissors into his apron pocket), she side-steps to her right (screen left); +5 KM, the bench walks out (tape-stop). "Šalim se." = push in on her, one eyebrow, Kenan wipes the +5 behind her.
6. No type parked at the top: POD DVA under Kenan/client, POD JEDAN: DIGNI IM CIJENE. under her face, POD JEDAN: APLIKACIJA by Kenan and the phone; still while read.
7. Booking on Senad's phone in the shop (new: Senad on a stool, front right): the camera pushes down onto the phone in his hands; his thumbs are drawn over the DOM phone (always over the frame; right thumb taps Nastavi, drags the drums, taps Zakaži; left thumb on the left bezel). Then the camera slides to Kenan's phone on the trolley: Novi termin ×3 (Mirza/Senad/Adnan).
8. v07: slow tilt from the quiet phone on the trolley up to Kenan cutting, face visible at the end (radio moved to the right of the trolley so the tilt clears it).
9. Mirza at home (the only outside place): lying back on the couch, head on a pillow, left hand behind his head, a leg up toward the back, phone in his right hand; "Sutra imaš termin / Fade · Kenan, sutra u 17:00" card under him; "oh right", thumbs up above his head (never across his face); dip back: he walks in on time, Kenan double-takes.
10. Urgency line: the comment stream keeps a clear band around it (`cta.clear` in config.js, new option in this film's lib/cta.js); on screen 2.1 s after "MJESTA." (filmEnd = max(end + 0.8, "mjesta." + 2.1)). No logo close.
11. One voice: NOT done. The repo ElevenLabs key returns 401 "missing the permission text_to_speech". Ready for it: `TTS-PROMPTS.md` (Katie m4hBEimiy2ffkQ0hHMVD, eleven_v3, tags per line) + `tools/tts-eleven.mjs`. Lines 1–8 + 11 are still Vesna; 9–10 Katie.

**Built / measured:**
- 35.49 s (container 35.50), 1080×1920, 30 fps, 1065 frames.
- v3-final: −14.2 LUFS, true peak −1.6 dBFS (final.mjs gave −0.5 dBTP, so a limiter + loudnorm pass was added on the final's audio). v3-tg: −14.2 LUFS, −1.4 dBFS (AAC 192k, yuv420p, faststart).
- `npm run check`: 0 errors; warnings: 1 GSAP tween tail on the touch dot (16.2 s), TikTok/Reels safe-zone edges on "DA ZARADIŠ VIŠE" (right), "POD JEDAN:" (left), "Gotovo" (phone bottom), the urgency line (bottom; it can't go higher without hitting the chip), plus the standard 3D FRIZER contrast warnings.
- Frame audit (1065 frames, luma diff): 0 A→B→A flashes. The biggest frame-to-frame changes are 14.8–15.1 s (the move from Kenan to Senad's phone sweeping over the checker floor) and 18.5 s (the slide between the phones).
- Voice timings: v01 0.10–2.88 · v02 3.23–5.13 · v03 7.58–9.63 · v04 10.63–11.66 · v05 11.96–14.29 · v06 15.04–18.09 · v07 19.09–21.43 · v08 22.18–24.73 · ctaAsk 26.43–28.02 · ctaLine 28.17–31.98 · v11 32.28–34.07.

**Not verified:** sound is measured, not heard (tape-stop, song placeholder, mix after the limiter pass); the voice still switches Vesna → Katie at the CTA; the move to Senad's phone (14.8–15.1 s) may feel too fast (biggest diff in the audit); the thumbs are flat 2D facets over the DOM phone, never seen next to the 3D hands in motion by a human; Mirza's raised leg is checked in stills only.

**Weakest shot:** the move from Kenan to Senad's phone (≈14.3–15.3 s) and the first half of the v07 tilt (Kenan's dark body fills the frame for ~0.4 s). Next: lengthen `toSen → senAx` to ~1.5 s and `swap → trolIn` to ~1.3 s (config.js cues), keep the look point off the floor; start the tilt from a camera already pulled back.

**Edit points:**
- One voice → fix the key's permissions (text_to_speech + speech_to_text), then `node tools/tts-eleven.mjs`, `node tools/transcribe.mjs snimak/tts/<id>.mp3` for each, and in config.js `voice: { provider: "recording", lines: "snimak/tts/{id}.mp3" }` → `npm run build`.
- Camera framings → `lib/world.js CAMS`; the order of moves → `MOVES`; move timing → config.js cues `turn/moveEnd, toWide/wideIn, push4/push4End, toKen/kenIn, toSen/senAx/senIn, swap/trolIn, tilt/tiltEnd`.
- Senad's thumbs → `lib/world.js TR` (tip path) + `drawThumbs`; Mirza's pose → `poseMirza` (MY/MZ/MP, feet), home camera → `CAMS.home`.
- Urgency clear band → config.js `cta.clear`; tail → `c.filmEnd`. Song slot, prices, pushes, reminder: as in Round 2.

## Round 2 · 2026-12-01 · renders/v2-final.mp4 (full film, B low-poly night)

**Your notes:**
- Everything zoomed out a bit, more padding on the sides and top, so it breathes under the TikTok/Reels UI and is easier to see.
- The narrator is cool, but the framing is wrong: "I'm mostly looking at her chest", can't focus on her. → Frame her waist-up to almost full body, zoomed out a bit, her face high with breathing room above and to the sides.
- All scenes in the shop. On "Šalim se. Pod jedan: aplikacija za salon." the camera just moves, like in the first scene, so it reads as the same room.
- The guys: we mostly see legs/chest. Aim the camera at their upper body/faces.
- Reminder guy (Mirza): lying on the couch at HIS HOME (the only place outside the shop), really relaxed, one leg up on the back of the couch; the notification comes in, you see it, then the scene switches.
- Line 3 becomes "Pod jedan: digni im cijene." The camera is wide on HER (main character), the price board and Kenan in the background; she steps a bit left so you see her almost fully, talking; then she continues.
- Booking flow: on a waiting client's phone IN THE SHOP (camera pushes down onto the phone in his hands), not at Mirza's home.
- Prices Fade 15 / Brada 8 / Klasično 12 KM: keep.
- Also fix Claude's own v2 list: "POD JEDAN:" parked at the top; hook line break leaving "DA" alone; the urgency line hidden behind the comment stream; weakest shot v07 (push from the quiet phone up to Kenan cutting); narrator voice switching at the end.

**Changed (from the approved 12 s sample to the full film):**
- Full approved script (11 lines): hook → "Pod dva: dobar ambijent" + song gag → "Pod jedan: digni cijene" (ONE action: +5 KM, the bench walks out) → "Šalim se." → gold flood → booking on Mirza's phone (top-down) → Kenan's "Novi termin" pushes (same place) → Kenan cuts → reminder + Mirza walks in, double-take → FRIZER comment CTA → urgency line. No logo close (cta.noClose).
- New in the world: price board, waiting bench + two waiting clients (they walk out, and are back in the gold), radio, party lights, coffee table, wood grain, walk cycle, 0.45 s soft dips at every place change, top-down shots with the real DOM phone laid exactly on the 3D phone.
- Sample's weak points: eyes inset in the head + any eye facing away from the camera is hidden per frame (no eyes on the 3/4 / profile silhouette); hands now have four fingers + a thumb that curl per pose; nobody holds a phone in a hand any more (both phones lie on surfaces, so no blocky phone-in-hand); Kenan's left hand steadies the head from his side and the scissors work on top (no forearm across the client's face); his fade top no longer reads as a hat.
- Music rewritten: 140 BPM half-time trap/drill in F minor with a pluck hook, hat rolls, 808 glides; out for the song, back harder, tape-stop fake-out, riser + drop on "aplikacija", biggest on v07, urgency roll on v11.
- Voice rate +10 % → +0 % (the app part was too fast at +10 %).

**Built / measured:**
- Length 33.38 s (container 33.40 s), 1080×1920, 30 fps, 1002 frames. Target was ~34–40 s: the stand-in voice is quick; a real take should land ~35 s.
- v2-final: −14.0 LUFS, true peak −1.0 dBTP. v2-tg: −14.1 LUFS, peak −1.1 dBFS (AAC 192k, yuv420p, faststart).
- `npm run check`: 0 errors, 6 warnings (5 × the 3D FRIZER extrusion layers' contrast, standard in lib/cta.js; 1 × "MALO MJESTA." on screen 1.5 s < 2 s because the owner asked for a ~0.8 s tail).
- Frame audit: per-frame luma diff over all 1002 frames: 0 one-frame flashes (no A→B→A frame), the big diffs are only the intended moves (hook → shop move, dips, the song light-hit on the first beat, the gold flood). Contact sheets checked for intersections; fixed before the final render: the client's knees poking through the cape, the narrator's hand filling the lens during the move, the gold fill light blowing out Mirza's head, a second phone border under the DOM phone.
- Bed level, measured from the stems: under the song slot −91 dB (out), fake-out gap −55 dB, v07 the loudest bed section.
- Voice: stand-in edge-tts (Vesna) for lines 1–8 + 11, the shared CTA takes (Katie) for 9–10.

**Not verified:** sound is measured, not heard: the music hook, the placeholder song drop and the tape-stop are untested by ear; the stand-in narrator and the Katie CTA voice are two different women (the urgency line after the CTA switches back to Vesna); lip sync follows edge-tts letter times, not checked by ear; Kenan's phone being "quiet on the station" in v07 is small/blurred in frame.

**Weakest shot:** v07 "Ne kucaš poruke, nego šišaš" (18.0–20.4): it reuses the shop framing; his quiet phone on the station is barely readable. Next: a slow push from the phone face-down on the station up to Kenan cutting, or a rack focus from the phone to him.

**Edit points:**
- **The song** → `config.js song`: set `file` (e.g. `"assets/audio/song.mp3"`, put the file in the film folder) and `from` (seconds into the track where the 1.8 s excerpt starts), then `npm run build` → `npm run render -- -o renders/v3.mp4` → `npm run final`. `dur` changes the slot length (then also change `vo[v03].gap` = `dur` + ~0.45). `bpm` = the song's tempo: the light pulses, the client's nod and the rap-along mouth are timed from `c.songIn` + this beat. `gain` = its level (own stem `assets/audio/song.wav`, not ducked; the bed is gated out from `songIn` to `mBack`).
- Script / voice → `config.js vo[]` (then `npm run build`); the urgency line is the `v11` push at the bottom.
- Pace of the app part → `config.js cues` `fTap1 / fRoll / fTap2 / done / swap / n1–n3`; gaps `vo[v06].gap`, `vo[v07].gap`.
- Price board copy → `config.js prices`; pushes → `pushes`; reminder → `remind`; booking data → `booking`.
- Music sections → `config.js cues` `mBack, fake, rise0, lift1, rowIn, big, urg`; groove → `tools/build.mjs` (the v2 block after the clap()).
- Shots / framings → `lib/world.js SH` and `camShot()`; place changes → `CUTS` (dips).
- Tail length → `config.js c.filmEnd` (L.e("v11") + 0.8).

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

## Round 1 (directions sample, B low-poly night): renders/v1-final.mp4, 11.55 s
- Built: lib/world.js (Three.js world, rig with face + lip sync, post, cards), lib/film.js (hook type + brand close), config.js cues from the voice; build.mjs music = the sletis-s-mora/poziv groove at 104 BPM, duck −11 dB.
- Measured: −14.1 LUFS, true peak −1.5 dBTP. `npm run check`: 0 errors, 2 warnings (hook "ZARAĐUJEŠ" near the TikTok right rail, "VIŠE." near the bottom caption zone, top of word at ~1270 px).
- Frame audit: per-frame luma diff over all 347 frames, no isolated spikes after fixes (fixed: phone light snapping when the phone lands, buzz light switching on in one frame, Kenan's forearm crossing the client's face, a moustache block that read badly, dissolve → dip to avoid a double exposure).
- NOT verified: sound is measured, not heard. Lip sync is driven from edge-tts letter times (not checked by ear against the picture).
- Weakest shot: the phone in Mirza's hand (blocky hand + phone read as a glowing box); Kenan's eyes on the 3/4 silhouette.
