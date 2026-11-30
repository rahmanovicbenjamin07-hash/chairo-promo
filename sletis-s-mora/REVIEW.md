# Chairo — "Sletiš s mora" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## v12 · Phase 7 · 2026-11-30 · renders/v11.mp4 → renders/v12.mp4

**Owner notes on v11:** "this is mostly good its just water waves are too loud and kill the narrator sometimes" (apply together with the real client takes).

**Changed** (v12 = `renders/v12.mp4`):
1. **Real client voices.** q1–q5 are the owner's ElevenLabs v3 takes (`snimak/tts/q1–q5.mp3`, Scribe words → `qN.json`; Scribe hears "otvoreno" for "otvoren", letter match is fine). They are file lines now (`who: "kl"`, no more `standIn`), trimmed to their speech by the build, tempo **×1.1** (`voice.tempo.kl`; atempo, pitch kept). q5's take has ~0.25 s of breath after "bradu" that pushed v02 (and the beat-snapped brand close) one beat later: `to: 2.0` cuts it 0.1 s after the word and q5 starts at hook end + 2.04 s (v11: 2.26). Other offsets unchanged (q1 +0.38, q2 +1.04, q3 +1.42, q4 +1.82). Pile-up 3.72–7.13 s, v02 at 6.63 s (v11 6.57). v6 mix idea kept (q1 lead centre-left, q2/q3 medium L/R, q4/q5 quiet, wide, low-passed). All five ×0.84 (−1.5 dB) after measuring: q1 0.84, q2 0.59, q3 0.52, q4 0.38, q5 0.42.
2. **Quieter sea.** `config.js ambience` 0.55 / 0.45 / 0.55 → **0.3 / 0.25 / 0.3** (−5.3 dB), and the sea now has its own bus in `tools/build.mjs` ducked **−12 dB under every narrator line** (`ambienceDuck`: sidechain envelope from the voice layout, who nar + cta, 0.12 s look-ahead so it is down by her first syllable, 0.08 s attack, 0.45 s release). It only comes back up in the gaps between her lines. New stem `assets/audio/amb.wav` (the ducked sea at mix gain) for measuring.
3. **Shared CTA component.** The film's own CTA and brand close (film.js §6, the `#dark` / `#brand` / `#cta` markup and CSS, `#e-logo`, `endCard`) are replaced by `lib/cta.js` (copied from `_template/`), as in README §4b. The `cta` config is `{ mode: "comment", ask: true, closeLines: ["Termini idu i kad ti odmaraš.", "Chairo zakazuje za tebe."], bpm: 108 }`. The lines come from `ChairoCTA.vo` (`ctaAsk`, `ctaLine`): v07/v08 are dropped, and the takes are byte-identical (md5) and copied to `assets/vo/cta/`. They play at ×1.08 (`tempo.cta`) like the rest of her. Cues come from `ChairoCTA.cues(L, Z.cta, { start: <the beat after "A sedmica već puna."> })`. In `film.js`: `ChairoCTA.mount` + `animate`. The push-card chair icon now uses `ChairoCTA.chairSvg`. SFX renamed to the component cues (`ctaPost` pop, `ctaKeys` key presses, `cta` whoosh, `endWord` chime). Visible differences from v11: the component's sender stream (names drift up across the whole frame and step back behind the copy), the comment pill's caret blink, and the chair drawing 0.25 s after the brand cut (v11: 0.4).
   `tools/build.mjs` merged from the template: loads `lib/cta.js` into the vm before `config.js`, and the `filmEnd` cue sets the film length (`endHold` / `endSeconds` are now 0). Kept from v11: per-line cuts (`tail: "to"`, alignment window), `vol` / `pan` / `lp`, `standIn` (unused now). Also new: `at` / `atAfter` for file lines.
   Also: `data-layout-allow-overlap` on the three "Zakazano" cards. The check flagged a `content_overlap` against a Raspored row that is hidden at that time (16.58 s; the frame shows no overlap).

**Timing:** brand close still on the beat at **30.00 s**, film **33.35 s** (v11 33.45; filmEnd = the component's endUrl + 2.1). CTA dark at 23.33, kicker 23.63, pill 24.77, FRIZER typed 25.61–26.04, sent 26.92, big FRIZER 27.37, chip 27.82. Nothing after the hook moved more than 0.06 s compared with v11.

**Built / measured** (integrated LUFS per window, `vo.wav` / `amb.wav` stems; the narrator window for v02 starts after q5 ends):

| window | voice | sea (ducked) | sea under her | mix |
|---|---|---|---|---|
| hook v01a+b | −18.3 | −45.9 | 27.6 dB | −13.8 |
| **pile-up** q1 → v02 (3.72–6.63) | **−19.7** | −49.8 | — | −14.7 |
| q1 alone (3.72–4.38) | −19.4 | — | — | −14.4 |
| v02 | −19.2 | (no sea: sunset/split) | — | −14.4 |
| v03 | −17.9 | −47.3 | 29.4 dB | −13.1 |
| v04a / b / c | −18.1 / −23.0 / −17.5 | −43.9 / −55.8 / −58.4 | 25.8 / 32.8 / 40.9 dB | −12.9 / −16.1 / −13.0 |
| v05a | −18.0 | — | — | −13.0 |
| v05b (sleep) | −19.2 | −44.0 | 24.8 dB | −14.6 |
| v06a / v06b | −19.4 / −18.1 | −68.7 / — | 49.3 dB | −14.2 / −13.0 |
| ctaAsk / ctaLine | −17.7 / −18.6 | — | — | −12.6 / −13.6 |

- The pile-up is now **at or below her** (−19.7 vs her −17.5…−19.4; only the short "I opet." measures lower). In v11 it was 0.5–1.3 dB above her. The first pass, with the v11 volumes on the real takes, measured −18.2, so all five were lowered ×0.84.
- Sea vs narrator: ≥ **24.8 dB** under her in every line window (target ≥ 15). Momentary (400 ms) check: the loudest sea moment inside each line is still 19.5–55 dB under her median momentary level. In v11 the sea was ~17 dB louder than now during her lines.
- `npm run build` 33.35 s, mix −14.1 LUFS / −1.4 dBTP. `npm run check`: **0 errors**. Warnings are the same class as v11: `line_unread` in the owner-paced clients beat, the 21 px Raspored dates (texture), two low-contrast bubble names, and container overflow infos (`#cc-free` 11 px is the component's kicker).
- Snapshots at 0, 1.5, 2.6 (hook), 4.0, 4.8, 5.6 (pile-up), 10.3 (split), 16.2, 16.58, 16.95 (clients), 18.3 (sleep), 20.2 (shop), 22.5 (Raspored), 24.3, 25.8, 27.7, 29.2 (CTA), 30.6, 32.0, 33.3 (brand): all correct. Strips at 10 fps, 23.0–24.4 s (Raspored → dark → kicker) and 29.7–31.1 s (CTA lifts → chair draws → "Chairo" → line 1): clean, no leftovers.
- `renders/v12-raw.mp4` (13.0 MB) → `renders/v12.mp4` (same re-encode as v11: H.264 High, yuv420p, scale 1080:1920 + setsar 1, 30 fps, AAC 192k, faststart): 33.37 s · 7.0 MB · `h264 High · 1080x1920 · SAR 1:1 · yuv420p · 30/1`. −14.1 LUFS, sample peak −1.4 dB. ffmpeg scene scan (> 0.25): no hard cuts.

**Not verified (nothing heard by a human):** whether ×1.1 keeps the client takes natural, and whether "Kenane, ima li šta u petak?" still reads clearly as the lead over the four others (only measured). Whether q5 sounds clipped at its new cut (0.1 s after "bradu"). Whether the −12 dB duck "pumps" audibly when the sea comes back up between lines (0.45 s release), and whether the sea at 0.3 is now too faint to register as a beach at all: under the music it may be nearly gone. The client takes have Scribe words only; the bubbles still pop on line starts (+0.04), not on words.

**Weakest moment:** the pile-up start. q1 has 0.66 s alone before q2 comes in. With the real takes' slower delivery, q1's "ima li šta u petak" overlaps q2 + q3 more than the stand-in did. If q1 doesn't read: q2 +1.15, or q1 vol back to 1.0 with the others at −1 dB.

**Edit points:** `config.js` `voice.tempo.kl`, q `atAfter` / `to` / `vol` / `pan` / `lp`, `ambience` volumes, `ambienceDuck` (db / attack / release / look), `cta` (mode, closeLines, bpm); `tools/build.mjs` ambience bus + `filmEnd`.

## v11 · Phase 7 · 2026-11-30 · renders/v10.mp4 → renders/v11.mp4

**Change:** the real narrator. The owner generated her lines in ElevenLabs v3 (Katie, prompts in `TTS-PROMPTS.md`); files in `snimak/tts/` (v01, v02, v03, v04, v05a, v05b, v06, v07, v08). Clients q1–q5 are still the edge-tts stand-ins (real takes come later), v6 mix (vol/pan/lp) unchanged.

**Changed** (v11 = `renders/v11.mp4`):
- `config.js` voice → `{ provider: "recording", lines: "snimak/tts/{id}.mp3", tempo: { nar: 1.08 } }`. Word times: `node tools/transcribe.mjs snimak/tts/<id>.mp3` (ElevenLabs Scribe) → `snimak/tts/<id>.json`.
- v01 / v04 / v06 are one take each. The parts keep their ids (v01a/b, v04a/b/c, v06a/b) and are cut inside the take's own pauses, just before the next word's onset (cut points 1.70 / 1.40 + 2.54 / 1.95 s in the file; the pauses sit at −85 dB, so no click), then `join` plays the take straight through: no gap added, no fades at the seams, one shared level. So `L.s("v01b")` = 0.04 s before her "A", `L.s("v04b")` / `L.s("v04c")` = just before each "I".
- v02: the take opens with a 0.75 s [sighs] then ~0.2 s silence; `from: 0.98` skips it (it was dead air before "Pola"). Easy to bring back as an overlap under the pile-up if wanted.
- `tools/build.mjs` (this film only): `line.standIn = true` keeps a line on its TTS stand-in inside recording mode (spoken, cached and laid out as before, same hash → nothing re-spoken); `line.atAfter = [id, s]` starts it s after that line's end (the clients now follow the hook's real length: q1 0.38 s after "zovu", same offsets as v10); `tail: "to"` cuts exactly at `line.to`; word alignment for a part only looks at the words inside its own window (v04b had grabbed the second "I opet").
- Tempo ×1.08 (atempo, pitch kept): at ×1.0 the film was 34.56 s and the hook ended at 3.59 s (v10: 2.74). ×1.08 → hook ends 3.34 s, film 33.45 s. Kept below poziv's ×1.12 so she still sounds natural.
- Re-timed from her real words (all cues are word/line based, nothing hand-typed): "A KLIJENTI" slams at 1.46 (her "A" starts 1.48), "OPET ZOVU." at 2.41 ("opet" 2.44). Clients beat: panels land 15.96 / 16.38 / 16.81 on "Klijenti" 15.92 / "zakažu" 16.34 / "sami" 16.77; line ends 17.26 → wipe 17.38–17.78 (no hold, read-only `hold` 0.25 s); "Ti ne podigneš…" at 17.68. Brand close (beat-snapped) 30.00 s; film 31.78 → **33.45 s**. Music re-synthesized from the new cues.

**Words vs script** (Scribe): all lines match. Spelling differences only: "Ah, klijenti" (a short breathy "A", 0.2 s), "Ćero" for Chairo, "frizeru komentar" (= "frizer u komentar"), "dobije" (= "dobij je"), "puna." / "besplatno." with different end punctuation. Subtitles unchanged (they are the script).

**Built / measured:**
- `npm run build` 33.45 s (≤ 40), mix −14.1 LUFS / −1.4 dBTP. `npm run check`: 0 errors; 4 `line_unread` warnings, all in the owner-paced clients beat (three booking lines + the "Klijenti zakažu sami." box 0.97 s vs 1.05 s floor) — same class as v10, accepted.
- Narrator vs stand-in clients (vo.wav, integrated LUFS per window): her hook −18.3, v02 −19.1, v03–v05 −18.5, v06–v08 −18.8; q1 alone −20.6; the five-voice pile-up −17.8 (+0.5…1.3 dB over her, because five voices sum). In v10 the pile-up was −17.8 against Vesna at −19.8 / −21.4, so the clients jump out less than before. In the mix: hook −13.7, pile-up −13.2, v02 −14.6.
- `renders/v11-raw.mp4` (11.9 MB) → `renders/v11.mp4` (H.264 High, yuv420p, scale 1080:1920 + setsar 1, 30 fps, AAC 192k, faststart): 33.47 s · 6.4 MB · `h264 High · 1080x1920 · SAR 1:1 · yuv420p · 30/1`. −14.2 LUFS, sample peak −1.3 dB, no clipping.
- Snapshots 0, 1.2, 1.5, 2.5 (hook), 10.3 (split), 16.2, 16.95 (clients), 18.4 (sleep), 20.3 (shop), 22.6 (Raspored), 25.9, 28.2 (CTA), 31.6 (brand): all correct. Render strip 5 fps 15.2–17.8 s: black → panels one by one → wipe, no leftovers. ffmpeg scene scan (> 0.25): no hard cuts.

**Not verified:** not listened to at full speed. Whether ×1.08 still sounds like Katie's natural pace; whether the joined parts (v01 / v04 / v06) sound seamless (by construction they are the untouched take). Whether "Ah" is really "A" (by ear). Scribe word times not checked against the waveform beyond the onsets above. Her v3 timbre next to the edge stand-in clients may sound mismatched until the real client takes arrive. The CTA ("Hoćeš li je…" / FRIZER) is only re-timed — a separate CTA component is being built in `_template/`.

**Weakest shot:** the hook is 0.6 s longer than v10 (her "Frizer na moru." has a natural 0.25 s pause before "A klijenti"). If it drags, next: tempo 1.1–1.12 for v01 only (`line.tempo`), or cut the v01 pause shorter (`to` earlier — but then it's no longer the untouched take).

**Edit points:** `config.js` voice.tempo, per-line `from` / `to` / `tail: "to"` / `join`, q `atAfter`; `tools/build.mjs` recording-lines branch (`standIn`, alignment window).

## v10 · Round 8 · 2026-11-30 · renders/v9.mp4 → renders/v10.mp4

**Your note** (on v9): "on \"klijenti zakazu sami\" the scene now has even more wait after she is done talking?? it should be fast paced, like whole scene is unraveling while she talks, and as soon as she is done we go next scene"

**v9 was a misread** of the v8 note: it added a 1.43 s hold after the line. v10 goes the other way: the whole beat happens inside the line, no hold.

**Changed** (v10 = `renders/v10.mp4`):
- Fade to black moved earlier and shorter: it starts during the end of v04c's "I opet." (`dive` = max(last push landed, v04c end − 0.5) = 14.26 s; `diveD` 0.5 → 0.4 s), fully black at 14.66 s, so the first panel is not waiting for it.
- Panels faster and punchier: `panelD` 0.5 → 0.32 s, ease power3.out → power4.out; one panel per word (`cards` = word − panelD + 0.04, ≥ 0.34 s apart), so each lands ~0.04 s after its word starts. "Zakazano" pops 0.02 s after each landing (`ticks`), pop 0.36 → 0.30 s (back.out). Separator lines 0.12 s.
- No hold: the wipe to the sleep shot starts at line end + 0.12 s (`sleep` = 16.51 s, now from v05a's end, not v05b's start), `sleepD` 0.62 → 0.4 s (sine.inOut). v05b `gap` 1.8 → 0.42 s, so "Ti ne podigneš ni slušalicu." starts at 16.81 s, 0.1 s before the wipe finishes; its subtitle waits for the wipe to clear the band (`capSleep` = sleep + 0.6·sleepD = 16.75 s).
- `hold` is now read-only = 0.39 s (last pop settled → wipe start), filled by the 1 → 1.035 drift and head tilts — no static frame.
- Everything after shifts −1.38 s via cues; brand close (beat-snapped) 30.00 → 28.33 s; film 33.45 → 31.78 s.

| word (v05a) | word starts | panel slides | panel lands | "Zakazano" pop (settled) |
|---|---|---|---|---|
| Klijenti → Mirza | 14.94 | 14.66 | 14.98 | 15.00 (15.30) |
| zakažu → Adnan | 15.31 | 15.03 | 15.35 | 15.37 (15.67) |
| sami → Dino | 15.76 | 15.48 | 15.80 | 15.82 (16.12) |

"sami" ends ~16.27, line end 16.39 → wipe 16.51–16.91.

**Built / measured:**
- `npm run build` 31.78 s (≤ 40), mix −14.1 LUFS / −1.5 dBTP. `npm run check`: 0 errors; 3 `line_unread` warnings on the "Zakazano" booking lines (1.46 / 1.10 / 0.63 s on screen vs 1.7–1.95 s floor) — accepted: the owner asked for this pace; the name + "Zakazano" read, the date line is texture.
- `renders/v10-raw.mp4` (12.3 MB) → `renders/v10.mp4` (same re-encode as Round 2): 31.80 s · 4.9 MB · `h264 High · 1080x1920 · SAR 1:1 · yuv420p · 30/1` · AAC · faststart. −14.2 LUFS, peak −1.4 dB.
- Frames: 10 fps 14.2–17.2 s, every frame 14.60–15.13 s and 16.45–16.98 s, plus a 30 fps strip 13.5–18.5 s. The black is up before Mirza enters; each panel slides in fully within ~0.15 s (power4.out) and its pop follows; Dino's pop is settled by 15.9; the wipe rises bottom → top over 12 frames with no leftovers; subtitle appears only on the beach. ffmpeg scene scan (> 0.25): no hard cuts.

**Not verified:** not watched/heard at full speed. With power4.out each panel is visually ~90 % in about 0.12 s before its nominal landing, so it may read as arriving just before its word rather than on it. Whether 0.32 s slides with three pops in 1.2 s feel snappy or busy. Word times are the TTS alignment, not checked against the waveform. Music not listened to at the new brand time (28.33 s).

**Weakest shot:** the 0.39 s between Dino's pop settling and the wipe (16.12–16.51): only drift + tilts while she finishes "sami."; if it still feels like waiting, next: start the wipe at line end (sleep = L.e − 0.05) or drop v05b gap to 0.3.

**Edit points:** `config.js` cues `dive` / `diveD`, `panelD`, `cards` (word − panelD + 0.04, 0.34 spacing), `ticks` (+0.02), `sleep` (line end + 0.12) / `sleepD`, `capSleep`; vo `v05b.gap`; film.js section 3 (slide ease, pop duration, `#M` drift, wipe).

## v9 · Round 7 · 2026-11-30 · renders/v8.mp4 → renders/v9.mp4

**Your note** (on v8): "\"Klijenti zakazu sami\" as she is saying that the scenes pop in, she finishes sentence new scene"

**Changed** (v9 = `renders/v9.mp4`):
- The 3-panel clients beat now breathes. Panels still slide in one per beat (Mirza 14.72, Adnan 15.22, Dino 15.72 s; land 0.5 s later) and the "Zakazano" pops land at 15.28 / 15.78 / 16.28 s, i.e. with "Klijenti" / "zakažu" / just after "sami" (v8: 15.28 / 15.88 / 16.48). Cues now come from the words (`L.w("v05a", …) − 0.38`, ≥ 0.5 s apart, never before the black has faded up), so the last pop lands as she finishes the sentence instead of after it.
- Hold: all three panels sit together for 1.43 s after the last pop has landed (16.64 → 18.07 s; v8: ~0.5 s). Not static: the whole 3-panel frame drifts 1 → 1.035 (one sine.inOut move from the first slide to the end of the wipe) and the three heads keep tilting (repeat count now derived so they tilt through the hold). New cue `hold` (read-only, measured) in config.js.
- Transition out: the black-up wipe to the sleep shot starts only after the hold and is softer/longer (new cue `sleepD` 0.62 s, sine.inOut; v8 0.42 s power3.inOut). The hat drop follows the wipe (`hat = sleep + sleepD + 0.03`); the "Ti ne podigneš ni slušalicu." subtitle appears at `sleep + 0.3`, once the wipe has passed its band (y 1400) — 1.55 s on screen.
- Time comes from `vo[]`: v05b gap 1.1 → 1.8 s. Everything after shifts +0.70 s via cues; the beat-snapped brand close moves 28.89 → 30.00 s. Music is synthesized from the cues (lift/row/CTA/brand), so it follows.
- "Zakazano" detail line 25 → 28 px (check's type floor; it is on screen longer now).

**Built / measured:**
- `npm run build` 33.45 s (≤ 40), mix −14.1 LUFS / −1.5 dBTP. `npm run check`: 0 errors (carried safe-zone / negative z-index warnings only; the v8-era `line_unread` on the Dino card and the sleep subtitle are gone).
- `renders/v9-raw.mp4` (13.2 MB) → `renders/v9.mp4` (same re-encode as Round 2): 33.47 s · 8.2 MB · `h264 High · 1080x1920 · SAR 1:1 · yuv420p · 30/1` · AAC · faststart. −14.2 LUFS, peak −1.3 dB.
- Snapshots at 14.6, 15.0, 15.35, 15.6, 15.85, 16.1, 16.4, 16.8, 17.3, 17.9, 18.2, 18.45, 18.8, 19.5 s; render strip every frame 17.85–18.85 s and 5 fps over 14.5–18.9 s: panels and pops arrive one at a time, all three cards fully readable 16.6–18.07 s, the wipe rises smoothly bottom → top with no leftovers, subtitle only on the beach. ffmpeg scene scan (>0.25): no hard cuts.

**Not verified:** not watched/heard at full speed. Whether 1.43 s reads as "a moment" or as a stall; whether the 3.5 % drift is visible enough to feel alive (frame by frame it is subtle). The pop for Dino lands ~0.1 s after "sami" ends rather than on the word. Music not listened to at the new brand time.

**Weakest shot:** the hold itself (16.6–18.07 s): only head tilts + a slow drift; if it feels static, next: add a tiny phone-glow or one blink per client, or trim gap 1.8 → 1.6.

**Edit points:** `config.js` v05b `gap` (hold length), cues `cards` (word offsets −0.38 / 0.5 spacing), `sleepD`, `capSleep`, `hat`; film.js section 3 (`#M` drift, head-tilt `reps`, wipe).

## v8 · Round 6 · 2026-11-30 · renders/v7.mp4 → renders/v8.mp4

**Your notes** (on v7): "at 00:09 i liked the zoom into phone to see notifications coming in and towel in bg, we dont need it popping out like this - also this phone render looks like it has multiple borders looks weird"

**Changed** (v8 = `renders/v8.mp4`):
- Note 1 · The v4 crane is back, without a roll (11.06–12.06 s, `cues.grow / growD`, unchanged timing). From the split, one eased camera move (power2.inOut, 1.0 s): the top half takes the frame, the camera (`#Rs`, origin 0 0) pushes down onto the phone to 1.9× on screen at (540, 1000), and the towel's ground plane flattens to the lens (`#rtowel` rotationX 63° → 0, towel turn −4° → 0). It ends top-down: the phone lies on the towel with red/cream stripes standing straight around it. The lounger + Kenan slide out to the left (`#r-svg2` x −300, parallax like v4). The phone never leaves the towel: no lift, no blur, no dim (the v6/v7 `#rbg` blur and `#rdim` tweens are gone). It stays the same flat drawing the whole way (never skewed). It straightens on the towel (−78° → 0, sine.inOut) in the first 65 % of the move while it is still small, so the close part is a plain push. Contact shadow softens to a 16 px flat offset, glow to 0.2. The "Novi termin" pushes (copy unchanged) stack on it on v04a/b/c with the same device bump.
- Note 1 · Fade to the clients (v05a): the camera (not the phone) drifts 5 % closer while the black fades up, so the towel stays under the phone.
- Note 1 · Towel stripes 170 → 125 px so the top-down frame shows a red stripe under the phone and cream on both sides (at 170 px it was just two colour blocks). The wide shots get a few more, thinner stripes.
- Note 2 · Phone body: the "multiple borders" were the 9 px lighter inner rim (`#44444C`) on the dark body, the dark band between it and the screen, and the white highlight strip down the left side. Now `.fbody` is ONE dark bezel (`#1E1E21`) with a 2 px subtle outer edge (`#3A3A3F`); no inner rim, no strip. The Raspored phone (21 s) was the full titanium iPhone (rim gradient + outline + bezel + ring); it now uses the same single-bezel body (`bare` iPhone + `.fbody` + `.fisl`), so both big phones are the same simple device. Proportions 390:844 + 18 px bezel, unchanged scale (1.9×).
- Voice, script, timing, mix: unchanged (rebuild = same cues, 32.34 s).

**Built / measured:**
- `npm run build` 32.34 s, mix −14.1 LUFS / −1.5 dBTP. `npm run check`: 0 errors (carried safe-zone / z-index / line-unread notices only).
- `renders/v8-raw.mp4` (11.9 MB) → `renders/v8.mp4` (same re-encode as Round 2): 32.37 s · 7.5 MB · `h264 High · 1080x1920 · SAR 1:1 · yuv420p · 30/1` · AAC · faststart. −14.2 LUFS, peak −1.4 dB.
- Snapshots: 0, 10.9, 11.2–12.3 (every 0.2 s), 13.9, 14.5, 17.6, 21.5 s. Render strips: every frame 10.95–12.35 s, 5 fps over 8.5–15.1 s. The phone keeps 390:844 in every frame, no roll, no snap, the towel is under the phone the whole way, no 1-frame leftovers. Full-size crop at 13.9 s: one bezel, one subtle edge. ffmpeg scene scan (>0.25): no hard cuts.

**Not verified:** not watched at full speed. The 1.9/0.14 = 13.6× push is far past the house "≤ 1.2× push" rule; kept because the owner asked for this exact move. The phone's 78° straightening happens while small and during the towel flattening; frame by frame it reads as the view settling, but in real time it may still read as the phone turning by itself.

**Weakest shot:** the first half of the crane (11.06–11.5 s): the stressed-Kenan half slides off the bottom while the phone straightens and the beach tilts away, three things at once. If it feels busy, next: rotate the phone less (lay it at ~−40° in the wide shots so the turn halves) or start the S slide-off 0.2 s earlier.

**Edit points:** crane → film.js section 2 (`ZS / ZX / ZY` from `BIG / BX / BY`, `c.grow / growD`; straightening `gd * 0.65`; lounger parallax `#r-svg2` x); resets at `s0` in section 3. Phone body → `index.html .fbody`; stripe width → `#towel` gradient; Raspored phone → film.js `#rp-host`.

## v7 · 2026-11-30 · renders/v6.mp4 → renders/v7.mp4 (internal check, before the owner saw v6)

**Note** (orchestrator, v6 at 3.25 s): the dissolve showed two half-transparent Kenans (lying + sitting) plus a ghosted lounger/towel, which reads as a glitch. Never cross-fade the two Kenans over each other.

**Changed:**
- The beach no longer fades at all. Relaxed Kenan, his lounger, the towel and the towel phone are now one character layer (`#r-fig` + `#rtw` + `#rphone`). Stressed Kenan and his lounger are `#s-fig`. The umbrella and beach stay outside both layers.
- Swap, in sequence: the relaxed layer fades out with a 14 px sink (3.12–3.30 s, 0.18 s, power2.in). Then R is hidden and S is shown, which is invisible because S's beach and umbrella are the same drawing under the same push. Then stressed Kenan fades and pops in from 0.96 (3.30–3.55 s, 0.25 s, power2.out). The first bubble ("Kenane, ima li šta u petak?") lands at 3.40 s, as he appears.
- The gentle push (1 → 1.1) is unchanged. Cues: `xfade` (swap start), `outD` 0.18, `inD` 0.25.

**Measured:** build 32.34 s; check 0 errors, 0 warnings. `renders/v7-raw.mp4` → `renders/v7.mp4` (same re-encode): 32.37 s · 7.7 MB · −14.2 LUFS / −1.4 dBTP. Every frame 2.8–3.8 s (30 fps strip): the two figures never appear together. Kenan fades to ~30 % at 3.27 s, then 1–2 frames show the empty beach (the new figure under ~5 %), then stressed Kenan fades in. The background is solid throughout. Scene scan (>0.2): no cuts.

**Not verified:** not watched at full speed. The ~1–2 frames of empty beach between the two figures could read as a blink; if so, overlap the fades by one frame (both still under 10 %).

**Edit points:** `config.js cues` `xfade / outD / inD`; layers `#r-fig` / `#s-fig` (film.js R and S sections); swap tweens in film.js section 0 (out) and section 1 (in).

## v6 · Round 5 · 2026-11-30 · renders/v5.mp4 → renders/v6.mp4

**Your notes** (on v5):
1. "what the fuck is this animation zoom into phone on scene 1, it is so bad, like it goes in and then snaps and something i get so lost and overwhelmed and see its bad" (the hook → pile-up move, ~2.8–3.8 s: push into the towel phone with a 78° camera roll, match cut, pull out at stressed Kenan's ear).
2. "the second scene ... weird the overlaps ... they should be in different volumes, like some louder, some quieter, not all the same" (client voices q1–q5, ~3.1–6.5 s).

**Changed** (v6 = `renders/v6.mp4`):
- Note 1 · Hook → pile-up: the roll, the zoom into the phone and the match cut are gone. After the type lifts (2.82 s), the camera makes one slow push toward Kenan (scale 1 → 1.1 over 2.2 s, sine.inOut, about 420/1100). The phone keeps glowing on the towel. Kenan lifts his head and pushes his sunglasses up (0.4–0.5 s). Then the same beach dissolves softly (2.97–3.52 s, 0.55 s) into him sitting up with the phone at his ear. The stressed scene now uses R's umbrella spot, so sky, sea, sand and umbrella stay in place through the dissolve. Only Kenan, the lounger and the towel change. The push is shared by both layers and keeps going through the dissolve. It eases back to 1 inside the split move (8.57 s). The first bubble waits for the dissolve (3.32 s). The other bubbles moved in from the edges (x 120 / 470) so they stay clear at 1.1×. The match whoosh is removed.
- Note 1 (same technique, not commented yet) · Crane at v04 (11.06 s): no crane, no roll. The top half grows to full frame while the towel phone lifts off the towel, turns upright (an object turn, not the camera) and grows to 1.9× at the centre (540/1000) in one 1.0 s power2.inOut move. Its shadow and glow fade. The beach stays put and softly blurs (0–9 px) and darkens (0–55 %) behind it. The pushes stack on it exactly as before (same on-screen size). The bump on each push is now on the phone frame (`#rptilt`).
- Note 1 · Dive at v05a (14.34 s): no dive into the screen. The phone drifts 5 % closer while the black fades up over it (0.5 s, sine.inOut). Then the 3-panel clients slide in as in v5, 0.08 s later.
- Note 2 · Client voice mix (`config.js vo[]`, carries over to the ElevenLabs files): q1 "Kenane, ima li šta u petak?" is the lead: vol 1.0, pan −0.1. q2 0.7 (−3.1 dB), pan +0.4, starts 3.78 (was 3.62) so q1's first words are heard alone. q3 0.62 (−4.2 dB), pan −0.45. q4 0.45 (−6.9 dB), pan +0.8, low-pass 2.8 kHz. q5 0.5 (−6.0 dB), pan −0.75, low-pass 3.2 kHz. New `lp` field in `tools/build.mjs`: a one-pole low-pass per line (Hz), so the far voices are also duller. Overlaps are kept; v02 still enters at 5.97 s.
- README §5 (+ `_template/README.md`): new "Transitions" rule and a sound rule for overlapping voices.

**Built / measured:**
- `npm run build`: 32.34 s (same length), mix −14.1 LUFS / −1.5 dBTP. `npm run check`: 0 errors, 0 warnings.
- `renders/v6-raw.mp4` (HyperFrames render, 11.7 MB) → `renders/v6.mp4` delivery re-encode (same ffmpeg line as Round 2): 32.37 s · 7.8 MB · `h264 High · 1080x1920 · SAR 1:1 · yuv420p · 30/1` · AAC · faststart. Loudness −14.2 LUFS, true peak −1.5 dBTP.
- Snapshots looked at: 2.6, 2.95, 3.15, 3.3, 3.6, 4.5, 8.8, 10.9, 11.3, 11.6, 12.2, 14.0, 14.5, 14.8, 17.4 s. Frame strips from the render: 2.5–6.0 s (10 fps) and 10.5–16.0 s (7.5 fps). No roll, no snap, no 1-frame leftovers. The phone keeps correct proportions in every frame. The sleep shot (17.4 s) is reset correctly: small phone on the towel, no blur/dim. ffmpeg scene scan (>0.25): no hard cuts anywhere (v5 had one at 3.2 s).

**Not verified:** sound is measured, not heard. Whether q1 is clearly understandable over q2–q5 with the edge stand-ins, and whether the low-pass on q4/q5 sounds "further away" rather than muffled. The real ElevenLabs takes will have different loudness per line. build.mjs levels each line to the same RMS before `vol`, so the ratios should carry over. No one has watched the dissolve at full speed. For ~0.3 s it shows both Kenans half-transparent (lying + sitting). That is a plain cross-dissolve, but it is a double exposure.

**Weakest shot:** the dissolve 2.97–3.52 s. It is calm and stays in the same place, but it is not the preferred "he sits up and picks the phone up" in one drawing. R's lying Kenan and S's sitting Kenan are different rigs (arms behind the head vs. phone at ear), and his phone lies at his feet, out of reach. A true continuous action needs a new sit-up rig for R. If the ghosting bothers you, the next step is to shorten the overlap with a dip (R → 85 % → S) or to build that rig. Second: the phone's 78° turn while it grows (11.1–12.0 s) is an object turning, not the camera. It reads fine frame by frame, but it is the busiest move left.

**Edit points:**
- Hook push → `config.js cues` `camIn / camD`; strength + aim → `lib/film.js` `PUSH_K` (1.1) / `PUSH_O`. Dissolve → `cues.xfade / xfadeD`. Kenan wakes → `cues.wake` (`#kr-hg` rotation, `#kr-gl` lift in film.js section 0).
- Phone lift/grow → `cues.grow / growD`; size + spot → `BIG / BX / BY`; blur + dim → `#rbg` filter / `#rdim` opacity (film.js section 2, CSS in index.html).
- Fade to the clients → `cues.dive / diveD`.
- Client voices → `config.js vo[]` q1–q5: `at`, `vol`, `pan`, `lp` (Hz, optional).

## v5 · Round 4 · 2026-11-30 · renders/v4.mp4 → renders/v5.mp4

**Your notes** (on v4):
1. "at 00:19 the hat is glitching through guys head"
2. "phone on towel still looks stretched and just plain bad, make it smaller or something simpler, so it looks nicer in the scene"
3. The owner will record the final voices in ElevenLabs v3; the prompts are in `TTS-PROMPTS.md`.

**Changed** (v5 = `renders/v5.mp4`):
- Note 1 · Cause (frames 17.8–18.3 s of v4): the hat faded in (opacity 0 → 1 over its whole 0.5 s drop), so for ~15 frames a half-transparent hat slid down over the hair and glasses with the head showing through it. It then landed as a thin disc tilted −24° across the middle of the face with the quiff sticking out above the brim, so it still read as a brim stuck through the head up to the shop wipe (~19.2 s). Fix: the hat is now drawn inside Kenan's head group (`#kr-hat` in `faceX` extra, head-local coords), so it can't drift off the head. The crown is wider and taller than the quiff and covers all of the hair. The brim covers the eyes, glasses and ears. Nose, smile and beard stay visible, so it reads as a hat pulled down over his eyes. The hat is fully opaque within 0.1 s while it is still ~200 px above the hair. It then drops in one eased move (power2.in, 0.46 s, −14° → −5°) and settles with a small squash (back.out). The glasses hide once it covers them.
- Note 2 · The towel phone has left the 3D tilt, which caused the skew/stretch (in v4 it was a parallelogram). It is now a plain flat 2D phone with correct 390:844 proportions: dark body, a lighter rim, one highlight strip, an island and a flat contact shadow. It is never squashed or skewed. It is smaller (scale 0.3 → 0.14: ~125 × 60 px, about the width of Kenan's head). It lies across the towel (landscape, −78°) just past his feet, the flat-illustration way to draw a phone lying down. Only the towel and the screen glow stay in the tilted ground plane (the glow's perspective matches the towel's).
- Note 2 · Camera: the close shots now roll the camera instead of turning the phone. `cam()` in `lib/film.js` bakes `#Rs` (x, y, scale, rotation) so the phone travels in a straight eased line while the camera rolls +78°. Match move (2.84 s): push + roll, so the phone comes up upright and fills the frame at the cut to stressed Kenan's ear. The lift is a small scale-up of the phone while its contact shadow slides away and fades. Crane (11.06 s): split top → top-down with the roll; the phone lands upright at 1.9× (same on-screen size as v4, so the "Novi termin" pushes read the same, copy verbatim). The dive keeps the roll. The towel (`#rtw`) keeps its own scale `TW` 0.3, so it looks exactly as in v4. Vibration arcs moved to the new phone; the buzz shake is scaled up so it still reads at the small size.
- Script, voice, timing: unchanged (no rebuild needed; `timing.js` / `mix.wav` as v4).

**Built / measured:**
- `renders/v5-raw.mp4` (HyperFrames render, 11.5 MB) → `renders/v5.mp4` delivery re-encode (same ffmpeg line as Round 2): 32.37 s · 7.7 MB · ffprobe `h264 High · 1080x1920 · SAR 1:1 · yuv420p · 30/1` · AAC 48 kHz 194 kb/s · faststart. Loudness −14.2 LUFS, true peak −1.4 dBTP (= v4).
- check: 0 errors (warnings as v4: safe-zone / z-index notices).
- Snapshots looked at: 0, 1.5, 2.9, 3.05, 9.5, 10.9, 11.5, 12.2, 14.0, 17.9, 18.3, 18.6 s.
- Frame audit (render, every frame at 30 fps): 17.0–20.5 s (wipe to the beach → hat drop → zzz/buzz → shop wipe → walk). The hat is opaque before it touches the head, nothing shows through it, and no hair sticks out above it after it lands. No 1-frame leftovers or flashes. Also every frame of 2.6–3.8 s (match move), 10.9–12.3 s (crane + roll) and 13.9–14.8 s (dive): smooth, no skewed phone in any frame. ffmpeg scene scan (>0.25): only 3.2 s (the intended match cut).

**Not verified:** sound unchanged and not re-heard. Whether the camera roll on the crane (78° over 1.0 s) feels natural at full speed: it reads well frame by frame, but no one has watched it in real time. The phone is small in the wide shots, so the lit screen reads as "a lit phone", not as text. That is intended: the readable copies are the floats in the split and the top-down push.

**Weakest shot:** the match move (2.84–3.2 s) now rolls the whole beach 78° in 0.36 s. It is fast and power2.in, so it reads as a whip, but if it feels dizzy, the next step is to roll only part of the way (e.g. ROLL·0.5 on the match, the phone itself turning the rest). Second: the zzz still overlap the umbrella pole a little.

**Edit points:**
- Hat look → `lib/film.js` R section `hat` (`#kr-hat` / `#kr-hat-i`, head-local coords); drop → section 3 (`c.hat`, y −360 → 0, settle).
- Phone size / angle → `PH` / `YAW` (film.js towel phone section); towel scale → `TW`; phone spot → `#rphone, #rtw` in `index.html` + `PX/PY`; body → `.fbody`; shadow → `#rpsh` (offset y 46); arcs → `#r-vib`.
- Camera → `cam()` / `camAt()` / `ROLL`; scales `ZS`, `MS`, `ZS2`.

## Round 3 · 2026-11-29 · renders/v3.mp4 → renders/v4.mp4

**Your notes** (on v3):
1. First scene (hook 0–2.8 s and every later beach shot with relaxed Kenan + towel: the split's top half, the "Novi termin / I opet" towel shots, "Ti ne podigneš ni slušalicu"): the striped TOWEL must lie UNDER THE SEAT (spread on the lounger under Kenan, or on the sand under/beside the lounger as part of his spot), not off to the side as a separate block. The PHONE "looks like a real bad image pasted onto the canvas": draw it in the flat illustrated style (outline weight, palette, simple shading of the people/umbrella), sitting naturally (on the towel next to him, a side table or the sand by his hand), soft flat contact shadow, perspective matching the scene, a light clean screen glow when it rings. No photoreal bevels, no hard drop shadow. Keep the screen readable on the push-ins (the frame scales, not its content). Keep it lying flat.
2. "Klijenti zakažu sami" (≈14.4–18 s): rebuild after `source/photo-143.jpg`: a VERTICAL 3-PANEL SPLIT (top Mirza at the café table, middle Adnan on the bus with one hand on the yellow pole, bottom Dino on the couch), each holding his phone naturally in ONE hand (back of the phone toward us is fine). Panels slide in one after another (top → middle → bottom) with the voice; a small dark "Zakazano" card pops next to each client (circle icon + "Zakazano" + booking line). Subtitle may sit in the dark box at the centre. All three stay together at the end, then a smooth move to "Ti ne podigneš ni slušalicu." Reuse the café/bus/couch art. Last "Zakazano" readable ≥ 0.6 s.
3. Add `source/photo-143.jpg` to memory.md's Chairo asset map.

**Changed** (v4 = `renders/v4.mp4`):
- Note 1 · Towel: now a big striped beach towel spread on the sand UNDER the lounger — the umbrella and the lounger stand on it, it runs from off-frame left to just past the phone. It is its own layer (`#rtw`) between the beach (`#r-svg`) and the umbrella/lounger/Kenan (`#r-svg2`), tilted in the same ground plane as the phone; stripes now run across the towel. Ground plane flatter (tilt 57° → 63°) and gentler perspective (2600 → 4200) to match the scene's low eye line.
- Note 1 · Phone: drawn flat, like stressed Kenan's ear phone: one dark body (#26262B), a lighter rim tone, one soft highlight strip, a flat island; no titanium rim, bevel, glare or blurred drop shadow (iPhone frame in `bare` mode + `.fbody`). Contact shadow = a flat, low-opacity rounded shape (like the umbrella's shade), slightly offset in the towel plane. A soft cream glow lies on the towel while the screen is lit and pulses with each buzz (hook, sleep). Smaller (scale 0.385 → 0.3) so it reads as a phone next to a man; lies flat by the lounger's foot end (moved to 860/1250 so his feet don't touch it). All camera moves are derived from its scale, so the top-down push still lands the phone at 1.9× (lock screen + pushes readable, the device scales, not the content).
- Note 1 · Camera moves: on the match push (2.84 s) and the crane over the towel (11.06 s) the lounger + Kenan layer slides out to the left (parallax above the ground plane) so his feet never sit next to the phone in the close shots; reset for the split and the sleep shot.
- Note 2 · `#M` rebuilt as three stacked 1080×640 panels (mockup layout): Mirza at the café table (striped wall, window on the city, pendant lamp, his left arm on the table by the cup), Adnan standing on the bus (two windows, straps, seat backs; LEFT hand up on the yellow pole: fist with fingers wrapped round its front, thumb over the top), Dino on the couch (picture, plant, cushion). Each holds the phone in his RIGHT hand (viewer's left), back of the phone to us (camera bump): heel of the palm + thenar on our-left edge, four fingers across the back with the tips at our right edge (index top, pinky lowest + shortest), wrist + sleeve down to the elbow (on the table for Mirza). Panels slide into their slots top (from the right) → middle (from the left) → bottom (from the right), 0.5 s power3.out each, 0.6 s apart; a dark seam line fades in between neighbours. A "Zakazano" card (cream check circle, "Zakazano", booking line) pops 0.06 s after each panel lands with a small hand nudge + the pop: "Fade, pet 23.10. u 17:00" (Mirza), "Fade + brada, sub 24.10. u 10:30" (Adnan), "Fade, sub 24.10. u 11:30" (Dino) — same bookings as the pushes. The subtitle "Klijenti zakažu sami." sits in the dark box on the middle panel (y 1150) from 14.94 s. All three hold together, then the existing wipe up to the beach.
- Note 2 · timing: `v05b.gap` 1.65 → 1.1 s. Panels at 14.64 / 15.24 / 15.84, "Zakazano" at 15.20 / 15.80 / 16.40, wipe at 17.37 → the last card reads 0.97 s, all three together ~0.97 s. Everything after moves −0.55 s; the film stays 32.34 s (the brand close snaps to the same bar).
- Note 3 · memory.md Chairo asset map: added `sletis-s-mora/source/photo-143.jpg`.
- Copy: `config.js cards` is now `[name, booking line]`; SPEC.md / NARACIJA.md updated. Old full-screen panel code (`SCENE_BG`, `panelBody/Arms/Thumbs`, `TABLE`, `.fph`) removed; new `M_ART`, `mBody`, `mPhone` in `lib/film.js`, `.pan/.zn/#mcap/.mseam` in `index.html`.

**Built / measured:**
- `renders/v4.mp4`: 32.37 s · 7.6 MB · ffprobe `h264 High · 1080x1920 · SAR 1:1 · DAR 9:16 · yuv420p · 30/1` · AAC 48 kHz stereo 194 kb/s · faststart. Raw render `renders/v4-raw.mp4` 11.2 MB.
- Loudness v4.mp4: −14.2 LUFS integrated, true peak −1.4 dBTP (mix.wav −14.1 / −1.4).
- check: 0 errors. Warnings: the carried safe-zone/z-index notices, plus new ones on the Zakazano cards (right edge near the TikTok/Reels rail at 50–56 px inset; "on screen under the reading floor" for the 2nd/3rd card body lines — they actually hold 1.5 s / 0.97 s before the wipe).
- Frame audit (render, 30 fps, every frame): 0–3.6 s (hook, buzz + glow, match push with the parallax, pull-out at stressed Kenan), 10.9–12.3 s (split → crane over the towel → top-down), 14.2–17.8 s (dive → three panels → hold → wipe to the beach, asleep): no 1-frame leftovers, no ghosting, no look switch (the phone keeps the same flat drawing from the hook through the top-down push and the sleep shot), heads/face parts move as one, hands hold the phones with fingers over the back. ffmpeg scene scan (>0.25): no hard jumps.

**Not verified:** sound is measured, not heard (no new sounds; the pop per "Zakazano" is the `ticks` list, retimed). Studio backward scrubbing may still show stale scenes (as before).

**Weakest shot:** while the 3-panel split fills, the empty slots are black for ~0.6 / 1.2 s (the mockup's order: each slides in to its slot); the subtitle box first sits on the empty middle slot for ~0.3 s before Adnan's panel slides under it. If that reads as "cards on black", next: start the middle and bottom slots on a dimmed still of their scene, or show the subtitle only once the middle panel has landed (`c.mcap`). Second: the Zakazano cards sit close to the right-edge UI rail on TikTok/Reels; and the hands are simple flat shapes (palm heel + four finger capsules), readable but not detailed.

**Edit points:**
- Towel size/position → `lib/film.js` towel phone section (`u0/u1/v0/v1`, `TYAW`); towel look → `index.html #towel`. Ground tilt / perspective / phone size → `TILT / PERSP / PH`; phone spot → `#rphone, #rtw` left/top in `index.html` + `PX/PY` in film.js. Flat phone body → `.fbody`; contact shadow → `#rpsh`; glow → `#rpglow` (+ its opacity tweens in the hook / sleep sections). Parallax of the lounger layer → `#r-svg2` x tweens (match + grow).
- 3-panel art → `lib/film.js M_ART[i]`, `mBody`, `mPhone` (hand + phone), `M_LOOK`; card positions → `ZPOS`; card look → `index.html .zn`; subtitle → `#mcap` (text = vo v05a).
- 3-panel timing → `config.js cues`: `panelD`, `cards` stagger (0.6), `ticks`, `mcap`; hold before the wipe → `vo v05b.gap`.

## Round 2 · 2026-11-29 · renders/v2.mp4 → renders/v3.mp4

**Your notes** (on v2):
1. Mouth glitch: while stressed Kenan talks on the phone on the beach (~3–11 s, also in the bottom half of the split), his mouth glitches and jumps up and down. It must stay on the face and move as one with the head; a talk animation should be a subtle open/close in place (scaleY about its own centre, inside the head group), never a translate.
2. "Klijenti zakažu sami": v1 was better because it was FULL SCREEN (whole illustrated scenes: a client at a café table, a client at home on the couch). v2's small cards on black are too small. Rebuild: each client a full-screen scene that moves in as a whole right after they book (tap → "Zakazano" → next scene slides in over it). Clean stagger, no bugginess (v1's strips overlapped/flickered), one smooth eased move per scene, black only as the ground during the move. Keep Mirza / Adnan / Dino, real "Zakazano" copy, the voice timing.
3. Delivery: the video arrived STRETCHED in Telegram. Render `renders/v3.mp4`, re-encode with ffmpeg (H.264 High, yuv420p, `scale=1080:1920,setsar=1`, 30 fps, AAC 192k, faststart), < 45 MB, verify with ffprobe; loudness unchanged (~−14 LUFS, TP ≤ −1 dBTP).

**Changed** (v3 = `renders/v3.mp4`):
- Note 1 · Cause: the talking-mouth ellipse lives inside the head's local coordinates (head translated to 540/930 and scaled 1.15), but its scale origin was given in scene coordinates (`svgOrigin: "540 1005"`), so every scaleY step also moved it hundreds of px — it jumped between the beard and the chest. Now the origin is its own centre in head coordinates (`svgOrigin: "0 68"`), scaleY 0.3 ↔ 1 only, slightly smaller (13×8). It stays inside `#ks-hg`, so it turns with the head jitter. Checked every frame 3.2–11.1 s (full frame and the split's bottom half): the mouth stays on the lips.
- Note 2 · `#M` rebuilt as three solid 1080×1920 panels: **Mirza in a café** (striped wall, window on the city, pendant lamp, table + coffee cup in front), **Adnan on the bus** (two windows with the city, hand straps, yellow pole, floor), **Dino at home on the couch** (framed picture, floor lamp, cushion). Each client is a big bust (head 2×) showing us their phone with both hands (palms + fingers behind the phone, the two thumbs on the front bezel, forearms foreshortened toward us from the elbows; mirrored so the right hand is on the viewer's left). Screen: "Brko Barber / Fade / pet 23.10. / 17:00 / Zakaži" → tap (button press + ripple) → "Zakazano" ✓ + service + day + time covers the screen in one frame (no crossfade/ghosting). Each scene pushes in from the right over the previous one in one move (0.44 s, power3.inOut), the previous drifts 320 px left underneath, so the frame is always fully covered; `#0b0b0b` shows only under the first push (right after the dive into the phone). Then the black-free wipe up to Kenan asleep (unchanged).
- Note 2 · timing: the voice lines are unchanged; the pause before "Ti ne podigneš ni slušalicu." is 0.75 s instead of 0.4 s so each scene gets ~0.66 s and the last "Zakazano" holds ~0.5 s before the wipe. Everything after shifts +0.35 s; film 31.78 → 32.34 s.
- Note 3 · `renders/v3-raw.mp4` = HyperFrames render; `renders/v3.mp4` = delivery re-encode: `ffmpeg -i v3-raw.mp4 -c:v libx264 -profile:v high -pix_fmt yuv420p -vf "scale=1080:1920,setsar=1" -r 30 -crf 18 -preset slow -c:a aac -b:a 192k -movflags +faststart v3.mp4`.
- Removed the old card code (`cardArt`, `fingers`, `.card/.cph`); new: `panelBody / panelArms / panelThumbs / SCENE_BG / TABLE` in `lib/film.js`, `.pan / .fph` in `index.html`.

**Built / measured:**
- `renders/v3.mp4`: 32.37 s · 7.7 MB · ffprobe: `h264 High · 1080x1920 · SAR 1:1 · DAR 9:16 · yuv420p · 30/1 fps` · AAC 48 kHz stereo 194 kb/s · no side data / no rotate tag · faststart.
- Loudness: v3.mp4 −14.2 LUFS integrated, true peak −1.4 dBTP (raw render −14.1 LUFS / −1.3 dBTP; mix.wav −14.1 / −1.4).
- check: 0 errors · 66 layout warnings (safe-zone notices on bubbles / phone text, mostly carried from v2) + 1 negative z-index (stripe wave, carried). Craft/contrast notes on the panel phones are on frames where a panel is mid-push or covered.
- Line starts: … v05a 14.88 · v05b 17.14 · v06a 18.99 · v06b 20.46 · v07 22.22 · v08 24.05 · brand 28.89. Scenes push in at 14.64 / 15.31 / 15.97; "Zakazano" at 15.17 / 15.84 / 16.50; wipe to the beach 17.02.
- Frame audit (render, 30 fps): mouth crop every frame 3.2–8.6 s and the split's bottom half 8.5–11.5 s (stays on the lips, moves with the head); every frame 14.3–17.6 s (dive → black → three pushes → wipe to beach): no 1-frame leftovers, no ghosting, the "Zakazano" swap is a clean cut; strips around the shifted cuts 16.95, 18.8, 20.25, 22.15: clean. ffmpeg scene scan (>0.25): only 3.2 (match cut) and 14.87 (first push over black), both intended.

**Not verified:** sound is measured, not heard (no new sounds; the pop on each "Zakazano" is the existing `ticks` list, retimed). Telegram playback itself not tested — the file is now standard square-pixel 9:16 with no rotation metadata, which is what Telegram expects. Studio backward scrubbing can still show stale scenes (as v1/v2).

**Weakest shot:** the client scenes are fast — ~0.66 s each, "Zakazano" readable for ~0.3 s before the next scene starts covering it (the last one ~0.5 s). If it feels rushed: raise `v05b.gap` in config.js (each +0.3 s gives every scene +0.1 s). Second: the hands are simple (two thumbs + palm edges); the shoulders read as sleeve tubes.

**Edit points:**
- Mouth talk → `lib/film.js` S section (`#ks-mo`, `svgOrigin "0 68"`).
- Client scenes art → `lib/film.js` `SCENE_BG[i]`, `panelBody/panelArms/panelThumbs`, `TABLE`; phone screen → `index.html .fph`; copy → `config.js cards`.
- Client scene timing → `config.js cues`: `panelD`, `cards` (first/last), `taps`, `ticks`; the pause → `vo v05b.gap`.

## Round 1 · 2026-11-29 · renders/v1.mp4

**Your notes** (Telegram, 2026-11-29):
- Hook is bad. New hook (owner picked): big type = voice, word for word, two punches: "FRIZER NA MORU." / "A KLIJENTI OPET ZOVU."
- Phone on the towel in the first scene looks weird because it's vertical (standing up) → lay it flat, angled on the towel.
- The calls scene insta-cuts before the first scene finishes → let the hook finish, then flow into the pile-up.
- "Novi termin" ×3 is weird → "Novi termin. I opet. I opet."
- "Klijenti zakažu sami" scene: all black background, clients slide in as they book; currently looks buggy.
- Split-frame labels / length questions: not answered → no labels, keep it fast (~31–33 s).

**Changed** (v2 = `renders/v2.mp4`):
- Note 1 · New hook: v01 is two lines, "Frizer na moru." (v01a) + "A klijenti opet zovu." (v01b). Big cream-on-ink slabs, word for word: "FRIZER NA MORU." is up on frame 0 (beach + Kenan + phone already there, so the thumbnail reads); "A KLIJENTI" slams in on its first word, "OPET ZOVU." on "opet", each with a small frame shake, as the phone lights up and starts buzzing. The type sits in the sky at y 400–700 (in the umbrella's arc, not at the top edge), 96 px. Nothing else is written on the hook.
- Note 2 · The towel phone lies flat: towel, phone and its shadow are in a CSS 3D tilt (57°) seen from above at an angle, screen up; the screen is off on frame 0 and lights up with the call. Buzz = a small turn in the towel's plane + arcs.
- Note 3 · No insta-cut: the hook line ends (2.74 s), the type lifts away, then one camera move: push into the phone while it lifts off the towel (Kenan picks it up) → match cut on the phone → pull out from the phone at stressed Kenan's ear. The client voices start at 3.12 s, right as the move lands.
- Note 4 · v04 is "Novi termin." / "I opet." / "I opet." (three cues). The camera cranes over the towel (tilt → 0, top-down), the phone is at 1.9× (full phone in frame), and one push lands per cue; the stack grows to five and the phone frame bumps on each.
- Note 5 · "Klijenti zakažu sami": dive into the dark lock screen → full black (#0b0b0b). Three client cards (Mirza, Adnan, Dino, flat illustrated) slide in one by one from alternating sides (0.5 s each, ~0.48 s apart); each client holds up their own phone and "Zakazano" + service + day + time pops on it 0.36 s after the card lands (pop sound). The cards then wipe up to Kenan asleep ("Ti ne podigneš ni slušalicu.", kept).
- Note 6 · No labels on the split. Length 31.78 s.
- Kenan's walk: he now walks in through the shop door toward us (front walk: legs lift in turn, arms swing, body bobs, he grows as he comes closer), then stops and smiles. No sliding figure.
- The shop is at poziv's level: arch mirror over a counter (clippers, comb, bottle), black barber chair with a chrome base, open door with a "BRKO BARBER" sign, barber pole, shelf with bottles, a poster, a plant, two pendant lamps, a plank floor in perspective. Kenan wears his shades pushed up on his head.
- Subtitles: solid dark box just below the centre (y 1080) for v02, v03, v06a; v05b sits lower (y 1400, on the sand) so it doesn't cover the phone on the towel. None during the hook type, the pushes, the cards or the Raspored. Subtitles wait for the scene wipe (v05b, v06a), so two never cross.
- Push readability: the floating copies in the split are 580 px wide (31/26 px type); the lock-screen cards are bigger (18/15 px at 1.9× = 34/28 px on screen).
- Hands: stressed Kenan's right hand holds the phone at his right ear (fingers curl round its back, pinky shortest, forearm down to the elbow); the left hand is on his forehead (palm at the temple, fingers across, thumb down). The client cards use the left hand: palm behind the phone, thumb over the left edge, fingertips over the right edge, forearm up from below.
- Pile-up bubbles moved out of the subtitle band; the top three fade at the split (they'd be cut by the seam).
- Fixed a v1 bug: the sunset never played (wrong element ids); the sky, sea and sun now turn during v02.
- Sound: CC0 sea ambience on the beach shots (`assets/sfx/sea-waves.mp3`, "sea waves beach Poland Sopot" by blukotek, https://freesound.org/people/blukotek/sounds/276535/ , CC0 1.0, found via Openverse); `door-bell.mp3` pulled from LFS (video2/) and used softly as he walks in; one soft whoosh on the match move.

**Built / measured:**
- 31.78 s · 1080×1920 H.264 + AAC, 30 fps · 11.4 MB · −14.1 LUFS integrated, true peak −1.3 dBTP (render file measured; equals mix.wav).
- check: 0 errors · 59 warnings (58 safe-zone notices on bubbles / phone text near the platform edges, 1 negative z-index on the stripe wave — both carried from v1 patterns).
- Line starts: v01a 0.00 · v01b 1.21 · q1–q5 3.12–5.00 · v02 5.97 · v03 8.72 · v04a 11.43 · v04b 12.56 · v04c 13.72 · v05a 14.88 · v05b 16.79 · v06a 18.64 · v06b 20.11 · v07 21.87 · v08 23.70 · brand 28.33.
- Cut audit: frame strips (30 fps) around 3.2, 8.57, 11.06, 14.34, 16.67, 18.52, 19.97, 22.22, 28.33 and a scene-change scan: no 1-frame leftovers, no double exposures, no look switches; face parts move with the heads.
- voice: stand-in (edge-tts), not final.

**Not verified:** sound is measured, not heard: the sea bed level under the music (0.45–0.55), the door bell, the whoosh on the match move, and whether the five overlapping stand-in client voices still read. Studio scrubbing BACKWARDS can show stale scenes (zero-length show/hide sets don't always revert on a backward seek); forward playback and the render are correct (also true of v1).

**Weakest shot:** the client cards' hands — the fingertips read as a hand, but the thumb is a short stub at the phone's lower-left corner. Next: draw a real palm + wrist under the phone (taller card or phone lifted 40 px). Second: the walk is a short front walk (1.25 s); the arms swing only a little.

**Edit points:**
- Hook copy/split into slabs → `config.js hook.punches`; slab size/position → `index.html #hook / .hl span`; punch timing → `cues.punch2 / punch3`.
- Match move (hook → pile-up) → `cues.matchIn / matchD`; client voices' starts → `vo[].at` on q1–q5.
- Phone tilt on the towel → `lib/film.js TILT / YAW / TYAW`; top-down push scale → `ZS` (1.9×).
- Pushes → `cues.pushA` (split) and `cues.pushes` (v04); copy → `config.js pushes`.
- Client cards → `config.js cards`; timing → `cues.cards / ticks`; card look → `index.html .card / .cph`.
- Walk → `lib/film.js` section 4 (`WD`, `F0/F1`, `S0/S1`); shop art → `SH` block.
- Subtitle position per line → `vo[].capY`; wait for a wipe → `vo[].capAt`.
- Sea / door / whoosh levels → `config.js ambience / sfx`.
