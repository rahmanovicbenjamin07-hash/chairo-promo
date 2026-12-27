# Chairo — "Samo još jedan" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 3 · 2026-12-24 · renders/v4-final.mp4

**Your notes:** "at the end should be "ljepotanu" instead of "ljepotane" its grammarly correct"

**Changed:** Amra's last line is "Ljepotanu, kasnimo pedeset dvije godine." in voice, bubble and script (one new take, Sara, 55 characters, heard right by Whisper medium + large-v3 and in the mix). Everything before that line is the same picture as v3.

**Measured:** 40.8 s · -14.3 LUFS · true peak -1.6 dBTP · check 0 errors · no black or one-frame glitches.

**Not verified:** not listened to by anyone. The dictionary vocative is "ljepotane"; the owner's form is used.

## Round 2 · 2026-12-24 · renders/v3-final.mp4

**Your notes:** "instead of "sretna nova" say sum like "novaa" else is good you can generate voices"

**Changed:**
- The shop's shout in 2038 is "Novaaa!" (three real voices + free pitched copies).
- All voices are ElevenLabs v4 now. Kenan = Ivan · Tarik 18/30/45 = Martin (45: -1.5 semitones) · Tarik 70 = Jusuf · Amra = Sara (70: -2) · son = Dominik +3 · grandson = Luka +2 · crowds = Dominik, Luka, Sara. Outro line reused from auto-u-salonu (same voice, same text).
- Picture and script otherwise untouched; the picture re-timed itself to the new voices (the drawing code did not change).

**Measured on v3-final.mp4:**
- 40.5 s (v2: 39.7) · -14.3 LUFS · true peak -1.6 dBTP · `npm run check` 0 errors, the same false dead_stretch warning
- 6 calls, 1063 characters, 0 retries. Whisper large-v3 reads every story line right on the voice track (spelling splits only); in the mix "Novaaa!" and the countdown are understood
- voice over the sounds: 9-27 dB for the story lines, "Novaaa!" 8, countdown 2-3
- every frame scanned: no black frames, no one-frame glitches

**Not verified:** nobody has LISTENED. Listen for: the ages (does Tarik at 70 / Amra at 70 sound right), the son and the grandson (men pitched up), "Imaš termin?" as a question.

**Weakest shot:** still the phone moment (about 0:28-0:30).

## Round 1 · 2026-12-24 · renders/v2-final.mp4 (first one shown to the owner)

**Your notes:**
-

**Built:** script v1 exactly as approved. v1.mp4 was internal only; v2 is v1 with these picture fixes (sound identical):
- Amra steps in herself to stop the cap (it was a long straight arm from the edge); loving face instead of a worried one.
- Tarik holds the cap at his chest (it hung in front of his lap); in 2026 it lies on his knee.
- Kenan walks in front of the chair, face visible, and is in his place before "Samo još jedan ispred tebe."
- The grandson walks with normal steps. The leaving clients look towards the door. Amra stays in frame until her line ends. No bubble hangs over a cut.

**Measured on v2-final.mp4:**
- 39.67 s (1190 frames, 30 fps, 1080x1920) · -14.2 LUFS · true peak -1.2 dBTP · `npm run check`: 0 errors, 1 warning (dead_stretch, judged a false alarm)
- every frame scanned: no black frames, no one-frame glitches (the two hits are the normal bubble pop); wall brightness only changes while a coat covers the camera
- voices: free edge-tts stand-ins. Whisper reads the lines in the full mix; it misreads "doček" (l1), "Tariče" and joins "Amru na"

**Not verified:** nobody has LISTENED to the sound. Listen for: "Imaš termin?" (pitch falls, may sound like a statement), "doček" at 0:02, "Sretna Nova!" over the cheer, the big fireworks at the end (loudest moment).

**Known small spots, left as they are (story s / 1.1 = real):** Kenan covers the grandson's face ~5 frames at 28.1-28.3 real; the grandson covers Tarik ~3 frames at 25.3; the cap brushes Tarik's cheek 2-3 frames at 29.4; Amra's elbow folds sharply for 2 frames at 30.9.

**Weakest shot:** the phone moment (26.5-29 real): four things in ~2.5 s (phone, booking, Kenan crossing, cape on). Next step would be Kenan crossing earlier.

**Edit points:** words, voices, cues, sounds → episodes/jedan.js · overall speed → config.js `speed` · picture → episodes/jedan-picture.js (object `M` and the cameras at the top)

## Sounds (2026-12-24, sound builder)
No music. Free edge-tts voices. **Measured, not heard by anyone.** All sounds below: Freesound, HQ preview, licence read on each sound's own page. Files: `assets/sfx/dl/<id>.mp3` (blink: `blink-578325.wav`).

| id | title | author | page | licence | used for |
|---|---|---|---|---|---|
| 493505 | Clothes Rustling Movement 13_22 | Joao_Janz | https://freesound.org/s/493505/ | CC0 | cap off (c.hair, c.capOff: the same recording) |
| 609569 | GrabItemCloth.wav | CJspellsfish | https://freesound.org/s/609569/ | CC0 | cap down/up 1, 2; the hand on the cap (c.hand) |
| 789038 | Fabric_Foley_1 | Mediasaur | https://freesound.org/s/789038/ | CC0 | cap 1, 3, 4; phone put away |
| 789039 | Fabric_Foley_2 | Mediasaur | https://freesound.org/s/789039/ | CC0 | cap 2, 3; phone out |
| 555969 | flipping_papers.wav | JMPM3dia | https://freesound.org/s/555969/ | CC0 | the calendar rolling (c.yr1-4) |
| 484912 | Fast Page Turn - 6 | SpaceJoe | https://freesound.org/s/484912/ | CC0 | the calendar landing (c.yrE1-4) |
| 588198 | Fireworks - Pop Pop Crackle | el_boss | https://freesound.org/s/588198/ | CC0 | fireworks 1 |
| 353171 | distant_fireworks_2.wav | ivolipa | https://freesound.org/s/353171/ | CC0 | fireworks 2 and 3 (the lonely one) |
| 254834 | Firework burst | waxsocks | https://freesound.org/s/254834/ | CC0 | big fireworks (c.fwBig) |
| 400590 | Small crowd cheering | misjoc | https://freesound.org/s/400590/ | CC0 | street cheer under the countdown |
| 752709 | Voice_Crowd_Small_Expression_Applause_Cheer_Stereo | Nox_Sound | https://freesound.org/s/752709/ | CC0 | shop cheer after "Sretna Nova!" |
| 658410 | Nylon Jacket or Raincoat | IENBA | https://freesound.org/s/658410/ | CC0 | coat 1 |
| 394026 | medium jacket ruffling running coat rubbing cloth.wav | rightaway | https://freesound.org/s/394026/ | CC0 | coat 2; they get up (c.up2) |
| 425785 | Winter Coat Clothes Pass.wav | thatkellytrna | https://freesound.org/s/425785/ | CC0 | coat 3 |
| 533044 | Footsteps_Boots_Wood_Mono.wav | Nox_Sound | https://freesound.org/s/533044/ | CC0 | boots of the leaving clients |
| 726253 | Shop_Door_Opens_with_Bell_Rings_SFX | bigspamtonfan69 | https://freesound.org/s/726253/ | CC0 | the shop door with its bell, every time |
| 365588 | FX Falda.wav | djpablochiriboga | https://freesound.org/s/365588/ | CC0 | the wedding skirt |
| 439901 | Foot tapping.wav | DSCreative | https://freesound.org/s/439901/ | CC0 | the bride's shoe |
| 722620 | sitting down on bench | ckassaye | https://freesound.org/s/722620/ | CC0 | dropping onto the bench (Amra, Tarik) |
| 424985 | clippers_on_off.wav | StarTowerStudio | https://freesound.org/s/424985/ | CC0 | clipper switched off / on |
| 250239 | Wooden bench in sauna cracking 2 | TJA65 | https://freesound.org/s/250239/ | CC0 | bench creak when he gets up |
| 485421 | Footsteps on wood floor | IENBA | https://freesound.org/s/485421/ | CC0 | Tarik's steps, the grandson's steps (pitched up) |
| 784297 | Woman walking interior, wood floor | dilly_deelin | https://freesound.org/s/784297/ | CC0 | Amra's heels on the way out |
| 578325 | Blink 01 | nomiqbomi | https://freesound.org/s/578325/ | CC0 | Kenan's blink |
| 501015 | Leather Stress 1 (Short) | Crinkem | https://freesound.org/s/501015/ | CC0 | the barber chair's leather |
| 394290 | Bar Crowd in Belgrade | EpicWizard | https://freesound.org/s/394290/ | CC0 | voices of the packed shop |
| 260057 | winter_night_street_ambience.wav | ivolipa | https://freesound.org/s/260057/ | CC0 | winter street behind the glass and through the open door |

From this repo's shared set, licence not recorded: `clipper-on.wav` (the clipper loop), `shop-ambience.mp3` (room tone), `click-soft.mp3` (phone tap). `dl/hair-back.wav` (the hair springing out) comes from kenan-nije-tu, made there from Freesound 525268 + 549334, which its REVIEW.md lists as CC0.

**Moments only the sound has (story seconds, `xcues` in episodes/jedan.js), for the picture to match:** hair springs 0.26; bride's shoe taps from 9.64, about every 0.26; Amra lands on the bench 12.23; Tarik's steps 22.42, 22.94, 23.46, 23.98; door bell at the grandson's entrance 27.27; his steps 27.47, 27.79, 28.11; Tarik lands on the bench at c.seated; heels on the way out from 35.68; door bell when they leave 37.20.

**Tools changed here:** `audio.py` (per sound `lo`/`hi`/`q`; `nd` lines are crowds: the other sounds step back only half as much; `head`), `build.mjs` (on-screen text always from `speak`; the beds may use sound-only cues), `hear-lines.sh` (cut at story time although the mix runs 1.1x faster). New: `measure.py` (level map, voice over sounds, onsets), `audible.py` (does each sound stand out in some band). `levels.py` and `rms.py` still read story time and are wrong at speed 1.1.
