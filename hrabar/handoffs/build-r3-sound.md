# Round 3, job S: the sound of v4. Built and measured. NOBODY HAS LISTENED TO IT

Changed: `episodes/hrabar-sound.js`, `source/sounds.md` (all times new), `tools/measure.py` (car out; new: every word over the sounds at 1-4 kHz), `tools/gaps.py` (one comment). New files in `assets/sfx/dl/`: 425660, 369841, 531501, 761491 (Freesound, CC0 read on the pages). `hrabar.js` untouched, no new cue. Chart: `snaps/r3-sound-chart.png`.

## The phone, one rhyme
- **Ring** (425660, a mobile's two-tone trill) + **buzz** (369841, a phone in a loose hand, slowed = bigger hand). Rings 20.89-21.89, quiet, again from 22.22 (`ring2` = `ring` + 1.33) to `dec`. Small and dull in the wide shot, near from `ph`. `hrabar-phone.js` already shakes to these times.
- **Under "Opet ovaj."** the trill goes 20 dB down, the buzz 12: the trill's on-off was heard as a consonant ("O.P. Trovaj"). Full again for the last 0.1 s, cut dead at `dec`.
- **No / yes:** the same fingertip on glass (531501), then the same marimba bar (761491) 0.06 and 0.18 s later. No = 440 → 330 Hz, yes = 880 → 1175 Hz. After the no about 0.2 s of street alone, then the ping of v3.

## Other changes
- k7: a little room on Kenan's voice (0.1; with 0.16 "sedmicu" became "samicu"). Under him the steps are only weight (nothing above 420 Hz), door and bell quieter, the cape's tail shorter.
- Street: no wind; one slow breath in; the sparrows are three single chirps now (as a bed one sat on "može" and caused the -1.0 dBTP).
- Shop on Monday: an even passage; from Kenan's last line on v3's own passage (after the shortening a knock lay on "link u bio").
- `haptic.wav` is out: a low thump is the wrong direction for a yes.

## Measured
-14.2 LUFS, true peak -1.9 dBTP, no holes, no clicks found. Voice over sounds 10 dB (k7) to 21 dB (l5); worst word 9 dB (k7), r1 12 dB. 0-14.5 s: voices and effects identical to v3 (rebuilt and compared), the whole mix 0.7 dB louder.
Whisper large-v3 on the mix in three parts: every line, in order. Cut out alone: "To te drži sedmicu." right in 2 of 2 cuts, "Opet ovaj." in 2 of 3 (once "Opit ovaj"). In the long part it writes "Tote, drži sedmicu" (the raw take too). "slobodno" is often "svobodno" on the mix, never on the voice alone; four other shop passages changed nothing.

## Only ears can judge
1. Does the ring sound like a mobile, or like an office phone? 2. Do no and yes sound like a pair? 3. Is the ring under "Opet ovaj." still felt? 4. Are the steps under Kenan heavy enough? On a phone speaker they are 7 dB quieter than on full range. 5. Is the breath in the street a breath, not wind?

## Open
Placed on cues; the new picture was not looked at. Unused files: list at the end of `source/sounds.md` (19 mp3, `haptic.wav`, `door-close.wav`), nothing deleted.
