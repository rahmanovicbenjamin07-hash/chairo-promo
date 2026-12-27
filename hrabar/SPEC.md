# Hrabar · SPEC

Script with every line, picture and sound: `NARACIJA.md` (v2, approved). **Not one word changes.** This file says how to build it.

> **ROUND 3 (script v4, approved) wins over everything below.** `handoffs/round3-picture.md`, `handoffs/round3-sound.md`. No wind, no shrinking, no tiny boss, no car. From the end of cut 2 on he is a giant with perfect hair. New: the raise is granted, the street, "Ronaldo" on the phone, the offer in the same shot, the mirrored Monday.

> **ROUND 2 (script v3, approved) changes this file. Where they differ, this block wins.** `handoffs/round2-picture.md` and `handoffs/round2-sound.md` have the details.
> - The rule is said out loud (Kenan, k3) and then shown FOUR times: hair pass → bigger, at once, under the clipper, in the same uncut shot.
> - Hair has five states: awful (0) → side clean → **decent** (fringe off the face) → other side clean → perfect; ruined by the wind.
> - Haris has a short beard at every size. The giant has wide shoulders and a chest: a strong man, still in his own shirt, no superhero.
> - One call, no second ring, no "Sunday".

**GOAL:** laugh → "that's me after the barber" → send it to the colleague who would never say it to the boss. For barbers: my haircut does this to people, and Stalni termin brings them back every week.
**OUTPUT:** 1080x1920, 30 fps, about 37 s in all, outro included (35-42 is fine, clear beats short). No music at all. Free edge-tts voices only.
**ONE SELLING POINT:** Stalni termin.
**CLARITY RULE (the film was sent back once because nobody understood it):** with the sound off, somebody who knows nothing must get: (1) good hair = he is big, ruined hair = he is small, (2) small he says yes to his boss, big he says no, (3) the wind takes the hair and with it the size, (4) the boss is just as small and comes for the same thing, (5) next Monday he is big when the boss calls. Nothing else may ask for attention: nobody on the bench, no second story, no extra gag.

## BASE (copied from `na-nulu/`, 2026-12-27)
`config.js`, `episodes/hrabar.js` (lines, cues, sfx) and `episodes/hrabar-picture.js` (set, poses, shots) still hold the old film: rewrite. Engine: `lib/engine2d.js`, `lib/people2d.js`, `lib/cast/cast.js`, `lib/handphone.js`, `lib/iphone.js`, `lib/auto.js` (car), `tools/`. How things work: `../na-nulu/handoffs/build-*.md`, `../na-nulu/REVIEW.md`, `../promaha/handoffs/` if present (wind, flying cloth, door in the storm: `../promaha/episodes/promaha-picture.js`), app screens port: `../sjedi/lib/app-screens.js`. **Read only outside `hrabar/`.** Another film (`drzi-ovo/`) is being built at the same time.
Remove what this film doesn't use (Dino, bench men, notification, old sfx files) once the new one stands.

## SIZE (the film stands on it; stills first)
World: Kenan is 440 units high (`st.s` 1). Floor 640.
| Size | `s` | In the chair | Standing |
|---|---|---|---|
| tiny | about 0.5 (0.48-0.55, one number for the whole film, the boss has the same) | lost in the big chair: head below the headrest, the seat as wide as a sofa, two small shoes sticking out over the edge of the seat. The cape is a tent that covers half the chair | the door handle is above his head; he reaches Kenan's belt |
| normal | 1 | fits, feet on the footrest | as Kenan |
| giant | about 1.5 (1.45-1.6) | head far above the headrest and above Kenan's head, knees over the armrests, shins and big shoes down to the floor, the cape a bib on his chest, the armrests squeezed | taller than the door frame, he has to duck |
- **Never changes size:** room, chair, door, clock, clipper, phone, **the cape** (that is why it is a tent, then fits, then is a bib) and Kenan.
- It is ONE man: same face, same stubble, same proportions, same shirt at every size. Tiny is a small adult, never a child: stubble, strong brows, adult hands, a shirt that fits. No "child" proportions, no bigger eyes.
- Growing and shrinking is one smooth move of about 0.8-1.0 s with a small overshoot, anchored where he touches the world (seat of the chair / feet on the ground). Body first: neck, shoulders, then knees and shoes. No swap of drawings, no jump.
- **Cause before effect:** first the hair changes, about 0.2 s later the size.
- Kenan never reacts to it. He only moves his hands to where the head is now.
- Test: a still at 300 px width must be readable in one second.

## HAIR (four states, all in the head group, all the same copper)
1. **sad:** overgrown, flat, hanging, a strand over one eye. 2. **half:** one side a clean fade, the rest still sad. 3. **perfect:** a high, glossy, swept-up quiff with clean faded sides; everybody would want it. 4. **ruined:** the same hair blown in every direction, one lock across the face, some standing straight up. Different from "sad": it is the wreck of the perfect one.
The boss's hair is as bad as "ruined" in his own colour (dark, a little grey at the temples).

## CAST
- **Haris:** identical face, skin and copper colour to na-nulu/sjedi, light blue shirt, plus light stubble. Hero of every frame.
- **Šef:** new. About 40, white shirt, dark tie pulled loose, short dark beard, lanyard or car keys in his hand. Sweating, out of breath, honest. Not a villain, not an old man, not a clown.
- **Kenan:** identical to na-nulu (yellow T-shirt, black quiff), clipper always in the same hand.
Nobody else in the film. The bench is empty or out of frame.

## SET
Shop from na-nulu (door with the wall clock above it on the left, chair in the middle, mirror, sign, shelf). Bright morning light, never changes. Street from na-nulu in front of the shop: bare or barely green trees, clear cold morning, no snow, no Christmas. The door handle sits at about 250 units above the floor, inside and outside the same.
Door glass: a small sign "PON–SUB 7:30–19" (readable only if it falls out that way).
Clock: 7:40 (lines 1-7) · 8:00 (from KENANEEE on) · 7:55 (next Monday). Analog, changes only on a straight cut.

## THE PHONE IN HIS HAND
Same phone, same size, all film: tiny Haris needs both hands and it is as big as his chest; normal: one hand; giant: two fingers, a matchbox. Its screen faces us while the boss is on speaker: a plain dark call screen with "Šef" in big letters and "zvučnik" at most (no brand look, no copied iOS buttons). The boss's phone bubble has its tail on the phone and a small dark tag "ŠEF" on its upper edge, so it is clear who is calling with one look.
The second call: it rings, the screen lights up, he looks at it before he answers.

## SHOTS (cues from the voice, never typed seconds)
People big: the speaker's head + torso fill the frame where the size allows it; bubble beside the head, its top at y ≥ 420; nothing important in the bottom 20 %. **The camera must keep the size readable:** Kenan and the chair are in every shop shot. Shots 1, "Neću" and 13 have EXACTLY the same camera, so that only the man changes.
| Beat | Framing and acting |
|---|---|
| 1-2 | Frame 0: the key frame. Chair in the middle, tiny Haris in it, Kenan's head and torso beside/behind him, the phone "Šef" in both hands, clock in frame if it fits. He shrinks into his shoulders at the voice, then nods: "Može, šefe." |
| 3 | A little closer. He puts the phone in his lap, looks up at Kenan, one small fist up. Kenan looks down at him, one brow, clipper on. |
| BZZZ 1 | Close enough to see the clean side appear behind the clipper (one steady stroke, hair falls once), then he grows. The chair sinks a bit and creaks, the shoes come down to the footrest, the tent becomes a cape. He looks down at himself. |
| 4-5 | The camera of frame 0. Phone rings, he answers with one hand. "Neću." slips out of him: eyes to us, then to Kenan. Kenan just looks for the next spot. |
| BZZZ 2 | The second half, a flick of the comb: the quiff stands. He grows out of the frame, the camera has to go up and back with him (one eased move). Knees over the armrests, two shoes hit the floor one after the other. |
| 6 | Low, slightly from below: the giant fills the frame, Kenan's head at his shoulder, clipper up at arm's length, the phone a matchbox between two fingers. Free hand on the heart, then a finger down at the phone on "u lice". |
| quiet, 7 | Close on the giant's face and the tiny phone. His brow moves first. "Dolazim." comes out of the phone. He keeps his pose, one swallow. Not scared yet: too big for that. |
| king | Cape off with one hand (a handkerchief to him), chest out, heavy steps to the door, he ducks, his quiff brushes the bell. |
| gust | Street, straight on, the door behind him as the ruler. One second of glory, eyes closed, sun. Then the gust from the side: quiff goes, hair everywhere, he grabs for it with both hands. 0.2 s later he goes down like a lift until the handle is above his head. The shirt shrinks with him. He looks at his hands, then up. |
| car | A big black SUV rolls in from the right and stops next to him, front wheel nearly as high as he is. We see nobody in it (dark glass). He looks along it, up. |
| 8 | Straight at us, both hands in the hair: "KENANEEE!", turns and runs to the door on short quick legs. |
| the door | Inside, the camera LOW, at the height of the small people. Haris, 8:00, holds on to Kenan's trouser leg (Kenan mostly legs, apron or T-shirt and the hand with the clipper). Both look at the door. A car door, steps. The handle goes down. The door opens. |
| 9 | In the doorway a man exactly as small as Haris, wrecked hair, tie loose, out of breath, keys in his hand, the black car behind him. "Kenane, brzo, šišaj!" |
| 10 | Two-shot at their height: the two small men left and right of Kenan's legs, nose to nose from about a metre. "Šefe?!" The boss freezes, one hand goes slowly over his hair. |
| 11 | Camera up and back in one move: Kenan in full, the two small ones below him, both looking up. He says it in passing while he shakes out a GREEN cape for the boss. |
| 12 | Haris pulls Kenan's T-shirt down to him and says it behind his hand, one eye on the boss. |
| phone | Haris's phone, held upright beside his face with one small hand; the whole scene is pushed so that the phone is about 620-700 px wide and his face is still beside it. The offer page, his palm on "Prihvati", then the toast. App UI in the app's real proportions. About 2.4 s in all. |
| 13-14 | Straight cut: the camera of frame 0 again, clock 7:55. Giant Haris in the chair, perfect hair, phone in two fingers. The same recording: "U subotu radiš!" He doesn't even hurry: "Neću." Same words, same frame, other man. |
| 15 | Kenan to camera, sharp, the giant beside him, smiling. |
| cta | na-nulu's outro 1:1. |

## MOTION
Straight cuts inside scenes, gentle pushes, no whips, rolls or fades. Something new every ~0.7-1 s. Replies 0.15-0.25 s apart; the only long pause is the one before "Dolazim.". Hands steady, no jitter loops, no idle cape flaps, bubbles stand still. Elbows slightly outward and never change side; arms never cross a face; no arm longer than its reach; no drawing swaps mid-move; no leftover frames after a cut. Mouth moves only on the speaker's own line.

## VOICES
Rate 0 to +8 %, at most ~5.8 syllables per second, normal speech. Haris: tiny = high (about +60 Hz), normal = 0, giant = low (about -35 Hz); same rate. Boss: on the phone low and close (narrow band, small speaker, but loud), in person as high as tiny Haris. Lines 1 and 13 are the same file. "KENANEEE!" is a real shout with a long last vowel, high. Check every line with Whisper; if a word changes its ending, fix the take.

## SOUND (carries the film)
A living, audible shop under everything (never ducked), street when outside or the door is open, every action its own full physical sound with its tail. −14 LUFS, true peak ≤ −1 dBTP, voices ≥ 8 dB over effects while they sound.
Key sounds: end-of-call beep and one plain ring · clipper into hair (two strokes, the second bigger) · **growing** = leather + wooden/metal creak going down in pitch + cloth, no cartoon boing, no riser · two heavy shoes on the floor · the quiet before "Dolazim." (clock + one breath on the line) · heavy king steps, bell brushed by the quiff · **one big gust** · **shrinking** = his own outgoing breath/sigh rising in pitch + cloth, like air leaving, no whistle · SUV: tyres, deep engine, handbrake · quick small steps (the same for Haris and the boss: that is a joke) · handle, bell · cape · tap, one ping.
New files: Freesound CC0 only, licence read on each page, listed in `source/sounds.md` and REVIEW.md. Never Epidemic Sound files or files of unknown source.

## BANNED
Music. Superhero look, muscles, transformation glow, sparkles, speed lines. Tiny Haris as a child or a cute doll. The boss as a villain or old man. Kenan surprised by the size. A line that explains the rule. App type enlarged. Two phones on one man. Wide shots with small figures. Snow, New Year decoration. Any picture, wording or sound from the source videos. Everything in `.claude/video/memory.md` "Never do".

## QA stills
Frame 0 · "Može, šefe" · fist up · stroke 1 half · growing half · "Neću." · stroke 2 · growing half · giant · quiet · king at the door frame · street glory · gust · shrinking half · tiny at the door handle · car · KENANEEE · holding on to the leg · door opens · boss · nose to nose · Kenan + two small men · "u pola osam" · phone · toast · next Monday · "Neću." · Kenan to camera · outro start, middle, end.
