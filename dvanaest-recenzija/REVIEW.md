# Dvanaest recenzija: review log

## Stage 2 (2026-12-17): v1 to v5

Deliver: `renders/v5-final.mp4`, Telegram copy `renders/v5-tg.mp4`, sheet `snaps/v5-sheet.jpg` (one frame a second).

### What changed per render
- **v1** first complete film with sound.
- **v2** line 6: Dino's sleeve no longer covers his eye. Line 11: the praise behind the glass no longer sits behind Edin's head (still cut off, done in v3). Line 19: the bubble waits for the camera.
- **v3** line 11 bubble fully readable.
- **v4** line 4 bubble moved off the clock. Line 6: the hand is in his hair, not above it.
- **v5** line 23: the last camera move keeps Edin, Mirza and Kenan in frame while Edin sits down (Kenan was cut off).

### Measured (v5)
- 41.4 s, 1080x1920, 30 fps. -14.2 LUFS, true peak -1.9 dBTP (final), -2.1 dBTP (Telegram copy, yuv420p, AAC, faststart).
- Voice -19.0 LUFS on every line ("Ti." -21.1). Music 14.2 dB or more under it. Effects 11.2 dB or more under it (closest: line 10 knocks, line 8 bell).
- Effect onsets in `fx.wav`: 0 to 35 ms after the file is placed, and files are placed 33 ms after the cue (build default). Slower by nature: tram bed, two soft whooshes.
- No silence of 0.3 s or more at -45 dB (checked on v4, same mix).
- `npm run check`: 0 errors, 2 warnings (`dead_stretch`: the checker can't see the drawn world; `negative_z_index` on an old template class).
- Whisper large-v3 understood Mirza's and Kenan's lines 2, 4, 8, 16, 19, 22, 23.

### Found and fixed
- Music quiet under lines 20 and 21: the track has its own breakdown at 27 to 34 s (about 7 dB lower). Cut out on the beat: `assets/audio/music-cut.wav`.
- Line 22 voice ("Ko ti je rekao?!"): the Croatian voice was misheard in every variant. Mirza is now `sr-RS-NicholasNeural` on all his lines.

### Looked at
- Frames 1/3 s apart over the whole film on pre-render stills, every 0.5 s from 10 s on v4, both frames at each of the 9 hard cuts (v3), the cape, door exits, sweep, window and walk-in at 7 to 15 fps. v5 only changes the camera from 37.5 s; that part was looked at again at 15 fps.

### Not verified
- Nothing was heard. All sound judgements are measurements and Whisper, so the new Mirza voice, the cut in the music and the feel of the effects need an ear.
- Not watched as moving video, only as frames.

### Weakest shots
- 15.8 to 16.8 s: Edin stands at the window while the narrator talks; only the praise bubble and the phone lift are new.
- 25.0 to 27.0 s: the two-phone shot is calm and mostly dark screens.
- 33.2 to 33.5 s: the light wipe fills the whole frame for a moment.
- 9.5 to 11.4 s: four people in a row, Mirza's ear touches the left edge.

### Sounds (CC0 1.0)
- broom: "Straw Broom Sweeping Hard", esperri, https://freesound.org/s/118976/
- door shut: "Close Wooden Door Quiet", nozefian, https://freesound.org/s/397918/
- knocks: "SingleKnock_Wood", NoisyRedFox, https://freesound.org/s/742356/
- tram: "Tram interior", BeeProductive, https://freesound.org/s/389412/
- typing: "Touchscreen keyboard", bassboybg, https://freesound.org/s/445048/
- buzz: "iPhone 15 Pro Vibrates twice", loganzsound, https://freesound.org/people/loganzsound/sounds/805443/
- send: "Message Sent Swoosh", Qvantor, https://freesound.org/people/Qvantor/sounds/879792/
- steps: "Footsteps with floor creak", TheBuilder15, https://freesound.org/people/TheBuilder15/sounds/367050/
- bench: "Cushion Impacts", mincedbeats, https://freesound.org/people/mincedbeats/sounds/593948/
- cape: WasabiWielder, https://freesound.org/people/WasabiWielder/sounds/334219/
- bell, clipper, thud, scrape, flip, whoosh, shop ambience: the shared film set; their licences were not re-checked here.


## Round 2 (2026-12-17): v6 to v8, the orchestrator's 12 notes on v5

Deliver: `renders/v8-final.mp4`, Telegram copy `renders/v8-tg.mp4`, sheet `snaps/v8-sheet.jpg`. Lines and their order unchanged.

### Changed
1. Opening: three slow strokes, six clippings fall once each, past the ear and down the cape. 2. Hand mirror redrawn (light glass, his reflection), he touches the fade, the phone sinks out of frame. 3. The slap goes round Kenan's clipper hand; wall clock moved right, off the bubble. 4. Tarik's arm stays under the cape, he nods, Kenan pats his shoulder; Dino's arm (same fault) now comes out from the side of the cape. 5. Door: staggered in depth, zip, hair, nod. 6. Edin: hand to the ear, glance, phone, two thumb scrolls. 7. Push through the glass onto Kenan. 8. Tram tighter, two-line buttons at 35 px, sway, lights, bell, rail joints, deeper lean. 9. Mirza's phone turns its back to us, both hands in frame. 10. Line 4 replay and light wipe removed; whip to the window, same words behind the glass and on the phone. 11. Payoff tight, push, larger "Ti.", no pull-back, Edin doesn't sit down. 12. 41.0 s.
- v7: Dino's arm. v8: a stray second hand under the tram phones removed, Dino's arm colour, shorter scroll. Sound is identical in v7 and v8.

### Measured
- v8-final: 41.0 s, -14.1 LUFS, true peak -2.0 dBTP; Telegram copy -2.1. Music 14.4 dB or more under the voice, effects 11.2 dB or more (line 10). No silence of 0.3 s at -45 dB (v7, same sound).
- Effect onsets 0 to 40 ms after placement, plus the build's 33 ms; slower by nature: tram bed 55, soft whoosh 65, shop bed 50.
- Whisper large-v3 on the final mix: all 24 lines understood; misheard: "FRIZER u" as "frizeru u", "A ko" as "Ako", "dvanaest" in line 1 as "dvanest", "Googleu" as "Google".
- `npm run check`: 0 errors, 1 warning.

### Differs from the real app
- The two answer buttons have larger, two-line text (the app has one line), so they can be read with both phones in view. Same words, order and equal treatment.

### Not verified
- Nothing was heard; not watched as moving video. Every 0.5 s and both sides of each cut were looked at on v6; after that only the changed spots on v7 and v8. Moves at 15 fps were checked on pre-render stills of the cape, slap, door exits, push, phone turn; the walk-in at 34.4 s and Edin's arm moves only at about 0.15 to 0.5 s steps.

### Weakest shots
- 22.1 to 23.1 s: two lock screens, little to read. 9.6 to 11.8 s: Dino's raised arm is close to Tarik's face. 31.7 to 34.2 s: Edin's phone touches the right edge.

### Sounds added
- `dl/tram-bell.wav`, `dl/rail.wav`: synthesized here. `dl/clipper-run.wav`: clipper-on.wav extended.


## Round 3 (2026-12-17): v9 and v10, the owner's three notes on v8

Deliver: `renders/v10-final.mp4`, Telegram copy `renders/v10-tg.mp4`, sheet `snaps/v10-sheet.jpg`. Lines, voices, timing, music and sounds unchanged.

### The owner's words and what was done
1. "00:27 make the buttons look like in app wtf these are breaking lines and too big". The real buttons on every ask screen, from `button.tsx` and `review-ask-modal.tsx` (1 rem = 14): one line, 17 pt bold, 49 pt high, full pill, 18 pt icon, gap 7, 10 between buttons, 34 under them. Checked side by side with screenshot 07-05 at the same width. Replaces "Differs from the real app" in round 2. Both phones whole at 26.8 to 27.4 s (x 18 to 1057).
   Other screens brought back to app size: the typed message (19 to 15 pt), its sheet buttons, the toast (the real dark card), the profile fields (52 pt) and labels, the Chairo icon on the home screen (116 to 66 pt).
2. "00:15 guy walking, his red coat looks weird, and looks like a bug, his hand stretched out with phone also looks weird, should not be like that always, maybe when hes saying we show it or sum". No backpack, straps or buckles in any scene. New phone arm for Edin in `win()`: at his side while he walks, up to the chest to read (we see its back), held out to us 17.4 to 18.5 s and 31.9 to 33.6 s, then down. One phone that turns on its edge, arm moves 0.5 to 0.58 s, sleeve, cuff and wrist visible.
3. "text bubbles that are towards top screen, lets pull them down a bit, still to much upwards". No bubble above y 420, including the pop's overshoot; tails shorter; framing moved where heads were too high.

### Bubble tops (highest point while up, px)
Samo dvanaest 512 · Top si, brate (4) 425 · Nikom ne govorim 426 · Majstore, vrh 481 · Ludilo 496 · Ostavi mi to 428 · Hoću, večeras 542 · Večeras, sigurno 436 · at the door 546 / 447 / 444 · behind the glass 479 · Dvanaest? 432 · I tebi stiglo 428 · Ista dva dugmeta 428 · Ja ću privatno 429 · Vrh je 425 · Ja ću na Google 425 · Top si, brate (19) at least 425 · behind the glass (20) 436 · Kažu da si top 478 · Ko ti je rekao 658 · Ti. 431.

### Per render
- **v9** all three notes. **v10** "Ko ti je rekao?!" covered Edin's eyes for a moment during the push: it now comes 0.15 s later and higher; line 20 framed so the phone stays clear of the right edge.

### Side changes
Framing lower in lines 4, 7 to 9, 11, 12, 20, 22, 23 and the outro background. The tram shots with bubbles are wider (the app buttons stay above y 1540), one new push in while Dino types. The two tram phones are 8 units closer together and 14 higher. Edin's hand at the window is drawn in his own scale instead of the big hand rig.

### Measured
v10-final 41.0 s, -14.1 LUFS, -2.0 dBTP, decoded audio identical to v8-final (same MD5); Telegram copy -14.1 LUFS, -2.0 dBTP. `npm run check`: 0 errors, 1 warning (`dead_stretch`, the checker can't see the drawn world).

### Looked at
v10-final every 0.5 s, both frames at each of the 9 cuts, Edin 14.9 to 19 s and 31.6 to 36.8 s at 15 fps. Not watched as moving video, not listened to.

### Weakest spots
- App text at its real size is small: about 18 px for the button labels at 27 s, about 14 px at 25 to 26.5, 28 and 30.5 s.
- 28.4 to 29.6 s: the sheet's own buttons and the phone's lower part are below the frame while he types.
- 36.1 to 36.8 s: the tail of "Ko ti je rekao?!" is long, to stay clear of Edin and Kenan.


## Round 4 (2026-12-17): v11, ElevenLabs voices

Deliver: `renders/v11-final.mp4`, Telegram copy `renders/v11-tg.mp4`, sheet `snaps/v11-sheet.jpg`. The owner approved the voices ("generate voices its ok"). Words, order, pictures and music as in v10; only re-timed.

### Voices
7 calls, 1041 characters, 0 retries, no errors. One call per character (narrator in two), eleven_v4, stability 0.5, speed 1.05; cut in the pauses by `tools/v4-cut.mjs`. Owner's voiceEq on every line, -19 LUFS per line ("Ti." -18.3), tempo 1.1 to 1.15. Cast in NARACIJA.md.

### Line starts (s)
l1 0.10 · l2 4.01 · l3 5.25 · l4 7.16 · l5 9.39 · l6 10.79 · l7 11.89 · l8 13.15 · l9 14.23 · l10 15.66 · l11 17.52 · l12 20.16 · l13 22.01 · l14 24.45 · l15 27.09 · l16 27.98 · l17 28.99 · l18 30.15 · l19 33.04 · l20 34.75 · l21 37.65 · l22 38.83 · l23 39.88 · cta 40.87

### Changed with the timing
- The opening is as long as the real line: three strokes and the clippings spread over 4.0 s, clipper sound extended (`dl/clipper-run-long.wav`).
- Gaps: lines 5, 8, 9 0.02-0.04 to 0.06-0.08 (no words on top of each other), line 11 0.42 to 0.22.
- Door knocks 0.36 to 0.31, door bell at line 8 0.19 to 0.17, to keep effects 10 dB under the voice.

### Measured
43.87 s, -14.1 LUFS, -1.9 dBTP; Telegram copy -14.1 LUFS, -2.0 dBTP. Music 13.8 dB or more under the voice, effects 10.2 dB or more (line 10). Dead stops: music off 20.1-22.0 and 38.8-40.2 s; the only pause over 0.3 s at -45 dB is the one before "Ti." (0.32 s). `npm run check`: 0 errors, 1 warning (`dead_stretch`, as before). Highest bubble y 430.
Whisper large-v3: all 24 lines understood on the raw calls, the cut lines and the mix. Misheard: "A ko" as "Ako", "FRIZER u" as "frizeru", "I tebi stiglo" as "I tebi je stiglo" (mix), "sjeti" as "siti" (final only); cut lines on their own: "Večeras, sigurno" as "Večera sigurno", "Majstore, vrh" as "Majstor je vrh", "nov u gradu" as "u novu gradu".

### Looked at
v11-final every 0.5 s, both frames at each of the 9 cuts, both dead stops at 8 fps. Not listened to, not watched as moving video.
