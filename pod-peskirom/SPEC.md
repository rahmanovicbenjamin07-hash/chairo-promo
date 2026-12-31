# Pod peškirom · SPEC

Lines and beats: `NARACIJA.md`. Moments: `episodes/peskir-cues.js` (never type seconds into a picture file).

**GOAL:** "tag your best friend". Everybody has one thing he never told him.
**AUDIENCE:** barbers in BiH and their clients. **ONE APP STEP:** each books his own time, two pushes "Novi termin" on Kenan's phone.
**OUTPUT:** 1080x1920, 30 fps, 38.5 s (whole film at 1.1x since v2), ElevenLabs voices since v2, no music, no background sound.
**LOOK:** 2.5D drawn style of platio-na-maturi / samo-upalim-masinicu. People big. No moving mouths needed under a towel; where a face is free: bubbles, as in the winners. One room: `lib/world.js` of samo-upalim-masinicu (stripes, wood panel, planks, clock, BRKO BARBER sign).

## Who
- **KENAN**: 1:1 `CAST.LOOK.kenan` (quiff, yellow tee). Stands between the two chairs, behind them. His FACE carries the film.
- **HARIS**, left chair: the newest look (`HAR` in samo-upalim-masinicu/episodes/masinica-common.js: sandy tuft, ears that stand off, blue crew jumper). A line shaved through one eyebrow.
- **DINO**, right chair: `CAST.LOOK.dino` colours (dark hair, wine-red jumper), new: a thin, proud, not very good moustache; the same line in the brow. Car key in his hand.
- **KOMŠINICA**, about 40, friendly, modern; no apron, no headscarf, not a caricature. She is the innocent one.
- No capes: arms and hands are needed for the acting. Whole bodies: legs, shoes, foot plate.

## The towel
White waffle weave, folded over the face from the hairline to the chin, ends tucked at the sides; hair, ears and neck free, so it is always clear who it is. It BREATHES: a dent at the mouth goes in and out; speaking = quick puffs; shock = sucked in; nothing = still. Steam wisps rise from a fresh one.

## THE MOVE (built and checked first, frame by frame)
One take, no cut, no dissolve, no blur trick. Shop → push towards Haris's towel → the weave gets as big as ropes → one gap between two threads grows and swallows the frame → inside: warm dark red-brown, light glowing through the cloth, steam in layers, Haris's face from near (eyes shut, blissful) → on "Dvije godine" the camera glides right through the dark, steam passes in front and behind (parallax) → Dino's face, eyes wide open, he is not breathing → backwards through Dino's cloth: gap closes, threads, weave, towel, both chairs, Kenan staring down at Dino's towel. Speed: eased, never a jump, no level shorter than 0.35 s, no roll. The sound follows (`veil` in peskir-sound.js).

## Shots (one room, moves instead of cuts wherever possible)
A two chairs + Kenan (l1, l2) → THE MOVE (l3) → A again, Dino's towel still (l4) → jolt closer (l5, l6) → B both sitting up, blind, Kenan between them (l7, l8) → C towels off, nose to nose (l9–l11) → D the same two heads left and right, Kenan in the middle holds his phone out to us (l12–l14) → E Kenan near, then Haris's brow, then both turn (l15, l16) → pan to the door on the right (l17, l18) → A2 three towels in a row (l19) → blur, card.

## App (one second)
Kenan's lock screen, sharp scene, stretched arm, never floating over a blur. Push cards = `lib/notif.js`, copy from bsaas-app `send-push/copy.ts` (checked 2026-12-30): title "Novi termin", body "Haris: Fade, uto 26.1. u 17:00" and "Dino: Fade, uto 26.1. u 19:00" (12.1. and 26.1.2027 are Tuesdays; a cut at 19:00 on a Saturday was not believable; lock screen and wall clock 14:20). Both cards readable for at least 0.9 s together.

## Rules of this film
- The towel never hides from US who it is. Confessions while blind: gestures go the wrong way, so somebody must steer them.
- Bubbles beside the speaker's head, top at 420 px or lower, never over a face or a towel; shouts are jagged (`burst: 1`).
- 24 px of air between heads, except nose to nose. No arm across a face. A prop never pops in or out.
- In the outro nobody in the picture talks.
- BANNED: sisters, sex, a moral, an explanation after "NEMA!", music, background sound, emoji, a phone over a blurred room, roll or whip in the move.

## SOUND
Voices, silence, single effects: key on the floor · wet towel · cloth when we go through (in and out) · Dino's breath that stops · leather when Haris shoots up · two short sprays · sniff · towels torn off · two phone taps, two pushes (one ping each) · door bell · three slaps · the puff of NEMA.

## QA
`tools/key.sh` stills at the cues · `tools/frames.sh` every frame → `tools/seq.sh` strips (THE MOVE frame by frame) · `tools/flash.py` · `tools/gaps.py` · `tools/hear-lines.sh` · `npm run check`.
