# Round 2, picture (P)

**Done**
- `lib/cast/cast.js`: five hair states (`CAST.hair(id, {cut1, mid, cut2, up, wind, fl})`), short copper beard, `CAST.body(id, s)` (torso, neck, collar from tiny / normal / giant), `shoulderX`, `shoulderY`, `frontX`.
- `episodes/hrabar-picture.js`: growth is `STEPS` between `/*SIZE*/` and `/*END*/`; cut 1 and cut 2 redone; camera eases in at `cover`, back out during the second growth; new bubbles; shout ("KENANE," hands on the glass, "FRIZURA!" hands in the hair).
- `lib/people2d.js`: class names only (`neck`, `tors`, `tshd`).
- `episodes/hrabar-inside.js`: `o.har = 1` and two `CAST.body` calls, so his shoulders match outside and inside.
- `tools/key.sh`, `size.sh`, `grow.sh`, `cuts.sh`, `cuts-page.sh` follow the new cues. No cue was added, `episodes/hrabar.js` is untouched.
- `npm run check`: 0 errors, 1 warning (`dead_stretch`, the known false alarm).

**Sheets**: `snaps/r2-first.jpg` (6 fps), `r2-cut1.jpg`, `r2-cut2.jpg` (15 fps), `r2-hair.jpg`, `r2-shout.jpg` (8 fps), `r2-rest.jpg` (30 stills), `size-grow.jpg`, `size-sheet.jpg`, `cuts-page.jpg`.

**Open**
- Not seen as moving video and not with sound: nothing was rendered.
- Comb moment (about 12.6–12.9 s): Kenan's own hand covers his face for a few frames.
- Whisper (3.2–4.8 s): small bubble, little movement.

**Traps**
- `CAST.body(id, s)` must run after `CAST.face` in every pose of Haris, and his state needs `har = 1`, or the arms start in the wrong place.
- In cut 1b Kenan's arm is behind Haris's head while his hand and the clipper are in front. Changing `bz1b` or `aw1` moves the layer switch (`over`): look at 7.8–8.9 s at 30 fps afterwards.
- The legs have their own clock (`legS`): the shoes land at `feet1`, `sho1`, `sho2`.
- `grow.sh` evaluates the code between the SIZE markers: keep them, and keep that block free of other helpers.
- `snaps/key/` still holds some stills of v2 under old names (03-fist, 04-stroke1, 05-grow1, 06-nedjelju, 07-necu, 08-stroke2, 09-grow2, 26-kenaneee).
