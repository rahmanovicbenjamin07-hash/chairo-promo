# Chairo · "Zgrada" · SPEC

GOAL: laugh at how one late client brings down a barber's whole day; leave with: he could have moved it himself, the day before.
AUDIENCE: barbers in BiH (and the clients who are always late), Instagram / TikTok.
OUTPUT: HyperFrames 0.9.94, 1080 × 1920, 30 fps, 41.5 s (1.2x). Every time hangs on the voice (`episodes/zgrada-cues.js`), none typed by hand.
ONE SELLING POINT: the client moves his own appointment ("Pomjeri") up to the shop's limit, here the day before, into a slot that is free.
LOOK: the 2.5D drawn world of platio-na-maturi / samo-upalim-masinicu: big people, no moving mouths, bubbles for dialogue only. Reference for the move: garage → room → shop in platio-na-maturi.

THE ONE IDEA OF THE PICTURE: one set, one camera, no cut in the whole film.
- `lib/building.js`: a dollhouse in true perspective (front edge Z 1000, back wall Z 1300); floors, ceilings and side walls are drawn from the camera every frame. Floors break in five pieces. `tau(t)` = time that can run backwards (the healing).
- `episodes/zgrada-picture.js`: layers, camera, lift, drawer, broken floors.
- `episodes/zgrada-fall.js`: everybody until the building is whole again, plus Mirza, the groom, the wife and the table for the whole film.
- `episodes/zgrada-mirno.js`: the phone, the drawer, SUBOTA, dinner, "NE!".
- `lib/app-pomjeri.js`: the app's reschedule, 1:1 from `booking-flow-modal.tsx`; today = Thursday 14 January 2027, 17:00 on Friday 15 → 17:00 on Saturday 16.

RULES: Kenan stays still while the floors move · the three falls have weight, dust and shock before anybody speaks · each fall is different (lap, shoulders, table) · whole bodies, free faces · Kenan and Haris exactly as in samo-upalim-masinicu; Kenan holds the clipper from frame 0 · the trouble is said in the second line.
SOUND: voices, silence, one effect per event (`episodes/zgrada-sound.js`, `source/sounds.md`). No music, no bed. The crash and "NE!" are the loudest things in the film.
BANNED: cuts, rough stills with voices, a floating phone over a blurred room, explaining the joke, "pola sata" and a clock as the running gag (that is the film pola-sata), a free slot inside Friday (it would have soaked up the delay).
QA (cues): 0 · wide · f1730 · f18 · f20 · up1 · fall1 · land1 · l7 · land2 · l9 · home · crash · settle · point · bonk · heal1 · wheel1 · done · clack · back · r20 · hOff · crack4 · ne · cta
