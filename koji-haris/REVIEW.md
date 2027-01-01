# Chairo — "Koji Haris?" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Approved · 2027-01-01 · "commit and push. It's okay." → renders/v13-final.mp4

## Round 8 · 2027-01-01 · "Narration is cool, but why did you change the caption … should be just single TI" → renders/v13-final.mp4

**Built:** only the bubble, back to "TI SI UMRO?!". Voices and timing are the same as v12.

## Round 7 · 2027-01-01 · "TI should be emphasized, maybe even longer … it's not the problem of dying, it's the problem of who dies" → renders/v12-final.mp4

**Built:** only the last line. New recording, unedited and not sped up: long, high "TIII", then "si umro" falls away. Bubble "TIII SI UMRO?!". Nothing else changed.

**Not verified:** nobody has LISTENED to it.

## Round 6 · 2027-01-01 · "Why did you change the you died part? More questionable, the expression is on the second word … feels hella weird, like you modified it manually" → renders/v11-final.mp4

**Built:** only "TI SI UMRO?!". The computer-bent line is gone (versions/v10/). A new recording, three readings in one call, no shouting; used the second one, its melody untouched: "Ti si…", a pause, "umro?" climbs. Nothing else changed.

**Not verified:** nobody has LISTENED to it. It is asked in disbelief, not screamed, so the last line is calmer than before.

## Round 5 · 2027-01-01 · "TI SI UMRO is pronounced wrong, like he died instead of questioning" + "cura like a command, maybe cura je" → renders/v10-final.mp4

**Built:** only these two lines. "TI SI UMRO?!": three takes all fell on "umro" (a statement), so the melody of the best one is bent into a question (tools/bend.py): high on TI, low in the middle, up at the end (230 to 430 Hz). Opener: "Samo da se javim, cura je." recorded again, bubble changed. Everything else as in v9. 32.1 s.

**Not verified:** nobody has LISTENED to it. The bent line is the one to listen to: it was worked on by computer and may sound a little less natural than the others.

## Round 4 · 2027-01-01 · "Make voices with elevenlabs" → renders/v9-final.mp4

**Built:** all voices ElevenLabs: Kenan + outro = Ivan, Haris = Slobodan, Selma = Sara (her laugh too, so no stock laugh any more). Same words, same picture as v8; mouths, sweeps and cuts hang on the real voices. 32.2 s, -14.2 LUFS. 6 calls, 789 characters, no retries. Shouts 3 dB over the talking.

**Not verified:** nobody has LISTENED to it (words by Whisper, levels measured). "cura" in the first line has a soft c: right on the whole film, heard as "sura" when that line is cut out alone.

## Round 3 · 2027-01-01 · your notes on v7 → renders/v8-final.mp4

**Your notes:** "Zovem te za minut" and the outro "don't answer calls" are "really weird": why does she hang up so suddenly and call again, and why is he so chill again? "Better to put it as a prank … or make it believable somehow."

**Built:** only the ending. After "gotov sam" nobody in the shop breathes; she bursts out laughing: "PRANK! Šalim se, ljubavi!"; everybody breathes out; Kenan, hand on his heart, "Selma, umro sam!"; Haris "TI SI UMRO?!"; Kenan sees the razor in his own hand and hides it; the shop laughs. Outro: "Frizeru, od pranka te ne možemo spasiti. Od poziva za termin možemo." Everything before is as in v7.

**Mine, please judge:** "TI SI UMRO?!", the hidden razor, the outro line.

**Not verified:** nobody has LISTENED to it; her laugh is a stock recording, the words are the free voice, so it may sound like two people.

## Round 2 · 2027-01-01 · your notes on v4 → renders/v7-final.mp4 (v5 and v6 were my own checks)

**Your notes:**
- "Maybe the longest video I have ever watched. I was so bored."
- Break the fourth wall: after "we need to talk" the client stops time and says to us "is this guy fucking serious? I'm having a blade on my neck and his girl is breaking up with him?"; then it goes on and gets crazy.
- "The animation is really off."
- The reflection in the blade: really cool, done poorly: unclear until the end, stretched, the focus shifts.
- The start does not say what is going on and what can happen.
- The second Haris: "not needed … really fucked up and bad". Only the coincidence counts.
- 16–21 s (slow-motion shave, newspaper): "does not make any sense at all".

**Built:** a new film on the same idea. Out: the second Haris, Raspored, the slow motion, the newspaper, the ride on the blade. New: the phone rings in the first picture; time stops and he tells us; "Ja odoh." and the cape that pulls him back; Kenan talks with the razor hand; the blade as one still picture with his eyes in it; the whole shop breathes out; it rings again. New way of moving for everybody (springs, weight, rests).

**Mine, please judge:** "Ja odoh.", the cut-off tuft, the ending "NE JAVLJAJ SE!", the outro line about the phone. No swearing in "Je l' ovaj ozbiljan?!".

**Not verified:** nobody has LISTENED to it. Free voices: the shouts would gain most from real ones.

**Measured on the finished file:** 29.0 s, -14.3 LUFS, no flashes, no frozen parts, 0 bubbles outside x 120…940, 0 drawing errors (`node tools/nan.cjs`, new). Whisper hears every line; "Hej" in Selma's first line is unclear in the free voice and "Nema." is heard as "Nemo" in the mix.

**Weakest:** the two freezes use the same grey look; the walk to the door is short and seen from far.

## Round 1 · 2027-01-01 · renders/v4-final.mp4 (v1 to v3 were my own checks)

**Your notes:**
-

**Built / measured:**
- 45.5 s · −14.3 LUFS · true peak −1.7 dBTP · `npm run check`: 0 errors, 1 note ("nothing changes": it cannot see the drawing, which is made anew in every frame) · `tools/safe.cjs`: 0 outside · `tools/flash.py`: no flashes, nothing frozen over 0.4 s
- voices: free edge-tts, built at 1.2x; Whisper understands every line, the three "ON!" takes one by one
- the move on the blade, the slow motion and the arm fight looked at in close steps, every scene at full size

**Against the card:** two short lines for Selma ("Treba nam pauza.", "Nije do tebe."), so that Kenan's shouts answer something; "tu-tu-tu…" when she hangs up; a flash on the other Haris's smile. 45.5 s instead of about 42.

**Not verified:** nobody has LISTENED to it: voices and effects are measured only. Free voices can't whisper or sob: "Harise… mogu l' ja tvoj auto?" and "IMA NEKO DRUGI?!" gain the most from real voices.

**Weakest shot:** the slow motion (16.1–19.1 s): the arm and the blade have to go round quickly, so the four strips are easy to miss one by one. After that: the two-shot of Haris and Kenan comes back four times from the same side.

**Edit points:** lines → `episodes/haris.js`; moments → `episodes/haris-cues.js`; shots s1 … s14 and bubbles → `episodes/haris-picture.js`; the move → `haris-move.js`; the app → `haris-phone.js`; sounds → `haris-sound.js`. Stills at any cue: `tools/at.sh out.jpg 4 480 "stop+.3" "st[1]+.2"`.
