# S: the sound of round 3. Read `round3-common.md`, then `build-r2-sound.md` and `build-3c.md`
I cut the sounds of the wind, the car, the door and the boss out of `episodes/hrabar-sound.js` and made it build (38.2 s, true peak -1.0: too high). Bring it to the old standard. 0-14.5 s stays as in v3.

1. **Quiet before "Može, šefe."** (`quiet`, 0.8 s): the shop, two clock ticks, one breath on the line; the line is still open. `hang`: the falling tone, call over.
2. **King** as in v3; k7 is called after him: Kenan's voice stands further back in the room, still ≥ 8 dB over the steps and the door bell (18.54-19.84 has steps, lamp and bell under it: make room for every word).
3. **Street:** still, bright morning: sparrows, far traffic, one slow proud breath in. NO wind.
4. **The phone, one rhyme:** `ring` a normal phone ring + its buzz in a big hand, going on until `dec` (it starts in the wide shot at 20.75 and is nearer after the cut at `ph`), ducked under "Opet ovaj." but never gone · `dec` fingertip on glass, the ring dies at once, short low "call declined" tone · a short moment of only street · `ping` one light notification, clearly another sound than the ring · `page` a soft slide · `tap` the same fingertip, `ok` a small bright confirmation. No → low and short, yes → light and up. No music, no melody longer than two notes.
5. **Monday:** back in the shop, seat creaks at the end (`settle`). The boss on the phone small and polite (voice is done: +25 Hz). The shop holds its breath on "U subotu radiš." as on "Neću!".
6. The four growths, clipper, l3 as in v3.

**Check:** `npm run build`, `tools/measure.py`: -14 LUFS ± .5, true peak ≤ -1.5 dBTP, voices ≥ 8 dB over the effects (worst word too), no hole ≥ 0.4 s under -45 dB, no clicks. Whisper on the mix cut in two or three parts with `tools/hear-many.sh`: every line in order ("Opet ovaj" and "To te drži" are the risky ones). Chart `snaps/r3-sound-chart.png`. `source/sounds.md` up to date (files no longer used: name them in the report, don't delete). Write `handoffs/build-r3-sound.md` (short); say plainly what only ears can judge.
