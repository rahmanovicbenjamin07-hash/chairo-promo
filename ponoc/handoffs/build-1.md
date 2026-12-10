# ponoc · build handoff 1 (2026-12-09)

State: round 1 built and rendered (renders/v1.mp4 = the first pass, renders/v2.mp4 = current, ~39.9 s). Waiting for the owner's notes.
- SPEC.md filled; REVIEW.md round 1 logged (weakest shots, not verified); TTS-PROMPTS.md written for the final v3 voices.
- Voices: edge stand-ins (config.js voices, tempo 1.08). No ElevenLabs key in .env.
- Code: lib/film.js (the whole film; arm IK = armAt(), shoulder S0), lib/dz.js (poziv Raspored, patched in film.js),
  tools/build.mjs (poziv 108 BPM groove + the reversed-music rewind at cues.rewind).
- Every time lives in config.js cues. Length budget is tight (≤ 40 s): any added gap must come out elsewhere.
- Open questions for the owner: see the end of REVIEW.md round 1 and the build report.
Next step: the owner's notes → round 2 (build only the notes; recommend creative fixes). Final voice → snimak/tts/ + transcribe.

## Round 2 (2026-12-09)
Current render: renders/v6.mp4 (39.97 s). REVIEW.md round 2 has the full list.
- Voices are Bosnian only, and every line was transcribed back.
- Icons: the CSS svg rule is fixed.
- Phones are upright and centred.
- One set of brows.
- Gaming room for Mirza, with the over-the-shoulder phone in his hand (#mrig).
- DJ rewind SFX (CC0).
- Morning reordered: stretch, then coffee, then phone.
The length is at the cap (39.97 s): any added time must be cut elsewhere.

## Round 3 (2026-12-09)
Current render: renders/v8.mp4 (37.23 s). REVIEW.md round 3 has the full list.
- New `lib/hand.js` (PhoneHand.make): a one-silhouette left hand for a phone, in phone points. It is used for Mirza (#mhb/#mhf, hoodie cuff) and for Kenan's morning phone (#khb/#khf inside kph.root, bare forearm). The study is in `snaps/hand-study.png` / `snaps/study/hand-study.html`.
- vo[]: v02 → v02a + v02b ("A opet telefon!", `gain` +2.5 dB, louder/lower/faster edge voice). v04 → v04a + v04b.
- build.mjs:
  - edge lines are trimmed to the voice (−50 dBFS), so a `gap` is now real silence
  - per-line `gain` (dB) in the mix
  - tts.py takes `volume`
- people.js: the face's lips are `#<id>-lips`. A smile hides them; there is no skin patch any more (which erased the beard).
- Morning shots: #k-am (blurred morning-bedroom POV) replaces the wooden table from lockAM.
- There is room under the 40 s cap now (37.2 s).
Next: the owner's notes on v8. The final voice (TTS-PROMPTS.md) will bring v02b's real emotion.

## Round 4 (2026-12-10)
Current render: renders/v10.mp4 (31.84 s; v9 = first pass). REVIEW.md round 4 has the full list.
- No ring close-up: the ring is heard over the bed (nightstand glow `#nsGlow` + buzz). The `#kshot` night lock-screen DOM is still built but no longer shown at night.
- lib/cta.js = preko-puta's copy (quick + glass). config.cta is quick/glass, ask false. The CTA cues (card/cta/ctaType/ctaAll/filmEnd) are written in config.cues; ChairoCTA.cues is no longer called.
- Rewind audio = the bed spun back (build.mjs, REW_SRC/REW_GAP/REW_GAIN, the varispeed ramp). assets/sfx/dj-rewind.wav is unused.
Next: the owner's notes on v10 (listen to the rewind; the CTA voice choice: one line, no ask).

## Round 5 (2026-12-10)
Current render: renders/v12.mp4 (32.60 s; v11 = first pass). REVIEW.md round 5 has the full list.
- Bed camera 0 → split is ONE baked path in film.js (`CAM1`, the ring drift toward his nightstand); the scene is drawn 320 px past the right edge.
- lib/cta.js has a new `focus` layout (one centred block: line / comment pill with FRIZER typed / line); config `cta: { focus, glass }`. Cues in config: cta = "Napiši", ctaType = "frizer", filmEnd = L.e(cta1) + 1.2.
- CTA voice = vo `cta1` (narrator). ChairoCTA.vo is no longer pushed. build.mjs: an empty `cap` part = no subtitle for that part.
Next: the owner's notes on v12.

## Round 6 (2026-12-10)
Current render: renders/v13.mp4 (31.83 s). REVIEW.md round 6 has the full list.
- vo: v11 → v11a + v11b (gap 0.02; heard silence ≈0.14–0.18 s). cta1 → ctaQ (the question, with a subtitle) + ctaC (gap 0.05, noCap; the glass on "Napiši", FRIZER types on "frizer").
- The cues use v11a/v11b/ctaC; filmEnd = L.e("ctaC") + 1.2. The old assets/vo/v11.* and cta1.* are unused (cached, untracked cta1).
- Edge can't make ctaQ rise; the final voice (TTS-PROMPTS.md) should.
Next: the owner's notes on v13.

## Round 7 (2026-12-10)
Current render: renders/v15.mp4 (30.98 s); v14 = the first pass (the subtitle hid the blanket). REVIEW.md round 7 has the full list.
- ctaQ starts the outro: gap 0.27 (≈0.4 s heard), noCap. The glass + the question as the CTA's top line on "Hoćeš" (cues.cta), and the in-place swap to the block on "Napiši" (new cue ctaSwap). lib/cta.js focus has `question` / `questionSize` and #cc-tq/#cc-t1/#cc-fp/#cc-t2.
- v09 is one sentence, one subtitle, `maxPause: 0.12` (new in tools/build.mjs: closePauses). The blanket pull is ONE eased move blanket → blanketEnd (= morning). #caps y 200 for the bed2 shot.
Next: the owner's notes on v15.
- Round 7b: renders/v16.mp4 is current. "Napiši u komentar" starts after the question has gone (ctaSwap + 0.17). A subtitle ends on the first cut after it starts (lib/film.js captions).

## Round 8 (2026-12-10)
Current render: renders/v17.mp4 (31.00 s). REVIEW.md round 8 has the full list.
- The wife's blanket pull is now `lib/blanket-hand.js` (loaded after hand.js):
  - `defs(skin, sleeve, tint)` builds #kBlanket (kbBody/kbBand/kbLine/kbFold) and #zArm (zSleeve/zSleeveSh, #zHandG with #zh-hb back, #zh-lip, #zh-th thumb).
  - `pose(u, rel)` returns path strings + the hand transform. film.js bakes them at 30 fps from cues.blanket → cues.letGo (new: L.e(v09)) → blanketEnd.
  - The geometry constants (shoulder, grip G0/G1, chin peak P0/P1, hand scale, lean, face clip) are at the top of the file. Study: snaps/study/wife-hand-study.html.
- Her lying face has `#zlSmile` (shown at letGo, with #zl-lips hidden).
Next: the owner's notes on v17.

## Round 9 (2026-12-10)
Current delivery: renders/ponoc-v18-1.05x.mp4 (36.63 s, 1.05×); renders/v18.mp4 / v18-final.mp4 = 38.48 s on the recorded clock. REVIEW.md round 9 has the full list.
- Voice = the owner's ElevenLabs v3 takes, `voice: { provider: "recording", lines: "snimak/tts/{id}.mp3" }`, no tempo. v01-02.mp3 split with `to` + `join` (v01 to 1.90 tail 0.1, v02a to 4.03 tail 0.12).
- Word times: snimak/tts/<id>.json (Whisper medium, hand-fixed from the envelope); raw Whisper in <id>.whisper.json. No ElevenLabs key in the repo (.env missing), so no Scribe.
- tools/build.mjs fileLine: `maxPause` and `gain` now work on recorded lines (v09 maxPause 0.12).
- tools/final.mjs: `config.delivery.speed` (1.05) or `--speed` → renders/ponoc-<name>-<speed>x.mp4 (atempo + setpts, 30 fps, CRF 17, LUFS kept). Next render: `npm run render -- -o renders/v19.mp4 --no-browser-gpu && npm run final -- renders/v19.mp4`.
- The edge stand-in config (`voices{}`, assets/vo/*) is kept but unused.
Next: the owner listens (v05 "Reci mu", the ctaQ rise, pacing at 1.05×).

## Round 10 (2026-12-10)
Current delivery: renders/ponoc-v19-1.05x.mp4 (36.63 s, 1.05×); renders/v19.mp4 / v19-final.mp4 = 38.45 s on the recorded clock. REVIEW.md round 10 has the full list ("Fewer hands").
- lib/blanket-hand.js is no longer loaded (the file is kept, unused). In the "U ponoć" shot she leans her head onto his shoulder: `#znLean` (inside #znLie, which is now drawn after #knLie), one tween cues.blanket → blanketEnd. cues.letGo is unused.
- lib/hand.js is rewritten (the same API, PhoneHand.make → { back, front }): a heel + one thumb on the bottom-left corner bezel, and no fingers on the right. Rig sizes: RIG scale 1.62, KAM { scale 1.6, y −70, rScale 1.64, rY −76 }.
- lib/film.js `earHand(skin, phoneId)`: a plain fist + a slim phone in front. Mirza's arm is SH/EL/wr in the m-svg block. Kenan's arm is #kArmF (skin, from S0) under #kArmU (t-shirt sleeve, butt hem) + a shoulder circle. #kPhE (the phone in his fist) is hidden during the reach and after the rewind put-down. #kReach is gone.
- Quality-gate crops: snaps/r10/ (01–24). The script used was scratch-only: a snapshot at the shot start/mid/end, then a 100 % ffmpeg crop.
Next: the owner's notes on v19.

## Round 10b (2026-12-10)
Current delivery: renders/ponoc-v20-1.05x.mp4 (36.63 s); renders/v20.mp4 / v20-final.mp4 = 38.45 s on the recorded clock. REVIEW.md round 10b has the full list.
- Morning: there is no stretch. Kenan's torso + head = `#ksBody` (a y rise) + #ks-all (the head turns −5° → 2°), and the smile fades in. #ksArms is gone. The wife's mug: the ellipse hands → sleeve "paws" in #zsMug.
- Split: #mzPad = just the controller on the couch cushion; the new `#mzArmL` = his left arm hanging, with the sleeve out of frame. The c.chip pad-tap tween is removed; cues.chip is now unused in film.js.
- Crops: snaps/r10b/ (01–06).
Next: the owner's notes on v20.

## Round 11 (2026-12-10)
Current delivery: renders/ponoc-v21-1.05x.mp4 (the only file of the round; the intermediates were deleted). REVIEW.md round 11 has the full list.
- The rig is back. `rigHand(back, front, id, skin, sleeve, mirror)` in lib/film.js = ne-dodje-b `hand()` ported as is; sleeve null = a bare forearm.
  - Mirza: #mhb/#mhf, mirror (right hand), hoodie; RIG = ne-dodje-b MAPP (−20, −40, 1.4, 2°).
  - Kenan: #khb/#khf inside kph.root, left hand, bare forearm; KAM 1.4 / 1.45.
  - No blur on #mroom-in or #k-am, no #mdim.
- `earHand(skin, phoneId, cuff)` = ne-dodje-b's night-call hand, turned −90°, ×1.62.
- lib/hand.js and lib/blanket-hand.js are deleted.
- tools/final.mjs deletes the source render + -final after writing the speed file (`--keep` keeps them). One render per round: `npm run render -- -o renders/vN.mp4 --no-browser-gpu && npm run final -- renders/vN.mp4`.
- Crops: snaps/r11/ (01–12 + cmp-*.png against ne-dodje-b v12).
Next: the owner's notes on v21.

## Round 12 (2026-12-10)
Current delivery: renders/ponoc-v22-1.05x.mp4 (34.83 s; 36.55 s on the recorded clock; the only file of the round). REVIEW.md round 12 has the full list and the transition table.
- v11b "Tvoj telefon šuti." is removed (vo, subtitle, cues.proof + its row bands). ctaQ gap 0.32 = 0.40 s heard after v11a.
- TV game: `GAME` + `game()` draw one long world (`#gN-world`), `#gN-coins`, `#gN-pl`; `gameAt(t)` drives both TVs on film time at 30 fps (linear scroll −60·t, sine hop and coin bob). No modulo anywhere.
- Transitions: `#xf` veil (index.html, z 28) + `dip(T, colour, clip)` in lib/film.js, D = cues.xfD (0.36). Cues xfSplit / xfRwIn / xfRwOut / xfBed2 / xfMorning / xfLockAM (= the old cut cues). The swaps happen ON the cue, under the full veil. The split no longer slides Mirza's half; the rewind entry is a full-frame dip with #bcam set (y 0, scale 1.05) under it; the shudder has a sine envelope.
- Frame checks: snaps/r12/ (f/ every frame around each transition, sheet-*.png, tv-*.png).
Next: the owner's notes on v22.
