# Promaha · SPEC

Script with every line, picture and sound: `NARACIJA.md` (v1, approved by the owner 2026-12-24; do not change words). This file says how to build it.

**GOAL:** laugh → "that's us" (every home here shouts about promaha) → nobody has to open the door just to ask. Barber's version: people who open the door only to ask if there is room.
**AUDIENCE:** barbers first, everybody from here second; Bosnian; sound on.
**OUTPUT:** 1080x1920, 30 fps, about 32 s in all, outro included (upper limit 33.5). No music at all.
**ONE SELLING POINT:** the free times are in the app, so the door stays shut.
**CLARITY RULE:** with the sound off, somebody who knows nothing must understand: (1) each open door bends his neck further, (2) Kenan cuts the hair level on the bent head, (3) the slam straightens the head, (4) the haircut is crooked because the head was, (5) tilted back it is perfect again, (6) the last man books outside and doesn't open.

## BASE
Copy the engine from `sjedi/` (newest no-music build): `lib/`, `tools/`, `episodes/` (rename), `index.html`, `config.js`, `package.json`, `hyperframes.json`, `meta.json`, fonts, app fonts, img, and only the sfx that are used. Leave behind renders, snaps, vo cache, `vo-takes`, `takes` in config.js (this film uses free edge voices only). `sjedi/` is being worked on by another session: read only, never write there.
Look: 2.5D drawn, the same faces, arms, bubbles, wallpaper and floor as sjedi / platio-na-maturi. Outro block, timings and CSS as in sjedi. Booking screens: `lib/app-screens.js`. Held phone: `lib/handphone.js`.

## SET: one room, one direction
Left to right: **glass front with the door** (hinge on the left, opens inwards) | **Kenan's chair** in front of the mirror, wall clock above, BRKO BARBER sign, shelf | **bench** against the wall with Dino and Faruk. The wind always comes from the left and blows to the right; that is why everything and everybody leans right.
The door has a wide pane, with a fixed glass pane beside it if he needs room at the end (Tarik's head and his phone next to each other behind the glass).
December evening from the first frame: dark blue street, warm lit windows, a street lamp, snow falling slowly. Inside warm and bright; the light never changes. No New Year or Christmas decoration (another film owns that), no alcohol.
The wall clock is analog and readable whenever it is in frame: 18:25 → 18:40 (from line 9) → 18:55 (from line 12). Phone status bar 18:57. Kenan always behind the chair, on the right side of Haris.
Things that can fly: receipts, cut hair, a towel, a magazine page, the wall calendar's leaf, scarves, the capes.

## CAST (nobody shares hair + shirt colour)
- **Kenan:** identical to sjedi (yellow T-shirt, black quiff).
- **Haris:** hero, identical to sjedi (copper hair, light skin). Before the cut a long wet mop: strands hang, a shine, two or three drops. Blue cape. A small open ring box in his hand in the first shot, afterwards gone under the cape.
- **Tarik:** as in sjedi (brown mop, red), in a red winter jacket. Always comes in only with head, shoulders and one hand on the handle.
- **Edin:** black curls, green jacket, rucksack or woolly hat; quick.
- **Emir:** new: big, round, calm face, long mustard or white scarf that flies horizontally, woolly hat, snow on the shoulders. Must read as one clear shape.
- **Dino, Faruk:** on the bench. Dino blond, purple hoodie (as in sjedi). Faruk new: dark beard, glasses or a cap, teal shirt. Young men, never old-man gags.

## THE HAIRCUT (the film stands on it; stills first)
- It is ONE drawing in the head group: built in the head's own coordinates, turned by minus the tilt. So at 38° tilt the flat top and the straight fringe are exactly level with the shelf and the mirror's edge, and symmetrical around the world's vertical; on a straight head the whole cut sits 38° off, as if it had slipped to one side.
- Shape: modern, good-looking crop. A clear flat top with a real thickness above the scalp, one straight sharp fringe line, clean short sides (stubble tone, not bald). Seen tilted, the viewer must think "nice haircut", seen straight he must laugh in one second at 300 px video width: roof slope on top, diagonal fringe that covers one eyebrow and leaves the other temple bare.
- Behind the head: the plain light mirror, its frame and the shelf as horizontal and vertical references. No clutter behind the hair.
- The tilt is around the neck, to the right, 38° with the ear touching the shoulder (raise that shoulder a little). The neck stays attached, the face is still readable, ears/eyes/brows/hair turn with it. If 38° doesn't read, 34-42° is allowed, but then the same number everywhere.
- The comb: a plain black barber comb, lies level on the flat top; on the straight head it slides down the slope to the left and falls.
- Intermediate tilts: 0 → 10 → about 2 (hairdryer) → 14 → 22 → 38. The mop hangs with gravity a little.

## SHOTS (cues from the voice, never typed seconds)
People big: the speaker's head + torso fill the frame, bubble beside the head, top of a bubble at y ≥ 420, nothing important in the bottom 20 %. Straight cuts, gentle pushes, one shake on the slam.
| Beat | Framing and acting |
|---|---|
| l1 | Frame 0: Haris big in the chair, mop wet, ring box open towards us, nervous grin; Kenan behind him, comb and scissors in the hair; clock in frame. |
| l2 + gust | Same direction, a bit wider to the left: the door swings in, Tarik's head and shoulders. Haris and the door in one frame. On the gust the cape flies up from below and covers Haris's face, hair and receipts whirl to the right, Kenan's shirt flaps, he shields his eyes. |
| l3 | The choir: tight on Kenan, Dino and Faruk, three big open mouths, all looking left, arms pointing at the door. Bubble "VRATAAA!" 1.5x. Tarik flinches and shuts the door (a sliver or one quick cut). |
| l4 | Close on Haris: the cape slides down, the head comes out at 10°, one eye pinched, hand on the neck. Then in the same shot Kenan's hand with the hairdryer from the right, warm air, the head slowly rises, eyes closed, bliss. The hairdryer is still running when the next door opens. |
| l5 | Edin whips the door open, beaming, looks round once, answers himself, shuts it behind him. Two gusts. Cut back to Haris on each: click to 14°, click to 22°, his eyes open wide in between. The magazine page is on Faruk's face (one quick look). |
| l6-l8 | The biggest wind of the film. Emir fills the open door, calm, scarf horizontal, snow streaming in past him. Cut to Dino + Faruk holding on to the bench and to each other, hair and clothes flat to the right, Dino shouting l7. Back on Emir for l8, sincere. Then Haris close: 22° → 38° in one slow creak, ear on the shoulder, knock. Faruk, leaning into the wind like in a storm film's weather, but small and quick, pushes the door shut softly: sudden quiet, the last papers sink. |
| l9 | Haris, close, 38°: tries to pull the head up, it won't; turns with his whole body. Frightened and loud. |
| l10-l11 | Two-shot Kenan + Haris with the clock (18:40). Kenan looks at the head, at the clock, lifts the scissors: "Ne mrdaj." Haris's eyes only: "Ne mogu!" |
| cutting | The same frame as l12, one shot of about 1.2 s: the mop gets smaller and more level in three or four steps hidden behind Kenan's hands, scissors and falling hair (each lock falls once). Clock hands run from 18:40 to 18:55. Haris's head doesn't move at all. |
| l12 | The key still: head at 38°, cut level, comb laid on top, Kenan bent down behind with one eye closed, thumb up along the edge like a mason. Haris smiles. |
| l13-l14 | Tarik's head in the door, hopeful. Gust. The choir again, same framing as l3 but bigger and faster (Haris in it too if he fits). |
| BAM, KRC | The door from inside: he rips it shut, the frame shakes, glass and mirror tremble, some snow falls off the door. 0.2 s later close on Haris: the head snaps to 0° with a tiny overshoot. |
| l15 + comb | Straight at us, chest up: he turns his head left and right with joy; the crooked cut is in full view the whole time. The comb slides down the slope and falls out of frame, he doesn't notice. Behind him Kenan's smile freezes. Then Dino + Faruk (one short shot): both heads tilt slowly to the same angle until they nod. |
| pause | Close on Haris only, smile still there, eyes go up to the hair, one blink. About 0.7 s. |
| l16 | It bursts out of him, both hands to the head (they must not hide the slope), then he points at the clock (18:55, in frame). |
| l17-l19 | Two-shot, the framing of l12. Two fingers, 0° → 38°, small crack, the hair is level again. Kenan: a craftsman's nod. "Dokle?" from the shoulder. "Dok ne kaže da.": Kenan dry, takes the cape off / shakes it once. |
| the handle | From inside: the handle goes down one centimetre, behind the glass Tarik, snow on his hair. Then the faces in one row: Kenan, Haris (38°), Dino, Faruk, all staring at him, nobody blinks. |
| l20 | Tarik behind the glass lets go, takes out his phone, holds it beside his head; push in so that the rows read. Time step "Kenan mi radi / fade, / danas u 19:30" → tap "Zakaži · 20 KM" → "Zakazano". 2-2.5 s in all. He grins, thumbs up. Bench breathes out. The door never opens. |
| l21 | Kenan to camera, picture sharp. Beside him Haris in his jacket, 38°, ring box in his hand; Kenan has just wound a scarf round him up to the nose and pats it flat. The closed door behind them if it fits. |
| cta | Blur eases in over about 0.8 s, block as in sjedi. |

## MOTION
Something new about every second. Replies back to back (gaps 0-0.05 s, measured quiet ≤ 0.2 s). The one planned pause is Haris's face before l16. Wind is one function of time (`wind(t)` 0…1, door 1: 0.6, door 2: two hits of 0.7, door 3: 1.0 held, door 4: 0.6): everything that flaps reads it, and it eases out when the door shuts. Paper and snow are pure functions of t. No jitter loops when the wind is 0. Elbows slightly outward and never changing side, arms never cross a face, no arm longer than its reach, no drawing swaps mid-move, no leftover frames after a cut. Mouths open only on the speaker's own line.

## SOUND (carries the film; every source its own sound)
- **Living shop** under everything, never ducked: the salon bed, murmur, room, as in sjedi.
- **Wind, four different ones:** door 1 a short gust; door 2 two quick hits with the hairdryer struggling under them; door 3 a long howl through the gap, held under the lines, cut by the soft shutting (that sudden quiet is an effect too); door 4 a short sharp one. A thin whistle outside at the end while the door stays shut.
- **Door:** bell on every opening, but the door itself different each time: careful, brisk twice, wide, soft shut, the SLAM (the loudest thing in the film, glass rattle after it), the handle alone.
- **Neck, five:** small click (10°), two dry clicks (14°, 22°), a long wooden creak with a knock (38°), the big crack (0°), one small click back. Funny and dry, not gory: knuckles, wood, celery.
- **Choir "VRATAAA!":** three voices together, a long last vowel, second time bigger. It must sound like shouting people, not like one slowed robot.
- Cape cracking like a sail, paper, page slapping on a face, hairdryer, scissors, clipper, comb laid down, comb sliding and falling, blink, tap, ping, bench breathing out, scarf.
- New files: Freesound CC0 only, licence read on each page, logged in REVIEW.md. −14 LUFS, true peak ≤ −1 dBTP, voices ≥ 8 dB over effects while they sound (over door 3's howl too: duck the wind under l6-l8).

## BANNED
Music. Horror look or horror sounds, darkness inside, film parody. Blood, pain played for real, a doctor. Kenan as a fool or grinning at the crooked cut. A line that explains the trick. The haircut looking bad while the head is tilted. Two phones on one person. App type enlarged. Wide shots with small figures. A bubble in the top 420 px or away from its speaker. New Year decoration, alcohol. Anything from the source video. Everything in `.claude/video/memory.md` "Never do".

## QA
Haircut tilted / straight / tilted · frame 0 · cape over the face · choir · hairdryer · Edin · Emir in the door · bench holding on · ear on shoulder · "Ne mrdaj" with the clock · "Pod libelu" · slam · comb sliding · bench tilting heads · pause face · "Nakrivo" with the clock · "Tako drži" · row of stares · phone time step · Zakazano · Kenan to camera · outro start, middle, end. Then the whole film at 5 fps and every cut at 30 fps, 3 frames each side.
