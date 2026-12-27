# Build 2, part 1: voices, times and cues are locked. The picture is still stage 1

Stopped here on purpose (context full). **Done: part A of `stage-2.md`. Not started: part B (picture) and C (checks), except what is written below.** The page runs on the new cues, `npm run check` passes. Film 41.9 s (SPEC allows 35-42, stage-2 wanted 37-41: if you need time, take it from `king`, not from the voices).

## Done
- `episodes/hrabar.js`: lines, gaps, all cues for the whole film. `config.js`: base rate +0 %. Per line -12 … +5 %.
- `tools/shout.py` (new) → `assets/vo/l8-shout.wav`: "KENANEEE!" out of Goran, last vowel held. Used by `raw:` (new option in `tools/build.mjs`). Made with `AT=.92 python3 tools/shout.py 315 .7 l8-shout`.
- `say` with a comma in l12 ("Meni daj, u pola osam.") and l15 ("hrabar je, svake"): without it Whisper hears "daju" / "hrabare". The pause is trimmed to 0.1 s.
- `tools/pace.cjs` now counts lines from 2 syllables on. Unused takes deleted from `assets/vo`.

## Lines (s)
l1 0.10-1.15 | l2 1.31-2.57 | l3 2.99-5.16 | l4 7.76-8.60 | l5 8.82-9.45 | l6 11.97-15.08 | l7 15.78-16.39 | l8 21.74-22.94 | l9 24.16-25.70 | l10 25.85-26.57 | l11 26.82-28.84 | l12 29.06-30.77 | l13 33.07-34.12 | l14 34.34-34.96 | l15 35.34-38.61 | cta 38.86-41.00
4.89 syllables/s in all, median 5.14, fastest line 5.95 (l4, 5 syllables in 0.84 s; at rate 0 it was 6.76). Whisper: all lines right except l8, heard as "Ćenane!" (other takes: "Kena me", "Kjena me").

## Cues (all in `episodes/hrabar.js`; the sound agent needs these)
- Call 1: `nod lap fist`. Stroke 1: `in1` camera in, `clk1` clipper on, `bz1a-bz1b` stroke, `fall1` lock falls, `g1-g1e` grows, `feet1` shoes on the footrest. `ring`, `ans`.
- Stroke 2: `half` half a smile, `in2`, `bz2a-bz2b`, `fall2`, `comb`, `quiff`, `g2-g2e` grows, `sho1 sho2` shoes on the floor.
- `six` cut to the l6 camera, `hart` hand on the heart, `point` finger at the phone, `quiet`, `brow`, `swal`, `hang` call ends.
- King: `king` cut, `kcape` cape off, `st1 st2 st3` steps, `lamp` quiff hits the lamp, `bell1` door, `duck`. Street: `out` cut, `leaf`, `gust`, `wreck`, `grab`, `s0-s0e` shrinks, `turn`, `jump`, `land1`, `car` rolls, `carS` stands, `back1` runs to the glass.
- Inside: `ins` cut, `hnd` handle, `bell2` door swings in, `drop`, `land2`, `two` camera to the small ones, `up11` camera up and back, `cape2` green cape, `low12` camera down, `pull` pulls the T-shirt.
- Phone: `app` camera in, `ping`, `page` stands, `tap`, `ok` answer + toast. `next` cut to Monday, `k15` camera to Kenan, `cta`, `filmEnd`.

## Plan for the picture (worked out, NOT built or tested)
Units = world units, camera = `from(x, top, k)`.
- **shot(t)**: A → push at `in1` (k about 3.4 on head + Kenan's hand) → back to A during `g1` … `g1e-.15`; same at `in2` / `g2`. Cut at `six` to about `from(50, -45, 2.05)`: giant's head at px 360, half of Kenan's face on the left as the ruler, bubble full size (`kk` 1) at mouth level 540-1020 px, the phone below it.
- **King**: about `from(-115, -215, 2.1)`: door, chair, lamp in one picture (door frame top y 142, standing giant's quiff top y about -150, so a pendant lamp round x -130, y -120 … -90 is out of frame in A). `P2` legs only rotate: use `noLegs` + own two-segment legs (as `poseLegsSit`), feet planted, body dips at each step. He starts to duck in front of the frame, cut, outside he comes up out of the duck at `out`.
- **Street**: tiny stands at x about 45 (outside handle x about 11). SUV new, side view, nose to the left, at true scale (440 high, wheel about 190), front wheel centre about x 260, ground y about 735, in front of the pavement. Camera eases right a little when it comes.
- **Door inside**: the door is hinged left (x -365), handle at u .95, opens towards us (`doorAt(a)`). The chair (x -206 … 126) overlaps the door in A, so shift the chair group about +190 in the low shots only (other viewpoint, parallax). Kenan x about -125, Haris about -50 behind his leg, camera about `from(-186, 84, 3)`. Boss under the handle, left hand on the bar beside his head, right arm under the chin; behind the glass while the leaf is nearly shut, in front of the leaf from about 15 degrees. He lands about x -262, steps to about -200 before l10.
- `two`: about `from(-150, 215, 3.9)`. `up11`: about `from(-140, 46, 3)`. `low12`: back to `two`.
- **Phone**: 34 units wide, 650-680 px means k about 19-20, so only about 57 units are in the picture: put the phone's left edge over his cheek/ear so that one whole eye stays visible. Screen 29.2 x 62 units = a 390 pt canvas scaled (about 1.5 px per pt).
- `k15`: ease from A to about `from(-150, 130, 3.4)`, Kenan looks at us, giant partly in.

## The app page (read in the code, so it needn't be read again)
Header: close X left, title "Obavijesti". Card radius 24, mt 12, px 20, py 40, centred: portrait 144 round · 13 pt ink-2 "Kenan ti nudi stalni termin" (mt 24) · Inter bold 28/34, -0.7: "Svake sedmice ponedjeljkom u 7:30" (mt 4) · 13 pt ink-2 "Šišanje · 30 min · 15 KM" (mt 8). ListGroup mt 12, two rows without chevron (icon 18, overline, title): "Prvi termin" / **"Pon 18.1."** (`dayLabel` → `formatWeekdayDate`: short weekday + day.month., NOT "Ponedjeljak, 18. januar" as in NARACIJA.md; the short weekday itself I took as "Pon": check `dates.weekdayShort`), "Gdje" / "Brko Barber · Ferhadija 12". NoteLine mt 14, cycle icon 16: the text in NARACIJA.md. HelpLink mt 12 (question `seriesOffer`). BottomActions row, gap 10: "Ne, hvala" secondary, "Prihvati" primary. After the tap: success toast "Stalni termin je prihvaćen" (`src/lib/toast.ts`, not read yet) and the page slides away. `../sjedi/lib/app-screens.js` = a port on the same 390 x 844 canvas; it has no offer page. The components' own sizes, `global.css` and `10-poziv.png` are not read yet.

## Open
- All of stage-2 B and C. `tools/key.sh`, `cuts.sh`, `gaps.py` still have na-nulu's cues. Old files (notif.js, handphone.js, auto.js, sfx) not removed.
- `cut2` still ends in a straight line (`y2` in `lib/cast/cast.js`, `hair()`).
- Seen: only one sheet of the old picture on the new cues (15 frames, one every 2.8 s). No bubbles for l8, l9, l11, l12, l15 yet. The chair is empty from `king` to `out`.
- Nobody has listened to the voices; checked by Whisper only.
- zsh does not split `$p` in loops: use `${=p}`.
