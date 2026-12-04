# Chairo — "Pljačka" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 20 · owner notes on v19 (2026-12-04) · → renders/v20

**Owner's notes on v19:** „this is nicer". But:
1. The punches in the brawl at the end teleport. Instead of a clean motion pushing the hand toward the face, the hand jumps between two places.
2. The guy in the back raising his hands in a loop (Emir cheering) has the same problem: no clean motion, his hands jump a bit.

(Committed through v19 as 253f636, without the big music previews/stems.)

**Built:** renders/v20.mp4 → renders/v20-final.mp4 → renders/v20-telegram.mp4 (1080×1920, crf 20). Handoff: handoffs/build-20.md. Only lib/world.js changed (the fight module + the onlookers), plus a QA script tools/qa/noglass.sh.

**Root cause.** The poses were continuous on paper but changed too fast, or switched outright, at a handful of moments. Six causes, in `fightAt` / `evPh` / `fighterState`:
1. **The strike was 0.09 s with an ease-OUT** (`eo`: full speed on its first frame), right after a dead stop in the chamber. At 30 fps, 75 % of the ≈ 50 cm path went in ONE frame: the fist jumped from the chamber to the face. This is the main „teleport".
2. **The elbow pole switched in one frame.** At the first frame of a punch's window the pole snapped from the guard's to the strike's (elbow flip ≈ 40 cm). The fist roll (palm) also switched at a2 > 0.3.
3. **A vector blend of the poles still flipped the elbow.** At a hook's end (fist across the body) the guard pole (elbow down) and the hook pole (elbow up) sit on opposite sides of the arm. Any blend passes through the arm's axis, and the IK elbow plane spun ≈ 110° in 2/120 s.
4. **After contact the fist rode the defender's head.** It was re-aimed at the head every frame, so when the head snapped away (2 frames) the fist was dragged 12–16 cm in one frame, then recoiled.
5. **The hit snaps rose in 0.06 s** (2 frames), so the whole upper body of the hit man moved ≈ 9 cm in one frame.
6. **The onlookers had two problems.** Dino's dryer swing (the guy in the back with the red dryer; he's in the close-up behind Haris too) was a sawtooth `(t·1.55) % 1` fed into an ease-out: from a standstill over his head to ≈ 27 cm/frame every 0.65 s. The hop was `|sin|` (a cusp).

**Fixes (choreography, cues and hit times unchanged):**
- **Brawl punches:**
  - wind-up 0.27 s (sio) overlaps a 0.16 s ease-in-out extension, so it's one move with no stop; recoil 0.28 s (sio).
  - Contact stays exactly on `c.brawl[k]`, so the SFX sync is untouched.
  - The window is derived from the phases (outside it, a1 = 0 / a3 = 1 = the guard).
- **Elbow = an angle round the current shoulder → hand axis** (0 = down), blended guard → strike. A hook's angle is forced to the punch's outer side, so the elbow always swings down → out → up. The frame degenerates only for a vertical arm (max |axis.y| in the brawl 0.82). The fist roll blends in and out.
- **The hand path bulges out round the shoulder** (0 at both ends of each phase), so it never passes through the joint.
- **The contact point is solved once at e.h.** The world is posed at e.h, cached, and the result is a pure function of e.h. Before contact the fist tracks the live head, which arrives exactly there; after contact it leaves from that point.
- **Brawl snaps rise over 0.1 s.** Every stagger and snap tail now fades to exactly 0 (0.9–1.4 s), so the event window's cut-off drops nothing.
- **Onlookers:**
  - Dino: θ = u − 0.55·cos u, sw = ½ − ½·cos θ. Same period, the chop takes ≈ 1/3 of the cycle, speed continuous across the seam.
  - Emir + Dino hop: sin² instead of |sin|.
- **The opening haymaker** (Haris → Kenan, 20.6–21.4) keeps its v19 timing, its strike (eo, 0.11 s) and its hit-stop. It shares the code, so it gets only three changes:
  - the pole/roll blend, as a plain vector blend (its poles never oppose)
  - the bulge round the shoulder
  - the frozen contact point

**Measured** (headless sampling of every arm joint of Kenan, Haris, Tarik, Emir and Dino via `__plRender`; jump flag = a frame > 2.5× both neighbours, or > 30 cm/frame at 30 fps / 7.5 cm at 120 fps):

| 21.6–30.7 s, max cm/frame elbow / hand / knuckles | v19 @30 | v20 @30 | v19 @120 | v20 @120 | flags v19 → v20 (30 / 120 fps) |
|---|---|---|---|---|---|
| Kenan | 53.5 / 54.7 / 58.6 | 24.5 / 24.2 / 24.9 | 47.3 / 18.0 / 19.5 | 6.3 / 6.2 / 6.3 | 69 → **0** / 97 → **0** |
| Haris | 41.8 / 27.4 / 30.6 | 10.6 / 14.6 / 16.2 | 41.9 / 11.6 / 13.3 | 3.0 / 3.7 / 4.2 | 29 → **0** / 43 → **0** |
| Tarik | 47.2 / 45.8 / 48.7 | 21.5 / 20.4 / 21.3 | 41.9 / 15.5 / 16.7 | 6.2 / 5.2 / 5.4 | 35 → **0** / 39 → **0** |
| Dino (dryer swing) | 24.3 / 33.0 / 36.0 | 11.2 / 15.4 / 17.4 | 8.1 / 10.0 / 10.9 | 2.9 / 3.9 / 4.4 | 17 → **0** / 91 → **0** |
| Emir (cheer) | 2.1 / 2.4 / 2.6 | 2.3 / 2.7 / 2.8 | 0.5 / 0.6 / 0.6 | 0.6 / 0.7 / 0.7 | 0 → 0 / 0 → 0 |

- The fastest brawl fist is now ≈ 24 cm/frame at peak extension, a real punch speed. The v19 elbow pops were 40–53 cm in one frame.
- **Opening punch (20.6–21.5, H0):**
  - v19 elbow pop at the window start: 42 cm → gone (the chamber move spreads over 21/29/15).
  - The fist no longer pops 24 cm on the hit-stop's resume (21.467).
  - The strike is unchanged at 48/37 cm (the owner-approved haymaker).
  - The hit-stop itself (world frozen 3 frames, then Kenan's head/body resumes ≈ 26 cm on) is unchanged: it's the intended freeze.
- `npm run check`: 0 errors, 0 warnings. Length 33.82 s.
- v20-final −14.1 LUFS / −1.9 dBTP; telegram −14.1 LUFS.
- **Audio PCM-identical to v19-final** (md5 match): the hits did not move.
- **fdiff vs v19-final (thr 0.3):** SAME 0–20.53 · DIFF 20.53–30.47 (the fight only; a few SAME frames inside it) · SAME 30.47–33.83.
- **Snapshots:**
  - snaps/r20a: no glass (tools/qa/noglass.sh), 30 fps from 22.1 to 30.5, 253 frames + contact sheets; crops in hookK/, crossH/, jabT/.
  - snaps/r20b: the render with the blur (24.95–25.65) and the opening punch (20.6–21.5).

**Not verified:**
- Not watched in motion at full speed. The check was numbers plus 30 fps sheets: the fists and Dino's dryer step evenly frame to frame on the sheets, but „does it now read as a clean punch" is a viewing call.
- Through the blur, the share phone covers the middle of the frame from 24.4 s, so most brawl detail is behind it anyway.
- The contact frames weren't re-checked from above for interpenetration. The contact point is the same as v19's (solved at e.h instead of tracked); the recoil path differs.
- Not watched in-app on a phone.

**Weakest moment:**
- **The opening haymaker's strike** still covers 48 cm in one frame (eo, 0.11 s), by design: the owner called it fine, and the hit-stop + camera kick sell it. If it now looks jumpy next to the smoother brawl, give it a 0.16 s ease-in-out like the others (`evPh`, the `e.big` branch).
- **Kenan's turn to Tarik** (0.25 s, ≈ 0.8 rad) is the fastest body move left (shoulders ≈ 6 cm/frame): smooth, but quick.

## Round 19 · owner notes on v18 (2026-12-04) · → renders/v19

**Owner's notes on v18:**
1. „Ovo je pljačka!" sounds muted. It isn't a strong hook: louder, or re-record with a stronger voice?
   - Orchestrator measurement: the v01 take is boxy, with 65 % of its energy at 300–1000 Hz and little 1–3 kHz presence (v07 has 52 % there).
   - On the mix the fx stem during v01 (−20.9 dB RMS) sits only ~3 dB under the voice (−18.2).
   - So: presence EQ + compression/saturation + level, and duck the fx/music under it. A stronger re-record prompt was offered as a backup.
2. At ~0:20 (after „Zakazano"): the robbers hit the barber, then the blur and the outro. Behind the blurred glass the robbers and Kenan keep fighting (boxing), with hit SFX going and visible in the background.

**Built:** renders/v19.mp4 → renders/v19-final.mp4 → renders/v19-telegram.mp4 (1080×1920, crf 20). Handoff: handoffs/build-19.md.
- **v01 shout chain** (tools/build.mjs `processLine`, config-driven per line: `vo[].fx = { eq, comp, drive, slap, gain, duck }`). v01: HP 90 · −3.5 dB @ 420 Hz · +4.5 dB @ 2.6 kHz · +3 dB shelf @ 8 kHz · comp thr −22 / 3.5:1 / 2 ms / 60 ms (worst −8.5 dB) · tanh drive 1.6 · +2.2 dB over its pre-chain level · ducks fx −6 dB / music −4 dB under it (15 ms / 80 ms). No slap/room (it sounded cleaner without). The door slam before it is untouched (the duck starts at the voice, 1.15 s). v07 measured not dull (1–3 kHz 55 %): untouched.
- **The punch** (world.js fight module, cues in config.js): the cut to the shop is `fightCut` = backCut (20.57). Close two-shot behind Haris's right shoulder. Haris steps in (`punchStep` 20.62), chambers a haymaker back (`punchWind` 20.91, whoosh), the hook lands on Kenan's jaw at `punchHit` **21.36** (= a t4k3 kick), 0.1 s hit-stop, camera kick + shake, Kenan's head snaps back/up. SFX punch-k1 + impact-bass-1 + punch-u3 layer. No blood.
- **The glass** comes down at `cta` = punchHit + 0.3 (21.66). The camera eases over 1.3 s to a wide on the brawl.
- **The brawl** behind the glass, 22.21 → 30.39 (15 exchanges, `config.fight.pattern` × `gaps`): Haris and Tarik vs Kenan, jabs, crosses, hooks, blocks, a slipped hook; Kenan swings back. Dino swings his red dryer as a club, Emir cheers with his up; two dryers lie on the floor, the clipper too. Senad cowers (scared pose, mostly behind the fighters).
- **Hits:** 8 varied hits (punch-k2..k4, punch-u6/u7/u9/u10/u12), 3 blocks (u1/u2/u4), a whoosh on the miss. They sit on their own bus, ducked −12 dB under any voice. The narrator lines also duck the music −3 dB / fx −4 dB (`vo[].fx.duck` on ctaL1–3).
- ctaL1 gap 3.66 → 4.75 (the punch needs the room). Share-video duration „0:34". Guard pose fixed (elbows down by the ribs, fists at shoulder height; before, the elbows stuck out and the forearms crossed the opponent's chest).
- **CC0 sources:** punch-u1..u12 = Freesound 259714 „Punch In The Face" by unfa, https://freesound.org/people/unfa/sounds/259714/ (CC0 1.0) · punch-k1..k4 = Freesound 503277 „Face Punch, Body Impact, 4x" by Kinoton, https://freesound.org/people/Kinoton/sounds/503277/ (CC0 1.0). Sliced one hit per file into assets/sfx/dl/, trimmed to the onset, peak −3 dBFS. (Also downloaded, unused, all CC0: 390462, 244513, 524956, 517744, 460509.)

**Measured:**
- length **33.82 s** (v18 32.88; ≤ 34) · v19-final **−14.1 LUFS / −1.9 dBTP** · telegram same · `npm run check` 0 errors / 0 warnings · screens unchanged (D/F end before the fight; no recapture).
- **v01 (1.15–2.46, stems):** voice over bed (music+fx) **+2.0 → +9.3 dB** · fx −23.1 → −29.7 · music −28.7 → −32.9 · band share 300–1k **50 → 25 %**, 2–4 kHz **28 → 48 %**, 6–12 kHz 0.4 → 0.9 % · voice stem −17.5 → −14.5 LUFS (other lines ≈ −18: +3.5 LU) · voice-bus limiter on v01 0.0 dB (worst on any line: v02 −0.5 dB). On the final mp4 the v01 window reads −13.0 → **−10.5 LUFS**.
- **Narrator over music+fx:** ctaL1 +10.3 dB · ctaL2 +9.4 dB (was +6.1 in v18) · ctaL3 +11.2 dB. The loudest hit under speech peaks −19 dBFS (25.25), most −25 to −35; the punch peaks −2.1 dBFS (no voice there).
- **Whisper `--free` on the final:** v01 „Ovo je pljačka." · ctaL1 „Znaš frezera koji te drži na sinu." · ctaL2 „Pošaljem u ovoj video." (the known stand-in mishearing, same on v18) · ctaL3 „Klijenti se mogu i sami zakazati."
- fdiff v18-final vs v19-final: SAME 0–20.57 s, DIFF 20.57–32.90.
- Snapshots: snaps/r19a (the punch, no glass), r19b/r19c (brawl contacts, no glass, with a top view), r19d (with the glass, 20.6–31.0), r19e (the render at 30 fps through the punch, 2 fps through the closer). The share sheet, the bubble, „Seen" and the big type stay where Round 17/18 put them.

**Not heard or verified:**
- Sound is measured, not listened to: whether v01 now sounds like a shout or just brighter/louder, and whether the hits read as punches at their ducked level.
- 3D contact checked at the hit frames from the camera and from above, not every frame: at contact the fists reach the guard/head zone without passing through the head, but in the wide the forearms still overlap the opponent's guard at times (reads as a clinch through the blur, not clean in a freeze-frame).
- Not watched in-app on a phone; how much of the brawl reads through the blur on a small screen is a judgement from snapshots.

**Weakest moment:** the brawl behind the glass. Through the blur it reads as „a fight going on", but the individual punches are small and soft. Senad is mostly hidden, and the crowd sometimes merges into one dark mass. The punch at 21.36 reads; it's short (0.79 s from the cut), so it could use 2–3 more frames of anticipation if the owner wants it bigger.

**Edit points:** v01 chain → `config.js vo[v01].fx` · ducks → `vo[].fx.duck`, `sfxSeq[...][4]` · punch timing → `config.js cues` (fightCut / punchStep / punchWind / punchHit / cta) · brawl choreography → `config.fight` · poses/camera → `lib/world.js` (fight module before camAt, `FCAM`).

## Round 18 · internal QA on v17 → renders/v18 (2026-12-04)

**QA note (orchestrator, on v17):** the heist type (OVO JE / PLJAČKA., NEĆEMO / PARE., HOĆEMO / FADE.) started at ≈ 235 px, under TikTok/Reels' „Following / For you" tabs (the same problem the owner flagged for the outro). Move it down so its top is ≥ ≈ 280 px; keep outline, font, size, slam-in; don't cover faces or the cash swat.

### Built → renders/v18.mp4 · **renders/v18-final.mp4** · Telegram: **renders/v18-telegram.mp4** (1080×1920, crf 20)
1. **index.html `#hook` top 200 → 270 px** (the only change; the type is laid out by CSS, not lib/film.js). Outline, shadow, font, size, slam-in, timing untouched.
   - Measured on the snapshots (cream fill rows): cap tops **303 px** (OVO JE) / **306 px** (NEĆEMO, HOĆEMO); only the Ć acute reaches 266 px. Block bottom **570 px** (v17 ≈ 500).
   - Faces stay clear: Haris's head starts ≈ 760 px (3.7 s), the masks' heads ≈ 645 px (4.9 / 5.3 s), Senad and the robber in the wide ≈ 840 px+; the cash swat is at ≈ 1350 px+. The type now sits on the ceiling/back wall in all three shots.
   - Checked on snaps/r18a/safezones.jpg (the r17b mock: top 250 px + bottom 400 px + right rail, green line at 280 px) over 1.75 / 2.1 / 2.4 / 3.7 / 4.9 / 5.3 s.

### Measured
- `npm run check`: **0 errors, 0 warnings**. Length 32.881 s (render 32.90).
- Final **−14.1 LUFS, true peak −2.0 dBTP**. Audio stream PCM-identical to v17-final (md5 match).
- **fdiff vs v17-final:** SAME 0.00–1.20 · DIFF 1.20–2.67 / 2.97–4.17 / 4.27–5.63 (only while a type block is up) · SAME 5.63–32.90.

### Not heard or verified
- Not watched on a phone in the TikTok/Reels app; the safe zone is the mock.

### Weakest moment
- The Ć acute on NEĆEMO / HOĆEMO reaches 266 px (its outline ≈ 259): just inside the mock's 250 px band edge, under the 280 line. Caps are clear.

### Edit points
- index.html `#hook` top (270).

## Round 17 · owner notes on v16 (2026-12-04) · → renders/v17

**Owner's notes on v16:**
1. Outro: at „Klijenti se mogu…" everything sits too high. The phone will overlap the TikTok/Reels top UI („For you" tabs), so bring it all down.
2. Line 3 becomes „Klijenti se mogu i sami zakazati." The new take is `snimak/tts/ctaL3.mp3` (from ~/Downloads/saamizakzati.mp3); the old one is kept as `ctaL3-v16.mp3`.
3. Make the background robbers louder on „Hoćemo fejd." Right now nobody can hear them.
4. The first header „OVO JE PLJAČKA" is hard to read against the ceiling lights. It needs an outline or something similar.

### Built → renders/v17.mp4 · **renders/v17-final.mp4** · Telegram: **renders/v17-telegram.mp4** (1080×1920, crf 20)
(A first pass with the crew at the old wide stagger is kept in renders/v17-draft1/: Whisper on its mix heard „Hoće me.", so it was not delivered.)
1. **The closer sits in the 9:16 safe zone** (lib/film.js share phone; the phone is 412×866 pt with its rim, centred on 540/960):
   - share sheet + chat: scale 1.5 → **1.38**, y 0 → **−40**: phone **322–1518 px** (v16: 311–1610, its bottom deep in the caption zone).
   - the push-in on „Seen" keeps its framing, offset by the same −40 (full-bleed: the bubble 258–985 px, „Seen" ≈ 1010 px).
   - line 3: scale 1.02 / y −420 → **0.92 / y −282**: phone **279–1077 px** (v16: 98–981, under the „For you" tabs).
   - ctaL3's type box starts at **1130** (was 1060) and ends by 400 px from the bottom: the two lines sit ≈ 1140–1320 px.
   - ctaL1 (centred, ≈ 890–1050) and the logo close (≈ 450–1220) were already inside; unchanged.
   - Checked on snaps/r17b/safezones.jpg (a mock of the top 250 px + bottom 400 px + the right rail over 2.1 / 22.6 / 23.9 / 25.9 / 28.8 / 32.5 s).
2. **New line 3 „Klijenti se mogu i sami zakazati."**: snimak/tts/ctaL3.mp3 (the old take + its Scribe json are ctaL3-v16.mp3 / ctaL3-v16.json).
   - Scribe (key from the repo-root .env): „Klijenti se mogu i sami zakazati." word for word (Klijenti 0.12 · se 0.60 · mogu 0.76 · i 1.12 · sami 1.32 · zakazati 1.76–2.46).
   - Trimmed by the build's −50 dBFS rule (file 0.097–2.585), vol 1.33 kept: **−18.1 LUFS** on the voice stem (ctaL1/ctaL2 −18.0).
   - `say:`, `ctaLines` (on screen, word by word) and NARACIJA.md updated. The take is 0.37 s longer, so the brand close moved one beat later (29.06 → 29.53) and the film is 32.88 s. The share bubble's duration „0:32" → „0:33".
3. **The crew on „Hoćemo fejd." is up** (config v03b/c/d, v03):
   - levels relative to Haris: v03b **−4.2 dB**, v03c / v03d **−5.3 dB** (v16: −21.6 / −23.5 / −23.5). vols 0.65 / 0.57 / 0.57, Haris v03 1.2 → **1.05**.
   - low-pass 3.8 / 3.2 / 3.5 kHz → **7 / 6 / 6.5 kHz**; pan −0.35 / +0.4 / 0 → **−0.5 / +0.55 / +0.1**.
   - **Delays 0.15 / 0.30 / 0.22 → 0.07 / 0.05 / 0.06 s.** At the new levels the wide stagger smeared the words (Whisper on the mix: „Hoće me.", „Hoćeš li mofit?"). Now each crew take's „fejd" lands 40–60 ms after Haris's and their „Hoćemo" 70–80 ms after his: still staggered, voices and pans differ, but they say it together.
   - The voice-bus limiter on v03: −0.1 dB for 26 ms (v16 ≈ −1.2; with Haris left at 1.2 it was −1.3 dB / 166 ms, hence 1.05). No pumping.
   - tools/build.mjs now prints the bus limiter's gain reduction per line (worst + time over 0.1 dB).
4. **Outline on the heist type** (index.html `#hook .ln`, all three blocks): `-webkit-text-stroke: 14px rgba(11,11,11,.9)` with `paint-order: stroke fill` (the stroke sits under the fill, so **7 px of dark outline** shows outside each glyph and the letters keep their weight), plus a wider soft shadow `0 0 44px rgba(0,0,0,.55)` over the existing two. Font, size, position and the slam-in are unchanged. Checked at 1.75 / 2.1 / 2.4 (the ceiling light bars behind OVO JE and PLJAČKA), 3.7, 4.9, 5.3 (snaps/r17a).

### Measured
- **Length:** 32.881 s (render 32.90). `npm run check`: **0 errors, 0 warnings**.
- **Loudness:** final **−14.1 LUFS, true peak −2.0 dBTP** (Telegram the same). Master limiter −0.3 dB at most.
- **Voice stem per line** (ebur128): v01 −17.5 · v02 −18.1 · **v03 moment (Haris + crew, 4.21–5.89) −16.9** · v05 −18.0 · v07 −17.5 · ctaL1 −18.0 · ctaL2 −18.0 · **ctaL3 −18.1 LUFS**.
- **Voice over music** (stems, speech blocks within 30 dB of the line's peak; a slightly different gate from v16's): v01 +8.4 · v02 +7.7 · **v03 +7.7** · v05 +6.5 · v07 +8.2 · ctaL1 +8.1 · ctaL2 +6.6 · **ctaL3 +8.1 dB**.
- **Line times:** unchanged up to ctaL2; ctaL3 26.39–28.87; brand 29.53 → end 32.88.
- **Whisper `--free` on renders/v17-final.mp4:**
  - v03 (4.1–6.0): **„Hoćemo vejt!"** (the voice stem alone: „Hoćemo fejt."). v16's mix gave „Hoćemo vidjet"; the f/v is Whisper under the music.
  - ctaL3 (26.2–29.1): **„Klijenti se mogu i sami zakazati."** word for word.
  - Crew variants tried (mix / stem): v16 stagger at −4…−6 dB „Hoće me." / „Hoćemo vidit!"; 0.11/0.12/0.08 „Hoći ćemo fejt!" / „Očin u fejdu."; v16 levels (0.1/0.08) „Hoćemo vejt!" / „Hoćemo fejt.". The chosen setting reads as well as v16's quiet crew did.
- **fdiff vs v16-final:** SAME 0.00–1.23 · DIFF 1.23–2.67 / 3.00–4.17 / 4.27–5.57 (the outlined type, only while a block is up) · SAME 5.57–23.33 · DIFF 23.33–32.17 (the closer: the phone poses, the new line, the later brand close) · SAME 32.17–32.43 (the logo hold; v17 runs 0.47 s longer).
- **Snapshots:** snaps/r17a (the hook), snaps/r17b (the closer + safezones.jpg).

### Not heard or verified
- **Nothing was listened to.** The crew level, the tighter stagger (does it read as a gang, or too much like a doubled voice?) and the new ctaL3 trim were set from analysis and Whisper only.
- Whisper writes „vejt" for „fejd" on the mix (as v16 wrote „vidjet"); Scribe on the takes is right.
- The phone at 0.92 on line 3 is smaller than v16's 1.02: the „Seen" inside it is no longer readable there (it was read at the push-in before).

### Weakest moment
- **The hook type's top line still sits in the top band**: OVO JE / NEĆEMO / HOĆEMO start at ≈ 235 px (`#hook` top 200), under where TikTok/Reels put „Following / For you" (snaps/r17b/safezones.jpg, first panel). Not in this round's brief (the owner flagged the closer), so not moved. If wanted: `#hook` top 200 → 270 (the block would end ≈ 570 px, still above the faces in the wide).
- The crew's 50–70 ms stagger is the compromise between „hear the gang" and „Whisper still reads the line"; by ear it may want 80–100 ms on one layer.

### Edit points
- Closer poses: lib/film.js `SC0` / `Y0` (share sheet), `SC3` / `Y3` (line 3), `#cc .cc-say.low` top.
- Crew: config v03b/c/d `delay` / `vol` / `pan` / `lp`; v03 `vol`.
- Outline: index.html `#hook .ln` stroke width (2 × the visible outline) and the third shadow.

## Round 16 · ElevenLabs takes → renders/v16 (2026-12-04)

**Task:** swap the edge-tts stand-ins for the owner's final ElevenLabs v3 takes (`snimak/tts/`: v01, v02, v03, v03b, v03c, v03d, v05, v06, v07, v08, ctaL1–3). No picture changes were asked for. Everything that moved, moved because the voice did.

### Built → renders/v16.mp4 · **renders/v16-final.mp4** · Telegram: **renders/v16-telegram.mp4** (1080×1920, crf 20)
1. **Recording mode.** config.js `voice: { provider: "recording", lines: "snimak/tts/{id}.mp3" }`. The edge-tts line stays commented above it to go back.
   - Every take was transcribed with Scribe (`node tools/transcribe.mjs snimak/tts/<id>.mp3`, the key from the repo-root .env) → `snimak/tts/<id>.json`.
   - `say:` now holds the real spellings. The stand-in respellings are gone: „pljaćka" → „pljačka", „sinu" → „seenu" (v05, ctaL1), „Pošalji, mu" → „Pošalji mu", the crew's „fejt" → „fejd". On screen it still reads PLJAČKA. / „…na seenu?" / „Klijenti se mogu zakazati sami." (from `hook` / `ctaLines`, never from `say`).
   - `shake` (the stand-in's fake tremble) is TTS-only. The recording path ignores it: Senad's trembling is now the take's own.
2. **The v03 crew in recording mode** (tools/build.mjs `fileLine`). A line with `with` is laid under that line at `delay` with its own `vol` / `pan` / `lp` and does not move the clock. `vol` / `pan` / `lp` are now honoured for every recorded line.
   - v03b +0.15 s, vol 0.10, pan −0.35, lp 3800
   - v03c +0.30 s, vol 0.08, pan +0.4, lp 3200
   - **v03d (new)** +0.22 s, vol 0.08, pan 0, lp 3500
3. **Trims** (the build trims each file at −50 dBFS with a 15 ms head and 60 ms tail; `from` / `to` added where a take has a long decay or a non-word intro):
   - v01 `to: 1.3`: it starts at file 0.049, so „Ovo" is instant (≈ 15 ms of air before it).
   - v02 `to: 1.26`, v03 `to: 1.38`, v05 `to: 2.42` cut the decays.
   - **v08 `from: 1.55`**: the take opens with ≈ 1.5 s of whimpering (0.02–0.48, two blips, a sob at 1.0–1.46) before „Pa". Kept, it put the film at 35.7 s. Cut, Senad starts on „Pa… pa aplikacija…" (the stammer and its 0.5 s pause stay).
4. **Levelling.** Each line is levelled to the same speech RMS (as before), then `vol` evens the loudness out on the voice stem: ≈ −18.0 LUFS each, v01 / v07 (the shouts) −17.5.
   - New: a look-ahead **voice-bus peak limiter** (−1.5 dBFS, 5 ms look-ahead, 60 ms release; `Z.voPeak`). v02's „pare" and v03's „Hoćemo" peaked over 0 dBFS after levelling. Worst gain reduction 1.2 dB.
   - vols: v02 1.19 · v03 1.2 · v05 1.08 · v06 1.15 · v07 0.94 · v08 1.11 · ctaL1 1.32 · ctaL2 1.4 · ctaL3 1.33 (v01 1.0).
5. **The cut-off + the music switch** (config v06 gap, cues).
   - v06 `cutAt` is unchanged (`zakazao`, 0.14 s, 30 ms fade). On the real take „zakazao" starts at file 2.46, and its „k" closure is the dip at 2.56–2.60. The cut at 2.60 leaves „za-" plus the closure, and the fade ends as the „k" would burst.
   - v07 `gap −0.08`: Haris's „Š" (audible from file 0.08) overlaps Senad's last ≈ 50 ms.
   - **`gunHit` = L.w("v07", "Šta") − 0.09.** Scribe puts „Šta" at 0.22 s, but its „Š" is loud from ≈ 0.13 (10 ms RMS: −50 dB at 0.06, −31 at 0.14; „t" closure 0.26–0.36). The dryers, cocks, rack and switch land on the loud „Š".
   - **The music switch.** The real lines are longer, so v15's placement (beat 3 at 12.516) was impossible: Senad alone is 2.4 s.
     - With the old gaps „Šta" fell at 13.89, after the Brazilian track's 1-bar break (film 13.44): the break would have been heard under Senad.
     - Re-placed: v02 gap 0.32 → 0.25 and v03 `to` pull the masks one beat earlier (5.63, as v15), v05 gap 2.6 → 2.21 keeps v05 at masks[3] + 0.69 (as v15), and v06 gap 1.546 → 0.97.
     - Now „Šta" = gunHit = **13.427** = file 27.727 of track 1. That is the bar line its break starts on (27.735–27.74), so the switch cuts 8–13 ms before the break, **on a bar line** (v15 was on beat 3). Track 2 still starts from its first hit.
6. **Type holds** (check `line_unread` on the real timing).
   - The real „pare" comes late (3.51), so PARE. was up for only 0.20 s. `crewCut = max(near(L.s(v03) − 0.3), up(pare + 0.45))` = 4.22: PARE. now holds ≈ 0.6 s, and the cut to the crew lands on Hoćemo's first breath.
   - `typeOut = up(L.e(v03) + 0.1)` = the first mask: FADE. now holds 4.87 → 5.43, leaving in the last 0.2 s (was 0.23 s).
7. The share bubble's duration „0:31" → „0:32" (the film is 32.4 s). The phone screens were recaptured (`node tools/capture-screens.mjs`: D and F were stale with the new cues).

### Measured
- **Length:** 32.413 s (render 32.43). `npm run check`: **0 errors, 0 warnings**.
- **Loudness:** final.mjs **−14.2 LUFS, true peak −2.1 dBTP** (Telegram file the same). Master limiter −0.3 dB at most.
- **Voices over music** (stems, speech frames): v01 +9.2 · v02 +9.3 · v03 +9.6 · v05 +7.4 · v06 +9.1 · v07 +8.8 · v08 +9.3 · ctaL1 +8.6 · ctaL2 +7.1 · ctaL3 +8.9 dB. Before the re-level ctaL2 was only +4.2.
- **Line times** (film):
  - v01 1.15–2.46 · v02 2.71–3.91 · v03 4.21–5.50 (crew to 5.89)
  - v05 7.71–10.05
  - v06 11.02–13.43 · v07 13.35–15.13 · v08 15.35–17.26
  - ctaL1 20.92–23.32 · ctaL2 23.57–25.09 · ctaL3 26.39–28.50
- **Cues:**
  - hook: counterCut 2.81 · crewCut 4.22
  - masks 5.63 / 6.09 / 6.56 / 7.03 · gasp 7.33 · clatter 7.93 · harisCut 7.60
  - phone: shove 8.81 · scroll 9.13–9.68 · „Seen" 9.71 · Kenan 10.33 · gulp 10.53 · Senad 10.93
  - guns: guns cut 13.22 (Senad's „za-" 13.29) · **„Šta" + dryers + switch 13.427**
  - Senad back 15.25 · POV 17.21 · taps 17.51 / 17.85 / 18.47 / 19.07 · Zakazano 19.27
  - CTA: glass 20.57 · share 23.32 · tap 24.23 · „Seen" 25.62
  - brand 29.06 → end 32.41
- **Scribe on the raw takes:** all match the script, allowing for the spellings:
  - v01 „Ovo je pljačka!" · v02 „Nećemo pare." · v03 „Hoćemo Fejd."
  - v03c / v03d „Hoćemo fade." · **v03b „Hoće na feat."** (the muttered crew layer, slurred; a 0.10-vol layer, so fine)
  - v05 „…na sinu." (= seenu) · v06 „J-ja, ja sam se zakazao." · v07 „Šta si se zakazao?" · v08 „Pa, pa aplikacija."
  - ctaL1 „…na sinu?" · ctaL2 „Pošalji mu ovaj video." · ctaL3 „Klijenti se mogu zakazati sami."
- **Whisper `--free` on segments of renders/v16-final.mp4:**
  - v01 „Ovo je pljačka!" ✓
  - v02 „Mećemo pare." (N → M, a Whisper miss under the music)
  - **v03 „Hoćemo vidjet."** On the voice stem alone: „Hoćemo fejt."; on the raw take: „Hoćemo fejda!". The music + crew layers blur „fejd" for Whisper.
  - v05 „Mjesec dana nas držiš na sinu." ✓ (= seenu, as with every stand-in)
  - v06 „Ja... ja sam se zakla..." ✓ (cut off)
  - v07 „Za šta si se zakazao?" ✓ (the „Za" is Senad's cut „za-" at the segment's head: the overlap works)
  - v08 „Pa, pa aplikacija!" ✓
  - ctaL1 „Znaš frizera koji te drži na sino." ✓
  - **ctaL2 „i pošaljem u ovaj video."** On the voice stem alone: „Posaljem u ovaj video!". Scribe hears „Pošalji mu". Whisper's mu / u homophone; the stand-ins had the same problem.
  - ctaL3 „Klienti se mogu zakazati sami." ✓
- **Snapshots** snaps/r16a (1.75–10.6), r16b (11.6–20.8), r16c (21.6–32.3). Checked:
  - the type: OVO JE PLJAČKA. / NEĆEMO PARE. / HOĆEMO FADE.
  - mask 1, Haris, the shove, „Seen 23:47", Kenan's gulp + sweat
  - Senad hand up, the guns cut (13.25) and the four on him (13.5)
  - „aplikacija" with the phone out, the POV taps, „Zakazano · u petak u 20:00"
  - the CTA: „Znaš frizera koji te drži na seenu?" word by word → share sheet → chat → „Seen" → „Klijenti se mogu zakazati sami." → the logo close
  - The on-screen words are exactly the spoken ones.

### Not heard or verified
- **Nothing was listened to.** Every placement was made from analysis only:
  - the trims and their transitions (v08 now opens on „Pa" with no whimper)
  - the cut-off on the real „za-"
  - the switch on the bar line
  - the level balance
  - the crew under v03 (incl. v03d)
- The ctaL2 „Pošalji mu" vs Whisper's „pošaljem u" needs one ear: Scribe says „mu".
- v03 „fejd" in the mix: Whisper writes „vidjet" with the music under it. Clean on the stem.
- Scribe's word starts after a silence sit 0.07–0.12 s late against the waveform (v02 „Nećemo" voiced from file 0.28, Scribe 0.40; v07 „Šta" fixed with −0.09). The big-type slam on NEĆEMO may trail its voice by ≈ 3 frames. Not corrected.
- Mouths follow the Scribe letter times of the real takes (world.js `talk`), checked on stills only.

### Weakest moment
- **Senad's v06 is 2.4 s** (v15: 1.07). The take has a ≈ 0.9 s shaky pause between „J-ja" and „ja", so the guns come 1.1 s later in his line than in v15, and the scene between Kenan's gulp and the guns is the slowest stretch now. If it drags: tighten that pause in the take (re-generate, or an edit cut at ≈ file 1.2–1.6) and pull v06's gap back. The switch then needs re-placing: the next earlier landmark is the bar line at film 11.59.
- **v08 lost its whimper** (`from: 1.55`). To get the sob before „Pa" back: `from: 0.98` (+0.57 s, film ≈ 33.0 s).
- The crew cut now lands on Hoćemo's first breath (4.22) rather than ≈ 0.25 s before it.

### Edit points
- Takes: `snimak/tts/<id>.mp3` + `.json`; per line `from` / `to` / `vol` / `gap`, `cutAt`; `Z.voPeak` (the voice-bus ceiling).
- Crew: v03b / c / d `delay` / `vol` / `pan` / `lp`.
- Switch: v06 `gap` (puts „Šta" on 13.427); `gunHit`'s −0.09 offset.
- Type holds: cues `crewCut`, `typeOut`.

## Round 15 · owner notes on v14 (2026-12-03) · → renders/v15

**Owner's notes on v14:**
1. Remove the THCF sound.
2. The guns come in mid-talk, but Haris's „Šta si se zakazao?!" must come AT THE SAME TIME: they cut Senad off while he's talking, interrupting him.
3. The notification scene is faster but now hard to understand. Worse, it doesn't look connected, and you can't receive notifications retroactively, so it's off. It needs a rework.
   → **Picked (option A of three):** Haris shoves HIS phone at Kenan/the camera. It shows their chat with Kenan, and he flick-scrolls through a month of his own unanswered messages (1. okt „Brate imaš termin?" … 22. okt „Zadnji put pitam."), landing on the last one with a grey „Seen 23:47". Then Kenan's guilty face, a gulp.
4. Music: start the film with `04-brazilian-phonk` (am-phonk-brazilian). Before that track changes beat (its drop / beat change), switch to the START of `03-phonk` (DJ HU15051 „t4k3 d0p3") and finish with it.
5. Guns on Senad: a bit more zoomed out, so we see the robbers a bit more from behind. Right now it loses immersion.

### Built → renders/v15.mp4 · **renders/v15-final.mp4** · Telegram: **renders/v15-telegram.mp4** (1080×1920, crf 20)
(An earlier v15 pass, never delivered, is kept in renders/v15-draft1/: same timing, before the gulp, guns-drift and „Seen"-push fixes.)
1. **THCF out.** `stings: []` and the bed's `music.cuts` under it are gone; assets/sfx/thcf-feat-cut.mp3 and source/sfx/ stay on disk. The cocks (cock-1/2/3) and Haris's rack are kept.
2. **The interruption** (config v06 `cutAt`, tools/build.mjs).
   - Senad's take is cut 0.14 s into „zakazao" (his „za-") with a 30 ms fade: his audio ends 12.54. New `cutAt: { word, after, fade }` on a vo line works in the edge-tts AND the per-file recording branch, so the ElevenLabs take will be cut the same way.
   - Haris's v07 starts at 12.46 (gap −0.08), his first word „Šta" at **12.516** (cue `gunHit`): he overlaps Senad's last 25 ms.
   - The four dryers snap within 0.15 s ending ON „Šta" (`gunSnaps` 12.37 / 12.42 / 12.47 / 12.52, each with its cock; Haris's rack on 12.52). The cut to the guns is at 12.31, as Senad's „za-" starts.
3. **The message scene, reworked (owner's pick A).**
   - No Kenan phone, no lock screen, no banners (Kenan's phone, his buzz and the pops are gone).
   - **8.72** (on „držiš"): from the Haris medium, his gloved left hand shoves HIS phone up out of his hoodie pocket at the lens (a 0.22 s thrust with a small overshoot, cloth + whoosh), and the camera pushes in. The screen is square to the camera at **≈ 60 % of the frame width** at real phone proportions, with his angry eye (soft, out of focus) over its top edge.
   - **On the phone** (lib/phones.js D): the chat „Kenan Barber 💈 · Aktivan prije 3 h" in the closer's generic dark DM look (header, composer; no Instagram/WhatsApp/Viber/iMessage branding).
     - HIS OWN outgoing bubbles (right, cream with ink text, 17 pt) with a date stamp over each: 1. okt „Brate imaš termin?" · 3. okt „Termin?" · 4. okt „Termin??" · 6. okt „Ima li šta subota?" · **8. okt „Halo?"** · 11. okt „Brate termin" / „Kenane" · **15. okt „Kenane??"** · 17. okt „Kenane brate" · 19. okt „???" · **22. okt „Zadnji put pitam."**
     - Nothing from Kenan. The extra texts are from the old `dm` thread.
   - **9.04–9.59**: his thumb flicks the chat from the top to the bottom: a short accelerating push, a fast glide with a vertical-only motion blur (the dates streak), and a small rubber-band settle. 469 pt of scroll.
   - Haris's fingertips now stop ON the phone's side edge (`makeGloveHold(…, edge)`), so no finger covers the right-aligned bubbles or „Seen".
   - **9.62**: „Seen 23:47" fades up under the last bubble.
     - The sound is the same dry tick as the closer's „Seen", plus a low impact.
     - The camera eases in onto the last bubble + „Seen" (0.32 s) and holds until **10.24** (≈ 0.6 s readable; „Seen" ≈ 30 px tall at 1080).
     - The text style is the closer's „Seen" (12.5 pt, weight 500, 50 % cream, right-aligned under the bubble).
   - **10.24–10.84**: a hard cut to Kenan's guilty face (close-up, slow push). Brows up and knitted, mouth pressed, eyes sliding away, a bead of sweat sliding down his temple.
     - The gulp at **10.44**: head bob down, eyes squeeze, body dips, with the swallow SFX.
     - Phone + gulp = **2.12 s** (8.72 → 10.84; v14's flood + Senad cut was 8.72 → 10.43).
   - Gulp SFX: CC0 1.0, Freesound 531755 „Gulp - Hard Swallow" (magnuswaker), HQ preview → assets/sfx/dl/gulp.mp3: https://freesound.org/people/magnuswaker/sounds/531755/
4. **Music** (config `music.segments`, a new two-track mode in tools/build.mjs).
   - Copied to source/music/am-phonk-brazilian-aura.mp3 and source/music/dj-hu15051-t4k3-d0p3.mp3.
   - **Track 1**, „Phonk Brazilian Aura", from 14.30 s: its drop lands on the door slam.
     - Grid analysis (spectral flux, best fit 130.0 BPM, beat 0.4616 s): bars at 14.81 + 1.846 k s in the file.
     - Its first beat change (the loop's 1-bar break: the kick drops out, −9…−15 dB) starts on the bar line at file **27.74** = film **13.44**.
   - **The switch at film 12.516** (file 26.82) is beat 3 of the last bar before that break. It is NOT a bar line: the bar lines nearby are 11.59 (Senad still stammering, no story hit) and 13.44 (the break itself).
     - I chose Haris's „Šta" (the dryers, the cocks + rack and the cut-off all land there).
     - The v06 gap (1.546) was set so „Šta" falls exactly on that beat.
   - **Track 2**, „t4k3 d0p3", from its START: 0.20 s, its first sample after 0.20 s of digital silence, so its opening hit IS the switch.
     - A hard cut with a 30 ms crossfade. It plays to the end; the last 1.5 s fade.
   - Levels: volume 0.17, track 2 gain 0.85 (it is ≈ 1.5 dB denser); the normal voice duck is kept.
   - **Credits** (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/; put them in the post caption):
     - "Phonk Brazilian Aura" by Alex Morgan, CC BY 4.0: https://freemusicarchive.org/music/alex-morgan/phonk-drift/phonk-brazilian-aura-short-loop/
     - "t4k3 d0p3" by DJ HU15051, CC BY 4.0: https://freemusicarchive.org/music/dj-hu15051/free-phonk/dj-hu15051-t4k3-d0p3/
     - Also in NARACIJA.md.
5. **Guns shot wider, from behind** (lib/world.js `GUNPOS`, `GUNCAM`; `GUNPOS2` and the „aplikacija" shot are unchanged).
   - The four stand in an open arc with the centre line free: Haris and Tarik front right / left, Emir and Dino further out at the sides.
   - The camera is behind them, 3/4 rear between Tarik's and Haris's shoulders, 2.2 m from Senad, fov 56.
     - Their backs, heads and gun arms fill the foreground.
     - All four barrels read side-on with nozzles on his face: red + white from the left, black + pink from the right.
     - Senad is small in the middle with both hands up; Kenan is behind at the right.
   - The snap-in is kept: a whip in from wider (0.4 m further back, to the side) landing with the last dryer, then the decaying shake.
   - While Haris barks there is now a slow sideways drift (14 cm) plus the creep, so the 1.4 s hold is never a still frame.

### Measured
- **Length, check:** 31.006 s (render 31.03, as v14). `npm run check`: 0 errors, 0 warnings.
- **Loudness:** final.mjs −14.1 LUFS, **true peak −1.8 dBTP** (v14 −0.7).
- **Voices over music** (stems, speech frames): v01 +7.0 · v02 +7.6 · v03 +9.2 · v05 +9.4 · v06 +9.1 · v07 +8.8 · v08 +10.4 · ctaL1–3 +9.5…+10.7 dB. At volume 0.2, v01 was only +5.6, hence 0.17.
- **Key times:**
  - shove 8.72 → phone at the lens 8.94
  - scroll 9.04–9.59
  - „Seen" 9.62, held to 10.24
  - Kenan 10.24, gulp 10.44
  - Senad 10.84 (speaks 11.47)
  - guns cut 12.31
  - Senad cut off 12.54
  - **„Šta" + dryers + music switch 12.516**
  - „aplikacija" 13.91, POV 15.44
- **Frame diff vs v14-final** (fdiff):
  - SAME 0.00–8.63.
  - DIFF from 8.63: the new scene. After it everything sits +0.22 s later than v14 (Senad's line moved), so the later shots differ by that shift.
  - SAME again 27.60–31.03: the brand close snaps to the same beat.
- **30 fps sheets of the final:**
  - renders/v15-sheet-phone-a.jpg (8.60–9.87)
  - renders/v15-sheet-phone-b.jpg (9.90–10.97)
  - renders/v15-sheet-guns.jpg (12.20–13.93)
  - Snapshots: snaps/r15a–r15e.
  - Checked: no clipping, no camera inside a body; the phone hand holds through the thrust; no finger on the read text; the dryers are on him in every frame of the guns shot.

### Not heard or verified
- **Nothing was listened to.** Set from analysis only:
  - the switch's feel (beat 3, not a bar line)
  - whether the 25 ms overlap + 30 ms fade read as „cut off"
  - the gulp level
  - the tick + impact on „Seen"
  - the busy volley at 12.37–12.52 (three cocks + rack within 0.15 s, on the music switch)
- Track 2's onset is the first loud sample after digital silence; whether that sample is its downbeat musically is unverified by ear.
- The scroll blur and the 2× capture: checked on stills only, not in real-time playback.
- Both FMA licences are as stated on the FMA pages (researcher's note: unknown artist on t4k3 d0p3).

### Weakest shot
- **The music switch is on beat 3, not a bar line.** If it sounds off, the fix is either to put „Šta" on 13.44 (≈ +0.9 s of dead air: rejected) or to cut on 11.59 under Senad's stammer (no story hit).
- **The shove's first frames (8.70–8.80):** the phone rises from the bottom edge at an angle, and for ~3 frames it is small and tilted before the camera catches up. It reads as motion, but it is the softest moment.
- **The guns shot:** Kenan's head sits right behind Haris's head at the top right for the first half (the drift separates them later). The robbers' bulky hoodie backs take ≈ half the frame.

### Edit points
- Interruption: config v06 `cutAt.after` (how much of „za-" is heard), v07 `gap`, cues `gunSnaps` / `gunsUp`.
- Music: config `music.segments` (in / at / gain), `xfade`, `volume`; the v06 gap keeps „Šta" on the beat.
- Phone: cues `dmCut` / `shoveUp` / `scrollA` / `scrollB` / `seenHit` / `gulpCut` / `gulp`; config `dm`; lib/phones.js D (STAMP / BUB rows, the blur); world.js `HAR_SH` (pose), `PH_CAM` / `PH_LAST` (camera), `GULP_CAM`, `SWEAT`.
- Guns: world.js `GUNPOS`, `GUNCAM` (p0, p1, creep, orbit, fov).

## Round 14 · internal QA on v13 → renders/v14 (2026-12-03)

**Orchestrator QA notes on v13** (no owner notes):
1. The phone turn fumble (≈ 15.30–15.62): after showing the screen to the robbers, the phone goes edge-on in spread fingers and is pulled to his chest; it reads as a broken hand. Prefer a hard cut to the POV from the „screen faces out" pose; keep the taps' timing.
2. Notification flood: (a) the first ≈ 0.1 s shows an unreadable banner while the phone still rises; (b) at the end (≈ 10.1) the overflowing stack runs over the lock-screen flashlight/camera buttons and the home bar; (c) banners overlap mid-animation (≈ 9.4: „Dino · prije 13 dana" squashed under „Dino · Brate termin").
3. Scrub 8.5–18.0 at 30 fps for any other 3D/UI problem.

### Built → renders/v14.mp4 · **renders/v14-final.mp4** · Telegram: **renders/v14-telegram.mp4** (1080×1920, crf 20)
1. **The turn is never seen** (lib/world.js, senadAt phone block). He holds the phone out to the four, screen out, for the whole „aplikacija" shot. The forearm roll now only *starts* in the shot's last 0.1 s (an eased start, a few degrees: the cut on the action). At `flowCam` (15.616, unchanged) the hard cut to his POV lands on the unchanged read pose: roll and pull-in jump to 1 there, unseen. No edge-on frame, no spread fingers, no pull to the chest. The POV, the thumb and all four taps are frame-identical to v13.
2. **Notifications** (config.js cues, lib/phones.js D):
   - (a) The phone rises in 0.15 s (`dmUp` = dmCut + 0.15, was 0.2). The first banner comes in at `dmUp` + 0.01 (8.884, was 8.824 mid-rise). The accelerating gaps are scaled ×0.934, so the last banner (9.734) and „Dolazimo." (9.934) stay where they were. The pops follow `dmMsgs` (they moved with the banners, 0–60 ms).
   - (b) The banners now live in a clip (`.nst`) that ends 112 pt above the screen bottom, over the flashlight/camera buttons, and fades out over its last 44 pt, as iOS lets the list run off under them. The buttons sit above it (z-index). No text touches the icons or the home bar.
   - (c) A new banner's opacity rises only from half its move, once the push has opened its slot. „Dolazimo." comes after a quicker last push (0.12 s), visible from +0.05 s. So two visible banners never overlap. Checked on every captured frame of the D screen (8.85–10.2).
3. **Scrub 8.5–18.0** (30 fps on the changed ranges, 6 fps on the rest, which is frame-identical to v13): no further 3D or UI problem found.

### Measured
- **Frame diff vs v13-final** (tools/qa/fdiff.py, 30 fps grey, thr 0.6):
  - SAME 0.00–8.73 (max 0.36)
  - DIFF 8.73–10.43 (the flood)
  - SAME 10.43–15.23 (max 0.47)
  - DIFF 15.23–15.63 (the held show pose, max 4.2)
  - SAME 15.63–31.03 (max 0.01)
- **Length and check:** 31.006 s (unchanged). `npm run check`: 0 errors, 0 warnings.
- **Audio:** the mix PCM (assets/audio/mix.wav) differs from a rebuild of v13's cues only at 8.74–10.66 (the moved pops); it is sample-identical from 10.66 on.
  - final.mjs: −14.1 LUFS, but **true peak −0.7 dBTP** (v13 −1.9).
  - The peak is the AAC encode at ≈ 12.2 (the THCF drop / rack, limited to −2.5 dBFS in the PCM in both versions). The native AAC encoder lands differently there this time. It is not a mix change, and it is under the −0.5 warning.
- **Sheets:**
  - renders/v14-sheet-turn.jpg (15.00–15.73, 30 fps)
  - renders/v14-sheet-notifications-a.jpg (8.70–9.67, 30 fps)
  - renders/v14-sheet-notifications-b.jpg (9.70–10.47, 30 fps)
  - renders/v14-sheet-scrub-10-18.jpg (10.4–17.9, 6 fps)

### Not heard or verified
- Nothing was listened to. The pops shifted by up to 60 ms; the rest of the sound is unchanged.
- The 0.7 dBTP AAC peak was not fixed (final.mjs is unchanged). If it matters, re-encode or lower the rack/THCF a touch.
- Real-time playback: by eye on 30 fps sheets only.

### Weakest shot
- **„Dolazimo." lands ≈ 2 frames after its hit:** it becomes visible at 9.98–10.0, while the ding and impact are at 9.934. This is the price of the no-overlap rule (the push has to open the slot first).
- **The flood's slot rhythm:** each new banner shows an empty top slot for a frame before it fades in. It reads as iOS-like at speed, but on stills it looks like a gap.
- **Still small:** the „aplikacija" phone screen (~140 px).

### Edit points
- Turn: world.js senadAt, `roll` / `pullIn` (the 0.1 s start before `flowCam`).
- Flood: config cues `dmUp` / `dmMsgs` (`first`, `lastAt`); phones.js D: `.nst` (bottom 112, fade 44), the opacity start (`o0`), `pdur`.

## Round 13 · owner notes on v12 (2026-12-03) · → renders/v13

**Owner's notes on v12:**
1. Guns come too late: Senad finishes „Ja… ja sam se zakazao…", then a delay, then the guns. The dryers must snap onto him WHILE he is finishing the last word.
2. His hand showing the phone is fully broken: the arm goes one way, the wrist fully the other. Not natural at all.
3. Outro lines: „Znaš frizera koji te drži na seenu?" / „Pošalji mu ovaj video." / „Klijenti se mogu zakazati sami." (no „Frizeru,").
4. At ~0:16 (Senad tries to say something and the guns point at him): experiment with the owner's clip `source/sfx/thcf-feat-cut.mp3` (3.12 s, from ~/Downloads/THCF feat (mp3cut.net).mp3).
5. Remove the double click on the time while booking: both clicks do nothing there.
6. Gun-loading (cocking) sounds when the dryers point at him.
7. Music: try `07-cinematic-epical-drums` (Mixkit #680, Grigoriy Nuzhny), combined with the THCF clip.
8. The messages-appearing part on the phone is the slowest, most boring part, hard to watch: change it.

### Built → renders/v13.mp4 · **renders/v13-final.mp4** · Telegram: **renders/v13-telegram.mp4** (1080×1920, crf 20)
1. **Guns on the last word (11.99–14.08).**
   - New cues: `gunHit` = „zakazao" + 0.52 s (12.32, inside the word's tail; his speech ends ≈ 12.55), `gunSnaps` 12.05 / 12.14 / 12.23 / 12.32 (Dino → Tarik → Emir → Haris), the cut to the gun camera at 12.00.
   - Each dryer snaps on its own (0.12 s, landing on its snap); the camera whip now runs from the cut to the last snap, the decaying shake from the hit.
   - v07 gap 0.12 → −0.1: Haris's „Šta si se zakazao?!" is audible from 12.72, ≈ 0.15 s after Senad's last sound (the dead gap is gone).
2. **Senad's phone arm („Pa… pa aplikacija…", 14.08–15.62)**, lib/world.js `SEN_ARM`, `forearmQ`.
   - The show pose is built from the arm: upper arm forward/out/down from under the cape, elbow ≈ 90°, forearm up and a little forward, the phone hanging off the wrist so the hold hand's cuff continues the forearm; rolled about the forearm so the screen faces the camera / the four (≤ 0.3 rad of wrist extension allowed).
   - The elbow's IK pole now follows the hand's cuff every frame, so the forearm and the hand never point different ways.
   - The turn back before the POV is a roll about the forearm with the wrist fixed (15.16–15.46), then a 0.17 s pull in to the unchanged read pose the POV rides.
   - Scrubbed at 30 fps from the film camera (renders/v13-sheet-aplikacija.jpg): no over-rotated joint, the hand stays on the forearm.
3. **Outro VO + type:** ctaL2 „Pošalji mu ovaj video." (21.83–23.63), ctaL3 „Klijenti se mogu zakazati sami." (24.93–26.98, big type under the phone). Share → „Moj frizer 💈" → the video bubble (its length label now 0:31) → „Seen" 24.11 → the logo close 27.66 are kept. Stand-ins checked with Whisper (Measured); NARACIJA.md has the real spellings + ElevenLabs prompts.
4. **The owner's THCF clip** (`assets/sfx/thcf-feat-cut.mp3`, a copy of `source/sfx/thcf-feat-cut.mp3`), config `stings`, build.mjs `stings`.
   - Listen-analysis (spectral + Whisper): a Portuguese vocal, „Vem, vem e deixa calado" („come, come and keep quiet"); the 808 bass drop lands on „deixa" at **1.365 s** (low band +20 dB in 15 ms), the hi-hats/snare on an 8th grid ≈ 120 BPM.
   - Read from 0.74 s (the sung „vem, e" just before the drop), so the drop lands on `gunHit` 12.32; it plays out to its end at 14.08, right before „Pa… pa aplikacija…".
   - Raw bus (no soft-clip), its own duck under the voices (−13 dB, 30 ms / 200 ms), except 0.3 s from the drop, which punches through the tail of Senad's word.
   - The music bed is cut −22 dB under it (`music.cuts`, 40 ms down at 11.70, back over 0.35 s from 14.08).
   - **Licence:** it sounds like an excerpt of a commercial song (sung hook + produced beat). Using it in a published ad is a licence risk: **the owner's decision.**
5. **Booking flow:** no Petak tap (it was already picked). The time drum now comes in on 20:30 (title „u petak u 20:30", summary „… 20:30 – 21:00"); ONE tap on „20:00" (16.88, the row above the centre) rolls the drum to it, and the title and summary switch to 20:00. Taps now: Kenan 15.92 → Nastavi 16.26 → 20:00 16.88 → Zakaži 17.48 → Zakazano 17.68. The flow is 0.34 s shorter; ctaL1's gap is cut by the same amount, so the glass → ctaL1 timing is unchanged.
6. **Gun-loading sounds** (`sfxSeq` + one `sfx` line): a cock per dryer as it snaps (cock-1 / cock-2 / cock-3), then Haris's pistol rack (slide slams home) on the THCF drop. Gone: the key-press click and Kenan's gasp on the guns.
   - CC0 1.0, Freesound HQ previews, in `assets/sfx/dl/`:
     - cock-1.mp3 = 841325 „Pistol Cock 1", Pancakebees: https://freesound.org/people/Pancakebees/sounds/841325/
     - cock-2.mp3 = 841326 „Pistol Cock 2", Pancakebees: https://freesound.org/people/Pancakebees/sounds/841326/
     - cock-3.mp3 = 467300 „Pistol Cock.wav", XfiXy8: https://freesound.org/people/XfiXy8/sounds/467300/
     - rack-1911.mp3 = 465488 „1911 Pistol Cocking", J.Anthracite, cut 5.80–6.70 s: https://freesound.org/people/J.Anthracite/sounds/465488/
7. **Music:** „Epical Drums 05", Grigoriy Nuzhny, Mixkit #680 (https://assets.mixkit.co/music/680/680.mp3), Mixkit Stock Music Free License (https://mixkit.co/license/#musicFree).
   - Copied to `source/music/mixkit-680-epical-drums-05.mp3`; `in: 1.11` (the researcher's in-point: the track's first big hit, 1.58 s into the file, lands on the slam at 0.469), volume 0.55.
   - The Goat line is kept commented in config. The vine booms are unchanged.
8. **Notification beat (8.72–10.43, 1.71 s on screen; v12: 9.97–13.13, 3.16 s).**
   - The cut to Kenan's phone comes UNDER Haris's line, on „držiš" (8.72); the phone is up in 0.2 s.
   - Nine unanswered banners flood in, accelerating (8.82 → 9.73, gaps 0.17 → 0.075 s), each with a pop; the stack overflows off the bottom. The month counts down on them (prije 4 sedmice → prije 2 dana). New copy: Dino „Brate termin", Haris „???", Tarik „Kenane brate", Haris „Zadnji put pitam.".
   - The phone buzzes in his hand with every banner (a buzz sound at the raise) and the camera pushes in through the flood.
   - Haris's „Dolazimo." (Jučer 23:47) slams in last at 9.93 (back-out overshoot, a punch in, the ding + a low impact faded by the cut), the stripe at 10.09, cut to Senad 10.43.
   - Banners stay real iOS size (358 × 70 pt on the 390 pt screen); the last one holds readable for 0.5 s.
   - v06's gap 3.7 → 0.95 follows from it.

### Measured
- **Length 31.006 s** (v12: 34.756). final.mjs: **−14.1 LUFS, TP −1.9 dBTP**. `npm run check`: 0 errors, 0 warnings.
  - The CTA line got `data-layout-allow-safe-zone`: check flagged ctaL3 mid word-rise at 25.84; on stills it sits well inside (snaps/r13d).
- **Voices over music** (stems, speech frames): +8.1 … +11.4 dB on every line (v01–v03 ≈ 8.5, v05 10.1, v08 8.8, CTA 9.6–11.4). Under v06/v07 the bed is cut (≥ 22 dB under).
  - THCF vs Haris's v07: the clip sits ≈ 8 dB under him (−29.9 vs −21.6 dBFS RMS). Its drop peaks at ≈ −14 dBFS RMS in the 0.3 s free window.
- **Whisper `--free`** on the new stand-ins:
  - ctaL3 „Klijenti se mogu zakazati sami." (word for word).
  - ctaL2 spelled „Pošalji, mu ovaj video." → „Posalji mu ovaj video.". Without the comma: „Pošaljimo u ovaj video."; with „mu, ovaj": „Posaljimo ovaj video.".
- **30 fps sheets of the final:** renders/v13-sheet-notifications.jpg (8.60–10.50), v13-sheet-guns.jpg (11.95–14.10), v13-sheet-aplikacija.jpg (14.05–15.70). Snapshots looked at: the flood, the guns, the arm, the POV taps (16.88 thumb on 20:00 above the centre, 17.3 rolled), Zakazano, every CTA beat, the logo close.

### Not heard or verified
- **Nothing was listened to.** The THCF placement, the cocks' stagger, the rack on the drop, and whether the drop over Senad's last syllable reads as „cut off" or as masking were all placed from waveform/spectral analysis only.
- The pops (nine in 0.9 s) + buzz + ding + impact on „Dolazimo." may be busy; the music's level by ear.
- The cocks are previews (HQ mp3) of the Freesound originals.
- Real-time playback on a phone: by eye only on 30 fps sheets.
- The ctaL2 stand-in still says „Posalji" (no „š") in Whisper's spelling; fine for the stand-in, the final take comes from ElevenLabs.

### Weakest shot
- **The turn back to his eyes (15.30–15.62):** the forearm roll is right, but for ~4 frames the phone is edge-on beside his shoulder with the fingers spread, then the 0.17 s pull in to the chest. It reads as a quick fumble, not a clean move.
- **Also weak:**
  - The phone screen in the „aplikacija" shot is still small (~140 px wide at 1080).
  - The first 0.1 s of the flood (8.72–8.85) shows the phone still rising, tilted, with the first banner unreadable. That is intended as motion, but it is the one soft moment of the beat.

### Edit points
- Notifications: cues `dmCut` / `dmMsgs` (gaps) / `dolazimo`, config `dm.msgs`; phones.js D (`dur`); world.js kenanAt buzz (`bz`), the DM camera `punch`.
- Guns: cues `gunHit` / `gunSnaps`, `sfxSeq` (cocks), `stings` (THCF: vol, peak, from, duck, free), `music.cuts`.
- Arm: `SEN_ARM` (u, d, cam, flex), the roll / pull-in windows in senadAt.
- Booking: phones.js F (`PRE`, `SWAP`, the drum roll), world.js `TAPS`.

## Round 12 · internal QA on v11 → renders/v12 (2026-12-03)

**Orchestrator QA notes on v11** (no owner notes):
1. The guns shot (≈ 15.5–17.0) doesn't read as a re-hook. The dryers are seen from behind as dark/blue upright blocks at the bottom left; no nozzle points at Senad and no robber shows. Wanted: four hair dryers clearly aimed at his face like pistols (barrel + nozzle + handle, handle down, barrel level), Senad terrified with his hands up, a snap into the aim on the click, at least three of the four dryers readable.
2. „Pa… pa aplikacija…" (≈ 17.0–18.6): a huge beige arm and dryer fill the left third, and the phone is mostly hidden. The hand and a jagged grey sleeve edge come out of the cape. A white ring shows at the collar/ear. Wanted: Senad, hands shaking, holding the phone up with its screen turned to the robbers; the dryers still on him from the frame edges; the sleeve exits the cape cleanly; no white artefact.
3. Scrub 13.0–22.3 at 30 fps for any other 3D problems.

### Built → renders/v12.mp4 · **renders/v12-final.mp4** · Telegram: **renders/v12-telegram.mp4** (1080×1920, crf 20)
1. **Guns (15.52–17.05)**, lib/world.js.
   - **Gun marks:** for the guns, „aplikacija" and the POV, the four stand on `GUNMK`, a close arc round the swivelled chair.
     - Haris front-left, Emir far left, Tarik front-right, Dino nearly in front.
     - They jump there on the hard cut at `gunsUp` (off screen before it) and back on the cut to the wide at `backCut`.
   - **Pistol grip:** each dryer is held handle straight down, barrel level, the nozzle pointed AT his face.
     - The quaternion is aimed from the barrel's centre to his face.
     - The grip sits on the shoulder → face line, so the nozzle stops ≈ 10–15 cm from his skin.
     - Per-robber aim heights (`AIM_DY`) stack the barrels so they don't hide behind each other: Tarik's white over Dino's red on the left, Emir's pink over Haris's black on the right.
   - **New camera** (`GUNCAM`, in the chair's frame): in front of him at his eye line, just inside Haris's gun arm.
     - All four barrels come in side-on from both edges, aimed at his face, between his two raised, shaking hands.
     - Haris's and Dino's sleeves are in the lower corners.
     - On the click (the dryers snap up in 0.14 s) the camera whips in from wider and to his right over 0.16 s, then a small decaying shake and a slow creep in.
   - Not a literal over-the-back of Haris. Every variant from behind him (8 tried) showed the dryers from the back as blocks again, the v11 problem. Side-on is what makes them read as pistols.
2. **„Aplikacija" (17.05–18.59).**
   - **Camera** (`SEN2CAM`): the same side, a little higher and wider, with a slow push. It looks at a fixed point under his face. The first try aimed at the phone, which is still under the cape for the shot's first frames, and gave one floor frame at 17.06; fixed.
   - In frame: Senad in the middle; the four barrels still on him from both edges (white + red left, pink + black right); his right hand up in surrender; Kenan watching at the top-right edge.
   - **Phone:** his left hand brings it out from under the cape and holds it up beside his face at arm's length, screen turned out to the four and to us (`SEN_SH`). Just before his POV (`flowCam` − 0.42 → − 0.04) he turns it back to his eyes into the unchanged read pose, so the POV and every tap are as in v11.
   - **Sleeve exit:** the phone arm now leaves the cloth up the upper arm (`CAPE_UP_EX`, as v9's raised arms; v11 cut the hole at the wrist).
     - From the guns to the wide, the cape's opening uses a soft alpha (distance to the arm), so the cut runs smoothly through the triangles: a clean round sleeve opening, no jagged grey rim.
     - The rest of the film keeps the old binary hole.
   - **White ring:** this was his ear and cheek blown out by the phone's point light, 5 cm away as the screen turned to his face. The phone light is now off until his POV (`lightAt`).
   - His surrender hand moved up beside his head (`surrHR`) so Dino's barrel doesn't run into it.
3. **Scrub, 13.0–22.3 at 30 fps** (two 150-frame sheets of the render):
   - 13.13–15.52 is unchanged (frame-identical).
   - Guns and „aplikacija": no limb through a body or the cape, no camera inside anyone, nothing popping at the edges, no floating fingers, hair or masks. The dryer cords stay hidden as in v11.
   - **POV (18.59–22.24):** Haris's free gloved hand hung down into the top-left of the view (his new mark is closer). The four's free hands now hang a little out and back during the POV. Only a robber's sleeve shows as a soft vertical at the top edge.

### Measured
- **Length, sound, check:**
  - 34.756 s (as v11). Audio stream bit-identical to v11-final (md5 24bba929… on both). final.mjs: −14.2 LUFS, TP −1.8 dBTP.
  - `npm run check`: 0 errors, 0 warnings.
- **Frame-diff vs v11-final** (tools/qa/fdiff.py, 30 fps grey, threshold 0.6):
  - SAME 0.00–15.50 (max 0.36) and 22.63–34.77 (max 0.60, the CTA and the logo close).
  - DIFF only 15.50–22.63.
  - 22.24–22.63 is behind the CTA glass: the four's dryers relax over 0.6 s on their old marks with the new pistol orientation.
- Sheet: renders/v12-sheet-guns-aplikacija.jpg (15.52 → 22.10).

### Not heard or verified
- Nothing in the sound changed. The click (`key-press.mp3`) may still read as a keyboard key rather than a cocking click.
- The guns shot at full speed on a phone: by eye only on stills and a 30 fps contact sheet, not watched in real time.
- In the „aplikacija" shot the robbers' faces are NOT in frame. They stand beside him, so only their barrels and sleeves show at the edges. Kenan's face is the one at the edge. Getting their heads in needs a wider/side camera that loses the phone.

### Weakest shot
- **„Aplikacija" (17.05–18.59):**
  - The phone screen is readable as a phone with the booking app, but small (~120 px wide at 1080).
  - The sleeves at the lower left (Dino's, purple under the warm grade) are big flat blocks.
  - The 0.4 s turn of the phone back to his eyes shows the hand flat for ~4 frames before the POV cut.
- **Guns:** Emir's pink barrel is only a short stub behind Haris's black at the right edge; three are fully readable (red, white, black).
- The robbers jump between marks on two hard cuts (`gunsUp`, `backCut`): a continuity cheat, not visible in either shot.

### Edit points
- Marks: `GUNPOS` / `GUNPOS2`, `AIM_DY`, the reach (`S.distanceTo(F) − 0.53`) and the pistol quaternion in `robberAt`.
- Cameras: `GUNCAM` / `SEN2CAM` (`[f, r, y]` in the chair frame).
- Phone: `SEN_SH`.
- Soft cape cut: `capeAt(arms, soft)`.
- POV hands: the `gunOn && t >= c.flowCam` line in `robberAt`.

**Your notes on v12** (timestamp + what you felt, in your own words):


## Round 11 · owner notes on v10 (2026-12-03) · → renders/v11

**Owner's notes on v10:**
1. Music is off: **wrong genre/vibe** (UK drill isn't it). Find something else (or make something); new candidates to listen to.
2. After „Mjesec dana nas držiš na seenu" the messages should **pop up as notifications**, one after another.
3. The closer doesn't finish right. Wanted: something completely different, e.g. „pošalji frizeru kod kojeg ti se ovo desilo": a share/communicate ask that also offers the solution.

**Closer picked (option A of three offered):**
- VO: „Znaš frizera koji te drži na seenu?" / „Pošalji mu ovo."
- Screen: share sheet → chat „Moj frizer 💈" → the video goes out → a small grey „Seen" under it (the callback joke).
- VO: „Frizeru, klijenti se mogu zakazati sami." → logo close: Chairo · „Šišaj. Ne dopisuj se." · chairo.app
- Replaces „Ne možeš odgovoriti svima. / Zato postoji Chairo. / Napiši FRIZER u komentar."

**Item 3 (coordinator, same round):** no re-hook after Senad's line: the four snap their dryers onto him like guns, Haris angry, then Senad shows them how to book (the four leaning in), instead of the huddle round Haris's phone.
**Item 4 (owner's refinement of item 3, replaces its dialogue):** Senad „Ja… ja sam se zakazao…" (no „preko aplikacije") → guns + a gasp as Haris barks „Šta si se zakazao?!" → Senad „Pa… pa aplikacija…", holds up his phone and books the four (Zakazano 20:00) → straight into the outro.

### Built → renders/v11.mp4 · **renders/v11-final.mp4** · Telegram: **renders/v11-telegram.mp4** (1080×1920, crf 20)
1. **Notifications (9.97–13.13):** Kenan's phone (same POV shot and hand) now shows his **lock screen at night** (petak, 23. oktobar · 19:52) instead of the DM thread.
   - Five iOS banners drop in one by one (10.45 · 10.74 · 11.03 · 11.32 · 11.61), each new one on top pushing the stack down; the sixth, Haris „Dolazimo." (Jučer 23:47), lands on the hit at 12.19 with a small overshoot, then the white stripe passes over it.
   - True iOS proportions on the 390 pt screen: 358 × 70 pt banners, 16 pt margins, 22 pt radius, 8 pt gaps; avatar 38 pt (the film's portraits) + a small generic dark DM-app badge (speech bubble); name 15 pt semibold, text 15 pt, time 13 pt. Copy = config `dm` (Haris, Emir, Tarik, Dino), times relative: prije 4 sedmice · prije 3 sedmice ×2 · prije 12 dana · prije 6 dana · Jučer 23:47.
   - Sound: a soft `pop.mp3` per banner, the real `notification.mp3` ding on „Dolazimo." (faded out by Senad's cut). The thread view is gone (the pop-ups are the point).
2. **Closer (22.24–34.76):** the cut to the wide (Kenan cutting again) at 22.24 brings the dark glass down.
   - ctaL1 „Znaš frizera koji te drži na seenu?" big, word by word (22.64–24.89).
   - ctaL2 „Pošalji mu ovo." (25.14–26.69): a DOM iPhone (lib/iphone.js) rises at 24.89 playing the film's hook frame, a generic dark share sheet („Podijeli", Traži, contacts „Moj frizer 💈" · Amar · Lejla · Edin) → tap on „Moj frizer 💈" 25.81 (soft click) → the chat „Moj frizer 💈 · Aktivan prije 2 h" slides in 26.03 → the film goes out as a video bubble (hook frame, play icon, 0:34) 26.35 (soft whoosh) → a slow push in on the bubble → the small grey **„Seen"** at 27.20 (a dry tick, then nothing).
   - ctaL3 „Frizeru, klijenti se mogu zakazati sami." big under the phone (27.99–30.64; the phone pulls back to the top half at 27.73) → both lift away → the logo close (Chairo · Šišaj. / Ne dopisuj se. · chairo.app) 31.41 → 34.76.
   - The FRIZER comment keyword is gone: lib/cta.js (untouched) still draws the glass + logo close; its comment pill / FRIZER / chip / stream stay hidden (film.js). `cta.mode` stays "comment" only so lib/cta.js's animate() is well-formed. Thumbnail: `assets/cta-thumb.jpg` (v10-final at 2.25 s, „OVO JE PLJAČKA.").
3. **+ 4. Senad's beat (13.13–22.24):**
   - 13.13: Senad, left hand half up: „Ja… ja sam se zakazao…" (13.63–15.48).
   - **15.52 THE GUNS:** cut to a high angle over the four's heads (from his left front); all four dryers snap onto his face (0.14 s, aimed at his head, reach kept short of it), both his hands fly up shaking, a short camera push + decaying shake; a hard click (`key-press.mp3`) + Kenan's gasp (`dl/gasp.mp3`). Haris, angry (brows down, mouth bigger): „Šta si se zakazao?!" (15.60–16.93, off screen).
   - 17.05: cut to a high front-left medium: „Pa… pa aplikacija…" (17.15–18.64); his right hand stays up in surrender, his LEFT hand brings his phone out from under the cape up to his eyes; the four lean in (head + body), the dryers still on him (Haris's black one in the frame).
   - 18.59: Senad's POV (his head hidden), true scale: his left thumb books the four through the whole flow (the v6–v10 flow and taps unchanged: Kenan → Nastavi → Petak → 20:00 → Zakaži · 15 KM → Zakazano 20:00 at 20.94, stripe 21.56); robbers' hoods lean in at the top edge.
   - Cut: Senad's own „Zakazano 19:30" shot and the huddle round Haris's phone. Haris no longer books. Kenan back to cutting only behind the CTA glass (from 22.24).
   - Thumb: the v9 rig moved from Haris's glove to Senad's left hold hand, in Senad's skin, a touch slimmer (Ø 10.4 / 7.6 / 6.6 mm, was 11.8 / 8.6 / 7.4 gloved).
   - Dryer cords hidden from the guns to the cut (they swung across his chest).

### Measured
- **Length 34.756 s** (v10: 33.83; ≤ 35). final.mjs: **−14.2 LUFS, TP −1.8 dBTP**.
- `npm run check`: 0 errors, 0 warnings (after marking the CTA phone `data-layout-allow-safe-zone`).
- Whisper `--free` (vo stem; mix in brackets): v06 „Ja, ja sam se zakazao." [„…zakazal."] · v07 „Šta si se zakazao?" · v08 „Pa aplikacija." [„Pa, paplikacija."] · ctaL1 „Znaš frizera koji te drži na sino." · ctaL2 „Pošali mu ovo." (stand-in spelled „Pošalji mu, ovo."; without the comma „Pošaljimo ovo") · ctaL3 „Frizeru, klijemti se mogu zakazati sami.".
- Snapshots looked at: notifications 10.6 / 11.4 / 12.6 / 13.0 (sizes, spacing, nothing clipped; the times kept clear of Kenan's fingers with 22 pt of right padding in the name row), guns 15.6–16.6, „aplikacija" shot 17.15–18.5, POV 18.65–22.1, CTA 22.4–33.5 (Seen readable at the push-in, ~28 px at 1080).
- Not frame-diffed vs v10 (the change spans 9.97 → end); 0–9.97 has no code change except the robbers' dryer-cord visibility rule (off only from 15.47).

### Not heard or verified
- The mix by ear: the guns' click (`key-press.mp3`) may read as a keyboard key rather than a cocking click; the pop per banner (0.29 s apart) and the ding over the music hit; the gasp level.
- The 💈 emoji renders in this Chrome; not checked on other renderers.
- Real ElevenLabs takes for v06/v07/v08/ctaL1–3 (NARACIJA.md has the prompts).
- Every 3D frame at 30 fps (only snapshots and a 3 fps sheet of v11-final).

### Weakest shot
- **„Pa… pa aplikacija…" (17.05–18.59):** the phone is mostly hidden behind Haris's arm/dryer in the foreground; his left sleeve comes out of the cape through a jagged grey rim (the v8 cape-exit logic for a held phone). The four „lean in" from their marks (Haris's walk-in to Senad's shoulder was tried and dropped: it crossed Senad's knees and the camera).
- Guns shot: two of the four barrels are clearly in frame (Haris's black, one more); the others are off frame.
- Also: Kenan's turn back to cutting now happens on the cut to the wide (22.24), not in shot.

### Edit points
- Notifications: lib/phones.js D (`.lk` CSS, `STEP`), config `dm.msgs`, cues `dmMsgs` / `dolazimo`.
- Guns / „aplikacija" / POV cameras: `GUNCAM`, `SEN2CAM`, `SEN_RD` (lib/world.js); poses: `senadAt` (upG, surrR, the left-hand phone), `robberAt` (aimG, lookIn, angry).
- Closer: lib/film.js (the `#shr` phone and the two big lines), config `share`, `ctaLines`, cues `shareIn` / `shareTap` / `chatIn` / `sent` / `seen`.

**Your notes on v11** (timestamp + what you felt, in your own words):


4. (Later note) **No re-hook in the middle**: after Senad's „Ja… ja sam se zakazao preko aplikacije." it gets boring. Wanted: as he starts talking, the robbers point their hair dryers at him like guns; Haris, angry: „Kakva aplikacija?!"; then Senad shows them how to book.
5. (Refined) Senad doesn't mention the app: „Ja… ja sam se zakazao…" → dryers snap onto him + a gasp, while Haris asks „Šta si se zakazao?!" → Senad: „Pa… pa aplikacija…" → he shows the booking flow → outro.

## Round 10 · internal QA on v9 (2026-12-03) · → renders/v10

**Orchestrator QA notes on v9** (no owner notes): (1) in the huddle (~17.8–18.6 s) a stray bare arm in a light-grey sleeve reaches up into the bottom-left corner; (2) at the Petak tap (~19.88 s) the thumb covers the grey „23. oktobar" under „Petak" for ~0.3 s; (3) check the logo close and CTA are unchanged.

### Built → renders/v10.mp4 · **renders/v10-final.mp4** · Telegram: **renders/v10-telegram.mp4** (1080×1920, crf 20)
1. **Huddle shot** (lib/world.js `camAt` huddle branch → `hideSen`, `renderAt`, `SHADOW_ONLY`):
   - The arm was **Senad's** raised surrender hand (blue-grey sleeve, warm-graded). He sits just behind and below this camera. His held-out phone and hand also poked into the bottom-right corner (17.83–18.1).
   - The huddle camera now hides Senad from its own view for that shot only. His body, arms, legs, cape, phone and phone hand move to a layer only the key light's shadow map sees, for that frame, and are then restored, so the light and shadows are unchanged. The camera, poses and timing are unchanged.
   - 30 fps over the whole shot (17.83–18.60): nothing else comes in from the frame edges. Still in frame, as in v9 and not changed: the shop's black dryer stand on the left edge, and as the camera pushes in, two shop props behind Haris (a pink cylinder at 18.2–18.35, a red one from 18.37) in parallax. They are scenery, not limbs.
2. **Petak tap** (`harisThumb` `TAPS`): the tap point moved from (152, 446) to (161, 470) pt, level with „23. oktobar" and just right of it, still between the two picker columns. The knuckle's bow is unchanged.
   - At the tap (19.78–20.15), „Petak", „23. oktobar", „Subota", „20:00", „20:30" and the summary stay clear. The thumb's right edge comes within ~3 px of „20:00".
   - The thumb's path between Nastavi → Petak → 20:00 changes with it, so frames 19.53–20.07 differ.
3. **Logo close and CTA:** unchanged (see Measured).

### Measured
- **Length, sound, check:**
  - 33.833 s (same as v9). The audio stream is bit-identical to v9 (PCM md5 074945e1… on both). final.mjs: −14.1 LUFS, TP −1.9 dBTP.
  - `npm run check`: 0 errors, 0 warnings.
- **Frame-diff vs v9-final** (tools/qa/fdiff.py, 30 fps grey, threshold 0.6):
  - SAME 0.00–17.83 (max 0.33), 18.13–19.53 (max 0.54) and 20.07–33.83 (max 0.51, the whole CTA and logo close included).
  - DIFF only 17.83–18.13 (Senad's hand/phone gone, max 7.26) and 19.53–20.07 (the thumb, max 1.08).
- **Sheets:**
  - renders/v10-sheet-huddle-30fps.jpg: v9 | v10, every frame of the huddle.
  - renders/v10-sheet-petak.jpg: v9 | v10, 19.6–20.1.
  - renders/v10-sheet-diff-v9.jpg: v9 | v10 | diff, 16 moments incl. CTA lines and the logo close.

### Weakest shots
- **Petak tap:** the dim, scrolled-away „24. oktobar" under „Subota" is still partly under the thumb at the tap, as in v9. On the way in (19.63–19.73) the moving thumb briefly crosses „Subota". The thumb's root is low on the left edge and it is almost fully stretched at this tap, so any tap in the day column lays the shaft over the lower-left labels. Clearing those too would need a new grip/root for this tap (a pose change, not done).
- Not changed from v9: the hook raise's ~3 frames of hem lift; the hood from straight behind; the thumb's brown-grey under warm light.

### Edit points
- Huddle: `hideSen: true` on the huddle branch of `camAt`; the hidden list and `SHADOW_ONLY` in `renderAt`.
- Petak: the `c.fTapD` entry in `TAPS` (`harisThumb`).

**Your notes on v10** (timestamp + what you felt, in your own words):


## Round 9 · internal 3D QA on v8 (2026-12-03) · → renders/v9

**Orchestrator QA notes on v8** (no owner notes): the robbers' hoodie necks (a pot rim round a thin neck), Senad's raised arms (long, straight, bare sticks), the booking thumb (a glossy capsule), plus any clearly broken 3D seen while checking these shots.

### Built → renders/v9.mp4 · **renders/v9-final.mp4** · Telegram: **renders/v9-telegram.mp4** (1080×1920, crf 20)
1. **Hoodie necks** (lib/world.js `softHoodie`, `HOOD_COLLAR`, `setCollar`):
   - The neck is a normal thickness (the rig's r 0.048/0.055 widened ×1.28, ≈ Ø 13 cm). A short neck piece is added in the head's frame, so a head bowed over the phone (huddle) never shows the neck's top end.
   - The body narrows to the neck; a short ribbed band rises from it. Its rolled edge rests on the neck, 1 mm inside the skin, so there is no gap from the front, the side or above.
   - While the mask is on, the edge rests on the mask's neck tube instead (≥ 6 mm clear). The tube is now r 0.070/0.074, centred. The edge settles onto the bare neck over 0.35 s after each peel (`sio(seg(t, m − 0.05, m + 0.3))`), once the tube is already peeled past it.
   - The hood is no longer a ring: a rim thick behind the neck that thins to nothing at the collar's sides and sinks into the shoulder slope, plus the hood's fabric lying flat on the upper back.
   - The body is still one-sided. The camera pass-through at 13.1–17.8 is unchanged (the diff there is only Senad's arm/cape).
2. **Senad's arms** (`senadAt`):
   - Blue shirt sleeves to the wrist (forearm = the sleeve material).
   - Hook: the wrists sit at his head-top height, x ±0.27 from the chair centre. The elbows lead out to the sides (the pole), bent ≈ 100°, palms forward.
   - Surrender: the left hand is up beside his head, in front of the shoulder (≈ 90°), so it stays in the tight shot (top right).
   - The cloth now leaves a raised arm 70 % down the upper arm (`CAPE_UP_EX`, `CAPE_SURR_EX` = 0.7; v8 1 / 1.5), so the sleeve's elbow bend shows above the cape.
   - The cape lifts at the sides; the chest panel and the logo stay flat once the arms are up (no V).
3. **Booking thumb** (`harisThumb`, `thumbIK`, `gloveTM`):
   - Matte black glove (0x0b0b0c, roughness 0.85; the robbers' rig gloves are 0x161618 / 0.7, flat-shaded). Haris's whole phone-hold hand gets it, so the thumb and fingers are one glove.
   - Tapered: the ball of the thumb is 11.8 mm, round the phone's left edge into the palm, then 8.6 → 7.4 → a 6.1 mm flattened pad.
   - Its root moved low on the left edge (pt y 800, the hand grips low). The knuckle bows out past the left edge and up off the glass, so the bend reads from the camera.
   - New tap points away from the text:
     - the card: on the portrait (150, 478);
     - Nastavi / Zakaži: the button's left end (62, 786), with the labels centred;
     - Petak (152, 446) and 20:00 (170, 474): between the two picker columns.
   - On the way to or from a button the tip swings out over the left margin (never across the summary).
   - kit `ik()` clamps reach to ≥ 5 cm, which put a near tap 3 cm past its target on the label. The thumb has its own IK that curls down to 1.2 cm.
4. **Other broken 3D found:** none beyond the named items in the changed shots (2 fps over 0.5–10 s and 13.3–23.8 s; 30 fps over both raises). The interim render's surrender hand left the frame, and its raised arms hid the elbow under the cape; both are fixed above (not v8 bugs, so not counted).

### Measured
- **Length, sound, check:**
  - 33.833 s, 1015 frames (same as v8). The audio stream is bit-identical to v8 (PCM md5 match). final.mjs: −14.1 LUFS, TP −1.9 dBTP.
  - `npm run check`: 0 errors, 0 warnings.
- **Frame-diff vs v8** (tools/qa/fdiff.py, 30 fps grey, threshold 0.6):
  - SAME 0.00–0.60, 10.00–13.30 and 23.70–33.83 (max 0.59).
  - DIFF 0.60–10.00 and 13.30–23.70.
  - The heat map (renders/v9-sheet-diff-v8.jpg, v8 | v9 | diff, 18 moments) shows changes only on Senad's arms and cape sides, the robbers' collars, necks and hoods, and the thumb and hold glove.
  - Text, screens, the room, cameras and timing are unchanged.
- **Necks** (QA cams `neck{0-3}{F,Q,A,B}`, new in tools/qa/cams): masked 3.0, 6.9 (Dino mid-peel), 8.5, 19.5 huddle → renders/v9-sheet-necks.jpg.
- **Arms:** 30 fps over the hook raise 0.50–1.17 and the surrender raise 13.10–13.77 → renders/v9-sheet-arms-30fps.jpg. Close-ups front, left, right and with no cape (`WsenF/L/R`, `WsenNCF`) → renders/v9-sheet-arms-close.jpg.
- **Thumb:** at each tap and between taps (19.0–21.2) → renders/v9-sheet-thumb.jpg.

### Weakest shots
- **Petak tap (19.88):** the thumb's shaft covers the end of the grey „23. oktobar" sub-label under „Petak" for ~0.3 s. „Petak", „20:00" and the summary stay clear.
- **The hook raise (0.67–0.75):** for ~3 frames the hem lifts high and the logo folds as the hands come out from under the cloth (v8 had the same lift). It is flat once the arms are up.
- **The hood from straight behind** reads as a soft shelf on the upper back. No camera in the film sees it from there.
- **The thumb** reads dark brown-grey under the phone's warm light rather than pure black.
- The surrender hand sits at the top-right edge of the tight Senad shot (palm, fingers and a sleeve show; the forearm is cropped).

### Edit points
- Collar and neck: `HOOD_COLLAR` (rMask / rBare, band y0–y1), `NECK_K`, the hood rim (`A0`, the radius/height ramp in `softHoodie`), `setCollar` timing in `robberAt`.
- Arms: `upH` / `surrH` / the up poles in `senadAt`; cloth exit `CAPE_UP_EX` / `CAPE_SURR_EX`.
- Thumb: `TH_B0` / `TH_R` / `TH_RAD`, `TAPS` and the button bow in `harisThumb`, the pole, `gloveTM`.

**Your notes on v9** (timestamp + what you felt, in your own words):


## Round 8 · v7 notes (2026-12-03) · to build → renders/v8

**Owner notes on v7:**
- Senad's cape looks like a barrel, and when he raises his hands they go through it: animate it nicely (cloth that moves with him). Paint the Chairo logo on the cape.
- Every robber's balaclava goes through the hoodie hood/collar.
- Kenan's shoulders are far too strong, not normal; the robbers' are a bit smaller and better, but the shoulder balls still clip with the arms.
- New CTA (owner picked „Short punch"): „Ne možeš odgovoriti svima." → „Zato postoji Chairo." → „Napiši FRIZER u komentar." → logo close „Šišaj. Ne dopisuj se." Written out line by line on screen and spoken. Replaces the shared ask line and „…i dobij je besplatno!" for this film.

### Built → renders/v8.mp4 · **renders/v8-final.mp4** · Telegram: **renders/v8-telegram.mp4** (1080×1920, crf 20)
- **Senad's cape is cloth now** (lib/world.js `CAPE` / `capeAt` / `paintCape`), replacing the v7 lathe barrel.
  - It is a 144×48 cloth grid. Each column hangs from the collar over his chest, shoulders, arms, thighs and the chair (armrests, backrest, seat front), then drops straight down. Sides are smoothed, with soft folds; opaque on both sides.
  - At rest his hands lie on the armrests, under the cloth.
  - When he raises them, the cloth lifts with the arms and hangs from them as wings. The forearms come out through holes that grow with the arm (no arm passes through the cloth). The hole grows from 0, so the inside is never seen; at 13.40 only his shirt cuff shows at the cloth edge.
  - The phone comes out from under the side hem.
  - The Chairo chair logo (the real paths from lib/cta.js) is painted cream at centre chest, 13 cm wide. It is part of the cloth texture, so it bends with the folds.
  - A white collar band sits at the neck.
- **Robber hoodies** (`softHoodie`): new shoulder line and a round neck.
  - An open ribbed collar (r 0.112) with a rolled edge; the hood is a half ring behind the neck.
  - The mask's neck tube is now narrower (0.074–0.086) and ends inside the collar, so no balaclava passes through the hood or collar at any time, the peels included.
  - The neck is closed from above by a dark disc.
  - The body is one-sided as in v7. A both-sided body made the inside of Haris's hoodie fill the Senad and Zakazano shots (13.1–17.8), since the camera passes through him there. Caught in the first v8 render and fixed before this one.
- **Shoulders:** the robbers' shoulder balls are gone (the new shoulder line is the hoodie itself), so nothing clips the arms in any pose. Kenan's shoulder balls are removed (he was 52 cm wide); now a natural build, a little narrower than the robbers.
- **New CTA (Short punch)**, this film's own code (config.js `ctaLines` + lib/film.js; lib/cta.js untouched).
  - „Ne možeš odgovoriti svima." → „Zato postoji Chairo." → „Napiši FRIZER u komentar.", spoken by a female stand-in (edge `bs-BA-VesnaNeural`, „Chairo" said „Čero").
  - Written out over the same dark glass: one line at a time, centred, Plus Jakarta 800 at 92 px, cream with FRIZER in gold.
  - Each word rises in on its own spoken word. The line holds while read and fades out 0.22 s before the next one starts; the last one lifts out into the logo close.
  - The shared ask line, „…i dobij je besplatno!", the comment pill, the big FRIZER, the chip and the name stream are switched off for this film. Their pop and key-press sounds are removed; the whoosh on the glass and the chime on the logo stay.
  - The logo close „Šišaj. / Ne dopisuj se." · chairo.app is unchanged.
- NARACIJA.md: the new lines plus ElevenLabs v3 prompts for the owner's Katie voice (`snimak/tts/ctaL1–3.mp3`).

### Measured
- Length: 33.833 s (film 33.819; v7 also 33.82). Mix: −14.1 LUFS, true peak −1.9 dBTP (final.mjs). `npm run check`: 0 errors, 0 warnings, 9/9 contrast checks pass.
- CTA lines:
  - Voice: ctaL1 23.90–25.69 · ctaL2 26.01–27.48 · ctaL3 27.80–29.60.
  - On screen: ctaL1 23.84–25.73 · ctaL2 25.95–27.51 · ctaL3 27.74–30.42. Each is on screen 1.6–2.7 s.
  - The logo close starts at 30.47, as in v7.
- CTA centring:
  - The layout box is centred on x = 540.
  - Measured ink centres: L1 542 / 536 (two rows), L2 535.5, L3 543 / 537. These follow the glyph shapes (a „Z" on the left, a full stop on the right).
- Frame-diff vs v7 (30 fps, 270×480 grey):
  - The logo close after its first frame is identical (≤ 0.28).
  - Elsewhere, per-shot heat maps (renders/v8-sheet-*.jpg and the diff map in the handoff) show the differences only on Senad's cape and arms, the robbers' hoodies, collars and necks, and Kenan's shoulders.
  - Text, phone screens, the room, cameras and timing match v7.
- 30 fps audit (render frames): the yelp 0.45–1.25, hands down 9.85–10.45, the surrender 13.10–13.70, the phone 15.00–15.60, the swivel back 21.10–21.90, and the peels 5.45–7.25.
- Close-ups (QA cameras, tools/qa/cam.sh):
  - Each robber front and back at 3.0, around each peel (−0.18 / m / +0.17) and in the huddle 19.5 (renders/v8-sheet-collars.jpg).
  - Senad's cape front, left and right from hands down to raising to up.

### Not heard-verified
- **„frizer" in the stand-in:** local Whisper (medium, bs) on the mix hears „Napiši frizeru / freezer u komentar". „Frizer" is the English homophone of „freezer", and the music bed is under it. On the voice stem it was once word for word and once „free zero".
  - Respellings („frizzer", commas, „friser", other rates) were no better; the commas also pushed the film over 34 s.
  - Lines 1 and 2 come back word for word („Zato postoji Čero.").
  - Listen to line 3. The Katie take will replace it anyway.
- The stand-in narrator's tone (calm vs flat) and the level of the voice over the music (vol 1.25) are not judged by ear.

### Weakest shots
- **The logo on the cape bends** when both arms are up: in the hook yelp (0.9–2.3) it folds into a V and reads less as the chair. In the Senad close-up it stays readable but wobbles with the folds.
- **Zakazano (16.6–17.8):** the camera is now close enough that Senad's cape, with a large piece of the cream logo, is the backdrop behind the phone. It brands the shot, but it is busier than v7's plain dark.
- **Surrender (13.40–13.47):** his left hand comes out of the cape side with a small blue shirt cuff at the edge for ~3 frames. It reads as a sleeve, but it is the most „through the cloth" moment left.
- Carried over: the huddle camera framing and the thumb (see Round 7).

### Edit points
- Cape:
  - Shape: `CAPE` constants (L0 length 0.86, NC×NR grid) and the obstacle list in `capeAt`, in lib/world.js.
  - Arm exits and holes: the `lim` ramp (`smooth(0.3, 0.85, amt)`) and the hole radius `0.062 * smooth(2.9, 2.35, lim)`.
  - Surrender exit length: `CAPE_SURR_EX`.
  - Logo: `paintCape` (size 0.13 m, height s 0.17, line width 45).
- Collars: `HOOD_COLLAR`, `hoodieProfile`, and the mask neck tube (`CylinderGeometry(0.074, 0.086, 0.135 …)`).
- CTA:
  - Text: `ctaLines` in config.js (the third entry is the word in gold).
  - Voices: the ctaL1–3 lines in `vo` (gap, vol); the narrator voice is `voices.narr`.
  - Timing: `c.ctaLines` / `c.brand` in cues.
  - Type: the style block in lib/film.js (92 px, the 26 px rise, 0.32 s per word).
- Recording mode for Katie: NARACIJA.md „CTA v8".

**Your notes on v8** (timestamp + what you felt, in your own words):


## Round 7 · v6 notes (2026-12-03) · to build → renders/v7

**Owner notes on v6:**
- Remove the gasp on the hair reveals. Use the owner's vine boom (`source/sfx/vine-boom.mp3`, from chillbroo-vine-boom-sound-123-412318.mp3) on every guy's reveal instead. Overlap is fine, but not as a normal overlap: each new boom RESTARTS the sound from that point (the previous one is cut).
- 00:14: the client's cutting cape is bugged, half transparent.
- (Pending: the owner's music pick from `source/music-candidates/excerpts/`.)
**Orchestrator, promised in v6 delivery:** the black blank screen between booking steps, the thick grey thumb covering the time picker, the huddle phone seen edge-on, ~0.3 s of the back of Senad's head before he turns.
**Owner's music pick (mid-round):** `source/music-candidates/01-kontraa-goat-ukdrill-cc0.mp3`.

### Built → renders/v7.mp4 · **renders/v7-final.mp4** · Telegram: **renders/v7-telegram.mp4** (1080×1920, crf 20)
1. **Vine boom on the four reveals; no gasp.**
   - Kenan's off-screen gasp is removed (it was the only gasp).
   - The owner's `source/sfx/vine-boom.mp3` is copied to `assets/sfx/vine-boom.mp3` and used raw. Its onset (0.315 s into the file) lands on each mask hit.
   - Retrigger = a monophonic choke (`chokes` in config.js, tools/build.mjs). Each hit plays the file from its start. The next hit cuts the previous boom with an 8 ms fade-out that ends exactly on the new hit. The last boom plays out its whole 3.3 s tail.
   - Processing is gain plus edge fades only. The boom goes on its own bus (`raw`), added after the master soft-clip so it isn't saturated. It shares the mix's loudness gain and peak limiter; the limiter's worst gain reduction is −0.2 dB.
   - One gain ride: from the last hit on, the tail rides −12 dB under Haris's „Mjesec dana…" (it starts 0.7 s after the hit, while the boom is still near its peak). That is the same voice duck the music gets, only deeper. Nothing is cut.
   - Removed so the boom is the one sound per beat: the cloth pull on each mask; the music's 808 slide under each mask (it sat in the boom's sub range); and the clipper clatter. The clatter landed 0.9 s after the last boom, under its full-level body. With no gasp and Kenan off screen it had no cause, so it read as random. Kenan's off-screen drop and pick-up in the picture are unchanged.
2. **The cape (0:14).** The v6 cape was an open cone tilted forward. Its wide top ring hung in front of the neck, so from the front you looked into it and saw his shirt, which read as a half-transparent cape.
   - It is now a closed drape: a lathe from the neck collar over the shoulders and down to the lap, with no top opening. The material is opaque, depthWrite on, both sides. The collar band sits on top.
   - Checked in every shot it appears in: hook, cash, DM background, Senad, Zakazano, back to work, and the CTA.
   - Senad's phone light now comes up only as the phone clears the cape. Before, the closed cape lit up for a frame with nothing visible.
3. **Booking flow.**
   - No empty screen between steps. The header (back, counter, bars) and the button stay; only the old title and card leave (0.08–0.12 s). The new title rises once the old one is gone, then the drums and the button label stagger in.
   - Zakaži → Zakazano: the flow's background stays. Its parts leave top → bottom (header + title, then the drums + summary, then the button) while the done screen staggers in on top, with its own background off.
   - Thumb:
     - Slimmer: Ø 15 → 12 mm from the ball to the tip, against 19 → 15 mm in v6. The tip is a flattened pad.
     - Proportioned bones (40 + 32 mm). Its root is on the phone's left edge where the hold's own thumb sits.
     - It rests stretched along the left frame edge (no hooked knuckle).
     - The Petak / 20:00 taps land on the bottom edge of the picked band, beside the words.
4. **Huddle.** The camera only moved, higher (2.08 m) and from his left front over their shoulders. It looks down onto the face of Haris's phone, held exactly as before. The screen and its glow are visible (18.3–18.6), with the four heads bent over it.
5. **Senad's turn.** He swivels during Kenan's DM close-up (`swivel` = senadCut − 0.47), so the cut opens on his face.
6. **Music: the owner's track.** „Goat (UK Drill Instrumental)" by kontraa: https://freesound.org/people/kontraamusic/sounds/790938/
   - Licence: **CC0 1.0** (https://creativecommons.org/publicdomain/zero/1.0/). No attribution needed. Notes are in `source/music-candidates/CANDIDATES.md` #1.
   - Copied to `source/music/kontraa-goat.mp3`, with `music: { file, in: 13.0, gain: 1, fadeOut: 1.5, volume: 0.3 }`.
   - One continuous unlooped read, the synth bed fully off, and the normal −5 dB voice duck. 47 s of track is left after `in`, so no loop; the last 1.5 s fade.
   - `volume` went from 0.4 to 0.3: at 0.4 the lines sat only 0…3 dB over this dense track.
   - The v6 synth line is kept as a comment in config.js.

### Measured
- **Length and loudness:** 33.82 s. −14.1 LUFS, true peak −1.9 dBTP (final.mjs). The Telegram file reads −14.1 LUFS, peak −1.9.
- **`npm run check`:** 0 errors. 1 warning, which predates v7: the CTA chip „Besplatno" is outside the YouTube Shorts right-edge safe zone at 24.4 s (lib/cta.js, untouched).
- **Slam alignment:** the track's 808 slam onset is at 13.539 s in the decoded file. It lands at film 0.539; the door BANG's measured onset is 0.543, so 4 ms apart.
- **Boom over the bed** (music + fx stems, the first 150 ms after each hit): peak +18.3 / +8.6 / +27.1 / +10.6 dB, RMS +22 / +13 / +31 / +20 dB. The track has a drill stop under the masks, so the booms sit almost alone there.
- **The choke** (boom stem, 5 ms RMS round each retrigger): −11 dB → −29 dB in the fade block → −9 dB on the new onset, with no overlap and no click. Waveform: `renders/v7-booms-wave.png` (orange = boom stem, cyan = music, white = final mix, 5.4–8.8 s).
- **Voice over the music** (speech blocks only): +7.8 / +3.9 / +6.7 dB for v01–v03, +6.1 for v05, +3.0 for v06, +5.0 / +3.3 for the CTA lines. Under v05 the ridden boom tail sits at −22.0 against the voice's −16.6.
- **Whisper on the final mix, word for word:**
  - „Ovo je pljačka. Nećemo pare. Hoćemo Fade."
  - „Mjesec dana nas držiš na sinu." (v6 read „sino".)
  - „Ja, ja sam se zakazao preko aplikacije."
  - „Hoćeš li je za svoj salon? Napiši frizer u komentar i dobije besplatno." (+ a Whisper hallucination on the logo-close music.)
- **Booking flow at 30 fps** (mean luma of the screen region, 18.62–22.57, 119 frames):
  - v7: minimum 21.9, with ≥ 1.5 % bright pixels on every frame and 0 frames under 1 %.
  - v6 had 4 near-black frames (luma 13.6, 0.1 % bright) at 21.09–21.19.
  - Sheet at 10 fps: `renders/v7-sheet-booking-10fps.jpg`.
- **Cape at 30 fps, 12–17 s:** solid on every frame. Senad faces the lens from the first frame of the cut (13.13). Sheet: `renders/v7-sheet-cape-30fps-12-17.jpg`.
- **Frame-diff against v6** (30 fps, 1015 frames):
  - Identical (mean diff ≤ 0.43): 3.77–10.00 (the cash shove, the crew, the masks, Haris) and 30.53–33.82 (the logo close).
  - Different: 0–3.77 and 22.57–30.53 (the new cape in the hook/back-to-work framing and behind the CTA glass). Also 10.00–13.13: Senad's cape and the early swivel sit at the bottom-right of Kenan's DM POV.
  - 13.13–22.57 is the changed Senad / huddle / booking section.

### Not heard-verified
- Whether the boom level feels right: it measures +9…+27 dB peak over the bed because it lands in the track's drop-out. It may feel too loud, or exactly right for the gag.
- The −12 dB ride on the last boom's tail under Haris's line: the owner asked for the full tail, and it is all there, only quieter under the voice.
- Whether dropping the clatter loses anything.
- Senad's line sits only +3 dB over the track (Whisper gets it word for word).
- Whether the track's own stops (one ~1 s 808 drop-out ≈ 5 s after `in`, under the masks) read as intended.

### Weakest shots
- **Huddle (17.8–18.6):** the screen and its glow now read. The camera is high: Haris's grey body fills the middle, and Tarik and Dino are cut at the frame edges.
- **The thumb (18.9–21.0):** still a smooth glossy capsule (no nail or knuckle creases). On the 20:00 tap its body briefly crosses the start of the summary line („Petak, 23. …") for ~0.15 s.
- **The cape:** opaque now, but a smooth round black drape. From the hook's low angle it reads a bit like a barrel.
- **Senad's phone (15.2):** it appears from under the cape's left edge in one frame (it is hidden until it clears the cloth).

### Edit points
- Boom: `chokes` in config.js (`[cue list, file, volume, onset, cut fade]`); the tail ride under the voice is `Z.rawDuck` (default −12 dB). tools/build.mjs logs the limiter's gain reduction per mask.
- Music: `music` in config.js (`in` / `volume`). The synth line is in the comment below it.
- Cape: `prof` + the z-scale/shear loop in lib/world.js (Senad block).
- Huddle camera: `HUDCAM` (f / r / y / lk) in lib/world.js.
- Thumb: `TH_*`, `TH_RAD`, `TH_REST`, `TAPS`.
- Booking transitions: lib/phones.js F (`T0` / `S2` and the done handover at `c.done`).
- Senad's swivel: `c.swivel` in config.js.
- If any cue changes: `npm run build` → `node tools/capture-screens.mjs`.

**Your notes on v7** (timestamp + what you felt, in your own words):


## Round 6 · v5c notes (2026-12-03) · to build → renders/v6

**Owner notes on v5c:**
- Keep Kenan's shocked „ooh", but DON'T cut to the barber there: stay on the robbers and go straight on with „Mjesec dana nas držiš na seenu" and the DMs on the phone.
- Senad saying „Ja sam se zakazo preko aplikacije" doesn't look or sound scared at all: he must be scared (face, body, voice).
- When the robbers see it, ONE of them pulls out his phone and the others crowd in to look at the app with him: more believable.
- The „Zakazano" confirmation is hardly noticeable: show the whole booking flow there (on that robber's phone).
- Kenan's trimmer motion is completely wrong (just going left/right, cable in the air connected to nothing): a cordless battery trimmer, believable cutting strokes.
- Music is still bad: too easy-going and simple; needs complexity and dynamics. → search the web for real tracks, download candidates for the owner to listen to.
- The bottles breaking at the start: too loud and doesn't make sense: remove.
- The even-chiller music switch when Senad turns around: really bad, remove (no dip).

### Built → renders/v6.mp4 · **renders/v6-final.mp4** · Telegram: **renders/v6-telegram.mp4** (1080×1920, crf 20)
1. **No cut to Kenan after the masks.** Kenan's gasp is off-screen, over the last mask. The trimmer clatter is heard, not seen. Then a hard cut to Haris: „Mjesec dana nas držiš na seenu." Then the DMs on the phone, ending on „Dolazimo.". Kenan's pick-up is simplified: when we come back to the room, he is already cutting again.
2. **Senad scared:**
   - Body: hunched, the head sunk, and a fine tremor throughout.
   - Face: eyes wide (bigger, smaller pupils), brows up, mouth open.
   - Hands: the left half-raised in surrender; the right holding his phone out, shaking, toward the four.
   - Voice: Srecko at +34 Hz −10 %, with a built-in tremble (tremolo + pitch wobble), saying „Ja… ja sam se zakazao, preko aplikacije."
   - His Zakazano is brief: a cut straight onto his held-out phone, 1.2 s, with the stripe on „u petak u 19:30."
3. **The huddle + the booking flow:**
   - Haris pulls out his phone, and Emir, Tarik and Dino step in and lean over his shoulders. Shot from his front-left, with the screen glow on their faces.
   - Then Haris's POV at true scale, on the real client flow (lib/screens.js, the same build as ovako-zaradjujes-b): „Kod koga ćeš?" Kenan → Nastavi → Petak 23. → 20:00 → „Zakaži · 15 KM" → „Zakazano · Vidimo se u petak u 20:00."
   - An IK thumb taps the real rows, each tap with a click. The screens stagger in element by element.
   - Zakazano stays on screen for 1.6 s, with the stripe at +0.62 s. Then back to the room.
   - The per-robber booking beat is gone.
4. **Kenan's trimmer:**
   - A cordless trimmer (body, grip band, metal blade housing, teeth, LED), with **no cable**.
   - It lies across the palm, the fingers wrapped round it, the forearm along it.
   - Strokes run every 0.5 s: blade on the head, a short upward stroke against the grain on the side the camera sees (temple → behind the ear), a flick out at the top, then an arc back to the next spot, which moves round the head.
   - His free hand rests on the crown and steadies the head.
   - This applies at frame 0 and again after the booking.
5. **SFX:** the bottles row is removed (there was no visual tied to it). Everything else is kept. Added a soft flip on the booking summary, and the notification on Zakazano.
6. **Music:** the deflate/tense switch under Senad is gone, so the music stays at full energy through his line.
   - A swap option is added: `music: { file, in, gain, fadeOut }` in config.js gives one continuous, unlooped read from `in`, with a fade-out at the end. `file` takes priority over `synth`.
   - v6 still uses the synthesized bed. The music candidates are in `source/music-candidates/` (another agent's folder).

### Measured
- Length 33.82 s (`maxLength` 34). Mix −14.0 LUFS integrated, true peak −2.2 dBTP (final.mjs). The Telegram file reads −14.1 LUFS.
- `npm run check`: passed, 0 errors.
- Whisper on the final mix, word for word:
  - „Ovo je pljačka. Nećemo pare. Hoćemo Fade."
  - „Mjesec dana nas držiš na **sino**."
  - „Ja, ja sam se zakazao. Preko aplikacije."
  - „Hoćeš li je za svoj salon? Napiši frizer u komentar i dobije besplatno!"
- Cuts found at 30 fps (scdet): 2.37 · 10.00 · 13.13 · 16.70 · 17.83 · 18.63 · 22.60. Every cut is at least 0.8 s from the next, so there are no 1-frame flashes. masks→Haris (7.60) and the CTA cross-dissolve fall under the threshold.

### Not heard-verified
- „seenu" is a stand-in. Goran can't say it: „seenu" comes out „seno", „siinu" comes out „sino". The stand-in is spelled „sinu", and the mix still reads „sino". The real take must say „siinu".
- Whether Senad's tremble sounds scared rather than robotic. It is synthetic: tremolo plus pitch wobble on edge-tts.
- How loud the off-screen gasp and the clatter are against the bed.

### Weakest shots
- **Huddle (17.8–18.6):** the heads do lean in and the phone glow is on them. But the phone itself is seen almost edge-on in Haris's hand, so the crowding reads, but "what they're looking at" only lands with the POV cut.
- **The thumb (18.9–21.6):** a stylised capsule thumb, fairly thick. On the time tap it covers part of the drum. At rest it lies along the left edge.
- **The trimmer flick (e.g. 0.35–0.4):** the hand lifts high for a frame or two on the flick. It reads as a flourish, but it is the least natural part of the stroke.
- **Senad's swivel (13.1–13.4):** we see the back of his head for about 0.3 s before he turns to face us.

### Edit points
- Senad camera: `senCam` in `camAt` (lib/world.js). Zakazano cut: `ZK_D0` / `ZK_D1`. Huddle camera: the `t < c.flowCam` block. The crowd offsets are in `HUDDLE`.
- Thumb: `TH_B0` / `TH_R` / `TH_L1` / `TH_L2` / `TH_REST`, with the tap points in `TAPS` (screen px).
- Strokes: `STROKE`, `strokePhi`, `strokeAt`.
- Booking copy and picks: `window.Z.bookingFlow` (config.js). Tap timings: `c.fTap*`. If any cue changes, rebuild, then re-capture the screens.
- Music swap: see the comment at `music:` in config.js.

**Your notes on v6** (timestamp + what you felt, in your own words):


## Round 5 · 2026-12-03 · renders/v5c-final.mp4 (Telegram: renders/v5c-telegram.mp4) · script v4 (approved 2026-12-03)

**Owner notes on v4:**
- Haircuts are crazy: everyone has some object levitating above the head; hair on everyone is messed up (the main cop has something on his eyebrows and an object on top of his head).
- Every robber's nose pokes out of the mask.
- Still feels off. When they burst in: missing scared sounds from the client in the chair and the barber; missing bang sound effects.
- „Pa što mi se niste javili?!" / „Mjesec dana ti pišemo!": the idea may be OK, the lines are off.
- The cops part is weird: ditch them.
- MUSIC is really bad: far too chill; everything here should be dynamic and fast-paced. SFX are good. Fingers on the phones are OK.

**Script v4 (approved):**
1. Kenan mid-cut on Senad → SLAM (+ bangs) → Senad and Kenan scared (yelps/gasps) → Haris „Ovo je pljačka." → „Nećemo pare." → crew „Hoćemo fade." → four masks off on four beats.
2. Kenan: no words, a gasp, drops the clipper.
3. Haris, cold: „Mjesec dana nas držiš na seen." → Kenan's phone: the unanswered DMs pile up, the last from Haris: „Dolazimo."
4. Senad (still in the cape, shaky, raises a hand): „Ja sam se zakazao preko aplikacije." → his phone: the real Chairo „Zakazano" screen.
5. The robbers stare at him, at each other, quietly pull out their phones, tap, book. Kenan goes back to cutting Senad.
6. Shared CTA + „Šišaj. Ne dopisuj se."
Dropped: the cops, the siren, „Pa što mi se niste javili?!", „Mjesec dana ti pišemo!".

**Built (v5c = the delivery. v5 had a camera move through a robber's arm at 17.43–17.63. v5b fixed it but buried the door BANG under the drop. v5c is v5b's picture, frame-identical, with the door rebalanced. All three are kept.):**
- **Story v4.** Cops, siren, v04 and the old v05/v06 are gone.
  - Kenan after the masks: a sharp gasp, his hands go to his chest, and the clipper falls from his hand and clatters on the tiles (7.64 / 7.82 / 8.24).
  - v05, Haris cold and flat: „Mjesec dana nas držiš na seen." (8.52–10.73), then Kenan's DM POV; „Dolazimo." lands on the build's hit at 13.13.
  - v06, Senad (14.68–17.05): he swivels round in the chair, still in the cape, and raises his left hand.
  - His right hand holds the phone toward the four (not to the lens). The camera arcs over his shoulder onto the real „Zakazano": Petak 23. oktobar, **19:30 – 20:00**, status 19:52; stripe on „u petak u 19:30." at 18.37.
  - Then the four stare at Senad (19.22) and at each other (19.72), phones out, three taps. Haris's POV: his „Zakazano" (20:00 – 20:30). Kenan picks the clipper up and is cutting again at 21.36. Then the CTA and logo.
- **Hair and masks.** All haircuts are now shells grown from the skull (`hairShell`), so nothing floats and nothing touches a brow.
  - Haris: crooked bowl. Emir: mullet + shiny bald crown. Tarik: stepped flat-top (lowered so it no longer reads as a hat). Dino: shaved runway. Kenan: fade. Senad: half-done cut.
  - Hair shows only below the mask's peel line, and each nose stays hidden until the peel passes it.
- **Music** (`heist-trap`, tools/build.mjs, 128 BPM, all synthesized):
  - Drums: kick on every beat plus pushes; clap + snare on 2/4; 16th hats with 1/32 and triplet rolls; rim/shaker on the off-32nds.
  - Bass and hook: a distorted sliding 808; a minor detuned-saw brass call/answer hook and a 16th string ostinato, both carved to 35 % under spoken lines.
  - Hits: riser + crash + brass + 808 drop on the slam (sitting a touch under the door), and a brass + 808 slide on each mask.
  - Build: a snare roll speeding up plus a riser into „Dolazimo.".
  - Deflate on Senad: kick + a sad brass note sliding down, then a tense bed (half-time kick, clap, soft hats, 808 8ths, pizzicato, dark drone).
  - Riser + roll into the button; crash on the CTA; bells/pad/brass under the logo. The voice duck went from −7 to −5 dB.
- **SFX.**
  - Burst-in: door-kick BANG (1.8; the slam drop now enters 60–120 ms after it and lower), door into the wall, bottles knocked over, Senad's yelp, Kenan's shout.
  - After the masks: Kenan's gasp, then the clipper clatter.
  - All CC0 from Freesound; sources and cuts are in NARACIJA.md. Each is one sound per beat, with tails ≥ 300 ms (the yelp is padded).
- **Voices.** edge-tts stand-ins: Haris cold `bs-BA-GoranNeural` −4 % −6 Hz; Senad `hr-HR-SreckoNeural` −6 % +22 Hz (higher and smaller than Haris).
- **Docs.** config.js → NARACIJA.md (table, v05/v06 prompts, vocal SFX) → the SPEC.md v4 block.
- **Tooling.**
  - Head QA grid: `window.__plHeads = 1` renders all six heads × front / 3/4 / profile / back-3/4.
  - phones.js has a Z2 screen (Haris's 20:00 booking); capture-screens.mjs captures it.
  - Two template-literal `querySelector`s were replaced (StaticGuard).
  - The limiter ceiling went from −1.5 to −2.5 dBFS (true peak).

**Measured:**
- **Length and loudness.** 32.41 s (target ≤ ~32). v5c-final: −14.0 LUFS, true peak −2.1 dBTP. Telegram file: −14.1 LUFS. No silence > 0.3 s at −45 dB.
- **`npm run check`:** 0 errors, 0 warnings (lint, runtime, layout, motion, contrast 9/9, craft, audio).
- **Whisper (`--free`) on the full mix**, word for word: „Ovo je pljačka." (v5c mix: „pljančka", near-exact; the crash tail sits under it) · „Nećemo pare." · „Hoćemo fade." · „Mjesec dana nas držiš na sin." (the stand-in „siin" = the slang „seen") · „Ja sam se zakazao preko aplikacije.".
- **Music onsets per second** (STFT spectral flux; v4 = the v4 music code laid on the v5 timing):

  | section | v4 onsets/s | v5 onsets/s |
  |---|---|---|
  | whole film | 8.0 | 13.6 |
  | hook + masks | 7.8 | 16.1 |
  | Kenan + Haris | 7.7 | 15.3 |
  | DM build | 7.6 | 15.3 |
  | after the hit | 9.5 | 10.4 |
  | Senad's tense bed | 8.8 | 11.8 |
  | button | 6.9 | 13.7 |
  | CTA | 9.4 | 15.9 |

- **Music RMS per 50 ms.** Mean −20.5 dB (v4: −23.6).
  - The only run under −30 dB is the intended deflate dip: 14.35–14.50 (0.2 s, low −32.8).
  - Two single frames sit at −30.6 (4.05, 26.55), and 31.2 is in the end fade.
  - v4 had 40 frames under −30, as low as −38.
- **SFX over the bed** (v5c; RMS / peak difference in each window): door BANG −3.7 / **+2.9** (its transient leads the drop) · yelp +3.3 / +5.9 · wall bang +3.6 / +7.1 · shout +3.6 / +5.5 · bottles +4.0 / +7.3 · gasp +4.4 / +6.1 · clatter −8.1 / +5.0 (a short tick on a sustained bed).
- **Cut audit at 30 fps.** Every hard cut lands on a cue: 2.37 · 3.77 · 5.33 · 5.93 · 6.40 · 6.87 · 7.50 · 8.43 · 10.80 · 14.20 · 19.23 · 20.77 · 21.37. No 1-frame flashes.
  - 10.8–11.03 is the DM phone rising into frame (motion, not a cut).
  - In v5, 17.43–17.63 flew through a robber's arm. v5b/v5c arc the move round Senad's shoulder; max diff there is 28.8, smooth.
- **Head grids:** every head is on the scalp, front / 3/4 / profile / back, at 3.0 · 5.55 · 6.45 · 7.4 · 12.0 · 19.8 s. No nose shows through a mask at any angle. Kept: renders/v5-heads-6.45s.png (mid-peel), renders/v5-heads-19.8s.png (all unmasked).
- **Contact sheet:** renders/v5b-sheet-0.25s.jpg (picture = v5c). Zakazano close-up: renders/v5b-zakazano-18.6s.png.

**Not heard / not verified:**
- Nobody has listened on a phone speaker.
- The "aggressive" feel of the music is judged from density, RMS and spectrograms, not by ear.
- Whether the yelp/shout/gasp read as Senad and Kenan and not as stock sounds (they are different people's voices from the stand-ins).
- Whether „siin" sounds like „seen" to a Bosnian ear. The real take must say „seen".
- The door BANG vs the drop balance on small speakers.

**Weakest shots:**
1. **Kenan's pickup (20.8–21.4).** The crouch happens mostly during Haris's POV; we see him rising with the clipper, but not the grab.
2. **Senad's medium (14.2–17.1).** The raised hand is large at the frame's right edge, and the face sits off-centre.
3. **Haris's POV (20.74–20.9).** The screen is dark for the first frames before the „Zakazano" stagger.
4. **Bottles.** Heard on the burst-in but never shown.
5. **Fingertip "beads"** on the phone holds (both phones), visible in the close-ups.

**Edit points (config.js):**
- v05 `gap: 3.4` (Kenan's gasp + clatter shot length).
- v06 `gap: 3.95` (the „Dolazimo." hold, ≈ 1.05 s; 4.0 pushes the film to 32.88).
- Line volumes: v03 1.3 (crew 0.10 / 0.08), v05/v06 1.25.
- Burst-in SFX gains in `sfx` (`slam` rows); `music.volume` 0.4; the slam drop line (`crash(drop + 0.12 …`) in tools/build.mjs.
- Deflate length = `DEF0`…`DEF1` in tools/build.mjs.
- The ZAK camera arc (`0.3 * sin`, lift `0.22 * sin`) in lib/world.js camAt.

**Your notes** (timestamp + what you felt, in your own words):


## Round 4 · 2026-12-02 · renders/v4-final.mp4 (Telegram: renders/v4-telegram.mp4) · script v3 (approved 2026-12-02, owner + orchestrator)

**Script v3 (the DM motive):** clients who DM have to rob the shop; the ones who book in the app (even the cops) just walk in. Pays off „Šišaj. Ne dopisuj se."
1. Kenan mid-cut on Senad → SLAM → Haris „Ovo je pljačka." → „Nećemo pare." → crew „Hoćemo fade." → four masks off on four beats (home-cut disasters). (as v3)
2. Kenan, shocked: „Pa što mi se niste javili?!"
3. Haris, offended: „Mjesec dana ti pišemo!" → quick cut to Kenan's phone: a pile of unanswered DMs from Haris/Emir/Tarik/Dino over a month („Termin?", „Termin??", „Kenane"…), the last one from Haris yesterday: „Dolazimo."
4. Siren, cops crash in, everyone hands up. Lead cop, deadpan: „Mi smo zakazani u osam." He holds up his phone: the real Chairo „Zakazano" screen (Fade, 20:00, Brko Barber).
5. The four robbers stare at the cops, then quietly take out their phones and book. Kenan goes back to Senad. (No bench, no haircut montage.)
6. Shared CTA (comment mode + „Hoćeš li je za svoj salon?") + logo close „Šišaj. Ne dopisuj se." (CTA easily removable later.)
Dropped from v3: „Šta vam je, zašto ovo?", the „Dugo se nismo vidjeli" reminder and the phones-up beat, the bench and its three fades.

**Your notes** (timestamp + what you felt, in your own words):
- 

**Built:**
- Hook 0–7.0 s untouched (as v3). Masks off 5.16 / 5.63 / 6.09 / 6.56.
- 7.03 whip to Kenan: arms open, palms up, „Pa što mi se niste javili?!" (7.22–8.80). 8.90 cut to Haris: chin up, open hand at
  Kenan, „Mjesec dana ti pišemo!" (9.02–10.60, a faster +16 % Goran take).
- 10.64 Kenan's POV (his head hidden): he pulls the phone out of the apron and brings it up to his eyes (0.46 s, no pop, the camera
  pushes 0.43 → 0.37 m, fov 40 → 30). The screen is a plain dark Instagram-style group DM: „Haris, Emir, Tarik, Dino · Grupa · 4
  osobe", stacked portraits, date stamps, name + avatar + grey #262628 bubbles at 18 px, the „Poruka…" composer. No ticks, no green
  or blue bubbles, no wallpaper, nothing from Kenan. Five messages stagger in 0.27 s apart (22. sep Haris „Termin?" · 29. sep Emir
  „Termin??" · 4. okt Tarik „Ima li šta subota?" · 11. okt Dino „Kenane" · 17. okt Emir „Halo?"). „Jučer 23:47 · Haris ·
  Dolazimo." pops in last at 12.66 on a music hit (kick + keys chord + bass); the white stripe passes over it at 13.06; held to 14.06.
- 14.06 siren, flat blue/red, a reverse wide: everyone turns to the door, hands up (dryers stay in hand). 14.77 door wide, cops in
  at 15.00, two helmets off at 15.47 / 15.94. The siren is out at 16.10, 0.2 s before the cop speaks; no mouth moves under it.
- 16.30 the cop's medium, „Mi smo zakazani u osam." (16.30–18.16). From 17.99 he draws the phone out of his vest (no pop) and
  holds it up at 18.21, screen to the group, natural arm.
- 18.21 → 20.36 the camera pushes onto his phone: the real `Screens.done()` „Zakazano" (Vidimo se / u petak u 20:00. · Kenan, Fade ·
  30 min, 15 KM · Petak, 23. oktobar · 20:00 – 20:30 · U salonu · Brko Barber, Ferhadija 12 · Dodaj u kalendar · Gotovo). The rows
  stagger in from 18.51; the stripe over „u petak u 20:00." at 19.51 (flip-a). Fully readable ≈ 18.9–20.36 (≈ 1.5 s).
- 20.36 button, no voice (≈ 2.1 s): the four look at their neighbours, phones out of the pocket at 20.78 (cloth), three thumb taps
  21.11 / 21.26 / 21.41 (soft clicks), 21.43 Haris's POV onto his own phone: „Zakazano" lands (notification 21.55). 22.03 hard cut
  back to the hook framing: Kenan cutting Senad again, the clipper buzzing into the CTA.
- 22.50 shared CTA (comment mode + „Hoćeš li je za svoj salon?" 23.35, the comment line 25.06), logo close at 30.00 „Šišaj. Ne
  dopisuj se.", end 33.35. Removable via `cta` in config.js (README §4b).
- Music: drop on the slam, stabs on the masks, thin under the DM, the hit on „Dolazimo.", stripped under the siren/cops/Zakazano,
  full again from the button through the CTA.
- Removed: „Šta vam je, zašto ovo?", the reminder phones and the phones-up beat, the bench + fades, Senad's bench button, the gold
  light phase, `benchRobber` / `benchKenan`.

**Measured:**
- length 33.35 s (v3 33.82) · render ≈ 54 s · v4-final −14.1 LUFS / −1.4 dBTP (mix stem −14.1 / −1.5) · `npm run check`: 0 errors,
  0 warnings.
- Music stem RMS per 50 ms: never below −38.0 dB before the last 1.2 s (lowest at 10.25, the DM thin-out); the siren/cop stretch
  14–20.4 s: min −31.5, mean −21.2 dB. The „Dolazimo." hit peaks −10.1 dB against a −17 dB bed. silencedetect −30 dB / 80 ms on
  v4-final: only the end fade (32.69 →).
- Frame diff of renders/v4.mp4 at 30 fps (all 1001 frames): no 1-frame flashes; every hard cut is on a cue (2.37, 3.30, the masks,
  7.03, 8.90, 10.67, 14.07, 14.77, 15.33/15.80 helmets, 18.33, 20.37, 21.43, 22.03). 10.67–10.90 is the phone grab, not a cut.
  0.25 s contact sheets of the whole film looked at.
- Whisper (`transcribe.mjs --free --whole`) on the file AND on its segment of the mix: v04 „Pa što mi se niste javili?" (the
  stand-in is spelled „javvili": plain „javili" came back „jabili" on the mix), v05 „Mjesec dana ti pišemo.", v06 „Mi smo zakazani u
  osam." — all exact.
- Snapshots (scratchpad): DM + „Dolazimo." /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/v4/final/v4_13.4.png (stages 10.8 / 11.5 / 12.9 next to it) ·
  cop line /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/v4/final/v4_16.9.png · Zakazano close-up /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/v4/final/v4_19.9.png (18.8 = drawing in) · robbers booking
  /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/v4/final/v4_20.6.png, v4_21.15.png, Haris's POV /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/v4/final/v4_21.85.png · back to work v4_22.2.png · all 16 on one sheet
  /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/v4/final/keys.png · contact sheets /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/v4/sheet025a.png, sheet025b.png.

**Not heard / not verified:**
- Sound measured, not listened to: the „Dolazimo." hit, pop.mp3 on it, the siren-out timing, the soft clicks on the taps.
- Whisper hears „pišemo." with a full stop: the +16 % take may sound less offended than the „!" asks. Final takes = ElevenLabs
  (NARACIJA.md has the v04/v05/v06 prompts).
- Hands on the phone holds were checked in stills only (10.8–13.4, 18.8–19.9, 21.85), not frame by frame.

**Weakest shots (fix next):**
1. **Fingertips on every phone hold** (DM 11–14 s skin hand, Zakazano 18.5–20.3 black glove, Haris POV 21.4–22.0): four round
   fingertips over the right edge read as a row of beads, big in the DM close-up. Next: fingers wrapping the side (shorter tips, a
   flattened last segment) or a hold with the thumb side to camera.
2. **Siren reverse wide (14.07–14.77):** busy and dark; dryers and cords up, nobody's face reads. Next: a tighter two-shot of Haris +
   Kenan turning, or drop it and cut straight to the door wide.
3. **Button (20.36–21.43):** reads as „they look at phones", but the booking itself is only told by Haris's POV for 0.6 s; the screen
   first shows dark for a few frames. Bodies/limbs and the claw mask glove are unchanged (critique design #10).
- Also: the DM shot's first 0.25 s (10.64–10.9) is the phone coming up with an unlit screen; Kenan's grab is fast.

**Edit points:** cues `dmCut / dmUp / dmMsgs / dolazimo / siren / copLine / sirenOut / zak / zakIn / zakStripe / button / phonesOut /
taps / booked / harisPOV / backCut` in config.js · `dm` and `booking` copy blocks in config.js · lib/phones.js (D thread, Z
Zakazano, sweeps) · lib/world.js: `makeGloveHold` / `holdAt` / `setTap`, `KEN_HOLD`/`KEN_PH`, `COP_HOLD`/`COP_PH`, `robberAt`
(DOOR_LOOK, handsUp, NB, readPos), `kenanAt` (shock, grab, back), `copAt` (vest draw → show pose), camAt shots DM / SIREN 1 / COP
LINE / ZAK / BUTTON / Haris POV · the music block in tools/build.mjs (TH0 / ST1, the Dolazimo hit) · `cta.askGap` (5.19; the brand
snaps to a beat, so small changes move the end by 0.47 s).

## Round 3 · 2026-12-02 · renders/v3-final.mp4 (Telegram: renders/v3-telegram.mp4) · PHASE 6 FIXES (critique-2 + orchestrator list), script v2 unchanged

**Your notes** (timestamp + what you felt, in your own words):
- Nice touches and interesting animations, but the whole video feels off, and the promo at the end feels out of place.
- The barber's shock should stay, but „Šta vam je, zašto ovo?" doesn't fit the next scene: showing a reminder for a cut makes it feel like a stupid reason to raid a barbershop.
- The police could be interesting, but „zakazani u osam" and then he just gives them all a haircut is weird.
- Nobody can connect the promo at the end: why it's there, what triggered it. → story rethink with the owner (Round 4 script).

**Built (story, lines and order exactly as approved in Round 1):**
- Hook: low over the counter edge, Kenan + Senad big in the lower two thirds, the door straight behind them, a warm key on both (frame 0
  = full light). The four hit their marks 0.25 s sooner and „OVO" lands as they do (v01 gap 1.2 → 0.85 s).
- Hook type: fully opaque cream, line-height 1.16 (the Č caron clears the O: no more „OVQ"), centred on x = 540 (140 px both sides),
  140 px, top band; each block now lives inside its own shot (in at max(line, shot start), out by min(next line, next cut)), so
  nothing carries across a cut onto a face. HOĆEMO FADE. is gone 0.45 s before the first mask.
- Cash shot: further back over Haris's left shoulder (his masked head in the edge), Kenan's head low under the type, his wad at the
  chest with bent elbows (no T arms), Haris's dryer lowered (no nozzle). KM notes: green 50 / tan 20 with a portrait + value, bigger.
- Crew shot: Kenan's hands come down to his sides on the cut (no hand poking up).
- Haircuts: Tarik = shaved sides + an off-level ledge + a crooked FLAT-TOP block; Dino's runway = scalp skin, not cream; Haris's
  fringe stays hidden under the mask until the peel passes the brow (no orange shard).
- Dino → Kenan is a hard cut now (the v2 whip swept through a head for one frame at ≈ 7.60).
- Phones: Kenan's hands leave his head while the camera is still on him; the four close up into a tighter line off screen (during the
  Kenan shot); the wide starts 0.2 s before the raise, all four raise at once to chin height, arms out toward Kenan; all four phones
  in frame, the smallest ≈ 200 px tall, the banner card visible on each. The wide holds one beat longer (phonePush = phonesUp + 3 beats).
- Phone close-up: NEW gloved hand built in the phone's frame (one palm, four continuous tapered fingers round the back with only the
  tips over the edge, one thumb low on the other edge, a cuff into the forearm), all of it below the banner. The camera sits on the
  phone's axis with Haris's eyes above the phone, then pushes slowly on into the banner until the siren (≈ 2 s fully readable,
  siren one beat later). Lock screen = the sletis-s-mora `.lk` copied rule for rule (38 px icon, 15/600 title, lock glyph, the two
  buttons, a lit wallpaper); time stamp „sada" (was „jučer"); brighter, narrower white stripe; the stripe tick is flip-a (was sparkle).
- Cops: blue-grey vest with a reflective band and POLICIJA, shoulder pads, blue helmet with a white band and a clear visor, a clear
  shield with POLICIJA, a fill light on them; the siren wide is now in front of the four (nothing in the foreground), the three cops
  fill it. The half beard is brown stubble on one cheek below the lips (no black „open mouth"); the bowl cut has skin above the ears
  and a chopped crooked fringe. No robber mouth opens on the siren flinch any more. The cop medium is looser (vest + shield) with a push.
- Bench: the row wide holds 2 beats and shows all seven (four + three cops), Kenan off to the side; hard cuts to each head;
  Kenan stands front-left of the head, the clipper on the side of the head, the free hand on the near shoulder, both hands off and
  down when the pass is done; the clean fade is a real gradient (skin at the neckline → stubble → dark) with a textured top, Emir's
  bald dome + mullet are wiped away; each finished fade holds clean (Tarik ≈ 0.45 s before the button).
- Senad: hands up beside his head (no T), shot from the other side; the button holds 1.0 s. His „done" side is a real fade.
- CTA (lib/cta.js untouched, copy + voice untouched): the comment is sent as FRIZER finishes typing (not on „i dobij"), so the big
  „Napiši FRIZER u komentar" lands ≈ 0.5 s after the voice says it (v2: ≈ 1 s+ late); ask → line gap 0.25 → 0.12 s; brand close
  rule tightened (line end + 1.0); the camera keeps drifting behind the glass. Logo lines ≥ 2 s (check: 0 warnings).
- Music: a continuous chord pad under the whole bed (louder where it is thin) + a sustained 808 under the phones/siren sections.
- Voices: v01 now spelled „Ovo je pljaćka!" (Goran +6 %) → Whisper „Ovo je pljačka." on the file, the vo stem AND the final mix.
  v03 „Hoćemo fejd." + two Goran layers (−18 Hz „fejt", +12 Hz „fejd") staggered 150 / 300 ms at −15 / −17 dB → Whisper on the
  mix: „Hoćemo fade.", on the vo stem „Hoćemo fejt!". The hr „Koćemo" layers are gone.

**Measured:**
- length 33.819 s (v2 32.88: +0.94 s = the one-beat-longer phones wide, the 1 s Senad button, the 2-beat bench wide and the 2 s logo
  hold the check asks for; the hook is 0.35 s shorter) · render 55 s · v3-final −14.0 LUFS / −1.3 dBTP · `npm run check`: 0 errors,
  0 warnings.
- Music stem: RMS per 50 ms never below −38.2 dB before the last 1.2 s (v2: −84…−92 dB holes). silencedetect −30 dB / 80 ms on
  v3-final: nothing before the end fade (33.21 s).
- Frame diff of renders/v3.mp4 at 30 fps (all 1015 frames): no 1-frame flashes (no frame that differs from both neighbours while
  they match); every cut is on a cue. 0.25 s contact sheets of the whole film looked at.

**Not heard / not verified:**
- Sound measured, not listened to: the pad under the bed, the new v03 gang shout, flip-a on the stripe.
- „pljaćka" is a spelling trick for the stand-in; Whisper says „pljačka" but a Bosnian ear may hear a soft ć. Final takes = ElevenLabs.

**Weakest shots (fix next):**
1. **Phone hand (11.6–13.6 s):** far better than v2 (one hand, below the banner), but from the front the four fingertips over the
   edge still read a bit like a row of black beads. Next: a slightly turned phone so the finger lengths show, or a hold from below.
2. **Bench clipper arm (18.3–21.3 s):** off the faces now, but the clipper hand rises above the head (the fist above the clipper).
   Next: retarget the hand to grip the clipper body from the side (hand frame from the clipper, not the IK target).
3. **Bodies:** the mannequin limbs, vase hoodies and the three-claw mask-pull glove (critique design #10) are unchanged.
- Also: in the phones wide Dino's face sits at the left edge (his phone is in frame); Senad's half cut still reads only half.

**Edit points:** as Round 2, plus `makeGloveHold` / `HOLD_WR` / `solveHold` (phone hand) · `benchKenan` + `BK_OFF` / `sideSign` /
`wipeS` (bench pass) · `fadeTex` / `topTex` (clean fade) · `polTex` + cop gear in the `cops` block · `hookKey` / `copFill` (lights) ·
the compression in `robberAt` (LAT0 / DEP0) · `#hook` CSS in index.html + the shot-bound blocks in lib/film.js · the CTA override
block after `ChairoCTA.cues` in config.js · the pad block in tools/build.mjs.

**Critique items (critique-2.md), status:**
| item | status | proof |
|---|---|---|
| bench forearms / Emir dome + mullet / fade = cap (design 1, readability 6, pacing 7) | fixed (arm angle partly, see weakest 2) | /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/final3/v3_19.0.png, v3_21.5.png |
| phone hand donuts + face cut (design 2) | fixed, hand still the weakest | /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/final3/v3_12.4.png, v3_13.4.png |
| phones-up wide (design 3, readability 5, pacing 8) | fixed | /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/final3/v3_10.5.png |
| 7.60 pass-through (design 4) | fixed (hard cut; frame diff clean) | /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/final3/v3_7.6.png |
| cops / beard mouth / bowl cut (design 5, readability 1, pacing 4) | fixed | /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/final3/v3_14.1.png, v3_16.2.png |
| hook type over faces + OVQ + off-centre (design 6, readability 2/3/9/10, brand 1/2) | fixed | /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/final3/v3_1.6.png, v3_2.9.png |
| frame 0 thumbnail (design 7, readability 4, pacing 5) | fixed | /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/final3/v3_0.0.png |
| cash gag nozzle / notes / T arms (design 8) | fixed (Haris = head + shoulder edge, swat arm) | /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/final3/v3_2.9.png |
| Tarik + Dino haircuts (design 9) | fixed | /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/final3/v3_6.3.png |
| mannequin bodies / claw glove (design 10) | NOT fixed (budget; untouched) | – |
| mask fringe poke (design 11) | fixed | – |
| Senad T-pose / button length (design 12, pacing 11) | fixed (half cut still weak) | /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/final3/v3_21.9.png |
| „je" never defined (readability 7), kicker ≠ ask (brand 10) | NOT fixed: shared CTA copy, owner question | – |
| notification late/short (readability 8, pacing 3) | fixed | /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/final3/v3_13.4.png |
| shop sign mirrored (readability 11, brand 9) | fixed | /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/final3/v3_21.9.png |
| CTA centring (readability 12) | not changed (template; check passes) | – |
| „jučer" (brand 3), banner not sletis (brand 4), hands over banner (brand 6), dead lock screen (brand 7), stripe + sparkle (brand 8) | fixed | /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/final3/v3_13.4.png |
| push = product demo, static (brand 5) | fixed (on-axis with his eyes above, continuous push) | /private/tmp/claude-501/-Users-admin-dev-personal-chairo-promo-worktrees-video-template/877d5efa-bb0a-4bea-9373-7bc5c542db05/scratchpad/final3/v3_12.4.png |
| logo draw a pop (brand 11) | NOT changed (template default; would need drawDuration in cta config) | – |
| v01 pljačka (pacing 1), v03 smeared (pacing 6) | fixed (Whisper) | – |
| music drops out (pacing 2) | fixed (RMS + silencedetect) | – |
| CTA stall + type lag (pacing 9) | fixed partly (type ≈ 0.5 s after the voice, scene drifts) | – |
| locked-off talking shots (pacing 10), siren blip (pacing 12) | cop medium pushes; siren still ≈ 1.6 s | – |

## Round 2 · 2026-12-02 · renders/v2-final.mp4 (Telegram: renders/v2-telegram.mp4) · BUILD-OUT (Phase 5), script v2

**Your notes** (timestamp + what you felt, in your own words):
-

**Built (script v2, text exactly as approved):**
- Hook: frame 0 = Kenan mid-cut on Senad (clipper strokes on the long side, free hand on the head, clipper buzz), camera already
  dollying from behind the counter, the shut door + night street behind them. Beat 1 (0.47 s) = the drop: the door is kicked open
  (0.09 s, bounces off the wall), the four RUN in (feet alternate) to a wedge facing Kenan, dryers aimed at him; Senad's hands go up.
- Big type, word by word with the voice, top band, clear of the right rail: OVO JE / PLJAČKA. (v01) → NEĆEMO / PARE. (v02) →
  HOĆEMO / FADE. (v03), each block replacing the last, gone before the first mask. „FRIZER." removed from the hook.
- Cash gag: Kenan pulls a wad of KM out of his apron and holds it out; on „pare" Haris's left hand swats it away, the notes fly
  and flutter to the floor (over Haris's left shoulder, his dryer aimed at Kenan in the foreground). The other three lower their
  dryers when Haris takes over.
- v03 „Hoćemo fade." = Haris + three layered stand-in voices (new `line.with` layers in tools/build.mjs: same start, −6/−9/−10 dB,
  panned, low-passed).
- Masks off on four beats (timing as v1). Haircuts far more exaggerated: crooked mushroom bowl with a slanted ragged fringe +
  notch (Haris), mullet with a big shiny bald patch tipped to the front (Emir), hard stepped flat-top (Tarik), wide shaved runway
  (Dino). Peel arm: elbow swings out, chin dips then lifts, the bunched mask comes down beside the face (not in front of it).
- Kenan „Šta vam je, zašto ovo?" (clean whip from Dino, hands on head, clipper still in hand).
- Phones: the robbers swap hands off screen (during the Kenan shot): phone in the right hand, dryer hanging in the left. On the
  beat all four raise their phones AT ONCE (one cloth sound), screens to Kenan's eyes, upright, no roll, never re-posed to the
  lens. Hands: kit.js makeFaceHold gloved hand (full-width fingers Ø 17 mm round the edge, thumb over the other edge), solved
  BACKWARDS from the phone pose so the phone is upright. Screen: ONE lock screen on all four (raise-to-wake: wallpaper + date +
  19:41 fade up, then the banner staggers in: card → icon → title row → body), the established iOS banner from sletis-s-mora
  (.nf: 8 pt margins, r 24, 44 pt icon, 18 / 15 / 13 pt) at TRUE scale on the 390 × 844 pt screen, body wraps to two lines,
  time stamp „jučer"; then push in on Haris's phone (whole phone in frame, banner in the upper third) + the white stripe.
  Lock screen: petak, 23. oktobar · 19:41 (night, before the cops' 20:00).
- Removed: Kenan's desk phone + the four „Novi termin" cards, „Ovo nije moj rad.", „Ko vas je ovo šišo?!", the ★ line + its
  subtitle, the pointing beat, the duffel.
- Siren: the real recording now FADES OUT (0.5 s) and is gone 0.2 s before the cop speaks (`sfx` tuples take an `until` cue now);
  mouths move only on their own voice lines (the robbers' flinch no longer opens the mouth). The blue/red flashing continues,
  softer, under the line. Three cops, the third keeps his helmet on. Cop vest is a rounded capsule now (was a box).
- Bench: warm key + a warm point light on the row; a crane to the row, then a tight track on Haris, Emir, Tarik as Kenan's clipper
  passes over each head: the old cut is wiped away behind a moving clipping line, the clean fade (light short sides, dark top)
  shows in front of it, 2.5 beats per head, clipper buzz on each. Senad half cut, hands up = the button.
- CTA: comment mode WITH the ask line („Hoćeš li je za svoj salon?"), logo close with its full hold (lines ≥ 2 s; check: 0 warnings).
- Bodies: robbers wear a soft lathe hoodie (hem → belly → chest → shoulders), rounded pocket, hood; the boxy chest/hem is gone.
- Music re-timed: hats + low bass under the clipper from frame 0, a snare roll into the door, FULL DROP on the slam, one stab
  per mask, thins to 808 + hats from the phones, strips to kick + hats under the siren, snare roll into the bench, full on the
  bench, biggest at the CTA, logo bells. Never drops out at a cut.
- SFX (CC0, Freesound, no attribution required; cut with fades only, tails ≥ 300 ms): boots.mp3 = 235470 „Running_Boots_medium_speed"
  (1.70–3.65 s) · cloth.mp3 (the mask pulls) = 590318 „SFX_STICKERRIPPER_fabric_14" · cloth2.mp3 (four phones up) = 235243 „Jacket
  Rustle_Aggressive 2" (0–0.75 s) · cash.mp3 (notes flying) = 447458 „paper money sound" (0.80–1.90 s). Unused, removed from the
  cues: scrape (drawer), flap (point), buzz (pings), duffel.

**Measured:**
- length 32.881 s (mp4 32.90) · render 52.5 s · v2-final −14.1 LUFS / −0.9 dBTP · `npm run check`: 0 errors, 0 warnings.
- Stand-in voices listen-tested with `node tools/transcribe.mjs <file> --free` (Whisper medium): v02 „Nećemo pare." · v03 „Hoćemo
  fade." · v03c „Hoćemo fade." · v04 „Šta vam je? Zašto ovo?" · v05 „Mi smo zakazani u osam." all come back word for word.
  v01 comes back „Ovo je piacke." (also at +0 %: Whisper's ear for „pljačka", the take sounds like the word but is not proven);
  v03b / v03d (hr voices, layered quiet) come back „Koćemo fejde" (the hard Croatian H). v1's cop voice came back „krđo medidol
  ogilji" = the gibberish the owner heard.
- Snapshots looked at: every v2 QA time (SPEC → QA v2) + a 0.25 s contact sheet of renders/v2.mp4 (all frames): no 1-frame
  leftovers seen at the cuts, phones stay in the hands (no popping, no clipping through the gloves), the type never sits on a
  mask face.

**Not heard / not verified:**
- Sound is measured, not heard: the bed under the type, the layered crew line, the siren's fade against the music, the new CC0 sounds.
- v01 „pljačka" not confirmed by Whisper (see above); listen to it.
- The bench clipper-pass reveal reads in the snapshots but the moving line is not frame-audited at full size.

**Weakest shots (fix next):**
1. **Bench close-ups (17.3–20.8 s):** Kenan's forearm is a big tan block crossing the top of frame on every head, and the
   old → clean change reads only half (similar hair colours on Emir). Fix: camera on the far side or Kenan stands behind the
   bench end, a brighter clean fade, a shorter forearm in frame.
2. **Crew + phones-up wide (3.75–5.3 s, 9.4–10.3 s):** Kenan's raised hand pokes up in the foreground; the four are readable but
   small. Fix: raise the camera / drop Kenan's hand to his chest earlier, tighter framing on the four.
3. **Cash shot (2.34–3.75 s):** reads (wad, swat, notes fly) but Kenan sits left of centre and the notes are small; the hook's
   last 0.1 s of HOĆEMO FADE. overlaps the first mask framing.
- Also rough: the cops' run-in is still a slide-ish gait; Senad's long side is a plain hemisphere.

**Edit points:** type → `config.js hook` + `lib/film.js` · times → `config.js cues` · shots → `lib/world.js camAt` · poses →
`robberAt / benchRobber / kenanAt / benchKenan / senadAt / copAt` · haircuts → `haircut()` (+ `clipHair` for the pass) · phone hold
→ `solveHold` / `phonePoseQ` · phone screen → `lib/phones.js` (then `node tools/capture-screens.mjs`) · music → `tools/build.mjs`
(pljacka v2 bed) · SFX → `config.js sfx / sfxLists` · voices → `config.js voices` (pitch now supported).

## Round 1 · 2026-12-02 · renders/v1-final.mp4 (Telegram: renders/v1-telegram.mp4) · ROUGH ANIMATIC (Phase 4)

**Your notes** (timestamp + what you felt, in your own words; "feels slow at 0:07" is perfect):
- Hook needs fixing: the door is opening in the background while nothing changes.
- New opening: the barber is cutting the client's hair, then the door SLAMS and the guys pop in fast: „OVO JE PLJAČKA." „NEĆEMO PARE." „HOĆEMO FADE."
- Instead of „Ko vas je ovo šišo?!" something like „Šta vam je, zašto ovo?"; then they ALL raise their phones at the same time: the „Dugo se nismo vidjeli" reminder.
- „Make fucking sure the notification is nicely made in the phone": the notifications look bad and scaled up.
- Cut the close-up on the desk with the new reservations popping in. Cut „Ovo nije moj rad." („the worst sentence I heard ever").
- The cops' voice is gibberish, not any language. The siren plays while the cop opens his mouth, as if he's making that sound.
- Mask timing (one per beat): OK as is. Keep the 3rd cop. Length: as much as it needs to be nice, try not to go far above 33 s.

**Orchestrator's notes (from the v1 contact sheet):**
1. Hook too weak: frame 0 showed only a small „FRIZER." top-left. The hook line must be BIG and readable the moment it's said.
2. The „Dugo se nismo vidjeli" push was a small card on a lock screen (now: a real iOS notification at true scale, see the owner's note).
3. The bench ending is stiff and dim; the three fades are a hair swap, not a visible clipper pass.
4. The bad haircuts don't read in 3D (they look like normal hair): far more exaggerated (crooked bowl fringe, visible bald patch, hard step, shaved stripe). This is the core joke.
5. Bodies still blocky mannequins; the mask-peel arm is stiff.
6. The lock screen shows 17:52 dusk against full night outside.

**Script v2 (approved 2026-12-02):** Kenan mid-cut on Senad from frame 0 → door slams (drop), four masks pour in → Haris „Ovo je pljačka." → Haris „Nećemo pare." (shoves the cash away) → crew „Hoćemo fade." (each line as big type) → four masks off on four beats → Kenan „Šta vam je, zašto ovo?" → all four raise their phones at once, the Chairo reminder „Dugo se nismo vidjeli" on each (push in on Haris's phone) → siren, cops crash in, helmets off (no mouth moving during the siren) → cop „Mi smo zakazani u osam." → bench + three visible fades → Senad button → CTA WITH „Hoćeš li je za svoj salon?" + logo close. ~32–33 s. Dropped: „FRIZER.", ★ „Vrati nam stare fejdove." (and its subtitle), „Ko vas je ovo šišo?!", „Ovo nije moj rad.", Kenan's desk phone with the four „Novi termin" cards.

**Built (Phase 4, path A "Noćna radnja"):**
- Owner changes applied first: v06 „Mi smo zakazani u osam." · pushes `Haris/Emir/Tarik/Dino: Fade, pet 23.10. u 18:00 / 18:30 /
  19:00 / 19:30` · lock screens „petak, 23. oktobar · 17:52" (dusk, before the bookings; the cops' 20:00 is the next slot) ·
  clean whips allowed (whip to Kenan, whips between the four faces) · the ★ subtitle in the standard box · flat blue/red cop
  light, no bloom · CTA without the ask line (≤ 30 s). config.js, SPEC.md, NARACIJA.md updated; `npm run build` rerun.
- `lib/world.js` (new): the whole 3D film as a pure function of film time. The shop faces the street door (direction A set),
  counter + till + drawer with KM notes, bench on the left wall, Kenan's phone lying on the counter, the door bouncing off the wall
  on frame 0. One robber rig ×4 (kit person + thicker limbs + hoodie + NEW rounded shoulders/trapezius + gloves) with swappable
  haircut heads (fringe · mullet + bald patch · stepped fade · shaved runway · clean fade for the bench).
  **Mask = a knit sphere with real alpha eye/mouth holes**; the peel is a clipping plane that climbs neck → crown with a rolled
  rim riding on it while the left hand pulls up from the crown (0.17 s, one eased move, ends ON the hit), then the bunched mask
  stays in the hand. Dryers: relaxed pistol grip after the orbit (elbow down, nozzle down-forward), aimed at the lens in the hook.
  Senad: new cape (a drape, not a cone), half cut (long side / done side), hands up with a small tremble.
  Three cops: helmet + visor, vest, plain shield (no insignia); helmets lifted off on the two hits; bowl cut / half beard / helmet on.
- Shots (all in config cues): hook POV push → 90° orbit round Senad → counter push (duffel slam, drawer, tilt up to Haris) → four
  faces, one per hit, clean whip between → ★ push behind the counter → whip to Kenan (hands on head) → pointing two-shot → push into
  Haris's phone (gold flood out of the screen) → crane down onto Kenan's phone (four cards) → rack up to Kenan → siren wide (blue/red)
  → two helmet push-ins → cop medium → bench crane + three fades → Senad button → pull back under the CTA glass.
- `lib/phones.js` + `tools/capture-screens.mjs`: the two real DOM screens captured to frames (L: the lapsed push as ONE big card,
  icon → title → body staggered in from 0, then the white stripe; K: four „Novi termin" cards stacking). Re-run
  `node tools/capture-screens.mjs` after any cue/screen change.
- `lib/film.js`: hook type (FRIZER. on frame 0, OVO JE PLJAČKA. slams on „OVO", rides up with the orbit), the ★ subtitle, the CTA
  over the continuing scene (dark glass 0.55 + 14 px blur), going deep for the logo close.
- Music (tools/build.mjs): a **basic** synthesized 128 BPM F-minor trap bed: full drop on the door kick, a stab chord per mask,
  thins to bass + hats under the app beat, strips to the kick under the siren, full again on the bench, 16ths under the CTA.
  **The full trap arrangement (808 slides, snare rolls, a real brass hook) is Phase 5.**
- SFX: CC0 from Freesound in `assets/sfx/dl/` (licence: CC0 1.0, no attribution required): door-kick.mp3 = 767041 "Metal Door
  Impacted, Swings open" (DeqstersLab) · duffel.mp3 = 399243 (Anthousai) · siren.wav = 159754 "MISC_Police_Siren_Various_Stationary_001"
  (conleec), 0.2–4.1 s, faded · shields.mp3 = 792354 "riot shields testudo" (Diasyl) · velcro.mp3 = 240475 (Godowan); door-kick2.mp3
  (411694, deoking) downloaded, unused. **Still placeholders (CC0 to fetch in Phase 5):** four different cloth/mask pulls (now one
  repo flap ×4), the till drawer (repo scrape), arms snapping out (repo flap), boots on the crash.

**Measured:**
- length 29.838 s (≤ 30; the mp4 container reads 29.87) · render 48 s · v1-final −14.0 LUFS / −1.4 dBTP · `npm run check`: 0 errors, 4 warnings (the logo close lines hold
  1.3–1.9 s, < 2 s: the 30 s trade-off from the script phase) · voice: edge-tts stand-ins.
- Snapshots looked at (every SPEC QA time + extra): eye level everywhere (the one look down is Kenan's phone on the counter),
  masks read as 3-hole balaclavas, the peel shows the rolled rim, dryers read (nozzle, grille, cord), the push card and the four
  cards read at full size, the ★ box sits below centre, the hook type in the top safe band.

**Not heard / not verified:**
- Sound is measured, not heard: the bed's balance, the siren level against the music, the stab chords, the SFX placement.
- The CTA dark glass `backdrop-filter` blur over the WebGL canvas (looked right in snapshots; check it in the video).
- Every frame was not audited one by one: snapshots at QA times + a 0.5 s contact sheet of renders/v1.mp4 (all 60 frames looked at: every shot reads, the CTA glass blurs the scene); 1-frame leftovers at
  cuts are unlikely (one pure render function, cuts are cue comparisons) but not proven frame by frame.

**Weakest shots (fix next):**
1. **The four face beats (4.4–6.6 s):** 0.32 s full face each, then a 0.07 s whip — the beat grid (one mask per beat) leaves no
   more; reads busy. Fix: two masks per bar (every 2nd beat) or hold Dino longer; poses of the peel arm are still stiff.
2. **The bench row (18.75–20.6 s):** dim, Kenan's clipper barely in frame, the fades are a hair swap more than an action.
   Fix: brighter warm key on the row, a tighter track on each head as it gets cut, a mirror glance.
3. **The duffel/drawer push (2.8–4.4 s):** the duffel slam is fast and small in frame; the drawer reads as a dark box.
   Fix: drawer front facing the lens, a brighter till, the cash in frame centre before the tilt.
- Also rough: the pointing two-shot (stick arms), the cops' run-in (no real gait), bodies still a bit blocky (hoodie = boxy chest).

**Edit points:** hook type / subtitle → `lib/film.js` + `config.js hook` · every time → `config.js cues` · shots → `lib/world.js camAt`
(one block per shot, in film order) · poses → `robberAt / kenanAt / copAt / senadAt` · haircuts → `haircut()` · mask → `makeMask /
setPeel` · light/grade → `lightAt` + `GRADE` · phone screens → `lib/phones.js` (then `node tools/capture-screens.mjs`) · music →
`tools/build.mjs` (the pljacka bed block) · SFX → `config.js sfx / sfxLists`.
