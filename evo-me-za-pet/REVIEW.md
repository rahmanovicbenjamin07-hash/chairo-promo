# Chairo — "Evo me za pet" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 8 · 2026-12-16 · renders/v8.mp4 (+ renders/v8-tg.mp4)

**Owner's note (verbatim):** "'ja sam bio u pola jedanaest' this guy is so muted and can't be heard properly, change his voice actor."

**Built (only this):** Edin (e1) recast from Marko "Conversational, Detached" to **Martin `CgDf4YS1Sotf0h6n2vtV`**, and his −5 dB offset removed.
- ONE call, 44 characters, 0 retries: `[annoyed, firm] Ja sam bio u pola jedanaest.` (API speed 1.1, atempo 1.12 like the other in-scene lines, voiceEq on). Take = assets/vo-takes/raw/e1-v8.mp3 (the r7 Marko take raw/e1.mp3 kept); prompts.json `take: "e1-v8"`, v7-pick.mjs `PICK = { e1: "e1-v8" }`.
- Raw −17.0 LUFS (Marko was −20.5), fully voiced (spectrogram: clear harmonics on every vowel, no whisper). 0.01–0.11 s: a soft low pre-voicing before "Ja" (≈ −37 dB) is kept.
- Whisper: medium "Ja sam bio u pola jedanast!", **large-v3 word-exact "Ja sam bio u pola jedanaest."**. Word times hand-set from the 3-band envelope (`fix` + `note` in words.json): sam 0.19 → 0.26, bio 0.47 → 0.53 (only e1's start drives a cue).
- `db: -5` removed from e1: e1 is levelled to −19 LUFS like every line. **In the mix (12.94–14.51): −13.1 LUFS** vs Adnan −12.8 … −13.5 and Kenan −12.9 … −14.1 on their lines (v7 e1: −17.5). Music −43.9 LUFS under it (+24.9 dB margin), fx −33.3.
- Everything else held at v7: e1 is 0.047 s longer (12.94–14.66, was –14.61), so n1's gap −0.1 → −0.146791666666667 keeps n1 at v7's exact 14.51 (all lines, cues and word times after it are v7's, compared in timing.js). The louder e1 moved two global numbers, so they are pinned to v7's: `vref` (sfx levels = median line peak; new `Z.vref` option in tools/build.mjs) and `mixGains` (the −14 LUFS master gains, replayed) in episodes/evo.js.

**Measured:** 35.28 s (file 35.30, same as v7) · −13.9 LUFS integrated (v7 −14.1: e1 is louder, master gain not re-normalised on purpose) · −1.8 dBTP (mix wav), −1.1 dBFS sample peak on the mp4 · `npm run check` 0 errors, the same 3 warnings as v7.
**Audio vs v7 (sample subtraction of the stems):** vo.wav differs only 12.94–14.656 s (e1); music.wav and fx.wav bit-identical; mix.wav differs only 12.94–14.968 s (e1, plus the limiter's release tail ≤ −68 dBFS after 14.66 s). Every other line is bit-identical in the mix.
**Picture vs v7 (PSNR per frame, v7.mp4 vs v8.mp4):** 12.94–14.66 s: 51/51 frames identical; elsewhere 834/1008 identical, the rest ≥ 53.3 dB (encoder-level, nothing below 45 dB). Snapshot: snaps/r8/e1-sheet.jpg (12.9 / 13.4 / 14.0 / 14.5 s: the bubble on Edin, the whip into D1): as v7.
**Whisper on the final mix (large-v3, 12.85–14.52 s):** "Ja sam bio u pola jedanae…" (clip cut at n1's start).

**NOT heard:** nothing was listened to. Listen for: whether Martin reads as a young annoyed client (he is a deeper, fuller voice than Marko); the 0.1 s soft pre-voicing before "Ja"; the final "-st" of "jedanaest" now runs 0.15 s under n1's "I tako…" (was 0.10 s); e1 is now as loud as Adnan/Kenan, so he no longer sits "further away" on the bench.

## Round 7 · 2026-12-16 · renders/v7.mp4 (+ renders/v7-tg.mp4)

**Owner's request (verbatim):** "go generate elevenlabs voices for this"

**Built (voice only; the picture re-times itself from the cues):** every line re-voiced on ElevenLabs eleven_v4, all roles (no edge left), ONE take per line, 0 retries.
- Cast: Kenan = Ivan `jJ1MUnCKtrOI23TlUUHc` (k1, k2, cta) · Adnan = Slobodan `adxhr4Ei7ASJ3Cz7fxwX` (a1–a7) · Edin = Marko "Conversational, Detached" `peXmQaCErbfrWCM5FqjH` (e1, still −5 dB) · narrator = Dominik `5yVJCbHWDunWzfyT4PLW` (n1–n4). API speed 1.1, then atempo 1.12 (narrator 1.18), the owner's voiceEq on every line, inner pauses squeezed (cta maxPause 0.12).
- Prompts (assets/vo-takes/raw/prompts.json): a1 `[tired, casual] Evo me za pet minuta brate` · k1 `[dry, deadpan] Znači pola jedanaest.` · a2 `Krenuo sam` · a3 `Skrećem` · a4 `Parkiram!` · a5 `[casual, apologetic] Sori brate malo sam zakasnio` · a6 `[innocent, casual] A možeš mi i bradu?` · e1 `[annoyed, dry] Ja sam bio u pola jedanaest` · n1 `[wry] I tako ti ode cijela subota.` · n2 `[matter-of-fact] Sljedeće subote Kenan radi preko Čeira.` · n3 `[matter-of-fact] Dva sata prije termina Adnanu stigne podsjetnik.` · a7 `[casual, smug] Ma bolje pola dvanaest` · n4 `[amused] A u deset mu je mjesto već zauzeto.` · k2 `[calm, slight smirk] Tvojih pet minuta je moja subota.` · cta `[energetic, cheeky] Koliko si ti najviše kasnio? Napiši u komentar.` (one call).
- **15 calls, 590 characters, 0 retries.** Tools: tools/eleven-v7.mjs, tools/v7-pick.mjs (copied from vrati-reket). config.js voice → provider "files" (assets/vo-takes); the edge stand-ins stay in assets/vo/.
- Two gaps moved to keep v6's picture rhythm: a5 gap 1.75 → 1.9 (a4 got 0.15 s shorter; the 3rd car pass → door stays 0.55 s), n2 gap 2.0533 → 1.7533 (n1 got 0.30 s longer; D5 "Lejla ?" stays ≈ 1.0 s).
- Word times hand-fixed from the 3-band envelope (`fix` + `note` in words.json; Whisper's json kept in raw/): a6 "bradu" 0.84 → 0.97 (the Kenan flat look), n3 "stigne" 1.67 / "podsjetnik" 2.36 → 2.21 (the reminder sweep), n4 "zauzeto" 1.67 → 1.55 (the pull to Tarik), k1 "jedanaest" (digits "11.") → 1.17 (the nod).

**Whisper (free, medium; large-v3 on the doubtful ones):** word-exact: a3, a4, a5 ("Sorry"), a6, n1, n2, n4, cta, k2 (large-v3). Transcriber artefacts, not retried: a1 medium "Evo mi je za pet…" (large-v3 word-exact) · a2 "Krenu osam" (both = word split) · k1/a7 digits "11"/"12" · e1 "jedanest" (both engines, colloquial) · n3 medium "Adnan ostigne podsjetnik", large-v3 "Adnanu stigne pocijetnik". On the final mix (medium): all lines right except "Skrećam" (a3) and "a danu stigne pocijepnik" (n3, under music + sfx).

**Line times (v7):** a1 0.12–1.83 · k1 1.91–3.25 · a2 3.37–4.12 · a3 4.54–5.19 · a4 5.61–6.20 · a5 8.10–10.13 · a6 10.19–11.44 (dead stop 11.47) · e1 12.94–14.61 · n1 14.51–16.67 (D1 cards 14.46) · n2 18.42–20.63 · n3 20.73–23.26 · a7 24.01–25.62 · n4 26.62–28.82 · k2 29.27–31.86 (19:00 door 28.82) · cta 32.01–34.68 · end 35.28.

**Measured:** 35.28 s (file 35.30; v6 36.37) · −14.1 LUFS · −1.8 dBTP (mix) · voice over music +21.0 … +27.9 dB · VREF −4.7 dBFS, sfx still −4 … −17 dB under the lines they sit under (assets/audio/sfx-table.json; same targets as r3) · `npm run check` 0 errors, the same 3 warnings as v6. Line levels raw −20 … −25.5 LUFS (a6, k1, a7, k2 the quietest takes), all levelled to −19.
**Looked at:** snaps/r7/sheet-a.jpg + sheet-b.jpg (28 key moments: DM on "pet", nod, the three lies, car 3 → door, a5/a6 bubbles, dead stop, Edin, D1 cards under n1, bite, 20:45, Lejla, pillow buzz on "Čeira", the reminder under n3, a7 screens, Pomjereno, the 10:00 pushes, k2 at the 19:00 door, outro), whole render every 0.5 s: snaps/r7/scan/r7-scan.jpg. Nothing off.

**NOT heard:** nothing was listened to. Listen for: a1 "brate" trails off quietly (≈ −40 dB, could sound mumbled); a6 is the quietest raw take (−25.5 LUFS, levelled up 6.7 dB: any noise up with it); n3 "podsjetnik" (large-v3 heard "pocijetnik"); a3 "Skrećem" (heard "Skrećam" on the mix); whether "[tired, casual]" a1 reads lazy-liar rather than sleepy; Edin at −5 dB with a new, drier voice; whether k2's smirk and the cta's cheek come through.

## Round 6 · 2026-12-16 · renders/v6.mp4 (+ renders/v6-tg.mp4)

**Owner's notes on v5 (verbatim):** "Bag should probably be in his left hand, the bag has shadow in air, that's crazy. The 00:18 knocking on door is not connected, no one understands, so we don't need it, you can just show the noti from the girl and continue."

**Built (only these two things; episodes/evo.js only, config.js untouched):**
1. **19:00: the gym bag hangs from his LEFT hand.** Kenan is seen from behind the whole shot, so his left hand is viewer-left. A new arm `fL` (sleeve stub + forearm + hand) hangs down by his side (shoulder → hand (−50, 538), slightly out from the hip), the hand sits on the top of the handles, the bag (scale 0.56, was 0.72 across his back) hangs under it, bottom ≈ 25 px over the pavement. `gymBag(false)` = no drop shadow while carried; the bag standing by the shop door keeps its floor shadow (checked at 9.2 s: the shadow sits on the floor under it). The bag only follows the 1 px breathing bob of the shoulder: it stays in the same place for the whole shot and under the outro glass (no pops). The "bag" sound at the turn stays as it was.
   **Found and fixed while checking the arm at 100 %:** the back figure in the front shot was `id="kB"`, the same id as Kenan's shop arm (`zArm("kB")`), so `byId("kB")` posed the shop arm, never the figure: in v4/v5 the back figure was always on, with BOTH its own arms hanging (= 3 arms pre-turn, with the key arm), and it covered the front figure after `turnK` (so Kenan never really turned: the line is said from behind, only the quiff of the hidden front figure peeks out). Renamed to `kBk`, posed every frame: still on the whole shot (so the look is what every render showed), its two own arms hidden; now 2 arms: the bag arm + the key arm (pre-turn) / the bag arm + the hanging right arm (after).
2. **Cut D4 (v5 17.86–19.51: the pan to the door + the mate).** `c.d5 = c.d1 + 2.85` (= v5's pan start): the steady shot (16:40 → tick → 20:45, client dozing) runs exactly as v5 and ends on the usual whip (whoosh on it) into D5: Kenan's 21:10 counter phone, Lejla ❤ "?" with the hard buzz (D5 17.86–18.85, ≈ 1.0 s). Removed: the pan, the mate (pose, arms, watch, knock marks; his layer stays hidden), the knock sound, Kenan's "shoulders drop" after the mate leaves, the 20:52 sticker. Kept at v5's exact values so the steady shot is unchanged: the glance (now just a tired look down before the whip), the night door glass start, the clock's 20:45 → 20:52 creep rate (`c.creepEnd`). n2 gap 3.72 → 2.0533: everything after D5 moves exactly 50 frames (1.667 s) earlier; music runs on (no new stops).

**Line times (v6):** a1 0.12–1.78 · k1 1.86–3.54 · a2 3.67–4.59 · a3 5.01–5.76 · a4 6.18–6.92 · a5 8.67–10.54 · a6 10.60–11.87 · e1 13.37–15.16 · n1 15.06–16.92 · **n2 18.97–21.40** (whip to bed 18.85, 0.12 s before) · n3 21.50–24.46 · a7 25.21–27.02 · n4 28.02–30.40 · k2 30.85–32.90 · cta 33.05–35.77 · end 36.37.

**Measured:** 36.37 s (file 36.40 s) · −14.1 LUFS · −1.9 dBTP · `npm run check` 0 errors, 3 warnings (the same dead_stretch/known ones as v5). **Untouched ranges vs v5** (ffmpeg PSNR per frame): 0–17.80 s: 534 frames, 414 bit-identical, the rest ≥ 45 dB except 17.73 + 17.77 s (the whip into D5 starting from the steady shot instead of v5's pan). After the cut (v6 frame N vs v5 frame N + 50): 18.87–36.37 s same picture, PSNR 19–42 dB because the idle motion (breathing, blinks, drift) runs on the absolute clock, so each figure is in a slightly different phase (checked visually: snaps/r6/diff/). D5 vs v5's D5: same shot, ≈ 25 dB (Kenan no longer drops his shoulders; the whip in comes from the steady shot).
**Looked at (100 %):** snaps/r6/cut-sheet.jpg (17.6 / 17.8 / 17.9 / 18.0 / 18.1 / 18.4 / 18.8 / 18.95 / 19.2, from snaps/r6/try1), snaps/r6/try2/at-30.5…35s (the bag across the 19:00 shot + the outro; try1's 30–35 s frames are the build with 3 arms, superseded), snaps/r6/try1/at-9.2s (the bag by the door); v5 reference frames in snaps/r6/v5. Whole render every 0.5 s: snaps/r6/scan/r6-scan-01/02.jpg; per-frame check: no one-frame outliers, no flat/empty frames.

**Weakest / open:**
1. Kenan never turns to camera in the 19:00 shot (since v4 at least, see the id bug above): the script says "turns: cool smirk". It is kept as the owner has seen it; making him really turn would need the bag to switch sides (his left hand is viewer-right when he faces us), so it's the owner's call.
2. The cut steady shot → D5 is one whip; the steady shot's last 0.15 s has Kenan's tired glance down, which now reads as "he looks at his phone" (fine), but it was planned for the bag.
3. The bag is slightly smaller than the one by the door earlier (0.56 vs the shop's 1.0 at a different depth); at phone size it reads as the same navy bag.

**NOT heard:** the mix was not listened to; measured only (the knock is gone from sfx-table.json; whoosh at 17.862, buzz at 18.062, whoosh to bed 18.849).

## Round 5 · 2026-12-16 · renders/v5.mp4 (+ renders/v5-tg.mp4)

**Owner's notes on v4 (verbatim):** "At 00:34 the bag moves shoulders suddenly, keep the same as it was half a second before. 00:10 the text bubble is above time, maybe move text bubble down a bit and make sure time is seen freely. From 00:17 the actual important content is so far down, we are looking at the insanely tall walls."

**Built (only these three things; episodes/evo.js only, config.js untouched):**
1. **The bag at 19:00 never moves.** The only bag pop in the whole 19:00 shot is at Kenan's turn (`c.turnK` 32.43 s, right as "Tvojih pet minuta" starts): `#fBag` jumped from `translate(60 470)` to `translate(-48 470)`. Nothing else moves the bag between 32.43 s and the end (checked every frame 32.2–35.0 s in v4). It now stays at the pre-turn position (60 470, scale 0.72) for the rest of the shot and under the outro glass. The "gym bag onto his shoulder" sound at turnK is still there (it now plays over a bag that doesn't move).
2. **"Sorry brate, malo sam zakasnio…" sits under the 10:26 sticker.** The a5 bubble `top` went from 300 to 392 (sticker ≈ y 292–353, bubble now y 392–570, gap ≈ 39 px; x 220–860; tail still on Adnan). All other bubbles checked against their sticker at 100 %: k1 (SUBOTA 10:02), a6 / e1 (10:26), k2 (19:00) were already clear, and k2 is still clear after the front reframe (item 3).
3. **16.16–19.51: the people fill the frame.** The steady shot is `st0/st1` cam(175, 365, 2.5 → 2.56) (was cam(120, 179, 1.95 → 2.0)): Kenan's + the client's heads at y ≈ 600–900, the people ≈ 55 % of the frame height, feet ≈ y 1640. The side window and the wall clock are grouped (`#swG`, `#clkG`) and, only in d2 → gf (16.16–19.51), hang next to the people (`NEAR`): the window (scaled 0.54) left of Kenan under the sticker, the clock (0.75) over Kenan's head between the sticker and the mirror; outside that window of time they're exactly where they were. Same camera behaviour: the slow push, the ONE calm sine pan (0.6 s) at the same scale, no zooms/whips added. D4 `d4/d4b` cam(-402, 368, 2.56 → 2.6) (was cam(-470, 182, 2.0)): the mate in the door glass at face/chest height (head ≈ y 650–900) in the left third, the gym bag whole and big in the right third. **D5 (21:10 phone) is unchanged:** a tighter D5 camera pushed the foreground phone out of the right edge (the phone sits at a nearer depth, so it grows faster than the people); v4's D5 already has heads ≈ y 610 and the phone + mirror filling the top/right, so it was left as v4 (the clock is back at its v4 place there).
   **The 19:00 front-door shot had the same problem** (Kenan ≈ 45 % of the height, a ≈ 24 % grey pavement band under him, the tall door above), so it was reframed with framing only: `front/front2` face(30, 314, 2.5 → 2.6, 900/890) (was 2.1 → 2.2, 780/770). Kenan + the bag ≈ 52 % of the frame, the pavement ≈ 10 %; the push keeps its v4 length; the outro glass blurs the same shot.

**Sounds:** none changed. The audio track is bit-identical to v4 (v4 − v5 null test: −inf).

**Measured:** 38.03 s · −14.1 LUFS · −1.9 dBTP · `npm run check` 0 errors, 3 warnings (same as v4). **Untouched ranges vs v4** (ffmpeg PSNR per frame): 0–8.6 s: 258 frames, 169 bit-identical, the rest ≥ 52.8 dB; 10.6–16.16 s: 167 frames, 122 bit-identical, the rest ≥ 52.5 dB; 19.51–32.06 s: 376 frames, 221 identical, the rest ≥ 45 dB except ONE frame at 19.53 s (21.5 dB: the first frame of the whip into D5, its blur starts from the new D4 camera). Changed on purpose: 8.6–10.6 (the bubble), 16.16–19.51 (steady shot, pan, D4), 32.06–38.03 (the front shot + the outro behind the glass).
**Looked at (100 %):** snaps/r5/v5-9.0 / 9.8 / 10.3 (bubble vs sticker), v5-16.4 / 16.68 / 17.32 / 17.8 (steady shot), v5-18.55 / 18.9 / 19.1 / 19.3 (D4), v5-32.3 / 32.5 / 33.5 / 34.5 (bag before/after the turn), v5-35.2 (outro); the build trials in snaps/r5/try1–4; v4 reference frames in snaps/r5/v4. Whole render every 0.5 s: snaps/r5/scan/r5-scan-01/02.jpg (no empty frames, no outliers).

**Weakest shots:**
1. The owner said "00:34" for the bag; the only bag jump in v4 was at 32.43 s (Kenan's turn). That one is fixed; if he meant something else at 34 s, it wasn't found (34.0–35.0 s in v4 has no bag movement).
2. D4: the wall right of the door (above the bag) is plain wall now that the side window lives by Kenan in these shots.
3. The steady shot's window is a small framed picture (≈ 310 × 400 px) under the sticker; afternoon → night + the streetlight read, but it's small.
4. The clock and window are in different places in 16.16–19.51 than in the earlier shop shots (12.6 s clock pan); it's hidden by whips, but a careful viewer could notice the clock is lower.
5. The pan to the door at k 2.56 blurs a bit more than v4's (same 0.6 s, bigger scale).

**NOT heard:** nothing listened to (audio unchanged, bit-identical).

## Round 4 · 2026-12-16 · renders/v4.mp4 (+ renders/v4-tg.mp4)

**Owner's notes on v3 (verbatim):** "At 00:15 the notes on top are too high, no one will catch the reference and what they're about. Then from 00:17 to 00:19 so many scene changes and zooms, no one gets what happened, what changed. Outro 'pošalji ovo svom frizeru': nothing here is relatable for a client to send it to the barber. It should be like 'comment the most you were late for an appointment' or something, so we increase reach maybe."

**Built (only these three things; episodes/evo.js cues §4, `SH.dom0/dom1/st0/st1/d4/d4b`, `boardSvg()`, poseShop; config.js `endCta`; index.html `#endq`):**
1. **D1 15.01–16.16: the booking cards are THE picture.** A "SUBOTA · TERMINI" board right over the bench (oak ledge + dark header; only on in D1, it comes in on the whip from Edin and leaves on the next whip), 9 big cards (100 × 262 world, ≈ 210 × 545 px on screen, y ≈ 600–1160): coloured top strip, the client's round face (people2d head in a circle, like the app portraits), the time big (37), the name. 10:00 Adnan (red), 10:30 Edin (over Edin), 11:00 Mirza (= the curly guy, bC), 12:00 Senad (= the red-puffer guy, bA), 13:00 … 16:00, 16:40 Pauza (gold, sandwich icon). ≈ 3.5 cards in frame; the bench heads fill the lower third (y ≈ 1260–1630), no wall band between ledge and heads. Real domino kinematics (each card can only lean as far as the next one lets it; the row settles at ≈ 44°, so no card covers another's face). Adnan's card tips at 15.11, hits Edin's 15.33; the wave speeds up (8 hits 0.18 → 0.08 s apart, the last ones past the frame edge). Each bench guy watches the wave (eyes follow it) and his face drops (sad, head down) the moment HIS card is hit. One smooth truck right (x −1130 → −900, k 2.2, sharp), then the whip at 16.16.
2. **16.16–19.51: one steady shot, one change, one pan.** Replaces D2 + D3 (no whips, no zooms inside it): Kenan at the chair, the side window (left strip, the streetlight) and the wall clock in frame, people ≈ 800 px tall; only a slow push (k 1.95 → 2.0).
   - a) 16.16–16.96 · 16:40: Kenan cuts and bites the sandwich (16.66), the orange-cape client taps his watch. Sticker 16:40.
   - b) 16.96–17.86 · the time jump: the hands sweep 16:42 → 20:45 (16.96–17.32, landing with the hard tick at 17.32), the window goes afternoon → night over the same 0.36 s, the streetlight clunks on (17.14); on the tick the orange client dissolves into the 19:00 client in purple, dozing (0.14 s soft swap, not a cut); the sandwich leaves with him; Kenan tired. Sticker 20:45 at the tick. Room light steady.
   - then ONE calm pan to the door at the SAME scale (k 2.0, 17.86–18.46, sine ease, no zoom); D4 as v3 (mate knocks 18.53, taps his wrist 18.87, shrugs 19.07, leaves 19.21; sticker 20:52). His shrug hands now stay inside the door glass (±72 instead of ±92).
   - D5 19.51–20.52 (21:10 phone, Lejla "?") unchanged. The 19:00 card fall is gone. n1 start → n2 still 5.58 s.
3. **Outro = a comment ask for reach.** Big "Koliko si ti / najviše kasnio / kod frizera?", gold "Napiši u komentar ↓", the white pill "Frizeri: Chairo je besplatan · link u biu"; "Pošalji ovo svom frizeru." and "Koliko ti je neko najviše kasnio?" removed. Kenan (bs-BA-GoranNeural +6 %, edge-tts) says "Koliko si ti najviše kasnio napiši u komentar" (the "?" in the TTS text left 0.91 s of dead air between the two halves; without it the line runs 2.48 s straight). Whisper large-v3 (bs) hears: "Koliko si ti najviše kasnio napiši u komentar?" = match. cta 34.71–37.43, film 38.03 s (was 37.02). The k2 push keeps v3's length (`c.cta + 2.36`) so the longer line doesn't change k2.

**Sounds moved/retuned (only where the picture changed):** clacks 1–8 at the new hits 15.33 / 15.51 / 15.66 / 15.79 / 15.90 / 16.00 / 16.09 / 16.17; whoosh D1 → steady shot 16.16 (was 16.23); bite 16.66 (same); streetlight clunk 17.14 (was 17.63, −5.8 dB vs voice); the 20:45 hard tick 17.32 (was 17.93, −5.3); removed: the D3 whoosh (17.21) and the 19:00 card flat clack (17.51). Knock, D5 whoosh + buzz unchanged.

**Measured:** 38.03 s · −14.1 LUFS · −1.9 dBTP · `npm run check` 0 errors, 3 warnings (the DM hold heuristic + the two camera-only "dead stretch" notes, same as v3). **Untouched ranges vs v3** (ffmpeg PSNR per frame): 0–15.0 s: 450 frames, 194 bit-identical, the rest ≥ 49.6 dB; 19.55–34.62 s: 452 frames, 46 bit-identical, the rest ≥ 46.8 dB (differences only on moving edges, encoder-level; nothing visible). The outro from 34.66 is new.
**Looked at (100 %):** snaps/r4/: D1 s-15.2 / 15.35 / 15.5 / 15.55 / 15.75 / 15.95 / 16 / 16.1; steady shot s-16.4 / 16.68 (bite) / 16.95 / 17.15 (sweep) / 17.32 (dissolve) / 17.5 / 17.8; pan + D4 s-18 / 18.2 / 18.55 / 18.9 / 19.1 / 19.3; outro s-34.6 / 35.2 / 37 / 37.95. Whole render every 0.5 s: snaps/r4/scan/r4-scan-01/02.jpg. Fixed after the first look: the first D1 had the cards falling to 66° onto each other (only the front card readable) → real lean-on-the-next kinematics; the board header was cut by the frame (smaller, recentred); the first steady framing (k 1.6) had small people + a floor band → k 1.95 with the window as a strip.

**Weakest shots:**
1. D1: the frame shows ~4 cards (10:00 … 12:00/13:00); the afternoon cards (14:00 → 16:40 Pauza) fall past the right edge, heard not seen. At the end of the truck the lower right (under 12:00) has no head, only wall + bench.
2. The steady shot: the window is only a left strip (≈ 170 px); dark vs light reads, the streetlight is half in. People ≈ 42 % of the frame height (the window + clock + chair cost the rest).
3. The orange → purple swap is a 0.14 s dissolve; at 100 % one frame shows both clients see-through.
4. The 0.6 s pan to the door is fast enough to blur (≈ 15 px motion blur at its peak).
5. The board only exists in D1 (it appears on the whip from Edin, at the same wall as the earlier bench shots).

**NOT heard:** nothing listened to. Listen for: the new outro line (no "?": does it still sound like a question, is "kasnio napiši" run together naturally); the clunk (17.14) and the tick (17.32) only 0.18 s apart on the time jump.

## Round 3 · 2026-12-16 · renders/v3.mp4 (+ renders/v3-tg.mp4)

**Owner's notes on v2 (verbatim):** "00:15 the 'i tako ti ode cijela subota' should start then instead of later. From 00:17 to 00:21 is insanely boring, like crazy boring, I want to close the video, not the people scrolling. We need sound effects across video, more of them, stronger. Video must be nicely planned."

**Built (only these three things; 0–13.4 s and n2 onward unchanged in picture except the time shift and the sounds):**
1. **n1 at 15.06 s** (was 16.06): `n1.gap` −0.1 → it starts 0.1 s before Edin's e1 ends (15.16). n2 `gap` 3.72 → n2 at 20.64 (n1 start → n2 = 5.58 s). Film 37.02 s (was 37.20).
2. **The domino stretch is one planned chain** (episodes/evo.js cues §4, `SH.dom0…d4b`, poseShop), one continuous camera in the shop D1→D4, every beat caused by the one before:
   - **D1 15.01–16.21** the day's 12 booking cards stand on a new high oak shelf over the windows (10:00 Adnan red, … 16:40 "Pauza" gold, … 19:00 Nedim). Adnan's 10:00 tips into 10:30, the wave runs right and speeds up (8 hits, 0.16 → 0.09 s apart); the camera trucks right with it (one move, no roll, kept sharp so the times read); the bench (Edin & co.) watch their bookings fall, eyes up following the wave; the front window warms day → afternoon; the clock hands whirl 10:27 → 16:00 (off frame here, seen in D2).
   - **D2 16.21–17.21** the 16:00 card hits "16:40 Pauza" (16.11) and the camera swings down onto Kenan mid-cut: trimmer hand still going, the free hand brings half a sandwich up, ONE big bite at 16.71 (sandwich then bitten); the next client (orange cape) is already in the chair, forearms out from under the cape, tapping his watch, eyes on it. Clock 16:40, sticker 16:40.
   - **D3 17.21–18.21** whip up to the shelf end: 18:00 knocks 19:00, which falls flat (17.51); the side-window street goes dark (17.49), a streetlight clunks on (17.63, light only in the window, room light steady); the clock spins 19:00 → lands on 20:45 with a hard tick (17.93); the camera comes down to Kenan (tired) cutting the 19:00 client in the purple cape, nodding off.
   - **D4 18.21–19.51** Kenan glances down-left, the camera follows to his gym bag by the door; at night the door glass is see-through: his mate (new: charcoal gym hoodie, tight fade, darker skin, red gym bag on a strap, people2d) walks into the glass, knocks twice (18.53 / 18.77), taps his wrist (18.87), shrugs (19.07), walks off (19.21); Kenan's shoulders drop a little (bob −7, head −3, seen in D5).
   - **D5 19.51–20.52** whip to the existing 21:10 foreground-phone shot: the phone buzzes hard, Lejla ❤ "?" (19.71); Kenan small, disappointed; then the whip to n2 (bed 20.52) as before.
   Reused: the shelf cards (restaged), the sandwich/20:45 client/bag/21:10 phone shots (restaged as the chain); new drawings: the shelf + brackets, a streetlight in the side window + the door street, the door glass opening (day look unchanged), the mate, his bag strap, the client's forearms + watch (the film's zArm style).
3. **The sound pass** (tools/build.mjs `Z.fx`, new): 61 events, each ONE real sound with its peak set relative to the voice (VREF = the median line peak, −6.8 dBFS), effects duck −4 dB under a word (the clipper bed −7 dB), never the voice. v2's 0.04–0.08 raw volumes are gone. Small picture syncs for sounds: the pillow phone buzzes once for 0.6 s (one long buzz, matches the sound), Kenan's second push lands 0.42 s after the first (`c.push2`, its own ping), the kiosk stream stops and the cup is set out on the counter (`c.cupDown`), the keys lie under the sofa cushion. The CTA whoosh was removed (no swish on text changes).

**Sound table** (event time · event · file · its own peak vs VREF after the duck · the line under it · peak vs that line's peak):

| t (s) | event | file | dB vs voice | under | dB vs line |
|---|---|---|---|---|---|
| 0.00 | clipper bed 1 | `es/clipper-cut.wav` | -25.3 | a1+k1 | -26.3 |
| 0.49 | DM sent: evo me | `dl/msg-send.wav` | -9.9 | a1 | -10.9 |
| 0.87 | Kenan's phone buzzes (counter) | `dl/vibrate-wood.wav` | -11.9 | a1 | -12.9 |
| 3.54 | whoosh (whip to sofa) | `dl/whoosh.wav` | -13.5 | a2 | -11.9 |
| 3.65 | DM sent: krenuo sam | `dl/msg-send.wav` | -9.9 | a2 | -8.3 |
| 3.85 | keys jingle (under the cushion) | `dl/keys.wav` | -10.9 | a2 | -9.3 |
| 4.24 | cushion flop | `dl/cushion.wav` | -9.9 | a2 | -8.3 |
| 4.89 | whoosh (whip to kiosk) | `dl/whoosh.wav` | -11.6 | a3 | -13.3 |
| 4.93 | coffee machine pours | `dl/coffee-pour.wav` | -11.3 | a3 | -13 |
| 4.99 | DM sent: skrećem | `dl/msg-send.wav` | -9.9 | a3 | -11.5 |
| 6.06 | whoosh (whip to bench) | `dl/whoosh.wav` | -11.6 | a4 | -14.8 |
| 5.81 | cup set on the counter | `dl/cup-down.wav` | -8.4 | — | — |
| 6.06 | clipper bed 2 | `es/clipper-cut.wav` | -25.3 | a4+a5+a6 | -28.5 |
| 6.52 | car pass 1 | `dl/car-pass.wav` | -11.9 | a4 | -15.1 |
| 6.18 | DM sent: parkiram | `dl/msg-send.wav` | -9.9 | a4 | -13.1 |
| 7.30 | car pass 2 (louder) | `dl/car-pass.wav` | -6.3 | — | — |
| 8.08 | car pass 3 (loudest) | `dl/car-pass.wav` | -3.9 | — | — |
| 7.80 | bench heads turn (rustle) | `dl/rustle.wav` | -9.9 | — | — |
| 8.19 | door handle | `dl/door-handle.wav` | -9 | — | — |
| 8.45 | door bell | `door-bell.mp3` | -6.9 | a5 | -8.2 |
| 8.75 | footstep 1 | `dl/step.wav` | -16.9 | a5 | -18.1 |
| 9.20 | footstep 2 | `dl/step.wav` | -16.9 | a5 | -18.2 |
| 9.65 | footstep 3 | `dl/step.wav` | -16.9 | a5 | -18.2 |
| 10.07 | footstep 4 | `dl/step.wav` | -16.9 | a5 | -18.2 |
| 10.37 | chair takes his weight | `dl/chair-sit.wav` | -10.2 | a5+a6 | -11.4 |
| 12.02 | DEAD STOP: one hard wall-clock tick | `dl/clock-tick.wav` | -3 | — | — |
| 15.01 | whoosh (whip to D1) | `dl/whoosh.wav` | -14.9 | e1+n1 | -14.2 |
| 15.01 | clipper bed 3 | `es/clipper-cut.wav` | -25.3 | e1+n1 | -24.5 |
| 15.25 | D1 domino clack 1 | `dl/clack-a.wav` | -11.9 | n1 | -11.2 |
| 15.41 | D1 domino clack 2 | `dl/clack-b.wav` | -11.5 | n1 | -10.8 |
| 15.56 | D1 domino clack 3 | `dl/clack-a.wav` | -11.1 | n1 | -10.4 |
| 15.69 | D1 domino clack 4 | `dl/clack-b.wav` | -10.7 | n1 | -10 |
| 15.81 | D1 domino clack 5 | `dl/clack-a.wav` | -10.3 | n1 | -9.6 |
| 15.92 | D1 domino clack 6 | `dl/clack-b.wav` | -9.9 | n1 | -9.2 |
| 16.23 | whoosh (D2: shelf → Kenan) | `dl/whoosh.wav` | -14.9 | n1 | -14.2 |
| 16.02 | D1 domino clack 7 | `dl/clack-a.wav` | -9.5 | n1 | -8.8 |
| 16.11 | D1 domino clack 8 | `dl/clack-b.wav` | -9.1 | n1 | -8.4 |
| 16.71 | D2 the big bite | `dl/bite.wav` | -8.9 | n1 | -8.2 |
| 17.21 | whoosh (D3: whip to the window) | `dl/whoosh.wav` | -11.6 | — | — |
| 17.51 | D3 the 19:00 card falls flat | `dl/clack-a.wav` | -7.1 | — | — |
| 17.63 | D3 streetlight clunks on | `dl/streetlight-clunk.wav` | -5 | — | — |
| 17.93 | D3 clock lands on 20:45 (hard tick) | `dl/clock-tick.wav` | -4.9 | — | — |
| 18.53 | D4 knock-knock on the door glass | `dl/knock-glass.wav` | -3.9 | — | — |
| 19.51 | whoosh (D5: whip to the counter) | `dl/whoosh.wav` | -10.9 | — | — |
| 19.71 | D5 the phone buzzes hard: Lejla ? | `dl/vibrate-wood.wav` | -3.9 | — | — |
| 20.52 | whoosh (whip to bed) | `dl/whoosh.wav` | -10.9 | n2 | -9.5 |
| 22.44 | phone buzzes on the pillow (strong) | `dl/vibrate-strong.wav` | -7.9 | n2 | -6.5 |
| 23.59 | notification: Termin uskoro | `notification.mp3` | -10.9 | n3 | -12.1 |
| 26.12 | tap (tapNf) | `click-soft.mp3` | -10 | — | — |
| 26.89 | tap (tapPom) | `click-soft.mp3` | -11.8 | a7 | -11.7 |
| 27.51 | tap (next) | `click-soft.mp3` | -11.9 | a7 | -11.8 |
| 28.81 | tap (tapMove) | `click-soft.mp3` | -9.1 | — | — |
| 28.97 | confirm: Pomjereno | `ting.wav` | -7.4 | — | — |
| 29.99 | whoosh (whip to the shop) | `dl/whoosh.wav` | -14.9 | n4 | -14.9 |
| 29.99 | clipper bed 4 | `es/clipper-cut.wav` | -31.5 | n4 | -31.5 |
| 30.18 | push 1 on Kenan's phone (Termin pomjeren) | `notification.mp3` | -10.9 | n4 | -10.9 |
| 30.58 | push 2 on Kenan's phone (Novi termin) | `notification.mp3` | -10.9 | n4 | -10.9 |
| 32.06 | whoosh (whip to 19:00) | `dl/whoosh.wav` | -13.5 | — | — |
| 32.06 | keys at the lock | `dl/keys.wav` | -8.9 | — | — |
| 32.28 | lock click | `es/lock-cut.wav` | -9.7 | k2 | -10.1 |
| 32.41 | gym bag onto his shoulder | `dl/bag-shoulder.wav` | -11.8 | k2 | -12.2 |

Events in the clear sit −3 … −10 dB under a spoken peak; under a word −8 … −14 (ducked); the dead-stop tick −3 (alone in the silence); footsteps −17 (under a5, bed-like); the clipper bed −25 (−32 under n4).

**Licences:** every new file is Freesound **CC0**, HQ preview, trimmed + faded, listed in `assets/sfx/dl/CREDITS.md` (round 3 block): clack-a 822567 (qubodup), clack-b 530358 (danielpodlovics), knock-glass 483499 (Robson220pl), streetlight-clunk 486536 (TILIADESIGN), vibrate-strong 805443 (loganzsound), vibrate-wood 537738 (steeltowngaming), door-handle 214002 (FenrirFangs), bite 235905 (squashy555), cushion 593948 (mincedbeats), cup-down 404922 (squidge316), chair-sit 573705 (MWsfx), clock-tick 534094 (pbimal), bag-shoulder 574457 (VaderNinja), keys 650513 (MeganH2304), msg-send 879792 (Qvantor), whoosh 877978 (Qvantor), rustle 494797 (brandondelehoy), step 367050 (TheBuilder15), coffee-pour 432775 (Maajora), car-pass 462862 (Breviceps) — URLs https://freesound.org/s/<id>/. Candidates under CC BY were dropped. Existing film files reused: door-bell.mp3, notification.mp3, click-soft.mp3, ting.wav, es/clipper-cut.wav, es/lock-cut.wav.

**Measured:** 37.02 s (render 37.03) · −14.1 LUFS (v3 and v3-tg) · −2.1 dBTP (mix) · `npm run check` 0 errors, 3 warnings (camera-only "dead stretch" heuristics 8.6–15.0 and 20.9–29.9 as in v1/v2; the 15–19 s warning of v2 is gone) · music stem checked every 0.1 s: continuous at every cut, only the planned dead stop 11.90–15.01. Voice over music unchanged (+20.7 … +30.6 dB).
**Looked at:** 100 % stills of every D beat: snaps/r3b/ (s-15.1 … s-19.3: D1 15.1/15.4/15.7/16.0, D2 16.5/16.72, D3 17.55/17.7/17.95/18.15, D4 18.4/18.55/18.95/19.1/19.3), first pass snaps/r3/ (incl. D5 19.85/20.2), other changed moments snaps/r3c/ (sofa keys 3.9/4.25, kiosk cup 5.5/5.88, door 8/8.45, clock 12.7, Edin 13.8/14.98, pillow buzz 22.7, two pushes 30.4/30.8); whole render every 0.5 s: snaps/r3/scan/r3-scan.jpg. Fixed after the first look: falling cards drew behind the next card (draw order reversed), the D1 frame was mostly empty wall (now lower + wider: the bench watches their bookings fall), the waiting client's watch hands floated on the cape (now bare forearms out of the cape edge, watch on the wrist), the mate's knock was at chest height (now at his face, knock lines), the 19:00 client smiled in his sleep (new mood "dozing"), Edin's bubble ran into D1 (ends at the whip).

**Weakest shots:**
1. D1 (15.0–16.2): the cards sit in the top fifth and the bench guys at the bottom edge, the front window / wall fill the middle; the cards are readable but small (~300 px). The shelf could not come lower without showing up in the dead-stop clock shot.
2. D4 (18.2–19.5): the mate is only seen through the narrow door glass (170 wide), his shoulders and the shrug's hands are cut by the frame; Kenan's shoulder drop happens off frame and is only read at the start of D5.
3. D2: the waiting client's forearms out of the cape read as "checking his watch" at 100 %, but small at phone size.
4. D3: four events in one second (card flat, dark street, clunk, 20:45 tick), the 20:45 frame then moves down quickly to the dozing client.

**NOT heard:** nothing was listened to; every sound was picked by its Freesound title + its measured envelope/onsets, and placed by numbers. Listen for: whether clack-a/clack-b read as wooden domino clacks (they are a small wood piece / a wood knock); whether "coffee-pour" reads as a machine pour (it is a pour into a cup) ; car-pass is 1 s cut from a wet-road pass-by (the peak sits on the car crossing the window); the bite crunch is a toastie bite; the streetlight clunk is a heavy light switch with a hum tail; the door handle is two clicks; the knock is two glass knocks 0.47 s apart in the source (they land on the two hand jolts 0.24 s apart: the second knock sound comes 0.23 s after the second jolt — check).

## Round 2 · 2026-12-16 · renders/v2.mp4 (+ renders/v2-tg.mp4)

**Notes (orchestrator review of v1, items 1–5 only):** Adnan in bed for the opening; hands on the 08:00 phone; hold Pomjereno; Kenan's lock screens (10:00, 21:10) smaller with the scene around them, sharp banners; make the asleep buzz read.

**Changed (episodes/evo.js unless noted):**
1. Split top (0–1.8 s): Adnan sits up in bed against the headboard UNDER the blanket (a knee hill), his two feet poke out under the hem (left foot in the white sock with the blue band, right foot bare), typing on the people2d phone. Top camera k 1.75 → 2.7 (`SH.spT`), head + torso ≈ 75 % of the top half. The DM bubble moved next to him (760, 560). The blanket is one path that morphs between the sitting and lying states (`blkD`). Bottom half NOT changed: making Kenan + client bigger would push the counter phone (the DM landing) out of frame, so it was not a cheap change.
2. 08:00 phone: the hands rig (F.handsSvg finger shapes, the rig filling the frame) is gone. The phone is now a DOM iPhone INSIDE the room layer (`#phAS`, true size to him, 0.14 scale), held at his chest; his hoodie arms are the film's own zArm (sleeve to the wrist, round hands) and the hands sit BEHIND the phone's lower corners (only a sliver of each shows). Camera: sit-up → upper body (k 5.6, phone ≈ 30 % of frame width) → a calm push to the banner (k 8, ≈ 43 %, banner text 17–19 px at 1080 = readable at 720) → app (k 7.2, ≈ 39 %) → back out on Pomjereno to his smile. lib/engine2d.js gained an optional per-layer `near` clip (the default 190 hid the people plane above k ≈ 5.2); only the bed layers use it (near 60).
3. Pomjereno: the whip to the shop moved from n4 − 0.12 to n4 + 0.3 (`c.shop2`); Pomjereno holds 1.06 s (29.11–30.17) with a calm pull-out, n4 starts under it.
4. Kenan's lock screens: a foreground counter layer (Z 700, shown only 19.71–20.70 and 30.17–32.24) with the phone in its stand low right (≈ 40 % of width); Kenan cutting + the client + the clock stay readable behind it (21:10: the 20:45 client in purple, clock now 21:10; 10:00: Tarik, clock 10:00). The 10:00 screen wakes after the whip (no blur on the banners), both banners settle by 30.65 and hold sharp to the move at 31.76 (`c.pull` = "zauzeto" + 0.18), then the camera moves to Kenan + Tarik (the foreground phone leaves by parallax). The "?" from Lejla lands 0.2 s after the whip (was 0.3).
5. n2 asleep: the pillow phone is bigger, face up; on "Čeira" the screen lights (banner bar), a soft glow, it shakes between vibration lines (two pulses), the camera pushes in on it (head + phone framing replaces the wide with half the frame floor).

**Measured:** 37.20 s (unchanged) · −14.0 LUFS · −2.1 dBTP · `npm run check` 0 errors, 4 warnings (the same camera-only "dead stretch" heuristics as v1). Untouched beats vs v1 (frame PSNR, ffmpeg): 2.4–19.6 s and 32.3–37.2 s: 369 frames bit-identical, the rest ≥ 51.5 dB (encoder-level only, nothing visible). 100 % crops in snaps/r2/ (1-…, 2-…, 3-…, 4-…, 5-…), whole-render scan every 0.5 s in snaps/r2/r2-scan-01/02.jpg.

**Not verified:** nothing heard (only the SFX times moved: whoosh at 30.17, haptic wake, Lejla notification 0.1 s earlier).

**Weakest shots:**
1. The move to Tarik (31.76–32.24) is short: it flows straight into the whip to 19:00; Tarik is readable all along behind the phone, but the "pull out" barely lands.
2. The 08:00 close shots crop the top of his head and the sticker sits on his brow (k 7–8); his face is very big next to the phone (that is the true-size cost).
3. Split top: the knee hill is a large plain blue shape; the bare foot is a simple flat shape; the sticker touches his hair.
4. The 10:00 / 21:10 foreground phone touches the client's cheek on the right.

## Round 1 · 2026-12-16 · renders/v1.mp4 (+ renders/v1-tg.mp4)

**Your notes** (timestamp + what you felt, in your own words; "feels slow at 0:07" is perfect):
-

**Changed:** first build from the approved NARACIJA.md. vrati-reket 2D engine ported (engine2d + people2d + film.js; engine gained a split-screen mode `shot.top`), kod-njenih funk with one dead stop, frizer-me-ostavio-b glass CTA, kako-radi DZ client screens, shared iOS banner (notif.js gained a custom icon for the "Lejla ❤" DM). Wording kept; TTS-only respellings: a4 "Parkiram!", a5 "Sori", a7 "Ma, bolje pola dvanaest.", n4 "A u deset, mu je …".

**Built / measured:**
- length 37.20 s (target 38–42: every gap is already tight; I did not pad) · −14.0 LUFS · −2.1 dBTP · `npm run check` 0 errors, 4 warnings (motion heuristics: DM "evo me za 5 min" up 1.1 s vs a 1.7 s floor; three "dead stretch" notes that are camera-only moves the checker can't see — 8.6–15.1, 15.2–18.7, 21.1–29.3; the 2D camera moves every frame there)
- voice: edge-tts stand-ins (Kenan Goran +6 %, Adnan Srecko +14 %/+4 Hz, Edin Goran +10 %/+16 Hz −5 dB, narrator Vesna +8 %). No ElevenLabs.
- Whisper large-v3 back-check of every line: all match except a5 "Sori" → "Soraj" (English loanword, kept), a2 "Krenosam" (casual elision of "krenuo sam"), a7 "dvanest" (colloquial), n4 "A o deset" (one vowel), cta "frizеру" (Cyrillic glyph glitch in Whisper only).
- Timing (70/90): a1 0.12–1.78 · k1 1.86–3.54 · a2 3.67–4.59 · a3 5.01–5.76 · a4 6.18–6.92 · a5 8.67–10.54 · a6 10.60–11.87 · [dead stop → clock pan] · e1 13.37–15.16 · domino 15.1 · n1 16.06–17.92 · lunch/20:45/bag/"?" 16.6–20.7 · n2 20.82–23.25 · n3 23.35–26.30 · a7 27.05–28.87 · n4 29.87–32.24 · k2 32.69–34.74 · cta 34.89–36.60 · end 37.20
- Looked at: stills of every beat (snaps/a–j) and the whole render every 0.5 s (snaps/scan2-01/02.jpg). Found and fixed: blank phone frame between app screens (tween order: reveal started before the pre-hide, so a seek pinned the screen at opacity 0) → screens now crossfade.

**Not verified:** nothing heard; all audio is measured. Listen for: Adnan's "Sori" (Whisper hears "Soraj"); whether Edin at −5 dB reads as "quieter" without getting lost; the dead stop landing on "bradu?"; SFX tails at the whips; the lock click under k2.

**Weakest shots:**
1. 28.9–29.5 "Pomjereno": the success screen gets only ~0.4 s before the rig drops — it reads as a flash. Fix: push phOut to n4's first word + 0.3, or hold "Pomjereno" through the a7→n4 gap.
2. 0–1.6 split top: Adnan in bed is framed waist-up behind a blanket edge; the phone on his chest is small. Fix: closer top camera (spT k 1.95) and the phone bigger in his hands.
3. 20.7–23.2 Adnan asleep (n2): the pillow phone is a small dark slab; the buzz reads only by its tiny screen. Fix: push in on the pillow at "buzz", or put the phone on the bedside table lit up.
Also: kiosk counter still a big flat block; the stand phone at 10:02 reads tall.

**Open questions (owner):**
- App truth vs script: bsaas-app locks moving/cancelling 2 h before the booking ("Pomjeranje i otkazivanje moguće do 08:00" for a 10:00 booking). The script has the reminder arrive exactly 2 h before and he moves it then — on the edge of the lock. I removed the "moguće do" line from the Termini screen. Either move the reminder to ~2.5 h ("08:00" → "07:30") or accept it.
- Length 37.2 s vs 38–42 aim: lengthen gaps (e.g. hold Pomjereno, longer dead stop) or keep it tight?
- The n4 barber-side insert (Kenan's phone) was kept because it is in the script, though memory notes prefer the client side.

**Edit points:** lines/gaps/voices → episodes/evo.js `vo`; cues → episodes/evo.js `cues()` (all from L.s/L.e/L.w); framings → episodes/evo.js `SH`; push copy → config.js `push`; CTA copy → config.js `endCta`; music level/stop → config.js `music` + `stops`.
