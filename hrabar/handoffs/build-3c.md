# Build 3, job C: the whole sound. Built and measured. NOBODY HAS LISTENED TO IT

`npm run build` writes `assets/audio/mix.wav` (41.9 s). All line times are the locked ones of `build-2.md`.

## Files
- `episodes/hrabar-sound.js` (new): every effect, bed, engine and clipper ride, on the cues of `hrabar.js` (`xcues` = the few moments only the sound needs). The sound block is out of `hrabar.js`.
- `source/sounds.md`: every file with link, author, cue, film time, cut, loudness. 23 new from Freesound, 27 from na-nulu / sjedi / promaha. The licence of all 50 was read on their pages today: CC0 1.0. 49 copied files this film doesn't use are deleted from `assets/sfx/`.
- `tools/audio.py`: every line equally loud to the ear after its treatment, soft levelling inside a line, first sound of a line lifted, line endings ring out 60 ms longer (times unchanged) · effects set in LUFS (loudest 0.2 s; speech is about -14) · `q` speed, `bend` speed that changes on the way · phone voice fuller · `shout` = two slaps from the houses, cut at `c.ins`.
- `tools/build.mjs`: loads the sound file; writes files whole (temporary file, then rename), so parallel builds don't break each other.
- `tools/measure.py [chart.png]` (new, replaces levels / loud / gaps / rms, which still have na-nulu's cues). Chart: `snaps/sound-chart.png` (blue voices, orange sounds, cue names).

## Measured
- -14.3 LUFS, true peak -1.7 dBTP, no one-sample clicks found, no hole of 0.4 s under -45 dB.
- Lines, each alone: -0.8 … +1.2 LU round the median (l8 the loudest, l7 the quietest).
- Voice over all sounds: 11 dB (l8) to 25 dB (l14); worst single word 8 dB ("svaki …" line, the short "ti").
- Quiet before "Dolazim.": lowest 50 ms is -32 dBFS, the shop stays; two ticks, one breath.
- Loudest effect: gust + breath, -5 LUFS over 0.2 s (na-nulu's stroke: about -8). Then big shoes and king steps -7 … -9, stroke 2 -9, stroke 1 -10.
- Bands against na-nulu / platio (dB of the whole): 80-160 Hz -8.3 / -13.9 / -11.0, 1.2-2.5 kHz -9.1 / -6.6 / -9.8, the rest within about 2.5 dB of platio. So more bass than both (giant voice, shoes, engine, gust).
- Small speaker (nothing under 350 Hz): shoes, growing, gust stay at or above an average line; the hand on his chest, the haptic and the boss's landing are 8-12 dB under it.

## Whisper large-v3 on the mix, in two parts
Every line there and in order. Different: "radiš?" as a question (l1, l13), "KENANEEE!" → "Kenane!". It adds "Dobro." after "Dolazim.": nobody says that, it reads it into the effects. Lines cut out alone are less stable: l7 was wrong in one of five cuts, l8 is "Ćenoveee" (it was already "Ćenane" in stage 2).

## Decisions to know
- "Neću." (both times): the murmur and the street drop out, the shop goes 6 dB down for the word.
- Same shoes file for Haris's and the boss's small steps, same landing for both.
- Added, not in the script: his breath in and sparrows in the second of glory (the gust ends the birds) · car door in the street before the handle rattles · behind the phone page the boss climbs into the chair and the clipper starts, low, cut by "next Monday" · the seat creaks when the giant leans back after the second "Neću.".
- No clipper idling under lines 1-3 (the script's sound column has it): the cue `clk1` switches it on only after line 3.
- Shrinking has a quiet voiced sigh going up under the breath (`exh`, 615223, -20): if it sounds comic, delete that one entry.

## Open
- To listen for first: shrinking (comic?), growing 2 (creak or just noise?), the gust's level, the phone voice, the shout's echo.
- Placed on cues. Of the picture I only looked at two sheets (jump/car and the door) and moved the small steps and the bell to fit them. If a cue moves, `npm run build` moves the sound; a new event needs a new entry.
- The hair salon bed has faint talking in it although the shop is empty (same bed as na-nulu).
