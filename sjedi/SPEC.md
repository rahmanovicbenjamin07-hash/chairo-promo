# Sjedi · SPEC

Script with every line, picture and sound: `NARACIJA.md` (v2, do not change words). This file says how to build it.

**GOAL:** laugh → "I'd be stuck there too" → a termin means you walk straight to the chair. Barber's version: every barber loses the client who won't wait.
**AUDIENCE:** barbers first, their clients second; Bosnian; sound on.
**OUTPUT:** 1080x1920, 30 fps, about 30-31 s in all, outro included (owner on v7: "a bit faster, less gap between chats"). No music at all.
**ONE SELLING POINT:** book a time and you skip the wait (client booking in Chairo, today at 18:00).
**CLARITY RULE (the owner did not get the idea from the card):** someone who knows nothing must understand, from pictures alone, (1) he wants to leave because the wait is long, (2) the barber shaved one strip into his hair, (3) he can't go out like that, so he sits, (4) the two on the bench got the same, (5) the one with a termin is spared.

## BASE
Copy the engine from `auto-u-salonu/` (newest no-music build: `lib/`, `tools/`, `episodes/`, `index.html`, fonts, app fonts, package.json pin). Leave behind its renders, snaps, takes, vo cache, car, crash, dust.
Outro block, timings and CSS: same as auto-u-salonu v19 (from samo-sekunda). Booking screens: `samo-sekunda/lib/app-screens.js` (time step + "Zakazano", checked against the app). Held phone: `lib/handphone.js` as used there.
The strip: `platio-na-maturi/lib/cast/cast.js` (`CAST.stripe`, the mask that cuts a channel out of the mop; scalp shows, the silhouette gets a real notch).
Edge voices only (`takes` removed).

## SET: one room, one direction
Since v8 one exception: the street in front of the shop (brick front, sign, shop window) for the girl, because a real run needs room.
Left to right: **bench** (against the wall, under a window) | **glass door** to the street | **Kenan's chair** with the mirror, wall clock and shelf, BRKO BARBER sign. Shop look as in auto-u-salonu / platio-na-maturi (striped warm wall, plank floor), before any crash.
Every two-shot is between neighbours: Tarik in the door + Kenan by the chair; Tarik in the door + the street; the bench + Haris in the door. The viewer must always know where they are; people never pass through furniture.
The wall clock is analog and readable whenever it is in frame: 16:48 in the first part, 17:00 in the second. Phone status bar 17:01.

## CAST
- **Kenan:** identical to auto-u-salonu (yellow T-shirt, black quiff). Right hand always holds the cordless clipper.
- **Tarik:** hero. Thick brown mop, warm open face, one clear shirt colour nobody else has.
- **Edin, Dino:** clearly different from Tarik and from each other (hair colour and shape, skin tone, shirt), both with enough hair that the strip reads. Young men, never old-man gags.
- **Mirza:** in the cape at first, half done; a clean, good-looking fade when he leaves.
- **Haris:** copper hair with a middle parting, lighter skin, light blue shirt (since v6: with dark hair he and Edin looked like one man when they crossed).
- **Girl:** drawn at full character quality; two seconds on screen.
No man on screen has the same hair + shirt colour as another.

## THE STRIP (the film stands on it)
One clipper-wide channel of bare scalp from the temple up over the side of the head to the crown, on the **screen-right side** (Kenan's side), with a real notch in the hair silhouette and slightly paler skin. Same width, place and angle on Tarik, Edin and Dino. It must read at 300 px video width. It belongs to the head group: moves, tilts and turns with it, and it is there in **every** shot after it exists. On Edin and Dino a hand covers it completely until line 8. Never more scalp than there was hair, no blood, no redness.

## SHOTS (cues from the voice, never typed seconds)
People big: speaker's head + torso fill the frame, bubbles beside the head, top of a bubble at y ≥ 420, nothing important in the bottom 20 %.
| Beat | Framing and acting |
|---|---|
| l1-l3 | Tarik in the door (left), Kenan + Mirza (right), both faces big. Frame 0: the door is already open, Tarik mid-step, one hand on the door, the clipper running on Mirza. On "Poslije njih dvojice" ONE straight cut to the bench, tight on two heads: Edin and Dino, head on hand, one slow blink each. Back on Tarik for l3: he looks at them, waves it off, body turning to the street. |
| l4-l6 | Two-shot Tarik + Kenan, slow push in. Kenan friendly. "Fade.": Tarik turns back, pleased. "Okreni se malo.": Kenan's free hand turns his chin, Tarik looks away to the left and offers the side of his head without knowing. |
| BZZZ | Close on the head, Kenan's hand and clipper from the right. One steady stroke ~0.75 s, the strip grows exactly behind the blade, the hair comes off in one lock and falls out of frame. Tarik still smiling for the first half of it, then not. |
| HALO?! (l6b) | [owner, v2] Tarik's face, close. The shout starts on the last frames of the stroke, hair still falling. He jerks away from the blade, eyes wide, hand slapping onto the strip. Bubble "HALO?!" bigger than the others. No silent face beat any more. |
| run, girl, back | [owner, v2] He RUNS (body leaning, legs working, not a slide), rips the door open and is out on the street. The girl is right in front of him: eyes up to the strip → she laughs out loud at him, body bending, hand towards her mouth or pointing. He stops dead, covers the strip, spins round, storms back in, SLAMS the door; door and glass shake once. Angry: brows down, teeth together, red cheeks. The viewer must read "he can't go out like that" from this alone. |
| l7 | Kenan calm and kind, on the slam, clipper low (not across Tarik's chest); Tarik furious in the same frame. |
| l8 | The bench, three men, tight. Tarik stomps over and throws himself down in between, arms crossed, fuming; the bench jolts and both neighbours bounce. Edin and Dino take their hands down on the same beat: strip, strip, strip in one row. Hold it ~0.8 s after the line; Tarik's eyes left, right, then at us or straight ahead. This is the poster frame of the film. |
| 17:00 | Straight cut. The clock is in frame (first thing the eye meets), Mirza gets up as the cape comes off in one sweep, his fade shows, he leaves past the door. The chair stays empty and in frame. |
| l10 | Edin jumps up from the bench, arms up a little: finally. |
| l11-l13 | Haris in the door, the bench on his left: three big "get out" waves, faces begging. He looks at them, at the door, politely starts to turn. |
| l14 | The clipper enters from the right, close to his head, then Kenan. Dread: the bench men shut their eyes / cover their strips. Same two-shot framing as l6, so everybody knows what comes next. |
| l15 + pause | "Zakazao sam!": panicked, fast, hands up. The clipper stops ~1 cm from the hair. All sound cut on the last syllable. Close on Haris only: eyes slide to the blade, one blink with a small sound. ~1 s. |
| l16 | Kenan straightens, clipper off, turns the chair. "Izvoli." with a small bow. Haris passes Edin, who is halfway to the chair with his hand out; Edin turns round and walks back. Kenan says nothing to Edin. |
| l17-l18 | Dino on the bench; Haris in the chair, cape on, content. |
| l19 | The three look at each other, then three phones come out (one per man). Tarik holds his out beside his head; push the whole scene so the rows read. Time step "Kenan mi radi / fade, / danas u 18:00" → tap "Zakaži · 20 KM" → "Zakazano". 2-4 s in all, scene readable around the phone, the strip visible beside it. |
| l20 | Kenan to camera, sharp picture, Haris in the chair beside him, the bench behind or beside. A look at the clipper, then to us, honest and dry. |
| cta | The blur eases in over ~0.8 s, the outro block as in auto-u-salonu v19. |

## MOTION
Straight cuts inside the room, gentle pushes, no whips, no fades, no rolls. Something new every ~1 s. One planned pause only: the clipper at Haris's head (~0.9 s). Replies back to back: gaps 0-0.05 s, measured quiet ≤ 0.2 s. Hands steady, no jitter loops, no idle cape flaps, clippings fall once. Elbows slightly outward, never changing side; arms never cross a face except the hands that cover the strips. No arm longer than its reach. No drawing swaps mid-move. Mouths: same talking mouth as auto-u-salonu v19 (open only on the speaker's own line).

## SOUND
Owner on v7: "the sounds in background need something, its too bland". A living shop is always audible underneath (except the cut on "sam"), every action has its own full, physical, fitting sound, and the clipper is the film's recurring threat sound. Street only while the door is open. The strip: a different, heavier clipper sound than the idle buzz. New files: Freesound CC0 only, licence checked, logged in REVIEW.md. −14 LUFS, true peak ≤ −1 dBTP, voices ≥ 8 dB over effects.

## BANNED
Music. Blood, pain, screaming. Kenan grinning at a victim or refusing anyone. A line that explains the trick. Two phones on one person. App type enlarged. Wide shots with small figures. A bubble in the top 420 px or away from its speaker. Any picture, wording or sound from the source short. Leftover frames after a cut. Everything in memory.md "Never do".

## QA
Frame 0 · bench with hidden strips · strip at 25/50/100 % · face · girl · three strips in a row · 17:00 with the empty chair · three waves · clipper at Haris's head · Edin halfway · phone time step · Zakazano · Kenan to camera · outro start, middle, end. Then the whole film at 5 fps, and every cut at 30 fps (3 frames each side).
