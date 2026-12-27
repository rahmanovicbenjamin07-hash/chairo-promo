# Na nulu · review log

## Round 1 (2026-12-24) · renders/v2-final.mp4 · 31.70 s (v1 = first full render; v2 = phone at full size 2.21 s instead of 2.14, street 1.5 dB lower)
Contact sheet, 2 fps: `snaps/v2-contact.jpg` · every cut, 3 frames each side: `snaps/v2-cuts.jpg` · key stills: `snaps/key/`, `snaps/key-sheet.jpg`. Free edge-tts voices, no music.

**Line times (s):** l1 0.10–1.90 · l2 1.89–4.20 · l3 4.18–4.90 · l4 4.88–6.41 · l5 6.39–6.93 · l6 7.20–8.12 · l7 + choir 8.12–9.31 · l8 9.47–10.84 · l9 11.62–12.14 · l10 13.39–14.46 · l11 14.43–14.93 · l12 14.91–15.49 · l13 16.09–16.99 · l14 17.55–18.02 · l15 17.99–18.76 · l16 19.38–20.30 · l17 20.35–20.86 · l18 22.13–23.39 · l19 23.37–24.31 · l20 24.29–26.26 · l21 26.60–27.38 · l22 27.36–29.06 · CTA 29.03–30.74.
Beats: knock 11.32 · face 12.16–13.06 · strike 19.00 · stroke 21.06–21.86 · phone at full size 24.45–26.66.

**Built in this round**
- All points of `handoffs/review-1.md` (how: `handoffs/build-2.md`).
- Motion of the whole film, full sound mix, two renders.

**Measured on v2-final**
- −14.3 LUFS, true peak −1.3 dBTP. `npm run check`: 0 errors, 1 warning (`dead_stretch`, known).
- Voice over effects + bed while the voice sounds (dB): l1 16 · l2 10 · l3 13 · l4 15 · l5 9 · l6 15 · l7 16 · l8 13 · l9 16 · l10 10 · l11 11 · l12 13 · l13 9 · l14 16 · l15 10 · l16 12 · l17 14 · l18 14 · l19 15 · l20 15 · l21 16 · l22 13 · CTA 13.
- Floor in the gaps (10th percentile, face left out): −28.4 dB (sjedi v11: −28.4).
- Silence under −50 dB: only 12.16–12.80, his face up to the swallow.
- Loudest effect = the stroke: −8.4 dB over 200 ms; next the clipper click −12.2 and the clock strike −12.6.
- Quiet between replies: 0.00–0.13 s between ordinary replies. Longer: l5→l6 0.36 (shake, cut) · l7→l8 0.25 (laugh) · l8→l9 0.85 (he laughs alone, knock) · l9→l10 1.33 (face, run) · l12→l13 0.68 · l13→l14 0.64 (bip-bip) · l15→l16 0.70 (17:00) · l17→l18 1.34 (stroke) · l20→l21 0.45 (phone stays readable).
- Whisper large-v3 on the final file: every line there and in order. "u pet" is now right. Misheard: "i minut" → "minuta", "dva sata" → "od dva sata", "Važi" → "Baši", "pod tušem" → "potušen", "Čeiro" → "Čiro".
- Cuts: 15 of 15 are one clean jump. The other jumps are movement: the run, one frame as his fists go up and Kenan clears the frame (16.10), Haris's first step, the 17:00 landing, the push to the phone.
- Clock per shot, read on the cut sheet: 16:55 · 16:58 · 16:59 · 17:00 · 17:03, as in the SPEC table.

**Looked at:** v1 whole film at 5 fps, all cuts of v1 by eye, frames 0–10; before the render 0–27.9 s at 10 fps from the page, the laughter and the way back to the car again after the fixes. v2: 18.2–28.4 s at 5 fps, cuts by the jump test, not by eye.
**Not looked at closely:** 27.9 s to the end only at 5 fps (outro unchanged from sjedi); nothing at 30 fps.

**New sounds** (Freesound, all CC0 1.0, licence read on each page, `https://freesound.org/s/<id>/`; details in `source/sounds.md`)
| id | sound (author) | used for |
|---|---|---|
| 771247 | Hand Clap / High Five (olehenriksen) | handshake |
| 264499 | Crowd Ooohs and Ahhhs (noah0189) | "Uuu" |
| 44884 | manlaugh (moxobna) | Edin |
| 859265 | Man laughing various (SPAudiobooks) | Tarik |
| 450528 | Male Laughter 01 (arbernaut) | Dino |
| 483499 | Knocking on glass pane (Robson220pl) | knock |
| 150442 | Nervous Male Gulp (SpliceSound) | swallow |
| 215380 | male sigh (Reitanna) | breath out |
| 91358 | car lock (hawabaz) | bip-bip |
| 425213 | Car door unlocking (sound_catcher99) | clunk under it |
| 329514 | Shoes scrapes on concrete (LPA134) | soles, street |
| 210278 | Shoe sliding (Soundscape_Leuphana) | soles, threshold |
| 349896 | skin pat 1 (martian) | wrist taps |
| 623307 | brushed clothing (chonkdonk) | neck brush |

From sjedi (table in `../sjedi/REVIEW.md`, rounds 1 and 3): 764581, 244915, 727878, 553259, 860933 (beds) · 655747, 662311, 452367 (clipper) · 657255, 658591 (clock) · 494565, 325191, 658816 (bell, door) · 565716, 523273, 459965, 641386 (steps, skid) · 637534, 263454, 495390, 844390, 476804, 802602 (cape, cloth, falling hair, phone, bump) · 804959, 573719, 454378 (chair). The strike is 658591, not 253997, because 253997 goes on ticking.

**Not verified**
- Nobody has listened to it. Laughs, "Uuu", sigh and swallow were chosen by measurements; Tarik's laugh is performed ("silly laughter") and may be too funny (spare: 413666).
- Whether the swallow is heard on a phone speaker (it is low).
- No sound for the car key in his hand: there is no such file, only cloth.

**Weakest shots**
1. l2: the same two-shot from 0 to 4.2 s; only the finger, eyes, faces and a slow push change.
2. Kenan's "Šta ćemo danas?": he stands nearly still for 0.9 s after the cape opens.
3. The run is 0.27 s and Dino's face passes over Edin's.
4. Tarik is cut by the left edge from 4.9 to 7.2 s.

**Differs from NARACIJA / SPEC**
- l1 is spoken with a full stop after "pet"; the bubble keeps the comma. No word changed.
- Choir = three bubbles (review-1), not one with three tails.
- Bet and call are 1.18–1.22 × closer than in stage 1, not 1.25–1.3: at 1.3 the second bench face or the clock leaves the frame. The 17:03 three-shot is 1.15 ×.
- Dino holds the phone up beside his hair, not in front of his mouth.
- In the 17:03 shot Dino's crossed arms are only two folds in the cape.
- The clock is not in the last shot (allowed in review-1).

### v3 (same round, the version the owner gets) · renders/v3-final.mp4 · 31.70 s
Two picture fixes after the orchestrator's own look at v2, nothing else (v2 and v3 compared frame by frame: they differ only at 8.10-9.27 and 16.07-16.23; sound unchanged):
- "Godinu dana džabe!": the forearms lead, so the fists go up close to the body. In v2 one frame put Dino's hand over Kenan's face and three put his fists over his own.
- Choir: Tarik's bubble sits right above his head.
Measured again: -14.3 LUFS, true peak -1.3 dBTP, `npm run check` 0 errors (1 known warning). Nobody has listened to it.

## Round 2 (2026-12-24) · renders/v6-final.mp4 · 50.83 s (v4, v5 = steps on the way; all three renders of the round are used)
Contact sheet, 2 fps: `snaps/v6-contact.jpg` · every cut, 3 frames each side: `snaps/v6-cuts.jpg` · key stills: `snaps/key/`. Free edge-tts voices, no music, no new downloads.

**The owner's notes and what was done**
1. "video is going too fast looks like u sped it up, hard to understand half the shit": every line re-spoken at 0 to +8 %; real pauses between replies; every action has its own beat. 6.62 → 5.56 syll/s, fastest line 8.41 → 6.48.
2. "at evo me krenuo sam part, there is a guy on the door making it look weird and confusing": both bench men sit on the bench for lines 6-9b, the doorway is empty, Haris's face is free in the window and his knocking hand is on the glass beside his head. Three choir bubbles, each at its own head.
3. "the scene where guy goes to the car is not clear like hes trying to make him late and take time, its just random here": new shot with the plan said out loud (l9b "Moram ga zadržati tri minuta!") under the clock; he blocks the door with both arms; the car is in the picture from the first street frame and he points at it; the clock jumps to 16:59 while Haris is at the car and the bench cheers; the indicators blink on the bips; 17:00 on the doorstep.

**Line times (s):** l1 0.10-2.42 · l2 2.60-5.51 · l3 6.01-6.92 · l4 7.10-8.96 · l5 9.21-9.79 · l6 10.79-11.82 · l7 + choir 12.07-13.40 · l8 13.90-15.43 · l9 16.83-17.39 · l9b 19.19-20.84 · l10 22.46-23.86 · l11 24.04-24.55 · l12 24.71-25.29 · l13 27.04-28.14 · l14 29.04-29.54 · l15 29.89-30.83 · l16 33.17-34.20 · l17 34.62-35.13 · l18 37.93-39.45 · l19 39.63-40.72 · l20 41.27-43.52 · l21 44.38-45.10 · l22 45.38-47.54 · CTA 47.79-49.87.

**Beats (s):** face 1.10 · plan shot 2.55 · run 0.70 · 16:59 at 26.53 · bips 28.44 and 28.74 · sleeve 1.42 (asked ~1.5) · 17:00 on the doorstep 1.04 · stroke 1.25 (asked ~1.3) · finished head before anyone talks 0.52 · phone 2.91.

**Measured on v6-final**
- 5.56 syll/s, median line 5.60, max 6.48 (`tools/pace.cjs`; v3 6.62 / max 8.41).
- Gaps between lines: ordinary replies 0.16-0.28; median of all 0.50 (v3 -0.01); longest 2.80 (the stroke).
- -14.3 LUFS, true peak -1.6 dBTP. `npm run check`: 0 errors, 1 warning (`dead_stretch`, known).
- Voice over effects while the voice sounds: lowest l10 10 dB and l15 11, the rest 12-21.
- Floor in the gaps (10th percentile) -29.6 dB. Silence only 17.50-18.25 (his face).
- Loudest effect = the stroke -8.6 dB over 200 ms, next Dino's laugh -12.3.
- Cuts: 15 of 15 are one clean jump.
- Whisper large-v3. Voices alone: right except "i minut" → "i minuta", "pod tušem" → "potušen", "Chairo" → "Čeiro". Full mix heard in one piece (v5): the same, plus "Važi" → "Baši", and it skipped l15 and l16; cut out alone, l16 is right and l15 is "Čekaj, prate". In short cuts of the mix "Jesi l'" is heard "jesim" (v6) and l13 was misheard (v4, v5 build); both right with more context around them (v4).

**Misses against the job**
- Length 50.8 s, not 42-45: speech at this speed plus the asked beats adds up to that. Nothing was squeezed.
- Four bubbles are under 0.9 s: "Evo me!" 0.69 (cut to the face), "Na svoju svadbu" 0.74, "šišaš me džabe" 0.85, "Chairo svakom klijentu" 0.85. Measured after the third render, so not fixed.

**Looked at:** page strips at 10 fps of the whole film before the last fixes; 30 fps for the run, the block, the fists, bip-bip to the sleeve; v4 at 5 fps, all cuts, knock and handshake at 15-20 fps, three frames at full size; v5 at 5 fps in small frames; v6 all cuts and the 2 fps sheet.
**Not looked at closely:** v6 at 5 fps (since v5 only l10 and l19 are slower and what follows moves with them; those two places were checked on the page); stroke, threshold and phone at 30 fps.

**Not verified:** nobody has listened to it. The loud tick, the door thump and the bips on the lights were placed by time and level only.

**Weakest shots**
1. The plan: the hand beside Dino's mouth is on the side away from Haris, because on the other side it would cover his face. It reads as "whispering", not as "hiding it from Haris".
2. The bet, 0-5.9 s: still one two-shot; now longer, with more gestures but no cut.
3. Kenan behind the glass is partly hidden by Haris, Tarik and the right edge; the cape is visible but small.
4. For about three frames the forearms cross Dino's belly before the fists go up (27.0).

**Recommendations (not built)**
- One more render with "Evo me!" held to 0.9 s (`c.face` about 0.2 later) and the three other bubble splits moved.
- If 50.8 s is too long, trim the bet (l2-l4), not the car.
- A real key sound for Haris's key (still open from round 1).

## Round 2b (2026-12-24) · renders/v7-final.mp4 · 47.00 s (job: `handoffs/review-3.md`; one render used, no v8)
Contact sheet, 2 fps: `snaps/v7-contact.jpg` · every cut, 3 frames each side: `snaps/v7-cuts.jpg` · key stills: `snaps/key/`. Words, voice rates and sounds are the same as in v6 (compared with the v6 source).

**What changed from v6**
1. **Pauses, 50.8 → 47.0 s.** All 13 gaps and the end hold as listed in review-3. The actions were retimed to fit: handshake 1.5 shakes in 0.50 s (same speed), the laughs die 0.50 and 0.56 s apart, run 0.62 s, Haris walks to the car more slowly than in v6.
2. **Street.** The shop window is empty (clock, chair, mirror) until Haris has walked off. Then Edin and Tarik come up from below the sill, side by side, both faces free. Kenan with the cape is only in the wide shot at the car, in the right-hand pane. For the sleeve the two duck and Kenan goes to the chair: nobody behind the glass. The car stands 92 units closer to the door, the clock behind the glass 43 units further left, the camera is 1.18 × closer in the first shots, 1.13 × in the shot at the car and 1.05 × in the sleeve.
3. **The grab.** Dino dives past low behind Haris's back and comes up on the other side.
4. **The fists** go up along the outside of the body.
5. **Bubbles.** "šišaš me džabe / godinu dana!", "Na svoju svadbu / kasnio dva sata!" (set at 0.9 size, so that the clock stays free) and "Chairo svakom klijentu / javi na vrijeme." are one bubble each. Edin's tail in the choir touches his hair.

**Line times (s):** l1 0.10-2.42 · l2 2.60-5.51 · l3 5.81-6.72 · l4 6.90-8.76 · l5 9.01-9.59 · l6 10.24-11.27 · l7 + choir 11.52-12.87 · l8 13.20-14.73 · l9 15.88-16.44 · l9b 18.09-19.74 · l10 20.99-22.39 · l11 22.57-23.08 · l12 23.24-23.82 · l13 25.17-26.27 · l14 27.02-27.52 · l15 27.87-28.81 · l16 30.71-31.74 · l17 32.16-32.67 · l18 34.82-36.34 · l19 36.58-37.67 · l20 38.02-40.27 · l21 40.82-41.54 · l22 41.82-43.98 · CTA 44.23-46.31.

**Gaps (s):** l1-l2 0.18 · l2-l3 0.30 · l3-l4 0.18 · l4-l5 0.25 · l5-l6 0.65 · l6-l7 0.25 · l7-l8 0.35 · l8-l9 1.15 · l9-l9b 1.65 · l9b-l10 1.25 · l10-l11 0.18 · l11-l12 0.16 · l12-l13 1.35 · l13-l14 0.75 · l14-l15 0.35 · l15-l16 1.90 · l16-l17 0.42 · l17-l18 2.15 · l18-l19 0.24 (was 0.18, so that "Kasniš!" stays up 0.86 s) · l19-l20 0.35 · l20-l21 0.55 · l21-l22 0.28 · l22-CTA 0.25 · end hold 0.7.

**Beats (s):** face 0.95 · from the look at the clock to the line 0.43 · run 0.62 · 16:59 at 24.82 · bips 26.52 and 26.82 · sleeve 1.24 (v6 1.42) · 17:00 on the doorstep 0.80 · stroke 1.16 · finished head before the line 0.41 · phone at full size 2.63.

**Shortest bubbles (s):** single words "Jesam!" 0.81 and "Jesam." 0.82 (word + 0.3) · "Evo me!" 0.86 · "Kasniš!" 0.86 · "Na nulu." 0.87 · "Pet i tri!" 0.89 · "Siguran?" 0.91. Nothing else under 0.93. "Jesam." and "Siguran?" are both up for 0.15 s.

**Measured on v7-final** (voice over effects and loudest effect: on the build's own tracks)
- -14.3 LUFS, true peak -1.6 dBTP. `npm run check`: 0 errors, 1 warning (`dead_stretch`, known).
- 5.56 syll/s, median 5.60, max 6.48 (as v6).
- Voice over effects while the voice sounds: lowest l10 9 dB, then l14, l15 and l16 11; the rest 12-19.
- Floor in the gaps (10th percentile) -29.2 dB (shop bed 0.8 dB higher than in v6). Silence only 16.75-17.65, his face, broken by the swallow.
- Loudest effect = the stroke -8.5 dB over 200 ms, next -11.6.
- Bips: light and sound start on the same frame, both times.
- Cuts: 15 of 15 are one clean jump. Clock per shot as in the SPEC table.
- Face over face at the grab: 0 frames with the two face centres closer than 80 units (a head is 120 wide).
- Whisper large-v3 on the final mix, in one piece: every line there and in order. Misheard as before: "i minut" → "minuta", "pod tušem" → "potušen", "brate" → "prate", "taman" → "tamaj", "Chairo" → "Čeiro".

**Looked at:** page strips at 10 fps of the whole film (before the last small fixes); 30 fps for the run and the block, the two men rising and the fists, the grab, the handshake, the end of the stroke; v7-final at 5 fps in tiles 240 px wide, all cuts, the grab at 30 fps, two street frames at full size.
**Not looked at closely:** threshold, phone move and outro only at 5-10 fps; the two men rising was seen at 30 fps before Tarik was set 0.1 s later, afterwards only at 5 fps.

**Not verified:** nobody has listened to it.

**Weakest shots**
1. The shot at the car is full: five heads and the car. Dino's left arm and the edge of Kenan's head are cut by the frame, and the key is half hidden by the car's mirror.
2. The dive behind Haris is about 0.4 s; for some frames only Dino's hair and legs are seen.
3. While Edin and Tarik duck, Haris's head covers part of Tarik's for 2-3 frames.
4. The bet, 0-5.7 s, is still one two-shot. In l4 Tarik is cut by the left edge.
5. The car in the first street shots is only nose, headlight and bumper.

## Round 3 (2026-12-24) · renders/v8-final.mp4 · 43.10 s (job: `handoffs/round-3.md`; one render used, no v9)
Contact sheet, 2 fps: `snaps/v8-contact.jpg` · every cut, 3 frames each side: `snaps/v8-cuts.jpg` · key stills: `snaps/key/`. After the render only the mix changed (l10 and l14 +1 dB, the two door thumps -1.5 dB), put on the same picture.

**What changed from v7**
1. **"minut".** The owner was right: with "minut" Srećko says "minuta" (a voiced vowel of 105-125 ms at -3 dB right after the t). With `say: "...i minutt, šišaš..."` he doesn't; nothing had to be cut. Of 19 takes, 5 were clean in both the waveform and Whisper (minutt at +9, +10, +11 % and with a full stop, minuut); plain "minut" with any punctuation always had the vowel.
2. **The call.** Only Haris says it. One bubble, its tail ends on the phone. For that the phone went to Dino's other hand, on the side of the bench (on the old side the quiff was always between bubble and phone). Finger up and still, mouths shut, grins growing, all laugh on the last word. The phone goes down to his side; his face shot therefore uses the empty hand (mirrored). Choir code deleted (cues, sounds, `also`, `with`, two voices).
3. **"Dođi na nulu!"** Kenan, +1.5 dB. "Na nulu." is out; the chair shot is 0.63 s, silent, clipper click at 0.24.
4. **47.0 → 43.1 s.** Gaps as in round-3; every rate +4 points except l10 (+2, it would have been 6.77 syll/s) and l16 (+4 %, new line).

**Line times (s):** l1 0.10-2.35 · l2 2.49-5.31 · l3 5.53-6.42 · l4 6.54-8.33 · l5 8.53-9.10 · l6 9.65-10.66 · l7 10.86-12.14 · l8 12.49-13.97 · l9 14.87-15.42 · l9b 16.82-18.42 · l10 19.47-20.84 · l11 20.96-21.45 · l12 21.57-22.14 · l13 23.29-24.35 · l14 25.00-25.49 · l15 25.79-26.71 · l16 28.31-29.28 · l18 31.64-33.12 · l19 33.36-34.41 · l20 34.69-36.87 · l21 37.27-37.98 · l22 38.18-40.27 · CTA 40.47-42.48.
**Beats (s):** face 0.81 · look at the clock 0.34 · run 0.57 · 16:59 at 23.00 · bips 24.57 and 24.85 · sleeve 1.03 · 17:00 on the doorstep 0.73 · chair 0.63 · stroke 1.05 · finished head 0.36 · phone at full size 2.41.
**Shortest bubbles (s):** "Jesam." and "Jesam!" 0.80 · "Evo me!" 0.83 · "Kasniš!" 0.84 · "Siguran?" 0.90. More than two words: none under 0.95 ("Pet i tri!" and "Ti si znao!" appear 0.12 s before the voice for that).

**Measured:** -14.3 LUFS, true peak -1.9 dBTP · 5.75 syll/s, median 5.78, max 6.70 · voice over effects: lowest l10, l14, l15 9 dB, rest 10-16 · floor in the gaps -30.0 dB (v7 -29.2) · silence 15.70-16.20 (his face) · loudest effect = the stroke -8.6 dB over 200 ms · 15 of 15 cuts are one clean jump · `npm run check` 0 errors, 1 known warning.
Whisper large-v3 on the final mix: every line, in order, "i minut". Misheard: "kasnio dva sata" → "kasnije od dva sata", "Važi" → "Baši", "pod tušem" → "potušen", "brate" → "prate".

**Not verified:** nobody has listened to it.

**Weakest shots:** the shot at the car (full, as in v7) · the dive behind Haris (about 0.4 s) · the plan, now with a shorter look at the clock · the bet, one two-shot for 5.4 s · Kenan nearly still on "Dođi na nulu!".

### v9 (same round, the one shown) · renders/v9-final.mp4 · 43.17 s
Only l4 "Na svoju svadbu kasnio dva sata!" changed from v8: rate +12 → +8 % (the same voice file as in v7), +1.5 dB, and the cloth sound of the shrug that lands on "kasnio" -14 → -24 dB. Everything after l4 starts 0.07 s later than in the v8 times above; nothing else moved.
Why: in the v8 mix Whisper read "kasnije od dva sata". Now: the voice alone is right 3 of 3 times, the mix 2 of 3 as a clip, and still "kasnije od" when the whole film is read in one go. To listen for.

## Round 4 (2026-12-24) · renders/v11-final.mp4 · 45.90 s (job: `handoffs/round-4.md`; both renders used)
Contact sheet, 2 fps: `snaps/v11-contact.jpg` · every cut, 3 frames each side: `snaps/v11-cuts.jpg` · key stills: `snaps/key/`.
v10 (45.77 s) was rendered first; in it Whisper read "kasnio dva sata" as "kasnije od dva sata" and once "Dođi" as "Tođi". v11 = the same film with these two words repaired. Show v11.

**What changed from v9**
1. **They laugh.** Kenan smiles for 0.16 s after "Dođi na nulu!", straight cut, 1.00 s: Tarik and Edin roar on the bench (Tarik bends over and slaps his knee twice, Edin points at Dino), Dino stands by the door, furious, quiff perfect, Haris beside him smiles along. The sound starts on "-lu" (0.40 s before the cut), 9 dB lower under the chair, gone at the clipper click.
2. **Real voices.** 23 lines: 22 from the three takes + the ready cta. No take unusable, no line missing. Dino's laughs in the call are his own actor's.
3. For the words: chair creak at 16 -7 → -10, cape -4.5 → -9 (they sat on "Dođi"), chair creak on "Ti si" -15 → -20. Bubbles "Siguran si?" and "Pet i tri!" appear a little before the voice.

**Tempo:** Dino 1.0-1.25 (l1 1.16, l2 1.12, l4 1.12, l6 1.2, l8 1.25, l9b 1.0, l10 **0.82**, l12 1.2, l13 1.25, l15 1.15, l19 1.02, l21 1.05) · Kenan l3 1.06, l5 1.1, l16 1.05, l22 1.04, cta 1.0 · Haris l7 1.15, l9 and l11 1.2, l14 and l18 1.25, l20 1.04. l10 is slowed down: the actor says it at about 8 syllables/s.
**Line times (s):** l1 0.10-2.31 · l2 2.45-5.42 · l3 5.64-6.37 · l4 6.49-8.68 · l5 8.88-9.43 · l6 9.98-11.05 · l7 11.26-12.56 · l8 12.91-14.46 · l9 15.36-15.97 · l9b 17.38-19.11 · l10 20.16-21.48 · l11 21.60-22.12 · l12 22.24-22.80 · l13 23.95-25.35 · l14 26.00-26.62 · l15 26.92-27.71 · l16 29.31-30.47 · l18 33.93-35.42 · l19 35.66-36.83 · l20 37.11-39.39 · l21 39.79-40.71 · l22 40.91-43.21 · CTA 43.41-45.27.
**Beats (s):** laugh sound 30.23 · laugh shot 30.63-31.63 · clipper click 31.87 · stroke 32.36-33.41. All other gaps as in v9.
**Bubbles under 1 s:** "Evo me!" 0.83 · "Jesam." 0.83 · "Siguran si?", "Siguran?", "Čekaj, brate!", "Kasniš!" 0.87 · "Jesam!" 0.90 · "Pet i tri!" 0.97. More than two words: none under 0.95.

**Measured:** -14.2 LUFS, true peak -1.8 dBTP · 5.45 syll/s, median 5.53, max 6.80 (target was 5.6-5.9: the actors stretch the short shouts) · voice over effects: lowest l10, l14, l15, l16 9 dB, rest 10-17 · floor in the gaps -29.1 dB (v9 about -30) · silence 16.20-16.70 (his face) · loudest effect = the stroke -8.6 dB over 200 ms, then the new laugh -11.4, the laugh in the call -12.4 · 16 of 16 cuts are one clean jump · `npm run check` 0 errors, 1 known warning.
**Whisper large-v3 on v11-final, line by line:** right: "i minut", "kasnio dva sata", "Dođi na nulu", "dva sata ranije". Misheard: "brij me" → "brime", "Siguran si" → "Siguran se", "pod tušem" → "potušim", "Otkud ti" → "Otkud ti je", "Haris" → "Harris", "Chairo" → "Ceyro". On the voice track alone also l7 (phone filter) "krenu vas sam", l16 "Dodj", l21 "Čišći znao". Read in one go it skips 28-41 s; cut from 26 or 28 s on it reads all of that.
"kasnio dva" stays borderline: 6 of 8 cuts right, the 2 wrong ones also contain the end of the line before.

**Not verified:** nobody has listened to it: whether the laughs are warm, whether they fit the two men, whether the three actors sound like one room, how l10 sounds slowed to 0.82.

**Weakest shots:** the shot at the car (full, unchanged) · Kenan nearly still on "Dođi na nulu!" · the pointing hand in the laugh shot is small and held low, the finger reads, the arm less · in the laugh shot hair is cut by the frame on both sides, and the clock by a few pixels · the bet, one two-shot for 5.4 s.
