# Da izgledam pošteno: review log (2026-12-14, overnight)

Current: `video/Da izgledam pošteno v6.mp4` (= `renders/v6-final.mp4`, 34.4 s).

## v5 → v6: Senad is Davor
- raw/b3 = the owner's Davor take (11:38), no pitch change, tempo 1.15. The Ivan version is kept as raw/b3-ivan-unused.mp3.
- "Autobusom. U šest. … Levate." keeps his own pauses (squeeze off for s6).

## v4 → v5: the real voices
- Takes (Downloads, 2026-12-14 10:02-10:06, in `assets/vo-takes/raw`): b1 Ivan = Dado, b2 Ivan = the owner's redo of "Neki Senad… Levat, sve vjeruje" and "Pola miliona" (used), b3 = Senad, b4 Dominik = Braco. The 9:54-10:02 set belongs to bolestan-sam and bivsa.
- Senad was ALSO generated with Ivan (the sheet said Davor). He is lowered 4 semitones with the formants (PITCH in `tools/split-takes.mjs`) so the two are different men. With a Davor take: replace raw/b3.mp3, remove PITCH.b3, set the senad tempo again.
- Tempo: Dado 1.08-1.2, Senad 1.12, Braco 1.12. "Levate." leaves with the zoom, so it does not look like Dado's line.
- Nobody has listened to it; levels measured and the takes run through speech-to-text.

## v3 → v4 (owner's notes)
- Livelier lines: "Šefe, sredi me da izgledam dobro. Danas prodajem auto." and "Levat, sve vjeruje." (Senad looks up exactly on "levat").
- The speedometer needle twitched (meant as engine vibration); it is still now, the car is parked.
- The phone-to-phone cuts confused him. Now it is one shot of both men: tap, phone to the ear, it buzzes under the cape, Dado pulls it out, looks, answers. "Kako si" is gone.
- The ticket and the bus stop are gone. "A kako ću ja kući?" "Autobusom. U šest. Levate." Dado looks at us, end. Own choice: ending there, and "levate" as the callback.
- Also cut: "Šta prodaješ?" (his first line says it) and some pauses. 40.7 → 35.8 s.

## v2 → v3 (owner's notes: "this video has potential, but I would improve it")
- Odometer: the last digit was white with a red number (the tenths drum of old cars). It read as a mistake; all six drums are the same now.
- The phone call is turned round: Dado had no reason to call. Senad hears him brag, taps "Nazovi" in the ad, Dado's phone rings. "Ej, Senade, kako si? Gdje si?" "Kraj tebe." "Otkud ti ovdje?", and the Chairo booking is the answer to that question.
- The confession: "Dvjesto hiljada." Then 0.8 s of clipper alone by his ear, curls fly, then "Pola miliona!"
- They say "ti" to each other now, so "Ti vratio kilometre…" and "Nemoj kasniti".
- Own fixes: the screwdriver reaches the odometer, the two phone shots are sharp, "gdje si" spoken slower (the stand-in voice swallowed it).

## v1 → v2
A fresh reader who saw only pictures gave v1 clear 7, interesting 8, believable 6. Changed after that:
- Dado keeps his moustache and gold chain after the haircut. The reader had taken him for a new person.
- Senad steps up to the sign, so his arm no longer stretches across the picture.
- The Golf slows down behind the bus stop and Senad can be seen driving. Before, it was gone in half a second.
- The window bar no longer crosses the word PRODAJEM.

Looked at: the whole of v2 at 3 frames a second. v2 was not shown to a new reader.

## Left as it is
- No money is seen changing hands; the sale has to be guessed.
- At the bus stop the jump back in time has only the clock to show it.

## Weakest point
It needs one coincidence (the buyer is on the next chair), and the app part comes right after the best moment.

## Not checked
- Nobody has listened to the sound. Only the levels were measured (about -14 LUFS, true peak under -1 dBTP).
- The voices are free stand-ins (edge-tts). With the real voices the times move, and the film has to be built and looked at again.

Sound check (2026-12-14): local speech-to-text on the final mix understood 16 of 16 lines; nobody has listened to it.
