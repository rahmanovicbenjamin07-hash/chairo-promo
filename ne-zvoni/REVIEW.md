# Ne zvoni: review log

## v1 (2026-12-15): first build
Render: `renders/v1.mp4` (23.67 s, 1080×1920, 30 fps) + `renders/v1-tg.mp4` (Telegram). Contact sheet (every 0.5 s): `snaps/contact-v1.jpg`.
Measured: −14.1 LUFS integrated, sample peak −2.0 dBFS (build's true peak −1.8 dBTP). `npm run check`: 0 errors, 1 warning
(sweep_static at t=0, because the world is drawn by a clock tween; same as burek). No 1-frame flashes in a frame-diff scan (the big diffs are the whips).

Beat times (voice-driven, edge-tts word boundaries):
l1 0.05–2.76 (push to Lejla 1.30, BUZZ 2.22, punch on Kenan 2.38) · l2 3.01–4.56 (lap 2.91, palm 3.56, punch 4.54) ·
l3 4.78–6.42 (lap 5.54, flip 5.70, Mirza 5.98, Edin 6.40, punch + sweat 6.85) · l4 6.84–8.14 (two-shot 7.70) ·
RING 8.22 (music stops, wide, café turns; phone up 9.12, "Senad fade" on screen ~0.9 s before k1) · k1 "...IT." 10.19–10.73 (decline 10.79, nod 10.95) ·
n1 11.18–14.35 (turn whip 11.95, Kenan 12.80, Fade 13.04, 17:00 13.76, Zakazano 14.37) · n2 14.90–15.60 (table 14.97, card 1 15.32) ·
l5 15.90–17.78 (two-shot 15.82) · k2 17.90–19.72 (push 17.80, glance 18.50, whip to the phone 18.64, card 9 19.00) · CTA 19.87–23.06, end 23.66.

Fixed before render (from snapshots): held rigs stayed visible after their shot (display none when off); bubbles on the lap/table
phones covered the screen (now pinned to the top of the safe zone); table arms read as elbows-out (wrists brought in); wide shot
too small (k 1.5 → 1.85); TV off-frame on Senad's sofa; menu board cut by the frame edge in the Lejla push (moved left, off-frame);
added a push onto Lejla during l1 (the first 2.2 s were a static two-shot).

NOT verified / not heard:
- Nobody has LISTENED to the mix. Loudness measured only; sfx levels, the ring loop and the music dead stop were checked by numbers, not ears.
- Whisper: l1, l2, l4, n1, n2, l5, k2 match. l3 hears "Sve poruke, jesi slobodan!" (ok). k1 "Ajti" hears "A iti". CTA hears
  "Frizeru, napiši Frizeru komentar i dobiji Čero besplatno" ("FRIZER u" runs together as "Frizeru"; "dobiji"): NOT a word-for-word pass.
- Timing comes from edge-tts WordBoundary marks, not Whisper (Whisper only used as the word check).
- The lap hand (palm on the phone) is a new drawing; only seen at 4 snapshot times.
- Length 23.7 s against the ~30 s target: the lines are fast; did not pad.

Weakest shot: the lap close-ups (2.9–4.5 s, 5.5–6.8 s): the drawn palm is a flat mitt and the thighs are dark blobs; reads as
"a hand on a phone" but not clearly "under the table on his lap". Second: the CTA sits over a heavy blur of the table, a bit dark/empty.

## v2 (2026-12-15): orchestrator notes 1–3 only
Render: `renders/v2.mp4` (24.07 s) + `renders/v2-tg.mp4`. Contact sheet: `snaps/contact-v2.jpg`; changed-moment snapshots `snaps/v2a/`, `snaps/v2b/`.
Measured: −14.0 LUFS, sample peak −1.7 dBFS. `npm run check`: 0 errors, 1 warning (the same sweep_static as v1).

Changed:
1. Lap shots: the drawn hand is gone. The phone vibrates alone (shake, buzz lines, a small slide and turn on each buzz) and hops
   over face up by itself on l3. Under-the-table read: cream tablecloth hem with folds across the top, mid-blue jeans (not black)
   with seams and lit knees tucked under the hem; camera lowered so the hem and knees are in frame (bubble sits on the cloth).
   bz2b no longer "muffled" visually (no palm); the sfx itself is unchanged.
2. Senad's booking: now over his right shoulder (ne-dodje-b #mpov), the phone in the PROVEN poziv/ne-dodje-b hand rig
   (`hand()` copied as is, right-hand mirror, purple sleeve, framing {x −20, y 60, s 1.32, rot 2}). Back of his head + hood +
   shoulders in front, the room ahead (TV with the game, shelf, window, poster, rug). The phone comes up at phIn (no black screen).
   Kenan's "Senad fade" call: same proven rig (his left hand, sage sleeve; screen faces us, so the mirrored geometry), framing
   {x 96, y 380, s 1.1}, lower on k1, out at the decline. The jesi-budan two-thumb hands are no longer used.
3. TTS (edge only): k1 speak "Ajtii." → Whisper "IT." ✔. CTA speak "Frizeru, napiši frizer... u komentar, i dobij Čejro,
   besplatno." → Whisper "Frizeru napiši Frizer u komentar i dobiće je ro, besplatno." "FRIZER u komentar" now clear ✔;
   "dobij Čejro" still merges ("dobiće…") in Whisper (12 variants tried; only "pa dobij" separated it, a copy change, not applied).
   New timings: k1 10.19–10.76 (+0.03 s), everything after shifts +0.03 s; CTA 19.90–23.46, film 24.07 s (was 23.67).

Frame-diff v1 → v2 (untouched stretches, 108×192 gray): 0–2.85 s identical (0.00); 4.62–5.45 and 6.95–9.05 mean 0.1 (max 0.19,
encoder noise); 10.9–19.8 (aligned for the 0.03 s shift) median 0.3; the only bigger diffs are where an event lands 0.03 s later
(Kenan's rig exit 10.9–11.2, the whips at 15.8 / 18.55, the push at 17.85).

NOT verified: still nobody has listened. The lap phone flipping itself is a cartoon cheat (reads in snapshots, not checked in motion
by a person). Senad's face is no longer seen (no grin at Zakazano; a small head nod instead).
Weakest shot: the CTA (dark blurred table), unchanged; second: Kenan's call rig covers most of his torso on the lift.
