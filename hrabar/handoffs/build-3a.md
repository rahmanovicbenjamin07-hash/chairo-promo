# Build 3a: the picture 0 → c.ins and c.next → end

State: every beat stands and is polished once. `npm run check` 0 errors (1 warning `dead_stretch`, the known false alarm). Seen only as stills and strips from the page: no render, no sound.

## Where things are (`episodes/hrabar-picture.js`)
- `shot(t)`: A → M1 (promise) → S1C (stroke 1) → A → S2C (stroke 2) → A → SIX/SIX2 | KING | OUT → OUTC (handle, car) → K8/K8B (shout) | Monday A → K15. After both strokes the camera is back early (`g + .38`), so the growing is seen against a still room.
- `stand(o, X, feet, crouch)`, `foot()`, `flow()`, `legsStand` / `poseLegsStand`: a standing man with planted feet; hips drop by themselves when a step is long. `kingAt`, `outAt` = his poses; `poseKing`, `poseOut` = arms, lamp, cape, door, car, leaves.
- Arms are blended as angles (`fk`, `angs`, `reachA`), so they keep their length. `poseFree` = the giant's free hand (heart, finger).
- `poseKen`: stroke 1 from the ear up (`edge()` ties the blade to `hairAt().cut1/cut2`); stroke 2 from behind: Kenan takes one step behind Haris, arm in its own layer (`…m`) behind Haris's head; comb in his other hand (`kCb` in front, `kCbb` behind the chair).
- `lib/suv.js`: `SUV.svg(id)`, `SUV.pose(id, { x, y, roll, dive })`, nose left, 440 high, wheel 190.
- `lib/cast/cast.js`: ragged edge under the clipper (`rag`), new mood `half`.
- Tools: `key.sh` (42 key stills, whole film), `cuts.sh`, `gaps.py` on this film's cues; new `cuts-page.sh` (cuts without a render). `gaps.py` and `cuts.sh` have not been run.

## For the sound
Cape lands on the chair's armrest at `c.kcape + .32`. Lamp is hit at `c.lamp`, swings about 1 s. Leaves from `c.leaf`. Small steps outside: `turn + .14`, `turn + .24`, `back1 + .12 / .22 / .32`. Comb `comb … quiff`. Kenan's step `in2 - .18 … bz2a`, back `bz2b … g2 + .24`.

## Different from the script / stage 2
- `six` is an eased move, not a cut (the two pictures are too alike for a cut).
- Kenan stands at x -125 in the king shot (as in the next scene), not at -208: there he would stand in the door.
- The cape goes on the armrest, Haris takes it off himself. No bell is drawn, the quiff hits a lamp.
- Of the SUV only bonnet, headlight and front wheel are in the picture.
- Outside he does not look at his hands (no time), he goes straight for the handle.

## Fix 1 (list: `fix-3a.md`)
Only `episodes/hrabar-picture.js`; no line time, no cue changed. The picture is different at 12.0-19.3 s and from 35.0 s on; 24 stills in between and before (0.5 … 34.6 s) compared with the old file: pixel for pixel the same. Not rendered, not seen in motion with sound.
- **The bow:** `st.pitch` (< 1 = the shirt gets shorter from the hem up, head and shoulders come down) is known to `onHead` and `shl` and drawn by `bow(id, st)`, always right after `P2.pose`. Knees only 20 units, lean + head 8° together, quiff pressed by `press()`. From `UNDER` (c.duck + .17) the wall above the door, with its own clock `ckO`, lies in front of him; outside the same until `CLEAR` (c.out + .1). Hand on the frame: `JAMB`, `JAMBO`; the arm behind his back has its own layer behind the legs (`kkB`, `hxB0`). The king camera drifts 61 units left (`KING2`) so that the doorway is in the picture. Kenan leans out to look after him.
- **The handle:** the arm swings until c.st2 - .22, is on the handle at c.bell1 - .12, elbow out, then goes straight on to the door frame.
- **l6:** mood `cool` until c.brow, talking mouth = `grin()` (class mG, open with the voice), eyes 3.6 / 2.4, no blink from c.point - .1. The finger comes from below (`Hp` in `poseFree`), chin and neck are free.
- **K15:** `from(-150, 9, 3.2)`, the camera moves c.k15 - .2 … + .3; bubbles top 408, cx 286, `kk .92`; "Neću." goes away at c.k15 - .14, before the camera carries its tail to the phone.
- Trap: a clip edge across the mirror leaves a light 1 px line; let the edges of such a strip end on plain wall or under the frame.
