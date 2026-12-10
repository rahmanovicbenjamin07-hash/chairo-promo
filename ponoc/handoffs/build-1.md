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
