# Chairo — "Preko puta" · review log

<!-- One section per round (STYLE.md §11): the owner's notes verbatim, what changed, what was measured, what was NOT
     heard/verified, the weakest shot. Every internal re-render gets its own number. -->

## Round 1 · 2026-12-07 · renders/v1.mp4 (Telegram copy: renders/v1-tg.mp4)

**Your notes:**
-

**Built:**

**Measured:**

**Not verified:**

**Weakest shot:**

## v1 (build-1, first full animatic)
- Notes: none yet (first render). Script approved by the owner before animating.
- Built: all 13 lines in lib/film.js; Dino's shop + props in lib/world.js; tools/build.mjs squeeze map fix (words after the second cut collapsed onto the seam).
- Measured: film 45.35 s, -14.1 LUFS, TP -1.2 dBTP; `npm run check` 0 errors (warnings: one-word captions under 0.4 s in the fast v12/v13 lines; small texture text).
- Not verified: voice is a stand-in; not watched at full speed with sound by a human.
- Weakest shots: v08 chat (Mirza's face sits under the phone); v12 night (dark, DMs small); v06 wide (tiny figures, short).

## v2 · 2026-12-07 · renders/v2.mp4 → renders/v2-final.mp4 (42.2 s)
**Owner's notes (via the orchestrator; owner: "don't change too much on your own"):**
- Script: v04 ends on a comma and flows straight into v05 ("…okrenuo janje ispred salona, i ostavio mu trideset loših
  recenzija. Pa ti je on poslao poreznu."); v07 "A Mirza, koji je haos čupav, ne može na red ni kod koga." (Mirza's hair a wild
  mess); v08 "Piše i Dini i tebi, a vi ništa. Obojica ste kod roštilja."; v12 "A Dino? Njemu je bolje da otvori ćevabdžinicu."
  (his sign flips to ĆEVABDŽINICA DINO, Dino in an apron at the grill, his chair pushed aside / a table where it was).
- End card: "after 'Čestitam…' blur the bg like we did before, and just quickly type out chairo, and the comment for app, don't
  make it stagger since it spans out and users scroll almost as soon as they see the CTA, so it should be fast and nice enough so
  if they leave and think for a bit they'll see the CTA"

**Changed (only these):**
- Voice: v04/v05/v07/v08/v12 re-spoken (stand-in edge-tts); v05 `gap: 0`, so v05 starts the moment v04's trimmed tail ends (12.98 s story).
- v07: Mirza has a new wild overgrown mop (`World HAIR.messy`, config `looks.mirza`), also in bed in v09. Hand to his hair on
  "haos"; "?" on "koga". He now stands in front of c1 during v07–v08 (z 36). In v1 and in the first v2 build his face was hidden
  behind c1 at the same x, so the hair joke didn't read. The eaters k2/p6 still block him.
- v08: the same pictures, re-cued: Dino chat on "Dini", Kenan chat on "tebi", no-answer stripe on "ništa", then the grill.
- v10: Mirza sits down with the mop, and ~0.45 s later (Kenan cutting) he has his fresh cut (fade).
- v12: the 1 a.m./3 KM/DMs beat is gone. Whip to Dino's shop in daylight, Dino bored by his empty chair. On "otvori" the red chair
  slides aside, a table with two plates of ćevapi grows where it stood (p2 + p3 seated eating), the old KAFA GRATIS table poofs and
  a grill grows in front of Dino (red apron, laughing, turning ćevapi, smoke). On "ćevabdžinicu" the navy sign flips DINO BARBER →
  ĆEVABDŽINICA / DINO (same sign, white letters, Chairo-style flip, small camera bump). New pieces: `#dSignB`, `#dTable`,
  `#dGrill` (world.js), `config.dSign2`. sfx: thud on "otvori", pop on the flip (the old ban12 thud + DM pops are gone).
- End: the white card (`K.endCard`) is replaced by `lib/cta.js` comment mode `quick` + `glass` (cta.js = out-partying's cta.js,
  a superset, plus a new `quick` option). 0.08 s after v13's last word the scene keeps playing behind a dark glass (rgba .5, blur
  14 px). The chair icon + "Chairo" type in (0.045 s a letter), then "Napiši / FRIZER / u komentar" + chairo.app appear as one
  block. Everything is on screen 0.55 s (story) after the glass starts, then holds still to the last frame. No ask, no kicker, no
  stagger, no brand close. The end tone stays on the glass; the cardCta pop is gone. Film ends 2.8 s story (2.73 s real) after the last word.
- Docs: NARACIJA.md, SPEC.md (goal, length, new pieces, sound, QA times).

**Measured:** film 42.19 s (story 43.24 s at speed 1.025), −14.1 LUFS, TP −1.4 dBTP; `npm run check` 0 errors (warnings: short
one-word captions in the fast lines, small texture text, as in v1). Snapshots: the v04→v05 seam, v07 hair (zoomed), v08 chats + grill,
v09 bed, v10 messy → fresh (zoomed), v12 whip / "otvori" / the flip (zoomed), the end card's first full frame (40.1 s) and last
frame (42.15 s). Whole final scanned at 2 fps: no empty frames. The first v2 render (before the v07 z-order fix) was internal and was replaced.

**Not verified:** the comma flow v04→v05 has not been listened to (stand-in TTS; is the intonation at the comma right?); no human
watch at full speed with sound.

**Weakest shot:** v12: the set-up lands on "otvori" with only ~1.1 s left before the whip, and the flipped sign is on screen ~0.75 s.

## v3 · 2026-12-07 · renders/v3.mp4 → renders/v3-final.mp4 (43.13 s)
**Owner's notes (via the orchestrator; owner: "don't change too much on your own"), approved for v3:**
- A1 v12: Dino's banner still said "FADE 15 KM → 5 KM" next to ĆEVABDŽINICA. A2 the one-star cards from v05 stayed stuck on
  Dino's facade v06–v12. A3 Dino held his clipper while grilling. A4 Dino's clock read ~00:56 all film. A5 Mirza still in bed with
  messy hair in the v13 wide after his cut. A6 end card: the green "Chairo" caption faded under the glass ~80 px left of the typed
  "Chairo" (a ~0.3 s double word). A7 "people appear behind the barber chair, that should not be the case."
- B v07: on "koji je haos čupav … ne može na red" Mirza should look fed-up/frustrated (not happy, no cheery hand-up), hand to
  his hair on "haos". C v12: hold the ĆEVABDŽINICA sign ≥ ~1.3 s readable before the whip. D CTA: add out-partying's
  "i dobij aplikaciju besplatno", same block, no stagger. E v08: chats must read instantly (face visible, bubble big and low,
  one grey ✓ clear, a white stripe over the ✓ for "no answer"). F music: the bed builds through the war, a breath at v09, a clean
  confident lift for the solution, an accent on the ćevabdžinica flip, a final hit on "Chairo" into the CTA.

**Changed (only these):**
- A1: `config.dBan2` = a ćevapi face on Dino's banner (ĆEVAPI · 10 kom · 8 KM, same banner style, middle line not struck);
  it flips 0.06 s after the sign starts flipping (world.js `banner()` takes a `{t,o,n}` B face).
- A2: the ten review cards fall off (drop 520 px + turn) in the whip back to Kenan's (c.whip5b), hidden 0.4 s later; the v06 wide is clean.
- A3: Dino's clipper is now a `.clipr` group with hidden `.tongs` beside it (world.js); on "otvori" (set12 + 0.1) the clipper goes, the tongs come.
- A4: Dino's clock = 13:05 like Kenan's through the war; 10:05 in v12 (the morning after Kenan's 10:00).
- A5: `mirzaH` (in bed) hidden from the v10 whip on; the v13 wide shows an empty bed.
- A6: the last caption ("Chairo") fades out in 0.1 s ending exactly when the glass starts (c.card); the typed "Chairo" starts 0.08 s later. No frame has both.
- A7: see "behind the chair" below.
- B: `fedUp()` face (half-lidded eyes, angry brows, frown) from "koji" to "koga" (the v2 happy + confused switches removed); a new
  `armHairR` pose (world.js: elbow out, the hand on the mop, top right, face clear) with a small frustrated scratch from "haos" to "ne može".
- C: v13 `gap` 0.05 → 1.0 (no voice sped up). The new sign + banner are fully on 1.33 s (real) before the whip to v13; the scene keeps
  playing (Dino grilling, the eaters eating, smoke, the slow push).
- D: `cta.chip` "i dobij aplikaciju besplatno" in out-partying's yellow pill (92 px, 42 px type) under "u komentar", inside the same
  block (#cc-qc): appears with everything else, fully on 0.54 s after the glass, held to the end. The block moved up 40 px to fit
  (chairo.app now at y 1300, all above the bottom 20 %).
- E: the chat phone now sits BESIDE Mirza at true size (scale 1.0, centre x 735, top ≈ y 640); the camera puts Mirza on the left third
  (M8 s 1.0) so his face reads all through v08. The sent bubble sits just above the input like a real chat, 23 px type; time + one grey
  ✓ (21 px) in a small clipped box; the white stripe sweeps over that box only (Dino on "Dini"+0.3, Kenan on "ništa"). Same cues as v2
  (Dino Barber on "Dini", Brko Barber on "tebi"), then the existing grill shot.
- F: `music.arc` in tools/build.mjs: the war in D minor on the same 112 BPM grid gets busier at every gag (v01 keys + pad, pulse from
  bar 2; v02 kick/snare/8th hats; v03 driving 8th bass + 16th hats; v04 off-beat stabs + a party arp; v05 four-on-the-floor + claps;
  v06 crashes + tom fills; v07–v08 snare pickups, a snare roll in the last bar); at v09 a two-beat breath (no drums, a pad + held bass + one
  bell: never silent); then a clean F-major groove with a bell hook to "Chairo"; a quick bell run up when Dino's sign flips; on "Chairo" a
  kick + crash + held chord + bells, a light hat/keys pulse under the CTA. Voice duck unchanged (−7 dB). No new sfx.

**Behind the chair (A7), scanned every 0.25 s on v2-final and v3:**
- Found + fixed: Dino at x DX+500 from the v06 wide to the v08 grill cut stood half behind his own chair front (z 18 over his z 13):
  visible in the v06 wide, "pjeva", the "šiša" close-up, the v07 street shot (right edge) and behind the v08 phone. Now DX+560 (clear of
  the chair), p4 → DX+660, p3 → DX+1000, p1/p2 cast x +40 (2660/2780) so the bench row keeps its spacing.
- Checked, no change: every seated client (v10–v13) sits between the back (z 14) and the front (z 18) as in ne-dodje; v12 p2/p3 sit at the
  table after the chair has slid away; the inspector (v05) and Mirza (v07 walk) pass in FRONT of the chairs (z 30/36).
- Left as is (template stance, flag for the owner): each barber at his own station (Kenan x 862, Dino x 2165 in v01–v05) has ~20 px of his
  right arm behind his chair back's left edge, exactly like ne-dodje / od-kupatila.

**Measured:** film 43.13 s (story 44.19 s at speed 1.025; +0.95 s from C), −14.0 LUFS, TP −1.4 dBTP; `npm run check` 0 errors (warnings
as v2: short one-word captions in the fast lines, small texture text). Music RMS per 0.5 s: war −31 → −27 dB rising, breath −35, lift −30,
no hole anywhere (last 1 s = the template fade). Snapshots: 14.6 / 16.6 (cards gone) · 18.45 / 19.6 (Dino clear of the chair) · 20.95 / 21.25
(fed-up, hand on hair) · 23.3–24.4 + zooms of the ✓ stripe · 25.9 · 36.8 / 37.3 / 38.2 (banner, tongs, clock) · 39.95 / 40.35 (empty bed) ·
40.45 / 40.6 (no double word) · 41.2 / 43.0 (CTA with chip). Whole final scanned at 4 fps: no empty frames, no double word, nobody behind a chair.

**Not verified:** the music is not listened to by a human (only measured); stand-in TTS as before; the 1.0 s pause before "Čestitam" has
not been heard in context (it is music + the grilling scene, no voice).

**Weakest shot:** v08: the chat screen is still mostly dark above the low bubble (a real empty chat); it reads, but is plain.

## v4 · 2026-12-08 · renders/v4-final.mp4 (42.6 s, −14.1 LUFS, TP −1.3)
- Owner's notes: "its too big of a gap after 'bolje da otvori cevabdzinicu' it should be at least half shorter"; asked for ElevenLabs text, separate lines for pronunciation.
- Changed: v13 gap 1.0 → 0.45 s (sign readable ~0.8 s). `snimak/tts/PROMPTS.md` = one full take + pronunciation pickups p03/p04/p07/p08/p12/p13.
- Measured: check 0 errors; last 7 s scanned at 2 fps, sign flip + CTA clean.
- Not verified: not listened to; voice still stand-in.

## v6 · 2026-12-08 · renders/v6-final.mp4 (46.4 s, −14.1 LUFS, TP −1.4) · glitch fix only
- Note (orchestrator): one frame at 8.47 s (frame 254) in v5 shows a solid dark-grey box (~x 70–610, y 1090–1400) on the sidewalk in the whip to
  Kenan's grill (whip3b). No creative changes asked.
- Cause: not the composition. A hyperframes snapshot at 8.467 s is clean, a 8.2–8.8 s segment render is clean, and a second full render with
  the same build put the same kind of box at a DIFFERENT frame (5.633 s, the whip2 landing at Kenan's) and none at 8.47 s. It is a random
  tile/raster corruption in Chrome's hardware-GPU (ANGLE/Metal) capture, while the 7 px blur on #cam is easing out of a whip. The cue timing
  is not involved. The "vertical seam" in the frame before is not a seam: frame 252 is a normal mid-whip frame (Kenan's shop left, Dino's right,
  the real street layout); the 4-up tile sheet made it look like one.
- Fix: `npm run render` now passes `--no-browser-gpu` (package.json): deterministic SwiftShader capture. Nothing in config.js / film.js changed;
  `npm run build` regenerated the same timing.
- Measured: check 0 errors. v6 vs a separate software render: identical. v6 vs v5: only frame 254 differs (the box gone) + one 60 px block at
  43.8 s (avg diff 6/255: the glass blur sampled slightly differently on SwiftShader, not visible). v6 vs the 2nd hardware render: only frame 169
  (their box) + the same 43.8 s block. Whole film scanned frame by frame for one-frame outliers (block luminance vs both neighbours); every
  hit cluster (whips, pops, bar moves, phone in/out, poofs, cuts) looked at frame by frame: all deliberate motion, no other glitch.
- Not verified: not listened to (audio identical to v5's mix path).

## v7 · 2026-12-08 · renders/v7.mp4 → renders/v7-final.mp4 · owner's three layering notes only
**Owner's notes on v6 (verbatim-ish):**
1. "'raja jede' scene around 00:19: the plates moving in the hands of people are always going behind their body; plates and
   coffees can't be noticed because they go behind them."
2. Barber behind the barber chair (screenshots): Kenan at his station with his right arm/hand hidden behind the green chair's
   back edge; Dino the same with his arm raised, his body behind his red chair's back. "Nobody should ever be behind a barber chair."
3. "This random guy is on top of the sign, looks weird" (k2, teal shirt with a plate, standing behind the ĆEVAPI GRATIS grill
   board in v07, next to Mirza and p6).

**Built:**
- 1: `hold()` (film.js) now moves the holder's right arm (prop inside it) into a wrapper drawn AFTER the torso/apron/belt
  (`armsDownF`, before the phone pose); `K.phonePose` is wrapped so that wrapper hides with `armsDown` (Kenan v05). Same motion,
  only the layer order. On the couch (v06 "jede") and the bench ("pjeva") the plates were also hidden by the right-hand
  NEIGHBOUR: z now falls left → right (sage 23, insp 22, edin 21, red 20, k1 19; p1 17, p2 16, p3 15). v12: the ćevabdžinica
  table hid both customers' held plates → the table stands 55 px lower/forward (`#dTable` y 55), plates above its top.
  Kenan's v03 plate over the grill: Kenan z 37 in that shot.
- 2: Kenan's station x 862 → 780 (`KENX` in film.js, cast in config.js; his chair front starts at 861), Dino's 2165 → 2085
  (his chair front starts at 2170); both z 13 → 19 (over the chair front's 18) so a gesturing / cutting hand is in front of the
  chair, never under it (Dino's −40° point at the coffee in v03 had the clipper under his chair seat). The "!" over Kenan (v05)
  follows him. Opening curves untouched (only x/z).
- 3: v07: k2 1500 → 1690 (right of the grill, its edge is 1616); c1 (the same teal eater at 1720) steps out from v07 (would
  stand inside k2) and stays out in v08; p6 DX+120 → DX+160; Mirza's moves keep their shape on the shorter street: walk in to
  1875, bump left to 1840 (k2), back 1870, bump right 1915 (p6), back 1905, "?" at 1905; M8/M8b wx +25 so Mirza stays on the
  same left third. v08 GR: Dino 1540 (behind the grill board) → 1700 beside it. v03: Kenan 1530 (behind the grill) → 1300
  beside it, the plate held up over the grill. KAFA GRATIS: the bench singers sat behind it in v06 (board over their legs) →
  in v06 the table stands left of Dino's chair (DX…DX+260, clear of everyone, seen in the wide and "šiša"), v07–v11 it waits
  off-shot at DX+1500 (p1/p2 sat behind it again at the right edge of the v08 phone shot), back in its v03 place for the v12 poof.
- `_template-ulica/STYLE.md` §12: one line (held props in front; nobody behind a barber chair or overlapping a sign).

**Measured:** check 0 errors (78 warnings, as v6: short one-word captions, small texture text). Snapshots looked at (zoomed):
1.5 (Kenan clear of the chair) · 3.4 / 4.78 / 7.9 (Dino clear, raised arm, clipper over the chair) · 6.63 · 8.0 (coffee
guests' cups) · 9.17 / 9.4 (Kenan beside the grill, plate over it; c1's plate) · 12.2 / 13.85 / 16.49 · 17.56 (wide) ·
19.02 / 19.32 (every plate in front through the swing) · 19.8 (every cup on the bench) · 20.4 / 21.07 (table by Dino's
chair) · 22.05–24.5 (k2 clear of the board, Mirza's bumps) · 25.4 (M8) · 27.7 (GR: Dino beside the grill) · 32.7 / 34.15
(Kenan cutting in front of the cape) · 38.95–40.0 (v12 plates above the table) · 41.0 / 43.2 (v13).

**Not verified:** not listened to (audio path unchanged from v6).

**Weakest shot:** v07: with k2 now beside the grill the street between the grill and Dino's chair is narrower, so Mirza's two
bumps are short lunges (35 / 45 px) and he stands close to p6 the whole line; reads, but less of a "walk to each door".

## v8 · 2026-12-08 · renders/v8-final.mp4 (46.4 s)
- Owner's note: "the voice over doesn't at all match the subtitles towards the end, like last 10 s".
- Cause: local Whisper word times on the owner's take were early: v11 up to ~0.5 s ("Bez ćevapa" both clamped onto the line start, the rest early), v12 ~0.2 s, v13 "upravo" ~0.2 s, v10 "Adnan" ~0.2 s. The audio was placed correctly; only captions (and word cues) were early.
- Fix: v10–v13 .json word times set from the audio pauses (originals kept as *.whisper.json). Checked every phrase start against the vo.wav loudness: no caption more than 0.12 s ahead of the voice.
- Not changed: audio, picture, line placement. Word cues on v11/v12 (flip11, sign12) move later with the words.

## v9 · 2026-12-08 · renders/v9-final.mp4 (46.4 s)
- Owner's note: "on the last 'a dino...' it's still too fast, it shows all words until the narrator even finishes like 3".
- Cause: in v8 I read v12's quiet start (0.10–0.35 s, the tail of v11 "cijeni" spilling into the file) as "A Dino", so v12 captions ran ~0.6–0.9 s early. Real: "A Dino?" 0.75–1.27, then "Njemu je bolje da otvori ćevabdžinicu" fast in 1.60–3.05.
- Fix: v11, v12, v13 word times read from spectrograms (v12 cross-checked with Whisper large-v3: within ~0.1 s on da/otvori/ćevabdžinicu). Originals in *.whisper.json.

## v10 · 2026-12-08 · renders/v10-final.mp4 (46.6 s)
- Owner's note: "wtf happened at the end, 'njemu je bolje da otvori ćevab' where is the remaining 'džinicu'".
- Cause: (1) split-take cut v12|v13 at 44.049 s in full.mp3 at −31 dB, i.e. inside "-cu" (0.22 s of speech lost); (2) the music's next groove bar and the flip's bell run landed on the word's quiet tail (music ≈ voice level there).
- Fix: v12.mp3 re-cut from full.mp3 41.000–44.400 (old file kept as v12-cut-short.mp3), last word end 3.27 s; the bell run now starts after v12 ends (tools/build.mjs tRun); new `line.duck` option, v12 duck −16 dB (music 8–12 dB under the tail). Film 46.6 s (+0.22 s).
