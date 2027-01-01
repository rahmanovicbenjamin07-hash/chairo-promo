# Na zvučniku · SPEC

Lines and beats: `NARACIJA.md`. Moments: `episodes/zvuk-cues.js` (never type seconds into a picture file).

**GOAL:** "ovo sam ja": everybody is afraid of exactly this. **AUDIENCE:** barbers in BiH and their clients; for views.
**OUTPUT:** 1080x1920, 30 fps, about 35 s (1.2x), free edge-tts voices, no music, no background sound.
**ONE SELLING POINT:** only in the outro: Chairo looks after the appointments (voice line: "Frizeru, za gaće nek brine mama. Za termine ćemo mi.", it answers the last shout).
**LOOK:** 2.5D drawn style of pod-peskirom / samo-upalim-masinicu. One room, one day, no cut.

## The room (px of the base camera 540, 960, k 1)
Top left the SPEAKER on a bracket (black box, two cones, blue light, gold "BRKO BARBER"); clock, shelf. Under it the bench: SENAD (beanie, big, tea), DINO (moustache, wine-red), MIRZA (glasses, crossword). In front Haris in the chair (left), Kenan with the clipper (right). So the speaker, the faces that hear it and blissful Haris are always in ONE picture.
Depth: wall 1500 · speaker 1440 · bench 1300 · Kenan 1060 · Haris 1000. The moves are real flights through these layers.

## THE MOVE (built and checked first, frame by frame)
One take, no cut: whole shop → push down to the phone in his hand (▶ Mama, on top "BRKO BARBER") → the sound leaves it as three golden arcs, the camera rides behind them: up past his ear, the earbud wobbles, the arcs do not go in → through the air beside his head → along the wall → the cone fills the picture, sucks in, "SINE!" → the wave runs out of the speaker, the camera on its front: Senad, Dino, Mirza, each face is hit as we get there → back out past Haris's head to the whole shop. Even speed, no roll, nothing under 0.25 s.
**The echo of it at the end:** nothing moves but his eyes: phone (in his lap) → earbud → wall → speaker, about 1.5 s, same picture. A thin dotted gold trail with the same three arcs runs ahead of his eyes, so the viewer recognises the way the camera took.

## Who
KENAN 1:1 `CAST.LOOK.kenan`. HARIS = newest look (sandy tuft, blue crew jumper), a towel round his neck, white earbuds. DINO = pod-peskirom's (moustache). No capes: the hands act.

## Sound you can see
A line out of the speaker = a GOLD bubble with an ink outline, a zigzag tail into the cone and a small BLACK tag (▶ sender's name: Mama / Ljubav / Dino, with moving bars); arcs come out of the cone on every word. People's bubbles stay cream.

## SOUND
Voices, silence, single effects: his music (1.2 s, out of the wall, cut dead by his thumb) · thumb · the ride · the cone's hit · clipper on, dying · Dino down · clipper on · two earbuds out. Speaker voice = `spk` in `tools/audio.py` (boxy, bigger, in a room); Haris into the phone = `soft`; Haris with earbuds in talks too loud to everybody else.

## Rules of this film
- Nobody but Haris is relaxed while the speaker talks. Cause (speaker) and reaction (faces) in the same picture.
- Bubbles and the phone inside x 120 … 940. 24 px of air between heads. Every face free except Dino when he hides.
- BANNED: sex, a shrill mum, a second explanation, an app push, music, background sound, a phone over a blurred room.

## QA
`tools/key.sh` stills at the cues · `tools/frames.sh` every frame → `tools/seq.sh` strips · `tools/flash.py` · `tools/gaps.py` · `tools/hear-lines.sh` · `tools/safe.cjs` 0 outside · `npm run check` 0 errors.
