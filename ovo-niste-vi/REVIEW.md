# Chairo — "Ovo niste vi" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 7 · 2026-12-22 · `renders/v8.mp4`, 46.9 s (Telegram copy: `renders/v8-tg.mp4`)

**Owner's notes on v7:** "at 00:13 on calendar the 2016 is flinching for some reason" · "in outro for some reason we say "Posalji" then pause then we continue with rest doesnt sound as one continous sentence".

**Changed**
- Calendar: the film itself was fine. In the v7 render one of five parallel browser workers drew the "2" with its lower left missing, so it broke on every 5th frame, 12.83–14.83 s (13 frames). Rendered again; no composition change.
  Tarik's hair crosses only the lower right edge of the calendar, never the number. The other calendars and signs had no fault in v7.
- Outro: one whole new Martin take, no splice and no cut inside. The v7 line had about 0.15 s of near-silence after "Pošalji", with the pitch falling to ~104 Hz and restarting above 220 Hz. Card and blur start as before; the film ends 0.62 s after the voice.

**Measured**
- New check `tools/render-vs-page.py`: every rendered frame against a lossless still of the page. Finds the 13 broken frames in v7 and none in v8 or its tg copy. The only frames it still lists (43.50–43.60, the blur coming in, same in v7) are a soft brightness difference. Run it after every render: the neighbour check (`outliers.py`) was run on v7 and I missed this.
- v8 against v7: only frames 385–445 differ (the calendar). Voices and effects before the outro are sample-identical.
- Calendar, 12.93–14.83 s, without the strip his hair crosses: lossless stills 0/255; mp4 only codec noise.
- Photos: 0/255, image and card, 383 and 89 lossless frames. check: 0 errors, 1 known warning. −14.3 LUFS; effects at least 6.3 dB under the voice.
- Outro: no silence from "Pošalji" through "nekome"; level there stays within ~10 dB until the "k", and the pitch runs on without a reset. Both Whisper models hear "Pošalji ovo nekome ko ima najgoru sliku u". "pasošu" comes out as "pasušu".
- A first v8 try with one worker (`-w 1`) had slightly different edge smoothing, so it was not used.

**Not verified:** nobody has listened to it.

**Weakest voice line:** still the outro's last word: "-sošu" is half whispered (raised 7 dB).

---

## Round 6 · 2026-12-22 · `renders/v7.mp4`, 47.0 s (Telegram copy: `renders/v7-tg.mp4`)

**Owner on v6:** "ok picture approved, use elevenlabs for the voices".

**Changed**
- All 26 lines are ElevenLabs eleven_v4 (cast in `NARACIJA.md`): 10 calls, 994 characters, 1 retry (the outro). Same scenes, order and gags; every cue moved with the new voices. 2.2 s longer than v6.
- Outro line spliced from two takes: the retry up to "najgoru", the first take for "sliku u pasošu" (`tools/v4-cut.py`).
- `tools/build.mjs`, provider "files": gaps and pause squeeze follow `speed`, the phone filter on l5 works. Tempos in `config.js` are the total stretch (1.05–1.32).
- Two cues guarded so their order holds: the phone-call face falls after beat 4, the time wheel starts after the fade tap.

**Line times (film seconds):** l1 0.09–1.07 · l2 1.14–2.31 · l3 2.99–3.71 · l4 3.82–7.31 · l5 7.26–8.01 · l6 8.12–9.28 · l7 10.05–10.73 · l8 11.59–12.52 · l9 13.07–13.83 · l10 13.91–14.81 · l11 15.37–17.24 · l12 17.80–19.38 · l13 21.13–22.16 · l14 22.84–24.15 · l15 24.87–25.66 · l16 25.90–26.74 · l17 26.92–28.11 · l18 28.67–29.64 · l19 29.75–32.34 · l20 33.52–35.33 · l21 35.79–36.62 · l22 37.66–38.58 · l23 38.69–39.97 · l24 40.61–41.50 · l25 42.23–43.05 · cta 43.46–46.35

**Measured**
- Old photo 384 lossless frames, new photo 89: the image 0/255 in both. The white card is also 0/255, except one frame at 25.70 s where the punch reaches it, one frame before the hole.
- −14.3 LUFS, true peak −2.1 dBTP (tg −14.3 / −1.8). Music stem 0.0. Effects at least 6.3 dB under the voice (closest l11). check: 0 errors, 1 known warning.
- Snips, taps, flashes, punch and stamp sound 25–35 ms after their cue; the last passport flip 145 ms after (v6: 170 ms).
- Stills every 0.5 s, at the cuts, line starts and gag cues looked at. The one-frame scan flags only moving seams, bubble pops and the cape; the strongest (33.1–33.4 s, 35.1 s) were looked at.
- Whisper medium + large-v3 on the finished v7 track, whole and line by line. Whole track, large-v3: right apart from spacing and numerals. Unstable: outro "Pošalji" (large-v3 "Pošalje" when the line is cut out, "Pošalji" in the whole track; medium "Pošalji"), "pasošu" → "pasušu" in some passes,
  l20 "pasoš" → "pasos" (trimmer under it), l15 "Istekao" → "Iste kao / Istakao", l11 "vidi ovo" → "video" when cut out. Medium only: l7 "malo" → "maba", l19 "večeras u šest" → "večera su šest", l12 "Dva pot", l24 "niste mi", l3 "desno".

**Not verified:** nobody has listened to it, the splice in the outro included.

**Weakest voice line:** the outro ("Pošalji" is short, the end of "pasošu" is thin). Next: l2, the end of "Nažalost" is quiet.

---

## Round 5 · 2026-12-22 · `renders/v6.mp4`, 44.8 s (Telegram copy: `renders/v6-tg.mp4`)

**Owner's notes on v5:** 0:39 "The passport should be like open to show the image also when the control guy is like thinking about it, so user knows what we are talking about." · 0:19 "can we make it like he slides image somehow in pocket or sum, right now it looks like he is taking it to his neck".

**Changed**
- Last airport scene: cover first, then the opening's flip and flip sound at 39.00 s, open from 39.25 s (the line ends 39.63). The page with the new photo stays open and still to 41.07 s, 1.45× larger, with a push-in of 1.08.
  The policeman looks photo → Tarik → photo → Tarik. The passport closes on the way down; the stamp is as before. His arm is behind the page, only the hand on it. Strip: `snaps/v6-airport.jpg`.
- Hotel: a chest pocket on his jacket (our left) from the start of the scene. Both copies now come down behind the big photo, never past his face. The second is held at the chest with both hands, folded once, slid into the pocket by the hand on our left, one pat;
  a white corner with hair stays out. Tarik's smirk drops on the pat. +0.33 s. Sounds: one paper sound over fold and slide, one soft thud on the pat. Strip: `snaps/v6-hotel.jpg`.
  The second copy is drawn at 68 % size once it is in his hands (it changes size behind the photo), so the folded slip fits the pocket.

**Line times (film seconds):** l1–l12 as v5. l13 and everything after it 0.33 s later: l24 38.81–39.63, l25 40.36–41.20, cta 41.61–44.18.

**Measured**
- v6 against v5: identical up to the hotel (16.2 s). After it every cue is 0.366–0.368 story seconds later (10 frames). With the breathing phase lined up, every 5th frame compared: outside the last airport scene differences are only on moving edges (seams, pans, bubble pops), from 1 ms cue rounding.
- Old photo 364 lossless frames, new photo 88: 0/255. −14.1 LUFS, true peak −1.7 dBTP (tg −2.2). Music stem silent. Effects at least 6.2 dB under the voice. check: 0 errors, 1 known warning.
- Whisper (both models) on the finished track, l11–l13, l23–l25 and the outro: same as v5.
- Sounds: pat peaks 49 ms after its cue; the passport flip has the same offset to its cue as in the opening (170 ms); flash, taps, punch, stamp unchanged.

**Not verified:** nobody has listened to it.

**Weakest shot:** the fold itself (0.13 s) is quick; the pocket and the pat carry the joke.

---

## Round 4 · 2026-12-22 · `renders/v5.mp4`, 44.5 s (Telegram copy: `renders/v5-tg.mp4`)

**Notes (internal review of v4):** pieces of the second copy show on the tie · outro "Pošalji" and l5 "Puno je, brate." misheard in the finished track.

**Changed**
- Hotel: the sheet now goes down behind everything he wears (jacket, shirt, tie), cut only at the collar and shoulder line. His hand holds it by the side corner, so neither hand nor sleeve crosses the tie.
  Slide 0.33 → 0.48 s, taken from the hold after it: the light bar starts at the same time as in v4. Strip: `snaps/v5-hotel.jpg`.
- l5: the cause was the overlap, not the phone filter. Alone, with the same filter and speed, both models hear it right; with the end of l4 under its first sound they do not.
  Overlap 0.20 → 0.05 s (film), made by speaking l4 4.9 % faster (tempo 1.22 → 1.28). l5 keeps its start, filter and level. The poses that follow l4's phrases move with it (up to 0.15 s earlier).
- Outro: total stretch 1.301 → 1.163 (`tempo: 1.057`), the fastest tested value where both models get "Pošalji" right in the finished track with two different lead-ins. 1.166 and up fails in at least one reading. The word stays borderline: some slower values (1.10–1.13) were misheard again. Line and film 0.26 s longer.

**Line times (film seconds):** as v4 except l4 3.59–6.74 and cta 41.28–43.85.

**Measured**
- Whisper (large-v3 + medium, two lead-ins each) on the finished voice track, all 26 lines. Still off for the large model: l19 "Čeiro", "Fede", "već era su"; l14 "Jesa" (no m); l15 "Istakao".
  Medium only: l9 "vagi", l12 "dva pot", l13 "i esteli", l16 "Na pokol" once, l19 "Ciro", "većera su", l20 "greški", l4 "u osama, nijeden".
- v5 against v4 (`tools/diff-ranges.py`): picture changed only at 4.50–7.10 s (l4 poses) and 18.20–19.00 s (hotel); the rest is codec noise (max 3.7/255).
- The first v5 render had a one-frame break in the "Nažalost" bubble at 1.07 s (renderer glitch, sources unchanged there). Rendered again: gone. The two renders match everywhere else.
- Old photo 354 lossless frames, new photo 88: 0/255. −14.1 LUFS, true peak −1.7 dBTP (tg −2.1). Music stem silent. Effects at least 6.2 dB under the voice (closest l11). check: 0 errors, 1 known warning.

**Not verified:** nobody has listened to it.

**Weakest shot:** still the hotel slip: it reads now, but the still photo card covers a third of the jacket.

---

## Round 3 · 2026-12-22 · `renders/v4.mp4`, 44.2 s (Telegram copy: `renders/v4-tg.mp4`)

**Owner's notes on v3:** "do the hotel change… mostly its ok but we can probs speed the video up a bit like 1.1".

**Changed**
- Hotel: the copier puts out two black-and-white copies of the photo (216 × 270 px). The first is dropped on the counter against the bell, the second goes inside the receptionist's jacket while he looks straight ahead;
  Tarik's smirk goes flat; then the light bar. Adds 0.76 s of film. The bubble is split into "Moram kopirati." and "Dvaput." so it never covers a copy. Strip: `snaps/v4-hotel.jpg`.
- Speed: `speed: 1.1` in `config.js`. Cues and poses stay written in story seconds, the clock runs 1.1×, native 30 fps (1327 drawn frames). Voices: one stretch from the source take (tempo × speed, pitch kept).
  Effects and room beds are resampled, so clicks stay clean but sit about 1.6 semitones higher.

**Line times (film seconds)**
l1 0.09–0.92  l2 0.99–1.94  l3 2.62–3.48  l4 3.59–6.89  l5 6.69–7.37  l6 7.47–8.52  l7 9.29–9.81  l8 10.68–11.69  l9 12.24–13.03  l10 13.10–13.93  l11 14.49–15.93  l12 16.50–17.99  l13 19.41–20.28  l14 20.96–22.19  l15 22.91–23.81  l16 24.05–24.48  l17 24.66–26.04  l18 26.60–27.48  l19 27.59–30.29  l20 31.47–33.13  l21 33.58–34.59  l22 35.64–36.41  l23 36.52–37.85  l24 38.48–39.30  l25 40.02–40.87  cta 41.28–43.59

**Measured**
- check: 0 errors, 1 known warning. −14.2 LUFS, true peak −2.3 dBTP (tg −2.0). Music stem 0.0. Effects at least 6.2 dB under the voice (closest l11).
- Old photo 354 lossless frames, new photo 88 frames: 0/255. Both on x 298–781, y 895–1504, as before.
- Sound onsets after the speed-up: flashes, taps, punch, stamp, snips 2–3 and the first paper 30–35 ms after their cue (one frame, as in v3). Second paper 85 ms, jacket 150 ms (its loudest rustle is meant to land mid-slide).
- Every frame of the hotel gag, the 0.5 s sheet and the one-frame scan flags outside the seams looked at.
- Whisper (large-v3 + medium) on the finished voice track, v3 against v4. Slightly less clear for the medium model only: l2 "nažalost" → "načalost", l13 "Jeste li" → "Jesli", l20 "greške" → "greški",
  outro "pasošu" → "pasašu". The large model hears those four the same as in v3. l19 "fejd": large "Fejde" → "Fede".
- **Correction to round 2:** that check read the raw voice files, not the finished track. In the finished track the large model hears the outro's "Pošalji" as "Pošadi" and l5 "Puno je, brate" as "Sve moje brate", in v3 and in v4 alike.

**Not verified:** nobody has listened to it.

**Weakest shot:** the second copy going into the jacket is quick (about 0.3 s of slide).

---

## Round 2 · 2026-12-22 · `renders/v3.mp4`, 47.8 s (Telegram copy: `renders/v3-tg.mp4`)

**Notes (internal review of v2):** phone hides Tarik · "Ne treba." bubble over the phone · bathroom 2016 almost a still · bubble covers "2024" · outro voice says wrong words.

**Changed**
- Booking: after "Ne diraj makaze." the camera moves once (0.42 s) to Tarik; his face stands left of the phone the whole time and reacts to each tap. Phone 6 % smaller as a whole (scale 1.44 → 1.36), 168 px further right.
  Lejla leaves the frame with that move, so her smile during the booking is no longer seen.
- "Ne treba." sits over his head, beside the phone.
- Bathroom 2016: hopeful → steps away → looks at the note ("ujutro u osam") → face falls ("nijedan") → shoulders drop ("nema") → eyes to the scissors. Changes at 5.02, 5.56, 6.33, 7.00, 7.60 s.
- Wedding sign 52 px higher. 2016, 2018, 2021 and 2026 are not covered by a bubble (looked at on the 0.5 s sheet).
- Voices: outro = two takes of the same Srecko voice joined in the silence before "ko" (`tools/cta-splice.py`); l14 slower, l18 slightly higher and spoken with "!".

**Measured**
- v3 against v2 (`tools/diff-ranges.py`): picture changed only at 4.13–8.30, 20.13–24.07 and 29.23–33.57 s. The other 1059 frames: max block difference 2.96/255 (codec noise).
- Old photo 362 lossless frames and new photo 97 frames: 0/255, image and card.
- −14.2 LUFS, true peak −1.9 dBTP (tg −2.1). Music stem 0.0. Effects at least 6.4 dB under the voice (closest l11). check: 0 errors, 1 known warning.
- Whisper large-v3 + medium on all 26 **raw voice files, not the finished track** (corrected in round 4). l14 and l18 give the script words. The outro was reported as fixed, and it was not:
  the "ko ima" part was, but at the finished track's stretch "Pošalji" was still heard as "Pošadi". l5 was also misheard in the finished track and this check missed it. Both are fixed in v5.
  Still off: l19 "fejd" → "Fede" / "Fejde". Medium only: l9 "važi" → "vagi", l12 "Dvaput" → "Dva pot", l19 "Čeiro" → "Ciro". The rest is spacing or numerals.

**Not verified:** nobody has listened to it, the join in the outro line included.

**Weakest shot:** the hotel (18.1–19.9 s, small joke).

**If the outro line or Tarik's voice changes:** `npm run build`, then `python3 tools/cta-splice.py`, then `npm run build` again.

---

## Round 1 · 2026-12-22 · `renders/v2.mp4`, 47.8 s (Telegram copy: `renders/v2-tg.mp4`)

**Built:** the whole film from NARACIJA.md, 26 lines, no music, with the four test-clip fixes.

v1 → v2: sound only. In v1 the hang-up beeps and the scissors pickup sat 2.6 dB under line 6; both are quieter now.

**Measured** (picture checks on v1)
- `npm run check`: 0 errors, 1 warning (dead_stretch; the tool cannot see motion driven by the film's clock).
- Loudness −14.2 LUFS, true peak −2.2 dBTP (tg copy −14.2 / −2.1). Voices −18 LUFS before mastering; room + effects under them at least 6.4 dB lower in every line (closest: l11).
- Music stem: peak 0.0 (digital silence). Silent stretches are only the written pauses, longest about 0.8 s (`tools/sound-check.py`).
- Sound onsets in v1's fx stem: flashes, snips 2–3, taps, punch and stamp cross the threshold 25–35 ms after their cue. The passport flip rises about 185 ms after its cue.
  Snip 1 and the seam sounds overlap another sound or a room bed, so there is no usable number for them.
- Old photo (`tools/photo-still.py`, all 362 lossless frames 13.27–25.33 s): max difference 0/255, image and card.
- New photo (98 frames, 37.60–40.83 s): the last frame is the shutter crossing; before it, only a 6 px corner of the card differs in the first 5 frames, the image does not.
  Both cards measure x 298–781, y 895–1504 in v1.mp4.
- One-frame scan (`tools/outliers.py`): 20 flags outside the seams, looked at as sheets with their neighbours: bubble pop-ins, falling photo, cape, time drum. Flags inside the seams were checked as stills at the cuts only.
- Whisper reads 14 of 26 lines exactly. The other 12 are spacing or near spellings, except the outro "ko" (it was heard as "kejo"; spoken text is now "koo", heard as "ku", and "Pošalji" was then heard as "Pošledi").

**Fixed before the render:** true peak (was +1 dBTP), the clerk's sleeve crossed the photo before the punch, the phone vanished from his hand in one frame, one-frame gaps between bubbles.

**Differs from the script**
- Bank teller and Lejla use the Vesna voice at other pitches: the Gabrijela voice returned no audio.
- The photo sits 140 px lower than in the test clip, to make room for the bubbles.
- The app title says "danas u 18:00" as the real app does for a same-day booking; "Utorak, 22. decembar" is on the line below. The time drum starts at 17:30.
- Line 19's bubble shows only "Ne treba."; the rest is on the phone. The "Upute" chip on the confirmation is left out (no app frame of it).
- Bathroom → counter 2016 and shop → counter 2026 are hard cuts.

**Not verified:** nobody has listened to it. All sound is measured only; three female roles share one voice.

**Weakest shots:** the start of the bathroom scene (4.4–7.4 s, he only holds the phone under the longest line); the hotel (18.1–19.9 s, small joke).

**Edit points:** lines, cues, sounds → `episodes/film.js`; places, poses, bubbles → `episodes/film-picture.js`; faces, hair → `lib/cast/cast.js`; booking → `lib/app-booking.js`; photo place, voices → `config.js`.

**Sound sources** (`assets/sfx/dl/`, Freesound, each page says CC0): bed-airport 868379 loganzsound · bed-office 541117 Chelly01 · bed-bank 577495 TRP · bed-hotel 747196 blaukreuz ·
bed-wedding 653920 IENBA · bed-bath 658157 courter · snip1–3 445965 Breviceps · revolving 429312 Tomycatts · punch 330269 deleted_user_2104797 · door-open/-close 725396 serøutōnin--deprivəd ·
hangup 453267 lyd4tuna · copier 186142 Sergsil · applause 858309 miuziqa. From this repo: bed-shop, stamp, rustle, laughs, chime-tight, shutter. `s-*.wav` = the same files, low-passed at 11 kHz.

---

## Test clip: the signature move (2026-12-22) · `renders/test-signature-v2.mp4`, 4.2 s
- 2016 office → flash → the border closes round his head → shutter → bank 2018 → revolving door → hotel 2021. No voice, no bubbles.
- Photo stillness (`tools/photo-still.py`, lossless PNG frames 0.90–4.17 s, 99 frames): max difference 0/255 in the image and in the white card. In the mp4 only compression noise (mean ≤ 0.11/255).
- v1 → v2: sound only (picture md5 identical): shutter, counter shutter and door raised over the music. −16.6 LUFS, peak −1.6 dBFS. check: 0 errors.
- NOT heard: all sound is measured. The door uses a plain whoosh, there is no revolving-door recording in the repo.
- Weakest: the hotel; the receptionist only looks up, nothing funny happens there without his line and the copier.
- Edit points: photo place → `config.js` PHOTO; times → `episodes/signature.js` cues; places, seams → `episodes/signature-picture.js`; cast → `lib/cast/cast.js`.
