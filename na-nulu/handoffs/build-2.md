# Na nulu · build 2 (stage 2: fixes, motion, sound, renders)

Newest: `renders/v2-final.mp4` (31.70 s). Two of three renders used. Measurements, sounds, weak shots: `REVIEW.md` round 1. Nothing committed.

## review-1, point by point
1. Finger: new `pointH`, index at the edge of the fist, thumb across. Conducting = `flatHand` (open palm).
2. Lane: tapered mask (`TAPER`), skin only inside the round skull, fades into the forehead, fine stubble.
3. Closer framing: see "Differs" in REVIEW.md for the exact factors.
4. Edin stands behind the bench, Tarik sits lower in front; both faces free in frame 0 and in "Uuu".
5. Choir: three bubbles, engine option `B.also: [{ who, lines, top, cx, kk }]` (`kk` = size, `tl` = longest tail). The `tails` option is gone.
6. Haris: phone at his screen-left ear, goes down as he knocks with the other hand, between Tarik and Dino.
7. Close-up: Haris is off from `c.face` to `c.run`; in the run he walks past the window.
8. Fists closer to Dino's head, Kenan further right; `fist` has a solid palm now.
9. "Jesam!": closed happy eyes (`smug`). 10. Kenan: `dryS` (half lids, small smile). 11. Two folds. 12. Clock left out.
- Length 31.70. l1: full stop version; there is a clear vowel before the "p" in the spectrogram and Whisper hears "u pet".

## Other changes
- The chair, mirror and sign moved 40 to the left (`CX = -40`), so 17:03 fits closer with the clock.
- Kenan stands behind the shop window from the first street frame, hidden by Haris, so he is revealed when Haris leaves. No cut there any more: Dino takes one step to the frame and the camera goes along.
- After the knock Dino's grin freezes; it slides off in the close-up.
- The headrest is hidden while Dino sits (it looked like hair behind the bare head).
- `tools/audio.py`: `nd` (not ducked), `lp`, `step` (each hit quieter), voice `fx: "glass"`. A sound's length may be a function of the cues (laughs end with their man).
- `tools/loud.py` = loudest effects. `cuts.sh`, `gaps.py` use this film's cues. `seq.sh` and `key.sh` can run side by side.

## Traps
- An arm that swings past a neighbour: use the last argument of `armFK` (shorter in the middle of the swing).
- Dino's stretched arm and the phone are drawn after Kenan's body (`dino1`), Kenan's hanging arm before them (`k3L`).
- Phone readable time = `c.k21 - c.up`; keep it ≥ 2.2 when gaps change.

## Open
- Needs an ear: laughs, "Uuu", swallow, sigh, the whole balance.
- Weak shots 1-5 in REVIEW.md.
