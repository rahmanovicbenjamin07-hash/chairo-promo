# Chairo — "Recepcija" · review log

<!-- One section per round (STYLE.md §11): the owner's notes verbatim, what changed, what was measured, what was NOT
     heard/verified, the weakest shot. Every internal re-render gets its own number. -->

## Round 1 · 2026-12-10 · renders/v2-final.mp4 (Telegram copy: renders/v2-tg.mp4; v1 = first internal render, v1-tg.mp4 too)

**Your notes:**
- (first build, no notes yet)

**Built:**
- All 11 lines as scripted, stand-in edge-tts (Goran +15 %; "Konačno." by the client in hr-HR-SreckoNeural). "Chairo" never spoken.
- Reception set: desk on casters with a RECEPCIJA plate, a desk bell, a key board, the clock moved and spun 16:40 → 17:00, a sveska with a pen hand (Senad 17:30 struck through, 18:00 written).
- Kenan in a headset, vest and bow tie, phone at his ear, and scissors. The half-fade client has a cape, crossed arms and a watch across the wrist (he taps it on v04).
- v05 "otpustio": a box lands on the desk, then the headset, vest and bell fly in. He shoves the desk and it rolls down the street with the camera following. It stays there and is visible in the end wide.
- v06–v08 (the app takes over): held-phone POV with lib/hand.js rigs. Mirza (orange sleeve) uses the real Screens.flow to reach Zakazano. Kenan's hand sees "Novi termin" on the lock screen with the client glaring behind. Mirza gets "Sutra imaš termin" in the evening. Senad (purple sleeve) moves 17:30 → 18:00 and Kenan's hand gets "Termin pomjeren". Each banner is held ≥1.0 s; banners only appear on lock screens.
- v09–v11: whip to the glaring client, the clipper swoop, the fresh fade with a check and nod, then the wide in which Kenan is cutting in his apron.
- Glass-blur quick CTA over the still-playing wide: Napiši / FRIZER / u komentar / yellow chip "i dobij aplikaciju besplatno" / chairo.app. No wordmark (new `noBrand` + `bigSize` options in lib/cta.js).
- Music: synth arc at 118 BPM (in tools/build.mjs). It is a Dm stress groove that gets busier with each whip, hits on "otpustio", lifts into F major on the app, and goes bigger from "Ti si opet frizer" through the CTA.
- SFX: bell (Freesound 221515 "service bell ring" by AlaskaRobotics, CC0; trimmed to assets/sfx/bell-ding.wav), ring (from poziv), plus the template's pops, whooshes, notification, pencil, thud, scrape and clipper.
- Downloaded but unused: Freesound 398281 "Reception Bell" by FlashTrauma, CC0.

**Measured:**
- Film 24.53 s. Mix −14.0 LUFS, true peak −1.2 dBTP.
- Longest speech gap 0.17 s (before v09); the ~3 s of silence at the end is the CTA.
- `npm run check`: 0 errors.
- Frame-diff scan of v2: 0 one-frame outliers. A 2 fps contact sheet was reviewed; no empty or grey frames.
- Rendered with `--no-browser-gpu`.
- Whisper (local, --free) read the lines back as: "Ti nisi freezer, ti si recepcioner sama kazama." / "Aiza tebe čovjek sa pola fejda čeka 20 minuta." / "Javljaš se na telefon, odgovaraš na poruke." / "Zoveš Mirzu da ne zaboravi, pomjeraš se na dana 6." / "Pasio odpustio recepcionera." / "Sad kljen sam bira slobodno vrijeme i zakaze." / "Dan prijemu stigne podsjetnik." / "A ako ne može, pomjeri termin iz aplikacije." / "a čovjek sa pola fejda." / "Konacno." / "Ti si opet frizer."
  - All words are present. Whisper's word splits ("sama kazama", "Pasio", "Senada" → "se na dana") look like Whisper's Bosnian, not the voice; I did not hear them.
  - Scribe was not used: there is no ELEVENLABS_API_KEY in the repo-root .env.

**Not verified:**
- I have not listened to anything (no ears). "Senada" and "makazama" may be slurred by Goran at +15 %; "fejda" is the stand-in respelling of "fadea".
- Music balance under the voice has not been heard.

**Weakest shot / known deviations:**
- "Termin pomjeren" is seen in Kenan's own hand (POV). The brief says he never touches his phone; he only glances.
- "Checks it in the mirror" is done as a head turn plus a nod; there is no mirror reflection.
- Senad appears only as a POV sleeve with "Ćao Senad".
- Zakazano is on screen for only ~0.45 s before the whip to Kenan; the line is tight.
- v05 is busy: the box, the props and the shove all happen inside 1.5 s.

## Round 3 · 2026-12-10 · renders/v3-final.mp4 (Telegram copy: renders/v3-tg.mp4)

**Your notes (on v2):**
1. "fully weird bow on 00:13 it slides right then insta slides left to show phone"
2. "at 00:13 also there isnt anyone on the sofa to represent client"
3. "00:15 … guy in shop and the reminder, not connected at all, then … back home, then … outside on 00:17 … while moving appointment, not connected at all"
4. New line after line 4: "Pa ti se klijent iznervirao i otišao." The client leaves through the door, then comes back through it for lines 9–10.
5. Outro: "chairo.app" smaller.

**Built:**
1. v05 no longer follows the desk to the right. The camera holds the shop while the desk rolls out of frame. v06 is one smooth move left into Mirza's room (0.5 s, a single direction).
2. Mirza now sits on his sofa in his room throughout v06–v08, holding his phone. The big phone is in his hand at the lower right, ne-dodje-b style, and the room stays readable.
3. Every phone beat now happens where that person is:
   - Mirza books on his sofa.
   - Whip to the shop: Kenan cuts Adnan, and the phone on the counter in front of him gets "Novi termin". He glances at it; his hands stay on the cut.
   - Whip back to Mirza that evening: "Sutra imaš termin".
   - v08: Mirza taps the reminder on the same sofa, opens his booking and moves 17:00 → 18:30 (a free time).
   - Whip to the shop: Kenan cuts Edin and gets "Termin pomjeren" (Mirza … u 18:30).
   - The Senad street shot is gone. The Senad hand rig and the Senad copy are removed (config `senad` became `move`).
4. New line v04b. A shop door now stands right of the mirror (glass, OTVORENO plate); the pole and plant were removed to make room and the counter was moved 45 px left.
   - On "iznervirao" he gets up and pulls the cape off. He walks to the door, opens it, steps through, and it shuts.
   - On v09 the door opens and he walks back in to the chair. He sits, the cape drops, his arms cross, and Kenan swoops in with the clipper.
   - The fade, "Konačno." and the wide are as before.
   - New cast: Adnan and Edin as chair clients. New sfx: door-bell on the door, flap on the cape, a soft thud on the shut.
5. chairo.app is 36 px instead of 54 (new `urlSize` in lib/cta.js). Nothing else in the CTA changed.

**Measured:**
- Film 26.77 s. Mix −14.0 LUFS, true peak −1.2 dBTP.
- `npm run check`: 0 errors.
- Frame-diff scan of v3: 0 one-frame outliers. The 2 fps sheet was reviewed; no empty frames.
- Gaps between lines are ≤ 0.17 s, except about 0.36 s before "Konačno." That gap is deliberate: it is where the clipper cut happens.
- v04b, read back by Whisper: "Pa ti se kljent iznervirao i otišao." Every word is present; "kljent" is Whisper's Bosnian spelling, the same as on v06.

**Not verified:**
- Nothing has been listened to.
- v09 "A čovjek…" starts about 0.25 s before the whip to the door: a J-cut over the shop shot, needed to keep "Termin pomjeren" on screen for ≥ 1.0 s.

**Weakest shot:**
- Mirza holds a small phone at his chest while the big one is in his hand at the lower right: the same thing shown twice (the ne-dodje-b convention).
- His "sitting" is the kit's sit-tall pose in front of the sofa.

## Round 4 · 2026-12-10 · renders/v4-final.mp4 (Telegram copy: renders/v4-tg.mp4)

**Your notes (on v3):**
1. "scene at 00:17 is fucking not needed, why do we show a new appointment for barber here, same for 'termin pomjeren' not needed at all, makes confusion"
2. "from 00:20 the story is fucked up, what 'covjek sa pola fadea' when was he ever mentioned… does not make sense at all here"

**Built (only these two notes):**
1. Both barber-side shop inserts are removed: the Kenan/Adnan "Novi termin" counter-phone shot and the Kenan/Edin "Termin pomjeren" shot. The app section now stays with Mirza on his sofa in one shot:
   - he books (Zakazano);
   - on "Dan prije" the evening comes in on the same shot: the dusk tint fades in while his phone dips and comes back up on the lock screen, and "Sutra imaš termin" lands on "stigne";
   - he taps it and moves 17:00 → 18:30 himself, then holds the moved booking (hand sway) until the move to the wide.
   - The counter ledge, Kenan's lock screens and the pushK1/pushK2 copy are gone (config + film.js). Edin and his cape are out of the cast.
2. Lines v09 "A čovjek sa pola fadea?" and v10 "Konačno." are removed, along with the whole return (door, walking in, sitting, clipper swoop, fresh fade).
   - After v08, v11 "Ti si opet frizer." follows straight on (0.05 s gap). The camera makes one move from Mirza's room out to the wide street (0.5 s with whip blur); the phone leaves with the room and the evening tint goes with it.
   - In the wide, Kenan is in his apron, the phone is in his pocket, and he is cutting **Adnan** (blue shirt, short hair, a fresh cape). The half-fade client who walked out is not in it. The rolled-away desk stands down the street as before.
   - The CTA is unchanged.

**Measured:**
- Film 24.60 s (v3: 26.77). Mix −14.1 LUFS, true peak −1.2 dBTP. `npm run check`: 0 errors (the warnings are the one-word caption style).
- Line starts (s): v01 0.04 · v02 2.71 · v03 5.41 · v04 7.79 · v04b 10.57 · v05 12.60 · v06 14.11 · v07 16.41 · v08 18.11 · v11 20.55 · CTA 21.77 → 24.60.
- Frame diff v3 vs v4, 0–16.30 s: identical within encoder noise (max mean luma difference 0.37/255). The pictures first differ at 16.33 s, where v3's whip to the shop began.
- Speech gaps in vo.wav: all ≤ 0.165 s; v08 → v11 runs straight on. The only long silence is under the CTA.
- Captions are generated from the same line timings. The v11 caption starts at 20.55 s, and the voice resumes there in vo.wav.
- Scan of the whole render every 0.5 s: no empty frames. The per-frame luma scan found no one-frame outliers; the only peak is at 7.8 s, a smooth whip-blur peak in the unchanged part.
- Rendered with `--no-browser-gpu`.

**Not verified:**
- Nothing has been listened to. The voice lines are the same cached v3 files.
- Whisper was not re-run (no line audio changed).

**Weakest shot:**
- The 18:30 booking holds for about 1.4 s on "iz aplikacije" before the move to the wide; only the hand sway and Mirza's smile keep it moving.
- Zakazano is on screen for about 0.8 s before the evening dip starts.

## Round 5 · 2026-12-10 · renders/v5-final.mp4 (Telegram copy: renders/v5-tg.mp4)

**Your notes (on v4):**
1. "fix the two phones"
2. "put the sofa inside"
3. "now ends too soon and sudden, we need to do something regarding that, either add some lines or something"

**Built (only these three notes):**
1. **One phone.** v06–v08 are now one over-the-shoulder shot from behind Mirza on his sofa. In front is the back of his curly head and his orange-tee shoulders. His bare left forearm comes up from behind his shoulder to the phone in his hand, using the same lib/hand.js grip with no hoodie sleeve, because he wears a tee. Beyond him is the room. The small chest phone is gone: Mirza's world figure is never shown with a phone in v06–v08. The phone has the same size as before (0.85) and is centred a bit higher and more to the left.
2. **The room is indoors.**
   - The house front, roof, street bush and road behind the sofa are replaced by an indoor room (lib/world.js `room()`, config `room: true`). It has a striped sage wall, a wainscot, a wood floor, a rug, a window with curtains, a picture, a floor lamp, a side table with his mug, and a TV with a football game on a low cabinet. His headphones and controller are still on the sofa.
   - The over-the-shoulder shot shows the other wall of the same room: a window, the floor lamp, a picture, and the TV on its cabinet with the game playing (players and ball moving, a 1 : 0 score), with his headphones on the cabinet.
   - Evening on v07, inside: the window changes to dusk with a moon and lit windows, the room dims, and the floor lamp clicks on with a warm glow. The old full-screen dusk tint is no longer used.
   - The move from the shop into his room is one smooth move left. The world pans exactly one screen while the room, his head and his phone slide in with it in lockstep.
3. **New ending on Mirza.**
   - New line v09n "I u pola sedam sjedne tačno na svoje vrijeme." (stand-in edge-tts Goran +15 %, the same as the other lines).
   - Picture: one smooth move right from his room into the shop. The wall clock spins 18:15 → 18:30 on "pola sedam". The shop door opens, Mirza steps in through it, walks to the chair and sits on "sjedne". Kenan swings a charcoal cape onto him on "tačno" (Adnan's was off-white).
   - v11 "Ti si opet frizer.": a pull back to the wide. Kenan is cutting **Mirza** and the desk is still down the street. The camera keeps pulling back slowly to the end. After the line, Mirza looks left and right, nods, and a sparkle pops. The glass CTA comes in 0.75 s after the line, over the still-playing scene.
   - Music: the groove now resolves on a closing hit (snare fill → kick + crash + F-major chord, bells up) about 1.3 s before the end and rings out, instead of being cut. The arc cues were re-checked: the lift is at whip6 and the payoff at wide11, both still on their lines.
   - Adnan and his cape are out of the cast.

**Measured:**
- Film 27.40 s (v4: 24.60). Mix −14.0 LUFS, true peak −1.2 dBTP. `npm run check`: 0 errors. The warnings are the same kinds as before: caption style and safe zone.
- Line starts (s): v01 0.04 · v02 2.71 · v03 5.41 · v04 7.79 · v04b 10.57 · v05 12.60 · v06 14.11 · v07 16.41 · v08 18.11 · v09n 20.55 · v11 22.70 · CTA 24.56 → 27.40.
- Frame diff v4 vs v5:
  - 0–7.77 s and 9.27–13.97 s are identical.
  - 7.77–9.27 s differs: the v04 whip to Mirza, now in the indoor room (expected).
  - From 13.97 s on: the new v06 move.
- Speech gaps in vo.wav: all ≤ 0.16 s, except a 0.22 s gap at 10.36 s in the unchanged part. v08 → v09n → v11 run end to end.
- Scan of the whole render (every frame for flashes, 2 fps sheet by eye): no empty frames and no one-frame outliers.
- v09n read back by Whisper large-v3: "I u pola sedam sjedni tačno na svoje vrijeme." Every word is there and "pola sedam" is clear; "sjedni" is most likely Whisper's spelling of "sjedne".
- Captions come from the same line timings. The v09n caption reads "I u pola sedam sjedne tačno na svoje vrijeme." exactly.
- Rendered with `--no-browser-gpu`.

**Not verified:**
- Nothing has been listened to, including whether the TTS says "sjedne" or "sjedni" and how the closing music hit sounds.

**Weakest shot:**
- The shop beat is quick. The door, the walk and the sit fit into about 1 s, because v09n is only 2.2 s long. The cape lands on "tačno" and the pull back starts just before "Ti si".
- In the wide, Mirza is small, so the look left/right + nod is a small gesture.
- The over-the-shoulder forearm is a straight tube from his shoulder to the grip, the proven hand.js shape with no elbow.

## Round 6 · 2026-12-10 · renders/v6-final.mp4 (Telegram copy: renders/v6-tg.mp4)

**Your notes (on v5):** "i cant say i like this video". The fixes agreed with you were: (1) Mirza's over-the-shoulder phone shot (a giant black curly-hair blob plus a straight tube forearm), replaced with the approved ne-dodje-b rig; (2) the arrival at the shop was too rushed (door, walk and sit in about 1 s); then (3) the real ElevenLabs voice.

**Built (only these):**
1. **The ne-dodje-b over-the-shoulder rig, copied.**
   - The hand is ne-dodje-b's `hand()` (poziv v11 geometry, his right hand, `mirror`), copied line for line: the back layer goes under the phone and the front layer (thumb + four fingers) over it.
   - Only the colours changed: Mirza's skin and an **orange** sleeve.
   - As in ne-dodje-b's `#mpov`, there is no head or shoulder in the foreground. His knees (navy trousers, the same paths as ne-dodje-b) are at the bottom.
   - The room in front of him is v5's room unchanged (TV with the game, window, lamp, rug). The evening on v07 works as before. The room now eases in from 1 to 1.05 over the shot, like ne-dodje-b's 1 → 1.07.
   - Framings are ne-dodje-b's:
     - Lock screen = MP0 (x −40, y 480, scale 1.3, rot 3°).
     - App = x −20, y 190, scale 1.3, rot 2°. The ne-dodje-b app push was y −40 at scale 1.4; I lowered it so the one-word captions (y 447–587) stay above the screen.
   - Screen flow and order are unchanged: booking → Zakazano → dip → 20:00 lock with "Sutra imaš termin" → tap → his booking 17:00 → Pomjeri → 18:30. On the evening dip the phone moves from the app framing to the lock framing. On the tap it eases back up to the app framing (0.45 s, power2.inOut, as ne-dodje-b `appIn`).
   - One phone. The `#otsFg` head layer, the `#hxm` forearm and the lib/hand.js grip are gone from this shot.
   - The slide in from the shop and the slide out to the shop are still one move in lockstep.
   - The TV score chip moved from the top-left to the top-right of the TV screen, because the phone now covers the top-left and `check` flagged it as hidden text.
2. **The arrival runs across the whole line.**
   - The shop shot starts 0.75 s after the 18:30 move, instead of after a ~1.4 s hold.
   - Then, in order:
     - The clock spins to 18:30 and lands on "pola".
     - The door opens as it lands.
     - He steps in through the door (0.25 s).
     - He walks to the chair in one walk (≈ 0.75 s, normal step rate).
     - He sits on "tačno".
   - The cape lands on "svoje", and the pull back to the wide still lands on "Ti si".
   - Shots: the phone shot is 6.6 s, the shop shot 3.2 s.
3. **The real voice (owner's ElevenLabs take, Boris).**
   - Source: `snimak/tts/full.mp3` (copy of tisp.mp3, 28.53 s), with `voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true }`.
   - **The split.** `split-take.mjs` was not usable: Whisper's word ends touch the next word's start, so its cuts fell on word onsets. I cut the take by hand instead, at the quietest 20 ms point inside each real pause between lines. Every cut measures −57 to −65 dB, so no cut is louder than −50 dB and no word is chopped.
   - **Word times.**
     - Each line was run through local Whisper large-v3 (whisper-cli) on its own. Its word starts were 0.1–0.3 s early in the middle of lines; v07 "prije" was 0.29 s early.
     - Every word start was then set by hand from a spectrogram of each line. The values are in `snimak/tts/vNN.json` (`note` field). The digits Whisper wrote ("20", "6.", "7") are spelled out as words.
   - **Pauses.**
     - Inside lines, nothing is cut: `squeeze.maxPause` is 9, so the take keeps its delivery, including the comma pauses.
     - Between lines, each file is trimmed to its signal and the lines are laid at the config gaps (0.02–0.05 s), so the silence between lines is about 0.1 s.
     - The voice is not sped up. Only `config.speed` 1.025 applies, as before.
   - **Cues.** Every cue is re-timed from the new words; they are all voice-relative in config.js. The music arc is unchanged in logic: the lift on whip6, the payoff on wide11, the closing hit (musicFin) 1.3 s before the end.

**Measured:**
- Film 30.23 s (v5: 27.40). Mix −14.1 LUFS, true peak −1.4 dBTP. `npm run check`: 0 errors. The warnings are the same kinds as before: caption style and safe zone.
- Line starts (s): v01 0.04 · v02 3.03 · v03 6.31 · v04 8.75 · v04b 11.69 · v05 13.78 · v06 15.65 · v07 18.37 · v08 19.98 · v09n 22.61 · v11 25.33 · CTA 27.38 → 30.23.
- Phrase starts against `vo.wav`: every line start, plus "ti" (v01), "pomjeri" (v08), "pola" / "tačno" (v09n) and "opet" (v11). Each caption is within ±0.04 s of where the voice comes in. v07 "Dan" was 0.07 s late and was fixed.
- Snapshots: every line start, plus the new rig on every screen (booking, Zakazano, dip, lock + banner, tap, 17:00, 18:30, slide out) and the shop arrival every ~0.4 s. The hand was checked at 100 %: four fingers on the left edge, thumb on the right, the palm behind the phone, an orange sleeve off the bottom. Nothing clips, and there is one phone.
- Scan of the whole render: a 2 fps sheet checked by eye shows no empty frames. A per-frame luma scan found no one-frame outliers. The only large frame-to-frame changes are inside the whips/slides (8.77, 10.37, 22.3 s).
- Frame diff against v5: skipped. The voice swap moves every line.
- Rendered with `--no-browser-gpu`.

**Not verified:**
- Nothing has been listened to: the new voice in the mix, how the music sits under it, and the closing hit.
- The word times are hand-read from spectrograms, so a few mid-line one-word captions may be ±0.1 s off.
- The sleeve is orange (long sleeve, as in the copied rig). In the wide shots Mirza wears an orange tee, so the sleeve length doesn't match.

**Weakest shot:**
- Between the cape landing (~24.7 s) and the pull back (25.23 s), Mirza sits for about 0.5 s while Kenan's arms settle.
- The app framing is ne-dodje-b size (scale 1.3). The "Nastavi" / "Gotovo" buttons sit near y 1620, inside the bottom ~20 % of the frame.
