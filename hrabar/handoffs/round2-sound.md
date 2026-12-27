# S: the sound of round 2. Read `round2-common.md` first, then `build-3c.md` (how the sound works)
I already took out the sounds of the cut second call and made it build. `assets/audio/mix.wav` runs (45.4 s, -14.3 LUFS).

1. **One call:** the line stays open from 0 to `c.hang`: a very quiet phone line/room under it if it helps, never a hiss you notice. While his hand is over the phone (`cover` → `ans`) that line is gone or muffled. A soft hand on the phone at `cover`, off at `ans`. No ringing, no beep before "Dolazim.".
2. **l3 is whispered up to Kenan:** closer and a bit softer than l2, but fully readable (no pitch or speed change, no new take needed unless you find a way that stays clear with Whisper).
3. **The rule in sound:** four times the same small sentence, clipper (or comb) → he grows. Cut 1a `bz1a…bz1b` + `g1`, cut 1b `bz1c…bz1d` + `g1b`, cut 2a `bz2a…bz2b` + `g2`, comb/quiff + `g2b`. The growing starts while the clipper is still running, so both must be heard: the clipper loses a little speed and pitch under load, the growing is lower and wider. The four growths are one family, each clearly bigger and lower than the one before (the first small, the last with the two big shoes `sho1`, `sho2`). Leather, wood and cloth as in v2: no boing, no riser, no whoosh. The locks: `fall1`, `fall1b`, `fall2`. Shoes on the footrest: `feet1`. `clip` in `hrabar-sound.js` needs the new pass `bz1c…bz1d`; the ride of the clipper in his hand needs the new gaps.
4. **"Neću!" (l5):** the shop holds its breath as it did on "Neću." in v2.
5. **l8 is now two shouts, "KENANE, FRIZURA!" (24.38-26.33):** check level, echo and the cut into the shop (`voiceCut`), the small steps and the engine under it.
6. Everything else as in v2.

**Check:** `npm run build`, `tools/measure.py`: about -14 LUFS, true peak ≤ -1.5 dBTP, voices at least 8 dB over the effects while they sound (worst word too), no hole ≥ 0.4 s under -45 dB, no clicks. Whisper large-v3 on the whole mix, every line in order. Chart `snaps/r2-sound-chart.png`. `source/sounds.md` up to date. Write `handoffs/build-r2-sound.md` (short), and say plainly what only ears can judge.
