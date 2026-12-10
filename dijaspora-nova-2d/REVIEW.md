# Dijaspora stiže — review log

## v1 (2026-12-06)
Built straight from idea #1: Emir from Munich. Last December he waited 5 h in the snow at Kemal's and got the door locked in his
face → doček looking like a caveman (Mama: "…ili iz pećine?"). This October Kemal put a Chairo link on his profile → Emir books
Sat 26 Dec 10:00 from Munich (Instagram profile → chairo.app/book/kemal → service → day → time → confirmed) → on the day he walks
past the queue, "Ej, brate! Gdje ćeš, ima red!", Kemal: "Emire, deset sati. Izvoli." → queue presses faces to the glass during the
cut → doček: "E, sad ličiš na čovjeka!" → back to the plate (loop). CTA: comment question (iz kojeg grada). 55.0 s.

**QA rounds before render** (r1–r5, last one every ~1.5 s):
- Frame 0 was black (camera inside a parked car; the cars overlapped) → cars rebuilt as extruded bodies, parked nose-in to the kerb
  so the German plate "M · EK 2612" faces the street; frame 0 = plate + queue + sign.
- Izvoli shot: the open glass door sat between camera and Kemal (white fog, giant plaque) → door re-hinged on the other jamb, Kemal
  steps out onto the step, over-Emir's-shoulder camera.
- Chair two-shot showed neither face → Kemal moved to Emir's right; diagonal camera through Emir to the door.
- Snow caps glowed, breath puffs read as white discs, dusk didn't darken → toned materials, lower opacity, env light drops at dusk.
- End brand sat on the car's tail light → moved onto the dark facade (top 400 px), larger.

**Measured:** `npm run check` 0 errors. Mix −14.1 LUFS, −1.7 dBTP.
**Not verified / not heard:** voices are edge-tts stand-ins (Goran narrator, Vesna Mama, Srećko Kemal, Nicholas queue). I did not
listen to the synth accordion music by ear. ElevenLabs sheet only after approval.
**Weakest shot:** the queue tracking shot (28–35 s): bodies are tube-like at close range. Second: Emir-1's spiky hair from behind (9.8 s).

## v2 (2026-12-06) — full redo from user feedback on v1
**Feedback:** don't say the date (use a tag); garbled talk at 33–36 s; barber clips through the closed door at 38 s; drop the
comment-question CTA; music is bad, remove it; "sat i po"; clipping everywhere; Mama's hair bad → other representation;
more detail, faster, better look/feel/sound.

**Changes:**
- Script tightened to 11 lines, 37.9 s (was 55 s). v02 "Prošle zime sam sat i po čekao na snijegu."; date line removed →
  on-screen tag (calendar pill "Subota, 26. decembar · 09:58 · ispred Kemala") at 21.4–23.4 s; CTA question removed; ending is
  now the queue still standing in the snow at midnight with rockets over the street → Chairo brand.
- Garbled talk: the queue voice (sr-RS) got Latin text and "!"/"?" pauses → Cyrillic text, commas only; periods inside other lines
  replaced with commas (each added ~0.9 s of dead air).
- Door: the close range was reversed, so the door never opened and Kemal walked through glass → fixed range + robust `smooth()`;
  checked top-down.
- Music removed. Real recorded ambience (Epidemic Sound via Higgsfield): street, queue murmur, snow footsteps, doorbell, lock,
  clipper, dinner room, Munich flat, fireworks. SFX kept quiet.
- People kit rewritten (lib/people3d.js, original in lab/): sculpted puffer/parka/coat/sweater torsos, tapered sleeves with
  cuffs, boots/sneakers/dress shoes, knit beanies with pompom, fringed scarves, gloves, stubble. Mama wears a headscarf (no hair).
  Queue poses: hands in pockets, crossed arms, blowing into hands.
- Set detail: string lights + icicles, PEKARA and MJENJAČNICA neighbours, window vinyl, street plate, Chairo sticker on the
  door this year, tree in the window, roof box / luggage tarp on the cars; dinner: cutlery, sarma, juice, baklava, candles,
  wall clock 23:41 → 00:00, family photos, TV "DOČEK"; Munich: bus ticket home, photo of the parents, džezva shelf.
- Lamp pole that stood inside a car moved; snow on shoulders capped, breath puffs smaller/fainter.

**Measured:** `npm run check` 0 errors. Mix −14 LUFS, −1.5 dBTP; every voice line ≥ 8.5 dB over the beds.
**Not verified / not heard:** voices are still edge-tts stand-ins; I did not listen to the ambience mix by ear (levels checked
by meter only).
**Weakest shot:** the night ending (34–38 s): the queue sits small at the bottom of frame under the rockets. Second: the Munich
mirror shot (15 s) is plain next to the street.

## v3 (2026-12-06) — better hook, a real story, more detail
**Feedback on v2:** "much better", but needs a better hook at the beginning, even more detail, and a story ("not quite perfect").

**Changes:**
- Hook: new line v01 "Ovo nije red na granici, ovo je red kod frizera." Frame 0 is a long-lens dolly along a row of foreign cars
  (D / A / CH / S plates, tail lights on, exhaust in the cold, the queue above the roofs) = it reads as the border; on "ovo je red
  kod frizera" the camera cranes up over the roofs and turns: the queue runs all the way down the street to BERBERNICA KEMAL.
  A single car horn on frame 0.
- Story spine = the family photo: after Mama's "pećina" line the family squeezes round him and WE take the photo (flash) → the
  frame freezes into a polaroid (date stamp 31 12 '25). New line v06f "Mama je tu sliku poslala u sve familijarne grupe." →
  in Munich his phone shows the family group: the caveman photo, the laughs climbing, the replies scrolling in (Tetka Zehra,
  Daidža Mujo, Amra, Dedo Hamo, Tetak Safet "Stavio sam za profilnu") → he leaves the group → Kemal's profile → books.
  At the second doček Mama pinches his cheek, flash, this year's print ('26) and last year's slides in under it (before/after),
  then the midnight queue + brand.
- Detail: the street continues both ways (two more buildings, APOTEKA, ĆEVABDŽINICA, MARKET, drainpipes, dishes), 7 more
  parked diaspora cars, 3 more lamps, snow volume widened; the queue gets a 22-person tail down the street (posed copies with
  recoloured jackets, a slow sway) with suitcases and travel bags; Munich Emir winces at the buzzing group.
- Sound: Epidemic Sound tracks re-downloaded for this version (all 9 previous + horn + phone shutter), message pops, a drop.

**Measured:** `npm run check` 0 errors. 42.8 s. Mix −14.1 LUFS, −1.6 dBTP.
**Not verified / not heard:** voices still edge-tts stand-ins (new lines v01 + v06f too); the mix not heard by ear.
**Weakest shot:** the queue tail is static copies (they only sway) — fine at distance, would show if the camera got close.
Second: the Munich mirror shot (15 s) is still plain.

## v4 (2026-12-06) — much faster, clipping pass, new shop name
**Feedback on v3:** "make the pace much more faster"; no need to restyle the renders, but find every place where people clip
(through the window, hands in strange positions) and fix it; rename the barbershop, "Kemal" feels too old, make it international.

**Changes:**
- Pace: 42.8 s → 35.4 s. Line v04 cut; every voice faster (narrator +24%, Mama +16%, barber +14%, queue guy +20%); gaps
  between lines tightened; the camera and phone moves retimed to the new voice cues (time-lapse, Munich, chat, booking flow,
  second dinner, ending).
- Rename: BERBERNICA KEMAL → **LEO'S BARBERSHOP**. Leo is younger: short dark buzz, beard, no glasses. Handle leos.barbershop,
  link chairo.app/book/leo (profile, web booking page, window sticker), window vinyl "EST. 2019" instead of "od 1998.",
  the date tag reads "09:58 · Leo's Barbershop", and he says "Emire, deset sati, izvoli."
- Clipping / pose fixes (each found on a frame sweep and checked after the fix):
  - Emir in the queue (last year): the hug pose pushed a fist out through the jacket → arms crossed, hands in pockets once the door opens.
  - Snow on his head made a white crown on the hair → the head gets its own small snow amount.
  - Mama: glasses temples went through her headscarf → glasses off; her raised hand floated in the air → it rests now.
  - This year's walk past the queue went through the people standing there → walking line moved 20 cm out.
  - The OTVORENO/ZATVORENO sign swung through the door glass when he flipped it → it now squashes flat and flips in place.
  - Leo's fingers went through the sign when he flipped it → his hand holds the side of the sign from behind.
- Sound: the Epidemic Sound tracks were re-downloaded for this version (all 11, byte-identical to the files already in use).

**Measured:** `npm run check` 0 errors. 35.4 s. Final −14.0 LUFS, −1.4 dBTP. Render frames scanned (12-frame sheet): no clipping seen.
**Not verified / not heard:** voices are still edge-tts stand-ins (faster rates not heard by ear); the mix was not heard.
**Weakest shot:** the queue tail is still static copies that only sway. Second: seen from inside, the sign reads ZATVORENO
(it is the real back face, but it could confuse someone for a moment).

## v5 (2026-12-06) — clean backgrounds, Mama's hand, a distant ezan
**Feedback on v4:** a lot of noise in the background on the phone (Munich) and at the table; at the end Mama's hand clips
through his head; add some "halal-like" sounds in the background.

**Changes:**
- Background noise: the Munich room recording carried hiss + rumble (the noise floor in that section was −31 dB). It is replaced
  by a quiet hotel-room tone (Epidemic, filtered) played low. The dinner bed is denoised + band-limited and turned down
  (first dinner 0.32 → 0.2, second 0.4 → 0.22, the muffled fireworks 0.38 → 0.3). Noise floor now: Munich −46 dB, first dinner −55 dB.
- Mama's hand: in v4 she held the cheek pinch while sliding into the photo huddle, so her arm swept across his face (it showed in the
  photo too). Now she pinches on "sad" (fingertips stop at the skin, they used to sink into his cheek), lets go, then they huddle and
  she rests her hand on his shoulder for the photo. The photo moved 0.17 s later (film 35.5 s).
- Ezan: a distant call to prayer (Epidemic "Prayer Calls, City, Istanbul", band-limited + a valley echo) sits under both Sarajevo
  street scenes, below the street noise and the voice. Not at the midnight ending (no ezan at midnight, the fireworks own it).
- Sound: Epidemic tracks re-downloaded for this version (10 in use + the 2 new ones); the old Munich room track is no longer used.

**Measured:** `npm run check` 0 errors. Mix −14 LUFS, −1.5 dBTP.
**Not verified / not heard:** the ezan section choice and its level are by meter only (not heard by ear); voices still edge-tts.
**Weakest shot:** the queue tail (static copies). Second: between the pinch and the shoulder rest her hand dips to the table for a beat.

## v6 (2026-12-06) — clean audio + music, no ezan
**Feedback on v5:** remove the "alarm" (the ezan), because the film is for the whole Balkans; music is allowed now; remove the
"tuk tuk tuk" clanking at the table; "I want the clean audio without any noise in the background".

**Changes:**
- Ezan removed (and deleted from the project).
- Every background bed removed: street, queue crowd, snow steps, dinner cutlery, room tone, shop, fireworks. The clock ticks in the time-lapse
  are gone too (another possible "tuk tuk").
- Music: a real recorded track (Epidemic "Musical, Loop, Jazz, Fast, Funky, Trumpet, Rhodes"). It runs from frame 0, stops dead on the
  lock beat (the comic stop), comes back on the dinner and fades under the brand. It is ducked about 10 dB under every voice line.
- Kept: only short one-shot effects on picture moments (horn, lock, doorbell, clipper, camera shutter, phone tings and taps, whooshes).
- Epidemic tracks re-downloaded for this version (music + the 5 one-shots in use).

**Measured:** `npm run check` 0 errors. Mix −14.1 LUFS, −1.3 dBTP; voice −19 LUFS, music −28 to −31 LUFS under every line.
**Not verified / not heard:** I picked the music by its catalog title and by meter only, without listening to it. Voices are still edge-tts.
**Weakest:** without the beds, the street and the dinner have no room sound at all. That is intentional, per the brief.

## v7 (2026-12-06) — music a little quieter + the script
**Feedback on v6:** make the music a little less loud; send the whole script and say how many voices there are.
**Changes:** music volume 0.55 → 0.42, and under the voice −30 → −32 dB. Every line now has the music 13–16 dB under it (it was about 10).
Epidemic tracks re-downloaded for this version. SCRIPT.md added (4 speaking voices, 11 lines, delivery notes).
**Measured:** `npm run check` 0 errors. Mix −14.1 LUFS. **Not heard:** the new balance was set by meter only.

## v8 (2026-12-06) — the real ElevenLabs voices
**Feedback on v7:** the user made the 11 takes in ElevenLabs and asked me to match them to the video.
**Changes:** voice.provider "files", with assets/vo-takes/<line>.mp3:
- Emir = Ivan (Clear Croatian Narrator), 7 takes.
- Mama = Sara (Sharp & Professional), 2 takes.
- The queue guy = Slobodan (Persuasive).
- Leo = Luka (Calm).

I matched the takes by the voice in the filename plus generation order, then checked each one with the local transcriber (parakeet): all 11 heard the right line.
The takes run ×1.12 (pitch kept) to hold the fast pace, so the film is 38.6 s (35.5 with the stand-ins). The picture re-times itself to the voices, and the music was
re-cut to the new cues (the stop on the lock, the fade under the brand). Line v09 is now in Latin script (the Cyrillic was only an edge-tts workaround).
**Measured:** `npm run check` 0 errors; the music is 13–16 dB under every line; mix −14 LUFS.
**Not heard:** the ×1.12 speed-up and the voice-to-picture fit were checked by meter and frames only.

## v9 (2026-12-06) — music quieter again
**Feedback on v8:** "music is too loud". **Changes:** music volume 0.42 → 0.27, floor −32 → −36 dB: it now sits 21–23 dB under every line
(it was 13–16). Epidemic tracks re-downloaded for this version. **Measured:** check 0 errors, mix −14.1 LUFS. **Not heard:** set by meter.

---

# dijaspora-nova (2026-12-09): v9 rebuilt from its Instagram stats

**Brief:** v9 on Instagram: about 25k views, 0 comments, about 20 shares, few clicks. Retention:
- about 75% left at 2 s;
- about 50% held until about 20 s;
- a drop when the app opens;
- 45% → 27% between 34 and 37 s.

Owner: "a hook for the next video: this is not that, it is this"; "we need CTAs for the comments… improve the shares… people were not clicking".
The cartoon remake of v9 is a separate job (see dijaspora/CRTANO-PROMPT.md). This folder is the improved 3D cut.

**Changes, each tied to a drop:**
- **Hook (−25% by 2 s).**
  - A big headline from frame 0, "OVO NIJE GRANICA.", which turns into "OVO JE RED KOD FRIZERA." on the reveal (1.57 s). It is matte and outlined, with "FRIZERA" in gold, for sound-off viewers.
  - The crane lands much closer (`hook1n`): LEO'S BARBERSHOP and the barber pole read big by 2.4 s.
- **Dead air (the slow bleed).**
  - The gaps before Mama, before the photo line and before the queue guy went from 1.15 / 1.0 / 1.5 s to 0.4 / 0.3 / 0.6 s. The photo flash and the print now play under the narrator.
  - Mama's close-up pushes in and orbits through her whole line (`mamaIn`); in v9 it was frozen for 3.5 s.
- **The app (the drop around 15–20 s).**
  - The real Chairo app (lib/screens.js from dijaspora-leo v2) replaces the dark web booking: "Kod koga ćeš?" with Leo's real 3D portrait → Muško šišanje → 10:00 → Zakazano.
  - The phone is centred at x 540 (scale ≤ 1.8).
- **The end (45% → 27%).** The voiceless 4.2 s outro is gone.
  - Right after Mama's line comes the spoken share CTA: "Pošalji ovo frizeru, koji ti je zaključao vrata." (v14, an edge-tts Goran stand-in).
  - The night street is reframed (`night0n`/`night1n`): the snowed-in queue's faces are readable and the sign sits under the text.
  - The end card appears all at once and stays: the Chairo logo, "Iz kojeg grada dolaziš?", "Napiši u komentar 👇", and the pill "Frizeri: Chairo je besplatan · link u biu".
  - The film now ends 3.2 s after the last story word.
- **Music.** The same track, with the end re-faded at 33.85 s over 1.1 s. The lock stop is unchanged (7.37 s); the music comes back 0.1 s after the new dinner flash.
- **POST.md:** the caption, the pinned comment that seeds the first answer ("Minhen"), and the reply templates.

**Measured:**
- `npm run check`: 0 errors (1 old warning, the 18 px "DEC" on the date tag).
- Film 34.98 s (v9: 38.6 s), mix −14.1 LUFS, true peak −2.1 dBTP.
- Stills were checked at the hook, Mama, every app step and the end.

**Not verified / not heard:**
- v14 is a stand-in voice; parakeet heard it in Cyrillic, so its word times are letter estimates.
- The mix was not heard by ear.
- The headline is new text on screen. The owner's rules allow "one big headline"; this one is two states of one headline.

**Weakest:**
- The Leo capture in the app card sits a little off-centre.
- The 0.1 s late return of the music after the dinner flash.

## nova v2 (2026-12-09): cartoon-style 3D rendering

**Owner (verbatim):** "I want it to have the same style of rendering as we have on the earn more video that we did today, because I like the 3D version, but I want it to be like cartoon style."

**Changes:** the story, the voice, the timing and the camera are the same as v1. Only the rendering changed (lib/world3d.js):

- **Cel shading on every MeshStandard/Physical material.** This is a patch of `ShaderLib.physical`.
  - Only diffuse light is used. There is no specular, clearcoat or sheen, so everything is matte.
  - That light is snapped to soft steps, 1.4 per stop, with a 0.12 soft edge.
  - Its contrast is flattened to 0.5, and to 0.24 on skin (the `TOON_SKIN` define), so faces stay almost flat.
  - The result is multiplied back onto the flat albedo.
- **`toonify()` after the build.**
  - The noise textures become their average colour: cement, plaster, oak, walnut, wallH.
  - Bump and normal maps are removed, metal is switched off (it would go black), and transmission is removed.
- **The overall look.**
  - Neutral tone mapping instead of ACES, so the colours stay true.
  - No depth of field, no bloom, no grain, a 0.08 vignette, no S-curve, and saturation ×1.16.

**Measured:** stills at 0.3 / 2.6 / 4.5 / 7.2 / 8.3 / 10 / 14 / 24.5 / 25.6 / 28 / 30.4 / 33.5 s. The faces read flat with one soft shade, and the signs and plates stay readable.

**Not verified:** the full-frame sweep of the v2 render is still to do.

**Weakest:** Leo at the door (about 24.5 s). The spotlight's shadow still makes a soft two-tone split on his face.
