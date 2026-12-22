# Chairo, "Kao prošli put?" · review log

## Round 1 · 2026-12-22 · renders/v3-final.mp4 (v1, v2 = earlier passes of the same round)
**Measured:** 54.9 s · −14.3 LUFS (see final.mjs output) · check 0 errors, 1 warning (`dead_stretch`: the checker does not see motion driven by the engine; ffmpeg freezedetect ≥ 0.8 s and silencedetect −50 dB ≥ 0.5 s found nothing on v2-final).
**Fixed on the way:** two big Kenans during the drawer move (he now comes from the far end, and goes away with the walls on the way out) · papers hidden behind the drawer · arm over the traffic light · arm over Emir's eye · finger/comb push drawn over the drawer · identical steps, snips and slams varied · paper-thin figure in the chair turn.
**Whisper (large-v3, every line):** 26 of 29 match the script by sound. Not clean: l6 "Emir Eho Ga" with the hall echo (raw voice reads "Emir Evo ga"), l8 "Afrizurat" (raw "a frizura"), l20 "Čeirov bilješka" also raw (the Čeiro/bilješka join). l3 came back as "sam uradio", l5 "fejt".
**App facts:** bsaas-app main 53f4e91. In progress = `staffCanChange` false, `canMarkNoShow` false: no Pomjeri / Otkaži / nedolazak, only "Termin je u toku." + "Napravi stalni termin".
**Not verified:** nothing was heard, only measured. App screens compared by eye with the screenshots, not pixel by pixel.
**Weakest shot:** the cut (28.5–30.6): Kenan runs round the chair in 0.4 s and the full turn is a flat squash, not a real turn.
**Sounds (Freesound previews, CC0):** scissors 390167 · drawers 581404, 509464 · leather 501015 · chair 559266 · hall 540222 (https://freesound.org/s/<id>/). Rest from platio-na-maturi / nije-termin.

## Round 2 · 2026-12-22 · renders/v5-final.mp4 (v4 = first pass; v5 also keeps the scissors off Kenan's face)
**Changed:** (1) Emir: short messy hair to the ear tops, thicker brows, stubble; same look in the app avatar. The archive has no drawing of his face. (2) The cut: Kenan stays on the right, chair and Emir go round once (front, side, back, front); hair is computed on a round head (`CAST.hairAt`), clipper on Kenan's side, then scissors + comb on top; clipper, scissors and phone go via the shelf. (3) Drawer front: outline drawn, then a solid front opens from its middle; closes the same way. (4) Slips held at the bottom-left corner. (5) l20 spoken as "Čeiro. Bilješka: …".
**Timing:** pause before l18 2.0 → 2.45 s for the turn; l20 a little longer; everything after ~31 s is later (+0.73 s in total).
**Measured on v5-final:** 55.67 s · −14.2 LUFS · −1.6 dBTP · check 0 errors, 1 warning (`dead_stretch`, as before) · no silence ≥ 0.4 s below −50 dB · still picture ≥ 0.8 s only at 35.3–37.3 (phone, note being typed; v3 had this too) and from 53.4 (end card).
**Whisper l20 from the final file:** large-v3 "Čeiro, bilješka, dvojka sa strane, gore makazama, šiške ostaju." · medium also hears the two words apart.
**Looked at:** whole film every 0.5 s, 26.7–31.5 every frame, drawer's first frames on both days, slips at 10 fps.
**Not verified:** nothing was heard, only measured. Other lines were not run through Whisper again, except l6 and l18 on v4.
**Weakest shot:** the cut is still quick (~2.4 s); Emir's body, cape and shoes stay facing front while head and chair turn.

## Round 3 (2026-12-22): owner's notes on v5
- "really good job on the animations".
- Outro: something like "pošalji frizeru kod kojeg se uvijek šišaš kao prošli put", so viewers send it to their barber (more reach).
- 0:32: the cape shakes, "looks weird and not intended".
- 0:15: the empty frame, then "Ne znam ja." is a "weird interaction": say something different, or a bad cut + rewind + the note as the solution. Chosen: say something different (lines 9-11 out, line 8 = "Frizure nigdje."); the bad cut would break "Kenan never dumb" and the line 14 twist.

**Built (renders/v7-final.mp4; v6 = same picture, older outro take):**
1. Line 8 "Frizure nigdje."; lines 9–11 with their shots and snips removed. Out through the forehead, SLAM, wide shot, ~0.55 s of calm combing, then "Ti to sve pamtiš?" and the push to Emir. His head now eases up as he opens his eyes (it snapped in v5).
2. The shake was a leftover "cape shaken out" effect: `cpR` skewed left/right and lifted for 0.36 s at 31.3–31.7 s of v5, plus a flap sound. Both removed; the sleeve under the cape no longer sways with his head. No other cape transform exists (red or blue); the only cape motion left is the whip at the time jump.
3. Outro voice and card "Pošalji ovo frizeru kod kojeg se uvijek šišaš „kao prošli put”." Card 92 → 84 px so the longest line keeps its side margin. Spoken with a short breath after "frizeru", otherwise Whisper heard "kod kojih".
**Measured on v7-final:** 53.63 s · −14.3 LUFS · −1.5 dBTP · check 0 errors, 1 warning (`dead_stretch`, as before) · no silence ≥ 0.4 s below −50 dB · still picture ≥ 0.8 s: 32.9–33.7 (note being typed), 42.0–43.4 (note being read), from 50.5 (end card).
**Whisper from the final file:** l8, l12, l13 clean (large-v3 + medium); outro clean on large-v3, medium hears "kojih" for "kojeg".
**Looked at:** v6 whole film every 0.5 s, the join 15.6–17.4 and 28.4–31.7 every frame; v7's picture up to 49.7 s equals v6 (PSNR min 51 dB); v7 end card.
**Not verified:** nothing was heard, only measured. Unchanged lines not run through Whisper again.
**Weakest shot:** the two phone stretches (31.6–36.3, 40.9–43.4): small text on a dark, still screen.

## Round 4 (2026-12-22): owner's notes on v7
- "Ti to sve pamtiš?" → "Normalno.": he doesn't know, so he should look stressed: a sweat drop on his head, a worried face. (Day two's "Normalno." stays cool.)
- Shorten the note typing; the text appears typewriter style, letter by letter, not word by word.
- Whole video at 1.05x speed.

**Built (renders/v8-final.mp4):**
1. "Normalno." day one: from "sve" on Kenan's smile drops to wide eyes, worried brows, wobbly mouth; one sweat drop (the platio-na-maturi rig, 1.55x) runs down his temple once and fades at the jaw. Nervous through the drawer push, uneasy through line 14 and the PAUZA, neutral at line 15, first smirk on "Pošteno.". Day two unchanged.
2. Note: 46 letters at one even pace in 2.1 s (was 2.55 s, by words), caret and counter per letter, one soft key per ~2 letters. "Dodaj bilješku" is tapped earlier, "Sačuvaj" before the line ends, the cape comes ~0.1 s after the last word. Phone on screen 5.05 → 4.0 s (line 20 itself is 3.7 s and stays whole, so not the full 1.5 s).
3. 1.05x: timing.js and the picture stay in story time, the root timeline plays them 1.05x (`config.speed`); each voice line goes through atempo 1.05 (pitch kept); sound effects keep their own length, their times are scaled.
**Side change:** the camera for "Ti to sve pamtiš?" sits a little further right and wider, otherwise Kenan's face and the drop were cut by the frame edge.
**Measured on v8-final:** 50.27 s · −14.3 LUFS · −1.4 dBTP · check 0 errors, 1 warning (`dead_stretch`, as before) · no silence ≥ 0.4 s below −50 dB · 1508 frames, no duplicates · nothing still longer than 0.8 s except the end card (from 47.3) · voice onsets within 0.02 s of plan at start, middle and end, bubbles on the same frame.
**Whisper large-v3, all lines from the final file:** clean except l3 ("sam uradio") and l5 "Fade" ("Fed"), both as before. Medium also misses l16, "Danas ja biram" and "kojeg".
**Not verified:** nothing was heard, only measured.
**Weakest shot:** the note being read on day two (38.3–40.6 s): a still phone with small text.

## Round 5 (2026-12-22): owner on v8
- "its ok u can generate voices": picture approved, ElevenLabs allowed for this film.

**Built (renders/v10-final.mp4; v9 = same voices, before the sound balance):**
1. All 26 lines on ElevenLabs v4: Kenan + outro Ivan, Emir Martin. 3 calls, 1083 characters, 1 retry (outro: "Pošalje"; the retry is heard the same by large-v3, used anyway). Lines 1/22 and 2/23 share a take; 13, 26 and 28 are their own.
2. Owner's voice EQ on every line; extra tempo 1.08 Kenan / 1.06 Emir on top of the film's 1.05x. Everything retimed from the voice; the typing now ends with line 20.
3. v10: file-drawer sounds 7-8 dB lower (they covered "Fejd"), the thud under the second "Normalno." 6 dB lower.
**Side changes (picture):** a slight head nod on "Frizure nigdje." and a 4% slow push on the phone on day two: with the longer real takes both had become 1.0 and 1.3 s stills.
**Measured on v10-final:** 51.87 s, -14.3 LUFS, -2.1 dBTP, check 0 errors (1 known `dead_stretch` warning), no silence >= 0.4 s below -50 dB, no freeze > 0.8 s before the end card (48.7), voices at 0 ms from plan on all 26 lines. Whole film looked at every 0.5 s.
**Whisper large-v3 from the final, not clean:** l1/l28 "Kao u prošli put" (l22, the same take as l1, is clean), l3 "sam uradio" (as with edge), l5 "Fejt", l8 "Frizura je nigdje", outro "Pošalj je".
**Not verified:** nothing was heard, only measured; the emotion of each line needs the owner's ear.
**Weakest spot:** "Fejd. Fejd. Opet fejd." is only ~5 dB over the drawers.
