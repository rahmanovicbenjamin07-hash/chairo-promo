# Na zvučniku · SPEC

Lines and beats: `NARACIJA.md`. Moments: `episodes/zvuk-cues.js` (never type seconds into a picture file).

**GOAL:** "ovo sam ja": everybody is afraid of exactly this. **AUDIENCE:** barbers in BiH and their clients; for views.
**OUTPUT:** 1080x1920, 30 fps, about 38 s (1.2x), free edge-tts voices, no music, no background sound.
**ONE SELLING POINT:** only in the outro: Chairo looks after the appointments (voice line: "Frizeru, za termin ne mora znati cijeli salon.").
**LOOK:** 2.5D drawn style of pod-peskirom / samo-upalim-masinicu. v2: hard cuts, a new picture about every 2 s, five places (shop, over his shoulder on the phone, sofa, meadow, close shots).

## The room (px of the base camera 540, 960, k 1)
Top left the SPEAKER on a bracket (black box, two cones, blue light, gold "BRKO BARBER"); clock, shelf. Under it the bench: SENAD (beanie, big, tea), DINO (moustache, wine-red), MIRZA (glasses, crossword). In front Haris in the chair (left), Kenan with the clipper (right). So the speaker, the faces that hear it and blissful Haris are always in ONE picture.
Depth: wall 1500 · speaker 1440 · bench 1300 · Kenan 1060 · Haris 1000. Inside a shot only a slow push.

## The pictures (`episodes/zvuk-picture.js` SHOTS, `episodes/zvuk-side.js`)
room = the shop · ots = over his shoulder (phone big, Kenan reads along; also the message list and the sound menu) · sofa, cow = the top half of a split screen, the listeners in the bottom half. No flights, no Wi-Fi arcs: the cone moves and a gold bubble comes out of it.

## Who
KENAN 1:1 `CAST.LOOK.kenan`. HARIS = newest look (sandy tuft, blue crew jumper), a towel round his neck, white earbuds. DINO = pod-peskirom's (moustache). No capes: the hands act.

## Sound you can see
A line out of the speaker = a GOLD bubble with an ink outline, a zigzag tail into the cone and a small BLACK tag (▶ sender's name: Mama / Ljubav / Dino, with moving bars). People's bubbles stay cream.

## SOUND
Voices, silence, single effects: his music out of the wall (cut dead by his thumb) · taps · earbuds · the cone's hit · laughs of the bench · typing · message sent · Dino's X, slaps, slide, landing · clipper · "pff" of people who hold it back · the big laugh. Speaker voice = `spk` in `tools/audio.py`.

## Rules of this film
- Nobody but Haris is relaxed while the speaker talks. Cause and reaction in the same picture, or in the two halves of a split screen.
- The group is loud only because it laughs. Nobody explains or excuses himself in words.
- Bubbles and the phone inside x 120 … 940. 24 px of air between heads. Every face free except Dino when he hides.
- BANNED: sex, a shrill mum, a second explanation, an app push, music, background sound, a phone over a blurred room.

## QA
`tools/key.sh` stills at the cues · `tools/frames.sh` every frame → `tools/seq.sh` strips · `tools/flash.py` · `tools/gaps.py` · `tools/hear-lines.sh` · `tools/safe.cjs` 0 outside · `npm run check` 0 errors.
