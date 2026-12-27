# Round 2, job S: the sound. Built and measured. NOBODY HAS LISTENED TO IT

Changed: `episodes/hrabar-sound.js`, `source/sounds.md` (all times, new uses), `tools/measure.py` (stroke 1b in the list). No new downloads, `hrabar.js` untouched. Chart: `snaps/r2-sound-chart.png`.

## What is new
- **The rule, four times:** clipper (or comb) → he grows. All four growths are the same leather creak, from the same spot of the same recording, with chair wood under it, each time slower, so lower. Joining in: B cloth + two shoes on the footrest, C deep wood, D everything + two big shoes. Each one slides down in pitch and is wider in stereo than the last.

| | cue | length | loudest 0.2 s | without everything under 350 Hz (phone) | centre of the spectrum |
|---|---|---|---|---|---|
| A | `g1` | 0.5 s | -14.7 LUFS | -14.9 | 1470 Hz |
| B | `g1b` | 0.8 s | -11.2 | -11.5 | 1140 Hz |
| C | `g2` | 0.54 s | -8.4 | -10.1 | 520 Hz |
| D | `g2b` | 1.0 s | -5.6 | -8.0 | 390 Hz |

- **Clipper:** the strokes are now `rides` (`clip` is empty on purpose): full into the hair, then 12-20 % slower and 4 dB back while he grows. It idles between the passes and is off before the comb.
- **One call:** palm on the phone at `cover`, off at `ans` (the old switch click is gone). A quiet open line (room tone, 350-2600 Hz) from 0 to `hang`, gone under the palm.
- **l3:** `hrabar-sound.js` sets `fx: "low", db: -1.5` on it when it loads (breath in the voice, less chest). Same take, pitch, speed and time.
- **"Neću!" (l5):** the shop goes down about 6 dB, as on "Neću." in v2; the shoes have died away before it.
- **l8:** nothing changed. Echo ends at the cut into the shop, engine and steps as in v2.
- `tap`: highs above 6 kHz off; it caused the -1.3 dBTP peak.

## Measured on the final mix
-14.3 LUFS, true peak -1.9 dBTP, no holes, no clicks found. Voice over sounds 11 dB (l8) to 23 dB (l14); worst word 10 dB (l11). l3 is 1.5 dB under l2, l8 1.4 dB over the median line.
Whisper large-v3 on the mix in two parts (0-19.2 s, 24 s-end): every line, in order. In one pass over the whole mix it stopped after l14. "Dolazim." cut out alone is often misheard ("Dola si"), also from the voice track alone: it is the take, not the effects.

## Only ears can judge
1. Do the four growths sound like one man getting bigger, or like four noises? D is dense and driven: groan or distortion?
2. A sits at the level of the clipper under load (-14.7 against -14.4) and is meant to be small. Is it heard at all?
3. Is l3 a whisper to Kenan, or just a duller voice?
4. The open line is about 5 dB under the shop in its own band: felt at most, or a hiss? It can go (one bed entry).

## Open
- Placed on cues only; not checked against the new picture.
- Big shoes on a phone speaker: -15.4, about 7 dB under growth D. If they are missing there, raise 816018 in `sho1` / `sho2`.
- `828203.mp3` (the ring) is unused now, left in place for v2.
