# REVIEW · Ista svadba

## Round 1 · v1 (49.8 s)
Built: whole film, three app screens, free edge-tts voices, music edit, sound.
Measured: −15.1 LUFS, true peak +1.3 dBTP (fails). Check: 0 errors.
Seen: Mirza's bubble tail over his face, Kenan cut off in line 17, bubbles over faces while the camera travels, barbers entering all at once, Faruk's avatar badly cropped.

## Round 2 · v2 (49.2 s)
Changed: lean-ins spread over line 1, tighter ensemble shots, Adnan's phone and Amar's pointing hand in frame, bubbles start after the camera move, bigger outro line, avatar crop, shorter gaps.
Measured: −15.0 LUFS, +1.3 dBTP, still at 23.5 s.
Seen: Adnan's bubble tail over Amar's text, "Treći si." with Kenan at the frame edge and its bubble running into the next shot.

## Round 3 · v3 (49.4 s)
Changed: cause of the peak fixed in our tools/build.mjs (a line under ~0.5 s measured as silence and the three "Svi." got ~18 dB too much gain; now measured looped). Bubbles above fixed, "Treći si." reframed.
Measured: −14.0 LUFS, true peak −1.8 dBTP (final mp4). Effects 8.8 dB or more under the voice on every line. `npm run check`: 0 errors, 1 warning (dead_stretch: the checker can't see the drawn world).
Whisper large-v3 on single takes, mismatches: k5 "zvatik" (zvati), m16 "Kotvaruka" (kod Faruka), f20 "Ja sam rekao" (Jesam rekao), n23 "dvojce" (dvojice), n24 "10 sati", cta "Frizeru" (frizer u).
Whisper on the finished mix: whole-film pass skipped line 18, but it reads right when that stretch is cut out ("Sa čeirom slobodan dan traže u aplikaciji"); other differences in the mix: "tri prizira" (tri frizera), "u oktobro" (u oktobru), "Ja sam rekao" (Jesam rekao), "Frizeru u" (frizer u); only one of the three "Svi." is written out (they overlap).

Weakest moments: 14.4–16.4 s (Kenan's close-up, hardly anything moves), 1.5–4.8 s (ensemble, Adnan and Faruk half cropped, floor visible), 24.3–30 s (app steps fast, small text).

Not verified: nobody has listened to it. Levels are measured, not heard; free-voice pronunciation of Faruka, Jesam and zvati is doubtful.

## Round 4 · v4, v5, v6 (47.4 s, was 49.4 s)
Fix round from a 14-point list. v4 = all points, v5 = faults seen at 10 fps in v4, v6 = three leftovers from v5.
Voices, lines, order, music and looks unchanged. No new takes, no ElevenLabs.

Changed
- App (lib/svadba-app.js, compared with the growth-features source): "Praznik" chip gone, left calendar arrow, note field "Poruka za vlasnika (nije obavezno)", invented "Nova godina" row replaced by the app's empty state "Nema neradnih dana", finger dot gone before a card slides.
- 0.8-4.8 s: Amar, Adnan and Faruk enter one by one with a sound each; one "Svadba" bubble per head.
- 13.6-16.1 s: three lean-ins one by one, Kenan checks an empty palm, clipper clicks on at 15.9 and Haris flinches.
- 24.6-29.2 s: set, hand and phone pushed in together to about 820 px phone width.
- 29.3-32.9 s: Kenan never has the small phone while the big one is up. Odbij tap 32.4, card out, phone down 32.6, cut to "Amare, ti radiš." 32.9.
- 35-37 s: Tarik books at 15:05, shoulder, hoodie and arm in frame.
- 41.4-43.3 s: wedding phone in Kenan's hand beside his head, camera pushes in, lowered over 0.5 s.
- Outro label 37 px (was 33).
- Shop sign, calendar and clock moved up and left to free wall for bubbles.
- Bubbles can follow the head (`rel`) while the camera moves (lib/engine2d.js).

Measured
- v6.mp4: 47.47 s, -14.1 LUFS, true peak -1.7 dBTP. v6-tg.mp4: -14.1 LUFS, -1.9 dBTP.
- `npm run check`: 0 errors, 2 warnings (dead_stretch: the checker can't see the drawn world).
- v5 viewed whole at 10 fps. v6 viewed whole at 2 fps, and at 10 fps only where it changed (19.2-22.4 and 32-35.2 s).

Weakest moments: 20.5-22.4 s (Mirza covers Tarik's chin, then Kenan stands beside a lot of empty shop and floor), 24.6-26.9 s (five app steps in 2.3 s, small print below the labels unreadable on a phone), 44.4-47.4 s (still outro card).

Not verified: nobody has listened to it; levels and sound timing are measured only. No new Whisper pass after the gaps were shortened. Not watched in real time, only as frames.

## Sound sources
msg-send: "Message Sent Swoosh", Qvantor, CC0, freesound 879792 · step: "Footsteps with floor creak", TheBuilder15, CC0, freesound 367050 · rewind-b: freesound 162493, CC0 · cloth: WasabiWielder, CC0, freesound 334219 · cape: freesound 844390 (from platio-na-maturi) · the rest from this repo.

## Round 5 · v7 (47.47 s), orchestrator's own review of v6
- 34.9-37.5 s: Tarik had three arms (a long drawn arm + the rig's sleeve + his own). Now the mirrored phone rig like Kenan/Faruk, other hand on his leg.
- 23.2-24.1 s: the phone waits for the REW sign to go. 22.5 s: Dino's "Svi." bubble sits at his head.
- Measured: -14.1 LUFS, true peak -1.7 dBTP (tg -1.9), check 0 errors, 1 warning. Picture differs from v6 only in those three places (PSNR).
- Whisper on the v6 mix (same voices and timing; lines 18-20 run separately): matches the script except "prizera" (frizera), "oktobro" (oktobru), "Dođi" (Dođe), "Ja sam rekao" (Jesam rekao), "Frizeru" (FRIZER u).
- Not verified: nobody has heard it or watched it in real time.
- Weakest: 24.6-26.9 s request steps fast; 21.4-22.3 s Kenan beside much empty shop; 44.4-47.4 s outro card still.
- Open, only recommended: about 0.7 s more for the request steps.

## Round 6 · owner's notes on v7
1. "the app videos are not looking like our app at all, you experimented a lot"
2. "00:09 whats the weird hand pull on all 3 barbers here, no need"
Done in v8:
- 1: lib/svadba-app.js rewritten as a direct port of the app's components (growth-features/src/components), checked against docs/design/frames and docs/marketing/screens. Removed: the light sweep, the "Zahtjev je poslan" toast (the form just closes, the request shows under Izuzeci as "Čeka"), the invented "Zakazano" screen, chevron back icons, cards flying out.
- Booking: real step 3/3 (bars, underlined sentence, drum wheels, Drugi datum) and the real "Vidimo se" screen.
- 2: the hands of the three barbers stay still at 0:09 (its sound is gone too).
- Film shortcuts left: the app opens straight on the right screen; Tarik switches barber in a cut.

## Round 7 · owner's notes on v8
1. Outro: "hoces ovo u svoj salon napisi frizer u komentar i dobijes besplatno".
2. After "Što baš ja?!" the reason is not "Treći si." but "Zadnji si tražio."
Done in v9 (48.72 s): both lines re-voiced (free edge-tts), bubble "Zadnji si tražio.", outro card "Napiši FRIZER u komentar" + white label "i dobiješ besplatno" (replaces "Chairo je besplatan za tvoj salon").
Whisper hears Kenan's stand-in take as "Zadnisi tražio": the free voice slurs it; fix with the final voices.

## Round 8 · owner's notes on v9
1. "its ok make voices" = ElevenLabs approved for the whole film.
2. "when guy in app switches to amar and books saturady is weird… its enough we show that they cant book the other guys".
Done in v10 (51.8 s): 2 done. 1 is PARTIAL: quota ran out. Real: Sara (all narrator lines, outro reused from pola-sest ctab), Martin = Adnan (d2, d9).
Still free edge-tts: Kenan, Amar, Faruk, Haris, Tarik, Dino, Mirza. To finish once there are credits (about 350): delete nothing, run
`node tools/eleven-v4.mjs` (assets/vo-takes/raw/prompts.json has the 7 missing "-all" calls), cut each at its pauses into the line ids
(kenan k3 k5 k12 k17 k21 k22 k26 · amar a2 a8 a22 a25 a27 · faruk f2 f10 f20 · haris h4 h6 · tarik t14 t17 t25 · dino i15 i17 · mirza m16 m17),
transcribe --free, tools/v4-pick.mjs, build. Edge takes are kept in assets/vo-takes/raw-edge/. Listen to Ivan's "Amare" (known mispronunciation).
Tempo: narrator 1.24, feature lines and outro 1.14.

## Round 9 · owner: "topped up, record the rest of the voices"
Done in v11 (52.2 s): all voices are ElevenLabs. Ivan Kenan, Luka Amar, Martin Adnan, Slobodan Faruk, Davor Haris, Boris Tarik, Dominik Dino, Jusuf Mirza, Sara narrator.
One call per character (the "-all" takes), cut at the pauses; 0 retries. Tempo 1.2-1.24; maxLength raised 52 -> 53.
To check by ear: "Zadnji si tražio." (both Whisper models write "Zadnje sitražio", as they did for every free take) and "Amare".
