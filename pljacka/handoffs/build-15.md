# Build 15 · Pljačka path A · 2026-12-03 · owner's Round 15 notes on v14 (all 5)

**Built:** renders/v15.mp4 → renders/v15-final.mp4 → renders/v15-telegram.mp4 (1080×1920, crf 20).
- 31.006 s · −14.1 LUFS · TP −1.8 dBTP.
- `npm run check`: 0 errors / 0 warnings.
- Full notes: REVIEW.md Round 15.
- An undelivered first pass is in renders/v15-draft1/.

## Done
1. **THCF removed:** `stings: []`, no `music.cuts`; the file stays on disk. The cocks and the rack are kept.
2. **Interruption:** the new vo option `cutAt: { word, after, fade }` (build.mjs, both the edge-tts and the per-file branches).
   - v06 is cut 0.14 s into „zakazao" with a 30 ms fade.
   - v07 gap is −0.08; „Šta" lands at 12.516 = `gunHit`.
   - The four snaps run 12.37 → 12.52 (cocks + rack); the cut to the guns is at 12.31.
3. **Message scene:** Haris's own phone is shoved at the lens (8.72, the camera pushes in to ≈ 60 % width).
   - The chat „Kenan Barber 💈", his 11 outgoing bubbles from 1. → 22. okt.
   - Thumb flick + scroll 9.04–9.59 (motion blur, rubber band).
   - „Seen 23:47" at 9.62 (tick + impact, push in, held 0.6 s).
   - Kenan's guilty close-up 10.24, the gulp 10.44 (CC0 Freesound 531755) + a sweat bead.
   - Senad at 10.84. Kenan's phone and the banners are gone.
4. **Music:** `music.segments` (a new build.mjs mode).
   - am-phonk-brazilian from 14.30 (drop on the slam).
   - A hard cut (30 ms crossfade) at 12.516 = its beat 3 of the last bar before its break (file 27.74 = film 13.44) to t4k3 d0p3 from its start (0.20 s, after its digital silence). It plays to the end with a 1.5 s fade.
   - volume 0.17, gain 0.85 on track 2: voices sit +7.0…+10.7 dB over the music.
   - Credits are in REVIEW + NARACIJA.
5. **Guns:** the new `GUNPOS` arc + `GUNCAM` 3/4 rear behind Haris and Tarik (fov 56). The snap-in is kept, plus a slow sideways drift.

## Files touched
- **config.js:** v06 gap + cutAt, v07 gap, music, cues (phone / gulp / guns), sfx, `dm`, stings.
- **tools/build.mjs:** cutAt, music.segments, clamp01.
- **lib/phones.js:** D rewritten as the chat, segments.
- **lib/world.js:**
  - Kenan: no phone, the guilty face + gulp, SWEAT
  - Haris: the phone shove + the thumb flick, the edge-only glove hold
  - cameras: shove / Seen push, gulp close-up, GUNPOS / GUNCAM
  - showScreen D → Haris's phone
- **Assets:**
  - assets/sfx/dl/gulp.mp3
  - source/music/am-phonk-brazilian-aura.mp3, source/music/dj-hu15051-t4k3-d0p3.mp3
  - assets/screens/* recaptured
- **Docs:** NARACIJA.md (rows v06 / v07 / phone beat, later times, a music credits block), REVIEW.md Round 15.

## Open issues
- **Nothing was listened to:** the switch on beat 3 (not a bar line), the cut-off, the gulp, and the volley of cocks on the switch.
- The shove's first ~3 frames show a small tilted phone.
- Kenan's head overlaps Haris's at the top right of the guns shot for its first half.
- SPEC.md was not updated (it still describes older rounds); the credits live in REVIEW.md and NARACIJA.md.
- No preview server is left running: this folder's warmCheck Chrome was stopped. Nothing committed.
