# Sjedi · build 3 (round 3) handoff

**State:** round 3 done. Current film: `renders/v11-final.mp4` (30.03 s). What changed, measurements, sounds and licences, weak spots: `REVIEW.md` round 3.

**Where things are**
- Cues (`episodes/sjedi.js`): `hal slap run dop dop1 thr` (shout, he runs, the door is ripped open, over the threshold) · `ext stopX geyes glaugh cover turnX` (street) · `ret thr2 slam turn7` (back in, slam, he stomps off) · `bench2 sit down down1 calm` (bench).
- Picture (`episodes/sjedi-picture.js`): Tarik exists four times with own mask ids (cast.js): `p_tarik`, `tarO` (beyond the threshold), `tarX` (street), `tarB` (in front of the bench). `gait()/stomp()` set `st.gait`, `legsAt()` draws legs with knees, `pump()` = running arms, `slide1()` = the covering hand straight up/down past his shoulder. New set `out` = the shop front on the street, posed by `poseOut()`; the camera follows `xRun(t)`.
- New mouths in people2d: `mE` (teeth together), `mL` (open laugh); `st.flush` = red face, `st.mouth` = bigger shouting mouth. Moods in cast.js: outrage panic rage fume roar. Engine: `B.k` = bigger bubble.
- Mix (`tools/audio.py`): `fx: "shout"`; bed bus that is never ducked (`beds` option `flat: 1`); `rides` = a clipper with level and pitch over time, `Z.rides(c, L)` → `[source, [[t, dB, pitch], …], pan]`.
- Levels: effects in `sfx` (peak dB), `bedGain` moves the whole shop bed, `duck` = effects under a voice. Tools: `tools/gaps.py mix timing.js [mix2 timing2.js]` (loudness between lines), `tools/levels.py` now also prints voiced frames only.

**Traps**
- Paint order of Tarik changes at `thr`, `thr2`, `bench2`, `sit`: if his path or those cues move, check that his body is inside the door opening at `thr` / `thr2`, or the wall cuts him.
- The salon bed starts at 11.1 s of the file and must not run past 40.8 s (a voice burst): there is only about 29.7 s of it, the last 0.3 s fall under the outro fade.
- `npm run check` leaves a `warmCheck.js` process: stop your own by PID (check its folder with lsof).

**Open:** nobody has listened to it.
