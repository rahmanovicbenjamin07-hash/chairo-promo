# REVIEW

## Round v1 (2026-12-17) · deliver renders/v2.mp4 (Telegram copy: v2-tg.mp4)
38.60 s, −14.1 LUFS, true peak −2.2 dBTP (tg: −14.2 / −2.1). `npm run check`: 0 errors, 1 warning ("dead stretch" = the checker does not see the drawn world move).

**Do not use v1.mp4 / v1-tg.mp4:** "I ja." (19.7 s) was clipped, with +51 dB of gain (the take is too short for a LUFS reading, ffmpeg returned −70), and peaked at −0.2 dBTP. Fixed in tools/build.mjs (too-short takes are levelled by RMS). v2 has the same picture (PSNR infinite) and the corrected mix. `*-raw.mp4` = renders before the mix was put on.

Lines: l1 0.08, l2 1.44, l3 3.54, l4 4.77, l5 7.50, l6 8.66, l7 10.69, l8 11.79, l9 14.34, l10 15.51, l11 17.57, l12 18.62 / 19.68 / 19.99, l13 20.80, l14 22.26, l15 23.44, l16 25.70, l17 26.86, l18 28.71, l19 30.09, l20 31.09, l21 32.83, l22 34.76, outro 36.60–37.99.
Cuts: 3.32, 7.38, 10.47, 14.22, 17.47, 22.14, 28.47.

Looked at: snapshots at line starts, app states and about every 0.5 s; the final file every 0.5 s (small) and two frames each side of all 7 cuts; bench pan, mic swing and outro entrance at ~15 fps; the app screens and outro larger. Phone raises were seen in single steps, not at 15 fps.
Sound is measured, not heard: voice over music at least 14 dB, voice over effects about 10 dB or more in every line (tightest l7, l22, l8), no silence over 0.25 s under −45 dB. Effects start within about 30–70 ms of their cue, except the send whoosh (185 ms) and pan whoosh (160 ms), which swell in.

Different from NARACIJA.md:
- 38.6 s, not about 37 (the reporter already speaks at +20 %).
- Invented on-screen text: "Imaš mjesta danas?", the other message previews and names, "Dolazni poziv", "Propušten poziv", the names of the other bookings, "Ferhadija 12".
- Mirza's message and Dino's call come back during line 22, so the question to the barber has a reason.
- The "Novi termin" push is also shown as a card over the shop, because it is small on the phone.
- The camera pushes in on lines 15 and 20 so the app reads at its real type size.

Whisper (local, large-v3) vs script: l13 "Stojeći" for Stojećih, l18 "E din, petak u pjet" (single take: "1. petak u 5"), l15 "Na Čeiro", cta "frizeru" for FRIZER, l3 and l7 without the question. The rest matched.

Known flaws: in lines 4, 19 and 20 the phone covers most of Faruk; Kenan's and Edin's heads touch the right edge in the app close-ups; bubbles of lines 4, 15 and 20 overlap the phone's top edge; "Zakazano" is small at the app's true size; the hand under the phone is large.
Weakest: 20.6–22.1 "Ima. Stojećih." (Faruk is cut off and the bench is already gone, so the joke rests on the words), and 28.7–30.8 (Kenan looks at a lock screen, little moves).

SFX: all from the repo except `assets/sfx/dial-425.wav` (425 Hz ringback tone, generated with ffmpeg). `dl/cloth.mp3` = https://freesound.org/people/WasabiWielder/sounds/334219/ (CC0).
Not verified: nobody has listened to it; the two flat questions and "Edin" need an ear; not seen on a phone.

## Round 2 (2026-12-17) · deliver renders/v3.mp4 (Telegram copy: v3-tg.mp4)
38.84 s, −14.1 LUFS, true peak −2.2 dBTP (tg: −14.2 / −2.1). `npm run check`: 0 errors, 2 warnings (dead stretch as before; the name strap's shadow sits at z-index −1, it renders correctly). Same voice files, text, outro design and music.

1. Phone hand: new `HandPhone.grip()` + `bArm` (shoulder, sleeve, elbow, wrist), drawn behind the body. 5.0–7.3, 23.4–27.4, 31.2–32.5.
2. Phones move on one path: Edin holds his from the cut (22.1), raises it 23.0–23.6, puts it behind his hip 27.4–27.9; Kenan's comes from and goes back behind his hip (4.6, 30.7, 32.6).
3. Street framing from mid-thigh up with a slow push; shop shots tighter (counter phone moved closer to Kenan).
4. Straps: two lines, 96 / 48 px, over a soft dark lower gradient.
5. 20.5–22.1: Kenan stands beside the two standing men; one lifts a hand, the other nods. He changes place while the camera is on the bench.
6. 28.5–32.5: card over the shop, clipper stops on "Koji je to?", Faruk shrugs, then Raspored comes up already open. Lock screen removed.
7. Launch screen 23.1–24.1, time step 24.1, tap 25.3, "Zakazano" held 2.0 s.
8. 33.5–34.5: the hair is masked by the clipper's own path.
9. Phone 490 px wide; phone, head and bubble have separate space.
10. Bench men spaced apart.

Side changes: line 21 starts 0.25 s later (film +0.25 s); sounds: clipper stop at 30.0, cloth at 32.6, the app-open click removed; five bubbles now break into two lines; the launch icon is drawn 132 pt wide (the app sets 76) so it reads.
Weakest: 18.2–21.0 (quick pan to the bench and back), 10.5–11.7 (still the widest shop shot, bubble touches the sign).
Not verified: nobody has listened to it; not seen on a phone.

## Round 3 (owner's notes on v3) (2026-12-17) · deliver renders/v4.mp4 (Telegram copy: v4-tg.mp4)
39.03 s, −14.1 LUFS, true peak −2.2 dBTP (tg: −14.2 / −2.1). `npm run check`: 0 errors, the same 2 warnings as before (strap shadow z-index, dead stretch).

1. Mirza, 1.4–3.3: both hands stay on the phone; thumb press = send (1.9–2.1), then head and phone rise slowly (2.2–2.9).
2. + 3. Kenan, 3.7–7.4 and 30.0–33.4: no hand-over. The clipper lowers in the cutting hand and stays there. The other hand takes the phone from its stand on the counter (the one Dino rings on), holds it at the right of his head (0.55 s) and puts it back there. Line 13: comb left, clipper right, both stay put.
4. Elbows: `drawArm` (lib/engine2d.js) no longer flips sides by sign tests; each Kenan pose names its elbow (beside the hip: hand ±62, elbow ±63 from his middle) and eases to it.
5. Line 22 "Frizeru, je l' istu muku mučiš?", free edge-tts, reporter's voice and settings, cut at 2.00 s because of a voice blip after the last š. It is 0.18 s longer, so the outro starts 0.18 s later.

`node tools/arm-check.cjs` (new: joints of every drawArm / phone arm, all 1171 frames): 0 elbow leaps (over 20 units per frame), 0 moves over 34 units per frame (most: elbow 13, hand 23; a person is 432 high). 18 times the hand swings past the elbow, so the elbow ends up on the other side of the shoulder–hand line; the elbow itself moves 12 units or less there. Dino's arms and the standing men's other arms are people2d's own and are not in this check.

Side changes: camera in lines 4 and 20 is wider (Kenan smaller, only Faruk's hair and cape at the left); the phone covers the corner of the BRKO BARBER sign; the mic drops under the phone; Kenan glances right at the phone; those bubbles moved left. Scene 3 opens with the comb held upright and the clipper stays low in line 13 (v3 raised it). Arm moves are slower (0.35–0.6 s). Edin's arms, the waving man and the third man on the bench have new elbows. No sound was moved or changed.
Not verified: nobody has listened to it; not seen on a phone.


## Round 4 (owner's notes on v4) (2026-12-17) · deliver renders/v5.mp4 (Telegram copy: v5-tg.mp4)
37.1 s, −14.1 LUFS, true peak −1.9 dBTP (tg: −14.1 / −2.0). `npm run check`: 0 errors, the same 2 warnings (strap shadow z-index, dead stretch). Arm check: 1113 frames, 0 elbow leaps, 0 jumps.

1. 29.5–32.4: "A, on se sam upisao." / "Nismo se još čuli.", voice and bubbles. The stripe passes over Edin's row from "on" (29.9). Music stops at 31.0, clipper 31.4–32.4 (0.95 s over the hair, was 1.0).
2. 32.65 her voice, 32.75 the glass + "Frizeru, je l' istu / muku mučiš?"; 35.0 "Napiši / FRIZER / u komentar" + the small line; both stay to 37.1. The bubble goes as the glass starts. The clipper lowering, mic swing, Mirza's message and Dino's call start 0.3 s or more after the glass, buzz / ring / whoosh at about half volume (effects 13 dB under her voice).
3. Voices, all ElevenLabs eleven_v4: Sara reporter, Ivan Kenan, Martin Mirza, Dominik Dino, Slobodan Tarik, Davor Edin, Boris / Jusuf / Luka bench. Tempo 1.1 (Tarik and bench 3: 1.12). 10 calls, 812 characters, 1 retry call (lines 3 and 7: first takes sounded like statements). "Napiši FRIZER u komentar!" is Sara's take from dvanaest-recenzija (`nar-b`; the new one was heard "Natiši"). Remaining quota could not be read (the key has no permission).

Lines: l1 0.08, l2 1.44, l3 3.49, l4 4.81, l5 7.17, l6 8.14, l7 10.02, l8 11.21, l9 13.42, l10 14.38, l11 16.61, l12 17.61 / 18.66 / 19.13, l13 20.34, l14 21.74, l15 22.74, l16 24.75, l17 25.81, l18 27.29, l19 28.61, l20 29.45, l21 31.50, l22 32.65, cta 34.96–36.30.
Cuts: 3.33, 7.06, 9.80, 13.30, 16.51, 21.62, 27.05.

Whisper large-v3 on the final file differs at: l4 "od jutra se" (jutros), l8 "ne javi" (ne javim; medium hears "najavim", formants show "ne"), l18 "Edim" (Edin in the tg copy), l20 "A" missing on the whole file but heard when the passage is checked alone, cta "frizeru komentar".

Side changes: 0.5 s pause before line 21 (was 0.55; over the 0.3 s limit, the phone goes back and the clipper starts there); cut to the shop 0.16 s before line 3 (was 0.22); clipper in line 13 quieter (it covered "Stojećih") and 0.2 s later; music 5 dB lower under line 2 and held down 0.1 s past every line; +7 dB on the last syllables of lines 2 and 8; film holds 0.8 s after the last word (was 0.6).
Build: `node tools/eleven-v4.mjs` → cut → `transcribe.mjs --free` → `tools/v4-pick.mjs` → `tools/fix-words.mjs` → `node tools/build.mjs`. Edge takes: assets/vo-takes/edge/.
Not verified: nobody has listened to it; not seen on a phone.

## Round 5 (owner's note on v5) (2026-12-17) · deliver renders/v6.mp4 (Telegram copy: v6-tg.mp4)
39.2 s, −14.0 LUFS, true peak −1.9 dBTP (tg: −14.0 / −2.0). `npm run check`: 0 errors, warnings as before.

Sara says the whole sentence in one new take (`cta6`, 67 characters, 0 retries, tempo 1.1); the question keeps its v5 take (median pitch 234 vs 250 Hz, same level).
Voice: question 32.65–34.76, sentence 34.96–38.38 ("i" 36.58, "šaljemo" 36.67). Text: question 32.79, "Napiši / FRIZER / u komentar" 34.98, "i šaljemo ti Chairo besplatno" 36.57 (54 px bold, was 43 px; x 194–887, one line). Hold 0.8 s.
Against v5: picture identical to 32.87 s (frame 987; after that only the slow camera drift behind the glass, spread over a longer ending), sound sample-identical to 34.96 s (`mixGains` in config.js replays v5's master gains; without it the global gain moved 0.2 dB and line 2 was heard "odgovorim" again).
Whisper on the mix: large-v3 "Napiši frizeru komentar i šaljemo ti čeiro besplatno"; medium "beskladno" for besplatno (word-exact on the raw take).
Side changes: Faruk and Kenan blink twice more behind the glass; Dino's phone rings quietly to the new end; music fade moved to the new end.
Not verified: nobody has listened to it; not seen on a phone.
