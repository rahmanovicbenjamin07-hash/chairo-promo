# Sjedi · REVIEW

## Round 1 (2026-12-24) · renders/v5-final.mp4 · 35.33 s, 1080×1920, 30 fps, no music, free edge-tts
v1 = first full render. v2 = one cape instead of two at 17:00, hands off faces. v3 = Kenan's ear out of the stroke shot, bench push a little wider. v4 = every raised arm now swings out and up by its angles (wave-off, hand over the strip, "Ja sam na redu", "Bježi!", "Zakazao sam!"), no elbow flips. v5 = Edin stays longer with his hand out to the taken chair (+0.3 s).
All rendered with `--no-browser-gpu`. Contact sheet, 2 fps: `snaps/v5-contact.jpg`. Every cut, 3 frames each side: `snaps/v5-cuts.jpg`. Current key stills: `snaps/key/` (the numbered stills directly in `snaps/` are from stage 1).

**The 8 fixes from the stage 1 review**
1. Bench at the start: both heads tilted into the palm, fingers together over the strip, elbows low, torsos slumped. No strip shows until the hands drop.
2. Cameras closer: floor under the feet about 8–13 % of the height, or feet cropped. The widest two (the bench at the start and the waves) are at about 12 %.
3. Frame 0: Tarik 1.5× in front, both hands free and whole, nothing cut on the left.
4. Waves: each man's hands on his own shirt, Edin's to the side, Haris whole, closer camera.
5. "Izvoli." is two shots: Kenan and the empty chair, then Haris walks past Edin and sits. Edin stays about 0.6 s with his hand out, turns back, drops onto the bench.
6. Kenan to camera: tight two-shot with Haris in the chair, bench dropped.
7. Phones: one per man. Tarik's rises beside his head in one move with the camera, whole in frame.
8. "Bježi!": Dino leads; the other two are 10 dB lower, 0.06 and 0.05 s later. l3 and l8 slowed.

**Measured on v5-final**
- −14.3 LUFS, true peak −1.5 dBTP, LRA 3.9 LU. `npm run check`: 0 errors, 1 warning (dead_stretch: the checker does not see the drawn world; same as auto-u-salonu).
- Silence (under −45 dB): 21.37–21.90 and 22.09–22.36 s, the planned freeze after "Zakazao sam!", with the blink sound between them. None elsewhere.
- Quiet between replies: 0.00–0.15 s; l20 → CTA 0.29. Planned beats: l6→l7 4.03 (strip, face, girl), l7→l8 0.51, l8→l9 1.22, l15→l16 1.40, l16→l17 1.74, l18→l19 0.85, l19→l20 1.76.
- Voice over sounds, per line (dB, RMS): l1 10, l2 16, l3 22, l4 25, l5 25, l6 20, l7 24, l8 15, l9 9, l10 12, l11 14, l12 14, l13 18, l14 14, l15 16, l16 13, l17 20, l18 26, l19 26, l20 27, CTA 27. Tightest: l9 "Hvala, majstore!" and l1.
- Whisper large-v3 on the final mix: every line there and in order. Off: "Fade" → "Fejde", l8 "krenuo" → "krenu" (right when cut out alone), "Chairu" → "čeiru" (as spoken).
- Cuts: every planned cut is one clean jump, no leftover frames.
- Looked at on the render: v5 at 5 fps from 19 s on, v4 at 5 fps for the whole film (the first 19 s of v5 are identical to it), all cuts, and single frames of most shots at 480 px or larger.

**Sounds** (licence page read for each; all CC0 1.0, `https://freesound.org/s/<id>/`)
| id | sound (author) | used for |
|---|---|---|
| 494565 | Shop door bell (775noise) | door bells |
| 725396 | A wooden door being opened and closed (serøutōnin--deprivəd) | door open / close (source per ovo-niste-vi REVIEW) |
| 565716 | Footsteps Walking On Wooden Floor Medium Pace (ralph.whitehead) | steps |
| 546372 | Hair clipper machine (PanosA) | clipper, idle |
| 662311 | Electric Hair Clipper, being used (ARodLRU2018) | the strip, 0.88 speed |
| 877305 | Small Toggle Switch (loganzsound) | clipper off |
| 734550 | Leather - Fraternal pats (Vrymaa) | hands on skin and laps |
| 844390 | Cloth flaps (Maraboop) | falling hair, waving, cape (cape source per platio-na-maturi REVIEW) |
| 565973 | Female laugh (short) (thedialogueproject) | the girl |
| 454378 | wood creak… park bench (kyles) | bench |
| 804959 | squeaking of rotating desk chair (MeanRaccoon) | barber chair |
| 668355 | single-tick (DeltaCode) | clock |
| 578325 | Blink 01 (nomiqbomi) | blink |
| 476804 | Clothing: Rustling 2 (Phone out of Pocket) (Sheyvan) | phones |
| 718692 | small switch flick (ccovi) | tap |
| 727878 | city street, calm traffic (AlexanderChe) | street |
| 860933 | Room Tone Small Apartment (artemditkovsky) | room |

`haptic.wav` is synthesised in this repo (chairo-307/tools/build-sfx.mjs).
Removed from this film because the source is unknown or not CC0: door-bell.mp3, thud.wav, scrape.wav, tick.wav, click-soft.mp3, clipper-on.wav, shop-ambience.mp3, dl/laugh.mp3 (tags point to Epidemic Sound, per vrati-reket REVIEW). **The same files are still in other films.**

**Not verified**
- Nobody has listened to it. All sound claims are measurements and Whisper.
- Stand-in voices: two edge voices at different pitches play six men, so some may sound alike.
- Booking one hour ahead (17:01 for 18:00) depends on the shop's notice setting (NARACIJA note).

**Weakest shots**
- Waves (17.0–18.3 s): still the widest shot, four men and their hands in 1.3 s.
- End of the stroke (7.4 s): Kenan's arm is long.
- "Eto. Sjedi." (11–11.9 s): the clipper points across Tarik's chest.
- Bench at the start (1.2–2.2 s): Edin's hand covers part of his eye.
- The wall clock and the BRKO sign are partly cut in some two-shots.

**Differs from NARACIJA / SPEC**
- "Ima i lakši način…": the bench is not in the shot, so the three hands going to three strips are not seen.
- "Izvoli.": the chair turning is heard, not seen.
- Kenan does not touch Tarik's chin (stage 1 decision).

## Round 2 (2026-12-24) · renders/v7-final.mp4 · 34.93 s (orchestrator's six notes on v5; v6 = first pass, v7 = own fixes)
Contact sheet, 2 fps: `snaps/v7-contact.jpg` · every cut, 3 frames each side: `snaps/v7-cuts.jpg` · key stills re-shot in `snaps/key/`.

**What changed**
1. **Leaving is visible.** l3: Tarik stands by the handle, waves the bench off with his left hand, the same hand takes the handle on "kod", the door starts to open on "drugog" (3.36 s). "Čekaj." cuts to him with the door ajar and his hand on it (3.76–4.06); he lets go, it is shut at 4.38, long before l5. l13: Haris takes the edge of the open door, steps back over the threshold and pulls it with him (18.6–19.2). "Čekaj." finds him outside with the door in his hand; he comes back in by 19.77.
2. **Haris is his own man:** copper hair parted in the middle, lighter skin, in every shot. App screens untouched.
3. **The walk to the chair:** Edin alone 23.33–23.67, hand out, hopeful, the strip in front of the wallpaper. Haris crosses in one go: the heads overlap for 7 frames (0.23 s). Then Edin's face falls, his hand goes limp, he turns.
4. **Kenan stays:** right of the chair, both hands on the open cape. The shot is wider (k 2.5 → 2.25).
5. **Sound:** the strip clipper is 4.2 dB louder in the mix, its first 0.15 s 4.8 dB louder. "Zakazano" already had a haptic (tap + 0.14 s); it stands about 18 dB over the room, left as it was.
6. **"Zakazano"** is 0.5 s shorter: Kenan speaks 0.90 s after the tap (was 1.40).

Came with it: soft door, bell and steps under the two new door moves (files already in the list above); l17 starts 0.1 s later so Edin's reaction fits; Tarik and Haris look startled at "Čekaj.", not smiling; the "Čekaj." cameras start further left on the door.

**Measured on v7-final**
- −14.3 LUFS, true peak −1.5 dBTP, LRA 3.7 LU. `npm run check`: 0 errors, 1 warning (dead_stretch, as before).
- Strip clipper −11.9 dB RMS, voices around it −13.7 to −14.5 (same measure, mono downmix). In v5: −16.1 against −13.4 to −14.2.
- Line times (s): l1 0.10–0.81 · l2 0.83–2.21 · l3 2.24–3.76 · l4 3.78–5.26 · l5 5.29–5.78 · l6 5.80–6.72 · l7 10.67–11.87 · l8 12.27–13.99 · l9 15.11–16.18 · l10 16.18–17.05 · l11 17.09–17.72 · l12 17.72–18.27 · l13 18.34–19.22 · l14 19.24–20.65 · l15 20.65–21.36 · l16 22.66–23.30 · l17 25.02–26.06 · l18 26.09–27.18 · l19 27.96–28.95 · l20 30.07–32.07 · CTA 32.27–33.98. l1–l16 as in v5, l17–l19 +0.10, l20 on −0.40.
- Quiet between replies 0.00–0.15 s, l20 → CTA 0.29. Planned beats: l6→l7 4.03, l7→l8 0.51, l8→l9 1.22, l15→l16 1.40, l16→l17 1.84, l18→l19 0.85, l19→l20 1.26.
- Voice over sounds (dB): l1 10, l2 16, l3 19 (was 22), l4 19 (was 25), l5 25, l6 20, l7 24, l8 15, l9 9, l10 12, l11 14, l12 14, l13 17 (was 18), l14 14, l15 16, l16 13, l17 20, l18 26, l19 26, l20 27, CTA 27.
- Silence only in the planned freeze: 21.37–21.90 and 22.09–22.36.
- Whisper large-v3: every line there and in order; only "Fade" → "Fejde" and "Chairu" → "čeiru".
- Against v5, frame by frame: the picture differs only at 2.23–4.67 (l3/l4), 17.00–22.37 (Haris, l13/l14), 23.33–25.00 (the walk), and 26.07–27.20 and 30.00–34.90 (Haris in the chair).
- Looked at on the render: both exits, the crossing and their cuts at 15 fps, the crossing again at 30 fps, all cuts, the whole film at 2 fps.

**Not verified:** nobody has listened to it; the rest as in round 1.

**Weakest now**
- Haris crosses very fast (about 0.3 s from the frame edge to the chair); Edin's strip is hidden behind him for about 4 frames.
- Kenan is left of the chair in "Izvoli." and right of it one cut later; only a short step into place suggests that he walked round.
- "Čekaj." to Tarik: Kenan is half cut by the right edge for the first 0.3 s.
- From round 1: the waves shot, the long arm at the end of the stroke, the clipper across Tarik's chest at "Eto. Sjedi."

## Round 3 (2026-12-24) · renders/v11-final.mp4 · 30.03 s (owner's two notes on v7; v8 = first picture pass, v9 = first with the new sound, v10 = clipper hand and balance fixed, v11 = phone held longer)
Contact sheet, 2 fps: `snaps/v11-contact.jpg` · stroke to l8, 10 fps: `snaps/v11-halo.jpg` · every cut, 3 frames each side: `snaps/v11-cuts.jpg` · key stills re-shot in `snaps/key/`.

**Note 1: "HALO?!"**
- l6b starts 0.08 s before the stroke ends. He jerks away from the clipper, red face, wide eyes, big mouth, the hand slaps onto the strip; bubble 1.62× the normal size. The silent face beat is gone.
- He runs: legs with knees and feet on the floor, arms pumping, body leaning. Door ripped open in 0.15 s, then a straight cut to the street in front of the shop (new set: brick front, BRKO BARBER sign, shop window). The camera goes with him.
- The girl: eyes up to the strip, open laugh, bent over, points at his head, then holds her belly. He stops dead, goes red, covers it, spins round and runs.
- Back in behind the same door, SLAM, door swings back once, the picture shakes for 0.3 s. "Eto. Sjedi.": furious Tarik, calm Kenan, clipper low by his side.
- He stomps past Edin, throws himself down, arms crossed; bench jolts, both neighbours bounce, hands come off. At the reveal the red and the brows go and the arms drop.
- End of the stroke: Kenan stands closer (just out of frame), so the arm that shows is a real length.

**Note 2a: tempo** 34.93 → 30.03 s with the new beat (about 2.4 s of action) in it. Voices 3–6 % faster (rate only), except "Bježi!" and the CTA as before.
Line times (s): l1 0.10–0.78 · l2 0.75–2.07 · l3 2.04–3.50 · l4 3.47–4.89 · l5 4.83–5.30 · l6 5.28–6.16 · l6b 6.92–7.60 · l7 9.87–11.03 · l8 10.99–12.64 · l9 13.36–14.40 · l10 14.35–15.18 · l11 15.13–15.74 · l12 15.66–16.21 · l13 16.18–17.02 · l14 16.97–18.32 · l15 18.32–19.02 · l16 19.94–20.55 · l17 21.45–22.45 · l18 22.42–23.46 · l19 23.44–24.39 · l20 25.49–27.40 · CTA 27.36–29.07.
Measured quiet in the voice track: 0.00–0.08 between ordinary replies. Longer on purpose: l6→l6b 0.84 (the stroke) · l6b→l7 2.38 (run, girl, slam) · l8→l9 0.82 (v7 1.22; strips held 0.58 after the line, then the clock) · l15→l16 1.03 (freeze; the picture freeze itself 0.80; v7 1.40) · l16→l17 1.01 (Edin and the chair; v7 1.84) · l19→l20 1.22 (phone; v7 1.26).
Phone at full size 23.79–25.79 = 2.0 s, tap 24.49, "Zakazano" 1.2 s. l17 and l20 start 0.24 / 0.30 s before their cut, so the voice leads the picture.

**Note 2b: sound** (no music of any kind)
1. Living shop: real hair salon + quiet murmur + room + street, on its own bus that is never ducked. Thinner when Haris is in danger, back after "Izvoli." Street loud only while the door is open or we are outside.
2. Clipper: click + motor on both "Čekaj."; the second time it comes closer (+12 dB, 16 % higher) until it is cut dead on "sam". The bite is the loudest effect over 0.4 s.
3. Every action has its own sound with its tail (cue list in `episodes/sjedi.js`).

Measured on v11-final: −14.3 LUFS, true peak −1.6 dBTP, LRA about 4.4 LU.
- Quiet floor in the gaps (10th percentile of 50 ms frames, cut "sam" left out): −28.4 dB, v7 −35.7. Median of the gap frames −17.1, v7 −28.0.
- Voice over effects + bed (dB, frames where the voice sounds): l1 9 · l2 14 · l3 15 · l4 13 · l5 14 · l6 16 · l6b 15 · l7 11 · l8 11 · l9 11 · l10 14 · l11 13 · l12 14 · l13 10 · l14 12 · l15 12 · l16 12 · l17 12 · l18 16 · l19 13 · l20 15 · CTA 16. Over the whole line, pauses inside it included, two are under 8: l8 6 (the bench crash falls into the pause after "I ti") and l15 7 (the clipper right at his head).
- Whisper large-v3 on the final mix: every line there and in order, "Halo" included; only "Fade" → "Fejde" and "Chairu" → "čeiru". Cut out alone, "HALO?!" is heard as "Hvala".
- `npm run check`: 0 errors, 1 warning (dead_stretch, as before). All cuts are one clean jump.
- Looked at on the render: stroke to l8 at 15 fps (v9; after the last fixes at 10 fps on v10), all cuts on v10 or v11 by the jump test and by eye on v8, 13 s to the end at 4 fps (v10).

**New sounds** (Freesound; licence read on each page by the search agent: all CC0 1.0, `https://freesound.org/s/<id>/`)
| id | sound (author) | used for |
|---|---|---|
| 764581 | AMBIENCE Hair Salon (elricadavis) | the living shop |
| 244915 | Small coffee shop quiet (JarredGibb) | murmur under it |
| 553259 | passing car (NachtmahrTV) | the street outside |
| 655747 | Hair Clippers (VIPERSTRONG) | click + motor, the clipper coming closer |
| 452367 | Electric razor (dylanperitz) | clipper off |
| 445965 | Scissors / cutting / hair cutting (Breviceps) | snips |
| 467202 | Spray Bottle (ThunderQuads) | spray |
| 196577 | page turns (trundlefly) | a page on the bench |
| 459965 | Footsteps while running on wood (florianreichelt) | running |
| 523273 | Foley_Footsteps_ShedWoodenFloor (MrFossy) | storming back, stomps |
| 658816 | open and close door hard (tlabrant1) | door ripped open |
| 455758 | door wood old with inlaid glass close hard rattle (kyles) | the slam |
| 452595 | door wood hit +window rattle slam bang (kyles) | the slam's thump |
| 325191 | Office/Store Door Bell Jingle (EpicWizard) | bell on the way out |
| 503134 | Small Bell Ringing (se2001) | bell shaking after the slam |
| 72353 | laugh_woman_4 (moxobna) | the girl |
| 88502 | sneaker squeak rubber (shakaharu) | the stop |
| 641386 | Foot Skid on Wood 01 (WhiteFire43) | the stop |
| 128103 | Wooden Floor Body Slams (Project_Trident) | crash onto the bench |
| 573719 | Office Chair - Sitting Down 2 (MWsfx) | Haris sits; bench jolt |
| 658591 | Old Click Strikes 8 (Tom_Kaszuba) | one strike at 17:00 |
| 657255 | Old Clock Pendulum (Tom_Kaszuba) | two ticks before it |
| 637534 | flap flag throw unfurl (kyles) | the cape |
| 263454 | Clothes Whipping (AlecCorday) | cape on Haris |
| 495390 | Foley_Clothes_Jacket_Whoosh_Sequence (Nox_Sound) | jerk away, waves, hands up, phone |
| 393899 | Slaps (Rodzuz) | hand on the strip, hands off heads |
| 802602 | Soft Hand Impacts (JelloApocalypse) | covering the strip outside |
| 815289 | Klick - Generic Notification Sound (Demcker) | one ping on "Zakazano" |

Still used from before: 494565, 725396, 565716, 546372, 662311, 454378, 804959, 578325, 476804, 718692, 727878, 860933, cape.wav, haptic.wav. No longer used: 734550, 844390, 565973, 668355, 877305 (files left in place).

**Not verified**
- Nobody has listened to it. The laugh, the shout and the salon bed are chosen from measurements and spectrograms; whether they sound natural needs an ear. The laugh is probably performed.
- The salon recording has people in it; Whisper found no readable words, which is not proof.
- Stand-in edge voices; "HALO?!" is a slowed, driven Srećko, not a real shout.

**Weakest now**
- "HALO?!" the voice: loud and clear, but its pitch falls at the end, so it is less outraged than the face.
- The street beat is very quick: from her laugh to his turn it is 0.66 s, and his face with the bare strip in front of her is held for about 0.5 s.
- First frames of the shout: his arm swings up behind Kenan's arm for 2 frames.
- Kenan's cape / Mirza's hair stick out behind Kenan at "Eto. Sjedi."
- l19→l20 is still 1.2 s without a voice, because the phone has to be readable for 2 s.
- From before: the waves shot is still the widest.

**Differs from NARACIJA / SPEC**
- The SPEC's "one room" gets one new set: the pavement in front of the shop, seen from outside.
- The mix ducks the effects by 11 dB under a voice (was 8); the shop bed is not ducked at all.

### v12-final.mp4 (orchestrator, same round) · 30.03 s · THE ONE SHOWN TO THE OWNER
Only the "HALO?!" take changed: v11's fell at the end (302 → 111 Hz). New: Srećko, "Halo?", rate -55%, +44 Hz: rises and stays up (254 → 305 Hz), 0.03 s longer; l7's gap is 0.03 shorter, so every other time is as in v11. The picture matches v11 on all 900 frames (PSNR at 270 px wide).
Measured: −14.3 LUFS, true peak −1.6 dBTP, `npm run check` 0 errors, 1 warning. Whisper large-v3: whole mix = every line, with "Halo?"; the raw take alone = "Halo?"; l6b cut out of the mix alone = still "Hvala".
Contact sheet: `snaps/v12-contact.jpg`. Still nobody has listened to it.

## Round 4 (2026-12-24) · renders/v14-final.mp4 · 31.00 s · real voices (owner: "generate voices")
ElevenLabs v4, 6 calls, 815 characters, 0 retries: Kenan = Ivan, Tarik = Martin, Edin = Davor, Dino = Dominik, Mirza = Boris, Haris = Luka; outro = the auto-u-salonu take. Prompts: `assets/vo-takes/raw/prompts.json`, cut: `tools/v4-cut.py`. Without `takes` in config.js the free voices come back.
- Tempo 1.15-1.24 (HALO, "Eto. Sjedi.", "I ti krenuo…", "Izvoli." at 1). "HALO?!" and the whispered "Bježi!" no longer use the shout / whisper filters.
- The slam is 0.1 s further from "Eto"; "o" of "Eto" +11 dB, "B" of "Bježi" +9 dB (v13 → v14, sound only, same picture).
- Line times (s): l1 0.10 · l2 0.76 · l3 1.99 · l4 3.61 · l5 4.99 · l6 5.53 · l6b 7.08 · l7 10.14 · l8 11.12 · l9 13.50 · l10 14.62 · l11 15.48 · l12 16.17 · l13 16.72 · l14 17.73 · l15 18.76 · l16 20.65 · l17 22.15 · l18 23.21 · l19 24.27 · l20 26.46 · CTA 28.39-30.02.
- Measured: −14.3 LUFS, true peak −1.4 dBTP, `npm run check` 0 errors, 1 warning. Voice over effects 8-17 dB on every line while the voice sounds. Whisper large-v3 on the final file: every line right and in order (its last sentence, "Hvala što pratite kanal", is not in the film: a known Whisper invention on the quiet end).
- Looked at: whole film at 5-8 fps, every cut by the jump test (all clean).
- **Not verified:** nobody has listened to it.
Contact sheet: `snaps/v14-contact.jpg`.
