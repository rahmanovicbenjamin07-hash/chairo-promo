# REVIEW · Tier lista

## Round 1 (build v1) · 2026-12-18
Built from the approved NARACIJA.md (22 lines, outro "Napiši FRIZER u komentar" + sub "i šaljemo ti Chairo za tvoj salon").
- Engine: lib/engine2d.js got sh.pip / sh.zoom (a clip set drawn inside a polaroid, one 0.6 s zoom in and out); bubble min top 420.
- Voices: free edge-tts only. Whisper (local, --free --whole) back-check of every final take: all words right except letter/name sounds:
  l1 "Fne dođine javi" (F glued), l3 "Dovedi djete" (dijete), l5 "Dje gore od F" (De, je), l7 "F-Bar", l16 "Sšuti", l17 "es"/"Mirza–20",
  l20 "jesam li jes", l21 "Sad si a", cta "freezer" (same English bias as anketa).
- Measured: film 38.83 s, mix −14 LUFS, TP −1.2 dBTP; npm run check 0 errors (1 craft warning: dead_stretch, the engine draws on its own clock);
  tools/arm-check.cjs 0 flips (Tarik given explicit elbows), 38 fast-hand frames on the slaps (deliberate swings).
- Snapshots: QA times + every 0.5 s (snaps/h1–h3), fixes: clipper off faces, phone lying on the shelf as a flat prop until he picks it up,
  DM card text inside the card, F clip framing + cape.
- NOT heard by a human; sfx onsets measured, but the full mix was not listened to end to end.
- Gap before l14 is 0.85 s (the "uuu" + S slap fill it) — over the 0.3 s rule.
- Weakest shot: the C clip's reference photo is a generic clean-cut portrait, not a clear skin fade; the B-to-S zoom moves are fast for small polaroids.

## Round 2 (internal) · 2026-12-18 · v2
Fix round on three notes only; timing, voices, the mix and all other shots unchanged (audio stream of v2 is bit-identical to v1, md5 c0d58df6…).
- C clip: the reference photo is now an obvious SKIN fade (new `skinfade` hair in lib/people2d.js, `fadeRef` in lib/cast/cast.js: sides shaved
  to skin with a short dark fade at the top, ears showing, a short textured crop on top), cropped to head + shoulders so it reads in the phone.
  The push no longer goes into the phone full-frame: ONE 1.0 s ease (closeC −0.1 → +0.9) on Edin + the phone in his hand, cam(−47, 325, 4.1):
  phone ≈ 750 px tall (39 % of the frame), Edin's face fully in. A thumb + three fingertips drawn round the phone so it reads as held.
- C clip bubbles: "Malo." and "Ovako." ride over Edin's head (`follow`), top ≈ 640, tail 12 px from his hair (was: by the mirror / on the photo).
- S clip: the five-star card raised (translate 1800 188, was 236): 53 px clear of Mirza's hair at 23.0 s; still inside the polaroid on the way out.
- Bubble audit (script measuring tail tip vs the speaker's head anchor at 25/50/85 % of every bubble): all tops ≥ 420. Lowered because the
  tail stopped 140–700 px short of the head: l2 "Ovo je lično." (430→640), l10 "Ja sam ti pokazao jednom…" (430→570), l12 "To sam ja!" (430→640),
  l15 "Pa to sam…" (430→640), l20 "A ja? Jesam li S?" (430→580), l17a "Zato S ima svoju cijenu." (430→500, same bottom as the 2-line l17b/l19
  bubbles over the phone), l9 ×2 (above). Now 12–19 px from the head (l17a ends at the same distance as the other APP-shot bubbles).
  Left as they were (tail reaches the hair): Kenan's letters F/D/C/A/S, l7, l13, l16, l21, l17b, l19 ×2, Faruk l4, bench l5/l6/l18.
- Measured: npm run check 0 errors (same 1 dead_stretch warning). Snapshots every 0.25 s of 2.75–3.75, 11.75–15.25, 17.75–18.5, 22.25–26.75,
  33–34.75 looked at; none of the moved bubbles covers a face. Unchanged ranges (0–2.9, 3.8–11.8, 15.25–17.75, 18.5–22.45, 26.65–33.2,
  34.6–38.8): 114 stills every 0.25 s, v1 code vs v2 code, pixel-identical; v1.mp4 vs v2.mp4 there: max MSE 0.85 (PSNR ≥ 48.8 dB) = encoder noise.
- NOT heard by a human (audio untouched). Weakest shot now: the C push ends on a lot of empty mirror above the phone; the hand on the phone is
  a sketch (thumb + fingertips), not the proven grip rig.

## Round 3 (owner, 2026-12-18, on v2)
- Owner: "hook should be a bit diff something so they understand whats going on, we now just go into content".
- Picked fix (owner chose from 3 options): a new opening before line 1.
  - h1 Haris: "Brate, šta ti je to na ogledalu?" (frame 0: Haris in the chair, half cut, staring at the mirror; the tier board is still empty)
  - h2 Kenan: "Tier lista klijenata. I ti si na njoj." (he tears tape and lifts the first polaroid; Haris swallows)
  - then line 1 "F. Ne dođe, ne javi…" as before. Everything after is unchanged, only shifted.

### Round 3 results (v3 · `renders/v3.mp4`, 42.63 s, 1279 frames)
- Built: h1 Haris (hr-HR-SreckoNeural +16 % +14 Hz, his settings) 0.03–1.49; h2 Kenan (bs-BA-GoranNeural +8 % −4 Hz) 1.57–3.73 (gap 0.08);
  line 1 now 3.90–6.64 (gap 0.17). SHIFT = 3.8 s = 114 frames (a multiple of 0.1 s so every ms-rounded cue lands on the same frame): `l1.startAt 3.9`
  (new `line.startAt` in tools/build.mjs). The v2 picture runs unchanged on τ = t − 3.8 (episodes/tier-picture.js wraps it; cues/lines rounded back
  to v2's ms values, so the numbers are v2's bit for bit); the opening is `opening()` at the end of that file; bubbles match on τ (lib/engine2d.js `EP.tb/ta`).
- Opening picture: camera eases from cam(−50, 322, 2.0) into v2's tier two-shot over the 3.8 s (a bit more Haris at frame 0); clipper strokes at the
  head from frame 0, off at 1.44; Haris mid-turn to the mirror at frame 0 (mood blank → surprised → nervous on the swallow → v2's smile at 3.8);
  Kenan rest → stack (1.59–1.95) → polaroid up to the mouth (1.95–2.62) → tape in the teeth; at 3.8 every pose equals v2's frame 0, so the slap onto F
  (4.14) carries on from that move. Haris's own polaroid stays flat on the shelf until "Sad si A." (opening never touches it).
- Sound: new clipper-on loop 0–1.44 (0.18, already running at frame 0) + clipper-die 1.44; flip-a (polaroid lift) 1.95; tear-short (teeth) 2.62.
  v2's own tear at 3.82 stays, so the tape rips in two pulls 1.2 s apart. Music: the funk track's 0.0 now lands at 3.8 (v2's dead stops moved with it);
  before it, the 3.8 s that lead into 48.0 s of the track (a bar-for-bar repeat of 0.0 at 140 BPM, correlation 0.75), 30 ms crossfade at the seam;
  level under h1/h2 −34…−38 dB RMS after ducking (v2's first seconds −32…−36).
- Whisper (local, --free --whole): h1 take "Brate, šta ti je to naogledalo?" (same with and without the comma; "na ogledalu" glued, -u heard as -o).
  h2: "Tier lista" → "Tirolista", "Tir-lista" → "Tira lista", "Tier" → "Tijer"; "Tirlista" → "Tirlista klijenata. I ti si na njoj." (used).
  Built voice stem 0–3.8 s: "Brate, šta ti je to naogledalo?" / "Tyrlista klijenata. I ti si na njoj."; full mix with music: "…Firulista klijenata…".
- Measured: npm run check 0 errors (same dead_stretch warning); mix −14.1 LUFS, −1.5 dBFS peak (−1.2 dBTP in the WAV).
  Snapshots every 0.25 s of 0–6 s (snaps/r3/, sheet snaps/r3-sheet.jpg): all bubble tops ≥ 430, KLIJENTI and S–F readable, rows empty.
  Frame diff v3 (from frame 114) vs v2: 1165 frames, 1162 at MSE ≤ 0.5 (encoder noise); 3 frames (v2 0.00–0.07 s) differ by the "F." bubble, which now
  pops in at 3.8 (in v2 it was already up at frame 0). Audio after 3.8 vs v2: voice and effects stems sample-identical; music identical except the first
  second (corr 0.994, the seam); mix corr ≥ 0.9997, −0.03…−0.10 dB (the whole-mix loudness gain).
- NOT heard by a human; whether "Tirlista" sounds like English "tier" is only Whisper's word. Weakest shot: the polaroid pick-up is small and quick
  (≈ 0.4 s at the shelf, the photo mostly behind Kenan's arm and then his head); the frame-0 camera is only ~80 px right of v2's, so Haris is not much bigger.


## Round 3b (internal) · 2026-12-18 · v4 (`renders/v4.mp4`, 42.63 s)
One glitch fix: in the opening's bite (2.62–3.94 s) the tape strip sat across Kenan's nose and lower eyes like a plaster (the same fixed
spot v2 used for its first 0.14 s, MOUTH + (12, −32)). Now it is IN his mouth.
- episodes/tier-picture.js: `mouthOf(st)` = his mouth line (figure-local 80,144 inside facemv) through the same head / upper transforms
  people2d.pose applies; `tapeAt(on, st, H)` draws the strip from the free hand (it holds the far end) to 5 px past the mouth centre,
  at most 34 long. Used in `opening()` (from tearP) and in `shop()` (τ < 0.14, v2's torn tape), so at 3.8 the hand-off is continuous and
  on the pull-away (3.8–3.93) the torn strip stays on the hand/polaroid instead of stretching. Nothing else changed.
- Stills every 0.1 s, 2.4–4.4 (face crop x 180–600, y 700–1120): tape between his lips at the mouth line from 2.7 to 3.8, on the hand
  with the polaroid at 3.9, gone from 4.0 (as v2); nothing over the eyes/nose. The fist at the mouth covers the left cheek (as before).
- npm run check: 0 errors (same dead_stretch warning). Audio stream md5 identical to v3. Frame diff v4 vs v3: only 2.63–3.93 s differs
  (MSE 2–3.7); every other frame MSE ≤ 0.93, spread over the whole frame (encoder noise).

## Round 4 (owner, 2026-12-18, on v4)
- Owner: "'F bar ne dovede nikoga' makes no sense when F is clearly worse for the barber, bad comparison, just makes u ugh". Line 7 becomes Kenan: "D bar plati dvojicu." (owner picked from 3 options; Kenan now sides with Dino: F is worse).
- Owner: "0:02 he puts up the picture but u cant see it from him". The first polaroid (F) is tiny, low by the apron and hidden behind his arm. Kenan must hold it up clearly so the viewer sees the photo before it goes on F.

### Round 4 results (v5 · `renders/v5.mp4`, 42.43 s, 1273 frames; v4 was 42.63 s / 1279)
- **Line 7** "D bar plati dvojicu." New free edge-tts take (bs-BA-GoranNeural +8 % −4 Hz, Kenan's settings; spoken "De bar plati dvojicu.",
  tools/edge-takes.mjs). The old take is kept in assets/vo-takes/old/l7-r3-f-bar.*. The take is 1.35 s against 1.55 s: the line is
  13.37–14.72 (was 13.37–14.92). Its squeeze tail is 0.04 instead of 0.05 (10 ms of silence after the last sound), which makes the
  difference exactly −0.20 s (6 frames). All gaps are unchanged (l8 is still 0.22 after l7). Every voice, sfx, music stop/back, cue and the
  outro after line 7 is exactly 0.200 s earlier. Checked against v4's timing.js: every cue and line time after l7 is v4 − 0.200 (±1 ms), and everything before it is identical.
  - The picture: `eto` is now e(7) − 0.55 = 14.17, just before "dvojicu". The take measures the word at ~0.52 s before the line's end;
    the build's Whisper words put it 0.3 s late. `etoOut` = e(7) + 0.403 is the cut back to the tier list, and `slapC` = e(7) + 0.523
    (both = v4's offsets from the line's end). Bubble "D bar plati / dvojicu." Bench shot (14.17–15.12): Dino looks up from his phone at
    Tarik with a smirk, his free hand opens in a small "eto!" palm in front of his chest, and the phone hand lifts a little (the phone stays in it). Tarik
    sinks back: he sits lower, leans back, his head drops and his face goes flat ("dead"). His "eto!" palms are gone. Both release by 15.12.
    The dead stop is still under the line (music off 13.33–14.84, i.e. until 0.12 after the line, as before; 1.51 s instead of 1.71).
  - episodes/tier-picture.js: after line 7 the picture keeps v4's clock. Every cue/line time after l7's end goes back to its v4 value, and
    from the hard cut at etoOut (15.123) the picture runs 0.2 s ahead (`R4`, `SEAM`, `TA` for the bubbles), so every frame after the cut
    is v4's frame + 6, with idle sway, breathing and camera drift included.
- **Opening polaroid** (cues `upP` 2.312, `downP` 3.12, `biteP` 3.42 in episodes/tier.js; `opening()` in tier-picture.js): at liftP (1.95)
  he lifts the F polaroid off the stack in one arc up beside his head (viewer-left of the face, at eye height). It is the same `polF` element, so it looks the same as the
  one that lands on F, and it scales 1 → 1.8× on the way up. It is held there 2.31–3.12 (0.81 s at full size; the face reads from ~2.1 to ~3.2). The photo is face to camera, ~150 × 205 px
  on the 1080 frame, and the fist holds only its bottom white edge: no arm, hand or bubble covers the drawn face. Then in 0.3 s it comes down to his mouth,
  scaling back to 1×. He bites the tape at 3.42 with a 0.22 s tug and is still at MOUTH by 3.77, so the 3.8 hand-off into v2's slap onto F is
  continuous (per-frame track: no jump at 3.8). On the way down, the elbow is blended between its two end positions, because elbow() flips side
  where the hand crosses the shoulder line (arm-check: 0 flips; the remaining kL jumps at 3.93/3.97 are v2's, unchanged).
  Sound: the tear for the bite moved with it from 2.62 to 3.42 (cue biteP, same file and level). v2's own tear at 3.82 stays, so the rips are now 0.4 s
  apart. The h2 bubble switch ("I ti si na njoj.") still keys off tearP 2.62 and is unchanged.
- Whisper (local, --free --whole): the new take: "Debar plati dvojicu." · the built voice stem 13.2–14.9: "debar plati dvojicu." · the
  v5 mix: "Debar plati dvojcu." ("De bar" glued, as h2's "Tirlista" was).
- npm run check: 0 errors, 0 warnings. Mix −14.0 LUFS (v4 −14.1), −1.2 dBFS peak.
- Snapshots every 0.1 s over 1.6–4.4 s and 12.4–15.7 s, plus 15.14/15.2/15.3 at the cut. Checked at phone size (sheets) and as face crops:
  the photo's drawn face is clear beside his head 2.2–3.1, and the tape is in his mouth from 3.45. The bench reaction reads, nothing covers Tarik's face, and the bubble top is at 440.
- Frame diff v5 vs v4 (ffmpeg psnr, per frame): same clock 0–15.10 s: only 2.00–3.40 s (the lift and hold) and 13.33–15.10 s (line 7) are
  over MSE 1. Every other frame is ≤ 0.48. From 15.133 s to the end v5 frame n vs v4 frame n + 6: 819 frames, max MSE 0.93, 720 ≤ 0.5
  (encoder noise). Audio stems (vo / fx / music) are sample-identical to v4 before 1.9 s, at 4.0–13.3 s, and after 15.3 s against v4 + 0.2 s. The mix
  differs only by the whole-mix loudness gain (corr 0.99999).
- NOT heard by a human. Weakest point: the bite and v2's rip are 0.4 s apart, two tear sounds close together; and while the photo is held up,
  it sits over the B/C row labels of the board (they show around it).

## Round 5 (owner, 2026-12-18, on v5)
- Outro, owner's copy: "Imaš li ti svoju listu klijenata? Napiši FRIZER u komentar i dobiješ aplikaciju besplatno." (owner typed "napisi frizer u komentar i dbijes aplikaciju besplatno"; spelled out here). Spoken by Kenan and on screen.
- Owner: "at 00:02 why does the guy lift the photo to his mouth on head?? looks weird". Drop the tape bite: the photo goes from held up beside his head straight onto F (tape already on it), with no move to his mouth.

### Round 5 results (v6 · `renders/v6.mp4`, 45.10 s file, film 45.067 s, 1353 frames; v5 was 42.43 s)
- **Opening (no bite).** episodes/tier.js: cues `downP`, `biteP` and v2's `tear` (shift + 0.02) are gone, with their two tear sounds
  (3.42 and 3.82); new cue `putP` = shift − 0.28 = 3.52. episodes/tier-picture.js: `fPut()` (next to REST) is the one move from the
  held-up spot (SHOW, 1.8×) down-left onto the F slot: putP → τ 0.32 (4.12, where v5's hand reached the row), a 22-unit outward bow,
  scale 1.8 → 1, elbow blended between its two end positions. `opening()` uses it from putP; `shop()` uses it for τ 0–0.32 (hand,
  polaroid scale, elbow) instead of v2's MOUTH → slot. The tape strip `tpF` is on the photo from the shelf on; `tapeK` (tape in the
  mouth) is never shown. Lift (2.00) and the hold beside his face (2.36–3.52, 1.16 s) are as in v5; slap onto F still 4.14 with its sound.
  h2's bubble switch and Haris's swallow are untouched. arm-check: no flip or jump in 1.6–4.4 s.
- Stills every 0.1 s 1.6–4.4 (snaps/r5/, sheets snaps/r5-open-sheet.jpg, face crops snaps/r5-open-crop.jpg, put move
  snaps/r5-put-crop.jpg): photo face to camera beside his head 2.3–3.5, nothing at his mouth or face, tape strip on the photo's top
  edge, one move onto F 3.5–4.1, the slap, then v5.
- **Outro.** Line `cta` = "Imaš li ti svoju listu klijenata? Napiši FRIZER u komentar i dobiješ aplikaciju besplatno.", Kenan
  (bs-BA-GoranNeural +8 % −4 Hz, free edge-tts, tools/edge-takes.mjs), squeeze { maxPause 0.25, keep 0.2 } so the question runs into
  the rest. TTS spelling "frizér": of 10 spellings (frizer, Frizer, frizzer, fri-zer, frízer, frizér, friizer, frizeer, "frizer,",
  frizerr), Whisper medium (bs) heard plain "frizer" as "frizeru"; "frizér" as "frizer"; isolated word, English-forced: plain → "freezer",
  "frizér" → "freeze room". Old take kept in assets/vo-takes/old/cta-r4.*. Film 39.43–44.47; end = last word + 0.6 = 45.067.
  Text (index.html + lib/film.js + config.js endCta): glass at 39.43; question (58 px, one line, x 166–914) pops at 39.53; "Napiši /
  FRIZER / u komentar" (block moved up 40 px) at 41.32, as "Napiši" starts; "i dobiješ aplikaciju besplatno" (54 px, x 181–899) at
  42.77, on "i". Each pop is 0.22 s, then still. Block 643–1295 px. No logo, counter or chip. Music: new `music.edit.tailFade` (1.0 s
  to 0 at the film end, tools/build.mjs); config maxLength 44 → 48.
- Stills every 0.25 s 39.25–45.03 (snaps/r5-out/, sheet snaps/r5-out-sheet.jpg).
- Whisper medium (bs): the take "Imaš li ti svoju listu klijenata? Napiši frizer u komentar i dobiješ aplikaciju besplatno." (exact);
  v6 mix 39.3–end: the same, exact; vo stem: same except "klienata".
- npm run check: 0 errors, 0 warnings. Mix −14.1 LUFS.
- Frame diff v6 vs v5 (ffmpeg psnr, same clock): 3.80–4.10 s differ (the new move, MSE 4–34); from 4.133 s (frame 124) to the outro
  start (39.40 s, frame 1182): max MSE 0.87, 914 of 1059 frames ≤ 0.5 (encoder noise). Audio: corr ≥ 0.9994 on 0–3.4 s and 4.3–39.4 s,
  −0.07 dB (whole-mix loudness gain); 3.4–4.3 differs only by the removed tears.
- Pitfall: tools/edge-words.mjs rewrites EVERY entry of words.json; h1, h2 and l7 had build-made (parakeet) words. Fixed by deleting
  those three entries and letting the build re-make them: every line and cue before the outro is identical to v5's timing.js.
- NOT heard by a human; "frizér" sounding Bosnian is only Whisper's word. Weakest point: frames 3.8–4.1 differ from v5 (the hand now
  comes from the held-up spot, not the mouth); the music under the outro is quiet (−45…−50 dB RMS, as v5's endGain + ducking).

## Round 6 (owner, 2026-12-18, on v6)
- Line 21: Haris "A ja? Jesam li S?" → Kenan "Sad si možda B." (was "Sad si A."). Haris's photo goes onto the empty B row.
- Intro: "'F ne dođe…' starts sudden somehow, bad and not connected, I feel lost here". Owner's shape: Haris "Šta ti je to?" → Kenan tosses the trimmer down → "Tier lista klijenata, pazi sad ovo." → he moves to the mirror and starts taping the photos → "F. …" and so on. This replaces h1 "Brate, šta ti je to na ogledalu?" and h2 "Tier lista klijenata. I ti si na njoj." (the "I ti si na njoj" setup is dropped, owner's line wins).

### Round 6 results (v7 · `renders/v7.mp4`, 44.37 s file, film 44.357 s, 1331 frames; v6 was 45.067 s / 1353)
- **New opening** (owner's shape). Free edge-tts, same voices/settings (Haris hr-HR-SreckoNeural +16 % +14 Hz, Kenan bs-BA-GoranNeural +8 % −4 Hz, tools/edge-takes.mjs).
  Old takes kept in assets/vo-takes/old/ (h1-r5, h2-r5, l21-r5, words-r5.json).
  - h1 Haris "Šta ti je to?" 0.03–0.67. h2 Kenan "Tier lista klijenata, pazi sad ovo." 0.92–2.99 (one run; gap 0.25, the toss lands in it). l1 3.10 (gap 0.11).
    SHIFT (v2's frame 0) 3.8 → 3.0: everything from line 1 to line 21's start is exactly 0.800 s earlier (all cues and lines checked against v6's timing.js;
    the music's pre-roll follows the shift cue).
  - TTS spelling: the r3 "Tirlista klijenata, …" came back from local Whisper (medium, bs) as "Tirulista kvijenata"; of 5 spellings (Tirlista, Tir lista,
    "Tirlista" without the comma, Tir-lista, Tierlista) "Tir lista" was heard exactly ("Tir lista klijenata, pazi sad ovo."), so h2 speaks "Tir lista".
  - Picture (episodes/tier-picture.js `opening()`, new helpers `kxAt()`/`legAt()`, prop `trm`): frame 0 Haris in the chair turning to the empty board; Kenan
    stands 45 units closer to him (X0) and fades the side of his head from below (clipper body under his own chin, never across his face), clipper sound
    running. clipDie 0.55 (clipper off), toss 0.60: the hand swings down across his belly, the trimmer flies a low arc with one spin, shrinking to the
    shelf's depth, and lands lying on the shelf left of the stack, under the F/D labels, at 0.86 (thud + tick). It stays there, visible, through the
    walk, the hold, the F slap and the push-in. reachP 0.90 / liftP 1.24: the free hand takes the top polaroid off the stack (paper sound); walk0 1.20 →
    walk1 1.92: two steps left to the v6 spot (legs swing, two footsteps); the photo rises beside his head to 1.8× on the way and is held face to us
    1.92–2.72; putP 2.72 → the r5 move onto F, slap 3.34. Bubbles: "Šta ti je to?" beside Haris; "Tier lista klijenata, / pazi sad ovo." beside Kenan (the tail follows him) until "F." pops.
  - **Trimmer back in his hand:** Kenan's mirror spot is v6's own spot (KX: any further left and his body covers the F row), so there is no walk back
    to a chair spot; instead, as the camera comes out of the F photo: pk0 5.66 one step left, his clipper hand reaches down across to the trimmer
    (free hand tucked onto his belly so the F photo stays clear), grabT 5.98 picks it up (tick), steps back by pk1 6.28 while the hand swings it past
    his hip and up to Haris's head by pk2 6.56, where v6 has it (during Haris's "Ovo je lično.", the free hand starts v6's D pick-up at 6.29).
    Elbows: drawArm's own outer-side bend (autoEl) on the way down, v6's elbow() from his hip up. arm-check: 0 flips; kR "jumps" (hand > 34 units/frame)
    only in the toss flick (0.50 s, 35) and the swing up (6.17–6.33 s, ≤ 38).
- **Line 21** "Sad si možda B." (spoken "…Be.", Kenan's settings), 37.42–38.47 (the take is 0.09 s longer than "Sad si A."). Haris's polaroid goes to the
  empty B row (POL H: row 2, slot 0); stick = "Be." + 0.05 = 38.23 = the dead stop; Haris stares at the mirror (unchanged logic). Bubble "Sad si možda B."
  (one line). Outro 0.093 s later than v6 − 0.8: cta 38.72–43.76, film end 44.357.
- tools/edge-words.mjs now takes ids and merges only those entries into words.json (h1, h2, l21 re-made; l7's build-made entry untouched).
- Whisper (local medium, bs, --free --whole): takes h1 "Šta ti je to?", h2 "Tir lista kljenata, pazi sad ovo.", l21 "Sad si možda B."; built voice stem 0–3.2 s
  "Šta ti je to? Tir lista kljenata. Pazi sad ovo.", 37.2–38.65 s "Sad si možda B." ("kljenata" for "klijenata" varies run to run; the first test of the same text gave "klijenata").
- npm run check: 0 errors, 0 warnings. Mix −14 LUFS, −1.2 dBTP.
- Stills every 0.1 s 0–6.6 s (snaps/r6/open/, sheets snaps/r6/open-sheet-{a,b,c}.jpg) and 36.4–39.5 s (snaps/r6/l21/, snaps/r6/l21-sheet.jpg); crops:
  snaps/r6/toss-crop.jpg, hold-crop.jpg, pick-crop.jpg, l21-crop.jpg. Checked at phone size: the clipper never crosses his face, the trimmer lands and lies
  in view, the photo is face to us beside his head 1.9–2.7 with nothing over its face, the F photo stays visible during the pick-up (the forearm passes
  its lower edge ~6.0 s), Haris's photo lands on B.
- Frame diff v7 vs v6 (ffmpeg psnr, v7 frame n vs v6 frame n + 24): different only 0–4.10 s (new opening), 5.33–6.57 s (pull-out with the pick-up) and
  from 37.20 s (line 21 and the outro, which is 0.09 s later so it no longer lines up on whole frames; 37.20–37.33 only MSE 1.1–1.5). The F clip 4.10–5.33:
  37 frames, max MSE 0.24. The middle 6.57–37.20 s: 918 frames, max MSE 1.0, 829 ≤ 0.5 (encoder noise). Audio (mix, v7 vs v6 + 0.8 s): corr 0.9994, 0.0 dB
  on 3.2–5.5 s and 6.6–37.2 s.
- NOT heard by a human. Weakest points: the trimmer lies small at the left edge of the frame (~110 px wide on the 1080 frame); the pick-up is quick (hand up to
  Haris's head in 0.6 s) and the forearm brushes the F photo's lower edge; the held photo still sits over the B/C labels (as in v5/v6). The owner asked for the
  polaroid stack to be grabbed: Kenan takes the top polaroid off the stack (the stack itself has to stay on the shelf for D, C, A, S later).

## Round 7 (owner, 2026-12-18, on v7)
- Owner: "you need to start like 'kakva su ovo slova brate' then this barber 'eh pazi sad ovo, tier lista klijenata, u F ti ide' and so on; the dropping trimmer is underwhelming and kind of weird even".
  - h1 Haris: "Kakva su ovo slova, brate?"
  - h2 Kenan: "Eh, pazi sad ovo. Tier lista klijenata."
  - line 1 Kenan: "U F ti ide ko ne dođe, ne javi, a sutra pita jesi slobodan." (was "F. Ne dođe, ne javi…")
  - No trimmer toss and no pick-up: the trimmer stays in Kenan's clipper hand the whole time; his free hand takes and tapes the photo.

### Round 7 results (v8 · `renders/v8.mp4`, 46.37 s file, film 46.357 s, 1391 frames; v7 was 44.357 s / 1331)
- **New intro lines** (free edge-tts, same voices/settings as r6: Haris hr-HR-SreckoNeural +16 % +14 Hz, Kenan bs-BA-GoranNeural +8 % −4 Hz, tools/edge-takes.mjs;
  old takes in assets/vo-takes/old/ h1-r6, h2-r6, l1-r6, words-r6.json). words.json re-made for h1, h2, l1 only (tools/edge-words.mjs h1 h2 l1).
  - h1 Haris "Kakva su ovo slova, brate?" (spoken without the comma) 0.03–1.24. h2 Kenan "Eh, pazi sad ovo. Tier lista klijenata." (TTS "Tir lista", the
    1.2 s pause after "ovo." squeezed to 0.1 s by the default squeeze: one run) 1.44–4.03. l1 Kenan "U F ti ide ko ne dođe, ne javi, a sutra pita jesi
    slobodan." (TTS "U ef ti ide…") 4.16–7.84. Gaps 0.20, 0.13, then l2 at 7.96 (0.12).
  - TTS spelling tests (local Whisper medium, bs, --whole): "Kakva su ovo slova brate?" always comes back "Kak vas ovo slova brate?" (4 spellings: suu, no "?",
    Kakvaa → worse); with the comma it is heard exactly but has a ~0.2 s pause, so the owner's no-comma text stays. In the built mix and the vo stem Whisper
    hears it exactly: "Kakva su ovo slova, brate?". l1: of 7 spellings (ef / Ef / F / "ef," / tii / tí / tì / eff) Whisper always merges "ef ti" into
    "FT" / "Fti" / "F.T."; the F itself is always heard. "U ef ti ide ko ne dođe, ne javi…" kept (the most natural run). h2 with "ovo, Tir lista" came back
    "tirulista", so the period stays.
  - **c.shift 3.0 → 5.0** (episodes/tier.js: l1 `startAt` 4.16 so it ends at τ 2.84 exactly as v7's line 1 did; `c.shift = e(1) − 2.84`). Every line, cue,
    sfx, music stop, picture-clock value and the outro after line 1 is exactly 2.000 s later than in v7 (l2 7.96, l7 14.57–15.92, l21 39.42–40.47, cta 40.72–45.76,
    film end 46.357). The music's pre-roll follows the shift cue (2 s more of the lead-in bars).
- **Picture** (episodes/tier-picture.js). No toss, no pick-up: r6's `trm` prop, `kxAt`/`legAt` walk, `trmOn`/`trmK`/`trmGrip`, the tuck and the pk0–pk2 branch are gone.
  New `clipArm()` draws the clipper hand for both `opening()` and `shop()`: frame 0 Kenan at his own spot (KX, no steps all film) cutting at Haris's head with the
  clipper running; clipDie 1.12 (sound) → lowK 1.17–1.62 lowered to his side, blades down (v2's own "lowered for the phone" pose LOW, rotation 66 → 170, still in
  his hand); raise0 5.52 → raise1 6.02, while the shop is hidden inside the F clip, back up to Haris's head, so he comes out of the photo cutting (from raise1 on,
  the hand is v7's exactly: dn = 0). Free hand: reachP 1.70 (on "pazi") to the stack, liftP 2.04 (lift sound) the top polaroid up beside his head, face to us,
  1.8× (upP 2.64, held to putP 3.80), then r5's one move onto F, **slap 4.417 on the end of "ef"** (slap sound 4.45). PUT1 is now `c.slapF − 0.02` (was τ 0.32).
  `opening()` hands over to `shop()` at SPLIT = putP (was τ 0); the opening camera reaches v2's two-shot by SPLIT; "h2" added to shop()'s talk list so the head
  doesn't jump at the hand-over. Haris squints at the letters while he asks ("squint" → "weigh" → "smile").
  - Push-in 0.4 s after the slap (inF 4.82; v7 slap + 0.16) so the first bubble reads; outF 7.18, out by 7.78.
  - Bubbles: "Kakva su ovo / slova, brate?" (Haris); "Eh, pazi sad ovo. / Tier lista klijenata." (Kenan) until line 1; line 1 in two bubbles in sequence:
    "U F ti ide ko ne dođe," beside Kenan in the shop (4.13–5.17), then "ne javi, a sutra pita / jesi slobodan." on Kenan inside the F clip (new head `kenanF`,
    5.17–7.28). To keep that bubble off the F clip's wall clock (11:00 → 11:40, the beat), the clock moved right (x 40 → 240, `CKF`).
- **Sound**: removed the toss thud + tick (land), the pick-up tick (grabT) and the footsteps (steps0, steps1). Intro events now: clipper running 0–1.12,
  clipper off 1.15, polaroid lift 2.07, slap 4.45; then v7's (clock tick 5.48, DM buzz 6.23, …).
- npm run check: 0 errors, 1 warning (Craft "dead_stretch … 0.00–43.36 s", the canvas-drawn picture; not seen in r6's log). Mix −14 LUFS, −1.2 dBTP.
- arm-check (tools/arm-check.cjs): 0 flips; 0–8.8 s: no jumps; side changes only "through straight" (kR 1.57 lowering, kL 1.83, kL 4.90, kR 5.60 hidden raise).
- Stills every 0.1 s 0–8.8 s (snaps/r7/open/, phone-size sheets snaps/r7/open-sheet-{a,b,c}.jpg); crops snaps/r7/crop-clipper-a.jpg (0–1.6 s: the clipper on
  Haris's head, never across Kenan's face; switched off and lowered), crop-lift-a.jpg (1.7–3.2 s), crop-hold-slap-a.jpg (3.3–4.8 s: the photo face to us beside
  his head, nothing over it, onto F, slap). Pull-out 7.3–7.7 s: he is at Haris's head with the clipper, no pick-up.
- Whisper (local medium, bs, --free --whole): takes h1 "Kak vas ovo slova brate?", h2 "Eh, pazi sad ovo. Tir lista klijenata." (exact), l1 "U FT ide ko ne dođe,
  ne javi, a sutra pita jesi slobodan."; v8 mix 0–8.8 s "Kakva su ovo slova, brate? Ehh, pazi sad ovo, tir lista klijenata. U F.T. ide ko ne dođe, ne javi,
  a sutra pita jesi sloboda. Ovo je lično."; vo stem 0–8.8 s the same with "Eh" and "slobodan".
- Frame diff v8 vs v7 (ffmpeg psnr, v8 frame n vs v7 frame n − 60): different only up to v7 6.53 s / v8 8.53 s (the new opening, the F clip with the moved clock
  and the pull-out without the pick-up). From v7 6.57 s (v8 8.57) to the end: 1133 frames, max MSE 1.08, 1016 ≤ 0.5 (encoder noise), outro included.
  Audio (mix, v8 vs v7 − 2.0 s): corr 0.9994 on 8.6–39.2 s, 0.9995 on 39.2–46.3 s, ±0.00 dB.
- Pitfall: tools/transcribe.mjs writes its JSON next to the audio, so running it on assets/vo-takes/<id>.mp3 overwrote the edge word-boundary files h1/h2/l1.json;
  rebuilt them from words.json (words only, no "alignment" block; enough for edge-words.mjs). Transcribe copies in a temp folder next time.
- NOT heard by a human. Weakest points: Whisper hears the take h1 as "Kak vas" (the mix is heard right); "U ef ti" runs together ("FT") at TTS speed; the
  clipper hand goes back up while we are inside the F photo (not shown moving); the held photo still sits over the B/C labels (as v5–v7).

## Round 8 (owner, 2026-12-18, on v8)
- "00:37 the text in tooltip is moving as we read": a speech bubble's text drifts while it's on screen. Bubbles must stand still from pop-in to pop-out (whole film).
- "some screens look like they are moving when they should be still, like moving a few pixels": shots that should be still creep by a few px (camera drift / sub-pixel sway). Held shots and app screens must be dead still between deliberate camera moves.
- "putting down the F frame is slow": the move from holding the photo up to the F row must be quick and snappy.

### Round 8 results (v9 · `renders/v9.mp4`, 46.37 s file, film 46.357 s, 1391 frames; same length as v8)
- **Lines and music unchanged** (build: every line start/end identical to v8). The only sound change: the polaroid lift sound (cue liftP) moves with the
  later lift, 2.04 → 2.717 s. Mix v9 vs v8: bit-identical 0–1.9 s; corr 0.9996 on 3.3–46.3 s (−31 dB residual = the whole-mix loudness gain, as r5).
- **1. Bubbles dead still** (lib/engine2d.js `bubbleOne`). A bubble's shape (body, text, tail tip) is laid out ONCE from the speaker's head at its pop-in and
  never follows bob/breath/sway/drift again; the only thing that can move it is a deliberate camera move, which carries it as one rigid piece
  (offset = how far the same head point moved on screen). Per case:
  - Pop out before / in after the move (episodes/tier-picture.js): every push INTO a photo and pull OUT of it (v8 overlapped bubbles 0.1–0.35 s into the zooms):
    l1 "U F ti ide…" out at inF; "ne javi…" in at inF + 0.6 (was inF + 0.35, mid-zoom), out at outF; l2, l10, l12, l15 in at out* + 0.6; l3, l8, l11, l14
    "D./C./A./S." out at in*; l4 (Faruk) and l9 "Ovako." out at out*. l17 "Zato S ima svoju cijenu." is split around the 0.6 s push onto the phone
    (out at grab + 0.1, back in at grab + 0.7; riding it carried the bubble off the right edge). l17 "Posebni klijenti…" now ends at the hard cut to the
    bench (v8 hung on 1 frame past it). Line 20: v8 went phone → TWO (0.6 s) → TS (0.45 s) under "A ja? Jesam li S?" (riding = 180 px up and off the left
    edge); now ONE 0.4 s move phone → TS (putDown + 0.05) and the bubble pops in after it (38.40, 0.33 s after the voice starts), still through line 21.
  - Rides rigidly (short eased moves): "Malo." / "Ovako." on Edin's 1.0 s push onto his phone inside clip C (3 / 23 frames); "Pa to sam…" and "S šuti."
    on the 0.5 s push TS → TWO (2 / 5 frames; "S šuti." top 430 → 470 so it ends at 431 ≥ 420).
  - Check (headless, every frame of every camera-still stretch, 1142 frames): 23 of 24 bubbles 0 px changed inside their body frame to frame after
    the pop and 0 box moves (the 2 px on "D bar plati dvojicu." = the body's rounded corner at the 8 px inset, Dino's hand behind it; "Sad si možda B." changes
    only under the outro glass fading in at 40.72); only "Malo."/"Ovako." move, during Edin's push. All tops ≥ 420 (min 420, "ne javi…").
- **2. No creeping** (episodes/tier-picture.js). Removed: the idle camera drift `W.drift(C, t, 0.3)` (±2.4 / ±1.5 units, i.e. ~±5 / ±3 px) in mainC and in the
  opening; the slow creep inside every shop shot (shotAt mixed A → B over the whole shot, e.g. TS 2.0 → 2.04, APP 2.6 → 2.62, WIDE 1.95 → 1.92); the opening's
  3.8 s glide OPEN → TS0 (it now holds TS0 = v2's tier two-shot from frame 0); the clip cameras' slow pushes (F 1.9 → 2.0 over 2.6 s, D 2.0 → 2.14 over 3.2 s,
  C 2.35 → 2.45 over 1.5 s). Kept: the eased shot moves, the hard cuts, the photo push-ins/pull-outs, C's push onto Edin's phone, A's and S's pans. The phone
  in Kenan's hand lost its breath (±0.8) and sway (±0.4°): rock steady; the F photo held face to us lost its breath/sway (held2 = SHOW).
  - Frame diff (rendered mp4s, top band y 0–400, pixels changed > 12 levels per frame, mean / max; v8 → v9) over the camera-still stretches:
    opening 0–4.83 s 2333 / 4264 → 1 / 117; 7.80–9.10 1076 / 3481 → 1 / 22; bench 12.43–14.50 4851 / 5745 → 0 / 0; 14.50–15.40 6960 / 7950 → 1 / 20;
    15.40–16.33 4926 / 5503 → 0 / 0; 19.40–20.40 820 / 3431 → 2 / 16; 23.00–25.10 569 / 3353 → 1 / 31; 29.13–30.37 4364 / 6418 → 2 / 44;
    phone 30.97–33.83 698 / 2658 → 1 / 64; bench 33.83–34.90 5283 / 5969 → 0 / 0; phone + tooltip 34.90–38.00 877 / 2367 → 0 / 0; outro 41.93–46.37 0 → 0.
    (Unchanged by design: inside clips C, A, S the clip camera's own push/pans; F clip: the wall clock spinning.)
  - Exact (headless PNG, frame n vs n − 1, top band, any change): 0 px in every shop stretch except the bench shots (Tarik's / Dino's heads reach into
    the band: acting); the phone's screen 34.90–38.00: changes only from the app's own animations (scroll, tap dot, tooltip fade-in, sweep) and one
    raster switch at 37.10 (median 2 levels, integer shift 0); 37.4 → 37.9 s: 0 px.
- **3. The F put-down** (episodes/tier.js cues, tier-picture.js fPut / freeHand). putP = slapF − 0.30, the move ends at slapF − 0.02 (0.28 s, was 0.60 s),
  ease x²(1.6 − 0.6x) (accelerates into the row), a 6-unit press of the hand on impact (0.14 s) + the photo's existing bump; the slap (4.417) and its sound
  (4.45) unchanged. Hold face to camera 0.8 s (upP 3.317 → putP 4.117; v8 held 1.16 s), so reachP 1.70 → 2.377, liftP 2.04 → 2.717, upP 2.64 → 3.317.
  arm-check: 0 flips (whole film); 1.5–5.0 s no jumps over 20 units/frame; side changes only "through straight" (kL 2.50, kL 4.90).
- npm run check: 0 errors, 0 warnings. Stills every 0.1 s 1.5–5.0 s and 36.0–39.0 s in snaps/r8/s/ (sheets snaps/r8/open-a.jpg, open-b.jpg (3.9–5.0: the
  put-down 4.1 → 4.4), l19-sheet.jpg (37.5–39.0: the single move to TS, "A ja?" after it)); ride checks snaps/r8/ride-sheet.jpg (l17 out/in around the push, l21).
- NOT watched in motion by a human. Weakest points: "A ja? Jesam li S?" now appears 0.33 s after Haris starts it (no TWO shot under line 20 any more);
  "Zato S ima svoju cijenu." blinks out for 0.6 s during the push onto the phone; "U F ti ide ko ne dođe," leaves at the push-in while "ko ne dođe" is
  still being said, and "ne javi…" appears 0.6 s later (was 0.35 s, mid-zoom); "Ovako." rides Edin's 1.0 s push (rigid, but it moves); the lift sound moved.

## Owner round 9 (on v9, 2026-12-18)
Notes, verbatim: "00:13 the transition to guys talking bout list is weird bcs we outzoom then switch, we need to ditch one or replace with something, also on the scene after \"d bar plati dvojicu\" the guy smirking should say \"jesam reko\""
- 1. ~12.3–12.5 s: the pull-back out of the D photo lands, then a second zoom out to the wide (BRKO BARBER sign) and only then the hard cut to the bench. Orchestrator's pick (owner said "ditch one"): drop the extra zoom-out to the wide; the pull-back lands on the tier shot and the film cuts straight to the bench on Tarik's line.
- 2. New line 7b, Dino (the smirker, on the "eto" bench shot after line 7): "Jesam reko." Bubble = the same words. Free edge-tts, Dino's voice. Everything after shifts by the take's length.

### Owner round 9 results (v10 · `renders/v10.mp4`, 47.17 s file, film 47.157 s, 1415 frames; v9 was 46.357 s / 1391)
- **1. The D pull-back → bench cut** (episodes/tier-picture.js). New camera `TT = cam(-165, 380, 2.9)` (the KLIJENTI list + Kenan head to feet, the chair edge),
  set in the shot list at c.outD, while the D clip fills the frame (hideMain), so the switch is never seen. The pull-back (outD 11.79 → 12.39, 0.6 s,
  unchanged) now lands on TT instead of TS (the whole shop + BRKO BARBER sign); the zoom's slow tail that read as "a second zoom out to the wide"
  is gone. Hard cut to the bench unchanged at outD + 0.62 = 12.41 s (Tarik's "D je gore od F!" voice 12.04, bubble 12.41). No other move added.
  v10 frames 0–11.75 s identical to v9 (353 frames, max MSE 0.37). The BRKO BARBER sign still peeks in at the top-right corner of TT (half cut).
- **2. Line 7b** Dino "Jesam reko." (free edge-tts, line 6's voice: hr-HR-SreckoNeural +10 % −14 Hz, db −3, pan −0.25; tools/edge-takes.mjs l7b,
  words.json via tools/edge-words.mjs l7b). Film **15.98–16.61** (gap 0.06 after Kenan's "dvojicu", 15.92). Not on the smirk itself (smirk lands ~15.52):
  starting there would talk over "dvojicu"; it comes 0.46 s later, while Dino still holds the smirk + "eto!" hand.
  - Bubble "Jesam reko." (dino, cx 600, top 440 = "Nema šanse."'s) 15.95 → the cut. Rendered check (crop around it, 16.0–17.1 s): pop-in, then 0 px
    changed per frame. Bench top band 12.45–13.5 s: 0 px (no creep).
  - Bench shot 0.8 s longer: l8 `startAt` 16.94 (v9 16.14 + 0.8); cues after line 7 hang off A = s(8) − 0.22 (was e(7)): etoOut 17.123 (v9 16.323),
    slapC 17.243. Dead stop unchanged (stopA 14.53, backA 16.04). The eto / slump / smirk now release over the 0.2 s before the cut (ETOEND =
    the seam, same frame logic as v9's c.eto + 0.95), so they hold through the whole line. Dino's head gets the same talk bob as on line 6.
    Kenan's "C." starts 16.94 under the bench (as in v9, 0.18 s before the cut); after Dino ends: 0.33 s to "C.", 0.51 s to the cut.
  - Picture clock: r4 (+R4 for v4 values) now applies from the seam (etoOut) on, not from line 7's end, so line 7b's stretch runs on the film clock.
    Side effect: l8's start (used only for Kenan's talk bob / mood) is no longer 0.2 s late on the picture clock.
  - Everything after line 7b is exactly +0.8 s: l8 16.94 … l21 40.22–41.27, cta 41.52–46.56, outro cta cue 41.507, film end 47.157. The music's track
    itself is not shifted (it resumes at backA 16.04 as before), so from there on the bars sit 0.8 s (~1.9 beats at 140 BPM) differently against
    the lines and slaps; stopB/stopC follow their cues.
- npm run check: 0 errors, 1 warning (the known Craft "dead_stretch" on the canvas picture). Mix −14 LUFS, −1.4 dBTP. arm-check: 0 flips (1415 frames);
  the jumps listed are the existing quick slap / stand moves (none 15–17.2 s).
- Whisper (local medium, bs, --free --whole): take l7b (padded with 1 s silence) "Jesem reko."; the built vo stem 14.4–17.0 s "Debar plati dvojicu.
  Jesam reko." (exact).
- Frame diff v10 vs v9 (+0.8 s, 17.2–47.1 s): same events and layouts, but not pixel-identical (max MSE 235; inside clips C/A ~100): the picture clock
  after the seam is 0.8 s further on, so idle sway / breathing phases differ (the cues match). Audio before 15.9 s identical (corr 1.0); after,
  corr 0.97 (the music isn't shifted, see above), level ±0.01 dB.
- Sheets: snaps/r9/v9-cut-sheet.jpg, v9-cut-frames.jpg (before), v10-cut-frames.jpg (11.75–12.5 every frame), v10-l7b-sheet.jpg (15.3–17.3 at 10 fps),
  v10-outro-end.jpg (44.9–47.2), l7b-crop.jpg; headless trial framings try1–try4.jpg.
- NOT heard by a human. Weak spots: the take alone is heard "Jesem" (fine in context); 7b starts ~0.46 s after the smirk lands, not on it; the TT
  landing still shows a sliver of the BRKO BARBER sign; the music now runs 0.8 s offset against everything after line 7b.

## Owner round 9b (on v10, 2026-12-18)
"well you didnt fix the cut like you said, still it zooms out to shop, then insta clicks to the guys on bench"
- The "outzoom" he means is the pull-back out of the D photo itself (11.79–12.39), not only the extra zoom to the wide. Fix: no pull-back after the D clip; hard cut from inside the D clip straight to the bench. Orchestrator misread the note in round 9.

## Owner round 9b (on v10, 2026-12-18)
Owner: "you didnt fix the cut like you said, still it zooms out to shop, then insta clicks to the guys on bench". The zoom-out was the D photo pull-back itself.

### Round 9b results (v11 · `renders/v11.mp4`, 47.17 s file, film 47.157 s; same length as v10)
- No pull-back out of the D photo. New cue `c.cutD = s(5) − 0.04` = **12.00 s** (episodes/tier.js; Tarik's voice 12.04). The D clip stays full frame
  (Faruk in the door, the boy on the chair) until cutD, then a hard cut to the bench (shot list: BENCH at c.cutD, was outD + 0.62 = 12.41).
  CL's D entry is flagged hard (`shot()`: no out-move, gone at cutD). The D polaroid stays stuck on the board for the later shots (unchanged).
- Round 9's tighter tier shot TT (and its shot-list entry) is removed: unused now.
- Unchanged: Faruk's bubble out at outD 11.79; Tarik's bubble "D je gore od F!" still pops at 12.41 (its old cue outD + MV + 0.02), 0.41 s after the cut;
  line 7b and all timings after the cut.
- npm run check: 0 errors, 1 warning (the known dead_stretch). Every-frame sheet 11.5–12.8 s: snaps/r9/v11-cut-every-frame.jpg: D clip frames up to
  11.97, bench from 12.00, no zoom frames between. Frame diff v11 vs v10: 0–11.79 s max MSE 0.37, 12.45–47.15 s max MSE 0.87 (encoder noise).
- NOT watched in motion by a human. Weak spot: Tarik's bubble arrives 0.41 s after the cut (and his voice); it could move to the cut if wanted.

## Owner round 10 (on v11, 2026-12-18)
"remove laugh from outro, then its ok, also yes fix \"d je gore od f\" bcs it appears to late / generate voices after those"
- Remove the bench laugh (sound + laughing) from the outro. With that the picture is OK.
- Tarik's "D je gore od F!" bubble pops in on the cut to the bench (was 0.41 s after).
- Then: generate the voices (which voice source: asked the owner).

### Round 10 results (v12 · `renders/v12.mp4`, 47.17 s file, film 47.157 s; same length as v11; voices untouched)
- **Laugh**: kept on "B." but cut at the outro: sfx `["laugh", …, "cta"]` (build maxDur = until cue cta, 0.12 s fade). Laugh 41.127 → fades out
  41.50–41.617 (cta = the glass, 41.617; Kenan's cta voice starts 41.517, so the last ~0.1 s of the fade sits under its first syllable). fx stem
  (assets/audio/fx.wav, astats): 41.13–41.45 RMS −29.8 dB / peak −9.9; 41.45–41.617 RMS −36.8 / peak −25.2 (the fade); **41.65–47.16 RMS −140.6 dB,
  peak −90.3 (silent)**. Mix v12 − v11: 41.617–42.7 diff −30.3 dB (the removed laugh tail), before 41.45 identical.
- Picture: the bench laugh (bob, lean, look, "happy" faces) eases out over the 0.15 s before cta and is off from cta (Tarik back to "weigh", Dino "dry").
  The bench isn't in frame in TS or the outro's WIDE, so this changes no rendered pixel; Haris has no laughing pose (he stares at the mirror).
- **Tarik's bubble** "D je gore od F!" pops in on the cut, c.cutD 12.00 (was 12.41). Sheet snaps/r9/v12-cut.jpg (11.9–12.23, every frame): D clip to 11.97,
  bench + bubble popping at 12.00.
- npm run check: 0 errors, 1 warning (the known dead_stretch). Frame diff v12 vs v11: 0–11.99 s max MSE 0.37; 12.45–47.15 s only 12.45/12.48 differ (v11's
  late bubble pop), the rest ≤ 1 (the outro included). Sheets: snaps/r9/v12-laugh-outro.jpg (41.0–42.2), snaps/r9/v12-outro.jpg (41.6–47.2).
- NOT heard by a human. The laugh is now 0.49 s with a 0.12 s fade (cut short, not the ~1 s fade the house rule asks for crowd sounds).

## Owner round 10 — ElevenLabs voices (v13)
Owner: "generate voices"; asked which source, he picked ElevenLabs TTS. Every role moves from the edge-tts stand-ins to ElevenLabs eleven_v4 (never mixed).

### Results (v13 · `renders/v13.mp4`, 47.37 s file, film 47.346 s; v12 47.157 s, +0.19 s)
- **Calls: 6, one per character, 1056 characters, 0 retries, no quota error** (tools/eleven-v4.mjs, prompts in assets/vo-takes/raw/prompts.json,
  raw takes assets/vo-takes/raw/<who>-all.mp3; stability 0.5, speed 1.05, blank line between lines, a light tag per line). Quota not readable by
  this key (401 user_read); 30-day usage before the batch 42,087 credits.
  | call | voice | chars | lines |
  |---|---|---|---|
  | kenan-all | Ivan `jJ1MUnCKtrOI23TlUUHc` | 680 | h2 l1 l3 l7 l8 l11 l13 l14 l16 l17 l19 l21 cta |
  | haris-all | Davor `kpx2bGcCm6NK1UJ5jxMH` | 206 | h1 l2 l10 l12 l15 l20 |
  | tarik-all | Boris `ORj2QX1ZOw3xbwFO9F41` | 61 | l5 l18 |
  | dino-all | Dominik `5yVJCbHWDunWzfyT4PLW` | 44 | l6 l7b |
  | faruk-all | Slobodan `adxhr4Ei7ASJ3Cz7fxwX` | 44 | l4 |
  | edin-all | Luka `olecVpv03asgm9w2Vs6l` | 21 | l9 |
  Spoken spellings: "Tir lista", "U ef ti ide", letters "De / Ce / A! / Es / Be" (on the letter lines the tag comes after the letter: `De. [deadpan] Dovede…`),
  "minus dvadeset", plain "frizer", no comma before "brate". Tags: Kenan dry / deadpan / calm-firm (outro warm-firm); Haris curious, offended-guilty,
  sheepish, relieved, eager, hopeful; Tarik indignant-loud, offended; Dino dismissive, smug; Faruk casual-cheeky; Edin casual.
- **Cut** (tools/v4-cut.mjs, from ubaci-malog): one wav per line, cut in the pauses (0.18–0.4 s between lines). l15 "Pa, to sam ja!" is cut after "sam"
  (the j glide of "ja" starts 0.08 s later) = Kenan's "S šuti." cuts him off (l15's old edge `to: 0.5` removed). The edge takes are in
  assets/vo-takes/edge/ (words-edge-v12.json = their words.json). config.voice: ext wav, atempo Kenan 1.1 / Haris 1.14 / Tarik 1.12 / Dino 1.2 /
  Faruk 1.2 / Edin 1.1; voiceEq (the owner's cleanup EQ) on every line, as before.
- **Whisper large-v3 (free, local)**, whole takes / cut lines / the final MIX:
  | line | heard (mix) | note |
  |---|---|---|
  | h1 | Kakva su ovo slova, brate? | exact |
  | h2 | Eh, pazi sad ovo. Tir lista klijenata. | exact |
  | l1 | U Fti ide ko ne dođe, ne javi, a sutra pita jesi slobodan. | "U ef ti" (as edge) |
  | l2 | Ovo je lično. | exact |
  | l3 | D. Dovede dijete bez najave. | exact |
  | l4 | Može i mali kad smo već tu. | exact (flat "?") |
  | l5 | Dje gore od F. | "De je": spectrogram = d-closure, e, j glide (not "Đe") |
  | l6 | Nema šanse. | exact |
  | l7 | Dbar plati dvojicu. | exact |
  | l7b | Jesam rekao. | **doubt**: spectrogram = "re" + k-closure + one short weak vowel = "reko"; the "ko" is soft |
  | l8 | C. Samo malo skrati. | exact |
  | l9 | Malo, ovako. | exact |
  | l10 | Ja sam ti pokazao jednom. | exact (−26 LUFS raw, voiced, levelled) |
  | l11 | Ah! Kasni pet minuta, ali javi. | "al": one vowel before the j glide (Whisper normalises) |
  | l12 | To sam ja! | exact |
  | l13 | Ti ne javiš. | exact |
  | l14 | S. Dođe na vrijeme, plati, šuti i ostavi recenziju. | exact |
  | l15 | Pa to sam... | exact (cut) |
  | l16 | S. Šuti. | exact |
  | l17 | Zato Sima svoju cijenu. Posebni klijenti. Mirza, minus 20. | exact (digits) |
  | l18 | A mi ostali? | exact |
  | l19 | Svako šesto šišanje besplatno. Ko ne dođe, ne broji se. | exact |
  | l20 | A ja? Jesam li S? | exact |
  | l21 | Sad si možda B. | exact |
  | cta | Imaš li ti svoju listu klijenata? Napiši Frizeru komentar i dobiješ aplikaciju besplatno. | "frizer u"; raw take was heard "Freezeru"; spectrogram: no English r (F3 stays ~3.8 kHz) |
  No retry was needed: no wrong word, no wrong language, no cut-off, no whisper (spectrograms of every doubtful word and of the two quietest takes, l10 / l7b).
- **Words / cues**: large-v3 word starts on the cut lines were up to 0.6 s off; set from gaps + spectrogram in v4-cut.mjs `FIX` (l1 U/ef/ti/ide/ko,
  l3 Dovede, l11 Kasni, l14 plati/šuti/ostavi/recenziju, l17 klijenti/minus/dvadeset, l19 Ko/ne/dođe, l21 Be, cta Napiši/frizer/u/komentar/dobiješ) and
  `FIXEND` (l1 "ef" ends 0.48 s = the end of the f: the F slap).
- **Timing kept** (all via the existing cues, words.json): l1 startAt 4.35 so it still ends at 7.84 (c.shift stays 5.0); l8 startAt 16.96 (v12 16.94);
  gaps l2 0.1, l3 0.12, l5 0.08 (were 0.12 / 0.16 / 0.10) so the bench stretch fits before it.
  F slap 4.67 on the end of "ef" (line 4.35–7.84); hard cut to the bench + Tarik's bubble at cutD 12.058 (voice 12.10); dead stops: line 7 14.584–15.914,
  line 16 30.098–31.258, line 21 41.753–42.198; 7b 15.85 = 0.06 s after "dvojicu" (l7 ends 15.79); bubble "Jesam reko." to the cut 17.143;
  laugh 41.853 → cut at the glass 42.298 (fx stem 42.35–47.34: silent, −inf); outro cta 42.20–46.75, film end 47.346 = last word + 0.6, music
  tail fade over the last 1.0 s (tailFade unchanged).
  Line by line (film s): h1 0.03–1.43 · h2 1.63–4.12 · l1 4.35–7.84 · l2 7.94–8.80 · l3 8.92–10.63 · l4 10.33–12.02 · l5 12.10–13.53 · l6 13.57–14.48 ·
  l7 14.62–15.79 · l7b 15.85–16.73 · l8 16.96–18.41 · l9 18.11–19.16 · l10 19.32–20.92 · l11 21.12–23.10 · l12 23.42–24.18 · l13 24.28–25.08 ·
  l14 25.93–29.38 · l15 29.50–30.15 · l16 30.12–30.96 · l17 31.28–34.98 · l18 35.08–36.03 · l19 36.13–39.13 · l20 39.31–40.46 · l21 40.56–41.95 · cta 42.20–46.75.
- Mix: −14.1 LUFS, peak −1.8 dB. Voice over music min 11.2 dB (l6), fx closest under l3 (vo −18.9 / fx −24.6) and l1 (−25.1); the mix transcribes word-right.
- npm run check: 0 errors, 1 warning (the known dead_stretch).
- Sheets: snaps/r10/v13-open.jpg (0.5–5.2 s), snaps/r10/v13-cut12.jpg (11.80–12.40: D clip to 11.97/12.03, bench + bubble at 12.10),
  snaps/r10/v13-bench-15-17.jpg (14.7–17.2: "D bar plati dvojicu." → smirk + "Jesam reko." → C.), snaps/r10/v13-outro.jpg (41.7–47.3).
- **NOT heard by a human.** For the owner's ear: (1) Dino "Jesam reko." — soft "ko", Whisper hears "rekao"; (2) the outro "frizer" — Whisper
  heard "Freezeru" on the raw take, "Frizeru" on the mix; (3) Tarik "De je gore od ef!" runs "Deje" together (Whisper writes "Dje"); (4) Kenan's
  letter reads ("De." "Ce." "A!" "Es." "Be.") and whether he sounds dry enough; (5) Haris at atempo 1.14 / Dino and Faruk at 1.2 (the bench
  stretch had to fit before the C tier). The picture's idle sway phases moved with the new line times (all cues follow the voice).
