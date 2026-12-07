# Chairo — "Čekat ću ja tebe" · review log

<!-- One section per round (STYLE.md §11): the owner's notes verbatim, what changed, what was measured, what was NOT
     heard/verified, the weakest shot. Every internal re-render gets its own number. -->

## Round 1 · 2026-12-07 · deliver renders/v2-final.mp4 (Telegram copy: renders/v2-tg.mp4) · internal renders v1, v2

**Your notes:**
- (brief from the orchestrator: "create me the best video… no mistake"; build straight from NARACIJA.md, no questions)

**Built:**
- The whole film from NARACIJA.md v01–v14, script wording unchanged. Only respelling: v14 is spoken "…napravio Čero."
  (`line.speak`); the caption still says Chairo.
- world.js: Amel's station (chair x 670, smaller arched mirror 262 wide, counter, own pendant lamp), training head, counter
  phone, pose layers (ear/chin/crossed arms/phone out/thumb up/card), props (photo tiles, hearts, message bubbles, business
  cards, ring waves, held cape). build.mjs: `line.speak`, recorded-music `in`/`fadeIn`/`fadeOut`.
- App beat = the real Screens flow with next-time pills + white stripe on Amel's pill; Senad: Kenan "Sutra u 18:30" → Amel
  "Danas u 15:00" → Fade 30 min 15 KM → Danas 15:00 → "Zakaži · 15 KM" → Zakazano; Amel's lock screen gets "Novi termin"
  `Senad: Fade, pet 23.10. u 15:00`; Edin's carousel: Kenan "Danas u 16:00", Amel "Sutra u 11:00" → picks Amel.
- v1 → v2 fixes (from my own snapshot/render review):
  - v11/v12 camera: at wx 330 the price board sat right under the captions (check: 4 `content_overlap` errors). S11 now
    wx 740 (Senad left, Amel bored mid, Kenan cutting right); v12 follows Senad into Amel's chair (S12 s 1.1 wx 930), so his
    sit, the cape and Amel's cut play left of the phone instead of behind it. The v12 pan lost its blur (short move now).
  - The phone showed Edin's screen over the shop during the whip back: it now drops 0.12 s before the whip lands (`c.go`).
  - v1 froze 0.47 s on the final wide and held still under the end card: one slow push now runs from the sign flip to the
    last frame.

**Decisions you may disagree with:**
- Three clients on a 3-seat couch (Adnan, Senad, Edin) + c1 in Kenan's chair, not four: two stations + couch only fit left
  of Kenan's fixed chair if the couch shrinks to 426 px. The price board moved to x 252, the clock to the far left.
- The training head sits in Amel's chair in v03 and pops out at v04 so Amel can sit in his own empty chair (chin on fist,
  slump, sway). No chair spin.
- The phone stays up from v11 to the v14 whip: Senad's flow → (camera follows Senad) the same phone becomes Amel's lock
  screen with the push → (whip) Edin's flow. One phone, three owners; it keeps the push readable ≥ 1.0 s and lands the whip
  home on "Edin".
- At the end the couch is empty (Adnan and Edin are hidden while the camera is at the house): "nobody waits", and Edin is
  not on screen twice.
- Amel's app portrait uses the existing LOOKS entry "short".
- Music: `in: 0`; the brief said the file opens with ~0.5 s at −38 dB, I measured no quiet intro, so nothing is skipped.
- Every red/gold icon (including shop and Amel) turns green in v12 (template end-state).

**Measured:**
- `npm run check`: 0 errors. Warnings left are style-inherent: 52 `line_unread` (one-word captions), `outside_safe_zone`
  for world signage / app UI / end card, 1 `text_below_floor` (price-board rows, texture).
- Length 30.30 s (story 31.06 s ÷ 1.025). Final: −14.1 LUFS, true peak −1.5 dBTP.
- Voice vs music on the stems (50 ms windows where voice > −35 dBFS): voice −21.3 dB RMS, music −42.5 dB → music 21.2 dB
  under the voice (target 20–23). Voice peak −4.9 dBFS, all sfx together peak −10.0 dBFS.
- Speech gaps: silencedetect −30 dB / 0.18 s on vo.wav finds no gap inside the speech (only the tail after 26.42 s real).
- Holds: freezedetect (n 0.0008, ≥ 0.3 s) on v2 finds none (v1 had 0.47 s + 0.63 s + end hold).
- Flashes: luminance-jump scan (YAVG Δ > 12 between frames) finds only the end card sliding in.
- Pronunciation: local Parakeet (`hyperframes transcribe --engine parakeet --language hr`; Scribe had 0 credits, Whisper
  unavailable) heard the full take; "Chairo" comes out as "cero" (= Čero). It missed "je li" in v10, but the TTS word
  boundaries show both words spoken (je 17.82, li 17.93 s story).
- Snapshots of every beat (snaps/r1, r2, r3) and 0.5 s contact sheets of v1 and the v2 ending (snaps/v1, snaps/v2) read by eye:
  phone 0.92, centred, top ≈ 857; lock clock centred; push at true scale; bar at the top while the phone is up, out of
  the bottom 20 %; station does not overlap couch, clock or board.

**Not verified:**
- Nothing was listened to; sound is measured only (levels, gaps, transcription). The music's feel under this story is unheard.
- The push text ("Senad: Fade, pet 23.10. u 15:00") is iOS true scale on a 0.92 phone: small at 720p by design.
- Not every frame was inspected at full size; the 0.5 s sheets are small.

**Weakest shot:**
- v05 "Sljedeći ide kod Amela": the held cape reads as a white cone next to Amel more than a cape in his hands. Runner-up:
  v12 Senad's walk to Amel's chair is fast (~0.5 s across ~400 px), it reads as a hop.

## Round 2 · 2026-12-07 · deliver renders/v4-final.mp4 (Telegram copy: renders/v4-tg.mp4) · internal renders v3, v4

**Your notes** (four shots, change nothing else):
1. v05/v06 cape: "drawn as a tall white cone standing on the floor next to him… reads as a strange white cone, not a cape."
2. v08 hearts: "appear in front of the clients' mouths and read as red lips/tongues."
3. v03 training head: "a bodiless head floating at head height in Amel's chair… reads like a cut-off head."
4. v12 Senad's walk: "takes about 0.5 s and looks like a hop."

**Changed** (world.js drawings, film.js beats, one cue; script, music, sfx, cue block 1, squeeze, speed, phone/app, bar,
captions and end untouched; mix.wav is byte-identical to v2):
1. Cape: `World.capeHold` is now a cloth held open in both hands, arms out at chest height, wider than Amel, hanging in
   front of him to his knees (#F7F7F3, folds #ECECE5, rolled top edge #E8E8E0, no outline). His own arms hide while he
   holds it; hands and cloth are one parametric shape (`World.capeShape`) baked frame by frame. It opens on "kod", flutters
   (skew ±3°); on "tebe" (v06) his arms sink to his sides and the cloth hangs slack between his hands, hem above his shoes.
   Amel stands in front of his chair while he holds it (z 19), back to z 13 when the cape goes on the cut to v07.
2. Hearts: each like pops on the client's phone screen (chest), and its heart rises from behind his head (one z under
   him), drifts and fades ~65–90 px above his hair. Nothing red crosses a face.
3. Training head: on a barber's tripod in front of Amel's chair: grey pole, height clamp, clamp collar at the neck, tripod
   legs on the floor; skin paler/greyer (#E3D6CC). Same head place, same mop → fade + sparkle on "Možda". It grows from
   its feet on "Amela" (v02) and the head and stand go together on "Ali" (v04), so Amel still slumps in his own chair.
4. Senad: new cue `stand12 = L.w("v12", "Ko")` (was done + 0.12). He stands on "Ko" (still tapping Zakaži), then the
   style's walk: `K.stride` + one power2.inOut x move from the couch to Amel's chair (0.79 s story, 5 steps), goes between
   the chair halves once past Edin, sits at the same moment as before (sit12 − 0.1, on "uzme"), the cape drops as before.

**v3 → v4 (my own review):** v3's frame-diff showed Senad's seated body 0.3–0.5 px to the right of v2 for the rest
of the film. `K.stride` re-applies svgOrigin while the torso is tilted, and GSAP's smooth-origin compensation left an offset.
In v4 the offset is zeroed once the stride settles (svgOrigin + smoothOrigin:false). kit.js is unchanged.

**Measured:**
- `npm run check`: 0 errors; the same warning set as round 1 (52 line_unread, 42 outside_safe_zone, 1 text_below_floor,
  1 container_overflow on the facade, 1 caption/CIJENE content_overlap at v06).
- Frame-diff v4 vs v2, all 910 frames (|difference| per pixel, 0–255, Y/U/V). Fix windows (real time): head 3.27–5.96,
  cape 8.41–11.09, hearts 12.74–14.13, Senad 20.87–22.12. Outside them: max per second 40–63, worst per-frame mean 0.43.
  Noise floor = v2.mp4 against a re-render of the reconstructed v2 sources: max per second 41–65 (spikes 163 at 15 s),
  per-frame mean up to 0.44 (1.64 once at 24 s). So everything outside the windows is within render noise. Against that
  same-session control, the only frames with mean diff > 0.6 are 5.77–5.90, 8.57–10.97 and 20.90–21.90 (all inside).
- Length 30.30 s, final −14.1 LUFS, true peak −1.5 dBTP; final's audio stream MD5 = v2-final's.
- freezedetect (n 0.0008, ≥ 0.3 s) on v4: no holds.
- Snapshots of every fixed moment (snaps/r2-fix, r2-cape, r2-walk) and 0.1 s contact sheets of the four windows from
  v4 (snaps/v4/sheet-*.png), read by eye.

**Not verified:**
- Nothing listened to (the audio is byte-identical to v2's, so there is no new sound to hear).
- The mannequin also changes in v02 (it pops in on "Amela" at 3.28 s, outside the named v03 window): it grows from its tripod
  feet now (was from its pole bottom). That is unavoidable because it is the same prop.
- Amel's clipper strokes in v03 are unchanged: the clipper moves at chest level behind the chair, not at the mannequin's
  head (same in v2). I kept the motion as asked and did not move it up to the head.
- The middle of Senad's walk passes behind the phone (screen-space, as in v2): his upper body stays visible above it,
  his legs only in the first half. The heart's first frame rising out of the hair shows a red sliver on top of Adnan's head
  for ~1 frame (on the hair, never the face).

**Weakest shot:**
- v06 droop: the slack cloth hanging at his thighs reads as drooped, but at phone size it can look a little like an apron.
  Runner-up: Senad's walk is brisk (≈ 400 px in 0.77 s real).

## Round 3 (2026-12-07, orchestrator's own review of v4 → v5)

**Note (orchestrator, not the owner):** in v03 "Dobar je. Možda i bolji od tebe." Amel never visibly cuts: the shared low
stroke swing (−10…−48°) put his arm behind the training head (z 19) and his chair back, so he seemed to cut air in the one
beat that sells his skill.

**Changed (lib/film.js, v03 only):** the clipper flip now lands with the arm raised (−158°), Amel is brought in front of the
training head for the strokes (zIndex 20 from `flip3`, back to 13 at `fade3 + 0.3`), and the strokes run −158 ↔ −170° (the
clipper up the side of the head, ≈ 0.12 s per half-stroke) until the fade lands, then the arm eases down (0.2 s). Nothing
else touched. Snapshots at 3.95 / 4.05 / 4.24 / 4.34 / 4.47 / 4.75 s checked: the clipper sits on the side of the head,
the mop → fade + sparkle unchanged.

**Also re-checked by eye on v4 (full-size frames):** the four round-2 fixes (cape held in both hands, hearts above the
heads, mannequin on its tripod, Senad's walk), every phone screen (1/3 → 2/3 → 3/3, "Zakazano" flow copy, "Novi termin /
Senad: Fade, pet 23.10. u 15:00", Edin's carousel Kenan "Danas u 16:00" → Amel "Sutra u 11:00"), the end card. App copy
checked against dizajn.html ("Kod koga ćeš?" is real copy).

**Music licence:** Epidemic Sound "Musical, Loop, Jazz, Fast, Funky, Trumpet, Rhodes" (id 057b18f4-49c2-4e2f-8a4e-6b05797888b3),
downloaded 2026-12-07 via the Higgsfield connector for this video → `source/music-jazz-funky-trumpet.mp3` / `source/music.wav`.
