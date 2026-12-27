# Job, stage 2: voices, timing and the whole picture

Read first: `NARACIJA.md` (v2, every word fixed), `SPEC.md`, `handoffs/build-1.md`, `CLAUDE.md`; then the "Never do" list in `../.claude/video/memory.md` (long: grep hand, arm, cape, phone, bubble, transition, door, walk). Look at `snaps/size-sheet.jpg`, `snaps/size-grow.jpg` and the stills in `snaps/size/` before you touch anything: they are approved by the orchestrator. The faces, hair, sizes and camera A stay as they are.

## A. Voices and timing first
Free edge-tts only, rate 0 to +8 %, at most ~5.8 syllables per second. Whisper every line; if a word or an ending is wrong, respell `say` or make a new take. Trim the long pause inside l6 to about 0.25 s. "KENANEEE!" long and high (promaha's `tools/shout.py` shows how). l13 = the recording of l1. Replies 0.15-0.25 s apart. Whole film 37-41 s with the outro. Then lock the cues.

## B. The picture, beat by beat (over SPEC where they differ)
1. **Growing is always seen in camera A or on an eased way back to it**, so that Kenan and the chair are the ruler. Stroke = closer (about 0.65-0.8 s), then the camera eases back to A while he grows. Both strokes.
2. The long side in stroke 2 must not end in a straight horizontal cut: ragged edge, or the clipper in front of it. Hair falls once, in one or two locks.
3. **l6 gets its own camera**, a little from below, the giant left of the middle, so that his bubble has the same type size as all others and stays ≥ 60 px from the right edge. Face: sure of himself (as in `s7-monday`), not surprised. In camera A (l5, l14) "Neću." may be smaller, but as big as it fits.
4. l5 "Neću." is the first time in his life: surprised, half a smile starts afterwards. l14 is the calm one.
5. King: Kenan takes the cape off him (or he pulls it off with two fingers), two or three heavy steps, the ceiling lamp or the bell swings when the quiff brushes it, he ducks under the door frame. No sliding walk.
6. Street: about 0.8-1 s of glory, then the gust from the left: one plastic bag or a few dry leaves cross the picture first, so that we see it is wind; hair goes; he grabs for it with both hands; 0.2 s later he goes down.
7. **The door handle is the ruler outside.** Tiny, he turns to the door, stretches, jumps once for the handle, misses. The black SUV rolls in from the right and stops beside him, wheel nearly as high as he is. He looks at it, up. "KENANEEE!" at the closed door, hands on the glass, face to us.
8. Inside, low camera, 8:00: he already holds Kenan's trouser leg. Kenan on the right of the door, so that the door is free. The handle goes down, the door swings in and **the boss hangs on the handle with both hands, feet off the floor**, drops, stands there. That is why we understand at once how small he is. If it looks wrong after two honest tries, let him simply stand in the open door. The black car is visible behind him.
9. l9, l10 at the height of the small men; l11 camera up and back in one eased move so that Kenan's face and both small men are in the picture, both look up at him; green cape for the boss. l12: he pulls at Kenan's T-shirt, hand beside his mouth on the side of the boss, one eye on him; the hand must not cover his mouth from us.
10. Phone: Haris holds his phone upright beside his face with one small hand; the whole scene is pushed until the phone is about 620-700 px wide, his face stays beside it. Screen = the app's offer page, ported 1:1 from `/Users/admin/dev/personal/bsaas-app/src/components/series-offer-modal.tsx` + the i18n files named in NARACIJA.md, tokens in `src/global.css`, look in `docs/design/frames/stalni/10-poziv.png`; existing ports with the same parts: `../sjedi/lib/app-screens.js`, `../platio-na-maturi/lib/chairo-app.js`. Check how the app writes the first date. Type at real size, never enlarged. Status bar 8:01. Page stands ≥ 1.2 s, his whole palm taps "Prihvati", the answer comes ≤ 0.05 s later, toast "Stalni termin je prihvaćen" as the app shows it (`src/lib/toast`), ≥ 0.7 s.
11. l13/l14: straight cut into camera A, 7:55, identical framing to frame 0. Hold about 0.3 s after "Neću.".
12. l15: Kenan to camera, the giant beside him partly in frame, content. Outro 1:1 as in na-nulu.
13. Street and low camera: the bottom fifth may be plain, but give it the kerb, a drain or a shadow, not one flat grey.
Something moves every 0.7-1 s, but only what the beat needs. No bench men, no passers-by.

## C. Check your own work
- Strips of the page (no full render yet): whole film at 5 fps, the two growths, king, gust + shrink, door + boss, phone at 10-15 fps, every cut 3 frames each side. Open them and look. Fix hands, elbows, joints, overlaps, feet that slide, bubbles that cover faces or the thing we should see, leftover frames.
- One-second test: a 2 fps sheet at 300 px per frame, without reading the text: is it clear who is big, who is small and why?
- `npm run check` 0 errors.
- Port `tools/key.sh`, `cuts.sh`, `gaps.py` to this film's cues. Key stills into `snaps/key/`, sheet `snaps/film-5fps.jpg` (split in parts if big).

Sound effects are stage 3 (another agent): leave `sfx`, `xcues`, `beds` as they are, but give every event that will need a sound its own named cue (steps, shoes on the floor, handle, door, jump, car stop, tap, toast, cape …) and list these cues in `handoffs/build-2.md`.
Remove code and files of the old film that nothing uses.
