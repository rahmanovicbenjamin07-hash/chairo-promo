# Samo upalim mašinicu · SPEC

Lines and beats: `NARACIJA.md` (v6, round 6).

**GOAL:** barbers laugh at their own habit, then get caught with a "da" they can't explain. They send it to a colleague.
**THE POINT:** a barber switches on his clipper whenever somebody talks nonsense, until the whole shop waits for his yes or no and he has no idea what the question was.
**AUDIENCE:** barbers in BiH. **APP:** solves nothing, is not seen; the name only in the outro.
**OUTPUT:** 1080x1920, 30 fps, 34.5 s, picture at 1.2x, voices at 1.1x, outro 1.28x, ElevenLabs v4 (Ivan, Davor, Sara, Luka), no music, no bed.
**LOOK:** the 2.5D drawn style of platio-na-maturi / kod-njenih. Straight cuts, slow pushes inside a shot.

## Files
`episodes/masinica.js` lines + clipper lengths `BZ` · `masinica-cues.js` named moments · `masinica-sound.js` sound · `masinica-common.js` cast, clipper, phone · `masinica-shop.js` sets front, chair · `masinica-home.js` home · `masinica-full.js` full shop, bench, out of the chair · `masinica-picture.js` cuts, cameras, bubbles. Older versions: `versions/v1/` (kum), `versions/v3-krava/` (cow), `versions/v4-bik/` (bull), `versions/v5-glava/` (long questions, one slow headspin), `versions/v6-let/` (karate, headspin, flight), `versions/v8-duga-mima/` (the long mime with the licking).

## Shots
front (Kenan to us, client behind) → chair (BZZZ 1, 3 s: draws a pyramid, six little people fill it, KM coins rain on it, Kenan nods) → home (BZZZ 2 cuts her off inside a word, she gets angry) → full shop (Haris asks, BZZZ 3) → out (jumps out, eats the cut hair) → bench (spit, gag, a shoe pops off out of the picture) → out (bucket into the shoe, drinks, Kenan cuts the air) → full (back in the chair, "I? Da il ne?", "Da.") → bench (explosion) → full (Kenan has no idea) → blur, card, voice

## Rules of this film
- The clipper exactly three times, one file, hard on, hard off, as loud as the talking, never louder. We hear exactly as much as Kenan does: the cut line must not give the question away.
- Kenan's eyes are shut from the first gesture to the end of the noise, otherwise he would know. Nobody ever says what the question was.
- No gesture that mimes sex. In the outro nobody in the picture talks.
- The clipper always goes on while somebody is talking, never into a silence: it is what shuts them up.
- Wife is no nag: one question, then she is right to be angry. Heads never touch.
- BANNED: a fourth BZZZ, a side scene with more than one reaction, a soft or tearful ending, music, background sound, anybody praising the app.

## Checks
`tools/key.sh` stills at the cues · `tools/frames.sh` every frame (25 s) → `tools/seq.sh` strips, `tools/flash.py` cuts / flashes / freezes · `tools/lufs-parts.sh` loudness of each line and each BZZZ · `tools/over.py` each sound of the mime against the clipper · `tools/gaps.py` silence and clicks · `tools/hear.sh` Whisper.
