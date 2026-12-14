# Pola fadea · REVIEW

## Round 1 (build, no owner notes yet)
Built from `ne-dodje-b/` (shop look, Kenan/Mirza, hand rig, glass CTA) with the client flow from `decembar-31/lib/screens.js`
(+ `reveal()` from `_template`). Deliverable: `renders/v1.mp4` + `renders/v1-tg.mp4`, 29.6 s, 1080×1920.

Changed in tools/build.mjs: `speak` respellings reach TTS; per-line `af` filter and `cut: [word, frac]` truncation;
music = poziv groove → tape-stop at `freeze` → low hum (−19 dB under the bed) → slam back at `unfreeze`.

Measured: mix −14.0 LUFS, true peak −1.5 dBTP. `npm run check` 0 errors. Snapshots every 0.5 s 0–29.5 (snaps/full1) + zooms on heads/hands
(snaps/z1–z3) + frames from the render itself. Scribe round-trip: v01, v04, v05, v06b, v07, v08 exact; v02 full take exact (film cuts it);
v03 "pola fejda" (intended respelling); v06a heard "ćero" — four spellings tried (Chairo→"Hajro", Čero→"ćero", Čeero/Tšero→"kćero"),
kept the closest.

Fixed during build: Mirza's arm was a teal tube across Kenan (ponoc v16 risk) → now a shirt sleeve with an elbow coming out from under the
cape's edge with a cape flap; half fade too small → bigger long side, lighter fade, closer freeze push; missing scalp under the hair at the
temples; home-card Kenan portrait now the faced one from ne-dodje-b; freeze hum was louder than the bed → lowered.

NOT heard / verified: the mix was not listened to by a human (only RMS envelopes); the tape-stop and slam were checked only as levels.
"Čero" vs "Chairo" pronunciation needs an ear. Lip-sync only checked on stills.

Weakest shot: 13.3–14.4, the grab — Mirza's arm reaches across while the camera pulls back and colour returns at once; it reads, but busy.
Next: the 0.38 s gap before v07 (dissolve back), audible as a breath.

SFX: scratch.wav = freesound 431779 "Record Scratch #6" by musicvision31, CC0. Others are repo SFX (ring, tick, whoosh, click-soft, chime, clipper, shop-ambience).

## Round 2 (owner notes on v1)
Deliverable: `renders/v2.mp4` + `renders/v2-tg.mp4`, 25.87 s (was 29.6), 1080×1920, 30 fps. v1 is untouched.

Owner rule, voice: NO ElevenLabs at all (no TTS, no Scribe). Re-voice every role (narrator, Kenan, Mirza, the CTA voice) with
the free edge-tts stand-in (`tools/tts.py`; distinct native BCS/HR/SR neural voices, same voice per role throughout, one normal
rate, no cramming), time words with local Whisper (`transcribe.mjs --free`), listen-check each line by transcribing it back, test
what edge-tts says for "fadea" and "Chairo", re-time all cues from the new voice; keep the phone EQ on v06b, the cut on Kenan's
line at the freeze, the −14 LUFS target.

Owner notes (verbatim from the brief):
1. **Intro line (v01, narrator)**: it must be spoken as ONE continuous run: "Zamisli da si frizer usred šišanja i opet telefon" — no separate sentences, no pauses between parts (v1 was slow because of that). Change the subtitle/hook-box text and the spoken text to match (no full stops in the middle; the hook boxes follow the words as they are spoken, no hold between them). Generate it as one TTS line in one breath.
2. **Mirza starts talking as soon as Kenan says "Halo… da"**: Mirza's first line (v03 "Ja sam čovjek sa pola fadea.") begins right after Kenan's "Halo, da", not after Kenan's whole line. Kenan's line gets cut/ducked under Mirza (the freeze, the tape-stop and the record scratch move earlier with it so the picture follows: the freeze comes in as Mirza starts). Per memory: the interrupted voice runs ~0.2 s under the interruption, then gets cut; don't chop mid-word harshly (short fade). Every beat after that moves earlier; the film gets shorter (fine).
3. **Green pill at ~00:15 on the phone (top left status bar, the green capsule behind "10:41" on Adnan's phone in the app scene)** is weird and too big. Make it true iOS size: a small green capsule tightly around the time (real iPhone proportions relative to this phone), not a wide bar. Change only that pill.
4. **Remove the "još 27 mjesta" counter** from the CTA: remove `count` from `pola-fadea/config.js` and delete the counter code path from `pola-fadea/lib/cta.js` (the `o.count` / `ctaCount` / `#cc-cnt` / `.ccn*` markup, timings, CSS and any tick SFX tied to it), so the component can't render it any more. The rest of the CTA stays the same (block centred; re-check x = 540 ± 4 after removal and that nothing leaves a gap where the counter was: re-centre the block vertically if needed).

### What changed
**Voice (all roles).** `config.js voice = { provider: "edge", rate: "+0%", time: "whisper" }`, no tempo anywhere (v1 ran ×1.06/×1.08/×1.1).
- Narrator = `bs-BA-GoranNeural`, Kenan = `hr-HR-SreckoNeural`, Mirza = `sr-RS-NicholasNeural`, CTA voice = `bs-BA-VesnaNeural`
  (female, like the shared CTA recording it replaces; the CTA lines drop their `file` so they're spoken on edge).
- Nicholas reads Latin script as gibberish (Whisper heard "Enodi ketel ob eond unkab" for "Ja sam čovjek sa pola fadea"), so
  Mirza's lines go to the engine in Cyrillic through a new `line.tts` field. `say`/`speak` stay Latin for cues and captions.
- tools/build.mjs: `line.tts`; `voice.time: "whisper"` = after each edge line, `transcribe.mjs --free` runs on a copy, and its
  words are matched letter by letter to the spoken text (they're stored in `assets/vo/<id>.json` as `whisper`, with edge's own
  boundaries as `edge`). Whisper writes "20" as digits, so they're spelled back before matching. The line trim now comes from the
  audio (first/last sample over −50 dBFS, + 60 ms head and 150 ms tail).
- **Whisper timing was early.** Per memory 2026-12-08 the times were checked against a spectrogram. On v01 Whisper (medium) put
  words 0.13–0.23 s early ("da" 0.57 when the audio has it at 0.80). On v08 it was 0.40 s early ("telefon"). edge's word
  boundaries + 0.06 s (the mp3 decoder delay) sat on the real onsets for Goran (v01) and Srećko (v02 envelope). So build.mjs moves
  any Whisper word start more than 80 ms from edge+0.06 onto it, and logs every move. On Nicholas (v06a spectrogram) even
  edge+0.06 runs about 0.1–0.15 s early after the comma pause ("Kenan" is really at 1.00 s, not 0.86). Only Mirza's eye-glance
  cues use those times (ePola, eBack, eKenan, eBack2); no caption or hook box does.
- The v1 ElevenLabs files are kept in `assets/vo/v1-elevenlabs/` for reference.

**Note 1.** v01 is one TTS call, `say: "Zamisli da si frizer usred šišanja i opet telefon"`, no punctuation inside. Edge word
boundaries run with no gap (frizer 1.00–1.40 → usred 1.44), so it's said in one breath: 3.38 s in the film (v1 took 4.16 s).
Hook boxes are `["Zamisli da si", "frizer"]` → `["usred šišanja", "i opet telefon"]`, with no full stops or commas. Each word
appears 0.04 s before it is spoken, and box B replaces box A the moment "usred" starts (1.26 s), so there's no hold.

**Note 2.** New `line.over = { word, under, fade }` in build.mjs. v03 starts at the end of "da" in v02. The previous line plays
`under` s beneath it, then fades out over `fade` s. Kenan now says "Halo, da utorak? Čekaj da vidim." in one run (no comma after
"da", so he really keeps talking under Mirza instead of stopping cleanly), with the caption "Halo, da…". Settings:
`under: 0.26` (Mirza's 0.06 s head + 0.2 s under his voice), `fade: 0.1`. Measured on the stems: Kenan's "da" is 3.99–4.12 s,
Mirza's voice starts 4.157 s, Kenan says "u-to…" at full level to 4.257 s, then fades out by 4.357 s. That's an intentional
cut, made soft with the 0.1 s fade. `c.freeze = L.s("v03")` = 4.097 s, and the scratch, tape-stop, grey-out and push all hang off
it (v1: 7.147 s). The `cut` on v02 is gone; the `over` cut replaces it. Kenan's caption leaves at freeze − 0.1 so it doesn't
stack on Mirza's (lib/film.js). Every later beat moved earlier with the voice.

**Note 3.** lib/film.js: the green fill sat on the whole 132 px time slot (≈150 px wide with padding). It's now a span hugging
"10:41": `padding 0 6.5px; height 22px; border-radius 11px` on the 390 px phone (iOS proportions). Zoom:
`snaps/r2z-pill/frame-00-at-11.5s.png`. Nothing else in the status bar changed (frame diff: only the pill differs).

**Note 4.** `count` removed from config.js. The `sfxLists` ctaCount tick is removed too. In lib/cta.js the whole counter path is
deleted: the `o.count`/`ctaCount` cue, its filmEnd term, the `#cc-cnt`/`#cc-cu` markup, the `.ccn*` CSS and the animate block.
`grep -rn "ctaCount\|cc-cnt\|ccn" pola-fadea` returns nothing. quickTop is 530 → 560, so the shorter block keeps v1's vertical
centre (v1 text y 544–1262, v2 574–1232, both centred at y 903). The url follows the offer directly, with no empty band. Text
line centres in the render are x = 540–542 (FRIZER's ink box is 553 because of its right-hand 3D shadow, same as v1).

### Pronunciation (edge-tts, checked with Whisper medium + large-v3)
- **"fadea"**: Nicholas with "фадеа" came back "fade"; "фејда" came back "fejda" (= the intended "fejda" respelling). Kept "фејда".
- **"Chairo"**: Latin "Chairo" came back as gibberish ("vildeljko"). "Черо" came back "Macero" (= "ima Čero" run together),
  "Чероу" "čerov", "Чеиро" "čeiro" (closest to the brand letters). Kept "Чеиро" (speak "Čeiro").
- v07 "шишај" came back "šiše" (the final -j is swallowed); "шишаај" came back "šišaj" (large-v3) / "shishay" (medium). Kept "шишаај".
- Round-trip with large-v3, all lines: v01, v02, v03, v05, v06b, ctaAsk exact; v04 "20 minuta"; v08 exact apart from punctuation;
  ctaLine "Napiši frizeru komentar i dobije besplatno" (spacing/"dobij je" run together).

### New times (film 25.848 s)
v01 0.00–3.38 · v02 3.44–4.36 (cut) · v03 4.10–5.90 · v04 6.02–7.32 · v05 7.42–9.28 · v06a 9.38–11.40 · v06b 11.46–13.96 ·
v07 14.35–15.35 · v08 15.45–19.96 · ctaAsk 20.01–21.77 · ctaLine 21.80–24.65.
Cues: ring 2.05 · pick 2.92 · ear 3.30 · freeze/scratch 4.10 · push 4.18 · clock 6.02 · unfreeze 9.26 · ots 10.36 · tapZ 13.02 ·
done8 13.06 · back 14.00 · lift 14.75 · fin 15.34/15.90/16.46/17.02 · cta 19.71 · ctaAll 20.01 · filmEnd 25.85.

### Verified vs only measured
- `npm run check`: 0 errors. 3 craft warnings ("Brate, Kenan ima Chairo." on screen 1.10 s, "A sad šišaj." 1.00 s, the 16 px TV
  score). The safe-zone warnings are the layout v1 already had.
- Snapshots every 0.5 s (`snaps/r2full`), zooms on the hook boxes (`snaps/r2z-hook`), the Kenan→Mirza overlap 3.9–4.4 s
  (`snaps/r2z-overlap`) and the pill (`snaps/r2z-pill`), plus the render sheet `snaps/r2-render-sheet.jpg`.
- Whole render scanned frame by frame: no one-frame outliers, no empty frames (lowest mean luma 84). The big jumps are the
  freeze push-in (4.47–4.6), the unfreeze (9.43–9.6) and the CTA blur (19.7–19.8).
- Frame-diff against v1 at matching story moments: frame 0 mean 0.11 (identical apart from anti-aliasing). Freeze hold 0.21
  (mouth phase only). App (tapB+0.3, Zakazano+0.8) 0.97, of which only the pill plus sub-frame cue rounding differs. The finish
  strokes differ 5.1 because the F1→F2 camera drift runs from `back` to `cta` and that span grew with the new voice; no artwork
  changed. CTA: the counter is gone and the block is 30 px lower.
- Audio, measured: v2.mp4 −14.1 LUFS, true peak −1.3 dBTP. v2-tg.mp4 −14.1 LUFS, −1.0 dBTP (AAC 192k, yuv420p, SAR 1:1,
  faststart). Every line end is under −70 dB except v02, the intentional interruption fade. Caption starts follow line starts
  (−0.12 s), and v08's second caption follows "Neka".
- **NOT heard by a human**: the sound was only measured (envelopes, spectrograms, Whisper round-trips). The owner's ear is needed
  for the edge voices themselves (Nicholas's Serbian accent on ijekavian text; the slightly long "šišaaj"; "Čeiro" vs the brand
  name), for the scratch landing on Mirza's first word "Ja" (the scratch is now under his voice, as the note asks), and for the
  0.1 s fade on Kenan's "uto-".

### Recommendations (not built)
- v08: edge Goran leaves a 1.0 s pause at the "?" ("zvoni? … Neka zakažu sami"), so v08 is 4.5 s (v1 3.1). Respelling the
  punctuation ("zvoni… neka") or two lines with a short gap would tighten it.
- Kenan's phone reaches his ear at 3.30 s, only 0.14 s before "Halo" (the hook got 0.8 s shorter; the reach timing still comes off the ring).
- The edge-tts stand-ins are drafts: once the owner OKs the film, a real voice / ElevenLabs pass only on his word.
- The hard-typed blink times in lib/film.js (1.3, 4.6, 6.4, 13.9, 10.9 …) are still v1 seconds. They now land at other story
  moments (blinks inside the freeze are filtered out).

## Round 3 (owner notes on v2)
Deliverable: `renders/v3.mp4` + `renders/v3-tg.mp4`, 25.37 s (v2 25.87), 1080×1920, 30 fps. v1/v2 untouched. Voices: still only the free
edge-tts stand-in (no ElevenLabs), timing from local Whisper `--free` + the edge-boundary correction from round 2.

Owner notes (verbatim):
1. > "sisas, a telefon zvoni" then "neka zakazu sami" should like "ma nek zakzu sami" like emotion is i dont care about them they should find it out
2. > then its better that we start earlier with "ja sam covjek sa pola fadea" but its a bit weird somehow, like we myb should allow the barber to talk sped up or tone him down for like .5s while this guy starts talking or something, bcs right now something is off, i dunno myb we cut everything off too early now or what

### Note 1: v08 → "Šišaš, a telefon zvoni?" + "Ma nek zakažu sami." (offhand)
- v08 is split into two Goran takes: `v08` "Šišaš, a telefon zvoni?" (plain, as before) and `v08b` "Ma nek zakažu sami." (caption) spoken
  as "Ma, nek zakažu sami." with per-line prosody. Caption changed from "Neka zakažu sami." to "Ma nek zakažu sami.".
- New in tools: `tools/tts.py` takes an optional pitch (edge-tts prosody); `line.voice = { rate, pitch }` in config.js overrides the
  speaker's voice for one line (build.mjs `voiceOf`, part of the cache hash).
- Candidates, all Goran, in `assets/vo/candidates/v08/` (Whisper medium round-trip; F0 measured with an autocorrelation tracker):

  | file | text sent | rate / pitch | speech | Whisper heard | F0 median, 10–90 % | contour |
  |---|---|---|---|---|---|---|
  | c0-plain-r0-p0 | Ma nek zakažu sami. | +0 % / +0 Hz | 1.36 s | Ma nek' zakažu sami. | 102, 86–120 | flat (baseline) |
  | c1-r+8-p-8 | Ma nek zakažu sami. | +8 % / −8 Hz | 1.25 s | Ma nek' zakažu sami. | 96, 81–114 | flat, low, quick mutter |
  | c2-ma-dots-r+8-p-8 | Ma... nek zakažu sami. | +8 % / −8 Hz | 2.59 s | Ma... Nek zakažu sami. | 94, 78–131 | 1.1 s pause after "Ma": too long, rejected |
  | c3-r+5-p-10 | Ma nek zakažu sami. | +5 % / −10 Hz | 1.29 s | Ma nek' zakaju sami. | 95, 81–111 | flat, lowest |
  | **c4-ma-comma-r+10-p-6 (chosen)** | Ma, nek zakažu sami. | +10 % / −6 Hz | 1.58 s | Ma, nek' zakažu sami. (exact) | 99, 77–146 | "Ma" lifts to ~150 Hz, then falls steadily to ~75 Hz |
  | c5-ma-comma-r+5-p-10 | Ma, nek zakažu sami. | +5 % / −10 Hz | 1.65 s | Mah, neke zakažu sami. | 95, 75–143 | like c4, lower; "nek" heard as "neke" |

  "Ma…" (Unicode ellipsis) gave byte-identical audio to no punctuation, so it's not a separate candidate. Pick rationale (measured, not
  heard): c4 is the only take with the shrug shape. "Ma," gets its own little lift and a 0.25 s beat, then the rest falls away low,
  and Whisper heard it word-perfect. c1/c3 are the "flat mutter" option if the owner prefers that. To swap: change `tts`/`voice` on
  `v08b` in config.js (e.g. `tts: "Ma nek zakažu sami.", voice: { rate: "+8%", pitch: "-8Hz" }` for c1) and `npm run build`. edge-tts
  re-speaks the same settings with the same contour (rebuilt c4: same 1.58 s, same F0 numbers; the stored c4 file is the take in the film).
- The beat between the two parts: `v08b gap 0.08` → 0.28 s under −50 dB between "zvoni?" and "Ma" (v2: 1.0 s at the "?"). v08 is now
  2.09 + 0.08 + 1.78 s = 3.95 s end to end (v2 4.50 s). The film is 0.50 s shorter.

### Note 2: Kenan → Mirza overlap (our reading of "maybe we cut everything off too early")
- Kenan's line is re-spoken (same Srećko voice) with more words and no pause after "utorak":
  `speak: "Halo, da utorak čekaj da vidim kad imam."`. The caption stays "Halo, da…". Whisper heard it exactly.
- `v03.over = { word: "da", under: 0.74, fade: 0.18, duck: -9 }`. The new `over.duck` in build.mjs lowers the previous line by that many dB
  from the interrupter's start (50 ms ramp). Mirza still starts at the end of Kenan's "da". Kenan then talks on under him: "utorak čekaj…",
  −9 dB, for 0.74 s (Mirza's 0.06 s head + ~0.5 s ducked under his voice + a 0.18 s fade-out). No chop.
- Measured on a Kenan-only rebuild of the stem: "da" at full level (−14 dB rel.) to 4.15 s, then ducked words at about −25…−30 dB rel.
  4.16–4.70 s ("utorak" 4.15–4.49, "čekaj" 4.56–4.89), fade 4.71–4.89, last 20 ms at −52.8 dB (it would be −21.6 dB without the fade).
- The picture follows the voice. `c.freeze = L.e("v02") − 0.12` = 4.77 s (v2: 4.10, at Mirza's start). Kenan's mouth keeps talking on his
  letter times until 4.77, then freezes open (zoom stills `snaps/r3z-kenan`: moving 4.2–4.76, frozen from 4.8). The grey-out, the
  tape-stop and hum, the record scratch, the end of shop ambience and the push-in (`push = freeze + 0.08`, 4.85) all hang off the freeze,
  so they now land as Kenan fades out, ~0.6 s into Mirza's line (on "čovjek").
- Mirza is unchanged relative to his voice. His lip-sync starts with his voice, and his turn to camera is now pinned to his voice
  (`c.turn = L.s("v03") + 0.25`, same moment as v2) instead of the freeze, so the eye glances on "pola"/"fejda" keep their v2 timing.
- One side effect: the new Kenan take says "da" 0.05 s later in its file, so Mirza (and every later beat) starts 0.053 s later than in
  v2 (v03 4.150 vs 4.097). The time from Kenan's "da" to Mirza is the same.
- The opening camera drift (H0→H1) runs to the freeze, so it's a little slower over 0–4.8 s. That is the only picture change before the
  freeze (see the frame diff below).

### New times (film 25.349 s)
v01 0.00–3.38 · v02 3.44–4.89 (ducked from 4.15, faded 4.71–4.89) · v03 4.15–5.95 · v04 6.07–7.38 · v05 7.48–9.33 · v06a 9.43–11.46 ·
v06b 11.52–14.02 · v07 14.40–15.41 · v08 15.51–17.60 · v08b 17.68–19.46 · ctaAsk 19.51–21.27 · ctaLine 21.30–24.15.
Cues: ring 2.05 · pick 2.92 · ear 3.30 · turn 4.40 · freeze/scratch 4.77 · push 4.85 · clock 6.07 · unfreeze 9.31 · ots 10.41 · tapZ 13.07 ·
back 14.05 · lift 14.80 · fin 15.39…17.07 · cta 19.21 · ctaAll 19.51 · filmEnd 25.35.
Captions: "Šišaš, a telefon zvoni?" 15.39–17.58 (voice onset 15.58) · "Ma nek zakažu sami." 17.56–19.26 (voice onset "Ma" 17.72–17.74,
spectrogram `snaps/r3-spec-v08.png` + envelope). Both lead the voice by 0.16–0.19 s, the same convention as every other line.

### Verified vs only measured
- `npm run check`: 0 errors, 3 warnings (the 16 px TV score, "A sad šišaj." 1.00 s, plus the type-floor note). Same as v2.
- Snapshots every 0.5 s (`snaps/r3full`), the overlap/freeze 3.8–5.2 s (`snaps/r3z-overlap`), Kenan's mouth zoomed (`snaps/r3z-kenan`),
  the v08 captions (`snaps/r3z-v08`), spectrograms `snaps/r3-spec-v08.png` and `snaps/r3-spec-overlap.png`.
- Render scan (all 761 frames): no one-frame outliers, no empty frames (lowest mean luma 86, under the CTA glass). The biggest jumps are
  the push-in (5.2 s) and the unfreeze (9.6 s), as in v2.
- Frame diff v3 vs v2 at matching story moments (v3 = v2 + 0.053 s after Mirza starts, −0.50 s after v08). Freeze hold 0.22, "Pričaju"
  0.18, Zakazano 0.45, CTA +2 s 0.36, last frame 0.35 (mean |diff|, 0–255; anti-aliasing / sub-frame rounding). Frame 0: 0.13. Hook
  1.0/3.0/3.8 s: 0.7–2.2, thin edges spread over the whole frame = the slower opening drift (≈1 px + 0.005 scale), no artwork change. App
  tap 1.20 and v07 lift 1.02 = sub-frame cue rounding (cues moved 0.053 s, which is not a whole frame).
- Audio, measured: v3.mp4 −14.1 LUFS, true peak −1.2 dBTP. v3-tg.mp4 (scale 1080:1920, setsar=1, yuv420p, AAC 192k, faststart)
  −14.1 LUFS, −0.8 dBTP (AAC overshoot, 0.2 dB hotter than v2-tg). Every line end is under −70 dB in the voice stem except v02, Kenan's
  intentional fade (−52.8 dB in its last 20 ms, Kenan alone).
- **NOT heard by a human.** Is c4 really "offhand / I don't care"? That's judged only from the pitch contour and duration. Also needs an
  ear: Kenan's −9 dB "utorak čekaj" under Mirza's "Ja sam čovjek" (is it readable as background, or does it muddy Mirza's first words?),
  and the record scratch, which now sits on Mirza's "čovjek" instead of before "Ja".

### Recommendations (not built)
- If the scratch on "čovjek" fights Mirza's words, try dropping the scratch to ~0.5 or ending it at Mirza's start while the visual freeze
  stays at Kenan's fade.
- c1 (flat low mutter, no comma) is the alternative read of "ma nek zakažu sami". Swap is one config line (see above).
- Still open from round 2: Kenan's phone reaches his ear only ~0.15 s before "Halo"; the green-pill removal; a wide hold before the grab;
  the wall clock; Kenan's frozen face; the hard-typed blink times in lib/film.js (v1 seconds).
- The stand-ins are drafts; a real voice pass only on the owner's word.

## Round 4 (owner notes on v3)
Deliverable: `renders/v4.mp4` + `renders/v4-tg.mp4`, **30.10 s** (v3 25.37), 1080×1920, 30 fps. v1–v3 untouched.

Owner notes (verbatim):
> u can do elevenlabs voices make sure u have emotion inside use elevenlasb v4 find suitable voices
> the "ma nek zakazu sami" is i guess barber voice else narrator, then we have client voice also we have barber voice
> "sisas a telefon zvoni" is narrator then barber answers
> the "ma nek..." should have emotion so we feel the i dont care mindset since we have app

### Voice: every line on ElevenLabs `eleven_v4` (no edge left, no Katie v3 mp3s)
- Settings: `language_code: bs`, similarity 0.75, stability 0.5 (0.3 on some candidates), no tempo. Emotion comes from v4 audio tags.
- New tools: `tools/eleven-v4.mjs` makes takes via `/with-timestamps` and reads each one back with Scribe (`scribe_v1`, audio events on).
  Prompts are in `assets/vo/candidates/el/prompts.json` (lines) and `audition.json` (casting). Takes are in `assets/vo/candidates/el/<id>/`.
  `tools/measure.py` gives the prosody numbers (speech span, gaps, F0 median/range/sd, energy sd). `tools/el-pick.py` copies the picks to
  `assets/vo/<id>.mp3` and writes `.json` with Scribe word times. Starts after a pause are moved to the signal onset (Scribe is ~0.1 s late
  there, telefon-otkaz r5), and it prints the ElevenLabs alignment next to them as a cross-check. `tools/env.py` is a dB envelope helper.
- `tools/build.mjs`: new `voice.provider: "takes"` (lays out the picked files and speaks nothing). Scribe `words` go through the same
  letter matching as Whisper. A line's first subtitle now starts at max(line start − 0.12, first word − 0.15), so "Ma nek zakažu sami."
  doesn't show over Kenan's laugh. `over`/`duck`/`af` are unchanged.

**Casting (audition, `assets/vo/candidates/el/aud-*`, all heard back by Scribe, nothing heard by a human):**
| role | candidates | picked | why (measured + library description) |
|---|---|---|---|
| Narrator + CTA | Ivan jJ1MUnCKtrOI23TlUUHc (v1), Mihael jVBTQrP67HZEE22UqQGF (radio/promo), **Sara 4vkn1E85GfXGoH86xgU7** | **Sara** | Sara is the owner's own narrator + CTA pick (telefon-otkaz, memory 2026-12-13). On the hook her pitch range was the same as Ivan's/Mihael's (11–14 st) and she reads one run with no gap (take 3). She is female, so she's clearly apart from the two men in the scene. All three got "Zamisli" heard as "Zamislite/Zamijisli" by Scribe (a known Scribe quirk). Local Whisper hears Sara's pick as "Zamisli". Ivan would be the male alternative. |
| Kenan | **Davor kpx2bGcCm6NK1UJ5jxMH** (v1), Martin CgDf4YS1Sotf0h6n2vtV, Dominik 5yVJCbHWDunWzfyT4PLW | **Davor** | Middle-aged, conversational ("busy barber in his 30s" fits better than Martin/Dominik, who are listed as young). On "Ma nek zakažu sami" he had the widest falling contour (sd 5.1 st, 112→86 Hz), where Martin and Dominik were flatter (2.1–2.4 st). Kenan ~120–150 Hz sits clearly above Mirza. |
| Mirza | **Marko "Deep, Calm" ocaele7kOTNS1wQzhbSM** (v1), Marko "Conversational, Detached" peXmQaCErbfrWCM5FqjH, Adnan FXFcxnjikw0naYO1PPrU | **Marko (deep)** | The deepest (F0 ~80–110 Hz), so he's the most distinct from Davor. The detached Marko (127–132 Hz) and Adnan (118–127 Hz) sit on top of Kenan. Deadpan reads naturally low/flat on "pola fejda". Note: on the audition the deep Marko dropped the "-u" in "Pričaju" once; the picked v05 take is word-exact. |
| CTA | the shared Katie (m4hBEimiy2ffkQ0hHMVD) recordings are eleven_v3, and Katie is an American-English voice | **Sara** on v4 | So no model is mixed and narrator = CTA, like telefon-otkaz v5 ("never the shared Katie mp3s"). |

**Lines: tags, takes, pick** (Scribe read-back of every pick is word-exact except the v01 quirk; F0 range / sd from `tools/measure.py`):
| id | who | picked take · prompt sent | alternates (why not) |
|---|---|---|---|
| v01 | Sara | sara-3 · `[excited] [playful] Zamisli da si frizer usred šišanja i opet telefon!` | sara-1/-2 `[excited] [energetic]`: both have a 0.13–0.14 s gap at "šišanja / i". sara-3 is the only one-breath take (no gap ≥ 0.12 s), 3.73 s, range 12.8 st. Whisper: "Zamisli da si frizer usred šišanja i opet telefon!" |
| v02 | Davor | davor-1 · `[distracted] [hurried] Halo, da utorak čekaj da vidim kad imam...` | -2 (stab 0.3) and -3 `[on the phone] [busy]` have 2–4 inner gaps (0.12–0.35 s). -1 has none, 2.70 s. |
| v03 | Marko | marko-fejda-1 · `[deadpan] Ja sam čovjek sa pola fejda.` | -fejda-2 `[deadpan] [dry]` and -fadea-1 each have a 0.15 s gap before "fejda". |
| v04 | Marko | marko-3 · `[flatly] Dvadeset minuta.` (stab 0.3) | -1 `[deadpan]` is a true monotone (0.9 st), which risks reading "dead". -2 has no tag (14 st, lively, not deadpan). -3 is flat with a fall, 1.25 s. |
| v05 | Marko | marko-1 · `[sarcastic] [deadpan] Pričaju o terminu za utorak.` | Widest falling line (11.5 st, 128→85 Hz), no gaps. -3 `[unimpressed]` is the flatter option. |
| v06a | Marko | marko-cero-4 · `[confident] [casual] Brate, Kenan ima Čero.` | -cero-1/-3/-5 open with "Hm," (an extra word), and -5 said "kćeru". -cero-2 `[smug] … Čero!` opens with a ~0.5 s smug laugh (Scribe [smeh]): a good attitude alternate, +0.9 s. -4 is exact, 1.96 s, range 13.3 st. |
| v06b | Marko (+phone EQ) | marko-1 · `[casual] [matter-of-fact] Vidiš slobodne termine i zakažeš sam.` | All three exact; -1 is the shortest. |
| v07 | Marko | marko-1 · `[with attitude] A sad šišaj.` | -2 `[smug]` opens with "Hm." -3 has no tag (exact, 0.1 s shorter). Whisper hears "Asad šišaj!" (run together, final -j there). |
| v08 | Sara | sara-1 · `[teasing] Šišaš, a telefon zvoni?` | Range 23.7 st (teasing rise on "zvoni?"). -3 `[knowingly]`: Scribe heard "Šišas". |
| v08b | **Davor (Kenan)** | **davor-smile** · `[relaxed] [smiling] Ma, nek zakažu sami.` (stab 0.3) | see below |
| ctaAsk | Sara | sara-1 · `[warmly] [inviting] Hoćeš li je za svoj salon?` | -2 is the same take at stab 0.3 (start 0.1 s later). |
| ctaLine | Sara | sara-1 · `[warmly] [excited] Napiši frizer u komentar i dobij je besplatno!` | -2/-3 say "dobije". -1 is the only exact take. |

**v08b "Ma nek zakažu sami." (Kenan, the "I don't care, I have the app" line).** Six takes are in `assets/vo/candidates/v08b-el/` (same files as
`candidates/el/v08b/`):
| take | prompt | Scribe | words / total | contour |
|---|---|---|---|---|
| davor-relaxed | `[relaxed] [dismissive] Ma nek zakažu sami.` | exact | 1.39 s | flat-ish fall 110→88 Hz, range 5 st: the plain mutter |
| davor-chuckle | `[chuckles] [relaxed] …` | exact, [smijeh] 0.22 | 2.49 s | a chuckle, then a 0.54 s pause, then a low line |
| davor-exhale | `[exhales] [carefree] Ma, nek …` | exact, [uzdah] 0.08 | 2.73 s | a sigh first: can read tired rather than carefree |
| davor-shrug | `[dismissive] [shrugs] …` (0.3) | "Hm, ma nek…" ✗ | 2.10 s | extra "Hm" |
| davor-laugh | `[laughs softly] [carefree] …` (0.3) | exact, [smeh] 0.78 | 2.91 s | laugh with 2 pauses, long |
| **davor-smile (chosen)** | `[relaxed] [smiling] Ma, nek zakažu sami.` (0.3) | exact (Scribe tags a [laughs] at 0.00), Whisper "Ma, nek' zakažu sami." | 2.32 s | a short breath-laugh 0.0–0.35, then "Ma," lifts high (144→160 Hz) and the rest falls away to ~95 Hz. Range 14.4 st, the widest |

Pick rationale (measured, not heard): this is the only take that has both a laugh and the shrug shape ("Ma" up, the rest dropping off) without
a long pause. Swap: change `PICKS["v08b"]` in `tools/el-pick.py` (e.g. "davor-chuckle"), run `python3 tools/el-pick.py && npm run build`.

**Pronunciation (Scribe + Whisper):** "fadea" written as "fadea" is already said "fejda" by v4 (Scribe "fejda"). The picked take was sent
"fejda" (the cleaner take). Caption stays "fadea". For "Chairo": "Chairo" came out "Hajro", "Čeiro" came out "Ćeiro", and "Čero" came out "ćero" (Scribe) / "čero" (Whisper).
Kept **Čero**, the same as telefon-otkaz and decembar-31.

### Structure kept from v3, timed from the new voice
- Hook: one take, one breath, 3.73 s of speech (v3 3.38). The hook boxes follow the words (`hookA` 0/0.58/0.70/0.90, `hookB` 1.38…3.08).
- Overlap: Mirza starts at the end of Kenan's "da" (5.06 s). Envelope: Kenan's "da" runs 4.82–5.08, and Mirza's voice is up from ~5.18 (his take opens
  with a 0.1 s lead-in). Kenan keeps talking ("u-to-rak čekaj…") at **−9 dB** (`over.duck`, unchanged) under him and fades out 5.62–5.80 (0.18 s).
  Simulated stems (each line normalised as in the build): Kenan's stressed "utorak" (this take says "Da, utorak." as a repeat) is at
  −7…−12 (rel. units) at 5.18–5.30, just as Mirza's "Ja" comes up. After that he's 20–38 dB under Mirza. **Freeze = 5.68** (Kenan's fade,
  `L.e("v02") − 0.12`). Scratch, grey-out, tape-stop and push (5.76) hang off it as in v3. Mirza's turn is at 5.31.
- Phone EQ is still on v06b.
- **Narrator → Kenan:** v08b `gap −0.2` (both line edges are silent trim room). "zvoni?" fades under −50 dB at 21.13. Kenan's breath-laugh is
  at −39 dB from 21.28 (**0.15 s gap**), and his laugh burst is at 21.48.
- Every other gap is as in v3 (0.06–0.12, v07 0.38 for the dissolve back). The film is 30.08 s long (+4.7 s): the ElevenLabs actors are slower than edge,
  as in samo-da-pitam/decembar-31 (memory: never speed lines up).

### Picture (the only change): Kenan lip-syncs v08b
`lib/film.js`: `talk("#kn-mo", ["v08b"], undefined, true)`. The new `pre` flag keeps the mouth moving through the laugh before the first letter.
His mouth opens over the finish smile (the smile itself starts at finDone 20.39, as before). Zoom stills: `snaps/r4z-kenan08b/` (21.2–23.8 s:
closed smile before, open/closed on the letters, over the smile). No other picture code changed.

### New times (film 30.075 s)
v01 0.00–3.90 · v02 3.96–5.80 (ducked from 5.06, faded 5.62–5.80) · v03 5.06–7.70 · v04 7.82–9.43 · v05 9.53–11.85 · v06a 11.95–14.11 ·
v06b 14.17–16.72 · v07 17.10–18.71 · v08 18.82–21.45 · v08b 21.25–23.87 · ctaAsk 23.92–25.64 · ctaLine 25.68–28.88.
Cues: ring 2.33 · pick 3.20 · ear 3.58 · turn 5.31 · freeze/scratch 5.68 · push 5.76 · clock 7.84 · unfreeze 11.83 · ots 12.95 · tapZ 15.61 ·
done8 15.65 · back 16.75 · lift 17.50 · fin 18.09/18.65/19.21/19.77 · finDone 20.39 · cta 23.62 · ctaAll 23.92 · filmEnd 30.075.
Captions: Halo, da… 3.96–4.96 · Ja sam… 5.11–7.72 · Dvadeset 7.74–9.43 · Pričaju 9.46–11.85 · Brate 11.94–14.07 · A sad šišaj 17.03–18.72 ·
Šišaš 18.77–21.16 · Ma nek 21.85–23.82 ("Ma" spoken at 21.99 after the onset fix).

### Verified vs only measured
- `npm run check`: 0 errors. Craft warnings: "Brate, Kenan ima Chairo." on screen 1.10 s (also in v2) and the 16 px TV score (as before).
- Captions vs voice: every first word is 0.01–0.12 s after the line's −35 dB onset (v01 0.18: the take opens with a breath, so the hook
  boxes follow the word times). Scribe word starts agree with the ElevenLabs alignment within ±0.10 s on every word, except the first word after the tags
  on v05 (−0.15), v06b (−0.11) and ctaLine (−0.24). There Scribe and the signal agree, and the alignment is late.
- Line ends (voice stem, last 20 ms): all −64…−89 dB, except v02, Kenan's intentional fade (that window holds Mirza too).
- Render: frames every 0.5 s in `snaps/r4full/sheet-1..3.jpg`, overlap/freeze zooms 4.0–6.2 s in `snaps/r4z-overlap/`, Kenan's v08b zooms in
  `snaps/r4z-kenan08b/`. The whole-render frame scan (903 frames) found no one-frame outliers and no empty frames (lowest mean luma 83.7, under the CTA glass).
  The biggest jumps are the unfreeze (12.1 s) and the push (6.1 s), as in v3.
- Frame diff v4 vs v3 at matching story moments (mean |diff|, 0–255): frame 0 0.06, freeze +1 s 0.11, Zakazano +0.8 0.38, CTA +2 s 0.15, last frame 0.15.
  Higher, and caused by timing only: hook 2.0 s 1.49 (the opening drift runs to the later freeze); freeze +3 s 7.5 (the wall-clock sweep hangs off v04, which now starts 2.16 s
  after the freeze vs 1.30 s in v3); finish strokes 7.5 and admire +1 s 10.0 (the F1→F2 camera drift spans back→cta, which grew; plus Kenan's mouth
  now talking). Side by side: `snaps/r4-diff-v3v4-finish.jpg`, no artwork change.
- Audio: v4.mp4 −14.1 LUFS, true peak −1.3 dBTP. v4-tg.mp4 (scale 1080:1920, setsar=1, yuv420p, AAC 192k, faststart, −0.3 dB so the AAC
  overshoot stays ≤ −1) is −14.5 LUFS, −1.0 dBTP.
- **NOT heard by a human.** Every emotion call above is from tags, Scribe/Whisper text and pitch/energy numbers. These need the owner's ear:
  whether Sara (female) is right as narrator here or Ivan/male is wanted; whether davor-smile sounds carefree or smug; whether Kenan's stressed
  "utorak" at −9 dB muddies Mirza's "Ja" (−13 dB was tried and measures ~4 dB lower; one number in config.js); "Čero"; whether Mirza's deadpan
  reads as deadpan or flat.

### Recommendations (not built)
- Film is 30.1 s (over the 30 s default by 0.1). If it must be ≤ 30: v06a smug-laugh take is longer, so not that. Shave v07's 0.38 s dissolve gap, or
  try one more v01/v03 take set. Don't speed lines.
- Kenan stands still from finDone (20.4) to the CTA (23.6) while saying v08b. One more stroke or a trimmer flick under "Ma, nek zakažu sami"
  would match "he's cutting, smiling" better (picture change, owner's call).
- v06a alternate with a smug laugh (`marko-cero-2`) if "Brate, Kenan ima Čero" needs more attitude.
- Still open from earlier rounds: Kenan's phone reaches his ear late (3.58 vs "Halo" 4.11, now 0.5 s, better), the green pill, a wide hold before the
  grab, the wall clock, Kenan's frozen face, the record-scratch level (now on Mirza's "sam čovjek"), the hard-typed blink times.
