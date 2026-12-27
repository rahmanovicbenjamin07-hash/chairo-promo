# Kod zubara · REVIEW

## Round 1 · v1 · 2026-12-27
**Script:** v1, approved by the owner ("ok go build it"), word for word, all [NEW] lines in. 38.7 s with the outro.

**Built:** new set (dental practice: chair, swinging lamp, tray, drill, door to the waiting room); Kenan with the black apron "Brko Barber", comb and scissors; dentist, nurse, man from the waiting room; four phones with real app screens (`lib/app-screens.js`: "Podijeli salon", full Friday, Saturday 10:00, three times "Zakazano"), read against bsaas-app main ae53daf.
**Voices:** free edge-tts (Goran, Srećko, Vesna). **No music.** Sounds: all Freesound CC0, licence read on each page (`source/sounds.md`).

**Changed while checking**
- Dentist: read as a woman with a mop of hair → shorter, stubble as one soft area.
- Kenan on the headrest: shins read as an open jacket → clear squat, knees out.
- "A-A!": angry → desperate and polite. The drill lay on his shoulder → stops clear of him at mouth height.
- Opening: only the mouth moved after 1.2 s → open hands, nurse's arm at the tray, straight cut closer on "Evo", glove with the mirror comes in.
- Sound: a suction recording with a faint radio in it is out; a waiting-room recording that might have café music too.

**Own additions, for the owner to judge:** the nurse's arm and the closer cut in line 1 · Kenan is the owner in the app ("Promijeni kod" is visible) · the bubbles beside the big phones are a quarter smaller · the QR opens chairo.app (the app's own code would hold chairo.app/join/BRKO).

**Measured on v1-final.mp4:** 38.7 s, 1080x1920, 30 fps, -14.3 LUFS, true peak -1.5 dBTP. Climb = loudest second (-9.6 dB, next -11.4). Every line at least 8 dB over the sounds. No hole over 0.4 s, no clicks. `npm run check` 0 errors, the known false warning (`dead_stretch`). 22 cuts clean, no one-frame flashes. Whisper large-v3: all lines, in order ("Fami fakažite" = "Famifa kažite"; "Ja u utorak" once as "Ja unutarak" when cut out alone). QR read from the finished video.

**NOT verified (nobody has listened):** does the suction in his mouth (0:06-0:13) sound like a dentist or like a vacuum cleaner (it is built from other CC0 sounds) · is the drill recognised at once and not painful · is the climb one rich scramble · does "A-a" sound like no.

**Weakest:** the nurse's arm in line 1 is small, at the right edge · the phone leaves the apron pocket in 3 frames · the nurse's booking (1.6 s): only her face moves.

**Posting:** keep some days between this film and `kolika-je-plata` (both talk about "mir").

**Edit points:** lines, gaps, voices `episodes/kod-zubara.js` · moments `episodes/kod-zubara-cues.js` · picture `episodes/kod-zubara-picture.js` · phone shots `episodes/kod-zubara-phones.js` · sound `episodes/kod-zubara-sound.js`

## Round 2 · v4 · 2026-12-27
**Owner on v1:** "make it faster a bit less delay between talkings or whatever, generate voices"
(v2 and v3 were not shown: v2 still had a median audible gap of 0.42 s, in v3 the glove sound covered the end of "Zini".)

**Changed**
- Pauses about halved: `gap` 11.2 → 5.5 s in all. Heard between answers 0.16-0.3 s; longer only where something happens (mirror goes in 0.4, drill 0.66, quiet after the climb 1.2, phone 0.43, scan 0.43, slide 1.3). Talking 76 % of the time, median gap 0.31 s (platio-na-maturi 84 %, 0.23; ubaci-malog 72 %, 0.43; kolika-je-plata 69 %, 0.52). Film 38.7 → 32.6 s. Words unchanged.
- Actions overlap the speech: he reaches for the phone during "Šta kaže?", they scan during "zakažemo", the man walks in on his last word.
- Voices: ElevenLabs v4. Kenan = Ivan (as in the other films), dentist = Martin, nurse = Sara, man = Davor. One take per character, one retry (the dentist's question). Normal lines at tempo 1.1 (man 1.12); shouts and numb lines as spoken ("Fami fakažite" 1.04). 4.77 syll/s overall, fastest line 6.38.
- The bubble says "ima l' mjesta", the voice "ima li mjesta": the first take swallowed the l'.
- Fixed on the way: nurse one frame early before the cut to the dentist; "A-a." and "Fad… mir." bubbles now end on the cut.

**Measured on v4-final.mp4:** 32.6 s, 1080x1920, 30 fps, -14.3 LUFS, true peak -1.4 dBTP. Climb = loudest second (-8.2 dB, next -10.3). Every line at least 8 dB over the sounds. No hole over 0.4 s, no clicks. `npm run check` 0 errors, 1 warning. No one-frame flashes. Whisper large-v3: the spoken lines in order ("Fami fakažite" = "Famifa, kažite"); it skips "A-a" / "A-A!" in the whole film, hears them when cut out alone. QR read from the finished video.

**NOT verified (nobody has listened):** the acting (numb lines, "A-a" as no, the sad "Znači, nema?") · suction, drill and climb as in round 1.

**Weakest:** as in round 1.

## Round 3 · v6 · 2026-12-27
**Owner on v4:** "0:09 the A-A is badly made in elevenlabs i guess we should just say nema / whole video should be at 1.1x, the app scenes for booking is a bit too long on the screen its like too much / at the end to understand better we should instead of "fad.. mir" say "napokon... mir" / outro "frizeru odmori i ti, klikni link ...""
(v5 was not shown: played as a whole, Whisper heard "utrgnuti" and "mjesto" in the dentist's first two lines; they are a little calmer in v6.)

**Changed**
- 0:08 "A-A!" → "Nema!" (new take; the mouth says it, both hands wave no twice). The first, quiet "A-a." with the finger stays.
- `speed: 1.1` in config.js: picture, voices and the timing of the sounds together, pitch unchanged. Film 32.6 → 31.3 s, with a longer outro line in it. Dentist's first two lines and the outro line are spoken a little calmer, so that they stay clear.
- Booking: full-screen phones 5.0 → 2.1 s. Only the dentist's phone is big ("Petak pun… subota u deset, može!"). The nurse and the man say their day in the group shot, each looking at an own phone, Kenan forgotten on top; the same shot goes on into the quiet and the slide.
- "Fad… mir." → "Napokon… mir." (clear voice, the crooked face stays).
- Outro: "Frizeru, odmori i ti. Klikni link u bio, tamo imaš sve." Sharp picture on the first sentence, blur and "Klikni LINK u bio" on "Klikni".

**Measured on v6-final.mp4:** 31.3 s, 1080x1920, 30 fps, -14.4 LUFS, true peak -2.0 dBTP. Climb = loudest second (-8.3 dB, next -11.2). Every line at least 8 dB over the sounds. No hole over 0.4 s, no clicks. `npm run check` 0 errors, 1 warning. No one-frame flashes. Whisper large-v3 on the whole film: every line in order, incl. "A-a", "Nema", "Napokon. Mir." QR read from the finished video.

**NOT verified (nobody has listened):** the acting of the three new lines · suction, drill and climb as in round 1.

**Tools:** build.mjs also writes `timing-real.js` (seconds of the finished film); all check tools read that one.

**Owner on v6:** "ok were done". v6 = the finished film.
