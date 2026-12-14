# Chairo — "31. decembar" · review log

<!-- One section per round (STYLE.md §11): the owner's notes verbatim, what changed, what was measured, what was NOT
     heard/verified, the weakest shot. Every internal re-render gets its own number. -->

## Round 1 · 2026-12-11 · renders/v1.mp4 (Telegram copy: renders/v1-tg.mp4)

**Your notes:**
-

**Built:** (build subagent, first cut from NARACIJA/SPEC; nothing committed)
- v01 frame 0 in full light: the shop dressed for 31.12 (snow on cornice/sign/roofs/sill/sidewalk, falling snow, a chasing string of warm lights, decorated fir by the door, firs where the palms were), Kenan cutting Senad, couch full + two standing, everyone in beanies/scarves, three faces pressed on a new back-wall window and two behind the door glass; slow push; on "fade do šest" a punch to the clock (15:58→16:00), every head/eye turns to it.
- v02 whip to the door: Kenan leans out, finger up, "Dođi rano!" bubble; Mirza (orange, curly) in the doorway nods, thumbs up.
- v03 CCTV style break (~2.3 s): screen-space feed of the shop front from across the street; grayscale + contrast, per-frame grain, scanlines, roll bar, vignette, grey snow; `CAM 02 · ULAZ`, blinking ● REC, `31.12.2026 07:59:59 → 08:00:00 → 08:00:01`. In: whip + 4-frame noise band + slide; on "U osam" 10 front-facing runners from both edges, one slips flat, three jam the door frame (squashed), Mirza pressed on the left window, a beanie flies, the door bangs in, camera shake. Out: 6-frame tear/glitch then slide-out to colour. Own sound: low-passed music, hum + hiss, two 1 kHz beeps at 08:00:00, band-passed crowd roar swelling on the bang.
- v04 06:00 dark blue (multiply tint, lamp glow): Kenan turns the key, opens, yawns; Mirza first in the doorway with scarf + thermos (held in front); pull along an 8-person queue on the sidewalk (hats, scarves, stamping, breath puffs).
- v05 night 23:53→23:55, Kenan cutting fast, sleepy-eyed, couch full and nodding. v06 00:00: fireworks in the window + over the roofs, colour flashes, couch jumps up cheering and hugging, client cheers; Kenan deadpan, still clipping; punch in on "mašinicom".
- v07–v09 the turn: whip to Mirza's flat (Thursday, calendar flips 23→24), he lifts the phone, push, dissolve to the recepcija over-the-shoulder rig (his right hand, the approved hand, his knees, TV game): Kenan → Nastavi → service drum to Fade → Nastavi → day drum rolls Četvrtak 24. → 31. decembar, times change to only 17:00/17:30 (stripe), drum to 17:30 → Zakaži · 15 KM → Zakazano (Četvrtak, 31. decembar · 17:30 – 18:00 · U salonu · Brko Barber). Bar to top while the phone is up. Phone drops, dissolve back, Mirza leans back (arms up behind his head).
- v10 one shot of the shop at 17:30 (dusk, snow, nobody waiting): Mirza opens the door, walks in, sits tall (chair 6 px), charcoal cape swung on; "U šest" clock 17:30→18:00, cape off, he walks out through the door; Kenan flips the plate OTVORENO→ZATVORENO and turns the key.
- v11 the house at midnight: Kenan (red jumper), wife Amra (long hair), two kids on the sofa, tulip tea glasses + baklava, fireworks over the roof. v12 pull back to the whole street with fireworks, sign flips to Chairo on "Chairo", glass quick CTA (Napiši FRIZER u komentar / i dobij aplikaciju besplatno) with end tone.
- Music: synthesized, 124 BPM, Dm–Bb–F–C groove getting busier per try → muffled under the CCTV → hit on 00:00 → festive major groove with sleigh bells from the turn → biggest on the payoff/CTA.

**Measured:**
- `npm run check`: 0 errors (warnings: one-word caption `line_unread`, the kit's container_overflow on wide world SVGs; same kind as other ulica films).
- Film 31.43 s (story 32.21 s at speed 1.025), 1080×1920 30 fps, −14.1 LUFS, true peak −1.1 dBFS (sample).
- Voice gaps (silencedetect −30 dB, 0.15 s): all ≤ 0.187 s except the deliberate 1.05 s CCTV storm gap before v04.
- Whisper read-back of each line (free/local, rough Bosnian): v01 "Frizero 31. decembar…" · v02 "Pa si rekao **ovu** dođi rano" · v03 "I svi su dosli. Uosem." · v04 "…Arid već čeka" · v05 "…do ponoće" · v06 ok · v07 "**Ovaj** godine…" · v08 "Mirza uzme zadnji termin. Polo 6" · v09 ok · v10 "…Ušest **zaključaš**" · v11 ok · v12 "Čestita, upravo si napravio čero". Most are Whisper's usual misreads; the bold ones need an ear.
- Snapshots looked at: frame 0, v01 punch, v02 door, CCTV 07:59 / 08:00 storm / out, 06:00, queue pull, 23:55, 00:00, punch, Mirza's flat, every flow step, Zakazano, lean back, 17:30 door/in/sit, 18:00 out/plate/key, house, wide, sign flip, CTA, last frame. Contact sheet every 0.5 s + frame-diff scan: the only big jumps are the two whips that pass through the day-lit house (14.27 s, 20.93 s), mid-pan night↔day switches.

**Not verified:**
- Nothing was heard: the mix, the CCTV sound design (beeps, roar, hum), music arc and sleigh bells are measured only.
- v02 "ovu", v07 "Ovaj", v10 "zaključaš" (TTS may have dropped "-va-") — listen before approving.
- SFX in `assets/sfx/dl/` (lock-cut, fireworks-in, queue-amb, snowsteps-l) were copied from `dijaspora/assets/sfx/es/`; their source/licence is unknown to me.
- Timing of small actions (slip, beanie, cape) only checked on stills, not in motion at full speed.

**Weakest shot:** v10 Mirza's chair time: he sits ~0.9 s and the cape is on ~0.5 s before "U šest" takes it off again; it reads as in-and-out rather than "his slot, calm". Close second: the CCTV pile reads as a crowd but the slip and Mirza on the glass are small and partly under the icon bar.

**Deviations from the brief:**
- `lib/kit.js` (this film's copy): exported `bar` (the film has no measured opening, so it calls `K.bar()` itself). `lib/world.js` (copy): palms get class `palm` so they can be hidden for winter. No `_template*` file touched.
- v04 gap raised to 1.0 s to make room for the CCTV storm (deliberate silence).
- Mirza's flat is an indoor room box placed far left of the street (x ≈ −3260…−1740); the whips to/from it pan past the day-lit house.
- The CCTV feed is its own screen-space set, not the world shop seen from across the street.
- A second Mirza figure (`mirzaH`) is used at home; never on screen with the shop's.

**Recommendations (not built):**
- Give v10 more air: hold Mirza seated longer (e.g. move "U šest" later in the line or add 0.3–0.5 s gap after "pola šest") so the calm sit lands as the payoff.
- Hide or fade the bar during the CCTV feed (or move the feed's crowd up) so the slip and Mirza on the glass read.
- Lean-back pose: arms ±140 reads as "cheering"; a dedicated hands-behind-head pose would read as satisfied.
- Real recorded cheer under 00:00 (licensed) instead of the crowd murmur loop.

## Round 1b (internal) · 2026-12-11 · renders/v2.mp4 (Telegram copy: renders/v2-tg.mp4)

**Notes (orchestrator, verbatim scope):** take the colour feature bar off-frame for the CCTV break and bring it back as the colour returns for v04; change nothing else.

**Changed:**
- New cues `c.barOffCC = cctvIn − 0.08` and `c.barBackCC = whip4 + 0.18` (config.js). The bar slides off the bottom in 0.16 s (barToBottom curve), so it is gone before the feed lands. It rises back in 0.26 s once the colour has landed. The clock's red state (iconClockR, unchanged) is already set when the bar returns.
- To keep check at 0 errors: this run's check flagged `text_occluded` on the world wall calendar under the phone shot (it did not show up in v1's check). The calendar is now hidden while the over-the-shoulder phone shot fully covers it (`ots7 + 0.31` → `drop9 + 0.05`). There is no visible change.

**Measured:** check 0 errors. Film 31.43 s. Snapshots taken at 07:59:59, 08:00:00 (storm), 08:00:01 and the return to colour: the whole pile is clear with the bar gone. The slip is about y 1370 and Mirza on the left window is about y 1100–1300, both above 1530. Frame strips of v2 show the bar sliding out over the colour shot before the whip and rising in only after the colour has landed. Frame-diff 4.5–9 s: the only jumps are the feed slide-in and slide-out, same as v1.

**Not fixed (out of scope, seen in the return frame):** for about 1–2 frames after the feed slides out, its overlay text (CAM 02 · ULAZ, timestamp, REC) and scanlines still sit over the colour shot. This was already in v1. Fix: hide `.ccT` and the scanline layer at `c.whip4` together with the scene slide.

**Round 1b, second fix · renders/v3.mp4 (+ v3-tg.mp4):** the leftover above is fixed. The whole `#cctv` layer (picture, CAM 02 · ULAZ, timestamp, REC, grain, scanlines, roll bar, vignette) now slides as one: in from x 260 at `cctvIn + 0.1`, out to x −1100 at `c.whip4` (0.2 s, power2.in). It is hidden at `whip4 + 0.21`, when it is already fully off-frame. Before, only the picture (`#ccScene`) slid; its blur in and out is kept. Nothing else was changed. Check: 0 errors. Every frame of v3 was looked at ±0.3 s around both seams (5.04–5.6 s and 7.36–7.95 s). No overlay sits on the colour shot at either seam: the text travels with the feed and leaves with it. During the existing 6-frame glitch tear before the out-whip, a thin strip of the colour world shows at the right edge. That is part of the glitch (several frames, not a one-frame flash).

## Round 2 · 2026-12-11 · renders/v4.mp4 (Telegram copy: renders/v4-tg.mp4)

**Your notes (on v3):**
1. "confirmation screen jumps on 00:20 then runs stagger, problem is it appears for a frame then animates, remove the appear just animate from 0 nicely"
2. "opening scene, people at the window are not at all in artsyle of othe people, make them match"

**Changed (lib/film.js only):**
1. Zakazano: the rise tweens are `immediateRender:false`, so when `#done` became visible at `done8` its four groups (tick + "Vidimo se…", the Kenan card, the buttons) were still at full opacity for one frame. They are now set to opacity 0 / y −25 at build time and again at `done8`, so the screen opens empty and the groups stagger in from 0 (same timings and easing as before). Same bug on the first flow screen: Kenan's card (`#bc0`) was at full opacity during the first 0.12 s of the phone fade-in and then dropped to 0 to start its pop. It now starts at 0 from `ots7`. The step changes (1/3 → 2/3 → 3/3) already faded out and back in from 0, so they were not changed.
2. The window faces: the hand-drawn circle faces and loose hand rects are gone. The window now holds three real crowd figures (`World.person`, the same as the door glass and the shop crowd): the same big head, ears, cheeks, eyes with highlights, one set of brows and mouth set (smile / confused "O" / smile), hair styles (short, side, buzz) and two of the film's beanies (red, blue via `dress()`). They stand outside, so the window box clips them to heads, shoulders and both hands raised to the glass (the person's own arms at ±150°). The breath fog sits lower and lighter (opacity .35) so it doesn't cover the mouths. The window sway now moves the whole `#winFaces` layer (before: its one svg).

**Measured:**
- `npm run check`: 0 errors (warnings as before). Film 31.43 s, same as v3.
- Every frame, 18.5–19.3 s real: v3 shows the full Zakazano screen at 18.90 s and then drops to faint. In v4, 18.90 s is the empty screen, and the groups rise in over the next ~10 frames. Phone entry, 15.5–16.3 s: v3 shows the card in the fading phone, then it vanishes and pops. In v4 the card starts at 0 and pops once. Step changes, 16.0–17.6 s: every page fades out and fades in from 0, and no frame is at full opacity first.
- Window faces were looked at in snapshots at 0, 1, 2 and 2.8 s, zoomed into `#win` and next to the crowd in the v4 frame at 2.8 s. They read as the same people as the couch crowd.
- Frame diff v4 vs v3 (luma, mean): differences only at 0–5.33 s (the window, in shot until the CCTV), 15.63–15.73 s (the card fix) and 18.90–19.07 s (Zakazano). Everything else is under 0.45 (encoder noise).

**Not verified:** nothing was heard (audio unchanged, same build). The window faces were checked on stills only, not at full speed. The faces are smaller than the crowd's (they are further away, behind the glass); the owner should judge whether they read at phone size.

**Weakest shot:** unchanged from Round 1 (v10 Mirza's short sit).

**Recommendations (not built):**
- At the phone entry, the "Kenan" label and its subtitle under the card fade in with the phone while the card itself pops in later. If the owner wants the whole first screen staggered, give the label the card's pop (from 0, +0.05 s).
- The `#done` background (dark app gradient) still replaces the flow page at once while the flow fades out over 0.2 s (both are the same dark colour, so it reads as a continuous screen). A 0.15 s fade-in for `#done` would make the screen itself ease in too.
- If the window faces should read bigger, scale them to about 0.75 (only two would fit).

## Round 3 · 2026-12-11 · renders/v5.mp4 (Telegram copy: renders/v5-tg.mp4)

**Your notes (on v4):**
1. "if all came at 08:00 why would this guy open 06:00, say smthn like "i svi su dosli, u 8" "pa si tad i otvorio""
2. "instead of "pa si sisao do 5 do ponoci" just say "pa si sisao do ponoci""

**Chosen wording (owner):**
- v03 "I svi su došli u osam. Pa si tad i otvorio."
- v04 "Sutra si otvorio u šest. A red već čeka."
- v05 "Pa si šišao do ponoći."

**Changed:**
- `config.js` vo[] v03/v04/v05 (`say`), `NARACIJA.md` rows 3–5 (text; picture column only where a cue word moved), code comments in `lib/film.js`. SPEC.md quotes none of these lines.
- Voice gap: v04's `gap` 1.0 → 0.3. The whole of v03 now plays inside the CCTV shot, so the old silent "storm room" is no longer needed. The 0.3 s left is the burst's room between "otvorio" and the glitch out.
- Re-cued: `storm` (08:00:00 beep + timestamp tick + the crowd sprint) on "osam" (was "U osam"). `bang` (thud, camera shake, door bursting open) is now on "otvorio" (`max(storm + 0.6, otvorio − 0.04)`, was storm + 0.42). `beanie` stays at storm + 0.54, as in v4, so it lands before the glitch. The out-glitch and whip still key off v04's start, so the colour lands on "Sutra". v04's key/yawn/pull/red icon are unchanged as cues and now land on "otvorio"/"šest"/"A red"/"čeka" in the new line. `tick5` (23:53→23:55) moved from "pet" to "ponoći". 00:00 is still on v06 "Novu".
- The CCTV is now about 2.8 s, one continuous shot (5.24–8.25 s real), and it keeps moving to the end. The door jam presses until the feed leaves and lurches forward when the door bursts. The front pile jostles until the feed leaves and surges on the burst. Mirza slides about 46 px down the glass with his head tilting further. Before, all three went still after about 1 s.

**Measured:**
- `npm run check`: 0 errors (warnings as before). Film **31.73 s** (v4 31.43 s), −14.1 LUFS, sample peak −1.3 dBFS (mix: true peak −1.5 dBTP).
- Speech gaps (vo.wav, −30 dB, 0.15 s): all ≤ 0.18 s except two inside the CCTV. One is 0.22 s between "osam." and "Pa", the TTS sentence pause after the squeeze. The other is the deliberate 0.40 s between "otvorio" and "Sutra" (the old one was 1.05 s).
- Whisper `--free` read-back of the new lines: v03 "i svi su došli u osam. Pa si tad i otvorio." (exact). v04 "Vsutra se otvorio u 6. a red već čeka." ("se" for "si" is Whisper's usual misread). v05 "pa si šišao do ponoći." (exact).
- Cue vs word (story clock): storm 6.31 / "osam" 6.37 · bang 7.51 / "otvorio" 7.55 · whip lands about 8.42 / "Sutra" 8.39 · key 8.88 / "otvorio" 8.90 · yawn 9.28 / "šest" 9.38 · pull 9.87 / "A red" 9.99 · red sun 10.59 / "čeka" 10.64 · tick 11.92 / "ponoći" 11.96. Snapshots at all of these and the captions read on their words.
- Every frame of v5 was checked 4.95–5.65 s (in) and 7.6–8.5 s (out): no one-frame flash, and no CCTV text on the colour shot (it leaves with the feed). Contact sheet every 0.5 s of the whole film. Frame-diff (YDIF > 14): every jump is a multi-frame whip, plus the two known mid-pan night↔day switches (now 14.57 s and 21.2 s).

**Not verified:** nothing was heard. The CCTV sound (beep on "osam", roar swell + thud now on "otvorio") and the 0.3 s room before "Sutra" are measured only. The CCTV's new motion (jostle, surge, Mirza's slide) was checked on stills and the frame strip, not at full speed.

**Weakest shot:** unchanged (v10 Mirza's short sit). In the CCTV, Mirza's slide is small at phone size.

**Recommendations (not built):**
- If the 0.3 s before "Sutra" feels like a hold when you listen, drop v04's gap to 0.15. The burst would then have about 0.4 s before the glitch.
- The 08:00:01 → 08:00:02 tick now falls during the out-whip, so it's barely seen. Moving `tick1` to storm + 0.7 would show 08:00:01 earlier.

## Round 4 · 2026-12-11 · renders/v6.mp4 (Telegram copy: renders/v6-tg.mp4)

**Your note (on v5, verbatim):** "pa su dosli u 8 pa si tad i otvorio / then u do pa si sutra otvorio u 6 wtf / not with the flow of the app at all"

**Decision (owner):** drop the 6 a.m. beat.

**Changed:**
- Script: v04 ("Sutra si otvorio u šest. A red već čeka.") is gone. v05 is now **"I šišao si do ponoći."** The line ids keep their numbers (v01–v03, v05–v12, no v04). v05 has `gap` 0.2, which is the burst's room after "otvorio" (v04 had 0.3). `config.js` vo[] and NARACIJA.md (row 4 removed, row 5 new text and picture) are updated. In SPEC.md the GOAL, the bar icon list, the CCTV "Out", NEW PIECES and QA TIMES no longer mention 06:00 or the queue.
- Picture: the whole 06:00 beat is deleted from `lib/film.js`: the dawn grade, Kenan unlocking and yawning, Mirza's scarf and thermos, the 8-person queue with its breath puffs, the pull along the line, and shots M4/Q4. The scarf/thermos hide in v10 went with it. What that beat used to reset under the feed is now one small block that runs at `c.ccSet` (= cctvIn + 0.6, while the feed fully covers the world):
  - the shop goes to its **night** grade (not dawn);
  - the day crowd and the window faces are hidden, and Mirza's v02 thumbs-up is put away;
  - the camera is parked on N5.
  The v05 set dressing (clock 23:53, Dino in the chair, the couch, Kenan at 780 already cutting) moved to the same `ccSet` moment. The glitch and the whip back to colour now key off v05: `cctvOut = whip5 − 0.2`, `whip5 = L.s("v05") − 0.16`, so the colour lands on **"I"**, straight into the 23:55 shop. The night shop slides in as the feed slides out. The tick to 23:55 is still on "ponoći".
- Bar: the sun/door icon and its states are removed. The bar is now clock → scissors → phone → calendar → home. It drops before the feed and rises back at `whip5 + 0.18` with the clock red, then the scissors go gold on v05 (`iconScis`).
- Sound: removed the sfx for whip4, key4 and pull4. v05's whip whoosh is now the CCTV-out whoosh. In `tools/build.mjs` the CCTV low-pass/hum/roar now ends at whip5. The music "tries" steps are whip2 · cctvIn · storm · whip5, so the groove is at the same level as before from the night shop on.
- Check: once the film got shorter, the sample grid hit a false contrast error on the tiny price-board title "CIJENE" (gold on its dark board, measured 1.14:1 against the board's gold frame) at 8.01 s (edge of the out-slide) and 27.25 s (under the end glass). That title is marked `data-layout-ignore`. Nothing visible changed.

**Measured:**
- `npm run check`: 0 errors (warnings as before). Film **28.87 s** (v5 31.73 s), −14.1 LUFS, true peak −1.5 dBFS.
- Speech gaps (vo.wav, −30 dB, ≥0.15 s): all ≤ 0.22 s, except "otvorio" → "I", which is **0.30 s** (the burst's room; the glitch starts 0.16 s before "otvorio" ends).
- Whisper `--free` read-back of the new v05, done on a scratch copy: "i šišao si do ponoći." (exact).
- Cue vs word (story clock): storm 6.31 / "osam" 6.34 · bang 7.51 / "otvorio" 7.55 · glitch 7.95 · colour lands ≈ 8.32 / "I" 8.31 · scissors gold 8.41 · tick 9.00 / "ponoći" 9.05 · 00:00 9.62 / "Novu" 9.70.
- Snapshots at "osam", "otvorio", the glitch, the return on "I", "šišao", "si", "ponoći" and the 00:00 fireworks. The captions read on their words. After the feed the bar shows the clock red and the scissors gold, then red at 00:00.
- Every frame from 7.55 to 8.35 s real (the out seam ± 0.3 s), plus left and right edge strips: the glitch tears show only night navy and the night shop, with no day-lit frame. The CCTV text leaves with the feed, and there is no one-frame flash.
- Contact sheet every 0.5 s. Frame-diff scan (YDIF > 14): every jump is a multi-frame whip or slide, and there are no one-frame outliers. The two known mid-pan night↔day switches are now at 11.70 s and 18.37 s.

**Not verified:** nothing was heard. The 0.3 s between "otvorio" and "I", the edge-tts read of "I šišao si", and the music under the shorter night beat are measured only. v05 is now a short shot: about 1.4 s from the colour landing to 00:00, which then continues in the same shop.

**Weakest shot:** unchanged (v10 Mirza's short sit).

**Recommendations (not built):**
- If "otvorio → I" feels like a hold when you listen, set v05's gap to 0.1. The glitch would then start mid-"otvorio".
- v04.mp3/json are still in assets/vo (unused, left in place).

## Round 5 · 2026-12-11 · renders/v7.mp4 (Telegram copy: renders/v7-tg.mp4)

**Your note (on v6, verbatim):** "its all good just put elevenlabs now inside use elevenv4 this can ben arrator jJ1MUnCKtrOI23TlUUHc"

**Changed (voice only, no picture or creative change):**
- `config.voice` = `{ provider: "elevenlabs", id: "jJ1MUnCKtrOI23TlUUHc", model: "eleven_v4", language: "bs" }` ("Ivan - Clear
  Croatian Narrator", Eleven v4, per line via /with-timestamps). No `rate`, no `tempo`. `speed` 1.025 and `squeeze` unchanged.
  The edge line is kept as a comment. v12 keeps `speak: "…napravio Čero."`.
- **Voice settings: none sent, so the voice's own defaults apply** (stability 0.5, similarity 0.75, style 0, speaker boost on,
  speed 1.0). I tested v01/v03/v07 with stability 0.35 + style 0.45, and the same with speed 1.08. The lengths did not change
  (±0.08 s; v4 seems to ignore `speed`) and the words and pitch shape were the same. Without a way to listen, I kept the defaults.
- **No line was re-generated.** The first take of every line read back word for word (below). For v12 I also tried a take with
  "Čeiro" and a second "Čero" take: "Čeiro" was heard as "čairo"; the second "Čero" take was almost identical to the first, so I kept the first.
- `tools/build.mjs` (this film's copy): ElevenLabs puts every line's first letter at 0.00 s, but the speech starts up to 0.09 s
  later. After the squeeze, no letter now comes before the line's signal starts. The effect: each line's first caption word starts
  on its sound, not 2–3 frames early. Nothing else in the build changed.
- The edge-tts stand-in files from Rounds 1–4 are overwritten in `assets/vo` (cache). Copies are in the session scratchpad only, not in the repo.

**Read-back (ElevenLabs Scribe, each line cut from the final assets/audio/vo.wav, trimmed and squeezed as in the film):**
- v01 "Frizeru, 31. decembar. Cijeli grad hoće fade do šest." ok ("31." = Scribe writes the number)
- v02 "Pa si rekao: „Dođi rano."" ok
- v03 "I svi su došli u osam, pa si tad i otvorio?" ok in words. Scribe puts a "?"; the pitch track falls at the end of
  "otvorio" (statement shape), so it was not re-generated. **Listen to it.**
- v05 "I šišao si do ponoći." ok
- v06 "I Novu godinu dočekao s mašinicom u ruci." ok
- v07 "Ove godine, sedmicu ranije, Raja vidi kad si slobodan." ok
- v08 "Mirza uzme zadnji termin, pola šest." ok
- v09 "Kad se popuni, popunjeno je." ok
- v10 "Trideset prvi. Mirza sjedne u pola šest. U šest zaključavaš." ok
- v11 "A Novu godinu dočekaš sa svojima." ok
- v12 "Čestitam! Upravo si napravio čero." ok. One Scribe pass on the tight cut heard "čaro"; with 0.3 s of room around it, it heard "čero".
- Line ends: Scribe heard every last word whole on the trimmed cuts. The squeeze tail ends ~−39…−47 dBFS on soft fricatives
  (ponoći, zaključavaš, Čero), not mid-word.

**Measured:**
- `npm run check`: 0 errors. Film **32.83 s** (v6 28.87 s; story 33.64 s at speed 1.025): the voice is ~16 % slower than the stand-in.
  −14.1 LUFS, true peak −1.4 dBTP (v7.mp4 and v7-tg.mp4).
- Captions vs voice: the ElevenLabs word times agree with Scribe's within 0.06 s on every word of every line. Every phrase start
  after a squeeze cut is within 0.05 s of where the voice comes back in vo.wav (Cijeli, Pa, Pola, popunjeno, Mirza, U, upravo).
  The exception is "dođi" (caption 0.10 s after the onset, which is the voiced "d" lead-in).
- Gaps in vo.wav (−40 dB, ≥0.08 s): all ≤ 0.18 s, except the deliberate **0.26 s** "otvorio" → "I" (the burst's room). At −30 dB
  the soft tails count as silence; then four gaps are 0.21–0.27 s: v01 "Frizeru," pause, v01→v02, v08→v09, and v10 "šest. U".
- Beats on the new clock (real s): 08:00:00 + storm 7.29 on "osam" 7.35 · door burst 8.27 on "otvorio" 8.31 · glitch 8.67 · colour
  lands on "I" 9.02 · 08:00:01 now shows before the glitch (8.27) · Zakazano 18.80 → phone drops 19.78 (~1.0 s readable, on
  "popuni") · Mirza sits 22.58 ("sjedne" 22.47, 0.11 s after it because the walk is in front; **he now sits ~1.2 s, v6 0.8 s**) · clock 18:00 / out
  23.78 on "U šest" · sign flip 29.17 on "Chairo" 29.22 · glass CTA 30.04. **No cue offset needed changing.**
- Frames: contact sheet every 0.5 s of the whole film. Frame-diff: every jump is a multi-frame whip or slide (the night↔day
  mid-pan switches are now at 13.37 s and 21.13 s). There are no one-frame flashes. CCTV seams frame by frame (5.95–6.55 s, 8.55–9.15 s):
  the feed and its text arrive and leave together, and the glitch tears show only night navy and the night shop. Key-beat
  frames looked at: osam, otvorio, Zakazano, sit, U šest, lock, sign flip, CTA, last frame.

**Not verified:** **Nothing was heard.** The read's energy and cheek, the intonation (v03's "?" especially), whether "Čero" sounds
right, and the mix of the real voice against music and sfx are all unheard. The holds were checked on stills and the frame-diff
only. Snow moves in every frame, so the frame-diff can't show a picture hold; with the slower voice, the opening (v01 +0.5 s) and
the house (v11) run longer on the same motion.

**Weakest shot:** v10 is better (Mirza now sits ~1.2 s). Now the weakest is the slower voice itself: if it reads calm rather
than cheeky, the film feels 4 s longer.

**Recommendations (not built):**
- If the read is too calm: try stability 0.0–0.3 + style 0.4 (no length change measured), or a different voice. Don't speed lines up.
- If v03 sounds like a question: re-generate it with `speak: "I svi su došli u osam. Pa si tad i otvorio!"`.

## Round 6 · 2026-12-11 · renders/v8.mp4 (Telegram copy: renders/v8-tg.mp4)

**Your note (on v7, verbatim):** "bro the narrator talking like someone died tf where are the emotions expressions, we should start video with "Zamisli da si frizer""

**Changed:**
- **Hook text:** v01 is now "Zamisli da si frizer. Trideset prvi decembar. Cijeli grad hoće fade do šest." (it was "Frizeru, …"). Updated in
  `config.js` vo[] and NARACIJA.md (SPEC.md doesn't quote it). "Zamisli" is on screen at frame 0 (the kit shows word 1 on frame 0).
  The hook picture is unchanged. Its cues come from the words, so they moved with them: the push to "Cijeli" is at 2.90 s, and the
  punch to the clock (16:00, heads turn) is at 3.79 s on "fade" (3.90 s). The window faces' fog and jiggle used to stop at 3.1 s and
  4.0 s. Their repeat count now runs to the punch (timing only), so nothing holds still during the longer line.
- **Voice:** the same voice (Ivan, jJ1MUnCKtrOI23TlUUHc) and the same model (eleven_v4), now with ElevenLabs audio tags and lower stability:
  - the one prompt per line is in `config.js` vo[].speak: [excited] on the hook and the turn, [sarcastic] on "dođi rano", [frustrated] on "osam",
    [exasperated] on "ponoći", [laughs] on "mašinicom", [confident] on "Pola šest", [relieved] on v10, [warmly] on v11, [proud] on "Čestitam".
    v09 has no tag. I added `!` where the line should punch.
  - v8 uses **one take of the whole script** (stability 0.3, style 0.5), split with `tools/split-take.mjs`. The exception is **v06**, which is a
    per-line take with a real laugh before "I Novu godinu…" (the one-takes skipped the laugh).
  - `config.voice` is now `{ provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true }`. I didn't keep the tags in the elevenlabs
    mode, because there they would shift the caption letter map.
  - Two breaths in the take were trimmed in the files themselves, in the quiet only (under −35 dB RMS, left at 0.12 s): v01 "frizer. | Trideset"
    and "decembar. | Cijeli" (0.34 → 0.15 s), and two in v10. Squeeze is unchanged.
- **Cues** (timing only): `drop9` = Zakazano + 1.05 story s (so Zakazano reads ≥ 1.0 s real at speed 1.025). `door10` now opens up to ~1 s before
  "sjedne" (never before the whip lands), so Mirza sits on "sjedne": the faster read had pushed his sit 0.23 s late.

**What I tried (all takes in `snimak/tts/candidates/`, 3 takes each, Scribe read-back + measures in `candidates/measures.tsv`):**
- `v7-default/`: the v7 lines (no tags, default settings), as the baseline.
- `lines-stab0/`, `lines-stab03/`: tags per line, stability 0.0 or 0.3, style 0.5 (v4 accepts both). Very expressive, but each line slows down
  (2.46 words/s against 2.84 for v7) and the film runs ~4 s longer. At stability 0.0, two of the three v02 takes lost the "P" ("A si rekao") and one v05 came out as a question.
- `onetake-stab0-t1..3/`, `onetake-stab03-t1..3/`, `onetake-laugh-t1..3/` (with the laugh written mid-line): one take, split. These are as expressive
  as per-line and as fast as v7. Four of these nine takes cut v02|v03 at −21…−31 dB, which means "rano" and "I" run together and the cut would chop a word,
  so I ruled them out. I picked **onetake-stab03-t2**: every word right, the fastest pace, and the widest pitch of the clean takes.

**Measured (pitch = YIN F0 per 10 ms; all lines; pace = script words ÷ squeezed speech):**

| | v7 (Round 5) | v8 (chosen) |
|---|---|---|
| Median pitch | 146 Hz | 175 Hz (+3.1 semitones: the voice is up and "on") |
| Pitch movement (sd within line) | 2.55 st | 2.84 st |
| Pitch range (p5–p95, mean per line) | 8.1 st | 8.8 st |
| Loudness range (p95–p10) | 18.5 dB | 19.5 dB |
| Pace | 2.84 words/s | 2.90 words/s (with 3 more words in the hook) |
| Film | 32.83 s | **32.47 s** (story 33.25 s at speed 1.025) |

Biggest single changes: v01 pitch sd 2.60 → 3.24 st (an excited ask); v07 (the turn) 2.74 → 3.44 st with range 8.8 → 11.8 st; v12 "Čestitam"
1.45 → 2.66 st, range 4.0 → 6.4 st (v7 read it flat); v09 pitch sd 2.65 → 3.67 st. v06 now opens on a ~0.7 s laugh (Scribe tags it [laughs]).

**Read-back (ElevenLabs Scribe, each line cut from the final assets/audio/vo.wav, with 0.3 s of silence around it):** every line is word-exact.
- v01 "Zamisli da si frizer. 31. decembar. Cijeli grad hoće fade do šest."
- v02 "Pa si rekao: „Dođi rano.""
- v03 "I svi su došli u osam, pa si tad i otvorio." (a statement now, not v7's "?")
- v05 "I šišao si do ponoći."
- v06 "[laughs] I Novu godinu dočekao s mašinicom u ruci."
- v07 "Ove godine sedmicu ranije raja vidi kad si slobodan."
- v08 "Mirza uzme zadnji termin, pola šest."
- v09 "Kad se popuni, popunjeno je."
- v10 "Trideset prvi. Mirza sjedne u pola šest. U šest zaključavaš."
- v11 "A Novu godinu dočekaš sa svojima."
- v12 "Čestitam! Upravo si napravio čero."
On the raw takes Scribe writes "Zamysli". Whisper large-v3 hears "Zamisli" on the same voice, and so does Scribe on the final cut, so the word is fine.

**QA:**
- `npm run check`: 0 errors.
- −14.0 LUFS, true peak −1.4 dBTP (v8-tg: −14.1 / −1.4).
- Split-take cuts used: v02|v03 −66 dB, v08|v09 −62 dB, the rest ≤ −88 dB (v05|v06 doesn't apply, because v06 is its own file).
- Gaps in vo.wav at −40 dB: all ≤ 0.145 s, except the planned 0.26 s "otvorio → I".
- At −30 dB: the largest gap is 0.21 s, inside the v06 laugh. v09 "popuni," → "popunjeno" is 0.20 s.
- Captions vs voice: every phrase start is within 0.07 s of the voice onset, after squeeze cuts and the breath trims too ("Trideset", "Cijeli", "Pa", "dođi",
  "Pola", "popunjeno", "Mirza", "U", "upravo"). "prvi" (v01) was checked by hand: the p burst is at 2.10 s and the caption at 2.097 s.
- Beats on their words (real s, cue / word):
  - 08:00 storm 7.71 / "osam" 7.77
  - door burst 8.69 / "otvorio" 8.73
  - colour lands on "I" 9.46
  - tick 10.54 / "ponoći" 10.59
  - 00:00 12.03 / "Novu" 12.11
  - punch 13.42 / "mašinicom" 13.51
  - Zakazano 19.72 → drop 20.74 (**1.02 s**)
  - door 21.89, Mirza sits 22.84 / "sjedne" 22.84
  - 18:00 23.76 / "U šest" 23.85
  - sign flip 28.74 / "Chairo" 28.79
  - glass CTA 29.66
- Frames:
  - snapshots of frame 0, the hook words, "fade" and "šest", the laugh, 00:00, mašinicom, Zakazano, the door, the sit, "U šest", the sign and the CTA (snaps/r6/)
  - a contact sheet of the render every 0.5 s
  - frame-diff (YDIF): no one-frame outliers
  - the CCTV in/out seams, frame by frame: the feed and its text arrive and leave together, and only the night shop shows behind the glitch

**Not verified:** **Nothing was heard.** The numbers show the read is higher, more varied and faster, but whether it sounds amused or just loud,
whether the tags land as the emotion named (sarcastic, relieved, proud), and how the laugh feels before v06 are all unheard. The other
takes are there to audition.

**Weakest shot:** Mirza's sit is back to **0.97 s** (v7 1.2 s). The faster read puts "U šest" closer after "sjedne", and the sit now starts on the word.

**Alternatives to audition** (`snimak/tts/candidates/`, each folder has v01…v12):
- `onetake-stab0-t1`: the most pitch movement of all (3.03 st). It is not used because its v02|v03 cut chops at −28 dB.
- `onetake-stab03-t2/v06.mp3`: v06 without the laugh, if the laugh drags.
- `lines-stab03/`: the most "acted" per line, but slower (~+4 s).
