# Chairo · "Zgrada" · review log

## Round 1 · 2026-12-30 · renders/v3-final.mp4 (first one for the owner)

47.1 s · 1080 x 1920, 30 fps · -14.3 LUFS, true peak -1.4 dBTP · `npm run check`: 0 errors, 1 warning (dead_stretch: it cannot see a picture drawn by a function of t) · free edge-tts voices · no music, no bed.

**v1 → v3 (internal, not shown).** v1 was read by two reviewers: one who had not seen the script, one for the drawing. Fixed after them:
- Story: the trouble is said in line 2 ("I stoji, dok neko ne zakasni.") instead of at 7.7 s; Kenan holds the clipper from frame 0; "već u četvrtak … u Chairu" + a calendar on the wall (before: it looked as if Haris said "tomorrow" on Friday); the client at 18:00 is no longer the groom the second time; for "A može i brada?" the camera shows who asks and his floor cracks.
- Picture: the leaving lift passes behind Kenan; the crash and the backwards landings switch inside a cloud of dust; Haris has legs in the last fall; one hand per person points at him; the backwards ride is one smooth move; the phone arm is joined to the hand and comes from below; the flat leaves first, then the camera follows; props hold up the empty floor.
- App: date tile "16 / JAN", "· za 2 dana", the calendar icon and the fade, as in the source; the thumb leaves the chosen day readable; the wheel starts during his line.

**Measured:** every frame of the lift, the crash, the backwards ride and the phone coming up looked at in strips, the rest of the film at every 2nd to 12th frame; no black frames, no single-frame flashes; Whisper reads all lines right except single words ("subodu", "zakasnio." without the question) and skips l12 in the whole mix (alone, with the effects, it reads it right).

**Not verified:** nobody has listened to it: levels and words are measured. `ne.wav` is eight free voices shouting together, `scream.wav` one recording three times.

**Weakest:** the free voices in the shouts ("KO SI TI?!", "Ja se u sedam ŽENIM!") sound tamer than the faces; the wide shot at 1.7-4.7 s is calm; the outro card stands still for 4 s as in every film.

**Edit points:** lines → `episodes/zgrada.js` · timing → `episodes/zgrada-cues.js` · falls and pointing → `zgrada-fall.js` · phone, slide, ending → `zgrada-mirno.js` · building, lift, dust → `lib/building.js` · sounds → `zgrada-sound.js`, `source/sounds.md`.

## Round 2 · 2026-12-31 · renders/v5-final.mp4

Owner on v3: "this looks cool put it at 1.1x generate voices".

44.6 s · -14.3 LUFS, true peak -1.8 dBTP · `npm run check`: 0 errors.

- **1.1x:** `speed` and `voiceSpeed` = 1.1 in `config.js` (picture, voices and sounds). Every line has about the length it had in v3 before the 1.1x (`takeTempo` in `episodes/zgrada.js`), the wife's question stays slower.
- **Voices (ElevenLabs v4, 6 calls, 1168 characters, 1 retry):** Kenan + outro Ivan, Haris Luka, Mirza Martin, the groom Dominik, the wife Sara. "Klikni link u bio…" reused from mali-pita-za-tebe. Cut by `tools/v4-cut.py`.
- **"NE!" and the falling scream** are now mixed from the actors' own shouts (the same tool; do NOT run `tools/make-sfx.py` again, it would put the free voices back).
- Picture and words unchanged. v4 = internal: "NE!" was too loud, "KO SI TI?!" ran together (retried).

**Not verified:** nobody has listened to it, words and levels are measured. Whisper reads every line right, but not all in one pass: over the whole film it skips Haris's two phone lines (right when that part is played alone), and "KO SI TI?!" cut out alone is "Kositi" (right with the lines around it).

## Round 3 · 2026-12-31 · renders/v6-final.mp4

Owner on v5: "I think we should put the video at 1.2x."

41.5 s · -14.3 LUFS, true peak -1.8 dBTP · `npm run check`: 0 errors · no flashes.

- `speed` and `voiceSpeed` 1.1 → 1.2 in `config.js` (picture, voices and sounds). Four lines keep their v5 pace because they went over 7.2 syllables/s: "Sljedeći put je Haris…", "Vidimo se u subotu!", "I niko nije pao.", "Klikni link u bio…" (`takeTempo`). Mean 6.05 syllables/s.
- The falling scream is shorter (0.625 s) and the backwards crash starts 0.13 s later in its file, so both still end on their hit.
- Whisper reads the whole film right in one pass. Nobody has listened to it.

**Recommended, not built:** the "Pomjereno" screen is readable for only about 0.3 s before the phone goes down; about 0.4 s more would let the app moment land (`phDn` in `episodes/zgrada-cues.js`).

**FINISHED** · 2026-12-31 · owner: "commit and push were done". Final = v6, 41.5 s; the longer "Pomjereno" screen was not asked for and is not built. The video itself is not in git: `npm run render` + `node tools/final.mjs`.
