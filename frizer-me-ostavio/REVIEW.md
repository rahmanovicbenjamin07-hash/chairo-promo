# Chairo — "Frizer me ostavio" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 1b · 2026-12-14 · renders/v1.mp4 (orchestrator sheet review fixed, then rendered)

**Notes (orchestrator, from snaps/sheet05):** (1) the 02:47 DM + 03:12 voice message must read as an EARLIER night: jump to tonight
~21:40 on Tarik's whip; every clock/status bar fits; morning station phone must not show 21:47 · (2) empty frames at ~9.0 and
~25.3–25.7 · (3) the 412 phone cut by the left edge · (4) phone too dominant 2–8.5 / 13–25 s, add face punch-ins · (5) Kemo's spot
is an empty purple stage; Emir must be EMIR · (6) Emir must read seated · (7) the push banner reads only ~0.5 s · (8) grin before
"Od kad to stoji?", generic lap-phone screen, static first second.

**Changed:**
1. Time: the room clock 02:47 → 03:12 (earlier night), then on the door whip one smooth spin (1.35 s, ease in-out) to 21:40;
   it creeps to 21:47 by the booking. Emir's status bar 02:47 · 03:12 · 21:41 (Kemo) · 21:43 (list) · 21:46 (taps back) · 21:47
   (booking); chat list 21:41–21:42, Leo row "7.12."; shop clock + lock screen + push 21:47; morning: shop clock 08:30, station
   phone dark, then gone once Leo holds it; Leo's inbox 08:31.
2. Empty frames: 9.0 s is now a clock + Emir (hood up) two-shot (no wall, no cropped poster); the whip into the shop slides only
   90 units onto the station phone, which is lit from the first shop frame (no window, no black phone); the spot whip 700 → 260.
3. Leo's 412 inbox: the whole phone centred at ×1.5 (`F(195, 300, 1.5, 880)`), margin both sides.
4. Phone shots pulled back (×1.18 holding, ×1.42–1.5 reading; was 1.36–1.85), room blur 3.5 → 2.2 px. New face cuts: "nijednu
   odgovorio" (angry, 7.87 → then the clock two-shot), "Keminom spotu" (shocked, 13.54–14.52), "…tekst ko uslove korištenja" =
   Tarik + Emir two-shot, Emir sheepish, takes the phone back (20.27–21.27). Existing: "Meni se nikad…" (4.25–6.0), "Od kad to
   stoji?" (17.44–18.58).
5. Spot: painted KEMO backdrop, softbox + LED panel on stands, cinema camera on a tripod (REC, monitor) front left; Kemo front;
   Emir behind in the SAME navy hoodie, same face, now the fade (bigger: s 1.22); Kemo turns head/eyes/lean back to him on "opet".
6. Chair: Emir's upper body drops 50 (head against the backrest), the cape hangs from the lowered neck to the seat front, his shins
   and shoes show below on the footrest; Leo stands beside the chair, never behind it.
7. Push: v12 gap 0.85 → 1.75 s; the lock screen is on at the cut, the banner slides in 0.06 s later, a push-in from the whole phone
   to the banner (z 1130 → 1250); the move to Leo starts 0.28 s before "Eto ga."; the bubble lands on the word (27.00).
8. "Od kad to stoji?" face = shock (no smile); the lap phone shows Leo's storiju in miniature; frame 0 already pushes in (ease-out
   from full speed).

**Built / measured:**
- 40.33 s (was 39.41; +0.9 = the v12 gap) · `renders/v1-final.mp4` −14.1 LUFS, true peak −1.9 dBTP · Telegram copy
  `renders/v1-final-tg.mp4` (scale 1080:1920, setsar 1, yuv420p, faststart, AAC 192k) −14.1 LUFS, 40.33 s
- `npm run check`: 0 errors, 1 warning (deliberate `.sweep` z-index)
- render: `--no-browser-gpu` (screenshot capture, software GPU), 1210 frames
- freezedetect (n 0.003, d 0.5): only inside the glass CTA hold 36.27–40.1 (the static CTA over the blurred spot; expected).
  silencedetect (−45 dB, 0.4 s): none.
- one-frame outlier scan over all 1210 frames (54×96 gray, frame vs both neighbours): none. No GPU boxes in the 0.5 s stills.
- shortest shots: Kemo face 13.57–14.53 (0.96 s), Tarik/Emir two-shot 20.33–21.27 (0.94 s): at the ~1 s floor.
- voice: edge-tts stand-ins (unchanged lines, no ElevenLabs)

**Not verified:** nothing heard (v03, v08, v09, v10, v13, v16 still need ears). The 1.75 s pause before "Eto ga." is music + ting
only: check it doesn't feel like dead air. The clock spin is only seen in stills; check it reads as a spin (not a strobe) in motion.

**Weakest shot:** the voice gap before "Eto ga." (25.44 → 27.04 s). It buys the readable banner, but memory says lines run end to
end. If it drags, cut the gap back to ~1.2 s and let the banner hold over the move (or make Leo's line start on the banner).
Second: the spot Emir is still small next to Kemo; a 0.6 s punch-in on Emir's fade on Kemo's glance would sell the payoff.

**Edit points:**
- Time jump: `config.js` cues `jump0/jump1`; the clock in `lib/world.js` `poseRoom` (9:40 → 9:47); status bar `config.phoneTonight` + `SBT` in `lib/film.js`.
- Face cuts: cues `faceN`, `faceK`, `face10`, `phoneBack`; cameras `RC.faceN/faceC/clock2/door/two`; POV list in `lib/world.js`.
- Phone size: `lib/film.js` → `POS`. Banner hold: `config.js` v12 `gap` + cue `leoMove`; push-in `SC.phone0 → SC.phone`.
- Chair sit: `lib/world.js` `SIT`. Spot layout: `spotSet()` / `poseSpot()` (KMX, EFX, camera in `shot()`).

## Round 1 · 2026-12-14 · picture built, NOT rendered (snapshots only)

**Your notes:** (none yet: watch the preview or the first render)

**Changed (first build of the picture):**
- New `lib/world.js` (2.5D multiplane, ja-sam-prvi engine) with three sets: Emir's room at night (door, clock, bed), Leo's shop (evening, then the 08:30 morning; the station phone gets a real iOS banner), Kemo's spot.
- New `lib/film.js`: the phone held in hands (Emir, then Tarik, then Leo; ne-dodje-b hand rig). Screens: the story viewer with the "DM ne gledam / Zakaži termin" sticker, the DM thread on Seen, Kemo's message, the inbox list with replies, story tap-back plus zoom, the real web booking (5 steps: book.ts copy), and Leo's inbox with the 412 badge punch-in. The glass quick CTA sits over the still-playing spot.
- `lib/people2d.js`: hoodie plus hood, cap, shades, chain. Removed the unused `lib/people.js` and `lib/world2d.js`. Kept `lib/cta.js` (needed for the notification icon) and `lib/notif.js`.
- v10 stand-in: `speak` "… tekst ko-uslove korištenja." Whisper now hears "tekstko uslove" (before: "ka" / "kejo"). Better, still an ear check.
- NARACIJA.md shows the v11 / v11b split.

**Built / measured:**
- 39.41 s · mix −14.1 LUFS · true peak −1.9 dBTP · voice over music 9.4–12.5 dB
- `npm run check`: 0 errors, 1 warning (`negative_z_index` on `.sweep`: deliberate, the shine sweep sits behind the button text)
- voice: edge-tts stand-ins (no ElevenLabs)
- snapshots: `snaps/sheet05/A.jpg`, `B.jpg`, `C.jpg` (every 0.5 s), `snaps/qa/` (SPEC QA moments), `snaps/qa/safezone.jpg`. tools/safezone.mjs needs ffmpeg drawtext, which this machine's ffmpeg lacks, so the same zones were drawn with PIL. No key text sits in a zone.

**Transcription check (local Whisper medium, per line):**
| line | heard | verdict |
|---|---|---|
| v01, v02, v04–v07, v11, v11b, v12, v14, v15 | as written | OK |
| v03 | "… **nijedno** odgovorio" | probably Whisper; ear check |
| v08 | "Daj to! **Čite jovo!**" | runs together; ear check |
| v09 | "Od kad **tu** stoji" | ear check |
| v10 | "Od oktober. Ti preskačeš **tekstko** uslove korištenja." | improved with "ko-uslove"; ear check (weakest line) |
| v13 | "Tri **sedmce**, Leo" | minor |
| v16 | "Posrali … frizero … sinj" | probably Whisper; ear check |

**Not verified:**
- No audio was heard (measured only): v03, v08, v09, v10, v13, v16 need ears.
- No mp4 was rendered, so motion blur and whips are seen only as stills. Check the whip into the shop (25.48), into the chair (27.1) and the spot (33.08) in motion.
- The mouth sync is from word times, not eyeballed in motion.

**Weakest shot:** the shop push (25.78–26.3). The iOS banner "Novi termin · Emir: Fade, uto 15.12. u 08:30" is fully readable for only ~0.5 s before the camera moves to Leo for "Eto ga." Fix: hold the banner close-up for 0.3 s more by moving `c.push` / the camera move start in world.js (`E(c.push + 0.24, c.push + 0.6)`) later, or ask for a longer pause before v12 in config.js (v12 `gap`).

**Other known soft spots:**
- v04 ("Leo, šta sam ti uradio?") is a voice message in the script, but the picture shows Emir saying it into the phone in his lap (no recording UI on screen).
- Web step 3: no day is pre-selected before the tap (fine), and 08:30 is the first free slot.
- Story "ago" labels are 2 h / 5 h / 9 h / 14 h (all inside 24 h, as stories must be).
- The "Eto ga." bubble starts ~0.09 s after the word (the camera has to arrive first).

**Edit points:**
- Line timing and all cues: `config.js` → `vo[]` and `cues()`. The picture follows them.
- Copy on bubbles: `lib/world.js` → `BUBS`. Hook copy: `config.js` → `hook`. CTA lines: `config.js` → `endCta` (film.js warns if they drift).
- Phone framing per beat: `lib/film.js` → `POS` and the `camTo(F(...))` calls. Room, shop and spot cameras: `lib/world.js` → `RC`, `SC`, spot `cam()`.
- Web booking copy: `lib/film.js` → the `L-web` panes (wbP0–wbP5).
- Clocks: `config.js` cues `clock312` (room), shop clock 21:47 / 08:30 in `poseShop`.

<!-- template below, for the next round -->
## Round 1 · 2026-12-14 · renders/v1.mp4

**Your notes** (timestamp + what you felt, in your own words; "feels slow at 0:07" is perfect):
-

**Changed:**
-

**Built / measured** (filled in by Claude after each build):
- length · LUFS · true peak · check: errors / warnings
- voice: stand-in / final

**Not verified:** <!-- sound is measured, not heard: name anything you still need to listen to -->

**Weakest shot:** <!-- the one thing Claude would fix next, and how -->

**Edit points:** <!-- where to change what: "the tap timing → config.js cues.tap", "the hook copy → config.js hook" -->
