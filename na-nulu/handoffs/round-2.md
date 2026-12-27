# Round 2: the owner's notes on v3 (he watched it), and what to build
His words:
1. "at evo me krenuo sam part, there is a guy on the door making it look weird and confusing"
2. "the scene where guy goes to the car is not clear like hes trying to make him late and take time, its just random here"
3. "video is going too fast looks like u sped it up, hard to understand half the shit"

STRICT SCOPE: only these three. Everything he didn't mention keeps its look (cast, set, bubbles, phone, zero cut, outro, sounds). Other ideas go into the report as recommendations.

## 1. Speed (the biggest note, whole film)
Measured: v3 = 6.6 syllables/s, median gap -0.01 s. platio-na-maturi (his best film, 46 s) = 5.8 with 0.12 s, ubaci-malog 6.2 with 0.30 s.
- Voice rates 0 to +8 % (no line above +10 %). Whole film ≤ 5.6 syllables/s, no single line above ~6.5. Remove the "?!" spelling trick on l3 if it is no longer needed. Measure with `node na-nulu/tools/pace.cjs na-nulu` from the repo root (vowels / (end - start) per line).
- 0.15-0.30 s between ordinary replies; about 0.4-0.6 s after a line the viewer has to take in: after l2 (the bet is complete), after l8, after l9b, after l19. The chorus still starts exactly together with the phone.
- Action beats at a natural speed: handshake, laughter dying man by man (each stop readable), his face ~1.1 s, the run ~0.7 s (door opening visible), Haris's look at the key, his way to the car, bip-bip, the sleeve ~1.5 s, 17:00 on the doorstep ≥ 1.0 s, the stroke ~1.3 s, the finished head visible ~0.5 s before anyone talks, phone at full size ≥ 2.8 s, the CTA at a normal rate.
- Expected length 42-45 s. Don't squeeze it. But no dead air: every pause has a face or an action in it; nothing over ~2 s without a line or an event.
- Bubbles stay up long enough to read (≥ 0.9 s for two words, ≥ 1.2 s for a full line), and still sit word-synced.
- Movements that were tuned to the short timing (gestures, blinks, steps, laughs, beds, sound tails) must be stretched or repeated naturally, no frozen poses, no slow motion.

## 2. Nobody in the doorway (l6-l9, the call)
- Edin sits / stands with Tarik on the bench side, as in the bet. In front of the door glass there is NOBODY, in the call and in the run. Dino stays between the window and the door.
- Haris still comes into the window with his face completely free, and the knock is visible. The three chorus bubbles stay, each at its own head, phone big. If Edin and Tarik side by side get too tight for Haris: move the camera, or make the bench pair lower / closer together. Shoot 2-3 layouts as stills first, choose the clearest at 300 px width.
- Same people, same places from the bet to the run: nobody changes sides in a cut.

## 3. The plan must be obvious (from his face to the sleeve)
The viewer must be able to say: "Haris is on time, so Dino is stalling him, and he sends him back to the car to win minutes."
a) After the face: Dino's eyes go UP to the clock (it is in the frame, 16:58, one loud tick), then he bends to the two on the bench, hand beside his mouth: **l9b "Moram ga zadržati tri minuta!"** (new line, Dino, urgent, half whispered but clearly understood). They nod at once. One clear shot with Dino, both bench men and the clock.
b) He runs out and BLOCKS: he pulls the door half shut behind him and stands in the doorway with both arms spread on the frame. Haris has to stop in front of him. It must be readable without sound that he isn't letting him in.
c) **The car is in the picture.** Parked at the kerb on the right side of the street, from the first street frame at least its nose and one headlight, clearly Haris's. Use the drawing of `../auto-u-salonu/lib/auto.js` (READ ONLY there: copy the file into na-nulu/lib, new modest colour that suits the palette, no logo, no plate text). On "auto?" Dino points at it, on "Siguran?" Haris looks from the key to the car.
d) Haris walks back towards the car. Behind his back Dino turns to the window: the clock behind the glass jumps from 16:58 to 16:59 where we can see it (tick), Edin and Tarik are at the glass and cheer silently, Kenan opens the cape. THEN "Godinu dana džabe!".
e) BIP-BIP: Haris has stopped after a few steps and only stretches out his arm: the car's indicators blink twice IN THE FRAME, orange light on Dino. "Jesam!", and he is already coming back. Dino's face falls.
f) The sleeve as before, but time to read it: Dino pulls back with his whole weight, Haris doesn't notice. 17:00 on the doorstep as before.
Update the clock table in SPEC.md (16:58 in the first street shots, 16:59 while Haris is at the car).
The street needs its own room now: one wide shot with door + window + clock + car if it stays readable at 300 px; otherwise two shots with clear screen direction (shop left, car right).

## Words
Only l9b is new. No other word changes. l13, l15 etc. stay.
