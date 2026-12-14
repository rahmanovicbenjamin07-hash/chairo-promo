# Chairo — "Jaran si, al' termin nisi" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 1 · 2026-12-14 · renders/v1.mp4 (deliver: renders/v1-final.mp4)

**Your notes** (timestamp + what you felt, in your own words; "feels slow at 0:07" is perfect):
-

**Built** (first build, from NARACIJA.md word for word; nothing in the script rewritten):
- ja-sam-prvi look: flat 2.5D multiplane world (lib/world2d.js, lib/people2d.js), the frame-0 headline (red tape "UBACI ME," +
  gold label "JARANI SMO."), speech bubbles for in-scene lines, none for Kenan's to-camera lines.
- The fantasy: fight-game HUD (KENAN / JARAN bars, ROUND 1, 99 timer counting down, combo counter 2 HIT → 6 HIT COMBO!,
  "ROUND 1", "FIGHT!", "K.O."), arena wash; spray → cape whip → clipper stripe → collar grab + spin → through the window
  (cartoon shards) → over the Miljacka + bridge to a twinkle star; the bench holds up 10 / 10 / 10. Snap at v07: HUD and
  arena gone in one frame, window intact, the jaran's arm still on Kenan.
- Phone: the ne-dodje-b hand rig as is (Kenan's left hand, mustard sleeve): generic group chat "Ekipa" (v09), the lock screen
  "Ponedjeljak, 14. decembar · 20:41" with the shared ChairoNotif banner "Novi termin" / "Jaran 🐐: Fade, sri 16.12. u 10:00"
  landing on "gle" (v11).
- Time-lapse with a different cape each: Mirza navy, Senad red, Adnan teal (Wednesday: the jaran white). Clock analog, running.
- End: the glass quick FRIZER comment CTA (lib/cta.js quick, glassDark 0.64 for the chairo.app contrast check).

**Measured** (v1-final.mp4):
- 37.90 s · 1080 × 1920 · 30 fps · −14.0 LUFS · true peak −1.6 dBTP · `npm run check`: passed, 0 errors, 0 warnings.
- freezedetect (n 0.001, ≥ 0.6 s): none · silencedetect (−45 dB, ≥ 0.4 s): none.
- One-frame outlier scan (every frame vs its neighbours, 54 × 96 luma): 0 of 1137 frames.
- Frame sweep 0–3 s every 0.25 s, then every 0.5 s (QA render v1-qa1): snaps/sweep/sheet1-3.jpg. Safe-zone overlay sheet:
  snaps/safe.jpg (after it: the fight framing moved left so the jaran stays out of the right TikTok column, snaps/d.jpg).
- Voice: edge-tts stand-ins only. Kenan bs-BA-GoranNeural +12 %; the jaran **Goran +12 % +18 Hz** (the brief said Srecko, but
  Srecko garbled his lines in Whisper: "jarani" → "Jelani", "za jarana" → "zađarana"); Mirza hr-HR-SreckoNeural +12 % −4 Hz;
  announcer en-US-ChristopherNeural −14 Hz. Respellings (speak only, the text is unchanged): v03 "petʼ", v04 comma
  "šišo, u kupatilu", v10 "Čejru", v12 "al", fx1 "Round one... Fight!", fx2 "K. O.!".

**Line timing** (from the build; gaps are the line's start minus the previous line's end):

| line | who | start–end (s) | gap | shot |
|---|---|---|---|---|
| v01 | jaran | 0.00–1.91 | — | frame 0 two-shot, headline up, bubble |
| v02 | kenan | 1.96–5.30 | 0.05 | whip to the bench (1.91) → Kenan's face on "mene" (3.94) |
| v03 | mirza | 5.15–6.44 | −0.15 (overlap) | punch-in on Mirza (5.09) |
| v04 | jaran | 6.49–9.23 | 0.05 | the jaran points at his head (6.43) |
| v05 | kenan | 9.28–10.73 | 0.05 | Kenan's face (9.22), flicker on "ovako" (10.20) |
| fx1 | ann | 10.83–12.15 | 0.10 | ROUND 1 (10.81), FIGHT! (11.57) |
| (action) | — | 12.15–16.35 | 4.2 (fantasy, no line) | spray 12.27 · cape 13.21 · clipper 14.16 · grab 14.96 · throw 15.62 · glass 15.84 |
| v06 | jaran | 16.35–17.24 | — | sky (16.23), star (17.22) |
| fx2 | ann | 17.34–18.23 | 0.10 | K.O. (17.28), cards (17.59) |
| v07 | kenan | 18.43–20.18 | 0.20 | SNAP (18.29) |
| v08 | jaran | 20.23–22.03 | 0.05 | punch-in on the jaran (20.17), backs out, door (21.88) |
| v09 | kenan | 22.11–25.37 | 0.08 | phone in hand: chat (22.03), message pops (23.61), 💀 (24.20), 😂 (24.70) |
| v10 | kenan | 25.45–27.74 | 0.08 | time-lapse (25.37), Senad (26.01), Adnan (26.67) |
| v11 | kenan | 27.82–29.59 | 0.08 | evening lock screen (27.74), push (28.28) |
| v12 | kenan | 29.69–31.46 | 0.10 | Kenan's face, pockets the phone (29.61) |
| v13 | jaran | 31.56–32.75 | 0.10 | Wednesday tag + the jaran in the chair (31.46) |
| v14 | kenan | 32.80–35.02 | 0.05 | clipper on (32.92), glance (33.77), K.O. flash on the glass (34.24–35.24) |
| CTA | — | 35.10–37.90 | — | glass at 35.10, the block at 35.40 (2.8 s) |

v07's gap is 0.20 s (above the 0.1 s rule) on purpose: it gives the K.O. shot its 1 s and a beat of silence after the
snap. The fantasy action is 4.2 s with no line (as the script has it).

**SFX licences** (all in assets/sfx/dl/ unless noted):
- spray-hit.wav: one squirt trimmed from Freesound 636526 "BarberSprayBottle" by AlamCR, CC0.
- whip-hit.wav: one whip trimmed from Freesound 403655 "Cloth_Whipping_Various" by LamaMakesMusic, CC0.
- glass-unfa.mp3: Freesound 221528 "Glass Break" by unfa, CC0. (glass-ego.mp3, Freesound 536763 by egomassive, CC0: downloaded, unused.)
- punch-u2.wav, punch-k2.wav: Freesound 259714 (unfa) / 503277 (Kinoton), CC0 (via klupa).
- bell-ding.wav, crowd.wav: synthesized (klupa/tools/sfx-klupa.py), no licence needed.
- whoosh, pop, tick, ting, haptic, door-bell, clipper-cut: the house sfx already in the repo (ja-sam-prvi).
- Music: synthesized in tools/build.mjs (style "jaran"), no licence needed.

**Not verified:**
- Nothing was HEARD: the mix is measured only. Listen for: the dead stop at the snap (music + crowd cut at 18.29, groove back
  at 18.85), whether the fight music fights the announcer, the spray squirt (quiet source, boosted ×2.5), the clipper beds
  under v10 and v14.
- Voices were transcribed back with local Whisper before the final build; after the respelling fixes, v04 ("šišao u kupatilu")
  and v10 ("u čeru": "Čeiru"/"Čejru" both come back as "čeru", likely Whisper, not the voice) were not re-checked by ear.
  v12 comes back "Jaren si", v13 "za jaranat", v14 "kroz prozov": stand-in accent, judge by ear.
- The banner text and the chat text are true iOS size; readable on a phone at full screen, not checked on a real device.

**Weakest shot:** v09 the group chat (22.0–25.4). The phone sits low-left and the chat text is small at true size; the
jaran's message is the joke, but it is only a small bubble at y ≈ 1380. Next: push the rig higher/larger for this beat only
(KP framing ~scale 1.45) or punch the camera onto the phone when the message pops, so "neki ljudi zaborave odakle su 💔"
reads in one glance.

**Edit points:**
- lines / voices / gaps → config.js `vo`, `voices`; cue names → config.js `cues`.
- chat copy → config.js `chat`; push copy + lock date/time → config.js `push`; CTA → config.js `cta`.
- the fight choreography, shots and framing → lib/world2d.js (`poseShop`, `SH`, `shot`); the HUD / headline / phone rig /
  tag → lib/film.js; HUD styling → index.html `#hud`.
- music → tools/build.mjs style "jaran"; sfx → config.js `sfx` / `sfxLists`.

## Round 2 · 2026-12-14 · renders/v2.mp4 (deliver: renders/v2-final.mp4)

**Owner's note:** "make this video in the kod-njenih style, copy the style fully".

**Built** (same story, same NARACIJA.md word for word, same voices; only the look and the engine changed):
- v1 sources moved to `src-v1/` (index.html, config.js, timing.js, lib/, tools/build.mjs, audio/mix.wav + music.wav): they
  rebuild v1. v1 renders untouched.
- kod-njenih engine, copied (read only, nothing written there): lib/people2d.js (+ quiff hair, gold chain, clipper stripe,
  spray drops, rotate pose), film.js base, screens.js, iphone.js, fit.js, tools/build.mjs (+ `speak` respelling, `af`).
  New world lib/jaran2d.js: the shop (window on the Miljacka + bridge, clock, price board in €, door with OTVORENO, bench,
  chair, wood plank floor), the arena overlay, the sky set (hills, river, bridge, star), cameras with pans / pushes / whips.
- Frame 0: no headline or tape any more; the jaran's bubble "Brate, ubaci me, jarani smo!" is up at 0.0 on a two-shot.
- Bubbles (kod-njenih style, centred x 540) for v01 v03 v04 v06 v07 v08 v13 v14; no bubble, mouth closed for Kenan's
  narration v02 v05 v09 v10 v11 v12.
- Fight kept: HUD (KENAN / JARAN bars, ROUND 1, 99 timer, combo 2–6, ROUND 1 / FIGHT! / K.O.), spray, cape whip, clipper
  stripe, collar grab + spin, out through the window, over the Miljacka to a twinkle star, the bench holds up 10 / 10 / 10,
  hard snap back with the window intact.
- v1 weak spots fixed: people big in frame (two-shots at k 2.25–2.6, faces at 3.3–4.0); the chat is a punch-in on the
  phone (k 6.0) so "neki ljudi zaborave odakle su 💔" reads; the push lands with Kenan's smirk visible above the phone;
  the v14 callback is framed close (window + the jaran in the chair) with the K.O. flash on the glass.
- Music: the real recorded funk track from kod-njenih (was synth), dead stops on the flicker and at the snap.
- End card: kod-njenih's (mark, "Napiši u komentare", FRIZER, besplatno, comment bubble + arrow), 2.3 s, no spoken line.
- QA fixes after v2-qa1: the sky jaran bigger, flies to a bigger star that now shows for ~0.3 s before K.O.; K.O. cards no
  longer touch the K.O. letters; push banner y 300; crowd 0.26 → 0.07, star ding 0.42 → 0.16 (fx2 now sits 11 dB under
  the voice); the v01 bubble up at frame 0 (was popping in at 0.1).

**Measured** (v2-final.mp4):
- 37.60 s · 1080 × 1920 · 30 fps · −14.1 LUFS · true peak −1.3 dBTP · voice over music min 20.2 dB.
- `npm run check`: 0 errors, 1 warning (dead_stretch: the drawn world runs off one proxy tween, so the checker sees no
  motion; the sweep shows it moving).
- freezedetect (n 0.001, ≥ 0.6 s): one, 36.57–37.27 (0.7 s) on the end card (only the small arrow bobs).
  silencedetect (−45 dB, ≥ 0.4 s): none.
- One-frame outlier scan (54 × 96 luma, every frame vs its neighbours, render with --no-browser-gpu): 0 of 1128.
- Frame sweep (0–3 s every 0.25 s, then every 0.5 s): snaps/sweep-v2/sheet1-4.jpg (no time stamps: this ffmpeg has no
  drawtext; tiles run row by row). Stills strip: snaps/stills-v2/strip.jpg.
- Whisper transcribe-back (local, `tools/transcribe.mjs --free`), word for word:
  v01 "Brate, ubaci me, ja rani smo" ✓ · v02 ✓ · v03 "Ja sam upet, brate" (pet) · v04 ✓ · v05 ✓ · fx1 ✓ · v06 "Jara ni smo" ✓ ·
  fx2 ✓ · v07 ✓ · v08 "Promjenio si se od kad imaš salon" ✓ · v09 "5 minuta kasnije u grupi…" ✓ · v10 "…ko se zakazao u
  čeru" (Čejru) · v11 "Uveče, gleda ko…" (gle ko) · v12 "Jaren si, al termin nisi" · v13 "A popust za jaranat" ·
  v14 "…kroz prozov". The off words are the stand-in accent or Whisper's Bosnian; same as v1, judge by ear.

**Line timing** (gaps = start − previous end):

| line | who | start–end (s) | gap | shot |
|---|---|---|---|---|
| v01 | jaran | 0.00–1.91 | — | two-shot, his arm on Kenan, bubble at 0.0 |
| v02 | kenan (narr.) | 1.96–5.30 | 0.05 | whip to the bench (1.91), watch check → Kenan's face (3.94) |
| v03 | mirza | 5.15–6.44 | −0.15 | push onto Mirza (5.09), bubble |
| v04 | jaran | 6.49–9.23 | 0.05 | the jaran points at his head (6.43), bubble |
| v05 | kenan (narr.) | 9.28–10.73 | 0.05 | Kenan's face (9.22), push-in, flicker (10.20) |
| fx1 | ann | 10.83–12.15 | 0.10 | arena + HUD (10.76), ROUND 1, FIGHT! (11.57) |
| (action) | — | 12.15–16.15 | 4.0 | spray 12.27 · cape 13.17 · clipper 14.06 · grab 14.83 · throw 15.46 · glass 15.68 |
| v06 | jaran | 16.15–17.04 | — | sky over the bridge (16.03), star (16.74) |
| fx2 | ann | 17.14–18.03 | 0.10 | K.O. + bench 10/10/10 (17.08, cards 17.39) |
| v07 | kenan | 18.23–19.98 | 0.20 | SNAP (18.09), window intact, bubble |
| v08 | jaran | 20.03–21.83 | 0.05 | on the jaran (19.97), backs out, door (21.68) |
| v09 | kenan (narr.) | 21.91–25.17 | 0.08 | phone at x 540 (21.83), message (23.41), punch-in, 💀 24.00, 😂 24.50 |
| v10 | kenan (narr.) | 25.25–27.54 | 0.08 | time-lapse (25.17), capes swap 25.81 / 26.47, dusk |
| v11 | kenan (narr.) | 27.62–29.39 | 0.08 | evening lock screen (27.54), push (28.08) |
| v12 | kenan (narr.) | 29.49–31.26 | 0.10 | smirk, pockets the phone (29.59) |
| v13 | jaran | 31.36–32.55 | 0.10 | "SRI 16 · Srijeda, 10:00" tag (31.26), the jaran in the white cape, bubble |
| v14 | kenan | 32.60–34.82 | 0.05 | clipper on (32.72), glance (33.47), K.O. flash on the window (33.79) |
| end card | — | 35.30–37.60 | — | 2.3 s, no voice |

Every shot ≥ ~1 s except the planned beats inside the fight (shots change on each hit, ~0.7–0.9 s each, one continuous camera).

**70 / 90 map:** 0–2 s a friend asking to skip the queue (bubble at 0.0) · ~5 s three booked clients glaring = the stake ·
10.8–18 s the fantasy payoff (fight, window, star, 10/10/10) · 18.1 s the snap = the re-hook · 21.8–25 s the burn in the
group chat · 28.1 s the Chairo push "Novi termin" = the turn (app mentioned once, casually) · 33.8 s the K.O. callback =
the last laugh · 35.3 s the FRIZER CTA. 70 % of 37.6 s = 26.3 s (in the time-lapse, after the chat joke); 90 % = 33.8 s
(the K.O. flash lands right there).

**Not verified:**
- Nothing was HEARD: the mix is measured only. Listen for: the funk dead stops (10.24 → 11.57, 18.09 → 19.97), the crowd
  and the ding now much lower, whether the music under Kenan's narration is too busy.
- The music licence: music-funk is the track kod-njenih and aukcija use; its source/licence is not written down in those
  folders (see questions).
- Stand-in voices: v03 "pet", v10 "Čejru", v12 "Jaran", v13 "jarana", v14 "prozor" come back slightly off in Whisper.
- The chat and push text were judged on stills at 1080 × 1920, not on a phone.

**Weakest shot:** the sky (16.0–17.0). The jaran is small against the big sky and is only big for ~0.3 s before he shrinks to
the star; at phone size the gag reads as "a dot flies off". Second: the chat punch-in (22.5–25.1): at k 6.0 only Kenan's
thumbs show at the phone edges (sleeves sit behind the phone, at the frame edges); it is within the rule but thin.
Next: start the sky shot with the jaran near the camera (Z ≈ 700) and scale him down over the line.

**Edit points:**
- lines / voices / gaps / cues / sfx / music edit → config.js; the world, cameras (`SH`), poses, bubbles (`BUBS`) →
  lib/jaran2d.js; HUD, phone screens, banner, tag, end card → lib/film.js; HUD / chat CSS → index.html.
- v1 → src-v1/.

## Round 3 · 2026-12-14 · renders/v3.mp4 (deliver: renders/v3-final.mp4)

**Owner's note:** "this one is good just the fighting one is a bit boring, quicker, shorter, more actual punches instead of a
bad haircut".

**Built** (the fantasy fight only; v2's sources are in `src-v2/` and rebuild v2):
- The spray, the cape whip and the clipper stripe are gone. The fight is now real punches from Kenan's right fist: jab, jab, an
  overhand hook, then an uppercut that lifts the jaran off the floor (he tilts, eyes shut, dizzy stars circle his head). That
  ends in the existing collar grab + spin + throw through the window → the sky → K.O. 10/10/10, all as in v2.
- Kenan steps in for the combo. Each fist aims at where the jaran's face is at that moment, so every punch lands on the cheek
  or the chin.
- On each hit:
  - the jaran's head snaps back, he is knocked back, and his face ripples (the face slides inside the head);
  - a hit spark and a small star appear;
  - a white impact frame is held for 2 frames (opacity 0.12–0.2), then fades over 0.1 s;
  - the camera shakes;
  - the JARAN bar drops in chunks (100 → 86 → 72 → 52 → 34 → 20 → 8 → 0).
- Cartoon only: no blood, eyes squeezed shut, stars.
- The combo counter races: 2 HIT → 3 → 5 → 6 → 7 → 8 HIT COMBO!. FIGHT! now clears just before the first jab, so it no
  longer covers the punches.
- The camera pulls slightly wider and right for the punches, so both men stay in frame.
- SFX: one klupa punch per hit, each file's own tail, with the peaks on the hit frames: jab u1, jab u2, hook u6, uppercut k2,
  grab u9, throw k2 (the throw's peak offset is corrected from 0.055 to 0.091). The glass is as in v2. The music runs on through
  the fight as in v2.
- Shorter: the gap before v06 went from 4.0 to 2.2 s. Everything after the fight is 1.80 s earlier; no other line or gap changed.

**New fight timing** (all from the voice; v2 in brackets):

| beat | v3 (s) | v2 (s) |
|---|---|---|
| arena + HUD (fight0) | 10.76 | 10.76 |
| ROUND 1 / FIGHT! (fx1 10.83–12.15) | 10.81 / 11.57 | same |
| jab 1 | 12.23 | spray 12.27 |
| jab 2 | 12.45 | cape 13.17 |
| hook | 12.71 | clipper 14.06 |
| uppercut (lift) | 13.01 | — |
| collar grab + spin | 13.33 | 14.83 |
| throw | 13.73 | 15.46 |
| glass | 13.93 | 15.68 |
| sky (v06 14.35–15.24) | 14.23 | 16.03 |

The action after FIGHT! now runs 2.06 s (12.17 → 14.23) instead of 3.86 s. The punches are 0.22–0.32 s apart.

**Line timing** (v01–fx1 are unchanged; from v06 on, everything is v2 − 1.80 s):
v01 0.00–1.91 · v02 1.96–5.30 · v03 5.15–6.44 · v04 6.49–9.23 · v05 9.28–10.73 · fx1 10.83–12.15 · (fight 2.2) ·
v06 14.35–15.24 · fx2 15.34–16.23 · v07 16.43–18.18 · v08 18.23–20.03 · v09 20.11–23.37 · v10 23.45–25.74 · v11 25.82–27.59 ·
v12 27.69–29.46 · v13 29.56–30.75 · v14 30.80–33.02 · end card 33.50–35.80.
The gaps are as in v2: ≤ 0.1 s, except the planned 0.2 s between K.O. and the snap.

**Measured** (v3-final.mp4):
- 35.80 s · 1080 × 1920 · 30 fps · −14.0 LUFS · true peak −1.4 dBTP.
- `npm run check`: 0 errors, 1 warning (dead_stretch, the known one).
- freezedetect (≥ 0.6 s): none. silencedetect (−45 dB, ≥ 0.4 s): none.
- One-frame outlier scan (54 × 96 luma, `--no-browser-gpu` render): 0 of 1074. The impact flashes are held 2 frames on
  purpose, so the scan does not count them.
- Every fight hit was snapshotted before, at and after impact (snaps/r3a–r3d):
  - First pass: the hook landed short and FIGHT! covered the jabs. Both were fixed.
  - Final: each fist touches the face, every arm runs from the shoulder through the sleeve, and nothing clips.
  - During the spin the jaran passes behind Kenan's head; this is the v2 throw, unchanged.
- Hits strip: snaps/stills-v3-fight/strip.jpg. Sweep: snaps/sweep-v3/sheet1-4.jpg.
- **Frame compare v3 vs v2** (`tools/framecmp.py`, 270 × 480 luma, every 0.5 s; renders/v2.mp4, which has the same picture as
  v2-final):
  - 0.25–10.75 s, the same times: mean |diff| 0.00 at every sample. Pixel-identical.
  - The non-fight part after it, v2 t vs v3 t − 1.80, 16.3–37.5 s: mean 6.8 (0.5–14, worst 27.6 at the chat punch-in).
  - These differences are the idle motion only. Breathing, blinks, the camera drift and the wall clock run on absolute time,
    not on cues, so a 1.8 s shift lands them in a different phase. The punch-in at k 6 magnifies the drift.
  - Side by side (snaps/cmp-v2-v3/sheet.jpg, v2 left, v3 right): the same shots, bubbles, phone, push, tag, callback and end
    card.

**Not heard:**
- Nothing was listened to. Check by ear that the six punches read as separate hits at 0.22–0.32 s apart (the tails overlap)
  and that they sit well against the funk.
- The impact flash and the shake were judged on stills, not at speed.

**Note:** renders/v1.mp4, v1-qa1.mp4, v1-final.mp4 and v2-final.mp4 were removed from renders/ by someone else between round 2
and round 3. This session did not delete them. v2-final can be rebuilt from renders/v2.mp4 + src-v2/audio/mix.wav.

## Round 4 · 2026-12-14 · renders/v4.mp4 (deliver: renders/v4-final.mp4)

**Owner's notes:** "good job but the outro cta should be same as in 'frizer-me-ostavio' and add some recognizable sentence for
this here like we have it there. can u find some actual 'ROUND 1 FIGHT' and 'KO' recognizable used in memes and stuff the real
voices for this i think that would be real nice". Follow-up answers: use the REAL meme clips (Mortal Kombat "Round one… Fight!",
the classic "K.O."), copyright / mute / claim risk knowingly accepted; the closing sentence is the barber question.

**Built** (only these notes; v3's sources are in `src-v3/` (index.html, config.js, timing.js, lib/, tools/build.mjs,
audio/mix.wav) and rebuild v3):
- **The end = frizer-me-ostavio's glass quick CTA** (its index.html CSS + film.js block, copied; frizer-me-ostavio was only read).
  Glass blur 22 px + dark 0.5 over the still-playing Wednesday shot (the clipper, the K.O. on the window and the v14 bubble stay
  behind the glass); the whole block at once (glass at the cue `cta`, the text 0.3 s later), no logo, no counter. Same layout,
  fonts and sizes: "Pošalji ovo / svom frizeru." (800 100 px) · "Je li ti jaran ikad / tražio preko reda?" (700 58 px) ·
  "Napiši u komentar ↓" (gold) · chip "Frizeri: Chairo je besplatan · link u biu". Only change against frizer: z-index 70/71
  (here the bubbles and the flash are not inside a transformed #cam). The old kod-njenih end card (mark, FRIZER, besplatno, arrow),
  its dim and its pop are gone.
- **v15**, Kenan (edge-tts bs-BA-GoranNeural +12 %, his usual stand-in), 0.05 s after v14: "Pošalji ovo svom frizeru. A ti
  napiši, je li ti jaran ikad tražio preko reda?" No respelling needed. The pause on the "." was squeezed from 0.81 s to 0.10 s
  (config.squeeze). `cta = v15 start − 0.04`, film end = v15 end + 0.6 (frizer-me-ostavio's timing). Added to NARACIJA.md and
  config.js vo[]. The music's end fade now starts at `cta` (same 1.9 s, same 0.3 gain).
- **The real meme announcer** (new `line.clip` in tools/build.mjs: a recorded file, cut on silence only, 5 ms / 40–50 ms edge
  fades, no squeeze, no tempo, no EQ, gained to −19 LUFS on the cut; word times set by hand from the waveform + spectrogram):
  - fx1 = the classic Mortal Kombat arcade "Round one… Fight!" (with its own arcade reverb): file 0.015–2.990 s (2.975 s), words
    Round 0.02 · one 0.53 · Fight 1.39 · "Fight!" ends 2.12.
  - fx2 = a clean voiced "K.O." (two syllables, "Kay… O!"): file 0.012–1.290 s (1.278 s), K 0.02 · O 0.65.
  - Picture fitted to the clips: ROUND 1 slams 0.02 s before "Round", FIGHT! 0.04 s before "Fight" (12.165; voice onset 12.21),
    K.O. 0.06 s before "K" (16.105; voice onset 16.17). The punches now start when "Fight!" ENDS (act0 = its end + 0.06; the
    reverb tail runs under the first jabs), and the hits keep v3's spacing exactly (act0 + 0.06 / 0.28 / 0.54 / 0.84 / 1.16 /
    1.56, glass +0.2, act0 → v06 2.18 s). The fight itself is unchanged; it is 0.825 s later.
  - Gaps: v05 → fx1 0.10 · fx1 → v06 1.37 (the fight; was 2.2 s, the clip's 0.81 s reverb tail now covers the rest) ·
    v06 → fx2 0.10 · fx2 → v07 0.20 (the planned K.O. → snap) · v14 → v15 0.05.
  - The edge-tts fx1/fx2 takes (assets/vo/fx1.*, fx2.*) are left in place, unused.

**Clip sources + rights** (downloaded into assets/sfx/meme/, a new folder; the originals are kept untouched):
- fx1: https://www.myinstants.com/media/sounds/zoeira-round-one-fight-mk.mp3 (page https://www.myinstants.com/en/instant/zoeira-round-one-fight-mk-20335/,
  "Zoeira - Round One! Fight! (MK)"; byte-identical to /media/sounds/3-round-one-fight_69VXzfn.mp3). 3.239 s, MP3 44.1 kHz stereo.
- fx2: https://www.myinstants.com/media/sounds/ko-sound-effect_ksccnkc5.mp3 (page https://www.myinstants.com/en/instant/k-o-61172/, "K O!").
  1.600 s, MP3 44.1 kHz stereo. The game it comes from is not stated on the page.
- **Commercial game audio, used at the owner's request, mute/claim risk accepted by the owner 2026-12-14.**
- Checked and not used (same folder): mortal-kombat-9-sound-drop-round-1-fight.mp3 (the most-viewed "Round One Fight" on
  myinstants, 135k views, but MK9 with a constant −35 dB bed under it), r0und-one-fight.mp3 (music under it),
  mortal-kombat-round-one.mp3 ("Round one" only), mlg-resource-street-fighter-ko-greenscreen.mp3 (the most-viewed
  "Street Fighter K.O", 89k views, but a 5.7 s explosion/noise bed at about −5 dB RMS with the voice buried in it: it would
  swamp the mix). Note: SF II itself does not voice "K.O."; the clean voiced clip was picked over the noisy SF meme file.
- Verified: ffprobe (real MP3 audio, durations above); local Whisper (large-v3) on the files: "Round one, fight!" / "K. O.";
  on the film's voice stem: "Round 1. Fight!" … "K.O.!"; spectrograms looked at (two clean voiced syllables for the K.O.;
  "Round one" + a separate "Fight" with the arcade reverb tail for fx1).

**Timing from the fight on** (s; v3 in brackets; before 10.76 nothing moved):

| beat / line | v4 | v3 |
|---|---|---|
| arena + HUD (fight0) | 10.76 | 10.76 |
| fx1 (clip) | 10.83–13.80 | 10.83–12.15 |
| ROUND 1 / FIGHT! | 10.81 / 12.165 | 10.81 / 11.57 |
| act0 · jab 1 · jab 2 · hook · uppercut | 12.995 · 13.055 · 13.275 · 13.535 · 13.835 | 12.17 · 12.23 · 12.45 · 12.71 · 13.01 |
| grab · throw · glass · sky | 14.155 · 14.555 · 14.755 · 15.055 | 13.33 · 13.73 · 13.93 · 14.23 |
| v06 | 15.18–16.07 | 14.35–15.24 |
| fx2 (clip) · K.O. slam · cards | 16.17–17.44 · 16.105 · 16.415 | 15.34–16.23 · 15.28 · 15.59 |
| v07 · snap | 17.64–19.39 · 17.503 | 16.43–18.18 · 16.29 |
| v08 | 19.44–21.24 | 18.23–20.03 |
| v09 | 21.32–24.58 | 20.11–23.37 |
| v10 | 24.66–26.95 | 23.45–25.74 |
| v11 · push | 27.03–28.80 · 27.496 | 25.82–27.59 · 26.283 |
| v12 | 28.90–30.67 | 27.69–29.46 |
| v13 | 30.77–31.96 | 29.56–30.75 |
| v14 · K.O. on the glass | 32.01–34.23 · 33.20 | 30.80–33.02 · 31.99 |
| v15 · glass CTA | 34.28–38.62 · 34.243 (text 34.543) | — · old end card 33.50 |
| end | 39.223 | 35.80 |

Everything after the fight is +0.825 s (the longer "Round one… Fight!"); from v07 on +1.215 s (the K.O. clip is 0.39 s longer).

**Measured** (v4-final.mp4):
- 39.23 s · 1080 × 1920 · 30 fps · −14.1 LUFS · true peak −1.3 dBTP (under the 40 s maxLength).
- Per line: fx1 −18.9 LUFS, fx2 −19.0, v15 −19.8 (the clips needed −7.7 / −9.3 dB); voice over music min 20.4 dB; music under
  v15 −48.4 LUFS.
- `npm run check`: 0 errors, 1 warning (dead_stretch, the known one).
- freezedetect (n 0.001, ≥ 0.6 s): one, 36.60–37.27 (0.67 s), under the glass CTA (the blur flattens the idle motion; v15 is
  speaking). silencedetect (−45 dB, ≥ 0.4 s): none.
- One-frame outlier scan (54 × 96 luma, `--no-browser-gpu` render): 0 of 1177.
- **Frame compare v4 vs v3, 0 → 10.76 s (to the fight):** 321 of 323 frames bit-identical (framemd5 of 270 × 480 luma); the
  last two frames before the cut into the arena (10.70, 10.73) differ by mean 0.04 / 255 (encoder, not picture).
  tools/framecmp.py every 0.5 s: mean 0.00.
- v15 transcribed back (Whisper large-v3, on the film's voice stem): "Pošalji ovo svom frizeru, a ti napiši je li ti Jaran ikad
  tražio preko reda" = word for word.
- Stills: snaps/stills-v4/ (round1, fight, ko, ko-cards, cta, strip.jpg), CTA safe zone snaps/stills-v4/cta-safezone.jpg (text
  x ≈ 225–855, y ≈ 566–1227, inside 108–972 × 192–1728), side by side with frizer-me-ostavio's final-v1 CTA:
  snaps/stills-v4/cta-vs-frizer-me-ostavio.jpg. Last 6 s every 0.25 s: snaps/sweep-v4-end/sheet.jpg. Snapshots: snaps/r4a/.

**Not heard:**
- Nothing was listened to. Check by ear: the MK clip's reverb tail under the first two jabs (it rings ~0.8 s past "Fight!"),
  whether the K.O. clip sounds like the one the owner means, the clips' loudness against Kenan / the jaran (matched by LUFS only),
  and the music fade + clipper under v15.
- The fx1 source peaks over 0 dBFS when decoded (+4.3 dBFS; the MP3 is mastered hot): it was gained down 7.7 dB, so nothing
  clips in the mix, but any clipping already baked into the meme file stays.
- Which game the K.O. clip is from is not known (the page doesn't say).

**Weakest shot:** the CTA background. The Wednesday shot is light (cream wall, white cape), so under the same 0.5 glass the
CTA reads with less contrast than frizer-me-ostavio's dark spot shot (side-by-side still). It is the same CTA as asked; if it
reads weak on a phone, the fix is a darker glass for this film only (e.g. 0.62), not done here.

**Edit points:** clips → config.js vo[] `clip` (file, from, to, marks, lufs); CTA copy → config.js `endCta` + the line split in
lib/film.js §5; CTA look → index.html `#endg` / `#endq`.

## Round 5 · 2026-12-14 · renders/v5.mp4 (deliver: renders/v5-final.mp4)

**Owner's notes:** "u can create elevenlabs voices, make sure at 00:16 you add voice fading for distance as he goes out. make sure
ur using elevenlabs v4, make sure voices are nice not sounding like they are from the bottom of a well, you can sometimes skip
commas to improve talking and not be so slow. especially when you put '..., brate' the brate has so much space from text before its
crazy, on the start one guy on the bench says that, you should probably in narration remove that comma"

**Built** (v4's sources are in `src-v4/`: index.html, config.js, timing.js, lib/, tools/build.mjs, audio/mix.wav). Picture code
(lib/, index.html) untouched; only the voice and the cues that follow it moved.

**Voices.** Every spoken role on ElevenLabs `eleven_v4`, `language_code: bs`, similarity 0.75, `mp3_44100_128` (account max), one
request per take. Tool `tools/eleven-r5.mjs` (port of telefon-otkaz eleven-v8.mjs; every take transcribed back with Scribe
`scribe_v1`, audio events on). Prompts `snimak/r5/prompts.json` (4–8 takes per line) + `snimak/r5/prompts-fast.json` (3 more per line
at API speed 1.15/1.2), all in `snimak/r5/cand/` with `report*.txt` and `measure*.txt`. Measurements `tools/r5-measure.py`, picks
`tools/r5-pick.py` → `snimak/r5/<id>.mp3 + .json (+ .scribe.json)`, read by build.mjs through `line.take`. No edge-tts anywhere
(the old assets/vo takes are left on disk, unused). fx1/fx2 meme clips unchanged.

**Cast** (audition `snimak/r5/audition/`, one line per role, picked by measurement):
| role | voice | id | why |
|---|---|---|---|
| Kenan | Ivan – Clear Croatian Narrator | `jJ1MUnCKtrOI23TlUUHc` | Davor (`kpx2bGcCm6NK1UJ5jxMH`, labelled middle-aged) was tried first on v02 and v07: it said "kao" for "ko" once, and it measured the darkest and most reverberant of the three (>4 kHz share −17.2/−17.5 dB vs Ivan −8.8/−13.2; tail after the last word 0.21 s both times vs Ivan 0.11/0.18). Ivan is labelled young, said "k'o" correctly, and had the widest pitch range (16.3 st). Dominik was the third option. |
| jaran | Mihael – Croatian Radio TV host | `jVBTQrP67HZEE22UqQGF` | Of Mihael, Adnan, Dominik, Martin and Slobodan: the loudest (−19.2 dB median), the crispest (>4 kHz −11.8 vs −15.5…−17.8), and the only one Scribe wrote with "!"; range 13.9 st, F0 ~200 Hz |
| Mirza | Martin – Conversational | `CgDf4YS1Sotf0h6n2vtV` | Of Marko-Detached (`peXmQaCErbfrWCM5FqjH`), Dominik, Martin and Adnan: the flattest read (6.2 st, deadpan) and crisp (−8.9 dB >4 kHz). Adnan had a 0.57 s tail |
Marko `ocaele7kOTNS1wQzhbSM` was never used.

**EQ / level.** `config.voiceEq` = the owner's cleanup EQ (`highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,
equalizer=f=9000:t=h:w=1:g=2`), applied to every ElevenLabs line after the atempo (build.mjs `voiceChain`, ported from
telefon-otkaz). Not applied to the meme clips. `voice.lufs −19`: every line is levelled to −19 LUFS on its own. Measured per line in
the mix: all lines −18.9 to −19.0 LUFS, except v06 at −24.8 (the away fade, levelled before the fade).

**Commas.** Commas are dropped from the spoken text only; the bubbles keep `say`. Squeeze is tighter: `thr −36, maxPause 0.08, keep 0.06,
head 0.02, tail 0.04` (was −40 / 0.12 / 0.10 / 0.02 / 0.05).

**Tempo.** `voice.tempo 1.1` (atempo, pitch kept) on every ElevenLabs line. At natural pace the eleven_v4 takes are 0.3–0.9 s longer
per line than v4's edge-tts +12 %, and the film came to 46.3 s. With 1.1, the tighter squeeze and the shortest valid takes it is
41.68 s. API `speed` 1.15/1.2 barely shortened anything (e.g. v15 4.96 → 4.97–5.03 s). `maxLength` was raised from 40 to 42.

| line | who | tags + spoken text sent | pick (of) | why | range / tail | longest inner pause raw → film |
|---|---|---|---|---|---|---|
| v01 | jaran | `[excited] [cocky] Brate ubaci me jarani smo!` | v01f-3 (7) | shortest exact (2.44 s), no pause | 14.3 st / 0.17 s | 0.04 → 0.04 |
| v02 | kenan | `[cocky] [ironic] Trojica zakazanih sjede a svi gledaju u mene ko da sam ih izdao.` | v02-4 (7) | shortest (3.96 s), range 15.7, no ≥ 0.1 pause | 15.7 / 0.13 | 0.04 → 0.04 |
| v03 | mirza | `[flat] [dry] [unimpressed] Ja sam u pet brate.` | v03f-3 (7) | flattest (2.3 st = deadpan), shortest 1.22 s; "pet→brate" silence 0.08 s in the raw take | 2.3 / 0.14 | 0.10 → 0.03 |
| v04 | jaran | `[offended] [pushy] Ja sam ti prvi dao glavu kad si šišo u kupatilu!` | v04-1 (11) | shortest, loud, range 17.3 | 17.3 / 0.24 | 0.12 → 0.06 |
| v05 | kenan | `[confident] [teasing] A u glavi mi je bilo ovako.` | v05-4 (7) | shortest 1.83 s, animated (F0 180), no pause; -2 opened with a laugh | 12.4 / 0.18 | 0.05 → 0.05 |
| v06 | jaran | `[shouting] [excited] Jarani smooo!` | v06f-1 (7) | stretched "smooo" (0.72 s), high shout (F0 314); -2/-4 added "Aaah"/"Jaaa" | 15.0 / 0.26 | 0.00 → 0.03 |
| v07 | kenan | `[deadpan] [confident] Brate zakaži se ko čovjek.` | v07-4 (7) | calm, fewest stops, lowest tail; -2 said "čovek" | 6.3 / 0.11 | 0.10 → 0.05 |
| v08 | jaran | `[offended] [theatrical] Promijenio si se otkad imaš salon.` | v08-4 (7) | widest range = the most dramatic (14.7 st), no pause | 14.7 / 0.29 | 0.00 → 0.00 |
| v09 | kenan | `[sarcastic] [amused] Pet minuta kasnije u grupi neki ljudi zaborave odakle su.` | v09-4 (7) | shortest 3.51 s, no pause; -2 opened with a laugh | 10.3 / 0.21 | 0.01 → 0.02 |
| v10 | kenan | `[cocky] [calm] A ja šišam redom ko se zakazao u Čeru.` | v10f-2 (11) | "Čeru" per README (Chairo = Čero); widest range 17.6, shortest | 17.6 / 0.22 | 0.04 → 0.04 |
| v11 | kenan | `[cocky] [playful] Uveče gle ko mi se zakazao.` | v11f-2 (7) | shortest, range 15.6, no pause; -1/-3 opened with a laugh | 15.6 / 0.12 | 0.02 → 0.01 |
| v12 | kenan | `[confident] Jaran si al termin nisi.` | v12-5 (9) | -1/-3 add "Hm", -4 "Jarac", -2 a laugh lead-in; -5 exact, no pause | 13.7 / 0.19 | 0.05 → 0.07 |
| v13 | jaran | `[hopeful] [pushy] A popust za jarana?` | v13-4 (7) | no pause (−2 had 0.19 s), range 13.5 | 13.5 / 0.14 | 0.06 → 0.05 |
| v14 | kenan | `[calm] [sarcastic] Popust ti je što nisi izletio kroz prozor.` | v14-4 (9) | the only take where Scribe hears "ti". In -1/-3/-5 Scribe hears "Popust je" and Whisper "Popusti je", so the "ti" is swallowed | 9.1 / 0.36 | 0.09 → 0.05 |
| v15 | kenan | `[friendly] [confident] Pošalji ovo svom frizeru. A ti napiši je li ti jaran ikad tražio preko reda?` | v15-1 (7) | the 0.26 s stop at the "." is squeezed; shortest result | 15.7 / 0.15 | 0.26 → 0.04 |
Range is the F0 p5–p95 range from autocorrelation; it is only meaningful relative to other takes. Tail is the time from the last frame over −30 dBFS to −60 dBFS, i.e. room/reverb decay. A pause is a run of 10 ms frames with a peak under −40 dBFS inside the speech (`tools/r5-pauses.py`). "Film" is measured on the line's span in vo.wav.

**Scribe word-for-word check.** Every pick is word-exact, č/ć included, with two exceptions:
- v04: Scribe hears **"šišao"** on all 11 takes. Whisper also hears "šišao" on 3 of them, including "šiš'o" and "šišo-u" respellings and a [Bosnian slang] tag. eleven_v4 normalises the colloquial "šišo", so the voice says "šišao" while the bubble says "šišo".
- v10: "Čeru" is a respelling, heard as "čeru".

A Scribe pass on the whole voice stem (`snimak/r5/vo-v5.scribe.json`) matches the script, but it heard "zakazao **večer**" for "zakazao u Čeru". The cut v10 segment alone reads "u čeru".

**Distance fx (v06, line.fx "away", `config.awayFx`).**
- Level: falls 0 → −18 dB, dB linear in (t/T)^1.3.
- Lowpass: 2-pole, closing exponentially 8000 → 2000 Hz.
- Doppler: a growing delay d(t) = 0.03·T·(t/T)². Pitch falls smoothly to −6 % (≈ −1 semitone) by the end, with a 47 ms delay at the end of the 1.58 s line.
- Tail: v06 gets squeeze tail 0.12 so it trails off.
- Measured in vo.wav, 0.2 s windows: −20.4 dBFS → −31.7 → −38.0 → −60.6. Energy over 3 kHz goes −5.5 dB → −33.7 dB. The voice reaches the sky shot at 15.44 and ends at 17.14 before the K.O. at 17.18.

**Timing** (gaps kept: v03 −0.15 overlap, the others 0–0.1, K.O.→v07 0.2; act0 → v06 = 2.175 s as in v4, the fight hits keep their spacing):
| line | v5 | v4 |
|---|---|---|
| v01 | 0.00–2.27 | 0.00–1.91 |
| v02 | 2.32–5.94 | 1.96–5.30 |
| v03 | 5.79–6.79 | 5.15–6.44 |
| v04 | 6.84–9.36 | 6.49–9.23 |
| v05 | 9.41–11.11 | 9.28–10.73 |
| fx1 | 11.21–14.19 | 10.83–13.80 |
| act0 · throw · sky | 13.375 · 14.935 · 15.435 | 12.995 · 14.555 · 15.055 |
| v06 | 15.55–17.14 | 15.18–16.07 |
| fx2 · K.O. | 17.23–18.51 · 17.175 | 16.16–17.44 · 16.105 |
| v07 · snap | 18.71–20.69 · 18.573 | 17.64–19.39 · 17.503 |
| v08 | 20.74–22.82 | 19.44–21.24 |
| v09 | 22.90–26.17 | 21.32–24.58 |
| v10 | 26.25–28.54 | 24.66–26.95 |
| v11 · push | 28.62–30.71 · 29.226 | 27.03–28.80 · 27.496 |
| v12 | 30.81–32.57 | 28.90–30.67 |
| v13 | 32.67–34.29 | 30.77–31.96 |
| v14 · K.O. on glass | 34.34–36.72 · 35.621 | 32.01–34.23 · 33.20 |
| v15 · glass CTA | 36.77–41.08 · 36.733 | 34.28–38.62 · 34.243 |
| end | 41.683 | 39.223 |

**Measured (v5-final.mp4).**
- Format: 41.70 s · 1080×1920 · 30 fps · −14.1 LUFS · true peak −2.0 dBTP · LRA 3.0 LU.
- `npm run check`: 0 errors, 1 warning (the known dead_stretch).
- freezedetect (n 0.001, ≥ 0.6 s): none. silencedetect (−45 dB, ≥ 0.4 s): none.
- One-frame outlier scan (54 × 96 luma): 0 of 1251. Sweep: `snaps/sweep-v5/sheet1..4.jpg`.
- Bubble moments (`snaps/v5-bubbles/sheet.jpg`, the start and end of each bubble line): every bubble is on screen with its own line and the right speaker.

**What is NOT heard.** Nothing was listened to. Casting, emotion and the "well" were judged only from measurements: pitch range, level, >4 kHz share and tail decay. These are unverified by ear:
- whether Ivan reads as a cocky 20-something barber (he is a "narrator" voice) and whether Ivan and Martin sound clearly different (both F0 ~115–145 Hz);
- whether Mihael's v08 sounds hurt rather than just loud;
- whether ×1.1 on top of API speed 1.05–1.2 sounds rushed;
- whether the 0.06 s sentence join in v15 ("frizeru. A ti") is too tight;
- whether the away fx reads as "flying away" or as a muffle;
- whether the "šišao"/"šišo" mismatch is noticeable;
- whether "u Čeru" sounds like the brand in context (the full-stem Scribe heard "večer").

**Weakest moment:** the length. The film is 41.7 s (v4 39.2), over the old 40 s guard. If it must be ≤ 40, the options are atempo 1.15–1.2 (beyond the 1.1 cap) or cutting a line; neither was done.

## Round 6 · 2026-12-14 · renders/v6.mp4 (deliver: renders/v6-final.mp4)

**Owner's notes:** "outro instead of 'je li ti jaran..' say 'jel tebi jaran...'
the 'jarani smoo' fadeout is real bad, like its made like the guy is going down, generate a long o like 'jarani smoooooo' and u fade it out with edit i gues is better
'brate ubaci me jarani smo' the 'jarani' is so fast spelled out, the word in bosnian has some extension on second a, a bit longer
and on the intro it should not be like excited its like he is expecting that favor like he is saying it with a emotion like the other side is obligated or something u get me, this whole 'jaran' voice is kind of off sounds too excited or whatever"

**Built.** v5's sources are in `src-v5/`: index.html, config.js, timing.js, lib/, tools/build.mjs + eleven-r5.mjs + r5-pick.py, and audio/mix.wav.
Only these changed: the jaran's five lines (v01 v04 v06 v08 v13), v15, the v06 bubble text, the CTA's second line, and the cues that
follow the voice. Kenan (v02 v05 v07 v09–v12 v14) and Mirza (v03) are v5's takes, untouched. The meme clips, voiceEq, −19 LUFS per line,
squeeze, tempo 1.1 and gaps are as in v5. Tools: `tools/eleven-r5.mjs` (it now also knows `boris` and `luka`), new `tools/r6-vowel.py`
(the /a/ lengths inside a word), `tools/r6-hold.py` (the held final vowel) and `tools/r6-pick.py` (→ `snimak/r6/<id>.mp3 + .json`).
Takes are in `snimak/r6/cand/`, and the audition is in `snimak/r6/audition/`.

**Jaran audition** (one line per voice, the same new tags, stability 0.5; `snimak/r6/audition.json` and `audition2.json`). Ivan and Martin were
excluded (Kenan and Mirza). Marko `ocaele7kOTNS1wQzhbSM` was never used.
| voice | a01 range / SD / hf / tail | a13 | a08 | note |
|---|---|---|---|---|
| Mihael `jVBTQrP67HZEE22UqQGF` | 10.0 st / 9.0 / −13.0 / 0.29 | 12.0 / 8.3 / −11.8 / 0.16 | 14.1 / 7.0 / −10.2 / 0.27 | F0 ~130 Hz (v5 145–205) |
| Luka `olecVpv03asgm9w2Vs6l` (middle-aged) | 12.1 / 7.3 / −13.0 / 0.28 | 13.2 / 6.8 / −14.1 / 0.16 | 17.0 / 6.0 / −10.1 / 0.27 | the runner-up |
| Adnan `FXFcxnjikw0naYO1PPrU` | 10.6 / 7.5 / −15.5 / 0.23 | 23.8 / 8.4 / −21.5 / 0.18 | 16.5 / 6.6 / −10.9 / 0.31 | dark, a rising question |
| Dominik `5yVJCbHWDunWzfyT4PLW` | 14.1 / 8.8 / −18.0 / 0.22 | 22.3 / 8.5 / −17.6 / 0.17 | 11.0 / 7.7 / −15.5 / 0.24 | dark |
| Marko-Detached `peXmQaCErbfrWCM5FqjH` | 18.2 / 8.1 / −21.7 / 0.38 | 19.9 / 8.6 / −21.7 / 0.15 | – | dark, long tail |
| Boris `ORj2QX1ZOw3xbwFO9F41` (middle-aged) | 11.9 / 8.5 / −15.0 / 0.23 | 21.0 / 8.6 / −19.5 / 0.17 | – | dark |
(range = F0 p5–p95 in semitones; SD = level SD over the speech in dB; hf = energy share over 4 kHz in dB; tail = room decay in s. `tools/r5-measure.py`.)

Mihael and Luka were then voiced on all five lines (4–6 takes each). Per picked line, Mihael on the new direction has a lower pitch range than
v5's Mihael (v01 13.0 vs 14.3, v04 14.3 vs 17.3, v08 14.4 vs 14.7, v13 12.1 vs 13.5) and a lower level SD on v08 (6.2 vs 7.6) and v13
(7.9 vs 8.3), but a higher one on v01 (8.6 vs 7.5) and v04 (8.0 vs 7.7). His F0 median dropped from 145–205 Hz to 117–147 Hz, the main measurable sign of "less excited".
On v08 and v13 Luka's pitch range is higher than v5's (15.5/14.1), his v01 tail is 0.29–0.36 s and he is labelled middle-aged.
**Pick: Mihael `jVBTQrP67HZEE22UqQGF`, re-directed** (lowest pitch variance, the crispest of the six, young, word-exact).
If the owner meant the timbre itself, Luka's full set is on disk (`snimak/r6/cand/v0*l-*`).

**Texts sent** (eleven_v4, bs, similarity 0.75; v01 API speed 0.9, the others 1.0):
| line | pick (of) | tags + text sent | why |
|---|---|---|---|
| v01 | v01m-3 (4) | `[casual] [entitled] Brate ubaci me jaraani smo.` st 0.4, speed 0.9 | 2nd a 210 ms (natural ~2:1 with the first a). -2/-4 "jaraaani" gave 310–320 ms: a 0.72–0.76 s word, over-drawn. No pause |
| v04 | v04m-3 (4) | `[matter-of-fact] [slightly offended] Ja sam ti prvi dao glavu kad si šišo u kupatilu.` st 0.5 | lowest range 14.3, F0 147. Still "šišao" (as in r5, on all 8 takes) |
| v06 | v06n-4 (11 Mihael + 6 Luka) | `[shouting] Jarani smo-oooooooooooooooooooo!` st 0.5 | the longest, steadiest held o (below) |
| v08 | v08m-2 (3+1) | `[slightly offended] [casual] Promijenio si se otkad imaš salon.` st 0.5 | range 14.4, level SD 6.2, F0 117 |
| v13 | v13m-1 (3+1) | `[casual] [entitled] A popust za jarana?` st 0.5 | the shortest inner pause, SD 7.9, tail 0.15 |
| v15 | v15-2 (4) | `[friendly] [confident] Pošalji ovo svom frizeru. A ti napiši jel tebi jaran ikad tražio preko reda?` (Ivan) st 0.3 | word-exact ("jel` tebi"), tail 0.12, range 15.9 ≈ v5 |
Every take was transcribed back with Scribe. All picks are word-exact except v04 "šišao" (known since r5). Scribe hears v06 as "Jarani smooo!".

**v01 second a** (`tools/r6-vowel.py`: /a/ = the 500–1100 Hz band over the 80–400 Hz band above the word's midpoint and within 12 dB of the peak;
the /r/ tap splits the two a's; checked on spectrograms): **v5 120 ms in the take → 109 ms in the film (×1.1). v6 210 ms in the take →
210 ms in the film** (v01 `tempo: 1.0`, no atempo). The first a is 100 ms. The word "jarani" is 0.50 s (v5 0.38 s raw / 0.35 s in the film).

**v06 held o and fade.** Away fx removed from build.mjs and config: no doppler, no lowpass. The energy over 3 kHz stays at −8.7/−8.8 dB
through the fade (r5: −5.5 → −33.7). `tools/r6-hold.py` on the take: held o 0.86–2.49 s = **1.64 s**, F0 314 Hz with SD 0.23 st (a
flat held shout), level SD 0.8 dB, 100 % within 6 dB of its peak. The other takes held 0.35–1.60 s; v5's took 0.35 s. After 2.49 s the voice
releases with a falling glide, so `line.cut 2.48` ends the take before it. In the film (×1.1) the o runs 16.62–18.13 = **1.51 s**.
**Fade:** `line.fade { from: 1.10 }` = volume only, a half-cosine g = (1 + cos πu)/2 over the last 1.25 s (16.88 → 18.13): flat start,
−6 dB at the middle, silence at the end. It is applied after the line is levelled (−19 LUFS before the fade, −21.0 LUFS measured with it).
Measured in vo.wav (0.1 s windows): −19.5 → −19.2 → −21.0 → −23.9 → −28.8 → −38.6 → −63.5 → silence at 18.13. The K.O. cue is at 18.17
and the clip at 18.23. Bubble: "Jarani smooooo!".

**Timing** (gaps kept: v03 −0.15, the others 0.05–0.1, K.O. → snap 0.2 (now fx2 → v07 0.2 as before), act0 → v06 2.18):
| line | v6 | v5 |
|---|---|---|
| v01 | 0.00–2.43 | 0.00–2.27 |
| v02 | 2.48–6.10 | 2.32–5.94 |
| v03 | 5.95–6.95 | 5.79–6.79 |
| v04 | 7.00–9.74 | 6.84–9.36 |
| v05 | 9.79–11.49 | 9.41–11.11 |
| fx1 | 11.59–14.56 | 11.21–14.19 |
| act0 · throw · sky | 13.755 · 15.315 · 15.815 | 13.375 · 14.935 · 15.435 |
| v06 · star | 15.94–18.13 · 17.83 | 15.55–17.14 · 16.835 |
| fx2 · K.O. | 18.23–19.51 · 18.17 | 17.23–18.51 · 17.175 |
| v07 · snap | 19.71–21.69 · 19.568 | 18.71–20.69 · 18.573 |
| v08 | 21.74–23.61 | 20.74–22.82 |
| v09 | 23.69–26.96 | 22.90–26.17 |
| v10 | 27.04–29.33 | 26.25–28.54 |
| v11 · push | 29.41–31.50 · 30.01 | 28.62–30.71 · 29.226 |
| v12 | 31.60–33.36 | 30.81–32.57 |
| v13 | 33.46–34.98 | 32.67–34.29 |
| v14 · K.O. on glass | 35.03–37.41 · 36.306 | 34.34–36.72 · 35.621 |
| v15 · glass CTA | 37.46–41.67 · 37.418 | 36.77–41.08 · 36.733 |
| end | 42.268 | 41.683 |
`maxLength` 42 → 43. Longest inner pause in the film per new line: v01 0.02, v04 0.06, v06 0, v08 0, v13 0.05, v15 0.04 (raw: 0.28, at the ".").

**ElevenLabs characters:** 3,642 (audition 902 + takes 2,740; `snimak/r6/audition/chars.log`, `snimak/r6/cand/chars.log`) + Scribe for 65 takes.

**Measured (v6-final.mp4).**
- Format: 42.30 s · 1080×1920 · 30 fps · −14.1 LUFS · true peak −1.3 dBTP · LRA 2.8 LU.
- `npm run check`: 0 errors, 1 warning (the known dead_stretch).
- freezedetect (n 0.001, ≥ 0.6 s): none. silencedetect (−45 dB, ≥ 0.4 s): none.
- One-frame outliers (54 × 96 luma): 0 of 1269. Sweep: `snaps/sweep-v6/sheet1..4.jpg`.
- Moments: `snaps/v6-moments/sheet.jpg` (v01 bubble, the fight → sky, the "Jarani smooooo!" bubble 15.98–18.10, K.O. 18.20,
  the CTA "Jel tebi jaran ikad / tražio preko reda?" 37.8–42.2, v13).

**What is NOT heard.** Nothing was listened to. These are judged only from numbers and spectrograms, and are unverified by ear:
- whether Mihael now sounds entitled rather than just lower and calmer, and whether the owner's "voice is off" meant the timbre (then: Luka);
- whether the 210 ms second a sounds like natural Bosnian "jaraani" or a drawl;
- whether the held o (F0 SD 0.23 st, very flat) sounds like a shout or like a sung or synthetic note;
- whether the half-cosine fade reads as "flying away";
- whether the tempo-1.0 v01 now feels slower than the ×1.1 lines around it;
- "šišao" vs the bubble's "šišo", as in v5.

**Weakest moment:** the held o. It is unnaturally steady in pitch, which may sound sung. The next option would be n-1 (1.24 s, F0 SD 2.9 st) if it does.
The film is 42.3 s.
