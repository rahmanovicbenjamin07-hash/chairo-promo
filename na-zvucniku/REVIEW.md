# Chairo — "Na zvučniku" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Finished · 2027-01-01

The owner on v8: "We are done with this one, commit and push." The film is `renders/v8-final.mp4` (39.0 s; not in git: `npm run render` + `node tools/final.mjs` make it again).

## Round 8 · 2027-01-01 · the owner on v7 (new: renders/v8.mp4)

**Your note:** Kenan does not need the first "Šta?": "it should just go, Dino, what? And that's it… shorter, better, more suitable".

**Built:** Kenan says only "Dino? ŠTA?!". He leans over to the side on "Dino?" and comes back up on "ŠTA?!"; the first jerk and its bubble are gone. Cut from the same recording, nothing new recorded. Nothing else changed.

**Measured:** 39.0 s (v7 39.5) · the scene is 2.8 s · both lines word-right by Whisper in the mix, outro too · `npm run check` 0 errors · `safe.cjs` 0 outside · `elbow.cjs` 6 (the known fast moves, looked at). **Not verified:** nobody has LISTENED to it.

**Weakest:** Whisper still writes "krama" for "krava" in the whole film.

## Round 7 · 2027-01-01 · the owner on v6 (new: renders/v7.mp4)

**Your notes:** the worst part is when Dino is found out. Dino's "no" first after all; not a loud scream, "more disappointed and like shy, reserved". Then, right after, the barber questioning: "what? Dino? What?", "goes maybe a bit on the side". The guys on the bench should laugh at it while the scene goes out, "because to them it's funny what happened".

**Built:**
- Dino: a small, broken "Ne… neee…" into his hands while he slowly sinks to the floor (no scream, no thud, no shake).
- Kenan on his last breath: "Šta?" (jerks up), "Dino?" (leans over to the side to see him), "ŠTA?!" (back up), then the dry look.
- The two next to Dino hold it in during "krava", burst out as the message ends, laugh through the whole scene and a bit into the next one (`laugh4`, `lfn` in zvuk-room.js).
- Own small addition: on "Dino?" he peeks through his fingers and hides again.

**Measured:** 2 new recordings, 132 characters, no retries · both lines word-right by Whisper under the laughing · `npm run check` 0 errors · `safe.cjs` 0 outside · `elbow.cjs` 6 (the known fast moves). **Not verified:** nobody has LISTENED to it.

**Weakest:** the scene is 3.3 s in one picture (1.7 s before); the film is 39.5 s.

## Round 6 · 2027-01-01 · the owner on v5 (new: renders/v6.mp4)

**Your note:** Dino's scream and the barber's "Dino?" should overlap a bit, "in moment, instead of one after other, barbers part should probs start before dino's one".

**Built:** Kenan's "Dino?!" comes first, right on the cut after the cow; the scream starts 0.2 s later, into it (0.27 s together), and Dino drops with the scream. Kenan stares while he screams, then the dry look. Kenan a bit more to the right ear, Dino to the left, so both stay clear. Same takes, no new recordings.

**Measured:** "Dino!" and "Ne!" both heard by Whisper in the overlap · `npm run check` 0 errors · `safe.cjs` 0 outside · no clicks. **Not verified:** nobody has LISTENED to it.

## Round 5 · 2027-01-01 · the owner on v4: "Generate voices now, so I can test." (new: renders/v5.mp4)

**Built:** the same words and pictures as v4 with real voices (ElevenLabs v4, one call per character, cut by `tools/v4-cut.py`): Haris = Slobodan, Dino = Dominik, Kenan + outro = Ivan, mum = Maja, the girlfriend = Sara. "Klikni link u bio…" reused from mali-pita-za-tebe. Every picture follows the new lengths. The free voices are still in `assets/vo` (remove `takes` in config.js to hear them).
- The speaker sound got a clearer version (`wall` in `tools/audio.py`): with `spk` "krava lizala" was heard as "krama lizao".
- The song is 3.5 dB lower while Dino says his first line.

**Measured:** 875 characters, 7 calls, 1 retry (outro: "ne mora" was heard "me mora") · mix −14.3 LUFS · every line right by Whisper large-v3, cut out alone ("krava lizala" once "krava lizava") · `npm run check` 0 errors, 1 warning (dead_stretch, known false alarm) · `safe.cjs` 0 outside · `elbow.cjs` 6, all inside fast single moves (looked at frame by frame) · no clicks.

**Not verified:** nobody has LISTENED to it.

**Weakest:** "Ajoooj…" is a quiet, creaky groan; "Neeee!" is a real scream and much harder than the free one.

## Round 4 · 2027-01-01 · the owner on v3 (new: renders/v4.mp4 → renders/v4-final.mp4)

**Your notes:**
- Dino falls and says nothing: "guy actually saying noo to fill out the void"; the barber: "dino?".
- 0:24: "the client in chair hands are glitching".
- 0:26: "some sfx or voice showing he got shy… disappointed ah or ajj or noo".
- The tap on mum's message: "really weird how instantly it snaps… it just flips to the speaker and I get a bit lost. Same for his girlfriend."

**Built:** "Neeee!" (Dino), "Dino?!" (Kenan, turns round), "Ajoooj…" (Haris, red, head sinks). Phone and shop in ONE picture (phone on top, bench and speaker below): tap, gold row, 0.3 s, then the wall says it; the phone slides away without a cut; for the girlfriend it slides out and her room slides in, the shop below never changes. Hands: the elbow was picked anew in every frame and jumped 209 px from side to side; now every arm keeps its side (`rot` in lib/arms.js). The same fault was in two laughing arms on the bench: fixed too. New mouth `mN` (wailing; the old open mouth looked like laughing). Own additions: a visible tap before Dino's message too.

**Measured:** 36.8 s (v3: 34.0) · −14.2 LUFS · `tools/elbow.cjs` (new) 141 → 2 elbow jumps, both inside one fast move · `safe.cjs` 0 outside · `npm run check` 0 errors, 1 warning (dead_stretch, known false alarm) · no clicks · Whisper: "Ne", "Dino?", "Ajoooj!" · silences on purpose: 13.35–14.05 s (they freeze), 27.3–28.05 s (he reads the phone).

**Not verified:** nobody has LISTENED to it. "Neeee" and "Ajoooj" are free voices stretched and bent by `tools/cry.py`: clean in the spectrum, but the acting has to be judged by ear.

**Weakest:** the free voices in the shouts; the two seconds of "Brate, ona frizura od Kenana…".

## Round 3 · 2027-01-01 · the owner on v2 (new: renders/v3.mp4 → renders/v3-final.mp4)

**Your notes:**
- Music at the start: "Desireless - Voyage Voyage" from about second 15, out of the speaker, instead of the made-up music.
- After "Brate, kakav zvuk": "k'o da je pjevač tu", not mama.
- Typing scene: "not needed at all"; the second one "so bad and off looking", out too.
- "It's barely noticeable they all stop laughing when he glances at them, I caught that by mistake going frame by frame."
- Girlfriend: "Opet si ostavio gaće nasred sobe" (or čarape).
- Dino's reactions together with the cow; when the cow ends he goes to the floor at once, "instead of wasting so much time".
- 00:30: "the fuck is this sfx of walking on grass".

**Built:** all seven. The song twice (15.15 s, then "Voyage, voyage" at 23.44 s), typing and bear ears gone, "Šta je?" with a full stop of picture and sound, the long johns, Dino inside the cow picture, no noise sounds left at all (the grass was a synthetic "pff" of somebody holding a laugh; cloth and whoosh sounds are out too).

**Measured:** 34.0 s (v2: 38.1) · −14.2 LUFS · `npm run check` 0 errors, 1 warning (dead_stretch, known false alarm) · `safe.cjs` 0 outside · no clicks · voices 7–8 dB over the song · Whisper understands every line, "obuk'o" once as "ovuko" and "od Kenana" runs together · silences on purpose: 13.1–13.85 s (they freeze), 25.1–26.35 s (he reads the phone and understands).

**Not verified:** nobody has LISTENED to it: whether the song is cut in on a good syllable, whether the speaker colour still lets it be recognised.

**Weakest:** 16.8–18.5 s, "Brate, ona frizura od Kenana…": the calmest picture of the film. And the free voices, most of all "Glavu gore, medo!".

## Round 2 · 2027-01-01 · the owner on v1 (new: renders/v2.mp4)

**Your notes:**
- "I have new headphones": okay, puts them in, and says like $200, not 12.
- After mum's voice: "dude, how good is this sound quality".
- It is a shameful message and everyone laughs; he replies with TEXT, not with his voice.
- After Dino's voice message no spoken line: hands in an X, holds his head, hands over his eyes: embarrassment and regret.
- End: he sees he was connected to the speaker the whole time; HE is embarrassed (face, gesture). The shop finishing his mum's sentence is "really weird", nobody has a reason to be that loud. Not sure mum fits there at all.
- "Everything is pretty much still and the same the whole time … the scene is the same like 99% of the time. I don't feel like this will keep attention."
- The Wi-Fi animation / the flight to the speaker: "something off", "try-harding and too much".
- Context and dialogue "pretty bad". The whole video "somehow off".

**Built:** new script from mum's message on, new pictures, new ending (NARACIJA.md has every line and where each note went). v1's flight, gold arcs, "Ne čujem!", "To nije moj glas.", spoken answers, mum's last messages and the group shout are gone.
- 18 shots instead of one room: whole shop, close, phone, bench, over his shoulder, two split screens (sofa, cow), sound menu.
- Own inventions, not asked for: sofa and cow, bear ears, "Radim oko uha", "Volim te, medo moj!", the towel, "Glavu gore, medo!", the outro line.

**Measured:** 38.1 s · −14.3 LUFS, true peak −2.0 dBTP · `npm run check` 0 errors, 1 warning (dead_stretch, known false alarm) · `safe.cjs` 0 outside (all bubbles; the phone while he uses it in the shop, the speaker while it talks) · longest shot 3.3 s (the earbuds go in), then 3.0 s (sofa, "Vadi slušalice") · pace max 5.9 syllables/s · no clicks · two silences over 0.4 s: 12.0–12.55 (message sent) and 28.75–29.4 (he reads what his phone is connected to), the second on purpose · Whisper on the finished file understands every line, only "od Kenana" runs together ("otkenana") and "medo" came out as "medu" once.

**Not verified:** nobody has LISTENED to it: whether the laughs (real recordings) sit well with the free voices, whether the speaker voice sounds like a speaker.

**Weakest:** 21.9–23.9 s and 10.4–12.3 s, the typed answers: two seconds without a voice each, the viewer has to read. Then 12.4–13.3 s: the bear ears are two fists on his head, clear only because the teddy came just before. And the free voices: Kenan's "Glavu gore, medo!" should be said through laughter.

## Round 1 · 2027-01-01 · renders/v1.mp4 → renders/v1-final.mp4

**Your notes** (timestamp + what you felt, in your own words):
-

**Built:** the whole film from the picked card (ideas/2027-01-01-2, card 1), free voices, 1.2x, no music bed.
- THE MOVE 3.0–6.9 s in one take: phone → past his ear → along the wall → speaker → Senad, Dino, Mirza → back. At 25.5–27 s his eyes go the same way, with a thin gold trail.
- Own changes against the card: see NARACIJA.md "Changed against the card" (the reason at the start, "To nije moj glas.", "Ne čujem!", mum's last message, the outro line).

**Measured:** 35.7 s · mix −14.2 LUFS, true peak −1.3 dBTP · `npm run check` 0 errors, 1 warning (dead_stretch: it does not see the picture code's own movement; `flash.py` finds no frozen stretch over 0.4 s) · `safe.cjs` 0 outside x 120…940 (bubbles, phone, speaker; the phone and speaker are not counted in the close shots of THE MOVE and of Dino on the floor) · pace max about 6 syllables/s · no hole over 0.4 s in the sound, no clicks · every line recognised by Whisper on the finished mix; the shout was tested as a whole, not voice by voice.

**Not verified:** nobody has LISTENED to it: whether the speaker voice sounds like a speaker, whether Dino is recognised as the same man, how the shout of four feels. Measured only.

**Weakest shot:** 12.2–15.2 s, the girlfriend's message: one picture for three seconds, only faces change. Next idea: a small visible thing in Haris's hands (he wipes the tear with the towel). And the free voices: mum and the shout will gain most from real acting.
