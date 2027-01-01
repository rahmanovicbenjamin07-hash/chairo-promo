# Ana · SPEC

Lines and beats: `NARACIJA.md`. Moments: `episodes/ana-cues.js` (never type seconds into a picture file).

**GOAL:** views and couples ("tag your wife"). **AUDIENCE:** barbers in BiH and their clients.
**OUTPUT:** 1080x1920, 30 fps, 33.0 s (whole film at 1.2x from the first render), ElevenLabs voices since v4, no music, no background sound.
**LOOK:** 2.5D drawn style of pod-peskirom / pola-sata: flat matte shapes, no outlines, people big, no moving mouths needed (bubbles). Same room, same Kenan, Haris, Dino, Mirza; Lana as in mali-pita-za-tebe.

## The two places we stand (one room, one day)
- **F = where the mirror hangs, looking into the shop.** Haris faces us, Kenan behind him, the bench with Lana (viewer's right), Dino and Mirza (left) against the back wall. The mirror is never in the picture here.
- **B = behind the chair, looking over his head into the mirror.** In front of us, big, the BACK of his head (the letters, the right way round). Above it the mirror with everybody's face. In B Lana is on the viewer's LEFT (F flipped, as it must be).
- **Mirror rule:** the letters on the head are only ever read directly. The L on her cheek is only ever read in the mirror: pressed off the head it is mirrored on the skin, in the mirror it is right again. We never show that cheek directly after the kiss.

## The tattoo
ANA across the back of the head, hand-drawn capitals, round ends, one thickness, blue-black `#1B2230`. A little off the middle (right), so that one more letter fits in front of it and nobody notices. The L: same height, same thickness, same colour, ONE stroke (down, right). Geometry in ONE place: `BALL` in `episodes/ana-common.js` (a ball with letters, turned by an angle); the ride, F and B all use it.
Letter centres (degrees round the head, seen from behind, + = right): L −41, A −15, N +11, A +37. Height 36 degrees. After the kiss a faint trace of the L (13 %) stays on the head.

## Who
- **KENAN**: 1:1 (quiff, yellow tee), a blue pencil with a blue-black lead behind his ear. The cool one.
- **HARIS**: newest look (sandy tuft, ears that stand off), green cape. After THE MOVE bald, with a shadow where the hair was. Goes pale in line 6 and stays a bit pale until she kisses him.
- **LANA**: long dark hair, red jumper, as in mali-pita-za-tebe. Warm. Her face: happy, curious, laughing, touched, in tears, and only on the last line furious.
- **DINO** (wine-red jumper, no moustache), **MIRZA** (light brown hair): the bench. They see everything.

## THE MOVE (built and checked first, frame by frame)
One take from the cut into B to his hand on the letters, about 2.9 s in the finished film (v5). Real 3D on a canvas (`episodes/ana-ride.js`): a ball with about 2500 locks of hair, the clipper with Kenan's hand in front, the letters on the skin. A quick pass down the left side while the camera dives to the nape; then three stripes from the nape up, left to right, and behind the blade the letters come out: A, N, A, with a low hit each. A quick pass down the right side while the camera goes straight back to the chair; the last hair falls, the clipper goes off, ANA stands alone for a moment in silence, his hand lands. In the mirror the hair goes at the same time. No trip to Lana (owner on v4: she has nothing to do there yet), no cut, no whip, no roll.

## Tension (v5, released since v6)
Every build-up ends with a blow that is louder than itself, on a phone too: LANA = a GOOD end (v7: confetti from both sides, fanfare, golden light, glad faces), the shout = the bad one (blow + orchestra), the ONE explosion of the end; after it only the heart goes on, slows down and fades out under the first outro line (v8); with it the picture shakes, a burst of light, the dark is gone, everybody jumps.
Only in the tense places, never as a bed: a drum per letter, each harder; a heart under the whispering; the race: her steps, a faster heart, climbing strings, cut dead when the hand goes away; the end: a hit when the L is on her cheek, heart and strings, cut dead, about 0.2 s of silence, the shout. In the race and at the end the camera comes closer without a stop and the edges get dark; full light on LANA and on the shout.

## The hiding (v3)
B: the clipper goes off, a short silence with ANA, Kenan's hand lands flat on it. F, close: he whispers in Haris's ear, the hand stays. The camera goes back and shows that she is watching. She asks, both say "Ništa!", she gets up.
**The race** (B, one shot): top = the mirror, she walks up and gets bigger; bottom = the head, the left hand over ANA, the right hand draws the L beside the fingertips in one stroke. She arrives, the hand goes away, LANA. The hands are placed by the 3D head itself (`onB` in `ana-mirror.js`), so they sit on the letters however the camera moves.

## B, the one picture
Bottom: the back of his head, ANA, with a gap where the L was. Mirror: her face about as big as his, the black L on the cheek that is next to him, 90 px or more; Haris, Kenan, the bench look at her cheek. Nothing else moves for about a second. Then she lifts her eyes.

## Rules of this film
- Bubbles, speaking faces, the letters, the pencil: x 120 to 940. Bubble tops at 420 px or lower.
- 24 px of air between heads, except ear whisper, hug and kiss. No arm across a face. Whole bodies with legs in F.
- No moment without a voice longer than THE MOVE. No roll, no whip.
- BANNED: crying as a joke about her, a slap, alcohol, a caption, an explanation after the last word, music, background sound, a phone over a blurred room.

## App
Not in the story (owner, v2). Only the outro voice and the card.

## SOUND
Voices (the whispers are whispered by the actors), silence, single effects: clipper (on, three stripes, off) · his palm on the bald head · pencil on skin · kiss · her cheek coming off · he is gone (whoosh, steps, door) · the cape.

## QA
`tools/key.sh` stills at the cues · `tools/frames.sh` → `tools/seq.sh` strips (THE MOVE frame by frame) · `tools/safe.cjs` · `tools/flash.py` · `tools/gaps.py` · `tools/hear-lines.sh` · `npm run check`.
