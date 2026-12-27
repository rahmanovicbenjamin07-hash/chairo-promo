# Samo nemoj zvat · REVIEW

<!-- One section per round, newest at the bottom. Renders are never overwritten. -->

## Round 1 · v1 · 2026-12-27
**Script:** v1, approved by the owner ("ok go build it, with the "Samo nemoj zvat" ending"), word for word, ending A. 44.1 s with the outro (brief: about 35-45 s). Voices at a normal speed.

**Built:** one room (couch, lamp over the phone, the sister's table), Haris, Tarik, Dino, the sister, Kenan only as a contact picture and a voice. Phone call screens (drawn, neutral: contact, "Pozivanje…", running time, "Poziv završen") and the real booking screens (3/3, "Zakaži · 20 KM", Zakazano; Wed 13 Jan 17:00; strings read in bsaas-app ae53daf).
**Voices:** free edge-tts. **No music.** 40 sounds, all Freesound CC0 (`source/sounds.md`), plus an own ringing tone.

**Changed while checking**
- The dead quiet after the crash: 0.4 s → about 0.8 s, with one spoonful in it (film 43.7 → 44.1 s). `gap` of l10 and `c.land`.
- The lamp's light and the place of the phone on the table stay the same when the cushion comes down.
- "Samo nemoj zvat.": a flat hand beside the mouth instead of a raised finger (could be misread).

**Measured:** -14.3 LUFS, true peak -1.4 dBTP. Voices 9-21 dB over the sounds (lowest: l2, l14). No holes. HALO! is the loudest voice, the landing the loudest effect. Whisper hears every line in the mix. `npm run check` 0 errors. Rendered file looked at every 0.5 s, 23-38 s at 5 fps, the throw at 15 fps.

**NOT verified:** nobody has listened to it or watched it at full speed with sound. By ear: is the crunching pleasant for 44 s, is "HALO!" loud-funny or ugly, is the tiny "Halo?" in the air heard at once, is the landing three bodies or one crash.

**Weakest:** the two friends jump back over the couch in about 0.4 s (three bodies overlap) · Haris holds one pose during "I ne moram ni s kim pričat?" · the mirror is over 5 s in one frame.

**Own additions, for the owner to judge:** the phone lands on the sister's table, leaning on the cereal box · "Osim ovog" is a picture from above · the friends come back over the couch for the hug · the slipper that falls last.

**Posting:** at least a week between this film and `brojim-glave` (both: a shy client, a child has the answer).

### Owner's notes on v1 (2026-12-27)
> "the blue guy doesnt have legs anytime, video is too slow, like gap between talking points is too noticeable
> whole video has layout index issues, some stuff are above others and hard to notice, or make it clustered, for eg 00:25 fingers inside couch
> start should be "this is one of my biggest fears" or something like that instead of current one
> its not easy to notice he is training for the call
> the effect as barber answers is cool just on start and end of effect and during something is missing, like some sfe or sum"

## Round 2 · v2 (2026-12-27) · `renders/v2-final.mp4`, 35.7 s

**Changed, per owner note**
- *No legs / layers:* every shot laid out again. Whole bodies with legs and feet, faces free, hands grip the couch from the front, friends always stand behind the couch, slow motion with sky between all bodies.
- *Too slow:* 44.1 → 35.7 s by cutting pauses, not by faster voices (rates 0 to +8 %). The three pauses over 1 s all have action in them (scream into the cushion, crash, booking).
- *Start:* "Ovo je jedan od mojih najvećih strahova." then "Već dvije sedmice moram nazvat frizera."
- *Training unclear:* mirror scene with a DOBAR DAN card, hand as a phone, Tarik as the coach ("Opet."), and the line "Prvo vježbam."
- *Slow motion empty in the middle:* sound through the whole flight, rising to the landing; stretched shout, the phone turning, "Halo?" out of the flying phone, three separate thuds. In the picture: darker room, light on the phone.

**Found and fixed while checking:** HALO! pointed at Haris instead of the phone · hands in the lap were one lump · Dino's shirt hung free past the couch · lamp over Haris's sleeve · phone was a black rectangle when picked up · shoe sound on "Opet." without a moving foot (taken out).

**Measured:** -14.3 LUFS, true peak -1.6 dBTP, `npm run check` 0 errors (known false `dead_stretch`). Whisper on the finished file hears every line, except "Prvo vježbam." as "prvo vježba" (weak last m of the free voice). 32 stills of the finished file looked at large, plus strips of the throw, the crash and the end.

**NOT verified:** nobody has listened to it or watched it at full speed with sound. By ear: is the stretched shout funny, is the middle of the flight full enough.

**Weakest:** the mirror is about 5.5 s in one frame · Haris holds one pose for about 1.3 s in "I ne moram ni s kim pričat?" · bare floor at the bottom in several shots.

**Own addition, for the owner to judge:** the line "Prvo vježbam."

### Owner's notes on v2 (2026-12-27)
> "the training scene should be more like we did in v1 just myb wording also "vjezbali smo" its like ur telling a story so u ray it like that show the scene him getting a massage, myb guy on left doing the towel trick to get air onto our main guy
> we are missing some nice transition at 00:17 as we go into the scared dimension
> after "slusaj sestru" our guy should go "u chairu? i ne moram ni s kim pricat?"
> then as he books goes "ovo je prelahko" instead og "zakazano"
> outro should be "frizeru nek se i tebe ne boje, klikni link u bio ...""

## Round 3 · v3 (2026-12-27) · `renders/v3-final.mp4`, 39.0 s (`v3-draft*` = the same with a pointing finger that read as a fist, not shown)

**Changed, per owner note**
- *Training:* the boxer's corner of v1, laid out cleanly: Haris whole on a stool, Tarik massages his shoulders, Dino swings a towel, the wind goes through mane, strings and the DOBAR DAN sheet. "Vježbali smo." instead of "Prvo vježbam."
- *Transition:* a ring bursts out of the phone and swallows the bright room in 0.5 s (16.1 → 16.6), the three rise in one arc without a cut; sound braked like a tape, a swell, one deep boom when the ring is full.
- *"U Chairu?"* over the back of the couch, then "I ne moram ni s kim pričat?" on all fours.
- *"Ovo je prelahko."* while he books, tap on "prelahko".
- *Outro:* "Frizeru, nek se i tebe ne boje." in the sharp scene with an open hand to the viewer, then "Klikni link u bio, tamo imaš sve."

**Measured:** -14.3 LUFS, true peak -1.6 dBTP, voices 9-21 dB over the sounds, `npm run check` 0 errors (known false `dead_stretch`). Whisper on the finished file: all lines understood, except "Chairu" ("cijelu", "Čejiro") and "Harise" ("Harisar") in the free voices. 32 stills of the draft looked at large; after the hand change 6 stills of the end, strips of training and landing.

**NOT verified:** nobody has listened to it or watched it at full speed with sound: is the boom too much, is the towel pleasant for 5 s.

**Weakest:** in the first moment of the flight Tarik turns over at the left edge, his hair is cut for a few frames · the training stays 5.5 s in one frame · empty floor under the mirror.

### Owner's note on v3 (2026-12-27)
> "for outro say instead of "tamo imas sve" do "tamo imas aplikaciju besplatno", generate voices"

## Round 4 · v4 (2026-12-27) · `renders/v4-final.mp4`, 40.6 s

**Changed:** ElevenLabs voices for everybody (Haris = Luka, Tarik = Martin, Kenan = Ivan, the sister = Maja +4 semitones), the screams of Haris and Tarik in the slow motion are real takes too (Dino stays a real recording) · outro "Klikni link u bio, tamo imaš aplikaciju besplatno." · pauses about 0.06 s shorter, because the new takes end softer · towel rhythm 0.62 → 0.6 s, so that no snap lies on the start of a line.

**Measured:** -14.3 LUFS, true peak -1.9 dBTP, `npm run check` 0 errors (known false `dead_stretch`). Whisper on the finished file: every line right except "Chairu" in the sister's line ("cijelu" in the cut line, "Čeiru" in the raw take). HALO! is the loudest moment, 7 dB over the shop noise. 32 frames of the finished file looked at.

**NOT verified:** nobody has listened to it: the screams in the slow motion, the girl's voice.

**Weakest:** as in round 3.

**Owner on v4:** "yes commit it and push". v4 is the version in git.
