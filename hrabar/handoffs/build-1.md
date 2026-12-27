# Build 1: the size, seven stills, the base for stage 2

State: runs as "hrabar", placeholder edge-tts voices (story 37.4 s + CTA = 40.4 s), `npm run check` 0 errors, 1 warning (`dead_stretch`, the known false alarm). Nobody has listened to the sound. No render made.

## Where things are
- `episodes/hrabar-picture.js`: new. `sizeAt(t)` is THE size (`TINY .5`, 1, `BIG 1.6`), `hairAt(t)` the hair. In the chair `poseSeat` makes everything below the head from `s` with `k3(s, tiny, normal, giant)`: legs `legK`, cape `CP`, phone hand `FG`/`OFF`, elbows. Change a key drawing there, never per shot.
- `lib/cast/cast.js`: Haris, Šef, Kenan; `CAST.hair(id, {cut1, cut2, up, wind, fl})`, `CAST.face(id, turn)` after `P2.pose`; all moods. A mood that does not exist crashes the page ("reading 'includes'").
- `lib/engine2d.js`: bubble option `tag: "ŠEF"`. `lib/people2d.js`: `L.sole`.
- `tools/size.sh [names]` → `snaps/size/*.jpg` + `snaps/size-sheet.jpg`; `tools/grow.sh` → `snaps/size-grow.jpg` (+ `snaps/grow/g1…g6`). Both take their times from the cues.
- `tools/build.mjs`: `same: "l1"` = the same recording again (l13).

## Numbers
- Cameras (`from(x, top, k)`): shop A = `(CX-8, -62, 2.4)`, street OUT = `(66, -170, 2.02)`, low LOW = `(-268, 214, 3.6)`. s1, s2, s3 and Monday are exactly A.
- In the chair the hip stays on y 568 (`st.y = SEAT - FY + 132*s`). Kenan x = CX-168. Phone 34 x 68 units at every size. Door handle y 312-386, same inside and outside.

## Decisions
- Giant sits with one hand on the armrest (not on the knee: the short forearm looked like a stump). His bubbles are smaller (`kk .76`), there is only a strip free on the right.
- Kenan holds the clipper in front of his chest whenever he is not cutting; raised, his arm crossed his own face. When it is down it is drawn behind the chair (`k1Rb`, `kT1b`, `kF1b`).
- The giant's left arm lies UNDER the cape (`f0u`, `hKn`) and comes out by itself when the cape gets too short.
- s5: he reaches for the handle and is too short, instead of both hands in the hair (that pose is there just before, `c.gust + .5`).
- `lk()` keeps the pupils inside the white.

## Still to do (stage 2)
- Only three cameras exist; all closer shots, walk to the door ("king": the chair is simply empty now), run back in, SUV, door opening, comb, cape off, CTA picture, sfx, real voices.
- Low shot: the door is shut behind them, Kenan does not move, all three stand from `c.ins` on (the boss should arrive).
- `cut2` in motion: the long side is cut off along a straight horizontal line; needs a ragged edge or the clipper in front of it.
- `tools/key.sh`, `cuts.sh`, `gaps.py` still have na-nulu's cues.
- `SPEC.md` says the cape never changes size. Drawn, it is a cheat: tent 280 wide, bib 134 wide.
