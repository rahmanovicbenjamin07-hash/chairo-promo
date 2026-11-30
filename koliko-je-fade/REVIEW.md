# Chairo — "Koliko je fade?" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 14 · 2026-11-30 · owner notes on renders/v14-final.mp4

**Your notes:** v14 rebuilt the ending and lost the Chairo logos; owner only wanted the last seconds of v13 cut off.

**Changed:** `renders/v15-final.mp4` = `renders/v13-final.mp4` trimmed to 30.00 s with ffmpeg (0.4 s audio fade-out from 29.6, H.264 CRF 16 + AAC 256k 48 kHz, faststart). The picture is v13 frame for frame; the last frame is the FRIZER DM CTA. v14 source changes (filmEnd/musicEnd, no brand close) are still in the working tree and do NOT match v15.

## Round 13 · 2026-11-30 · end at 0:30, no Chairo closer

**Your notes:** "Let's end at 0:30, no need for the Chairo closer part on this video."

**Changed:** (v14 → `renders/v14.mp4`, delivery `renders/v14-final.mp4`, 30.00 s; was 34.53)
- Brand close removed for this film: `config.js` cues `brand / endLogo / logoDraw / endWord / endLines / endLine2 / endUrl` gone, `endCard` gone, the `endWord` chime sfx gone; `lib/film.js` brand-close block and the FRIZER exit tweens into it gone; `#brand` (logo SVG, word, lines, url) removed from `index.html`.
- New cues: `filmEnd` = beat 54 = 30.00 s (throws if v07 ends later than 29.0), `musicEnd` = beat 53 = 29.44 (a bar downbeat of the CTA section).
- `tools/build.mjs`: `cues.filmEnd` sets the film length; with `cues.musicEnd` (and no brand) the groove plays to beat 52, a tom run on beat 52, then the existing resolve as a button on 29.44 (kick, crash, F marimba roll, bells tighter 0.08 s apart, pad + upright bass to the end). Master end fade: 0.26 s cosine to silence ending at 30.00 (was a 1 s linear fade over the brand close). The brand path is untouched for other films.
- The CTA holds to the last frame: big FRIZER keeps its sway to 30.0, the "besplatno za tvoj salon" chip breathes (±2.5 % scale) after its pulse (28.76 →), the FRIZER pills rise to 30.0 (new pills stop starting 0.4 s before the end).
- Nothing before v07's end moved: all line and cue times are identical to v13 (v07 25.18–28.59).

**Built / measured:**
- `npm run build`: film 30 s. `npm run check`: 0 errors, 0 warnings.
- Final file: 30.000 s, 900 frames (audio 29.995 s) · −14.1 LUFS · true peak −1.3 dBTP.
- RMS (final file): 0–28.59 −16.7 dB (v13 −16.5: the whole-film −14 LUFS normalisation moves the body ≈ 0.2 dB with the new end; nothing else) · 28.59–29.44 (after v07, tom run) −17.2 · button 29.44–29.74 −10.5 (peak −2.1) · last 0.5 s −13.3 · last 0.1 s −34.7 (peak −19.7): rings out to silence, no chop.
- Beds and ambience all end at the CTA (22.78); no sfx after the send pop (26.5) except the music button.
- Frame-diff audit (raw frames, 900): 0 one-frame (A-B-A) flashes. 27.5–30.0: smallest frame-to-frame change 2.1 (never a still frame).
- Snapshots looked at: `snaps/v14-end` (27.5, 28.0, 28.6, 29.0, 29.45, 29.75, 29.8, 29.95): FRIZER + "Pošalji nam" / "u DM" + chip held, pills rising past them, no logo.

**Not verified:** sound measured, not heard: whether the 0.56 s button + 0.26 s tail feels like an ending or a clipped one (a longer ring would need the film past 30.0 or the button on beat 52, 28.89, just 0.3 s after v07); whether the tom run reads right right after "besplatno!".

**Weakest shot:** unchanged (the door). On the end: the CTA has only ~1.4 s after v07 before the film stops.

## Round 12 · 2026-11-30 · all voices ElevenLabs

**Your notes:** the owner generated every remaining ElevenLabs v3 take (`snimak/tts/kenan.mp3`, `dino.mp3`, `q1 q2 q4 q5 q6 q9 q10.mp3`). Switch all voices to recordings; v12's narrator pacing stays as is.

**Changed:** (v13 → `renders/v13.mp4`, delivery `renders/v13-final.mp4`, 34.53 s, same as v12)
- `config.js voices`: kenan, dino and every client voice (goran, srecko, gabrijela, sreckoLow, sreckoHi, goranHi, gabrijelaHi) = `{ provider: "recording", lines: "snimak/tts/{id}.mp3" }`, as `nar`. The edge stand-ins are kept commented as a fallback (their TTS cache is still in `assets/vo/`); the unused nicholas / sophie / nicholasHi entries are gone. No build.mjs change was needed.
- Word timings: Scribe (`node tools/transcribe.mjs`), JSON next to each mp3. Every take says its script line. Scribe heard "Fed" (q5) and "Fejd" (q6, q10) for "fade" (said the English way, as intended), and "Fed i brada. Koliko?" (q5 read as two sentences, a 0.3 s pause).
- Trims / tempo (`vo[]`):
  - kenan `from: 1.22, to: 2.12`: the take opens with its `[sighs]` (0.1–1.2 s); it is cut so "Petnaest." starts on his 3.3 placement (word 3.37–4.07). Tail breath after 2.1 cut.
  - q5 `from: 0.18` (a breath before "Fade"), ×1.1.
  - q10 ×1.15 and a jump cut: the take pauses 0.2 s between "je" and "Fejd" with a drawn-out "Koliko", so "fade" would have landed at 4.80, after the rewind grabs the pile. q10 = the take to 0.8 (`tail: 0`), new line **q10b** = same file, `join` + `from: 0.93`, gap 0.02 (say "fejd?!", spelled as said for the letter alignment). "Fe-" now lands at 4.70, just before the rewind (v12's "fa-" was at 4.53).
  - dino ×1.15 (was 1.12), `to: 1.62`, gap 0.1 (was 0.15). The take keeps its short natural pause after "E,".
  - q1, q2, q4, q6, q9: no trim needed (clean heads, tails decay into −50 dB; all are cut at the release anyway).
- Hook placements (`at`), pans, far filters and the rewind are unchanged. Volumes re-set so each voice's pre-master RMS matches v12's spread (the takes differ in level and pauses): q2 0.29 (was 0.35), q4 0.65 (0.63), q5 0.17 (0.2), q6 0.70 (0.79), q9 0.265 (0.28), q10/q10b 0.42 (0.5), **kenan 1.4** (was 1.12: the real take is darker; levelled he read −21.3 LUFS against the narrator's −17.5 … −19.7).
- Mouths: Kenan's and Dino's mouth/bubble timing already come from each line's letter times, so they follow the takes with no film.js change.
- `NARACIJA.md`: voice column = the real voices, notes on the cuts.

**Built / measured:**
- 34.53 s (1036 frames) · −14.2 LUFS · true peak −1.3 dBTP (final file). `npm run check`: 0 errors, 0 warnings.
- Per-voice hook levels (pre-master RMS over each line; v12 in brackets): Kenan −20.7 (−22.4) · q6 −25.6 (−25.6) · q1 −25.1 (−25.1) · q4 −26.4 (−26.4) · q10 −29.8 / q10b −29.4 (−29.7) · q2 −32.7 (−32.8) · q9 −34.4 (−34.4) · q5 −38.2 (−38.2). Clients near → far 13.1 dB as v12; Kenan → q5 17.5 dB, Kenan now 4.5 dB over the loudest client (v12 2.7).
- Isolated loudness after levelling: Kenan −19.4 LUFS, Dino −19.0, narrator lines −17.5 … −19.7 (v04b right before Dino −19.0).
- Rewind (4.76 → 5.21): pre-master pile −21.5 dB (v12 −21.1), narrator −19.8. While "De-" plays (5.04–5.21): pile −26.2, narrator −15.4 (10.8 dB over; v12 8.2). Final file RMS: pile-up before 4.16–4.76 −15.9 dB (v12 −15.1), rewind window −10.4 (v12 −11.1), narrator after −10.1 (−10.1). The rewind is as full as v12's.
- No client is still talking into the narrator: every hook line is hard-cut at the release (5.21); q10b's "-jd?!" is swallowed by the rewind.
- Door: bell 16.18 → counter tilt 18.17 = 1.99 s (v12 1.98). Dino speaks 16.79–18.22 (words 16.91–18.06), exits 18.02.
- Frame-diff audit, 1036 frames: 0 one-frame flashes. Big changes are the multi-frame moves: rewind 4.80, dip 6.83, whip 9.70, punch 10.03, punch-out 11.80, whip back 14.73, notif 15.13, door 16.23, tilt down 18.23, tilt up 20.67, CTA 22.97 (same as v12).
- Snapshots looked at: `snaps/v13-hook` (0.5–5.05 s: bubbles, Kenan "Petnaest." bubble, q10's bubble, rewind dim, "Deseti" caption; Kenan's mouth opens on "Pet" 3.42 and "est" 3.9, closed between) and `snaps/v13-door` (16.2–18.3: push, door, Dino in, his bubble, exit, tilt). Nothing to fix.

**Not verified:** sound is measured, not heard:
- whether the q10 jump cut ("Koliko je | fejd") is audible (it sits under five voices and the rewind);
- whether ×1.15 on Dino and q10 sounds processed;
- whether the voices' room/tone match each other (different ElevenLabs voices, the narrator now sits with real voices around her);
- whether "Petnaest." without the sigh still reads tired enough (the sigh is in the take if wanted: `from` lower, `at` earlier).

**Weakest shot:** still the door (Dino's stiff slide-in). On sound, the q10 take: drawn "Koliko" + pause needed a jump cut and ×1.15.

## Round 11 · 2026-11-30 · narrator ElevenLabs takes in

**Your notes:** the narrator's final ElevenLabs v3 takes are in `snimak/tts/` (v02 v02b v03 v04 v04b v05a v05 v06 v07, one file per line; `v05a.mp3` holds "Bez pitanja, bez poruka." in one take). The clients, Kenan and Dino stay edge-tts stand-ins for now.

**Changed:** (v12 → `renders/v12.mp4`, delivery `renders/v12-final.mp4`, 34.53 s; was 31.18)
- Mixed voice setup (`tools/build.mjs`): a speaker can now be switched to one-file-per-line recordings on its own. `voices.nar = { provider: "recording", lines: "snimak/tts/{id}.mp3" }`; every other `who` is still spoken by edge-tts, with the TTS cache unchanged.
  - The per-line recording layout is now one function, `recLine()`. The all-recording mode (`voice.lines`) uses it too.
  - Recording lines now also take `at` and `snapWord`, the same as TTS lines.
  - New `join` + `from`: a jump cut inside the same take. The line starts at its own speech, `gap` after the previous line ends, with one shared level. Use it to take a pause out of a take.
  - Later, the owner's Kenan/Dino/client files can be switched on the same way: `voices.<who> = { provider: "recording", lines: … }`.
- Word timings: ElevenLabs Scribe (`node tools/transcribe.mjs snimak/tts/<id>.mp3`). The JSON sits next to each mp3. No `say` text needed changing; the build's letter alignment matched every line. Scribe heard:
  - "Učeru" for "U Chairu" (said "u Čeru", as intended);
  - "frizeru DM" for "frizer u di-em" (run together; "DM" said as DM);
  - "dobije" for "dobij je".
- Trims (`config.js vo[]`):
  - v02 `from: 0.19` skips a 0.2 s low hum (−30 dB, voiced) before the "D".
  - `to` cuts trailing breaths and blips after the last word: v02 1.84, v02b 2.45, v05 1.70 (a blip at 1.99), v06 1.64 (a blip at 1.86).
- "Bez pitanja, bez poruka": v05a = the take up to 1.10 (`to`, `tail: 0`). v05b = the same file, `join` + `from: 1.3`, gap 0.04. That takes 0.24 s of the comma pause out, so the measured silence between them is 0.06 s.
  - "Bez poruka" is ≈ 3 dB quieter in the take (falling intonation), so v05b has `vol: 1.45`. v02b has `vol: 1.15`; its weary "opet isto" trails off.
- Tempo (atempo, pitch kept): ×1.1 on v02b, v03, v04, v04b; ×1.08 on v07; ×1.0 on the rest. The real takes are slower than the stand-ins (app flow +23 % at ×1.0).
- Gaps re-set for the tighter recording trims (head 0.015 / tail 0.06 instead of 0.06 / 0.22): v02b 0.22, v03 0.64, v04 0.08, v04b 0.16, dino 0.15, v06 0.7, v07 0.34.
- Rewind: v02 `at: 4.98`, `cues.rew = L.s("v02") − 0.22`, so the rewind keeps its place (4.76 → 5.21). The "De" burst lands at 5.045, +0.28 s into it, the same as v11. The K break is still on beat 9 (5.00).
- `NARACIJA.md`: the length, v12 times and what Scribe heard. The wording is unchanged.

**Built / measured:**
- 34.53 s (1036 frames) · −14.2 LUFS · true peak −1.3 dBTP (final file). `npm run check`: 0 errors. Warnings: the same 80 safe-zone warnings (keyboard) + q10's bubble at 0.83 s, as in v11.
- Narrator silences (−40 dB, vo stem; v11 in brackets):

  | Between | Silence (s) |
  |---|---|
  | v02 → v02b | 0.29 (0.40) |
  | v02b → v03 | 0.69 (0.78, the whip) |
  | v03 → v04 | 0.17 (0.25) |
  | v04 → v04b | 0.25 (0.21) |
  | v04b → Dino | 0.33 (0.27) |
  | Dino → v05a | 0.33 (0.39) |
  | v05a → v05b | 0.06 |
  | v05b → v05 | 0.63 (0.54; "šišaš" snapped to beat 39, 21.67) |
  | v05 → v06 | 0.82 (0.79) |
  | v06 → v07 | 0.42 (0.42) |

  In the fix, every silence is ≤ 0.35 s.
- Cues against their words (cue − word): night banners on "navečer" +0.05 and "opet" −0.05 · punch-in strip on "usluge" −0.05 · punch-out on "profilu" −0.05 · service strip on "cijenu" −0.15 · Nastavi on "zakaže" −0.05 · "Novi termin" on "termin" −0.07 · bell on "dođe" −0.05 · clipper on "šišaš" 0.00 (on the beat) · FRIZER keys on "frizer" −0.05 · chip on "besplatno" −0.05. All the same as v11.
  - Whip back: 0.18 s after "Tebi" starts (v11: 0.18).
- Pace: the app flow, punch-out → bell, is 4.48 s (v11 4.04, v9 4.47). Whip-in → bell is 6.63 s (v11 6.04). The night, from the shop going dark to the whip, is 2.93 s (v11 2.43).
- Levels:
  - Narrator, gated RMS on the vo stem: −17.4 dB (v11 −17.4). Per line −15.8 … −19.4.
  - Music duck: music stem −27.0 dB under the voice vs −20.4 dB in the voice gaps.
  - Rewind window, pre-master: pile −21.1 dB, narrator −19.8 dB. While "De-" plays (5.04–5.21): pile −23.6 dB, narrator −15.4 dB, so she is 8.2 dB over the rewind.
- Frame-diff audit, 1036 frames:
  - 0 one-frame flashes.
  - The big changes are all multi-frame moves: rewind 4.80, dip 6.83, whip 9.70, punch 10.03, punch-out 11.80, whip back 14.73, notif push 15.13, door 16.23, tilt down 18.23, tilt up 20.67, CTA 22.97.
- Snapshots looked at:
  - `snaps/v12-hook-night` (rewind, "Deseti" caption, night banners, typing, whip);
  - `snaps/v12-app` (punch-in, punch-out, service, Nastavi, Zakazano, Novi termin, door turn);
  - `snaps/v12-door-calm-cta` (Dino, counter, Raspored, chair on "šišaš", DM thread, FRIZER, chip, logo).
  
  Everything is where it should be. Nothing was fixed from them.

**Not verified:** sound is measured, not heard:
- whether ×1.1 / ×1.08 atempo on the v3 takes sounds processed;
- whether the jump cut in "Bez pitanja, | bez poruka" sounds like one breath;
- whether the trimmed hum at the head of v02 left a soft onset;
- the narrator (real voice) against the edge stand-ins (Dino, clients): the stand-ins now sound thinner by contrast.

**Weakest shot:** the door: Dino's slide-in is still stiff. The night is now 0.5 s longer than v11, because the v02b take is slower even at ×1.1.

## Round 10 · 2026-11-30 · owner notes on renders/v10-final.mp4

**Your notes:**
- "Deseti put danas." should start just a tad after the DJ rewind (not at the same instant).
- From 0:10 (app flow + after): faster than v9 but now too fast. Slow it down: about 1.1× compared to v9 (v10 was ~1.27×).
- 0:24 "FRIZER": the word glitches in the centre on its first frame, then starts its 3D move. That first glitch frame must go.

**Changed:** (v11 → `renders/v11.mp4`, delivery `renders/v11-final.mp4`, 31.18 s; was 30.07)
- Rewind → narrator: `v02` at 4.96 (was 4.76), `cues.rew = L.s("v02") − 0.2`. The rewind keeps its place (4.76 → 5.21). Her first syllable lands at 5.04, which is +0.28 s into the rewind, near its fastest spin-back and on its tail. The K break stays on beat 9 (5.00), so there is no dead gap. Everything after it moves +0.2 s; the night scene is unchanged in itself.
- App flow (`config.js` cues): the holds and moves are back to ≈ × 0.9 of v9 (v10: × 0.8).
  - Narrator: v03/v04/v04b at tempo 1.0 (was 1.1), with gaps of 0 (was −0.1).
  - Holds and moves: punch 0.45, Usluge hold 0.95, punch-out 0.4, tap 0.4, service +0.18, Nastavi ≥ service + 1.0, done +0.18, Zakazano ≥ 0.8, Novi termin ≥ 0.95.
  - Sheens: 0.9 / 0.82 / 0.72 / 0.78 s.
  - Punch-out → bell is 4.04 s (v9 4.47, v10 3.51), so 1.11× v9.
  - The door scene (1.94 s), the counter (rows 0.18 apart) and the night match v10.
  - "šišaš" still snaps to a beat (19.44, beat 35) with the tilt up 2 beats before (18.33). CTA 20.56, brand 27.78. The music sections follow the cues.
- CTA "FRIZER" (`lib/film.js`): `#bigw` faded in 0.2 s before the 3D move started, so `#big` sat flat in its CSS pose during that window. Now `#big` gets its start pose (rotationX −75, scale 0.6) with `gsap.set` at build time, plus a `tl.set` at `final − 0.2`, so it is seek-safe.
- `NARACIJA.md` and `SPEC.md` (SHOTS, SOUND, QA) have the v11 times.

**Built / measured:**
- 31.18 s (31.20 container, 936 frames) · −14.1 LUFS · true peak −1.5 dBTP (final file). `npm run check`: 0 errors, 1 warning: q10's bubble is 0.83 s on screen. It dims with the rewind, the same as v10.
- Rewind → narrator: the rewind starts at 4.76. The narrator's speech onset is 5.04 (the −40 dB onset in `v02.mp3` placed on the film clock), so +0.28 s. Pre-master, in the rewind window: pile −21.1 dB, narrator −21.4 dB (she is only in its last 0.17 s).
- FRIZER entry:
  - Every frame from 24.07 to 24.70 was snapshotted (`snaps/v11-cta-entry`), and the render's frames were checked too (`snaps/v11-cta-render`).
  - The first visible frame (24.27) is already the tilted start pose. No frame shows the flat centred word.
  - Frame diffs over 24.1–24.6 are 1.5–4.2 with no spike.
- Frame-diff audit, 936 frames:
  - 0 one-frame flashes.
  - The big changes are all multi-frame moves: rewind 4.77, dip 6.4, whip 8.9, punch 9.25, punch-out 10.9, whip back 13.6, door 14.85, tilt down 16.9, tilt up 18.6, CTA 20.7.
- Snapshots looked at: `snaps/v11-app` (hook tail, app flow, door, counter, chair, 20 frames) and `snaps/v11-cta-entry`. Nothing was fixed from them.

**Not verified:** sound is measured, not heard:
- whether the rewind now reads clearly before "Deseti";
- whether ×1.0 narration through the app flow feels right against the faster hook.

The app sheens were checked on stills only.

**Weakest shot:** the door: Dino's short slide-in is still stiff.

## Round 9 · 2026-11-30 · owner notes on renders/v9-final.mp4

**Your notes:**
- The tape-stop before "Deseti put danas." sounds weird. Want a DJ mixing sound (DJ rewind / spin-back) that instantly triggers "Deseti put danas.": no delay, the narrator starts together with it. Trigger it as soon as the last message shows, near the end of the last client line.
- Opening voices: different volume levels (some near, some far) so the pile-up actually feels stressful.
- Line change: "Tebi stigne termin… i on dođe." → "Tebi stigne termin i klijent dođe." Then, with no delay, the new scene and Dino talking. Too much delay between these now.
- Dino stays on screen too long. Shorter line, something like "E, imam zakazano.", then he goes.
- 0:12–0:16 (client phone app flow): about 1.25× faster; it takes too much of the video.
- 0:08 night scene "A navečer, opet isto.": about 1.25× faster or a bit shorter, fewer delays; its closing part (the sigh and the turn) is too long.

**Changed:** (v10 → `renders/v10.mp4`, delivery `renders/v10-final.mp4`, 30.07 s; was 33.40)
- DJ rewind replaces the tape-stop (`tools/build.mjs`, `cues.rew/rewD/release/breakIn`). The pile bus (client voices, Kenan, hook music, shop + clipper beds, haptics) is read with a moving playhead: forward → stop in ≈ 0.07 s (the grab) → backwards, accelerating to −4.2× (pitch rises), box-filtered (no aliasing), a high-pass opening with the speed, fader cut over the last 30 %. It runs 4.76 → 5.21 s and rewinds to 3.77 s of the pile-up. No file and no synthesis: the motor wind-down and thump are gone. No CC0 file was needed (`scratch.wav` is a 1.9 s scratch, and memory lists scratch as rejected).
  - Trigger: the last DM ("Mirza") lands at 4.76, near the end of q10 ("Koliko je fa–"). "Deseti put danas." starts at the same moment (`v02 at 4.76`, `cues.rew = L.s("v02")`), with the narrator on the main bus on top. The K break comes in on beat 9 (5.00), under the rewind's tail, so the music never drops out.
  - Picture: the shake (camera, bubbles, Kenan's head) dies out smoothly over the rewind (`damp()` in `lib/film.js`), the camera settles over it, Kenan blinks at 4.81, and the bubbles dim at 4.76.
- Hook voice distances (`vo[].vol/pan/far`, new `far: { lp, verb }` in build.mjs: a 2-pole low-pass plus a room-reverb send):
  - close: q1 and q6 −2 dB, q4 −4 dB;
  - q10 −6 dB, a little room;
  - far: q2 −9 dB, q9 −11 dB, q5 −14 dB (low-passed 1.7–2.4 kHz, reverbed);
  - pans −0.8 … +0.7;
  - Kenan dry, centre, +1 dB.
- Lines: v04b → "Tebi stigne termin i klijent dođe." and Dino → "E, imam zakazano." (both re-spoken with the same voices; Dino ×1.12 tempo). His bubble is bigger (64 px) for the short line. Bell + turn on "dođe" (13.85). Dino's line is placed straight after v04b (gap 0), so he talks as he steps in (14.45). He leaves 0.2 s before his line's tail. Door scene 13.85 → 15.77 = 1.9 s (was 2.5).
- App flow (0:09–0:13 now): every hold and move × 0.8, the narrator v03/v04/v04b at tempo 1.1 (new `line.tempo` for edge lines; no re-speak) with gaps −0.1. Punch-out on "profilu". Screen times: Usluge punch-in 1.08 s, service step 1.0 s, Zakazano 0.7 s, Novi termin 0.8 s. Sheens 0.85 / 0.75 / 0.65 / 0.7 s. Punch-out → bell: 3.51 s (v9: 4.47 → 1.27×).
- Night: 2.6 s on screen (was 3.3). The dip is 0.1 s tighter on v02b, keys 0.04 s apart, send + 0.12, the next banner + 0.22, the sigh + 0.1, the whip 0.3 s into the sigh (was 0.5). v02 → v02b gap 0.1, v02b → v03 gap 0.5 (was 1.12).
- After: new `line.snapWord` in build.mjs puts "šišaš" on the next beat (18.33, beat 33). The tilt up + music lift land 2 beats before it (17.22). Rows are 0.18 s apart and Dino's sheen is 0.7 s. CTA 19.44, brand 27.02. The music sections follow the cues; the hook section is routed to the pile bus as a whole (`ROUTE`).
- Copy: `config.js` (vo, dinoSays, cues), `NARACIJA.md`, `SPEC.md` (SHOTS, SOUND, QA).

**Built / measured:**
- 30.07 s (30.10 container) · −14.0 LUFS · true peak −1.3 dBTP (final file). `npm run check`: 0 errors, 0 warnings.
- Rewind window (final file, RMS):

  | Window | Time | RMS |
  |---|---|---|
  | Pile-up before | 4.16–4.76 | −14.5 dB |
  | **Rewind + narrator** | 4.76–5.21 | **−10.2 dB** (peak 50 ms window −7.3 at 4.86–4.96) |
  | Narrator after | 5.30–5.90 | −12.1 dB |

  - Pre-master, in the rewind window: the pile is −21.1 dB and the narrator −19.8 dB.
  - Spectrogram (`snaps/v10-rewind/spectrogram-mix-3.9-5.8.png`): a rising sweep up to the top of the band, a clean cut at 5.21, and her "Deseti" sibilance over it.
- Per-voice levels in the hook (pre-master RMS over each line):

  | Voice | RMS |
  |---|---|
  | Kenan | −22.4 |
  | q1 | −25.1 |
  | q6 | −25.6 |
  | q4 | −26.4 |
  | q10 | −29.7 |
  | q2 | −32.8 |
  | q9 | −34.4 |
  | q5 | −38.2 |

  That is a 16 dB spread, with Kenan the loudest by 2.7 dB.
- Frame-diff audit, 903 frames:
  - 0 one-frame flashes.
  - The big frame-to-frame changes are all multi-frame moves: whip 8.7, punch 9.05, punch-out 10.55, whip back 12.9, door 14.05, tilt down 16.0, tilt up 17.5.
- Snapshots looked at: `snaps/v10-hook`, `v10-night`, `v10-app` (2 sheets), `v10-door`, `v10-calm`. They show one Dino at a time, a full phone with margin, and the sheen mid-pass on Usluge. Fixed from them: Dino's short bubble read small, so it is bigger now.

**Not verified:** sound is measured, not heard:
- whether the rewind reads as a DJ "wheel-up" on phone speakers (its energy is mid/high, so it should carry);
- whether the narrator's "De-" is clear enough over it (she is only ≈ 1.3 dB over the pile in that window);
- whether ×1.1 tempo on the stand-in narrator sounds rushed.

Not checked on stills: the fast "Zakazano" sheen (0.65 s).

**Weakest shot:** the door: Dino slides in with a bob and is now only 0.6 s in motion, so it reads stiffer. Second: the narrator speed-up in the app section (×1.1 on top of +14 %).

## Round 8 · 2026-11-30 · owner notes on renders/v8-final.mp4

**Your notes:**
- Highlight sweep: too thin and too fast. Rest is OK.
- Owner starts on ElevenLabs voices next (line sheet: `VOICES-ELEVENLABS.md`).

**Changed:** (v9 → `renders/v9.mp4`, delivery `renders/v9-final.mp4`, 33.40 s, same as v8). Only the highlight sweep changed.
- Wider: the band element is now 0.85 × the item (was 30–46 px). Its gradient is a 21-stop Gaussian with a 0.25 white peak, so the visible core (half-max) is ≈ 27 % of the item, about 3× v8's. The ends fade to 0, so there are no edges. It is still skewed −20°, clipped to the item's radius (`.hl`), with no held fill. `index.html` `.sheen`, `lib/film.js` `stripe()`.
- Slower: one pass left → right, power2.inOut, 0.9–1.0 s (was 0.55). The travel is trimmed to the band's visible part, so the core spends more of that time on the item.
- Timing: new cues `hlHome/hlSvc/hlDone/hlNotif/hlDino = [start, dur]` in `config.js`. The old `*Stripe`/`dinoHl` cues are unchanged and still drive the cuts, so no voice, cut or SFX moved (mix.wav is byte-identical). Where the next cue was close, the pass starts earlier:

  | Sweep | Start | Dur | Ends | Next cue |
  |---|---|---|---|---|
  | Usluge i cijene | 10.34 | 1.0 | 11.34 | punch-out 11.87 |
  | Fade + brada | 12.70 (was 12.97) | 0.9 | 13.60 | tap Nastavi 13.72 |
  | "Vidimo se…" | 13.97 (was 14.32) | 0.9 | 14.87 | whip back 14.77 (enters slowly; the band is exiting) |
  | Novi termin | 15.29 (was 15.54) | 1.0 | 16.29 | door 16.29 |
  | Dino's row | 19.74 (was 19.98) | 0.9 | 20.64 | tilt up 20.56 (eases in; the band is exiting) |

**Built / measured:**
- 33.40 s · −14.0 LUFS · true peak −1.4 dBTP (final file). `npm run check`: 0 errors, the same 80 safe-zone warnings.
- Snapshots looked at (zoomed, 4 frames mid-sweep each): `snaps/v9-hl-usl`, `snaps/v9-hl-svc`. A wide, soft, slanted band with no visible edge, inside the rounded corners, gone at the end.
- Frame-diff audit, 1002 frames: 0 one-frame flashes. Against v8, the frames differ mainly in the 5 sweep windows. There are tiny diffs (≤ 0.23 of 255) at 6.4, 12.0 and 15.1, which look like hardware-GPU capture noise.

**Not verified:** the sweeps were checked on stills, not watched in motion. "Vidimo se…" and Dino's row were not snapshotted. Their last ≈ 0.08–0.1 s overlaps the start of the whip and tilt, while the band is already leaving the item.

**Weakest shot:** unchanged, the door walk-in.

## Round 7 · 2026-11-30 · owner notes on renders/v7-final.mp4

**Your notes:**
- Tape-stop on "Deseti put danas." is not loud at all, barely noticeable. Make it clearly audible.
- ~0:08 night phone: make the messages app look like a normal messenger. The typed text in the input is centred (should be left-aligned), and the sharp corners under the input field look bad.
- ~0:11 and every later highlight: no outline rings. Use the thin white gradient line that sweeps quickly from one side to the other, as in earlier versions. v6's looked bad only because it wasn't faded enough, was rough, too big, not clean.
- ~0:20 "Bez pitanja. … Bez poruka.": weird long pause. Short scene, everything said with no pause.

**Changed:** (v8 → `renders/v8.mp4`, delivery `renders/v8-final.mp4`, 33.40 s; was 34.51)
- Tape-stop (`tools/build.mjs`, `cues.tapeD` 0.38 → 0.55, so 4.45 → 5.00):
  - The pile bus rises +2.5 dB over the 0.6 s into the stop and up to +4.5 dB through it (the hook music is un-ducked there too).
  - The low-pass closes later, and the fade is only the last 12 % (was 40 %).
  - New synthesized layer on fx: a motor wind-down (a filtered saw plus a sub, ≈ 190 → 38 Hz on the same rate curve) and a soft 46 Hz thump at the halt. No SFX file is added.
  - The picture's shake wind-down follows automatically (`tw()`).
- Night phone: it is now one dock, a composer bar plus the keyboard. The dock has rounded top corners (20 px), sits flush to the bottom like iOS and rises as one piece (0.3 s, power3.out).
  - Before typing, only the composer bar shows above the home indicator, and the keys fade in as the dock rises.
  - The input is a rounded pill. The typed text is left-aligned with a yellow caret. The old bug: the hidden "Poruka…" placeholder still took up space, which pushed the text toward the centre; it is now absolutely positioned.
  - On send, the field empties and the caret goes back to the start.
  - The sent bubble stays right-aligned in yellow and the incoming one left. Copy unchanged.
- Highlights: `stripe()` is now a sheen, used at all 5 places.
  - A slim band (30–46 px in phone points, skewed −20°) with a 5-stop gradient: 0 → 0.05 → 0.21 → 0.05 → 0 white.
  - It passes once left → right in 0.55 s (power2.inOut), clipped to the item's border radius by an overflow-hidden `.hl` wrapper. Nothing is held and there is no outline.
  - On the text-only "Vidimo se…" the band's ends are also faded top and bottom with a mask, because the first snapshot showed hard clip edges there.
- "Bez pitanja. Bez poruka." is split into `v05a` + `v05b` (gap −0.16 s), so the voice gap is 0.12 s (was 0.8).
  - `v05` gap 0.82 → 0.395, so "šišaš" lands exactly on beat 39 (21.667) and the tilt up and music lift on beat 37 (20.556). The `pullBack` floor is now `dinoHl + 0.55` (after the sheen has passed).
  - Rows 19.07–19.73, sheen on Dino's row 19.98, tilt up 20.56. The counter scene is ≈ 1.1 s shorter, and everything after moves −1.11 s (CTA 22.78, brand 30.0).
- Copy: `config.js` vo[] (v05a/v05b), `NARACIJA.md`, and `SPEC.md` SHOTS, SOUND and QA.

**Built / measured:**
- 33.40 s · −14.0 LUFS · true peak −1.4 dBTP (final file). 1080×1920 H.264 30 fps + AAC, 17.7 MB.
- `npm run check`: 0 errors; the same 80 safe-zone warnings as v7.
- Tape-stop window (final file, RMS):

  | Window | Time | RMS |
  |---|---|---|
  | Pile-up before | 3.85–4.45 | −14.9 dB |
  | **The stop** | 4.45–4.95 | **−10.2 dB** |
  | Narrator after | 5.05–5.65 | −14.7 dB |

  The level holds in 50 ms steps (−8.7 … −11.7 dB) until 4.95, then drops into the 5.00 halt. v7's stop sagged from −15 to −25 dB.
  - Spectrogram (`snaps/v8-tape/spectrogram-mix-3.8-5.6.png`, v7 next to it): a broad, loud downward curve to a clean halt at 5.00, then "Deseti put danas." alone at 5.03.
- Voice silences (vo stem, −40 dB):
  - v05a → v05b: 0.12 s.
  - "poruka" → "Ti samo šišaš.": 0.68 s, covered by the tilt up and the music lift.
- Frame-diff audit, 1002 frames:
  - 0 one-frame flashes.
  - The big changes are all continuous moves: whip 9.7, punch 10.1, punch-out 12.1, whip back 14.95, door 16.5, tilt down 19.0, tilt up 20.8.
  - 32 near-black frames: the same CTA dark-ground moments as v7, shifted −1.11 s.
- Snapshots looked at: `snaps/v8-night`, `v8-night-zoom` (composer close-ups), `v8-hl-usl/-svc/-done/-notif/-dino` (zoomed, 3–4 frames per sweep), `v8-calm`, `v8-hook`. Fixed from them:
  - The keyboard's top row peeked under the composer before typing.
  - The hard clip edges on the text-only sheen.

**Not verified:** sound is measured, not heard:
- whether the motor layer reads as "tape stopping" on phone speakers (its fundamental falls below 100 Hz; the saw harmonics carry it);
- whether the louder stop (−10 dB RMS) feels too hot next to the narrator.

The sheens were checked on stills only, not in motion at speed (0.55 s is quick; the 0.21 peak may read as too subtle on a phone).

**Weakest shot:** still the door walk-in (16.3–18.6), a stiff figure sliding in with a bob. Second: the sheen strength is a guess between "too faint" and the v6 blob.

## Round 6 · 2026-11-30 · owner notes on renders/v6-final.mp4

**Your notes:**
- Hook: Kenan's "Petnaest." kills the energy, then there's a gap before the next DMs. Too many notifications overall. "Petnaest." should be the last (or second-to-last) line of the pile-up.
- The cut-off on "Deseti put danas." is bland. Needs a tape-stop / mixtape-scratch style sound there (something that sounds like the noise stops).
- "A navečer, opet isto." night scene is too long with nothing happening: boring.
- The "Usluge i cijene" highlight (blurry blob with gradient edges over the row) is bad. Want a thin, clean, polished highlight that just lands on the item.
- "Fade i brada, zakazao sam.": a bit shorter/faster.
- Order after Dino: "Bez pitanja." must show the phone on the counter with the booking right away (not Dino in the chair). After the phone, show Dino in the chair for "Ti samo šišaš.".
- Rest of the layout is OK.

**Changed:** (v7 → `renders/v7.mp4`, delivery `renders/v7-final.mp4`, 34.51 s; was 39.51)
- Hook: seven client voices instead of ten (q3, q7 and q8 are cut), six DM cards instead of ten, seven bubbles. The starts are 0.45 s apart and keep building. Kenan's "Petnaest." now comes last-but-one (3.30 s). q10 "Koliko je fade?!" jumps in over his tail (3.98), so there is no dip after his line. The release lands on beat 9 (5.00 s, was 6.11).
- The release is a tape-stop (4.62 → 5.00 s). In `tools/build.mjs`, everything that starts before the release goes to its own "pile" set of stems: the client voices, Kenan, the hook music, the shop and clipper beds, and the haptics. That pile is slowed to a halt: the rate falls as (1−u)^1.25, a low-pass closes, and it fades over the last 40 %. After that it is silent, and "Deseti put danas." comes in.
  - Nothing is synthesized and no SFX file is added: it is the pile-up itself that stops. `scratch.wav` is in `assets/sfx/`, but a scratch on top would be a second sound on one beat, and memory lists scratch as rejected.
  - In the picture, the camera, bubble and head shake wind down on the same curve (`tw()` in `lib/film.js`).
- Night: 3.1 s on screen, dip → whip (was 4.9). The banners land on "navečer" and "opet", and each new one pushes the last out. He types "Fade 15 KM" (0.05 s a key) while she says "opet isto", sends 0.18 s later, and Emir lands 0.32 s after that. The sigh is the button: the whip goes 0.5 s into it.
- Highlights: `stripe()` is now a crisp highlight. It is a thin cream outline (1.75 px in phone points) with a faint 7 % tint and follows the item's radius. It lands with a 1.05 → 1 scale and a fade in 0.3 s (power3.out), holds while the item is said, and fades in 0.28 s. There is no gradient, blur or sweep. The same treatment is used everywhere:
  - "Usluge i cijene": on the row.
  - Fade + brada: around the card, which has its own border.
  - "Vidimo se u petak u 17:30.": fitted to the text, not the full-width block.
  - "Novi termin" card.
  - Dino's Raspored row: held until the tilt up.
- Dino: the turn to the door is 0.45 s (was 0.6) and the walk is 0.85 s (was 1.2). His line is at +16 % (was +6 %) and starts while he is still walking in. The beat from the bell to the tilt is 2.4 s (was 3.6).
- Order after Dino: on "Bez pitanja." we tilt straight down from the door shot onto the counter in front of us; the door scene moves up out of frame. Kenan's phone is there with Raspored. The rows land 0.22 s apart, Dino's row 0.95 s after the tilt starts, and the outline lands on it at 19.98.
- Then we tilt up to the chair on beat 39 (21.67) with the music lift. Dino is in the cape, and Kenan in the mirror nods (22.17) and smiles. "Ti samo šišaš." follows, with the clipper pass on "šišaš" on beat 41 (22.78). Dino walks out of the door shot before the chair shot, so there are never two Dinos on screen. The phone is fully in frame with a margin.
- Copy: `config.js` vo[] (q3, q7 and q8 removed, Kenan and q10 re-timed, gaps re-timed), bubbles and dms trimmed, cues re-timed (`tapeStop`, `hookBedEnd`, `dinoHl`, pullBack on the beat at or before the line). Also `NARACIJA.md`, and `SPEC.md` SHOTS, SOUND and QA. The music sections follow the cues; the bar map is unchanged in form.

**Built / measured:**
- 34.51 s (34.53 container) · −14.0 LUFS · true peak −1.3 dBTP (final file). `npm run check`: 0 errors and 80 warnings: the same safe-zone ones (night keyboard, hook DM cards) and 2 negative z-index.
- 1080×1920 H.264 30 fps + AAC 48 kHz, 18.5 MB, moov first (`node tools/final.mjs renders/v7.mp4`, the same path as v6-final).
- Frame-diff audit over 1036 frames:
  - 0 one-frame flashes.
  - The big frame-to-frame changes are all continuous moves: release 5.03, dip 6.6, whip 9.7, punch 10.1, punch-out 12.1, whip back 14.95, banner 15.27, door turn 16.5, tilt down 19.0, tilt up 21.95, CTA 24.1.
  - 32 near-black frames, all on the CTA's dark ground in the same moments as v6, shifted by −5.0 s.
- Tape-stop seen on a spectrogram of the mix (3.8–5.4 s): a clean downward sweep to zero at 5.00 s, then only the K pad until the narrator.
- Music per section (music stem / full mix, LUFS):

  | Section | Music | Full mix |
  |---|---|---|
  | H 0–5.0 | −25.6 | −12.3 |
  | K | −32.9 | −12.4 |
  | N night | −28.2 | −15.8 |
  | G app | −30.8 | −14.2 |
  | G door + desk | −29.6 | −14.8 |
  | P | −21.8 | −12.9 |
  | C | −23.3 | −13.9 |
  | E | −22.6 | −17.5 |

- Voice silences over 0.35 s (vo stem, −40 dB), each covered by picture and SFX:
  - night typing → whip, 1.4 s;
  - "Novi termin" → Dino, 0.9 s (bell + door);
  - inside "Bez pitanja. | Bez poruka.", 0.8 s (the TTS sentence pause; rows pop there);
  - tilt up before "Ti samo šišaš.", 1.1 s (music lift).
- Snapshots (`snaps/v7-hook`, `v7-night`, `v7-hl`, `v7-hl2`, `v7-calm`) were looked at, and these fixes came from them:
  - The Fade + brada outline was lost on the card's own border, so it now sits around the card.
  - The Zakazano outline hugged the full-width block and crowded the card below, so it is now fitted to the text.
  - The rows came 1.3 s after the tilt, so they are faster now.

**Not verified:** sound is measured, not heard:
- whether the 0.38 s tape-stop reads as "the noise stops" or as too short or too long;
- Dino at +16 %;
- the 0.8 s TTS pause inside "Bez pitanja. Bez poruka." (the owner's recording will set it).

The night and the door → counter tilt were checked at about 3–4 fps, not frame by frame. Kenan's nod in the chair shot was seen only on stills.

**Weakest shot:** the door walk-in (16.3–18.8) is shorter now but still a stiff figure sliding in with a bob. He then stands still for about 1.2 s while he finishes his line before walking out.

## Round 5 · 2026-11-29 · owner notes on renders/v5-final.mp4

**Your notes:**
- "U Chairu je cijena već tu": weird pause before the next line and again after it; feels misplaced, tighten.
- The whole video feels weird, like it was made just to show the CTA at the end; the actual story is too short. OK to make the film longer.

**Orchestrator's diagnosis:** the film has a hook and a CTA but no middle. Missing: (1) the cost, i.e. the questions follow him home at night; (2) the payoff in the story, i.e. the client actually walks in already knowing what he booked, with no price talk; (3) a "day goes by calm" beat before "Ti samo šišaš". The voice runs as one continuous thought, no dead pauses.

**Changed:** (v6 → `renders/v6.mp4`, delivery `renders/v6-final.mp4`, 39.51 s; was 28.96)
- A real middle. Hook, release, music, client phone, DM CTA with floating pills and the logo close stay as they were.
- THE COST (7.45–12.4): on "A navečer, opet isto." the shop's lights go out (a 0.3 s dip to night blue, then the night fades up). The frame splits, with the seam at y 760. On top, Kenan sits on the sofa at home (people.js, the mustard shirt from the mirror, a dim warm lamp, the moon, his phone's light on his face, his eyes on the phone). Below, his phone is in his left hand at 22:41 with a generic messenger thread ("Haris · Koliko je fade?"). Banners from Edin ("Koliko brada?") and Tarik ("A za dijete?") drop in on the words. He types "Fade 15 KM" again letter by letter and sends it. Emir's "Koliko je fade?" lands straight away, and he closes his eyes and sighs (head drops, brows lift, shoulders sink, the phone sinks). The cream caption sits on the seam. Room-night ambience runs under it.
- THE FIX is one thought with no dead pauses: "U Chairu su usluge i cijene već na profilu." → "Klijent vidi cijenu i zakaže." → "Tebi stigne termin… i on dođe." The lines start 0.05 s apart, and the measured silences between them are 0.31 s and 0.33 s (target ≤ 0.35). The punch-in lands on "usluge i cijene" with a light 0.8 s pass (no held band). Then the service step comes on "cijenu", "Nastavi" on "zakaže", then "Zakazano". "Novi termin" lands on "termin" and is held 1.2 s before the turn.
  - Deviation from the brief: "Tebi stigne termin" was added so the voice covers "Novi termin" instead of a pause.
- The Raspored "answers" bubble flight is removed. After the release the hook bubbles fade out as the lights go out.
- THE PAYOFF IN THE STORY (19.06–22.6): the shop bell rings (chime ×1.5, one sound) and we turn left to the door. The door swings open on its hinge and Dino walks in toward us. He is the client from the phone: denim, the same skin as the hand, curly hair, a beard. He moves with a bob and sway, and his legs stay behind the foreground counter. He says "Fade i brada, zakazao sam." himself (stand-in Srećko, his mouth opens on the vowels, cream bubble), then walks on out of frame toward the chair. There is no price talk.
- CALM AFTER: we turn back to the chair. Dino sits in the cape now (swapped while off screen; never two Dinos on screen). Kenan in the mirror is calm, nods and smiles, and the clipper starts on "Bez pitanja.". On "Bez poruka." the camera tilts down to the counter. Kenan's phone lies there quietly (top-down, full phone with margin) on Raspored, now "Petak, 9. oktobar" to match Dino's booking, with the "SAD" pill hidden. The four afternoon rows land one by one with a soft pop each, the status clock runs 17:31 → 19:40, a sun patch slides across, and a light pass goes over Dino's row. The shop is warmer when we tilt back up.
- "Ti samo šišaš.": the tilt back lands on a beat (27.22) with the music lift, and "šišaš" + the clipper pass fall on beat 50 (27.78). The CTA follows 0.3 s after the line, as in v5.
- Music (`tools/build.mjs`): a new N section for the night. It is a filtered, softer Dm–Bb groove that never drops out: kick 1+3, brushes, low-pass bass and stabs, the motif low and dark, and a pad. A tom fill and the C–E pickup lead into the drop at the whip. The groove runs from the fix through the door, chair and counter, the payoff is biggest, and the CTA and end are as in v5. `sfx` takes an optional 6th field, the playback rate (used for the bell).
- Copy: `NARACIJA.md` and `config.js vo[]` (new lines v02b, v04b, dino, v05a; v03 and v04 rewritten); `SPEC.md` SHOTS, OBJECTS and QA for v6.

**Built / measured:**
- 39.51 s · −14.0 LUFS · true peak −1.4 dBTP (final file). `npm run check`: 0 errors. Warnings: the night keyboard keys and the hook DM cards sit in the platform bottom safe zone, and the two short pile-up bubbles flag line_unread (texture, as before).
- 1080×1920 H.264 30 fps + AAC 48 kHz stereo, 20.8 MB, moov first (`final.mjs` +faststart).
- Frame-diff audit over 1186 frames:
  - 0 one-frame flashes.
  - The big frame-to-frame changes are all continuous moves: release 6.1, dip 7.7, whip 12.6, punch 13.0, punch-out 14.8, whip back 17.7, banner push 18.0, door turn 19.3, turn to chair 22.9, tilt down 24.8, tilt up 27.5, CTA 29.1.
  - 32 "near-black" frames (mean < 22/255). All of them are the CTA's dark #141414 ground in the moments when it carries little: kicker in 29.3, kicker out before the thread 30.5–30.6, 32.8, and FRIZER clearing before the chair draws 35.9–36.0. These are the same moments as v5, shifted by +0.56 s.
- Contact sheets at 4 fps of every new section (night 7.3–12.6, door + chair + counter 18.5–27.7, banner hold 17.8–20.0) plus key frames of the app part, hook and CTA (`snaps/v6-*`). Fixed from what they showed:
  - The keyboard was up from the start.
  - The phone top was hidden under the caption, so the seam moved to y 760.
  - The phone light and lamp were hard discs; they are soft radial gradients now.
  - A lump-shaped arm was removed.
  - Two Dinos were on screen during the turn back. He now walks out of frame first.
  - The counter clock lost its first digit.
  - The "SAD" pill at 12:00 is hidden in the evening.
  - "Novi termin" was on screen only 0.35 s before the door; the turn now waits for 0.8 s after the pass.
- Voice gaps in the app part (vo stem, silencedetect −40 dB): v03 → v04 0.31 s, v04 → v04b 0.33 s. "Tebi stigne termin… i on dođe" has no internal pause over 0.15 s.
- Music stem per section (after the duck, integrated):

  | Section | Time | Music | Full mix |
  |---|---|---|---|
  | H | 0–6.1 | −25.2 | −12.0 |
  | K | 6.1–7.45 | −33.0 | −12.3 |
  | N night | 7.45–12.4 | −25.2 | −16.4 |
  | G app | 12.4–17.5 | −31.2 | −14.1 |
  | G banner + door | 17.5–22.6 | −26.6 | −14.3 |
  | G chair + counter | 22.6–27.2 | −25.0 | −15.8 |
  | P | 27.2–28.9 | −22.2 | −12.0 |
  | C | 28.9–36.1 | −23.4 | −13.8 |
  | E | 36.1–39.5 | −22.5 | −17.3 LUFS |

  The lowest momentary reading after 1 s is −38.4 LUFS, under Dino's line (−11 dB duck). It never drops to silence at a cut.

**Not verified:** sound is measured, not heard:
- whether the night section reads as "softer but still moving" (its integrated level equals the hook, but it is low-passed and has no claps);
- the bell (the chime pitched ×1.5) as a shop-door bell;
- the stand-in Srećko as Dino ("zakazao sam" in a hr voice);
- the edge-tts "…" in "Tebi stigne termin… i on dođe";
- the soft pops on the counter rows.

Kenan's nod in the mirror is small (7 px) and was seen only on stills. The walk was checked at 4 fps, not frame by frame.

**Weakest shot:** the door walk-in (19.1–22.6). Dino is a stiff standing figure that slides forward with a bob, because the counter hides his legs. It reads as walking at a glance but has no real step. Also, the 1.45 s on the counter after "Bez poruka." (25.9–27.2) has no voice; it is carried by the last row landing and the pass on Dino's row, then the tilt up.

## Round 4 · 2026-11-29 · renders/v5-final.mp4

**Your notes:** "Uz svaku uslugu" at ~0:11: the white highlight is too much; it should be like before, a white span passing left → right just to point at it, not a full held highlight (looked bad).

**Changed:** the home-card band is back to a light 170 px pass, left → right in 0.8 s, clipped to the card radius (no held solid band). Nothing else touched.

**Built / measured:** 28.96 s · −14.0 LUFS · −1.4 dBTP · check 0 errors.

## Round 3 · 2026-11-29 · owner notes on renders/v3.mp4

**Your notes:**
- CTA end: floating pills of people who sent us a message, like before (poziv/komentar stream).
- Music is boring.
- Video still arrives as a stretched square in Telegram (bot sends no width/height; fixed in the bot's telegram_io.py, needs a bot restart).
- Sweat drops, hair etc. must move with the head, never stay fixed on screen.
- Highlights over in-app buttons too sharp: at 0:10 a rectangle band on a rounded button.
- "Fade + brada" name not centred in its pill.
- Gap before and after "Ti samo šišaš" weirdly long.
- Still feels like something is missing / off (maybe the voice).

**Changed:** (v4 → `renders/v4.mp4`, delivery `renders/v4-final.mp4`, 28.97 s)
- CTA: the komentar/poziv stream is back. 24 small pills (avatar + handle + "FRIZER") float up through the whole frame from the send to the logo, at different depths, drifting sideways, behind the big FRIZER. A pill crossing the copy block drops to 18 % while it is behind the words. They clear as the chair draws. The brand close moved ≈ 1.7 s later so the pills get ≈ 2 s on their own.
- Music (`tools/build.mjs`): a real arrangement at 108 BPM in F instead of one loop. There is a 2-bar pluck hook (marimba + saw pick), a pumping bass, off-beat stabs, toms, a crash and open hats. Bar map below.
- Head-parenting: Kenan's sweat drop now lives inside `#kn-head`, with the hair, brows, eyes, mouth and neck. The head shake carries all of them. Mirza's head doesn't move, only his eyes.
- Highlight bands: each band lives in a rounded host (`overflow: hidden` + radius; rows with no radius of their own get 16 px). Top and bottom are feathered with a mask and the ends with the gradient. "Usluge i cijene" (the 0:10 one) is clipped to its card's 22 px radius. The Raspored price pulse now grows leftwards (origin right) so it stays inside its rounded row.
- "Fade + brada": the name + "45 min" block and the "20 KM" price are optically centred on the card's centre line (cap top → sub-line baseline).
- Gaps: v04 → v05 is 1.72 s (was 2.3), filled by the whip back, "Novi termin" and the pull-back. v05 → v06 is 0.46 s (was 1.2). The CTA starts 0.3 s after "šišaš." "šišaš" lands on beat 31 (17.225 s = 31.00 beats).
- Hook: Kenan's tired "Petnaest." (stand-in Goran −8 %, −14 Hz) at 4.35 s gets a mustard bubble over his reflection. His head holds still and his mouth moves on the syllables, with a half-blink. q8 "Koliko je fade?" asks again 0.2 s before he finishes, then q9 and q10 pile on. The last three DMs land with them. The client voices before him are tighter (1.62 → 3.3 s). Narrator stand-in livelier: Vesna +14 %, +3 Hz.

**Built / measured:**
- 28.97 s · −14.0 LUFS · true peak −1.4 dBTP · `npm run check` 0 errors. Warnings: lock-screen DM cards and Raspored rows in the bottom safe zone; "Cijena za bradu?" / "Koliko je fade?!" bubbles 0.67 / 0.37 s (they are pile-up texture).
- 1080×1920 H.264 + AAC 48 kHz stereo, 16.8 MB, moov first. v4 was rendered from the current files (hyperframes render revision = the current hashes of config.js, film.js, timing.js, index.html and mix.wav).
- Frame-diff audit over 869 frames: 0 one-frame flashes, 0 near-black frames. The big frame-to-frame changes are all continuous moves: release 6.10, push 7.5–8.0, whip 10.1–10.6, punch-out 12.2–12.4, whip back 15.1–15.3, notification 15.5, pull-back 16.8–17.1, CTA 18.5.
- Contact sheet of the hook at 8 fps (2.5–6.5 s, mirror crop): the sweat drop, hair and brows move with the shaking head; the head is still during "Petnaest.".
- Full-res crops of every band (answers 8.4 / 8.95, "Usluge i cijene" 11.0 / 11.6, Fade + brada 13.35, Zakazano 14.75, Novi termin 15.95): every band is inside its element's radius, with no hard corners.
- Music bar map (108 BPM, beat 0.556 s, bar 2.22 s):

  | Section | Beats | Time | What plays |
  |---|---|---|---|
  | H · hook / pile-up | 0–10 | 0–6.11 s | Dm–Bb–A, kick 1+3 → four on the floor from beat 4, light claps, 16th shaker, pumping bass, stabs whose filter opens across the hook, the motif teased low, snare build (8ths → 16ths) into the release |
  | K · break | 11–12 | 6.11–7.22 s | "Deseti put danas.": drums out, Bb pad + held bass + 8th shaker, C–E pickup |
  | G · groove | 13–29 | 7.22–16.67 s | Drops on the push: F–Dm–Bb–C, four on the floor, claps, open hats, bass riff, hook lead. Tom fills 9.6–10.15 (whip in) and 14.7–15.26 (whip back). Snare roll on beats 28–29 into the payoff |
  | P · payoff | 30–32 | 16.67–18.33 s | Crash, lead doubled an octave up, keys, snare under the claps, busier bass |
  | C · CTA | 33–45 | 18.33–25.56 s | Crash; same size plus bells answering the hook |
  | E · end | 46+ | 25.56 s → end | Resolves on F: kick + crash, marimba roll, bells with the logo, pad + bass to the end |

- Music stem (after the voice duck), integrated per section: H −25.2 · K −33.1 · G −28.3 / −25.7 / −21.1 (under v03/v04 it sits at −30…−33 momentary, −21…−23 between lines) · P −22.2 (loudest groove, ducked only −4 dB) · C −23.4 (−18…−20 after v07 ends) · E −22.7 LUFS. It never drops to silence at a cut: the lowest momentary reading after 0.5 s is −35 LUFS, in the break and under v07.
- Full mix per section: H −12.3 · K −12.3 · G −15.1 · P −12.4 · C −14.1 · E −17.9 LUFS.

**Not verified:** sound is measured, not heard: whether the pluck hook is catchy rather than busy under the pile-up; whether "Petnaest." (a stand-in Goran pitched down) reads as Kenan, tired, and is audible over q7 / q8; the livelier Vesna; the tom fills against the whip whooshes. The pills' 18 % step-back behind the copy was seen on two stills, not frame by frame.

**Weakest shot:** the break (6.1–7.2): the music stem falls to −33…−35 LUFS under "Deseti put danas.". That is meant, but the music could read as dropping out right after the loudest moment. The CTA groove under v06/v07 also sits low (−28…−31, −11 dB duck), so the "biggest lift" in the CTA is only clearly heard once v07 ends (23.1 s).

## Round 2 · v3 (critic pass) · 2026-11-29 · renders/v3.mp4

**Input:** four critics on v2 (`handoffs/critique-v2.md`: design, readability, pacing, brand-sound).

**Changed:**
- Selling point reads: whip lands on the client's home, the phone punches in ×3.1 on "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM" (row centred, sub-line ≈ 24–25 px at 720p), a full-row band held 1.3 s. v03 is split: "U Chairu je cijena već tu." (Raspored answers) / "Uz svaku uslugu." (lands on the punch-in). Service step shows only the picked "Fade + brada · 20 KM" card.
- Answers: only four bubbles land (Adnan 15, Mirza 20, Senad 12, Dino 20) one at a time on 8th notes; the other six dissolve during the push; the four park small at the left edge (off the prices) while the phone pushes in; never below 40 %; price pulse ×1.95; Raspored clean ≈ 0.8 s before the whip. Fixed a v2 bug: "Adnan" landed on Mirza's price (target lookup now starts from the name).
- Release: on the beat (5.56); all bubbles dim to 42 % / 0.86; client voices + clipper hard-cut (60 ms); v02 +2 dB; big cream "Deseti put danas." caption in its own spot.
- Payoff: Kenan lowers the phone out of frame on the pull-back (no black slab); slow push toward his smile + Mirza; clipper pass on "šišaš"; big cream caption on the cape held to the CTA; music lift lands on the pull-back (beat) and is ducked only −4 dB under the line.
- "Novi termin": the camera pushes onto the banner (≈ 80 % width), then pulls back.
- Ghosting: solid DM cards (no Raspored showing through on the unlock), the lock clock fades as it slides, picker neighbour rows hidden, kicker leaves before the DM thread rises, no shop showing under the kicker.
- CTA: chair mark above "Besplatno"; DM thread 980 px wide (64 px header, 72 px composer, 120 px solid yellow sent bubble); salon cards full opacity, bigger, popping into a band y 1300–1710 (nothing clipped), "Brko Barber"/"kenan.cuts" removed (Kenan's own salon). Brand: the chair starts drawing while the cards are still up — no black frames (blackdetect-style scan: 0 near-black frames).
- Mirror: the reflection now has the raised clipper arm going behind Mirza's head (his phone hand is below the mirror's visible area); glare moved off his face; stronger frown.
- Hook: hero bubble + one DM on screen at frame 0; q1 and q2 heard alone, then ≤ 4 voices at once; no pops on the voices; haptic on every 2nd DM only; music duck −5 dB under the clients.
- Clock 12:10 (matches "SAD" at 12:00 and "Prvi slobodan: danas u 15:30").
- Tooling (`tools/build.mjs`): per-line `duck` (dB) and `cutAt` (cue), sfxLists jitter (5th field).

**Built / measured:**
- 28.76 s · −14.1 LUFS · true peak −1.5 dBTP · `npm run check` 0 errors (warnings: lock-screen DM cards in the bottom safe zone during the hook; "Koliko je fade?!" bubble 0.86 s; chip 1.2 s on screen)
- 1080×1920 H.264 + AAC 48 kHz stereo, 15.8 MB, moov first; frame-diff audit over 863 frames: 0 one-frame flashes, 0 near-black frames
- music stem momentary: hook −23…−26 LUFS (v2 −28…−33); under "Ti samo šišaš." −18…−22 (v2 −26); v02 −16 vs pile-up peak −15 (v2 4 dB under)

**Not fixed (and why):**
- Barber-side price screen ("Šta ti radiš i tvoje cijene"): the answers still land in Raspored rows; rebuilding the landing on the profile-edit screen is a bigger change — next round if the owner agrees it reads as "his schedule".
- No v03 caption: the only places for it are on/over the phone during the app flow (banned); the punch-in + band carries it sound-off, the end card repeats it.
- No camera push on the Raspored price column (would break "full phone with margin"); readability comes from the ×1.95 pulse instead. The client punch-in and the "Novi termin" push do crop the phone on purpose (active row at the frame centre).
- Music is not hard-cut to silence at the release (memory: never drop music at a cut); the release is carried by cutting the voices + clipper and the louder narrator.
- No riser into the release, no "Dino walks in" beat. Length 28.8 s, a bit under the 30–34 s target: cut dead time rather than pad.

**Not verified:** sound is measured, not heard: intelligibility of q1/q2 and the denser pile-up, the 60 ms client cut at the release, the jittered answer pops.

**Weakest shot:** the CTA kicker (19.7–21.2): chair mark + "Besplatno / za tvoj salon" alone on the dark ground for ≈ 1.4 s while v06 plays.

## Round 1 · 2026-11-29 · renders/v1.mp4

**Your notes** (timestamp + what you felt, in your own words; "feels slow at 0:07" is perfect):
- "Aspect ratio a cube": the file is 1080x1920 9:16 (ffprobe, moov first, same as poziv). Telegram's inline preview showed it square.
- Hook: "Koliko je fade? Koliko je brada?" + other services must OVERLAP each other a bit (several voices), urgency + stress.
- CTA: send FRIZER to our DMs and get it free.
- Feels bland, maybe too short, slow paced. Something is missing.

**Changed:** (v2 → `renders/v2.mp4`, 30.1 s)
- Hook: ten client voices talk over each other (edge-tts: Goran, Srećko, Nicholas, Gabrijela, Sophie + pitch/rate variants; starts 0.8 → 0.25 s apart, 0.3–0.6 s+ overlaps, panned L/R, vol 0.85–0.92). Each spoken question pops its own bubble on the voice (hero "Koliko je fade?" first). DMs ("Koliko je fade?", "Brate, koliko brada?"…) stack on Kenan's lock screen and the phone buzzes. Camera pushes in and shakes harder with the pile-up; the narrator's "Deseti put danas." is the hard release (shake stops in 0.32 s).
- Kenan's face is now visible: his reflection in the arch mirror (we stand where he stands). Neutral → frown, brows down, squint, sweat drop, head shake → long blink on the release → smile on "Ti samo šišaš.".
- Push into Kenan's phone: the DM lock slides up into Raspored and every question bubble flies into its real price and pops (Adnan Fade 15 KM, Mirza Fade + brada 20 KM, Senad Klasično 12 KM, Dino Fade + brada 20 KM), one pop sound per landing, white band on each answered row.
- Fix 4: client screens are no longer on Kenan's phone. Whip-pan to the CLIENT's own phone (another room, right hand, darker skin, denim sleeve, terracotta case): home "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM" → service step Fade + brada 20 KM ("vidi") → Nastavi ("zakaže") → "Zakazano" ("dođe") → whip back to Kenan's lock screen: "Novi termin / Dino: Fade + brada, pet 9.10. u 17:30" (matches the booking: Dino, Fade + brada, petak 9. oktobar 17:30).
- Before/after: shop calm, no bubbles, phone asleep, Kenan smiling; the music goes to the full CTA groove on "Ti samo šišaš." (`music.bigAtRowIn`).
- CTA: comment pill replaced by a generic DM thread ("Chairo" header, "Poruka…" composer): FRIZER typed and sent → yellow sent bubble + "Poslano" → big FRIZER with "Pošalji nam" / "u DM" + yellow "besplatno za tvoj salon" chip → logo draw last. VO: "Hoćeš li je za svoj salon?" / "Pošalji nam FRIZER u DM i dobij je besplatno!".
- Tooling: `tools/build.mjs` places a line at `at` (absolute) or with a negative `gap` (overlap), mixes per-line `pan` / `vol`; `tools/tts.py` takes an optional pitch (voice `pitch`). Hook box removed (the bubbles carry the words).

**Built / measured** (filled in by Claude after each build):
- 30.12 s · −14.1 LUFS · true peak −1.1 dBTP (final file) · `npm run check`: 0 errors (warnings: lock-screen DM cards low in the frame during the hook sit in the platform bottom safe zone; "Poslano" 0.2 s line_unread — it stays on screen, the check only sees its fade)
- render: 1080×1920 H.264 + AAC 48 kHz stereo, 16.1 MB, moov at the start (+faststart)
- frame-diff audit over all 904 frames: 0 one-frame flashes; the only big frame-to-frame changes are the push (7.7–7.9), the two whips (10.7–10.9, 15.0–15.2) and the CTA darkening (19.5–19.6), all continuous moves (strips checked by eye)
- voice: stand-ins (edge-tts) for narrator and all clients

**Not verified:** sound is measured, not heard: whether the overlapping client voices read as "stress" rather than mush (levels/pans may need a pass), the Bosnian pronunciation of Srećko/Gabrijela (hr) and Nicholas/Sophie (sr) voices, "di-em" for "DM" in the stand-in narrator, how loud the ten answer pops are in a row, and the music lift on "Ti samo šišaš.".

**Weakest shot:** the client-phone stretch (10.5–14.9): clear, but the hand is Kenan's hand mirrored and the room is plain; "dođe" is only the "Zakazano" screen — there is no shot of Dino actually walking into the shop. Next: a 1 s beat in the calm shop where Dino comes in the door (needs a door + a walking figure from `lib/people.js`).

**Edit points:** client voices/overlaps → `config.js vo[]` (`at`, `pan`, `vol`) and `voices` (rate/pitch); bubble copy + which price answers it → `config.js bubbles`; lock-screen DMs → `config.js dms` / `cues.dms`; answer timing → `cues.answers`; whip timing → `cues.whipIn` / `whipBack`; push copy → `config.js push`; shake strength → `lib/film.js hookCam`; Kenan's expressions → `lib/film.js` "Kenan's face in the mirror"; music lift → `music.bigAtRowIn` / `cues.rowIn`.
