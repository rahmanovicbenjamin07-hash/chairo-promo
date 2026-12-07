# pljacka · handoff build-5 (script v4 built: renders/v5c-final.mp4 + v5c-telegram.mp4; waiting on the owner's notes)

**Done.** Script v4 as approved. REVIEW.md Round 5 has the beats, measurements, weakest shots and edit points.
- **Length and loudness.** 32.41 s. v5c-final: −14.0 LUFS, −2.1 dBTP. No silence.
- **`npm run check`:** 0 errors, 0 warnings.
- **Cuts:** no 1-frame flashes; every cut lands on a cue.
- **Whisper:** every story line is exact on the mix. v05 is the stand-in „siin", heard as „sin" = „seen".
- **Music.** 13.6 onsets/s vs 8.0 in v4. RMS per 50 ms stays above −30 dB except the intended 0.2 s deflate dip (14.35–14.50) and two single frames at −30.6.
- **Renders kept:**
  - v5: the ZAK camera flew through a robber's arm.
  - v5b: picture fixed, door BANG buried.
  - v5c: the delivery, with v5b's picture.

**Files touched (all in pljacka/):**
- config.js: voices harisCold / senad; vo v05/v06 (and v01–v03 volumes); cues after the masks; sfx; booking 19:30 + bookingNext 20:00; cta.askGap 5.63.
- tools/build.mjs: the music block rewritten ("heist-trap"); duck −5 dB; brass/strings carved under voice; limiter −2.5.
- lib/world.js:
  - Robbers: hairShell haircuts, mask peel clipping of the hair, nose hidden under the mask.
  - Cops removed.
  - Senad: chair swivel, raised hand, phone.
  - Kenan: gasp, clipper fall/pickup.
  - camAt after the masks; `__plHeads` grid.
- lib/phones.js: segments D/Z/Z2, the zak() builder, no template-literal selectors.
- tools/capture-screens.mjs: Z2.
- assets/screens/{D,Z,Z2}.
- assets/sfx/dl/: yelp, shout, gasp, bang-wall, bottles, clatter (all CC0).
- index.html: title v5.
- NARACIJA.md, SPEC.md (v4 block), REVIEW.md Round 5.
- New: tools/qa/heads.sh and tools/qa/music-ana.py.
- Not touched: lib/cta.js, the shared CTA voice, v1–v4 renders, pljacka-b/.

**Re-run loop:**
1. `npm run build`
2. `node tools/capture-screens.mjs` (always after a cue change)
3. `npm run check`
4. Snapshots
5. `npm run render -- -o renders/vN.mp4`
6. `node tools/final.mjs renders/vN.mp4`
7. `ffmpeg … renders/vN-telegram.mp4` (1080×1920, crf 20, as in build-4)

**QA tools:**
- `tools/qa/heads.sh <outdir> "3.0,5.55,6.45,7.4,12,19.8"`: a head close-up grid (6 people × 4 angles) per time.
- `python3 tools/qa/music-ana.py assets/audio/music.wav 32.413 '<json [[from,to,"name"],…]>'`: RMS per 50 ms and onsets/s per section.
- Whisper only on a copy of a mix segment, with `node tools/transcribe.mjs <copy> --free`.

**Open:**
- The owner's listen on a phone: music aggression, door vs drop, whether the vocal SFX read as Senad and Kenan.
- The real ElevenLabs takes. The prompts are in NARACIJA.md; v05 must say „seen".
- Weakest shots, in REVIEW: Kenan's pickup is mostly off-screen, Senad's raised hand is big in frame, Haris's POV starts dark, the bottles are never shown, and the fingertip beads.
- No preview server was started.
