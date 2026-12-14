# Chairo — "Tri levata u 19:55" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 1b (internal v2) · 2026-12-14 · renders/v2.mp4

**Orchestrator's visual review of v1** (no owner notes yet): the bench read as a table, the mid-air fade was illegible purple
chaos, the v07 point was hidden, a lone "se." in a bubble, and the v01 tail aimed at the empty chair. Only these five were changed.
Lines, voices and line timing are untouched; the mix is unchanged (same −14.0 LUFS / −1.9 dBTP).

**Changed** (all in lib/world.js, plus two lines in lib/film.js)
1. **Bench (09:00 + the fantasy landing).** The front rail that crossed their thighs is gone, so the whole bench now sits behind
   the sitters: the backrest against the wall, the seat at hip height, the apron, and the legs to the floor.
   - New seated pose (`SITB`, `BSIT` 45): the upper body sinks, two knee blocks come toward the camera over the belt, the shins hang
     in front of the seat with the feet on the floor, and the hands (with fingers) rest on the knees, sleeves over the torso.
   - Levat 1's cap and Levat 2's chain move down with the seated head.
   - The chair sitters keep their old pose (`o-sit`).
2. **Mid-air fade (16.6–20.2).**
   - Levat 3 does one flip up to a hover (no more spinning). Leo is beside him, held as one tight framing until 18.45.
   - The trimmer, in Leo's hand, works the side of his head. Three cream speed arcs spin around the head and hair clippings fly off.
   - The full-screen radial speed lines are now only a flash on each hit, not through the fade.
   - The hair swaps to the fade under the blur at 17.9. From 18.15 it is a clean frame in the air with the new fade.
   - A hard cut to the bench at 18.45 (that shot is 1.75 s): he drops in, lands at 18.75 with a squash, a grin, cross-eyes and the
     birds, under "SAVRŠEN FADE!".
   - The combo reads "3 HIT" from the third hit (`c.hit3`) on.
   - The "LEO'S BARBERSHOP" sign board is hidden for the fantasy only, so it never crosses the frame behind the HUD.
3. **v07 point:** Leo's arm is at −150° (up and right, toward the door, clear of his own head and Levat 1's), so the trimmer hand
   reads as the point.
4. **Bubble wrap:** balanced line breaks. Each bubble uses the narrowest width that keeps the line count, and a 2-line bubble
   prefers to break after a sentence end.
   - "Link je na vratima. / Zakažite se."
   - "Nula je dvije minute. / Ja sam s curom od osam."
   - "Ni „selam“, ni „radiš li“. / Samo „na nulu“."
   - All the bubbles were checked: no lone last word.
5. **v01 at the window (2.1–3.5):** the camera is now `cam(-430, 280, 590)`. The window with the car and Leo are both in frame, and
   the tail goes to Leo's mouth.

**Built / measured**
- `npm run check`: 0 errors, 0 warnings.
- Length 34.7 s · −14.0 LUFS · true peak −1.9 dBTP (renders/v2-final.mp4 = renders/v2.mp4 picture + mix.wav).
- Rendered with `--no-browser-gpu`.
- freezedetect (n 0.003, 0.5 s): only 34.17 → end, which is the end hold + fade (the same as v1).
- silencedetect (−40 dB, 0.3 s): none.
- One-frame outlier scan (every frame, 54×96 grey diff): 8.93 s is the v04 camera jolt and 13.23 s is the v05 light flicker. Both
  are planned and also in v1. The v1 outlier at 18.0 (the spinning flight) is gone.
- 0.5 s sweep: no empty or broken frame.
- Snapshots: snaps/r4-fix1/
  - 3.2 (v01 tail)
  - 16.9 / 17.6 / 18.3 (rise, fade, the after-beat in the air)
  - 18.5 / 18.8 / 19.3 (landing)
  - 22.4 (point)
  - 22.6 (bubble)
  - 29.2 (bench)

**Not verified:** sound unchanged and still not heard (see Round 1).

**Weakest shot now:** at 18.45–18.6 the bench is empty while Levat 3 is still above the frame. In the fade, Leo's arm runs behind
Levat 3 (layer order), so only the hand and the trimmer show at the head.

## Round 1 · 2026-12-14 · renders/v1.mp4

**Your notes** (timestamp + what you felt, in your own words; "feels slow at 0:07" is perfect):
-

**Changed:** (first build of the picture; v1 is the first render)
- The 20:00 exterior and the whip were cut from 2.9 s to 1.7 s (v10 gap 1.7). There is now ONE 1.08 s outside shot (lock click, ZATVORENO, he runs to the car, the car door shuts, the cura smiles), and the whip lands straight on the bench.
- The booking runs under v07–v08: sticker 22.68 → phone 23.33 → Leo / service / 09:00 taps → "Termin je zakazan" at 24.47, readable for 0.5 s → Levat 1 outraged with the phone lowered.
- The CURA bar drains to 1 % right before the snap (with a shake).
- Music style "fight" was added to tools/build.mjs: trap → arcade on the fight with a kick + crash on every hit → dead cut at the snap (the scratch + the ambience fill it) → trap back on v07 → lift on "cura" → riser + crash into the morning.

**Built / measured**
- Length 34.7 s · −14.0 LUFS · true peak −1.9 dBTP (renders/v1-final.mp4 = render picture + mix.wav).
- `npm run check`: 0 errors, 1 warning. The warning is the template CTA's "chairo.app" line, which sits in the Reels/Shorts bottom safe zone.
- Rendered with `--no-browser-gpu` (hyperframes 0.9.94 supports it).
- freezedetect (0.5 s): none. silencedetect (−40 dB, 0.3 s): none on the whole mix. The fantasy (13.6–20.7) has no gap longer than 0.25 s at −30 dB.
- Scene-change scan: every hit is a planned cut, whip or 2-frame hit flash. No unexpected one-frame outliers.
- Voice: edge-tts stand-ins only.
- ann3 transcribes as "Savršen fejt" with the effect. The raw take also read "fejt" (a final-d devoicing), so dropping the pitch would not change it, and the effect was kept.
- SFX licences (all CC0 1.0, Freesound HQ previews, licence checked on each page):
  - car-door.mp3: 488053 "Car_Door_Close_01.wav", BenDrain (new this round)
  - whip-crack: 529925, SciFiSounds
  - spray: 636526, AlamCR
  - birds: 851731, IENBA
  - dizzy-whistle: 403002, martian (not used)
  - switch: 440499, ChrisTutorials
  - rec-stop: 454719, G_M_D_THREE (not used)
  - rec-scratch: 668909, ChuckChuckGoof
  - punch: 259714, unfa / 503277, Kinoton
  - spill / tumble: 319418 / 666249
- Other sounds come from repo sets:
  - es/horn-cut, doorbell-cut, lock-cut, clipper-cut
  - x/door-kick
  - bell-ding (jaran-bez-reda)
  - boing (telefon-otkaz)
  - thud, whoosh-short, pop, ting, chime, flap-short, impact-bass-1, shop-ambience, street-amb

**Not verified:** sound is measured, not heard. Ear-check these:
- ann3 "fade"
- v03 / v06 / v07 / v10 / v12, which earlier read as possible Whisper mishearings
- the arcade track's balance under the announcer
- the edge voices told apart by pitch only

**Weakest shot:** the fantasy middle, 16.2–18.6 s: the honk beat on the window, the spray and slip, and the mid-air fade. It reads as busy purple chaos, and the fade itself is not legible. Fix:
- a tighter framing on L3 in the air
- a visible trimmer blur around his head
- the hair swap held for one beat on a clean frame before he drops to the bench

**Edit points:**
- the timings → config.js `cues`
- the headline / sticker / booking copy → config.js `hookText`, `sticker`, `web`
- the shop layout, acting and cameras → lib/world.js (`shopSet`, `poseShop`, `shot`)
- the HUD, announcer type and phone rig → lib/film.js
- the music → tools/build.mjs style "fight"
- the SFX → config.js `sfx`
