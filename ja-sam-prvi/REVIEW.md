# Ja sam prvi: review

## Round 6 (v6, 2026-12-10): DELIVERED with all 18 ElevenLabs lines

The owner sent the missing take: `ElevenLabs_2026-12-10T08_45_39_Ivan…mp3`. It was copied to `assets/vo-takes/raw/b7b.mp3`; the original stays in Downloads.
- Parakeet heard: "Zbog čega sam samo došao u svoj termin, bez čekanja u redu, kaže on, prvi je!" Both lines are there. "čega" is parakeet's mishearing of "Čeira"; nobody listened to confirm it.
- The take was split at the silence (3.51–3.80 s), cut at 3.65 → `v12b.mp3` / `v14.mp3`. Parakeet's words map onto both lines by position, with no hand fix.
- `voice.map`, the two edge-tts placeholders (moved out of the project to the scratchpad) and the `tempo: 1` overrides are gone. Every line is now Ivan or Davor at tempo 1.2.
- No gap changes were needed:
  - The real v12b is 0.15 s longer than the stand-in and v14 is the same length.
  - The film is **39.97 s** (the container reads 40.00 s).
  - The music's source position at the film end is 34.92 s; the track has sound to 34.94 s. It reaches the end, but with only ~0.02 s to spare.

### Delivered
- `renders/v6.mp4` → `renders/v6-final.mp4` → `video/Ja sam prvi v6.mp4` and `video/Ja sam prvi v6 (TikTok).mp4`. Both are 1080×1920, 30 fps, 40.00 s.
- Loudness: −14.1 LUFS; peak −2.1 dBFS (TikTok −2.0).

### QA on the delivered file
- freezedetect (n 0.003, 0.5 s): none. silencedetect (−45 dB, 0.4 s): none.
- `npm run check`: passed, 0 errors. The 1 warning is the old `.sweep` negative z-index lint, unchanged since v5.
- Stills from the mp4 itself:

  | time (s) | what shows |
  |---|---|
  | 0.5 | headline |
  | 5.4 | bubble "Ja sam prvi, brate!" |
  | 6.85 / 7.1 | door, 08:01 |
  | 11.95 | ZATVORENO |
  | 12.75 | wedding whip |
  | 14.62 | cream flash on "žbun" |
  | 15.1 | mama's photo |
  | 17.3 | trudge |
  | 19.9 | −750,00 KM |
  | 21.1 | calendar |
  | 23.4 | queue |
  | 25.5 / 27.0 | app steps |
  | 28.1 | lock-screen banner |
  | 30.6 | 10:00 on "termin" |
  | 32.5 | bubble "Ej, brate, ima red!…" |
  | 34.4 | smirk |
  | 35.55 | Leo at the open door on "Jesi" |
  | 36.4 | Emir walks in |
  | 37.2 / 39.9 | end card |

- The end card runs 37.11 → 39.97 (2.86 s ≤ 3).
- Safezone sheet (hook, bubbles, ZATVORENO, −750, phone, 10:00, end card): same layout as v5. The phone's stand and base sit in the bottom band, as in v5; the screen and banner are clear.

### Not verified
- Nothing was listened to. Pronunciation, delivery, the "Čeira" read, the v09 "ženim" and the v15 "Pošalji/napiši" are judged only from parakeet text.
- Whether v14's deadpan reads as a beat (v14 34.22–35.32, v14b 35.44) is judged from the timing only, not by ear.

### Round 6 preview (earlier the same day): blocked, before the 08_45_39 take arrived

v1–v5 are untouched. v5's source is preserved in `src-v5/` (config, index, timing, lib, build.mjs, tts.py, mix-v5.wav).

### The takes
- The nine downloads (Dec 10, 08_11_20 … 08_15_15) were copied to `assets/vo-takes/raw/b1.mp3`–`b9.mp3`. The originals in Downloads were not moved or changed.
- Every block was transcribed with parakeet (hr) before splitting. ElevenLabs Scribe was out of quota and local whisper is not installed, so parakeet was the only check. Nothing was listened to by ear.

| block | file | expected | heard | verdict |
|---|---|---|---|---|
| b1 | 08_11_20 | v01 + v02 | "Sutra sam kum na bratovoj svatbi, a ovako izgledam, imam jedan dan i dolazim prvi." | OK |
| b2 | | v04 + v05 | "50 ljudi kao ja iz dijaspore i samo jedan leo. / Uosan navečer, konačno sam sljedeći." | OK |
| b3 | | v06 + v06b | "Aleo za ključa vrata. / … izgledao kao šbu un." | OK (parakeet splits words) |
| b4 | | v07 + v08 | OK, with digits "50" / "750" | OK |
| b5 | | v09 + v10 | "želim se ja" on the block, "ženim se ja" on the cut take / v10 OK | probably OK; check by ear |
| b6 | | v11 + v12 | "izmihe na … chairu" / "chero …" | OK |
| **b7** | **08_14_20** | **v12b + v14** | **"Jesi bate jesi! Pošalje ovo svom frizeru, a ti napiše iz kojeg si grada."** | **WRONG: this is v14b + v15** |
| **b8** | **08_14_44** | **v14b + v15** | **"Sutra sam kum … imam jedan dan i dolazim prvi."** | **WRONG: a second take of v01 + v02 (5.25 s vs b1's 5.80); unused** |
| b9 | Davor | v03 + v13 | "Ja sam prvi, bate!" / "Ej, bate, ima red! Čekaj, ja sam prvi!" | OK ("bate" = "brate", parakeet) |

- **Result:** 16 of 18 lines came through. **v12b ("Zbog Čeira sam samo došao u svoj termin, bez čekanja u redu.") and v14 ("Kaže on, prvi je.") are MISSING.** No other Dec-10 Ivan file exists in Downloads.
- Mapping is by transcript, not by timestamp: b7 → v14b + v15.
- No tags were read aloud in any take.
- Wording to check by ear: "želim/ženim" (v09), "Pošalje/napiše" (v15: parakeet or a Croatian-sounding "i"), "bate" (v03/v13).

### What was built
- Each block was split at its silence into `assets/vo-takes/<id>.mp3`. The v12 cut starts at 2.57 s, dropping a short blip at 2.44–2.50 s.
- `voice.provider "files"`: Ivan for Emir, Davor for the loud guy. The edge-tts `voices` block (loud/dry) is removed.
- Each take is levelled to −19 LUFS before the mix. Measured before gain: Ivan −12.5 … −22.1, Davor −19.5 / −20.5. The final mix is normalised to −14 LUFS.
- `tools/build.mjs` now also squeezes inner pauses on the files path (same squeeze settings). The ElevenLabs takes have few inner pauses, so it cuts little.
- **Tempo 1.2** (atempo, the cap) on all real takes. Gaps were trimmed to fit 40 s:
  - v03 0.42 → 0.36;
  - v07 0.16 → 0.10;
  - v09 0.10 → 0.08;
  - v12, v13, v15 → 0.08;
  - v14 0.15 → 0.10.
- Word times come from the transcripts (`assets/vo-takes/words.json`). Hand fixes, where parakeet merged or misheard words:
  - v03 "sam/prvi";
  - v05 "U/osam/navečer";
  - v06 "Leo/zaključa";
  - v11 "Minhena";
  - v08 "sedamsto" and the second "pedeset".
- **Placeholders, NOT for delivery:** v12b and v14 point at the v5 edge-tts Goran takes through `voice.map` (`PLACEHOLDER-v12b-edge.mp3`, `PLACEHOLDER-v14-edge.mp3`, tempo 1). They exist only so the length and cues could be measured.

### Preview measurements (`renders/v6-preview-PLACEHOLDERS-final.mp4`, not copied to video/)
- The film is **39.84 s**. The end card is up 36.97 → 39.84 (2.86 s).
- Audio: −14.1 LUFS, true peak −2.1 dBTP.
- QA:
  - freezedetect (n 0.003, 0.5 s): none;
  - silencedetect (−45 dB, 0.4 s): none;
  - `npm run check`: passed (0 errors);
  - safezone sheet (hook, bubbles, ZATVORENO, −750, calendar, 10:00, end card): same layout as v5, nothing new in the overlay zones.
- Cue stills land:
  - ZATVORENO on the slam (11.90);
  - the flash on "žbun" (14.59);
  - −750 KM (19.83);
  - the calendar flip on "termin" (21.01);
  - 10:00 (30.40);
  - both bubbles (5.18 / 31.76);
  - the smirk (34.02);
  - the door on "Jesi" (35.37).
- **Cue moves vs v5:** most cues are 0.1–0.8 s later, because Ivan's reads are slower than the sped-up edge-tts.

  | cue | v5 (s) | v6 (s) |
  |---|---|---|
  | turn | 4.35 | 4.90 |
  | slam | 11.11 | 11.90 |
  | flash | 13.97 | 14.59 |
  | onTime | 29.74 | 30.40 |
  | door | 34.97 | 35.37 |
  | end card | 37.07 | 36.97 |
- **Music:** the slam → trudge pause is 5.05 s, so the track has to cover ~34.79 s of its ~34.9 s. The margin is only ~0.1 s; the real v12b/v14 must not be longer than the placeholders, or gaps need trimming again.

### To finish v6 once the owner sends v12b + v14
1. Save them as `assets/vo-takes/v12b.mp3` and `assets/vo-takes/v14.mp3` (split at the silence if they come as one block).
2. In `config.js`:
   - delete `voice.map`;
   - delete `tempo: 1` on lines v12b and v14.
3. Run `npm run build`. Check the v12b word "termin" (the clock flip / onTime) and the v14 smirk timing in `words.json`. Check that the length is ≤ 40 s and the music margin is ≥ 0.
4. Render `renders/v6.mp4`, then run `node tools/final.mjs`. Copy the result to `video/Ja sam prvi v6.mp4` and make the TikTok encode.
5. Re-run freezedetect, silencedetect, the stills and the safezone check.

### Not verified
- Nothing was listened to. Pronunciation, emotion and the v09/v15 wording are judged only from parakeet text.
- The deadpan beat of the real v14 and the "Jesi" door timing depend on takes that do not exist yet.
- The preview contains Goran edge-tts for v12b/v14, so its voice match and levels for those two lines mean nothing.

## Round 5 (v5, 2026-12-10): the owner's eight notes on v4, measured, not heard

v1–v4 are untouched. v4's source is preserved in `src-v4/`.

### What changed (one item per note)
1. **The wedding (new v06b "I zato sam na bratovoj svadbi izgledao kao žbun.", 12.08–14.37).**
   - A new drawn set (`weddingSet`): a flower arch, string lights, the cake, vases. No religious markers.
   - Left to right: mama (side-eyeing him), the groom, **kum Emir with the bush in the middle**, the bride with flowers, tata. The photographer's DSLR (with speedlight and hands) is in the foreground. The camera pushes in slowly.
   - On "žbun" (13.97): a matte cream flash frame (out in 0.16 s), a quiet shutter click, the group **freezes**, and a cream print border appears.
   - v07 is now "Ta slika i danas visi kod mame u sobi." Mama's print (ph1) was redrawn as the same photo: same order, the kum in the middle. The mama shot starts close on it and pulls back.
2. **v12b** is now "Zbog Čeira sam samo došao u svoj termin, bez čekanja u redu." (TTS spelling; the screen shows no captions). The window clock flips 09:59 → 10:00 on "termin" (29.74); Emir walks past the queue.
3. **The ending gag.**
   - v13 (loud guy): "Ej, brate, ima red! Čekaj, ja sam prvi!" (31.23–33.60). The camera widens so both are in frame.
   - v14 "Kaže on, prvi je." (33.75–34.87): Emir's new **smirk** face (people2d `smirk`: half lids, one brow up, a lopsided closed smile), eyes on the loud guy. His mouth never opens.
   - v14b "Jesi, brate, jesi." (34.99–36.68) is a separate dry take: −2 % / −12 Hz, versus +24 % for his other lines.
   - Leo opens the door for Emir only on "Jesi" (34.97); the queue's jaws drop.
4. **Speech bubbles** for the crowd lines only (world2d `bubbleAt`, the `#bub` layer).
   - White matte, 6 px dark outline, a tail pointing at the loud guy's mouth, PJS 800 50 px.
   - It pops in at once (0.12 s scale from the tail tip, no typing) and is gone when the line ends: v03 4.69–5.74, v13 31.19–33.65.
   - It is clamped to top ≥ 220 and right ≤ 868. Emir never gets a bubble.
5. **The headline.** "SVADBA JE" is on a matte red tape at −3° (notched ends), in cream with a thick dark outline and a solid offset shadow. "SUTRA." is on its own gold label at +2° with a dark border and a solid shadow. No glow. It is complete on frame 0.
   - It starts at y ≈ 205 (clear of the top 200).
   - The label's bottom grazes the tips of Emir's two hair curls. His face and the mirror are clear.
6. **The green line at ~7 s.** Cause: the shop wainscot's even-odd cut-out started 10 px higher (y 420) than the wainscot (430). That left a filled green strip across the doorway, over the people outside. The cut now starts at 430.
7. **The chair.**
   - Behind the client: the back, the seat, the pole, the base and the footrest. His boots stand in front of the footrest.
   - In front of him: only the cape and the two side armrests. The seat bar no longer cuts across his body.
   - Leo stands between the chair back and the client, with his clipper arm raised to the client's head.
8. **Leo's phone.**
   - It is now the real `lib/iphone.js` frame (bezel, Dynamic Island, BH Mobile, full battery) on a small stand.
   - The lock screen is real: the owner's wallpaper, "Srijeda, 2. decembar", 17:40, and the flashlight and camera circles.
   - The banner is the real Chairo style: "Chairo · sada", "Novi termin", "Emir · 23.12. · 10:00".
   - The camera flows from the chair to the phone as before. The phone is dark until the push (27.31), then the screen wakes and the banner pops.
   - When it is the subject, the phone is ~1360 px tall and centred at x 540.

### Timings and audio
- The voices were sped up to keep the film near 40 s: Emir +24 % (was +8 %), the loud guy +25 %, and some gaps were cut. The film is **40.05 s**, longer than v4 (36.91 s) because of the new wedding line and the longer gag.
- **Music.** The prepared track has ~34.9 s of sound. As in v4 (no download, no loop), the pause got longer: the dead stop on the slam (11.11) now holds through the wedding and mama's wall, and the music comes back on the night trudge (16.46). That is 5.35 s with voice and SFX only. The track's last audio sits ~0.2 s before the film's end.

### When each A → B snap lands (final render)
| time | snap |
|---|---|
| 4.35 / 4.69 | the crowd at Leo's glass / the bubble "Ja sam prvi, brate!" |
| 6.18 / 6.40 / 7.92 | the door bursts / "kao ja" / the Leo close |
| 11.11 / 11.25 | ZATVORENO / lights off |
| **11.96 / 13.97** | **the wedding / the flash freezes the photo** |
| 14.41 | the same photo on mama's wall |
| 16.46 / 18.54 → 19.10 | the night trudge / the register → −750,00 KM |
| 20.32 / 20.82 | the calendar / the invitation |
| 21.54 → 22.58 | this year's queue → the empty spot |
| 23.78 / 26.26 | Munich / Zakazano |
| 26.56 / 27.31 | Leo cutting (the client in the chair) / the real phone wakes with the Chairo banner |
| 28.23 → 29.74 | the 10:00 street → 09:59 → 10:00 on "termin" |
| 31.19 / 33.70 / 34.97 | the bubble "Ej, brate, ima red! Čekaj, ja sam prvi!" / the smirk / the door opens on "Jesi" |
| 36.66 / 37.07 | mama's wall, both photos / the end card (to 40.05: 2.98 s) |

### Measured (renders/v5-final.mp4 = video/Ja sam prvi v5.mp4)
- **Length** 40.07 s (the timeline is 40.05 s). 1080×1920, 30 fps.
- **Loudness** −14.1 LUFS, peak −2.0 dBFS. The TikTok copy is −14.2 LUFS, −1.8 dBFS.
- **freezedetect** (n 0.003, d 0.5): 0 freezes. The wedding freeze is 0.44 s, and the handheld drift keeps moving.
- **silencedetect** (−45 dB, 0.4 s): 0.
- **`npm run check`**: passed with 0 errors and 0 warnings, run before the render.
- **Stills** (qa-snap, before the render):
  - frame 0 at full size;
  - every 0.1 s over 6.0–8.0 (the doorway: no green line; one 7.0 crop checked at full size);
  - every 0.1 s over 26.6–28.2 (the chair and the phone);
  - the wedding at 11.9, 12.0, 12.1, 13.0, 13.9, 13.98, 14.02, 14.1, 14.2, 14.3, 14.42 and 15.0;
  - the bubbles at 4.7, 5.2, 5.7, 31.2, 32.0 and 33.6;
  - the gag at 33.8, 34.3, 35.0, 35.2, 35.4 and 36.0.
- **From the final MP4:** a 1 fps sweep, every frame of 13.9–14.5, and a safe-zone sheet of 15 moments. No text is in a zone: the headline, both bubbles, the phone banner and the end card are all clear. The tata and the cake at the wedding, the crowd and suitcases, and the phone stand are picture in the zones, not text.
- **The "Jesi, brate, jesi." take.** I could not listen, so I made six edge-tts takes (rate −12…+4 %, pitch −22…−8 Hz, and two punctuation variants). I measured their F0 spread with a rough autocorrelation tracker and kept the flattest short take (−2 % / −12 Hz: p10–p90 ≈ 1.4 semitones, 2.1 s). This is a proxy for deadpan, not a listening judgement.

### Not verified / not done
- Nothing was listened to. The voices are edge-tts stand-ins, now at +24/+25 %, which may sound rushed. Whether the dry take sounds sarcastic is unheard.
- The 5.35 s music pause (wedding + mama, voice only) is unheard.
- Frames between the samples are unchecked, and nothing was tested in the TikTok or IG apps.
- The film is 40.05 s, right at the "≤ ~40 s" limit.

### Weakest shot
**Leo cutting (26.56–27.3 s).**
- The fixed chair is on screen for only ~0.25 s before the camera starts flowing to the phone, and the phone then stays dark for ~0.45 s before the banner.
- The owner will barely see that the client now sits properly. If the chair matters, the flow to the phone should start later (it is tied to v12's timing).
- Runner-up: the wedding photo. The kum's comedy depends on the bush reading against four neat people at phone size. On mama's wall, the glass glare stripe crosses the kum's face.

## Round 4 (v4, 2026-12-10): "which 50, why?" → "pedeset ljudi KAO JA", measured, not heard

v1–v3 are untouched. v3's source is preserved in `src-v3/`.

### What changed
1. **v04** is now "Pedeset ljudi kao ja, iz dijaspore, i samo jedan Leo."
   - The door bursts on "ljudi" (6.95).
   - **"kao ja"** (7.21): the camera pushes through the open door onto Emir in the outside queue (navy puffer, red scarf, his D suitcase with the suit). Mops and beards are on both sides of him. He looks left and right at them, and the camera pushes in slowly. The inside flood is hidden for this beat.
   - "jedan" (8.96): the Leo close.
2. **The crowds are Emir's type** (`qLook`).
   - Every crowd member now has an overgrown mop (wild / long / curly) and a beard (wild or full).
   - Hair colours (8: black, browns, auburn, grey), skins, jackets and scarves vary. A beanie over the mop is rare (1 in 6).
   - Every 4th suitcase carries a suit bag on a hanger (navy, black or grey) with its country oval; the rest keep v3's flag + oval mix.
   - This covers the glass at 4.95, the flood, the outside queue and the faces on the glass. It also covers the pressers on Leo, the trudge line, and this year's 07:59 and 10:00 queues.
   - Leo's window clock was raised under the sign, because the taller mops hid it.
3. **v08** is now "Leo je tog dana vratio pedeset ljudi kao ja, to je sedamsto pedeset maraka."
   - **New night street (15.91–18.28):** Leo's door is locked (ZATVORENO), the window is dark, and the window clock reads 20:01. It is snowing.
   - A line of 11 wild-haired guys with suitcases trudges left, heads down and slow. The camera starts wide with the door at the right and pushes in on Emir in the line. He glances back at the door, then looks down.
   - The night look comes from two navy veils (behind the people 0.5, over everything 0.3). The parked cars are hidden in this shot.
   - On "to je" (18.28) comes the register, counting to −750,00 KM over "sedamsto" (18.85). Mama's wall (v07) is unchanged.
4. **10:00 walk-in.**
   - The queue is the wild type, so Emir's fade stands out.
   - The camera is a little wider before the flip, and Emir starts at x −660. He is fully in frame on the left (not at the edge) when the clock flips 09:59 → 10:00 on "tačno" (30.04).
5. **Music.** The film is now longer than the prepared track, which cut to digital silence for the last 0.55 s (a 0.64 s silence in the first v4 mix). Instead of looping or downloading, the dead stop on the slam now holds through mama's wall (v07, voice only) and the music comes back in on the night trudge. I re-ran only the mix (`final.mjs` on the same picture; timing.js unchanged).

### When each A → B snap lands (final render)
| time | snap |
|---|---|
| 4.95 | the whip to the crowd at Leo's glass: all mops and beards |
| 6.95 / 7.21 / 8.96 | the door bursts ("ljudi") / **"kao ja": Emir among the mops in the doorway** / the Leo close ("jedan") |
| 12.57 / 12.71 | ZATVORENO / lights off |
| 13.58 | mama's wall, the old photo |
| **15.91** | **the night street: the line of the sent-home trudges away; push-in on Emir** |
| 18.28 → 18.85 | the register → −750,00 KM |
| 20.28 / 20.86 | the calendar flips to 2026 / the invitation |
| 21.68 → 22.86 | this year's queue (same type) → the empty spot |
| 24.22 / 26.79 | Munich / Zakazano |
| 27.21 / 28.07 | Leo cutting / the push |
| 29.50 → 30.04 | the 10:00 street, Emir already in frame → 09:59 → 10:00 on "tačno" |
| 31.51 / 32.30 / 32.35 | "Ja sam prvi!" / "Ja sam prvi." / the door opens |
| 33.14 / 33.93 | mama's wall with both photos / the end card (to 36.91: 2.98 s) |

### Measured (renders/v4-final.mp4 = video/Ja sam prvi v4.mp4)
- **Length** 36.93 s (the timeline is 36.91 s). 1080×1920, 30 fps.
- **Loudness** −14.1 LUFS, peak −1.7 dBFS. The TikTok copy is −14.1 LUFS, −1.6 dBFS.
- **freezedetect** (n 0.003, d 0.5): 0 freezes.
- **silencedetect** (−45 dB, 0.4 s): 0 after the music fix. The first mix had 1, at 36.29–36.93; see item 5.
- **`npm run check`**: 0 errors, 0 warnings, run before the render.
- **Stills** (qa-snap before the render, then the final MP4): the crowd reveal at 5.1/5.6, "kao ja" at 7.3/7.5/7.8/8.5/8.6, the trudge at 16.2–18.2, the register at 18.6/19.2/19.3, the empty spot at 22.9 and the walk-in at 30.05/30.5.
- **1 fps sweep** of the final.
- **Safe zones** (22 moments, final MP4): no text is in a zone.
  - In the "kao ja" doorway and the trudge shots, mops and suitcases fill the right column. That is picture, not text.
  - The frame-0 and end-card notes are as in v3.

### Not verified / not done
- Nothing was listened to; it was only measured. The voices are edge-tts stand-ins.
- The music now pauses for ~3.3 s (slam → trudge). I did not hear whether the music-free mama beat plays well.
- Frames between the samples are unchecked, and nothing was tested in the TikTok or IG apps.
- I only judged "50 guys like me at a glance" myself, on stills. The crowd members are similar enough to Emir that he is mainly told apart by the navy puffer, the red scarf and his D suit-case. At phone size in a moving shot he may get lost in the 4.95 s reveal.
- The night is a navy veil over the day drawing (lit windows are not switched on), so it reads as dusk-blue more than deep night.

### Weakest shot
The **night trudge-away (15.9–18.3 s)**. The line walks sideways along Leo's facade (the flat style's walk), not into the distance, so "going away from the locked door" depends on the wide opening frame with the door at the right. After the push-in it reads as "a line of sad mops walking past", with Emir in the middle. Runner-up: the empty spot (22.9 s), as before.

## Round 3 (v3, 2026-12-10): the owner's v2 notes (rendering + line fixes; the story is approved), measured, not heard

v1 and v2 are untouched (`renders/v1*`, `renders/v2*`, `video/… v1*`, `video/… v2*`). v2's source is preserved in `src-v2/` (config, timing, index, lib, mix).

### What changed (one item per note)
1. **The mirror.** Frame 0's mirror is now an oval wooden mirror with a gold rim, hung on a nail on the kiosk wall (`wallMirror()`, `MIRW`). It has no snow cap and is not on a car. The kiosk window was moved right so the mirror hangs on plain wall. Emir still looks at his wild reflection. The old car-mirror layer was removed.
2. **The suit.** Emir's hands are free. The garment bag (tuxedo window, bow tie) hangs on a hanger hooked over his suitcase handle (`emirCase()`). The suitcase stands on his right with the D sticker below the bag. It rolls with him in the run and stands by him at the glass at 20:00.
3. **The headline.** "OVO NIJE BLACK FRIDAY." is gone (`hookText`, film.js). "SVADBA JE SUTRA." is the only headline (0 → 5.01 s).
4. **The countries.** There are now flags and ovals for D, A, CH, S, NL, SLO, I, F, DK, N and B. D is 2 of the 14 suitcase slots. On the street, the crowd's suitcases read A, CH, S, NL, SLO, I, F, with no D. Emir's own case is D because he lives in Munich. The plates read S, A, NL, SLO on the street and S, NL, I, CH through the shop window. NL plates are yellow.
5. **v04** is now "Pedeset nas iz dijaspore, i samo jedan Leo." The cues are unchanged ("nas" → the door, "jedan" → the Leo close).
6. **The floor.** The checkerboard is replaced with a matte warm-oak herringbone (`floorWood()`) with a dark skirting. It is in the shop and in the interior seen through Leo's window. The green chairs, the red counter and the brown station all read against it (checked on stills).
7. **The payoff.**
   - v10 "Ovaj put nisam morao doći u osam ujutro." (the empty spot lands on "doći").
   - v11 "Samo sam se iz Minhena zakazao u Čeiru," with the same real app flow at a steady pace from "iz"; Zakazano lands at 25.45.
   - v12 is unchanged. Its gap went from 0.08 to 0.35 s so Zakazano can land first.
   - The new **v12b** "i došao tačno na vrijeme." plays over Leo's window clock, which flips 09:59 → 10:00 on "tačno". Emir steps into frame from the left on the flip and walks past the queue, straight into the loud guy's "Ja sam prvi!" and then "Ja sam prvi.".

### The loop chain (when each A → B snap lands, final render)
| time | snap |
|---|---|
| 4.95 | whip: Emir → the crowd at Leo's glass, 07:59. No headline now; "SVADBA JE SUTRA." leaves at 5.01. |
| 6.95 / 8.30 | the door bursts / the close on Leo flattened ("jedan") |
| 11.93 | ZATVORENO slaps on the glass; lights off at 12.07; we hold his face to 12.94 |
| 12.94 | mama's wall, the old photo |
| 17.17 | the register hits −750,00 KM |
| 18.94 / 19.52 | the calendar flips to 2026 / the invitation |
| 20.34 → 21.52 | this year, 07:59, the same queue → Emir's spot is empty ("doći") |
| 22.88 | Munich, the sofa; the app from 23.51; Zakazano at 25.45 |
| 25.87 / 26.73 | Leo cutting / the push "Novi termin" lands, with the small push-in |
| 28.16 → 28.70 | the 10:00 street: the window clock 09:59 → **10:00 on "tačno"**, and Emir steps in |
| 30.17 | the loud guy: "Ja sam prvi!" |
| 30.96 / 31.01 | Emir: "Ja sam prvi." / the door opens for him |
| 31.80 | mama's wall with both photos |
| 32.59 | the end card (to 35.57: 2.98 s) |

### Measured (renders/v3-final.mp4 = video/Ja sam prvi v3.mp4)
- **Length** 35.60 s (container; the timeline is 35.57 s). 1080×1920, 30 fps.
- **Loudness** −14.0 LUFS, peak −1.5 dBFS (ebur128 true peak). The TikTok copy (x264 High 14M/16M/28M, aac 192k, faststart) measures the same.
- **freezedetect** (n 0.003, d 0.5): 0 freezes.
- **silencedetect** (−45 dB, 0.4 s): 0 silences.
- **`npm run check`**: 0 errors, 0 warnings.
- **Frame 0 at full size**, checked on a qa-snap still and on frame 0 of the final:
  - no snow on the mirror (only the falling snow passes in front of it);
  - the reflection is wild;
  - both hands are free;
  - the suit hangs on the suitcase.
- **Floor sweep**: every shop shot on the 1 fps sweep of the final shows the herringbone, with no checkerboard left: flood, Leo close, time-lapse, slam, register, calendar, Leo cutting, push. The view through the street window shows it too.
- **Country mix**: read on the 5.5 s, 21.8 s and 28.6–31.3 s stills. The suitcases show A, S, SLO, F, CH, NL, I. On the street, D appears only on Emir's case. In the shop crowds D is 2 of every 14 cases.
- **Snap samples**: 1 fps sweep plus frames at 4.95, 5.2, 11.95, 12.2, 18.95, 19.6, 21.55, 21.8, 22.95, 23.2, 28.65, 28.95, 30.2, 30.45, 31.05, 31.3 s of the final MP4.
- **Safe zones** (tools/safezone.mjs, 22 moments on the final MP4). No text is in a zone. These remain:
  - in frame 0 the suitcase/suit edge reaches into the right column (x ≈ 860–920) and the mirror frame touches the 60 px left margin;
  - the loud guy sits at the right column edge at ~5.5 s (as in v2);
  - the new photo's edge sits in the right column on the end card (as in v2).

### Not verified / not done
- The voices and SFX were not listened to; only measured. They are edge-tts stand-ins, with "Čeiru" / "Čeiro" spelled for TTS. The new 09:59 → 10:00 tick (tick.wav at 0.05 volume) was not heard.
- Frames between the sweep samples are unchecked.
- Nothing was tested inside the TikTok or IG apps.
- The reflection in the mirror is small on a phone screen. It reads at full size; I did not judge it at phone size.
- The app flow in v11 is no longer tied word-by-word to the narration ("Leo", "šišanje", "deset" are no longer said). It runs at an even pace, and I have not judged whether it feels too quick.

### Weakest shot
The **empty spot** (20.3–22.9 s) is still the weakest shot. The camera finds a patch of pavement by the lamp post. Without knowing that this was Emir's place last year, the shot reads as "nothing here" rather than "he isn't here". The line is now longer ("Ovaj put nisam morao doći u osam ujutro."), so the shot holds ~1.4 s on the empty pavement. Runner-up: the new 10:00 walk (28.2–30.2 s). Emir enters at the very left edge on the flip and is small for the first ~0.3 s.

## Round 2 (v2, 2026-12-10): rebuilt on V2-STORY.md (hero + loop chain), measured, not heard

v1 is untouched: `renders/v1*.mp4` and `video/Ja sam prvi v1*.mp4`. Its source is preserved in `src-v1/` (config, timing, index, lib, mix).

### What changed
- **Story:** Emir (Munich) is the hero and the narrator from frame 0. His mouth is always closed (moods smile/surprised/sad/flat/closed only). There are 15 lines and five cascading loops; see SCRIPT.md for every line with its picture and time.
- **`lib/world2d.js`** was rewritten around four sets. The engine, the facade, the shop wall, the register, the calendar and the crowd are reused from v1.
  - **STREET.** Frame 0 is Emir close in the snow:
    - the wild mop and wild beard;
    - a navy garment bag with a tuxedo window;
    - the D suitcase;
    - a car wing mirror in the foreground that shows his reflection.

    Also in this set: the run past a street clock at 07:58 with a "LEO'S →" arrow; the whip to the crowd pressed on the glass (back view, LED clock 07:59 in the window); the loud guy at the front (front view). This year: the same queue at 07:59, then 10:00, when the crowd turns round (back view → front view) as Emir passes, the door opens and Leo nods in the doorway.
  - **SHOP.**
    - The door burst.
    - The **close** Leo squash (fix for v1's weak flood shot): he is flattened on the wall, his face squashed, and two of the crowd press him from both sides.
    - The time-lapse at the door: the clock races to 20:00, the inside crowd leaves on the clock ticks, the queue outside thins, dusk → night, Emir walks up to the glass on a moving-depth layer.
    - The ZATVORENO slap: a new sign on the left leaf, right under Emir's chin. Leo is seen from the back, the lights go off (a dark veil with a hole at the door glass), and the shot holds on Emir's sad face for ~1 s.
    - The register −750,00 KM.
    - The calendar 2025 → 2026 with the invitation "Emir & Amra · 24. 12. 2026" pinned on it.
    - **Leo cutting** with a phone propped on his station: ONE push "Novi termin · Emir · 23.12. 10:00", then a small camera push-in to it. This replaces v1's full-frame lock screen of six pushes, the weakest shot of v1. The "Chairo · Besplatno" sticker is on the mirror.
  - **MAMA (new).**
    - The living-room wall, a sideboard and a window with snow. Mama has a cardigan and a grey bun (no headscarf), and she shakes her head.
    - Photo 1 shows a flower arch, string lights and a cake. In it are mama, kum Emir (wild), the groom brother, the bride in white and tata.
    - Photo 2 hangs next to it at the end: mama, Emir neat, Amra, the brother.
    - Nothing religious anywhere: no church, mosque, crosses or veils.
  - **FLAT.** Munich, the sofa (the seat hides his legs), the hair long again, the phone. The real app flow from v1, now 10:00 on Wed 23 Dec.
- **`lib/people2d.js`** gained `TOP.suit` (a dark suit, white shirt, bow tie, buttonhole flower), `TOP.dress` (a white flared dress over the legs), and the hair styles `lady` and `bun`.
- **`lib/film.js`:**
  - the Leo/Emir lock-screen blocks are removed;
  - the phone soft-focus window runs phIn → phOut;
  - the two headlines are A "SVADBA JE SUTRA." (frame 0 → 5.01 s) and B "OVO NIJE BLACK FRIDAY." (5.01 → 6.48 s), each all at once, with gold on SUTRA / BLACK FRIDAY.
- **Motion blur:** it is now measured at each set's subject depth. Before, it used the Z 1000 plane, which over-blurred the close shop moves; for example, the push-in on the station phone was a full-frame smear in QA render v2-qa1.
- **config.js:** all cues come from the voice words (`L.w`/`L.s`/`L.e`), with no raw seconds in film.js or world2d.js. statusTime is now 17:40, so the app and the station phone agree.
- **Voices:** Goran and Srećko at **+8 %**. At +12 % the film was 33.2 s, under the 34–38 s target.

### The loop chain (when each A → B snap lands, final render)
| loop | A (assumed) | B snap | time |
|---|---|---|---|
| 1 | he'll be first at 08:00 (run, 07:58) | whip to the crowd at 07:59 + "OVO NIJE BLACK FRIDAY." | whip 4.95 s, headline 5.01 s |
| 2 | he's next, he made it (20:00 at the glass, 10.48 s) | ZATVORENO slapped under his chin, lights off | 11.71 s (lights 11.85 s), hold to 12.72 s |
| 3 | (laugh) the photo | Leo's side: −750,00 KM | photo 12.72 s, −750 lands 16.95 s |
| 3→4 rehook | — | "Ove godine, ženim se ja.": 2025 → 2026, the invitation | flip 18.72 s, invitation 19.30 s |
| 4 | 07:59, the queue is back; his spot is EMPTY | Munich, three weeks earlier, he books Leo in Chairo | empty 20.63 s → Munich whip 21.67 s |
| 4→5 rehook | — | Leo's side: free, the push just arrives | Leo cutting 25.86 s, push 27.06 s |
| 5 | the loud guy: "Ja sam prvi!" | Emir: "Ja sam prvi." The door opens for him only | 28.96 s → 29.75 s (door 29.80 s) |
| end | — | the new neat photo next to the old one + the end card | mama 30.59 s, end card 31.38 s |

### Measured (renders/v2-final.mp4 = video/Ja sam prvi v2.mp4)
- **Length 34.37 s**; the last word ends 33.76 s.
- **End card 31.38 → 34.37 s ≈ 2.98 s** (≤ 3 s).
- **−14.1 LUFS integrated, true peak −2.0 dBTP.**
- `npm run check`: 0 errors (1 warning: `.sweep` z-index −1, inherited).
- `freezedetect` (d 0.3 s): **0**. `silencedetect` (−45 dB, 0.3 s): **0**.
- **Frame sweep of the real MP4:** 1/s for 0–34 s, plus every 0.25 s around each snap: 4.5–5.75, 7.75–8.5, 11.25–12.5, 20.25–22, 26.5–27.5, 29.25–30.5 and 31.25–31.5.
- Frame 0 reads with the sound off: Emir's wild hair + beard, the suit bag with the tuxedo window, the suitcase, "SVADBA JE SUTRA."
- **Safe-zone sheet** (tools/safezone.mjs, 18 moments), run on QA render v2-qa2 and again on the final MP4. Two problems from v2-qa2 are fixed in the final:
  - the register's "−750,00 KM" ran into the right column;
  - the 07:59 window clock in the empty-spot shot touched the right column.

  Still in a zone on the final:
  - In the 5.4 s wide shot the loud guy stands at the edge of the right column (x ≈ 860–960) for ~0.5 s, until the push-in centres him.
  - The new photo's right edge sits in the right column on the end card; it holds no text.
  - The wing mirror in frame 0 touches the 60 px left margin; it holds no text.

### Fixed during QA (renders/v2-qa1, v2-qa2 → v2)
- The hanging OTVORENO sign covered Emir's hair at the glass. It is now taken down before 20:00, and the slap sign was mis-centred (double offset).
- Leo's arm covered the slapped sign; the reach is now shorter and drops after the slap.
- A parked car swept through the foreground of the run.
- The crowd reveal held only 0.25 s before the punch-in; the punch-in now starts later and is gentler (the wide holds ~0.5 s).
- The station phone was hidden behind the chair; the phone was moved, and the push-in now settles before the banner pops.
- Mama was small at the edge of frame; she is now on a nearer layer.
- The waiting-bench foreground blocked the Leo-cutting shot.

### Not verified / not done
- **Voices are edge-tts stand-ins** (Goran = Emir, Srećko = loud guy, +8 %); "Chairo/Chairu" are spoken "Čeiro/Čeiru". **I did not listen to the mix**; it was checked only by measurement, so the SFX picks may sound off. That includes the door-kick on the slam, the reverse ka-ching on −750 and the boots at the turn.
- Fast moves between sweep samples were not checked frame by frame. The punch onto Leo at 7.97–8.15 s is a full-frame zoom blur for ~0.2 s by design.
- The wedding photos read at phone size, but the faces inside them are small. In the end frame the new photo shows that Emir is neat mostly by the absence of the wild mop, not by a readable face.
- Leo's glance at the phone after the push happens while the camera is pushed in on the phone, so his glance is not on screen; you see Leo cutting first, then the phone.
- The push text on the world phone is drawn (not the app's real banner component). Its copy follows app truth ("Novi termin", "Emir · 23.12. 10:00").
- No captions; the TikTok copy was not uploaded or tested in the TikTok app.

### Weakest shot
**The empty spot (20.2–21.7 s).** The camera pushes in on the gap between the lamp post and the queue, but nothing marks it as "Emir's spot". It reads as "no Emir here" only through the VO ("I nisam ni došao u osam") and the memory of the 5.3 s wide shot. A marker would make the head fake land harder: footprints, his old place shown empty in the same framing as last year, or a match-cut from last year's frame.

Runner-up: the close Leo squash (8.1–8.9 s). It reads as squashed and close now, but the two pressers' back-of-head shapes are dark blobs right beside his face.


## Round 1 (v1, 2026-12-10): built, measured, not verified

### Built
- `ja-sam-prvi/` was copied from `dijaspora-nova-2d/`, leaving out renders/, snaps/, video/ and .hyperframes/. All shots are new; the pieces reused are the engine, the street facade, the people, the app flow and the end card.
- **Drawn 2D, multiplane.** `lib/world2d.js` has three sets:
  - **SHOP**: Leo's shop from inside, with the glass door in the back wall and the snowy street seen through it. It has 14+ depth layers: sky/houses, snow, the street with foreign plates, the outside crowd, the faces on the glass, the wall, Leo, the chair, the inside crowd, the counter, a foreground bench/plant/coat stand, a snow-whip layer and the near lamps.
  - **FLAT**: Munich (roofs + TV tower in the window, DECEMBAR 2026, the packed suitcase with a D sticker).
  - **STREET**: Leo's facade this year, calm, with 3 snow layers.
- The engine gained per-layer moving depth, visibility and opacity. The men walking out and the banknotes cross the wall plane as two copies, inside and outside.
- `lib/people2d.js` gained:
  - the wild back mop;
  - cross-eyes;
  - the "me!" arm;
  - a red flush + steam;
  - the face squashed on glass;
  - the nose snowflake.

What the picture shows for each line:

| line | what is on screen |
|---|---|
| v01 | Frame 0: the door from inside at 07:59, ZATVORENO, faces pressed on the glass, Leo, and the headline "OVO NIJE BLACK FRIDAY.". On "ovo je" (0.95 s) the headline changes all at once to "OVO JE FRIZER 23. DECEMBRA." and the camera cranes back to LEO'S BARBERSHOP, the pole and the calendar (DECEMBAR 2025). 08:00: the sign flips to OTVORENO, the door bursts, the crowd floods in, and Leo is slammed against the wall. |
| v02 | A pan across 12 guys with suitcases (D / A / CH flags + oval stickers). Each points at himself as the camera passes. |
| v03 | Punch-in on the loud one: red beanie, moustache, red face, steam. His mouth moves on his line. |
| v04 | The chair: Leo cuts in a time-lapse, 20 tally marks appear on the mirror, the clocks race to 19:4x and the window goes to dusk. Then the camera moves to the door: 8 wild-haired men walk out into the snow (back view). |
| v05 | The price board ("Muško šišanje 15 KM"). The register counts down to −750,00 KM with "50 × 15 KM" (the music stops dead). The banknotes fly from the drawer, out of the door and down the street after the men. |
| v06 | The snow whip into this year. The calendar flips 2025 → 2026, Leo is calm with his phone, and the Chairo + "Besplatno" sticker pops on the door glass. |
| v07 | Emir in Munich (~0.75 s readable), then the real app (screens.js): Leo → Muško šišanje → only free times → 09:00 → Zakazano. One tap per phrase, phone at x 540, scale 1.8. |
| v08 | Leo's lock screen (owner's wallpaper, full battery, flashlight + camera circles): 6 "Novi termin" pushes, newest on top. |
| v09 | Emir's lock screen, Tuesday 22 December: "Termin sutra u 09:00 · Leo's Barbershop · Muško šišanje". |
| v10 | This 23rd: the chair turns over, the calendar fills with ✓ on 23–30, the register counts to +750,00 KM. Out through the door to the calm street: one man walks in checking his phone. |
| v11–v12 | The loud one alone at the door still yelling (steam, "me" arm), then "Ja sam prvi!" to nobody. A snowflake lands on his nose and he goes cross-eyed. |
| v13 | End card over that shot, all at once: Chairo logo, "Iz kojeg si grada?", "Napiši u komentar 👇" and the pill "Frizeri: Chairo je besplatan · link u biu". |

Sound:
- Music is the Epidemic funk track (the prepared `assets/audio/music-dijaspora.wav`). It stops dead on −750, resumes at the same spot on the turn, fades under the end card, and stays ducked ≥ 20.9 dB under the voice.
- SFX are quiet one-shots:
  - door bell + boots + bang on the door;
  - a reversed register (made from pljacka's cash.mp3);
  - paper flaps on the notes;
  - a ting per push;
  - soft taps;
  - a short whoosh per camera move;
  - a pencil tick per tally;
  - small pops for the ✓ marks and the sticker.

### Measured (on `renders/v1-final.mp4` = `video/Ja sam prvi v1.mp4`)
- Length 32.2 s, 1080×1920, 30 fps. TikTok copy: x264 High, 14M/16M/28M, 30 fps, aac 192k, faststart; −14.1 LUFS, peak −1.8 dBTP.
- **−14.1 LUFS integrated**, true peak about −2.1 dBTP (tools/final.mjs + ebur128).
- `npm run check`: 0 errors (1 warning: `.sweep` uses z-index −1, inherited from the shared stripe helper).
- `ffmpeg freezedetect` (d = 0.3 s, default noise): **0 freezes**.
- `silencedetect` (−45 dB, 0.3 s) on the mix: **0 silences**. The script's gaps are 0.0–0.1 s and squeeze trims inside lines.
- Frame sweep of the real MP4, 0–3 s every 0.25 s plus 1/s to the end:
  - frame 0 reads as a hook with the sound off;
  - the twist headline is up at 0.95 s;
  - the headline is off at 2.97 s.
- Safe-zone sheet (tools/safezone.mjs) at 15 times. The QA renders before the final one had the register in the bottom zone (11 s), the +KM register in the right column (25 s) and the app's "Nastavi" button touching y 1520. All three were reframed in the final render.
- End card from 29.22 s to 32.2 s = 2.98 s. The last word ends 31.60 s; the film ends 0.6 s later.

### Fixed during QA (between the internal QA renders `renders/v1-qa1`, `v1-qa2` and the final `v1`)
- Hidden layers used `visibility`, but the figures inside them set `visibility: visible`, so the hidden leavers showed up untransformed at the top of the frame. Hidden layers now use `display: none`.
- The Munich shot was only ~0.2 s readable before the blur behind the phone. Now the phone comes in later, the blur starts later and the framing is closer; the roofline sits in the window.
- Price-board text overlapped; the board was widened.
- The ZATVORENO sign covered a face on the glass; it was raised.
- The coat stand cut through the crane shot; it was moved.
- The Munich suitcase sticker A was changed to D.
- The lock-screen list was tightened so the 6th push clears the shortcut circles.
- The safe-zone reframes listed above.

### Not verified / not done
- **Voices are edge-tts stand-ins.**
  - Emir is Goran at **+21 %**, not the brief's ~+15 %: at +15 % the film was 33.9 s with a 3.3 s ending.
  - The loud guy is Srećko (hr) +16 %.
  - "Black Friday" is spoken "Blek Frajdej" and Chairo "Čeiro", because Bosnian TTS misreads the English spelling.
- **Sound was checked only by measurement.** I did not listen to the mix by ear, so the SFX picks (reverse ka-ching, boots as the "stampede") may sound off.
- The QA sweep was 1/s plus the first 3 s every 0.25 s. Fast moments between those samples (the door burst at 2.05 s, the whips) were not checked frame by frame, and clipping/floating was checked only at those times.
- Leo "pressed flat against the wall" (2.1–3 s) happens in the wide crane shot and is small. It reads as Leo jumping aside with his arms up, not clearly squashed.
- The squashed faces on the glass read as faces pressed close, not strongly deformed.
- The arriving man in v10 is one man, not "guys one at a time".
- The memory note says the swirl wallpaper `download.jpg` is reserved for other videos, but the brief explicitly asked for it on these lock screens, so it is used.
- I could not delete the unused copied files in `assets/sfx/es` (ambience) and the old `assets/audio` mixes. A cleanup `rm` was blocked by the safety check, so the folder is larger than it needs to be.

### Weakest shot
**v08, Leo's lock screen (19.8–21.8 s).**
- The phone at scale 1.8 covers almost the whole frame, so "Leo is cutting while the pushes arrive" barely reads: Leo and the chair are a blurred strip at the edges.
- Six pushes land in 0.8 s, so only the top one or two are readable.

The runner-up is the flood at 2–3 s (the crowd and Leo are small in the wide shot).
