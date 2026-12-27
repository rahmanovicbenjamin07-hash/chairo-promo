# Samo još jedan · SPEC v1 (2026-12-24, script v1 in NARACIJA.md, approved)

- GOAL: laugh at every jump, go "aww" on Amra. "Čekao pedeset dvije godine na šišanje, a unuk zakazao jutros."
- OUTPUT: 1080x1920, 30 fps, ~39 s with the outro (story 33 s). NO MUSIC. Free edge-tts only, never ElevenLabs.
- ENGINE: copied from `auto-u-salonu` (2.5D drawn, `lib/engine2d.js`, `lib/people2d.js`). Lines, cues, sounds: `episodes/jedan.js`. Picture: `episodes/jedan-picture.js`. Cast: `lib/cast/cast.js`. Never type seconds into the picture: use the cues. All times are STORY seconds; `speed: 1.1` plays them faster (real = story / 1.1).
- LOOK: the shop of platio-na-maturi / auto-u-salonu (cream striped wall, warm plank floor). Warm evening, New Year lights along the wall, dark window. Room light NEVER changes; only the window does, softly.

## The bench frame (0 → c.rise, never moves, never cuts)
One locked camera. Nothing drifts. Everything new happens inside it.
- **Tarik** in the middle of the bench, the biggest and clearest figure, facing us, head about y 850-1000.
- **Wall calendar** close above and beside his head: red strip "31. DECEMBAR", under it the YEAR, the biggest text in the picture (readable at phone size). It is the only date on screen. No wall clock anywhere.
- **Window** behind the bench, dark evening, street lights, snow on the sill. Fireworks happen only here.
- **Kenan** big at the right side, standing at the chair, three-quarter view, cutting; his head and clipper hand are always in frame. The client in the chair may be cut by the frame edge. He looks EXACTLY the same in all four years (platio-na-maturi Kenan, yellow tee). A different client and cape colour in the chair every year.
- Bubbles beside the speaker's head, top edge ≥ 420 px, never over a face or the year. Nothing important in the bottom 20 %.

## The four years
| | Tarik | Bench and wall |
|---|---|---|
| 2026 | 18. A huge bush of dark hair that cannot fit under the cap, hoodie, restless knee | packed: a man on each side + one more behind/edge; small tree, lights, a bowl of mandarins |
| 2038 | 30. Short dark beard, dark suit, white shirt, flower on the lapel, cap | Amra, bride: white dress with a big tulle skirt, veil, RED SCARF, bouquet, tapping foot. The man on the other side is buried in tulle, only his face shows |
| 2053 | 45. Moustache with some grey, cardigan, slippers, cap | the son (14, the same bush of hair, jacket on) standing right in front of/beside him; on the wall a framed wedding photo: Tarik and Amra on this very bench; his own little tree beside him |
| 2078 | 70. White moustache and brows, a few soft wrinkles, nice dark coat with a small bow tie (dressed for the party), cap | the bench is EMPTY left and right; the wedding photo still hangs, older. Kind and lively, never a sad old man |

- **The cap** (red, knitted, one drawing for all years) covers all hair from 2038 on. At 45 no hair shows under it (fair hint). It comes off twice in the film: c.hair (hair springs out, neighbours lean away) and c.capOff (completely bald, a soft shine), with the SAME gesture.
- **Family look:** son and grandson have Tarik's 2026 hair and nose. Amra = the red scarf at 30 and at 70 (70: silver hair in a bun, dark elegant coat, red lipstick).

## A year passes (3 times: capD → capB → yr…yrE + fw → coat → capU)
1. The cap goes down over his eyes (0.3 s, his own hand).
2. Fireworks bloom softly in the window (2-3 bursts, slow fade, never a flash over the room), the year ROLLS on the calendar like a counter (~0.6 s).
3. The finished client in a big winter coat walks out close to us, right → left, and covers the bench completely for ~4-6 frames at c.coatN. The swap happens ONLY while everything that changes is covered. Different coat colour each time.
4. The bench is new; the cap is still down. The cap goes up at c.capUN: an older face.
Nothing may swap in plain view. Check each jump frame by frame at 30 fps. No strobing: no full-frame brightness change at all.

## After the bench
- c.capU3 the cap goes up, he looks left (c.lookL), right (c.lookR). c.rise he stands, c.walk → c.atChair he walks to the chair; the camera goes with him in ONE smooth move to a two-shot: Tarik beside the empty chair, Kenan behind it. c.capOff cap off, c.bald.
- c.kf HARD CUT to Kenan's face alone, close: eyes slide up (c.eyesUp), one blink (c.blk-c.blkE), then l14 on the same close-up.
- c.kfE back to the two-shot; the door opens (c.door), the grandson comes in through the door, holding it for somebody in a red scarf whom we barely see; he sits in the chair by c.sit. One continuous path, no pop.
- c.ph-c.ret the grandson's phone, held out: his booking in Chairo, "Danas u 17:00" (real screen, real proportions, `lib/app-termin.js`: change only the data: tile 31 / DEC, 17:00 – 17:40, Kenan, Fade · 40 min, 20 KM, Ferhadija 12). Status bar 16:58. The scene stays readable around it. No other phone in the film.
- c.back Tarik sits down on the bench again, out of habit: camera eases back to the BENCH FRAME, the same framing to the pixel. c.capD4 the cap starts down, the year starts to roll (c.yr4), c.hand a woman's hand in a dark sleeve with the red scarf beside it stops the cap; the year falls back to 2078 (c.yrE4).
- c.amra we see her: Amra, 70, smiling, dressed for the party. c.up2 she pulls him up, c.go they go out arm in arm to the left, big fireworks in the window (c.fwBig), the red cap stays on the bench. c.gone they are out.
- c.toUs Kenan turns to us with the grandson in the chair, the empty bench with the cap visible beside him. c.cta the blur eases in over 0.8 s, outro as auto-u-salonu.

## Acting
Always something moving, one clear thing at a time: knee, foot, neighbours peeling mandarins, hair falling once per stroke. Faces change per beat (excited → certain → used to it → surprised → proud → caught → in love). Mouths of silent people stay closed. Elbows never flip, arms never cross a face, nobody passes through furniture.

## Sound
No music. Voices, clipper, shop room tone, street behind the glass. One real sound per event: cap (cloth), hair, calendar paper on every year roll, soft fireworks behind glass, coat + door bell, tulle, clipper stopping at c.clipOff (first quiet moment of the film), steps, blink, chair, phone tap, cap stopped, big fireworks at c.fwBig. The room gets emptier: 2026 full of voices, 2038 fewer, 2053 quiet, 2078 only the clipper. No unplanned silence over 0.35 s; the only planned quiet is c.kf → l14.

## Banned
Everything in memory.md "Never do". Also: alcohol, cape covering the frame, seasons in the window, wall clock, age captions, any light flicker, idle jitter, anybody mentioning that Kenan doesn't age.

## QA (story seconds)
Frame 0; the middle of every line; each jump at 30 fps from capD to capU + 0.4; c.rise → c.bald at 15 fps; c.kf → c.sit at 15 fps; phone in/out; c.back → c.gone at 15 fps; the outro.
