# Sjedi · build 2 (stage 2) handoff

**State:** round 2 done. Current film: `renders/v7-final.mp4` (34.93 s). Log, measurements, sounds and licences: `REVIEW.md`.

**Where things are**
- Times: `episodes/sjedi.js` (`cues`, `xcues`), never in the picture. New in round 2: `hnd3 dop3 rel3 shut3` (Tarik and the door), `grab13 out13 back14 in14` (Haris and the door), `hin at sitH fall backE` (the walk to the chair).
- Picture: `episodes/sjedi-picture.js`. `leaf(u, y)` = any point of the door leaf; `swing()` = an arm from one pose to another by its angles (no elbow flips); `hOut(t)` = Haris is drawn outside, behind wall and glass (`harO`, `hro0/1`, `harG`), c.sh13 … c.close15; `capeR` = the cape in Kenan's hands; `kFront(t)` = Kenan drawn in front of the chair.
- Haris's look: `lib/cast/cast.js` (`HAIR.harisF`, `LOOK.haris`). His arms take `L.haris.skin`.
- Strip clipper level: `clip` in `episodes/sjedi.js`, the "cut" entry (−9.6). The limiter eats part of any further rise.

**Tools:** `tools/key.sh` key stills · `tools/seq.sh out.jpg cols width t0 t1 step` frames from the page · `tools/cuts.sh renders/vN.mp4` cuts · `tools/levels.py`, `tools/quiet.py`, `tools/hear-lines.sh` · `tools/final.mjs`.
`npm run check` leaves a `warmCheck.js` helper with a headless Chrome running for about 5 minutes: stop your own by PID.

**Open:** nobody has listened to it; weak shots are listed in REVIEW.md round 2.
