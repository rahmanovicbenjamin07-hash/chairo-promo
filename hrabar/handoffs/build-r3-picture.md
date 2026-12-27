# Round 3, picture (P)

State: every beat of `round3-picture.md` stands and is polished once or twice. `npm run check`: 0 errors, 1 warning (`dead_stretch`, the known false alarm). Seen only as stills and strips from the page: no render, no sound. `episodes/hrabar.js` untouched, no new cue.

**Where things are**
- `episodes/hrabar-phone.js` (replaces `hrabar-inside.js`, whose copy is in `versions/v3/`): set `fon`, c.ph … c.next. `PS, PX, PY` = the phone, `FON` = the camera on him, `RED / YES` = where the fingertip lands, `WAY` + `finger()` = the same finger twice, `harP()` = his face, beat by beat. `ringAt / wave` = the buzz: ring … ring + 1.0, quiet, ring + 1.33 … dec, the same numbers as `ringF / ring2` in `hrabar-sound.js`. Change both together.
- `lib/call.js`: call screen + dark lock screen, own look. The name is one argument: `Call.html("fnC", "Ronaldo")` (for ads: "Selektor", check the width, 91 px type).
- `lib/offer.js`: untouched.
- `episodes/hrabar-picture.js`: `kingAt`, `kenAt` (king), `outAt`, `poseOut`, `pavement(pf)` = the street with its own ids (used sharp and soft). Wind, shrinking, handle, car, shout, low scene are gone from the code.
- `lib/cast/cast.js`: four moods (`waitU`, `boredT`, `glad`, `gladH`). The wind states of the hair are still in there, nobody calls them.
- `tools/key.sh`, `size.sh`, `cuts.sh`, `cuts-page.sh` follow the new cues. The old v3 stills moved to `snaps/old-v3/`.

**Sheets**: `snaps/r3-second.jpg` (6 fps), `r3-king.jpg`, `r3-phone.jpg` (10 fps), `r3-phone-big.jpg`, `r3-monday.jpg` (4 fps), `r3-cuts.jpg`.

**Traps**
- Stills compared with v3 must visit the same times in the same order: v3 against itself differs by up to 852 pixels at 14.36 s otherwise (browser edges, not the drawing).
- `sin(t * 72)` for a buzz: a multiple of 188 per second stands still at 30 fps.
- `AC` in `poseKing`: the cape goes down with a LOW elbow, otherwise the giant's arm lies across Kenan's face.
- The bubbles over the phone sit at top 402; the phone starts at 556. A bigger phone pushes "Prihvati" into the bottom 15 % or the bubble onto the phone.

**Not used any more, not deleted**: `lib/suv.js`, `lib/auto.js` (both out of `index.html`).
