# Na nulu · SPEC

Script with every line, picture and sound: `NARACIJA.md` (v4; v1 approved 2026-12-24, changed since only by the owner's notes). **Not one word changes.** This file says how to build it.

**GOAL:** laugh → "I have a friend exactly like that" → tag him. For barbers: the reminder two hours before gets even Haris there on time.
**OUTPUT:** 1080x1920, 30 fps, about 46 s in all, outro included (round 4: 45.9 s with the real voices and the laugh; v9 43.2 s; v7 47 s, "maybe speed it up a bit"; v3 at 31.7 s was too fast to understand). No music at all.
**VOICES (round 4, owner: "generate voices"):** ElevenLabs, one take per character: Dino = Dominik, Kenan = Ivan, Haris = Luka; cta = the take of sjedi (Ivan). Raw takes `assets/vo-takes/raw/`, cut by `tools/v4-cut.py`, switched on by `takes` in `config.js` (remove it = the free edge-tts voices again). Tempo per line = `takeTempo`, level = `dbT` in `episodes/na-nulu.js`.
**ONE SELLING POINT:** "Termin uskoro", two hours before the appointment.
**CLARITY RULE:** someone who knows nothing must get, by 5 s: a bet · Haris must be here at five · on time = Dino's head is shaved to zero · one minute late = a free year. And at any moment: what time it is and who is winning.

## BASE (already copied from `sjedi/`, 2026-12-24)
`config.js` voices/colours/outro · `episodes/na-nulu.js` lines, cues, sfx (still the old film's content: rewrite) · `episodes/na-nulu-picture.js` set, poses, shots (still the old film's: rewrite) · `lib/cast/cast.js` looks + the strip mask · `lib/engine2d.js`, `lib/people2d.js`, `lib/handphone.js`, `lib/iphone.js`, `lib/notif.js` (ChairoNotif, true scale) · `tools/`. How things work: `../sjedi/handoffs/*.md`, `../sjedi/REVIEW.md` (read only; another session is working in that folder).
Remove what this film doesn't use (girl, booking screens, old strips, unused sfx entries) once the new one stands.

## SET: the shop from sjedi, same direction
Left to right: **bench under the window** | **glass door** | **Kenan's chair**, mirror, sign, shelf. Changes:
- **The wall clock moves above the door** and is bigger. It is the film's scoreboard: it has to be in frame and readable at 300 px video width in every shop shot except the three close-ups (Dino's face at the window, the stroke, the phone).
- **The window is taller** (its lower edge behind the bench backs), so a man on the pavement is seen from the chest up.
- The street in front of the shop (sjedi's `out` set): door on the left, shop window on the right. Through that window we see Kenan by the chair and a wall clock, both clear. No clutter.
Bright April afternoon, as in sjedi (December at five would be dark). Room light never changes.

## THE CLOCK (facts)
| Lines | Clock |
|---|---|
| 1-5 | 16:55 |
| 6-9, the silent face, the plan (9b), the run | 16:58 |
| 10-12, first street shots | 16:58 |
| Haris at the car: jumps 16:58 → 16:59 in view behind the glass (one tick) | 16:59 |
| 13-15 | 16:59 |
| threshold | jumps 16:59 → 17:00 in view, on the foot landing |
| 16, the chair, stroke | 17:00 |
| 18 to the end | 17:03 |
Analog, hour hand moves with it (16:55 = almost on the five). Phone lock screen 17:03. Hands change only on a straight cut, except the two jumps in view (16:59 on the street, 17:00 on the threshold). Round 2 changed the street from 16:59 to 16:58 → 16:59.

## CAST
- **Kenan:** identical to sjedi (yellow T-shirt, black quiff). Clipper always in the same hand. Calm the whole film; the only hint is a very small smile at the handshake.
- **Dino:** hero, new look. Very tall, glossy, freshly styled dark-brown pompadour with clean faded sides, clearly bigger than Kenan's quiff; purple T-shirt. Later the zero cut (see THE HEAD).
- **Haris:** as in sjedi (copper curtains, light skin, light blue shirt). In a good mood, honest, never understands what is going on.
- **Edin** (black curls, green hoodie), **Tarik** (brown mop, red T-shirt): the bench. No strips.
No two men share hair + shirt colour. One phone per man.

## THE HEAD (the film stands on it)
- **The lane:** face on, a clipper-wide channel straight back from the forehead through the middle of the pompadour, with a real notch in the silhouette. Kenan's hand and clipper lead, the lane grows exactly behind the blade, the hair comes off in one big lock and falls out of frame. One steady stroke about 0.8 s (total close-up about 1.4 s).
- **Zero cut (from line 18):** same skull, a tight even cap of very short dark stubble with a crisp clean hairline and small fade at the temples. It must look like good work on a good-looking man: not shiny, no egg, no patches, no redness. Different from samo-jos-jedan's old bald man.
- Hair, lane and stubble live inside the head group.

## SHOTS (cues from the voice, never typed seconds)
People big: the speaker's head + torso fill the frame; bubble beside the head, its top at y ≥ 420; nothing important in the bottom 20 %; floor ≤ ~12 % of the height.
| Beat | Framing and acting |
|---|---|
| 1-5 | Two-shot: Dino left and nearest to us, Kenan right, the clock above and between their heads, the bench men at the left edge behind Dino. Frame 0: Dino's hand already stretched out to Kenan, his other hand pointing up at his pompadour on "na nulu". The stretched hand **hangs there, still, for four lines**: that is the tension. "i minut": one finger up. "Uuu" from the bench, both lean in. l3 Kenan looks at the hand, then at him. l4: a shrug, the bench nods. l5: Kenan's free hand takes it: one hard shake, one small smile. Something moves every second, no camera whips; one straight cut is allowed (to Kenan or the bench), the hand stays where it was. |
| 6-8 | Straight cut, 16:58. Dino in front of the window, back to it, phone on speaker held up on the side of the bench (his screen-left hand), both bench men on that side, clock at the edge of the frame. l6 the other hand: one finger up, listen. l7 (round 3): ONLY Haris says it. The finger stays up and still, Dino's mouth is shut in a big grin; Edin and Tarik lean in, mouths shut, grins growing. **One bubble, its tail ends on the phone.** On the last word all three burst out laughing; the phone goes down to his side. l8 Dino loudest, eyes closed. During l8 Haris walks into the window behind him, phone at his ear, relaxed. Edin sees him: laugh dies, mouth open. Then Tarik. Dino laughs on alone. |
| 9 | Haris bends to the glass beside Dino's head, knocks, waves: "Evo me!" Dino's laugh stops on the knock. |
| face | Straight cut, close on Dino only (Haris may stay as a calm shape behind him). One second: the grin slides off, his hand goes up to the pompadour, one swallow. Nothing else. |
| plan (round 2) | Same wide shot as the call, 16:58. Dino looks up at the clock (one loud tick), bends to the bench, hand beside his mouth, 9b "Moram ga zadržati tri minuta!". Edin and Tarik nod together. Dino, both men and the clock in one picture. Nobody stands in the doorway in 6-9b: the bench pair sits on the bench, Haris is in the window above them. |
| run | From the bench to the door, the door opening is seen, the camera goes along. About 0.7 s. |
| 10-12 | Street, 16:58. Dino BLOCKS the door: door half shut behind him, both arms on the frame. The car's nose with headlight is in the picture from the first frame. "auto?": he points at it. Haris looks at the key, then at the car on "Siguran?". Clock through the shop window. |
| goes back | He walks to the car. Push to Dino in the door; behind the glass the clock jumps to 16:59 (tick). Until then the shop window is empty of people. Only when Haris has walked off do Edin and then Tarik come up from below the sill, side by side, and cheer without sound (round 2b). |
| 13 | Closer on Dino: sinks against the door frame, breathes out, both fists up towards the glass. Behind the glass Edin and Tarik, clock 16:59. |
| BIP-BIP | Cut to the wide street shot. Kenan is in the right-hand pane with the open cape, clear of the others (only in this shot). Haris only stretches out his arm; the car's indicators blink twice in the picture, exactly on the two bips, orange on Dino. Dino's face falls. |
| 14 | "Jesam!" beside the car, pleased, already turning back. |
| 15 | Edin and Tarik duck, Kenan goes to the chair: nobody behind the glass. Dino dives past low behind Haris's back and comes up on the other side. Haris walks in from the right, does not slow down; Dino's both hands on his sleeve, body leaning back, heels sliding. Haris smiles, notices nothing. |
| threshold | Inside, looking at the door from the front: Haris opens it and steps over the threshold towards us, Dino hanging on his sleeve behind him; the clock right above them. Foot lands = hand jumps to twelve = bell + one strike. All three stand still for about 0.3 s, Dino looks up at the clock. |
| 16 | Kenan by the chair, cape open like a bullfighter, chair turned to Dino. "Dođi na nulu!" (round 3): calm, pleased, a little louder; he collects the bet. Clock 17:00. |
| the laugh (round 4) | Owner on v9: "they should laugh". Kenan keeps a small pleased smile for 0.16 s after his line, straight cut, 1.0 s, 17:00. From the left: Tarik (bends over, slaps his knee twice) and Edin (thrown back, points up at Dino) on the bench roar with their whole bodies; Dino stands by the door, stiff, furious, looks at us, the quiff still perfect; Haris beside him smiles along, he doesn't know why. All four faces free, clock above the door. |
| chair | Straight cut, about 0.6 s, no words (round 3: l17 "Na nulu." is out): Dino already in the chair, caped, furious, jaw shut. Kenan behind him, clicks the clipper on. |
| BZZZ | Close, see THE HEAD. Dino looks straight at us, furious and dignified, one blink. |
| 18 | Straight cut, 17:03. Dino with the zero cut in the chair, arms crossed under the cape, Kenan right, Haris left next to the chair, tapping his bare wrist, foot tapping. |
| 19 | Dino swings his head to Haris: it bursts out of him, body too. |
| 20 | Haris holds his phone out beside his head in one move; the whole scene is pushed so the phone is about 680-740 px wide, lock screen upright, the notification near the middle of the frame, Haris's face beside it, readable for ≥ 2.2 s. The lower part of the phone may leave the frame. |
| 21 | Dino turns his head slowly from Haris to Kenan. Eyes narrow. |
| 22 | Kenan, sharp picture, to camera, brushes Dino's collar with the neck brush. Dino beside him, defeated. |
| cta | sjedi's outro 1:1 (blur over 0.8 s, "Klikni / LINK / u bio", chip, chairo.app). |

## PHONE (app truth)
Lock screen of Haris's phone, status bar and clock 17:03, "utorak, 13. april". One card, `ChairoNotif.html({ title: "Termin uskoro", body: "Fade · Kenan, danas u 17:00", time: "prije 2 h" })` at TRUE scale inside the phone. Nothing arrives, nothing is tapped: it has been there since three. No other notifications.
Dino's phone and Haris's phone during the call are seen from behind or edge-on; no invented call screen.

## MOTION
Straight cuts inside the scenes, gentle pushes, no whips, rolls or fades. Something new every ~0.7-1 s. The only pause is Dino's face. Replies back to back: gaps 0 to 0.05 s, measured quiet ≤ 0.2 s. Hands steady, no jitter loops, no idle cape flaps, bubbles stand still. Elbows slightly outward and never change side; arms never cross a face; no arm longer than its reach; no drawing swaps mid-move. Mouth moves only on the speaker's own line (as in sjedi).

## SOUND
As sjedi v12: a living, audible shop under everything (never ducked), street when outside or the door is open, every action has its own full physical sound with its tail. −14 LUFS, true peak ≤ −1 dBTP, voices ≥ 8 dB over effects while they sound.
Key sounds: the handshake clap · bench "Uuu" · phone voice (narrow band, small speaker), Haris alone (Dino's laugh in the call is his own actor's, `vo-takes/dino-laugh.wav`) · the bench's laugh at 17:00: the same two men as in the call, other passages, starts on "-lu", 9 dB lower under the chair, gone when the clipper clicks · laughter that peels off man by man to one laugh, cut by the knock · knock on glass · everything cut, one swallow · steps, door ripped open, bell · breath out · BIP-BIP · soles skidding · bell + ONE clock strike at 17:00 · clipper click + motor · the stroke = the loudest effect of the film · wrist taps · neck brush.
Clock ticks may run very low under 16:58-16:59 and stop at the strike.
New files: Freesound CC0 only, licence read on the page, listed in `source/sounds.md`, then REVIEW.md. Never Epidemic Sound files or files of unknown source (list in sjedi/REVIEW.md round 1).

## BANNED
Music. Kenan gloating or being unfair. Haris learning about the bet. Dino crying, shown ugly or laughed at after the cut. A line that explains the trick. App type enlarged. Two phones on one person. Wide shots with small figures. Any picture, wording or sound from the source videos. Leftover frames after a cut. Everything in memory.md "Never do".

## QA stills
Frame 0 · l2 finger · handshake · "krenuo sam" from the phone · Dino laughing alone with Haris in the window · knock · Dino's face · street two-shot · "Siguran?" · fists up + Kenan with the cape · bip-bip light · "Jesam!" · sleeve · threshold 17:00 · "Dođi na nulu!" · the laugh · in the chair · lane 25/50/100 % · 17:03 three-shot · "Otkud ti" · phone · "Ti si znao!" · Kenan to camera · outro start, middle, end.
