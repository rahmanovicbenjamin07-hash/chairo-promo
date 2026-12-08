# Chairo — "Od kupatila" · review log

<!-- One section per round (STYLE.md §11): the owner's notes verbatim, what changed, what was measured, what was NOT
     heard/verified, the weakest shot. Every internal re-render gets its own number. -->

## Round 1 · 2026-12-07 · renders/v1.mp4 (first cut, stand-in voice)

**Your notes:**
- (script approved: "go ahead"; no notes on picture yet)

**Built:** the approved 12-line script (NARACIJA.md) with edge-tts Goran +15 %, `config.speed` 1.025. Hook in the family
bathroom (kid Kenan, mate in the dry tub with a towel), the queue of schoolkids to the street, mom knocking, the inspector +
ZATVORENO stamp, then the shop builds itself on line 4 (block 1 unchanged, started at `c.build`), bored waiting room, speakers
(music lifts) + TV/generic console, the half-cut client runs to play, "Ko je sljedeći?" with every hand up, three "Novi termin"
on Kenan's lock screen, Mirza sits at 17:00, "GOL!", Senad at 17:30, sign flip, end card. See SPEC.md for every piece.

**Measured:**
- `npm run check`: 0 errors (warnings: one-word captions, safe-zone on off-frame phone/end card, prices board behind the
  caption in the v09 phone shot — allowed as in ne-dodje).
- Length 25.47 s real (story 26.07). Mix −14.1 LUFS, true peak −1.3 dBTP.
- Speech gaps (vo.wav, −30 dB): longest 0.20 s (the stand-in's colon pause in "Pitaš: „Ko…"), all others ≤ 0.185 s.
- Scene-change scan (> 0.25): no one-frame flashes; 2 fps contact sheet of the whole file looked at, no empty frames.
- Snapshots looked at: hook frame 0, queue, knock, inspector, stamp, build, waiting room, speakers, pads, c1's run, Kenan alone,
  hands up, phone + 1 and 3 pushes, 17:00 + Mirza walking, goal, swap, sign, end card.

**Not verified:** sound is measured, not heard (no listening). Whisper `--free` pass on the mix not run. The stand-in says
"Plejstejšn"/"Čero" via `speak`; not heard either.

**Weakest shot:** v09 (the phone over the couch): the price board sits behind the caption, the couch phones are partly behind
the big phone, and the three pushes arrive 0.3 s apart (stack readable ~1.0 s before the drop). Then the hook: the kid's clipper
reads, but the cut is small in a wide-ish bathroom frame.

## Round 2 (v2, 2026-12-08)
Owner: "lets just replace the outro cta, we can use the one from … preko-puta, it has an updated outro cta; it blurs bg and most of it appears at the same time, so users can see the actual cta on time."
- Done: lib/cta.js copied from preko-puta (`quick` + `glass`); config.js `cta` block + END cues (card = end of v12 + 0.08, ctaType, ctaAll, filmEnd = end of v12 + 2.8) as in preko-puta; the `cardCta` pop removed; film.js fades the last caption and mounts ChairoCTA instead of K.endCard(). Film 24.3 s (v1 25.5 s).

## Round 3 (v3, 2026-12-08)
Owner: the ElevenLabs one-take (`~/Downloads/fifa.mp3` → snimak/tts/full.mp3) + a separate "Čestitam…" take, "its better" (`cestitke.mp3` → snimak/tts/retake-v12.mp3).
- Done: Scribe word timings, split-take into v01–v12; v12 = the separate take (one-take line kept as v12-take.mp3), gain −0.6 dB to match; voice → recording, `speak` fields removed; all cues re-timed from the words. Film 26.9 s.
- Note: Scribe hears "tko" (v08) and "svatko" (v09); captions show the script's "Ko" / "svako". Owner to confirm by ear.
