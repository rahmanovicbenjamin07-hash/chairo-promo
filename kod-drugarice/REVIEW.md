# Kod drugarice: review log

## v1 (2026-12-14)
Delivered: `video/Kod drugarice v1.mp4` (= `renders/v1b-final.mp4`, 28.1 s). -14.1 LUFS, true peak -1.8 dBTP.
Built from bivsa (engine, Miro's hands) without the phone/app layer. New: the newspaper (page turn, squeeze), the handlebar moustache
(`handle` in lib/people2d.js, width = pose `stSX`), the grey freeze in lib/film.js.

- Check: 0 errors, 1 expected warning (the checker cannot see motion drawn by code).
- Looked at: stills of every beat, then the first render at 3 frames a second; after the last fix (clock digits, hidden legs) five frames.
- v1.mp4 -> v1b.mp4: clock digits smaller, the father's hidden standing legs removed.

## Weakest points
- The hook shot is calm and 3.9 s long.
- The narrator + the colour change + the card take about 7 s after the freeze; Chairo is only named at ~25 s.

## Not checked
- Nobody has listened to the sound. The five key lines were understood by local speech-to-text one by one; the full mix was not understood reliably.
- The voices are free stand-ins; with real voices the times move and the film has to be looked at again.
- The app-button overlay tool was not run; bubbles and the card sit in the same places as in bivsa.
- Music: music-swing is also used in `direktor-kasni`; download the track again for a final version.

## v2 (2026-12-14, the owner's notes on v1)
1) the barber was too big; 2) the client looked like a child; 3) the father should sit on a couch under the clock, in the background; 4) no sounds and
no cut to him while he is described, it just happens behind them; the camera flows barber <-> client and goes to him when he talks; 5) a better moustache.
- Miro drawn at 79 % (wrapper `dM` / `gM`), ginger. Client: stubble, swept-back messy hair (`messy`), smaller head (`headS`), 112 % body.
- Couch + father at depth Z 1200 under the clock; wall at Z 1300. Camera = one list of stops (4-cam.js `K`), 0.5 s flows instead of whips.
- All effects before the reveal removed, whooshes too. Left: paper squeeze / down, the freeze, the two pops for the times, the paper left on the couch, the card.
- Moustache redrawn (strands, thin curled tips), sits under the eyes.
Check: 0 errors, 1 expected warning. Looked at: stills, then the render at 3 frames a second. -14.0 LUFS, true peak -1.7 dBTP. Delivered:
`video/Kod drugarice v2.mp4` (= `renders/v2-final.mp4`, 28.4 s). v1 source: `source-v1/`. Nobody has listened to the mix; voices are still stand-ins.

## v3 (2026-12-14, the owner's notes on v2)
1) couch too plain; 2) cape too big, client too small, barber "2 metres tall"; 3) shop name centred, barber poles left + right; 4) a normal clock under the
name; 5) a shining forehead; 6) he rips the paper, no squeezing; 7) the end scene 2 s instead of 3.
- Barber 74 % and lower, client 120 %, fitted cape, forearms on the rests. Couch: buttons, seams, a dark gap, lighter seat top, piping.
- Wall: name + round clock (17:04) on one axis, two poles whose stripes climb (still in the freeze). The barber's bubbles stand beside his face (3 lines allowed).
- Shine: fixed highlight on the dome + a slow sweep of light at "celav" and in his first close-up.
- Rip: `c.rip`, two jagged halves (`halfG`), scraps that land on the floor; sound `tear-short.mp3`. The paper is whole again when the colour returns.
- End card lands on the narrator's last word; `filmEnd = logoUp + 2.0`.
Check: 0 errors, 1 expected warning. Looked at: stills, then the v3 render at 2 fps, the rip again in v3b. -14.1 LUFS, -1.7 dBTP. Delivered:
`video/Kod drugarice v3.mp4` (= `renders/v3b-final.mp4`, 27.4 s). v2 source: `source-v2/`. Nobody has listened to the mix; voices are still stand-ins.

## v4 (2026-12-14, the owner's notes on v3; he goes one thing at a time)
Hide the client's hands; better chair; more detailed hair + beard that does not cover everything; the couch was too shiny.
- Hands gone, arms under the cape (extra folds, a soft shade). Chair: ribbed back, headrest, slim padded arms on brackets, column, foot plate.
- Hair (`messy`): drawn lock by lock (`lock()` in lib/people2d.js), faded sides. Beard (`beard: "trim"`): a trimmed jaw band + moustache, skin around the mouth.
- Couch: plain cloth, no buttons, no light lines, close greens, stitches. Miro's elbows moved off the new hair in the "no, no" gesture.
Check: 0 errors, 1 expected warning. Looked at: stills, then the render at 2 fps. Sound unchanged from v3. Delivered: `video/Kod drugarice v4.mp4` (27.4 s). v3 source: `source-v3/`.

## v5 (2026-12-14, the owner's notes on v4; the chair is approved, do not touch it)
Clear difference between hair and beard, a clear hairline, less texture so client and barber match, a smaller newspaper.
- Hair + beard flat, one colour each, same language as the barber's. The sides stop at the top of the ear, the beard starts under it (skin between), beard one shade lighter.
- Newspaper 78 % (`PSC` in 3-pose.js), just enough to hide his head; the halves, the hands and the paper left on the couch follow.
Check: 0 errors, 1 expected warning. Looked at: stills, then the render at 2 fps. Sound unchanged. Delivered: `video/Kod drugarice v5.mp4` (27.4 s). v4 source: `source-v4/`.

## v6 (2026-12-14, the owner's notes on v5)
The barber's red cheeks gone; things were not in real proportion.
- One scale for the whole set: 3.8 units = 1 cm, a man = 178 cm. Found: heads too big for the bodies, father + couch ~30 % too small, the client's shins too short, clock + comb too big.
- Barber `MS` 0.83, client `GS` 1.25, father + couch `FS` 1.25 about the floor; every head `headS` 0.8-0.82. Newspaper `PSC` 0.66 inside the bigger father (about the same size as in v5).
- Chair: same look; the column is 24 longer with the foot plate lower (room for real legs), the headrest narrower (it showed beside his ear).
- The father's elbows hang beside his body; his close-ups and the barber's shots reframed.
Check: 0 errors, 1 expected warning. Looked at: stills, then the render at 2 fps. Sound unchanged. Delivered: `video/Kod drugarice v6.mp4` (27.4 s). v5 source: `source-v5/`.

## v7 (2026-12-14, the owner's idea): the bat
He puts the newspaper beside him, pulls a full-size baseball bat out of his jacket pocket, one turn, taps it into his other palm. Replaces the rip.
- Cues `down, pock, bat, swing, t1, t2, t3`; the fourth tap = the freeze. Pause before "Kod drugarice, kažeš?" 1.55 -> 2.62 s, filled by the bat; film 28.5 s.
- Drawn: `batG`, jacket pockets `pkt`, his fist + palm (`kHand` from 2a-hands.js). The bat is clipped at the pocket while it comes out. Jagged paper halves removed (kept in `source-v6/`).
- Sound: flap (paper down), soft whoosh (the turn), slap + thud on each tap. After the freeze the world resets: no bat, newspaper, 18:00.
Check: 0 errors, 1 expected warning. Looked at: the bat part at 10 fps, the film at 1 fps. -14 LUFS. Nobody has listened to the taps. Delivered: `video/Kod drugarice v7.mp4` (= `renders/v7b-final.mp4`).

## v8 (2026-12-14, the owner's notes on v7)
The bat comes out too slowly; the newspaper goes away while he asks for the girl's name; less waiting; the comment word is CHAIRO; the barber's wrists looked strange.
- `c.down` now sits on f2 ("A kako se zove cura?"), hands on his knees after it. The bat comes out in 0.34 s (was 0.66). Pauses: before f2 0.58 -> 0.34 s, before "Kod drugarice" 2.62 -> 1.3 s. Film 26.9 s.
- End card word FRIZER -> CHAIRO (`endCta.word`).
- Barber: elbows re-posed in every gesture so the forearm points where the hand points; `drawKenArm` limits the wrist to 32 degrees.
Check: 0 errors, 1 expected warning. Looked at: every hand movement at 10-15 fps, the father at 6 fps, the card. -14.1 LUFS. Nobody has listened. Delivered: `video/Kod drugarice v8.mp4`. v7 source: `source-v7/`.

## v9 (2026-12-14): the real voices
Takes from Downloads (21:00-21:03): b1 Ivan = the guy (5 lines), b2 Davor = the father (3), b3 Dominik = Miro (2), b4 Sara = the narrator (2). Cut by `tools/split-takes.mjs`. Tempo: guy 1.18, Miro 1.16, father 1.1, narrator 1.15.
- Word starts of "Večeras", "Rekla" and "Sve" corrected from the spectrogram (`assets/vo-takes/words.json`). Ivan laughs before "Sve!"; the bubble waits for the word. "Maja." was recorded quietly and is raised 10.5 dB.
- "kažeš?" bubble comes 0.18 s later: it covered the father's face during the camera move (also in v8).
Check: 0 errors, 1 expected warning. 26.9 s, -14.1 LUFS, true peak -2.1 dBTP. Speech-to-text on the final mix (before the bubble fix, same sound) found all 12 lines. Looked at: 2 fps. Nobody has listened to the mix. Music still needs a fresh track. Delivered: `video/Kod drugarice v9.mp4` (= `renders/v9b-final.mp4`). v8 source: `source-v8/`.

## v10 (2026-12-14): new first line
Owner's new Ivan take of g1 (Downloads 21:18) = raw `b5.mp3`, replaces g1 from b1; tempo 1.18 as before; word starts measured on the spectrogram. Everything after it moves 0.15 s. 27.05 s, -14.1 LUFS, true peak -2.2 dBTP. Check: 0 errors, 1 expected warning. Looked at: 2 fps. Speech-to-text heard every line except "Maja." (heard in v9, same take and level). Nobody has listened to the mix. Delivered: `video/Kod drugarice v10.mp4`. v9 source: `source-v9/`.

## v11 (2026-12-14, owner: the part from putting the paper down to "Kod drugarice, kažeš?" is too slow)
Paper down -> end of "kažeš?" 4.6 -> 3.4 s. Pause after "Maja." 1.3 -> 0.5 s; "Kod drugarice, kažeš?" tempo 1.1 -> 1.35; "A kako se zove cura?" 1.1 -> 1.22; gaps before f2 / g5 0.24 / 0.18; three taps instead of four (`t2` removed), he starts talking while the bat swings; freeze 0.12 s after the line. First render hid the bat pull in the camera blur: the camera now leaves 0.16 s earlier. 25.65 s, -14.1 LUFS, true peak -2.1 dBTP. Check: 0 errors, 1 expected warning. Looked at: this part at 10-15 fps. Speech-to-text hears both lines. Nobody has listened. Delivered: `video/Kod drugarice v11.mp4` (= `renders/v11b-final.mp4`). v10 source: `source-v10/`.
