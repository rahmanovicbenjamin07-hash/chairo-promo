# REVIEW · Platio je na maturi

Status 2026-12-17: first full draft ready for the owner: `renders/v10-final.mp4` (40.7 s), Telegram copy `renders/v10-tg.mp4`, sheet `snaps/v10-contact.jpg`.

## Sound sources (measured, not heard)
Freesound, filtered to CC0, HQ previews, trimmed: cape.wav = 844390 "Cloth flaps" · garage.wav = 723888 "Garage door opening and closing" (atempo 1.4) · knock.wav = 637480 "door metal knock heavy bang from other side" (one hit, played three times) · money.wav = 419942 "05_banknotes" · step.wav = 367050 "Footsteps with floor creak" (TheBuilder15, copied from evo-me-za-pet). laugh.mp3 comes from vrati-reket; the rest from the shared film sfx set.

## Voice check (local Whisper large-v3, Bosnian)
Match the script: all lines except the ones below.
- l3: solved. Now spoken "Kakve šesnaeste?!" and heard as "Kakve šestnaeste?" / "Kakve 16?"; the bubble stays "Kakve 2016.?!".
- l5 and l7 were misheard in the first take; slower second takes (+6 %, +8 %) come back correct.
- l14 "njegovoj" heard as "njegove", cta "pošalji" heard as "pošalje": one letter each, not re-spoken.

## Round 1 (2026-12-17): v1 → v7
- v1: the first complete film.
- v2: saved row "Mirza Kovač · Besplatno" held longer before the café; clipper kept above the eyes; a clipper fumble in the garage; Mirza's feet walk up to the door.
- v3: legs no longer vanish while Haris sits down; the cap bubble ends before the whip to the matura.
- v4: footsteps audible; the broom is lowered and falls instead of sliding past Mirza's face; booking confirmation fills faster.
- v5: the pan to Kenan starts earlier; calmer framing on "2016.".
- v6: smaller cape snap; the trimmer sits better after "Evo petnaest maraka!".
- v7: sound only. The door bell covered "onaj nije" in line 1 (Whisper heard "ona je mi je platio"); it is now quieter and at 0.0 s.

Measured on v7-final: 40.7 s, -14.1 LUFS, true peak -2.4 dBTP; `npm run check` 0 errors, 1 warning (dead_stretch, the world moves in a frame hook it does not see). Whisper on the finished mix matches the script except "piše mu" heard as "pišemo" and "Chairo" spelled "Čeiro".
Looked at: v6 every 0.5 s, frames around the cuts in v2-v6 (small), eight larger crops of v6. v7 has the same picture (PSNR against v6, minimum 51.8 dB).
NOT done: nobody has listened to it; not watched in motion, only as frames; not seen on a phone.
Weakest: (1) 27.5-34 s, two phone scenes in a row, dark screens with small text, confirmation up only ~0.7 s. (2) 16.9-19 s, the wait at the garage door, half the frame is door and floor.
Small known flaws: the clipper covers part of Mirza's right eyebrow at ~10.5 s; the broom handle crosses young Kenan's cheek at ~21.5 s.

## Round 2 (2026-12-17): coordinator's notes on v7, v8 → v10
- Money: Haris's forearm comes from behind the cape's side edge; note and coin stay inside the frame on the way up.
- Phones: the camera pushes in on set, hand and phone together (phone about 820 px wide) for "Mirza Kovač · Besplatno", "Tvoj frizer · Za tebe besplatno" and "15 KM / Besplatno". The white sweep runs behind the text. Cues moved: tapNext1 32.42, tapNext2 32.74, tapBook 33.52; bubble "I zaslužio sam." from 33.47.
- Framing: garage 5.2-9.5 s has three framings (fumble, suit, "Radio si ovo prije?"); door 16.9-19.6 s and shop 25-27 s tighter.
- Cape swap: one-handed throw, no loose hand. "Kakve 2016.?!" follows his head (engine2d `follow`). Clipper starts in the hair; the broom stays below Kenan's chin.
- v8 -> v9: the low shot on the shoes was mostly blank door, so shoes and Kenan are framed together. v9 -> v10: the clipper no longer passes Mirza's eye at 21.7 s; his bubble clears the phone.

Measured on v10-final: 40.7 s, -14.1 LUFS, true peak -2.4 dBTP, check 0 errors (same dead_stretch warning). Picture differs from v7 only in 3.43-4.17, 5.2-9.7, 10.43-10.8, 16.9-23.93, 24.8-27.43, 28.7-33.77, 36.5-40.67 s.
NOT done: nobody has listened to it or watched it in motion or on a phone.
Open: Mirza's face is out of frame for part of the push, so his bubble comes about 0.5 s after "zaslužio" starts; the service step (2/3) is up for 0.32 s.

## Owner on v10 (2026-12-17)
"good job… i dont see actual bugs". No change notes. Open, recommended only: about 1 s more for Mirza's booking (30-34 s), which also fixes the late "I zaslužio sam." bubble.

## Round 3 (2026-12-17): owner's notes on v10 → v11
- Owner: the "rupom na glavi" / "Evo petnaest maraka" joke "is weird, I can't connect it"; the outro should speak to clients. No extra second for the booking.
- New lines (owner approved): "A kako ja da budem besplatno?" → BZZZ, "Kad ti je svadba?" → "Ne treba, evo petnaest maraka!". Order as in the garage: clipper on the hair, buzz, then the question in silence. Outro: "Pošalji ovo frizeru kod kojeg ideš od prvog dana." (three lines).
- Measured on v11-final: 42.2 s, -14.1 LUFS, true peak -2.1 dBTP, check 0 errors, 1 warning. 0-33.5 s matches v10 (PSNR minimum 55 dB). Local Whisper hears all four new lines word for word.
- Looked at the ending 4 times a second. NOT done: nobody has listened to it or watched it in motion.

## Round 4 (2026-12-17): owner's note on v11 → v12
- Owner: the last joke is still "off somehow". Picked the loop ending from three options.
- New ending: Tuesday the 22nd (wall calendar, the day Mirza booked), the opening shot again. New client: "Brate, onaj nije platio!" Haris, caped, without turning: "Platio je. 2016." Kenan smirks. Then the same outro. Clipper scare, money and their sounds removed.
- Added without asking: the wall calendar and a blue cape, so the jump to another day reads.
- Measured on v12-final: 41.7 s, -14.0 LUFS, true peak -2.3 dBTP, check 0 errors, 1 warning. 0-33.5 s matches v11 (PSNR minimum 55 dB). Local Whisper on the mix: all lines right except "onaj" heard as "ona".
- Looked at the ending 4 times a second. NOT done: nobody has listened to it or watched it in motion.
- Weakest shot: Mirza in the doorway is half covered by the new client's pointing arm.

## Round 5 (2026-12-17): owner's note on v12 → v13, v14 + real voices
- Owner: "00:21 he sits then arms weirdly disappear, make it smoother"; "you can generate voices".
- Arms: the seated Mirza was drawn with both arms off until the towel (~1.5 s). Now the walking arms swing in and land on his knees, and the towel opens from the neck down instead of popping on.
- Voices: ElevenLabs eleven_v4, 23 calls, 996 characters, 2 retries (l13, cta; both used). Kenan = Ivan (at 16: +3 semitones), Haris = Slobodan, Mirza = Martin, new client = Dominik, photographer = Sara. Edge takes of v1-v12 stay in assets/vo/.
- Film 41.7 → 46.1 s (real takes are longer, atempo 1.2-1.3). Cues tied to words instead of fixed offsets (l5, l12 bubbles, Mirza's walk-out, booking taps). Service step now 0.46 s, the "I zaslužio sam." bubble closer to the words.
- v13: the class laughter ran under "Sedam dana nisam otvarao garažu." (fx as loud as the voice, Whisper misheard it). v14: laughter fades out as he starts, steps softer (voice 5.8 dB over fx).
- Measured on v14-final: 46.1 s, -14.1 LUFS, true peak -2.2 dBTP, check 0 errors, 1 warning. Whisper large-v3 on the v13 mix: rest of the lines right; l13 heard "smijeli", cta "Pošalje" (by some models only).
- NOT done: nobody has listened to it or watched it in motion.
