# Na nulu · build 4 (round 2b: review-3.md)

Newest: `renders/v7-final.mp4` (47.00 s). One of two renders used. The source matches v7. Measurements, weak shots: `REVIEW.md` round 2b. Nothing committed.

## What changed
- `episodes/na-nulu.js`: gaps, cues (new: `pan5`, `back`, `duck`, `drop`), step and cape sounds to the new timing, shop bed +0.8 dB. Words and rates untouched.
- `episodes/na-nulu-picture.js`: street geometry (`CARX`, `CKO`, `H1`, `HGO`, `HGR`), `hx(t)`, `watAt` (two men, `on` = visible), Kenan in the right-hand pane, Dino's dive, fists on a curve, falling lock starts where the blade leaves it, camera for l4, bubbles.
- `lib/engine2d.js`: two bubbles may overlap for a moment; the later one uses the second slot (not together with `also`).
- `SPEC.md`: street rows.

## Traps
- In the car shot everything is tight: Dino 158, Edin 295, Tarik 377, Haris 491, car nose 526, Kenan 622. Moving one makes two heads touch.
- While the camera is on Dino, Haris walks on to `HGO`; at the cut he stands at `H1`. That jump is hidden by the cut.
- The l4 bubble fits beside the clock only with the camera at -298 and size 0.9.
- "Kasniš!" is up 0.86 s only because l18-l19 is 0.24.

## Open
- Needs an ear: the whole balance.
- Owner's answer on the key sound (from round 1).
