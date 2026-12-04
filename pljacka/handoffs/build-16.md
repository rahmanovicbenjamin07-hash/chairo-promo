# Build 16 · Pljačka path A · 2026-12-04 · the owner's ElevenLabs v3 takes replace the edge-tts stand-ins

**Built:** renders/v16.mp4 → renders/v16-final.mp4 → renders/v16-telegram.mp4 (1080×1920, crf 20).
- 32.41 s · −14.2 LUFS · TP −2.1 dBTP.
- `npm run check`: 0 errors / 0 warnings.
- Full notes: REVIEW.md Round 16.

## Done
1. **Transcription:** Scribe on all 13 takes → `snimak/tts/<id>.json`. All match the script, allowing for the spellings; v03b (the muttered crew layer) reads „Hoće na feat.".
2. **Recording mode:** config `voice: { provider: "recording", lines: "snimak/tts/{id}.mp3" }` (the edge line is commented).
   - Real spellings in `say:`.
   - Trims: v01 `to` 1.3 · v02 `to` 1.26 · v03 `to` 1.38 · v05 `to` 2.42 · v08 `from` 1.55 (skips 1.5 s of whimpering).
3. **Crew layers in recording mode** (build.mjs fileLine: `with` / `delay` / `vol` / `pan` / `lp`). v03d is new: +0.22 s, 0.08, pan 0, lp 3500.
4. **Levelling:** `vol` per line to ≈ −18 LUFS on the voice stem (shouts −17.5), plus a new voice-bus peak limiter (−1.5 dBFS, `Z.voPeak`). Voices sit +7.1…+9.6 dB over the music.
5. **Cut-off + switch:**
   - v06 `cutAt` is unchanged (0.14 s into „zakazao" lands on the „k" closure).
   - `gunHit` = Šta − 0.09: the take's loud „Š", since Scribe is late.
   - The gaps were re-set (v02 0.25, v05 2.21, v06 0.97), so „Šta" = 13.427 = the Brazilian track's bar line where its break starts, 8–13 ms before it.
6. **Type holds:** `crewCut` waits for „pare" + 0.45 (next beat); `typeOut` = the first mask. This fixed two `line_unread` warnings.
7. Share bubble „0:32". Screens recaptured.

## Files touched
- config.js: voice, vo[] (say / vol / from / to / gaps, v03d), cues crewCut / typeOut / gunHit, share.dur.
- tools/build.mjs: fileLine layers + vol / pan / lp, the voice-bus limiter.
- snimak/tts/*.json (new).
- assets/screens/* (recaptured), timing.js, index.html, assets/audio/*.
- NARACIJA.md (voice now, measured line times), REVIEW.md Round 16.

## Open issues
- **Nothing was listened to.**
- v06 is 2.4 s, with a ≈ 0.9 s pause after „J-ja": the slowest stretch.
- v08's whimper was dropped (`from: 0.98` brings the sob back, +0.57 s).
- Whisper on the mix hears „vidjet" for „fejd" and „pošaljem u" for „pošalji mu"; Scribe on the takes is correct.
- Scribe's starts after a silence are ≈ 0.1 s late (NEĆEMO type may trail by ~3 frames).
- No preview server was started; nothing was committed.
