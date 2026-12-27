# Na nulu · build 5 (round 3: round-3.md)

Newest: `renders/v9-final.mp4` (43.17 s; v8 + a slower, louder l4, see REVIEW.md "v9"). v8-final: 43.10 s. One of two renders used. Source matches v8 (the mix was rebuilt once after the render, same timing). Details: `REVIEW.md` round 3. Nothing committed.

## Traps
- l2: `say` must keep "minutt" (with "minut" the voice adds an "a") and `keep: 0.18` (a shorter one cuts the t off). A new rate or voice = check the waveform after the t again, not only Whisper.
- The call: the phone is in Dino's screen-left hand, `heads.phone` is computed from that arm (155, 178). Changing the arm angles in `pose` means changing them there too.
- `grinW(id, k)` draws the shut grin (k 0-1); it is reset to 0 outside the call.
- `c.d17` = the cut to the chair (hangs on `e("l16")`), the name is old.

## Open
- Needs an ear: the whole balance, "minut", "Dođi na nulu!".
- Offered to the owner, no answer: a cut to the bench on "Uuu"; a key jingle.
