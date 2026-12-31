# Chairo "Pod peškirom" · review log

<!-- One section per round, newest at the top. Renders are never overwritten: renders/v1.mp4, v2.mp4 … -->

## Round 3 · 2026-12-31 · renders/v3.mp4

**Owner on v3 (2026-12-31):** "commit and push it": finished.

**Changed (only the picture; sound and timing are v2's):**
- Every bubble, tail and shout spike is inside x 120 … 940 on both sides (v2: 22 of 26 were outside, the farthest touched x 1080). `SAFE` in `lib/engine2d.js` pushes them in by itself, `tools/safe.cjs` measures them.
- Bubbles that came in over Kenan's hair or the wall clock were lifted. "A ja u sedam!" is one line now.
- Main content that was at the edge: Dino's car key in the opening, the phone held out to us, the neighbour at the door, Haris in Kenan's confession. The camera stands 2-14 % further back in the shop shots; the phone is 9 % smaller.
- The floor in front is longer (its end showed at the bottom of the wider phone shot).

**Still past the line on purpose:** elbows, chairs, the outer edge of the towels, Dino's shoulder; Dino is half out while Kenan confesses to Haris, as in v2.

**Measured on the final file:** 38.5 s, 1155 frames, -14.3 LUFS, true peak -1.4 dBTP, the sound is bit for bit v2's; `npm run check` 0 errors, 1 known false warning (dead_stretch); 0 bubbles outside in any frame; no black frames; 32 stills with the side strips tinted looked at.

**Not verified:** how it looks inside TikTok / Reels on a real phone (120 … 940 is our own margin, not a published number).

## Round 2 · 2026-12-31 · renders/v2.mp4

**Owner's notes on v2 (2026-12-31):** "just move the text bubbles more inside and some main content if any, bcs its too to the right will clip on socials"; "keep this as the memory for future … text bubbles often go too cllose to the edge"

**Changed (only what the owner asked for):**
- Whole film at 1.1x (`speed` in config.js). The actors speak 10-20 % slower than the free voices, so each talking line was first brought to v1's length (`takeTempo`), then 1.1x on top. Shouts keep their natural length. v1 41.7 s, at exactly 1.1x 37.9 s; v2 is 38.5 s because the shouts are longer.
- Outro: "Frizeru, za tebe ima nešto novo. Klikni link u bio, tamo imaš aplikaciju besplatno." It answers the last exchange ("Ima li šta novo?" "NEMA!"). The card is the same.
- Voices: ElevenLabs v4. Kenan + outro = Ivan, Haris = Slobodan, Dino = Dominik, the neighbour = Sara. 5 calls, 1038 characters, no retry; "Klikni link…" reused from mali-pita-za-tebe. No fake shouting effects on them, only the towel (`fxT`).

**Had to follow:** the glide to Dino starts 0.2 s earlier against the words (Haris says "Dvije godine" later); the leather jolt under "DINO?!" 4 dB quieter and shorter (it covered the D); the car key lands before "Nemoj"; the camera jolt keeps its real speed.

**Measured on the final file:** 38.5 s, 1155 frames, -14.3 LUFS, true peak -1.4 dBTP; `npm run check` 0 errors, 1 known false warning (dead_stretch); every line understood by Whisper large-v3; no clicks, no black frames. The one "flash" reported at 33.13 s is the towels fluttering on NEMA! (looked at, fine).

**Not verified:** nobody has listened to it. The Epidemic Sound plan was still not checked for use in a promo.

**Weakest:** the first word "Kenane" is drawn out by the actor; Kenan turning Haris's finger is still small; Haris hidden behind the phone.

## Round 1 · 2026-12-30 · renders/v1.mp4 (first render shown to the owner)

**Owner's notes (2026-12-31):** "put at 1.1x change outro like "frizeru nek ne sjede jedan do drugog" is off and not matching the moment, generate voices so i can judge how it is"

**Before the render:** four fresh critics (drawing, stranger on a phone, pacing + sound, house rules) went through all frames of the first build; one fix round.
- They agreed on: Kenan's phone was held by nobody and black for 0.8 s; the finger on the lips could not be seen (skin on skin); "NEMA!" looked like cheering; "LAGAO SAM!" was a pile of heads; Haris's bubble hung over Dino inside the towel; the last confessions were spoken too fast (7.3 syll/s).
- Decided against: cutting "Četiri godine!" (it is in the script; owner's call); a caption for the "to the barber" line (house rule: card at once, voice only); shortening THE MOVE.

**Timing / sound changed:** l7, l8, l10, l12, l14 slower; phone arrives lit; both pushes about 1 s; three covered faces held 0.35 s before NEMA!; Haris jumps up before he shouts; way out of the towel 1.15 s; sniff and squeak on their frames; the NEMA puff removed (nobody could hear it).

**Added to the card by us, tell the owner:** the person at the door is the neighbour woman who was blamed for the scratch (card: a new client); the shaved line in both brows; Dino's moustache; Dino asks to be covered; Tuesday instead of a fixed day.

**Measured on the final file:** 41.7 s, 1251 frames, -14.2 LUFS, true peak -1.4 dBTP; `npm run check` 0 errors, 1 known false warning (dead_stretch); no flash frames; Whisper understands every line (writes "Komšinjice" for "Komšinice"); no clicks.

**Not verified:** nobody has listened to it. The Epidemic Sound plan was not checked for use in a promo.

**Weakest:** the free voices do not really shout (DINO?!, LAGAO SAM!, NEMA!); Kenan turning Haris's finger (14.6-15.6 s) is small; while the phone is held out Haris is hidden behind it.

**Edit points:** lines and gaps `episodes/peskir.js`, moments `peskir-cues.js`, camera and bubbles `peskir-picture.js`, people `peskir-room.js`, sounds `peskir-sound.js`.
