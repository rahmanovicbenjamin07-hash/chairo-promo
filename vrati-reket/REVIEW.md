# REVIEW: vrati-reket ep1

## Round 1 (renders/ep1-v1.mp4, 28.9 s)
Built the series kit from scratch (engine2d, cast, set, HUD, episode file) and ep1 as written. One render.

**Retention map (70/90)**
- 0.0–2.3 hook: two giant bad guys in the doorway, HUD slams at 0.12, "14 dana. 5.000 KM." bubble. *Should hold 90%.*
- 2.3–4.9: Tarik punch-in, then the double-sunglasses gag (4.3–4.75). Strong.
- 5.1–9.5 flashback: car 5.26, chain 5.79, sushi 6.19, bear 6.86, scooter 7.35, she leaves 8.47. Fast. *70% risk point: the longest stretch of narration with no dialogue.*
- 9.5–11.8: photo push, tilt on "jednom" (11.29).
- 11.85–14.3: bathroom trimmer + look at us (13.15).
- 14.3–17.5: Mama/exterior, polite wave 15.5, head pops out 16.5.
- 17.7–20.5: group chat 0 → 9 replies.
- 20.5–25.0: Haris; buzz 21.75 + dead stop; "Je l' to bilo sa strane?" *Payoff: should hold.*
- 25.0–28.9: window sunglasses, then the vote card (25.52) over the still-playing scene; ends 0.6 s after the last word.

**Measured:** npm run check passes; Whisper word-match on every line; mix −14.1 LUFS / −1.8 dBTP; blackdetect clean; stills reviewed at ~30 times.
**NOT heard / verified:** I have not listened to the music dead-stop or the SFX balance by ear; the motion blur on the whips was checked only in stills; the playback speed of the replies was not watched.

**Weak spots**
- Length is 28.9 s (target ~38). The voices are fast and squeezed, so a 38 s cut needs pauses or new beats, and new beats would be new material.
- Mama is small in the frame (her window is far up the house; speaker < 40% of frame height).
- "Klijenti, mama." shot: Tarik's head is behind the fence bars and between the bad guys' fists. It reads, but it's busy.
- The sunglasses gag: bad guy 2's arm crosses his face for a few frames before the second pair shows.
- Flashback Tarik is small in the wide prop beats.

**Weakest shot:** the exterior window (16.5–17.6).

## Round 2: owner notes on ep1-v1 (2026-12-15)
1. Opening (0–5 s): no seriousness at all — "this guy is playing video games the hell". Not dramatic enough to show how big the stakes are. Owner's idea: the bad guys hold Tarik up in the air and shake him while talking.
2. 00:05: remove the double-sunglasses gag entirely (owner picked "Remove the gag").
3. 00:13: the look at his pants is a split second. Pause the music, slowly move his head and eyes down to the pants, then at us — not too slow, just enough to notice.
4. 00:22: the trimmer stripe shows more scalp than he had hair (the line goes above his head) — keep it inside the hair. Tarik's face must be SCARED, not the smirk (the smirk reads as him convincing the client).

### Round 2 build (renders/ep1-v2.mp4, 30.0 s): only the owner's notes
1. **Opening:** bad guy 1 now holds Tarik up in the air by the hoodie from frame 0, feet off the floor, his fist and the bunched hoodie at the collar. He shakes Tarik once per word of "Četrnaest dana, pet hiljada maraka" (cues `shk` from the voice), with camera jolts and a cloth flap on each shake. The controller falls out of Tarik's hand and clatters (`padDrop`/`padLand`). Tarik's face is terrified (fearD / fear). He says "A ako ne vratim?" while dangling, in a punch-in. On "Vratit ćeš." bad guy 1 leans in close, then throws Tarik down. Tarik lands on the sofa (`drop`/`land`, thud, squash, camera shake). Framing is tight (k 2.1–2.9). The counter still slams on at 0.12. The sofa and console are now only set dressing.
2. **Gag removed:** the double-sunglasses gag is gone. Bad guy 2 keeps his one pair and, after the drop, stands silent and cracks his knuckles (`crack`, crunch SFX, a camera punch on him). The n1 gap went from 1.0 s to 1.3 s to fit the drop and the knuckle crack.
3. **The look at his pants:** the music now stops for it (new stop `lookD`→`rinse`). His head and eyes go down over 0.5 s, hold 0.2 s, come up to the camera over 0.4 s with a slow push, and hold 0.2 s. Then "opraću ga" and the rinse, and the music comes back. The n4b gap went from 0.62 s to 1.4 s.
4. **Trimmer stripe:** it now ends inside Haris's hair (top at y 16 instead of −46), so it no longer runs above his head. Tarik's face is SCARED from the buzz to the window: a new mood `scared` (wide eyes, brows up, mouth pressed). Before the buzz he still smirks, as in v1.

Length went from 28.9 s to 30.0 s. Everything after 4.3 s is shifted +0.3 s, and after 13.0 s +1.1 s; nothing else changed.
**Measured:** npm run check passes with 0 errors. Whisper matches every line. blackdetect is clean. I checked stills at 0.05, 0.3, 0.6, 1.1, 1.2, 2.7, 3.6, 4.1, 4.4, 4.75, 5.0, 5.1, 13.0, 13.6, 14.2, 23.2, 23.8 and 25.3, plus frames from the render.
**NOT heard:** I haven't listened to whether the shakes land on the words, to the music stop during the pants look, or to the clatter/thud levels.
**Weak spots:** bad guy 1's own forearm runs behind Tarik's head to the grip, which reads slightly like a headlock in the wide frame. The throw is a fast blur, so Tarik leaves the hold and lands on the sofa as two motions rather than one continuous arc.
**Weakest shot:** still the exterior window shot ("Klijenti, mama.").

## Round 3: owner notes on ep1-v2 (2026-12-15)
1. ~00:14, as the pants-look ("sus") animation starts: a split screen (or quick insert) — Tarik turned with his BACK to us, trimmer noise, his hands at pant level, that area blurred — then continue the scene as it is.
2. The narrator and Tarik-in-scene must have DIFFERENT voices.
3. Line change: "Jedino što znam je šišati" → "Jedino što malo znam je šišati" (rest of the line unchanged).
4. Tarik's smirk is on in every scene: "why the hell u doing that". Smirk ONLY when things go his way or he is being cool. On "jedino što malo znam je šišati" he is disappointed, not happy. Map his expression to every beat.

### Round 3 build (renders/ep1-v3.mp4 + ep1-v3-tg.mp4, 31.3 s): only the owner's notes
1. **The split-screen insert (13.44–14.9):** when the pants look starts (the music is already stopped, `lookD`), the bottom half of the frame slides up (`ins`, 0.22 s, a cream divider line). It shows Tarik from BEHIND at the bathroom tiles: his elbows are out, his hands go down in front of him at pant level (hidden by his body), and a mosaic + backdrop-blur patch covers that area. The elbows and shoulders jitter while the trimmer buzz plays (`buzz-1.59.wav`, 1.0 s, plus a quiet whoosh on the slide). In the top half he keeps looking down, straight at the insert. The panel slides out at `insOut` (+1.25 s). Then the scene continues as in v2: up to us (`lookU`), hold, "opraću ga", rinse, and the music comes back on the rinse. The n4b gap went from 1.4 s to 2.28 s. The insert is a screen-fixed layer (`#insP`), built in `Z.picture().init` and posed by a frame hook, so it is seek-safe.
2. **Voices (free edge-tts only; all checked with local Whisper `--free`):**
   | role | voice | Whisper |
   |---|---|---|
   | Tarik in scene + CTA | bs-BA-GoranNeural +14% (unchanged, ~97 Hz) | unchanged |
   | **Narrator** (n1–n5) | **hr-HR-SreckoNeural +12%, +8 Hz** (~144 Hz) | every word matches; "Opraću ga" is respelled for the TTS as "Opraaću ga" (heard as "Opracuga", the same as Goran's take in v2) |
   | Bad guy 1 | hr-HR-SreckoNeural −8%, **−40 Hz** (~110 Hz, low and slow) | matches |
   | **Haris** | **en-US-BrianMultilingualNeural +18%, +8 Hz** | exact |
   | Mama | bs-BA-VesnaNeural (unchanged) | |
   Found and fixed a bug: `tools/tts.py` ignored `voice.pitch`, so in v1 and v2 bad guy 1 and Haris were the same plain Srecko at two speeds. Pitch now works, as in the other projects' tts.py.
   Auditioned and rejected: the multilingual voices (Andrew, Brian, William) as narrator, because Whisper detects them as hr but they break "Opraću" and "džaba" ("oprava", "gajba"). Multilingual voices for bad guy 1 break "ćeš". sl-SI-Rok is detected as Slovenian. mk-MK-Aleksandar is unintelligible. Haris's lines have no ć or dž, so Brian reads them cleanly. That frees Srecko for the narrator.
3. **Line:** n3 is now "Jedino što malo znam je šišati. Sebe. Jednom." It was re-voiced, and the photo beat is re-timed from the voice.
4. **Tarik's face, beat by beat** (new moods in `lib/cast/cast.js` → `P2.MOOD`: `terrified`, `nervous`, `disappointed`, `hopeful`, `cool`; new face part `mW` = wobbly mouth in people2d):
   | beat | face |
   |---|---|
   | 0–4.3 held up, shaken, "A ako ne vratim?" | terrified (fearD / fear, unchanged) |
   | thrown on the sofa, knuckle crack | terrified (unchanged) |
   | flashback: car, chain | grin / happy (it goes his way; unchanged) |
   | scooter → she leaves | surprised → sad → dead (unchanged) |
   | 8. razred photo, "Jedino što malo znam je šišati. Sebe. Jednom." | **disappointed** (was smirk → dead) |
   | bathroom, "Imam trimer…" | **hopeful** (was smirk) |
   | pants look → insert → at us | flat → dead (unchanged deadpan) |
   | "Klijenti, mama." | **nervous** + a sweat drop running down (was smirk) |
   | phone, "Šišam džaba", 0 replies | **disappointed** (was bored) |
   | "+ burek" → 9 replies | **cool** = the smirk (was happy) |
   | Haris sits, "Samo malo sa strane" | **cool** (the confident start of the cut) |
   | buzz → "Sad se tako nosi" | scared (unchanged) |
   | sunglasses at the window, CTA | fear (unchanged) |
   The smirk is now used only on the 9 replies and on the confident start of the cut.

Length: 30.0 → 31.3 s. The insert adds +0.9 s. The narrator lines run about +0.4 s overall (Srecko is a bit slower than Goran +18%). Everything up to 5.4 s matches v2 within ±0.04 s (b1/b2 were re-voiced with the pitch fix).
**Measured:** npm run check gives 0 errors. Whisper was run on the whole vo.wav and on every new take. Mix is −14.1 LUFS, −2.0 dBTP. blackdetect is clean. I checked stills at 10.5, 12.1, 12.9, 13.5, 13.75, 14.0, 14.2, 14.3, 14.75, 15.1, 18.9, 19.3, 21, 22, 23, 24.3, plus a 1 fps contact sheet of the whole render.
**NOT heard:** I haven't listened to whether narrator Srecko (+8 Hz) and bad guy 1 Srecko (−40 Hz) feel like two different people by ear. The pitch and rate gap was measured (~110 vs ~144 Hz, −8% vs +12%), not heard. Brian's accent on Haris, the buzz level inside the music stop, and whether −40 Hz sounds processed are also unheard.
**Weak spots:** in the top half of the split he still holds the trimmer while the insert shows him using it (the insert reads as a memory). There are small faint marks in the back-view curls (existing people2d back art).
**Weakest shot:** still the exterior window ("Klijenti, mama."): Tarik is small, although the nervous face and the sweat drop now read.

## Round 4: owner notes on ep1-v3 (2026-12-15)
Narration becomes 2nd person: the narrator talks TO Tarik ("posudio si…", not "posudio sam…"), like "we did it". New narration (owner's words, spelling kept):
1. "Posudio si pare da impresioniraš Amru." / "Otišla je s dostavljačem sušija." (same pictures)
2. ~00:10 not connected → "Sad moraš vratit te pare, a jedino što malo znaš je da šišaš."
3. Then "A zadnji put…" line instead of just the picture: "A zadnji put si šišao sebe, u osmom razredu." — and the 8. razred photo must CLEARLY be a bad haircut.
4. ~00:13 "Imaš dobar trimer." → the pants insert scene → "Dobro, možda malo korišten." while he washes it in the background.
5. "Pozvo si raju, prvo šišanje džaba." → "Došao samo jedan lik." — DITCH the "+ burek" / 9 replies part.
6. ~00:27 CTA: "Nemaš para, šta ćeš uraditi sljedeće? Pozajmi još za prave mašinice ili šišaj cijelu zgradu za petaka. Pišite u komentar."

### Round 4 build (renders/ep1-v4.mp4 + ep1-v4-tg.mp4, 40.5 s): only the owner's notes
Narration is now 2nd person (TO Tarik), all on the narrator voice hr-HR-SreckoNeural +12 % +8 Hz (unchanged). Every new take was checked with local Whisper (`--free`) and every word matches. The only differences are ASR spellings: "impresionira Shamru", "vratiti pare", "šiša ne džaba", "Pozaj mi". Everything was re-timed from the new voice.
| t | line | picture |
|---|---|---|
| 5.52 | Posudio si pare da impresioniraš Amru. | the same flashback (car / chain / sushi / bear) |
| 7.64 | Otišla je s dostavljačem sušija. | the same |
| 9.52 | **Sad moraš vratit te pare, a jedino što malo znaš je da šišaš.** | NEW: a whip back to Tarik on the sofa (disappointed, blinking), slow push. The counter DAN 1/14 · DUG 5.000 KM slams on again at 10.0 (`hud2`). It sits at top 430, on the wall between the photo and his head. On "jedino" he sinks a little (head and eyes down). |
| 13.01 | **A zadnji put si šišao sebe, u osmom razredu.** | NEW: the camera tilts up from the sofa to the 8. razred photo (the counter lifts away), then pushes in from k 2.4 to 3.15 from "sebe". The frame tilts on "razredu". New hair `HAIR.botched` (people2d) on `tarikKid`: a crooked bowl with the fringe hacked on a steep slant in jagged teeth, the left side long over the ear, the right side buzzed to stubble, a big bald gouge of bare scalp on top, and two tufts sticking up. |
| 15.80 | Imaš dobar trimer. | drawer, trimmer (hopeful from "dobar"), then the pants look + split-screen insert + look at us, kept as in v3 (music stop) |
| 19.18 | **Dobro, možda malo korišten.** | the rinse at the tap (in v3 this was "opraću ga") |
| 21.18 / 23.24 | Mama / "Klijenti, mama." | unchanged (gap before m1 0.55 → 0.4) |
| 24.37 | **Pozvo si raju, prvo šišanje džaba.** | the group chat: only "Šišam džaba" plus "Vidjelo 14". The "+ burek" message, the 9 replies, their pops and the smirk are all REMOVED. He stays disappointed. |
| 26.43 | **Došao samo jedan lik.** | NEW: a pan from the phone to the doorway. Haris stands there alone (~1 s), looking around. On "lik" the camera moves to the chair and he drops into it from above with the sheet, landing with a squash and a jolt (soft flap SFX). |
| 27.97 | Samo malo sa strane. … Sad se tako nosi. | unchanged (h1 gap 0.85 → 0.3, since the replies are gone) |
| 33.28–39.89 | **Nemaš para, šta ćeš uraditi sljedeće? Pozajmi još za prave mašinice ili šišaj cijelu zgradu za petaka. Pišite u komentar.** (narrator) | the vote card at 33.22: A "Pozajmi još za prave mašinice" / dug +500 KM · B "Šišaj cijelu zgradu za petaka" / trimerom, 5 KM. "Svaki komentar = 1 KM manje duga" and "Prati za dio 2" are kept. Each option wraps to 2 lines inside its panel. The film ends at 40.49 (0.6 s after the last word). |
Tarik's face: disappointed on n3 and n3b, hopeful on the trimmer, disappointed on the chat (no smirk). Every other beat is as in round 3. The only pauses longer than 0.3 s in the narration are the action/music-stop gaps already in v3 (drop 1.3 s, insert 2.28 s, buzz 1.0 s, window 0.7 s). Inside the CTA, the two sentence pauses were squeezed to 0.18 s.
Code: `lib/film.js` groupChat now treats m2 and the replies as optional. `lib/people2d.js` has the new `HAIR.botched`. `lib/cast/cast.js` tarikKid now uses hair "botched".
**Measured:** npm run check gives 0 errors. Whisper was run on every new take. Mix is −14.1 LUFS, −2.0 dBTP. Stills checked at 9.6–16.4, 19.9, 25.6–28.4, 32.9, 34, 39.5.
**NOT heard:** the CTA's pacing by ear (6.6 s of narrator), and whether the doorway beat reads as "arrived" or just "appeared": Haris is already standing in the doorway when the camera gets there; there is no walk-in.
**Weak spots:** at the top of the sofa shot the photo's lower half shows above the counter, a small tease of the photo before the tilt. The botched photo is clear at push-in size; in the wide shots (Haris, window) it is small.

## Round 5: owner notes on ep1-v4 (2026-12-15)
1. 8. razred photo: the face is SHOCKED (not grinning).
2. Shorten the CTA (proposed and accepted: "Pozajmi još za mašinice ili šišaj zgradu za petaka? Pišite u komentar.").
3. ~00:05 the throw onto the sofa: a sound effect, or make it look like the sofa BREAKS because the guy is so strong.

### Round 5 build (renders/ep1-v5.mp4 + ep1-v5-tg.mp4, 38.0 s): only the owner's notes
1. **8. razred photo:** the kid is now SHOCKED: eyes 1.24× wider, brows up (browU, raised 5), a big open "O" mouth (mT scaled 1.45×1.57). The grin is gone. The botched haircut (`HAIR.botched`) is unchanged. It is a static face (string swap in `ep1.js` → `kid`).
2. **CTA (narrator, hr-HR-SreckoNeural +12 % +8 Hz, edge-tts):** "Pozajmi još za mašinice ili šišaj zgradu za petaka? Pišite u komentar." The squeeze is now `maxPause 0.12 / keep 0.1`, so there is no dead air at "?": the gap from "petaka" to "Pišite" is ~0.13 s, and no pause inside the line is longer than 0.1 s. Local Whisper (`transcribe.mjs --free`) heard every word. ASR spelling only: "šiša iz gradu" for "šišaj zgradu". The line runs 33.68–37.43 and the film ends at 38.03 (0.6 s after the last word). Vote card: A "Pozajmi još za mašinice" (dug +500 KM), B "Šišaj zgradu za petaka" (trimerom, 5 KM). "Svaki komentar = 1 KM manje duga" and "Prati za dio 2" are kept. Each option now fits on one line.
3. **The sofa BREAKS (4.62):** when Tarik lands (`c.land`), the sofa caves into a V right under him. Both halves of the back and the seat fold down by 55 units at the split, and the arms fold in with them. The left front leg snaps: the sofa drops and tilts 3.5° left, and the snapped leg lies on the floor. A spring shoots up out of the right seat and wobbles. The red cushion flies up and lands askew. There is a dust puff (9 puffs) and pale wood splinters fly out. The camera shake is bigger (`jolt` 1.6/0.35 → 3.2/0.5). Tarik sinks ~69 units into the V: his seat drops and his knees stay up (his shins are outside the tilt, feet on the floor). The cameras on him (sofa, so0/so1, phn/phn2) follow the sag, so his framing matches v4. SFX: the thud and punch are unchanged, layered with a loud **wood crack** (`assets/sfx/dl/wood-break.mp3`, "Wood Break.wav" by Deathscyp, https://freesound.org/people/Deathscyp/sounds/443293/, **CC0**) and a **crash** (`assets/sfx/dl/smash.mp3`, "Smash.ogg" by egomassive, https://freesound.org/people/egomassive/sounds/536777/, **CC0**). Both were downloaded from the HQ previews. Mix peak at the impact: −4.1 dB. The repo had no wood crack or furniture break. To give the break time to read, the n1 gap went 1.3 → 1.7 s, and bad guy 2's knuckle crack moved to land + 0.5 (it was + 0.22). Everything after 4.6 s shifts +0.4 s.
   **Continuity:** this is a set state in `lib/set/basement.js`: `sofa: "ok" | "broken" | "breaks"`. ep1 uses "breaks", posed by `W.SETX.poseSofa(t, c.land)` each frame. ep2+ should pass `sofa: "broken"` (the broken shape is drawn with no posing needed). `X.SOFA.sagAt(1)` gives how far a sitter sinks, and `X.SOFA.SX` is the V bottom (= Tarik's seat). Every later shot in ep1 shows the broken sofa: "Sad moraš vratit te pare…" (Tarik sits in the V), the group chat, the Haris wide shots, the window, and the CTA background. The seat-front crack is reduced to stuffing tufts behind his knees. A jagged tear is visible in the right back cushion, and the top of the back splits at the V (hidden behind his head while he sits).
Length: 40.5 → 38.0 s (CTA −2.9 s, sofa +0.4 s).
**Measured:** npm run check gives 0 errors. Whisper was run on the new CTA. Mix is −14.1 LUFS, −2.0 dBTP. Stills checked at 4.4, 4.6, 4.64, 4.66, 4.72, 4.8, 4.95, 5.0, 5.1, 10.5, 12.5, 13.6, 15.2, 25.5, 26, 26.5, 28.4, 33.3, 34.5 and 37.8.
**NOT heard:** the crack/crash balance against the thud by ear (only peaks were measured), and whether the 3-second CTA feels rushed.
**Weak spots:** the coffee table (kept from v4) hides the sofa's snapped leg and the lower front during the break; the break reads from the V silhouette, the tilt, the spring and the cushion. The camera leaves for bad guy 2 ~0.4 s after the impact.


## Round 6: owner notes on ep1-v5 (2026-12-15)
1. Outro voice: start with "Šta ćeš uraditi?" then the options.
2. Add a label above "Svaki komentar = 1 KM manje duga": comment what else he should do, you may appear in the next episode (built as: "Imaš bolju ideju? Napiši je, možda se pojaviš u dijelu 2.").

### Round 6 build (renders/ep1-v6.mp4 + ep1-v6-tg.mp4, 39.0 s): only the owner's notes
1. **Outro voice (narrator, hr-HR-SreckoNeural +12 % +8 Hz, edge-tts):** "Šta ćeš uraditi? Pozajmi još za mašinice ili šišaj zgradu za petaka. Pišite u komentar." The squeeze is the same as v5 (`maxPause 0.12 / keep 0.1`): the pauses after "uraditi?" and "petaka." went from ~0.9 s to 0.1 s, and no silence inside the line is longer than 0.1 s (silencedetect −40 dB). Local Whisper (`transcribe.mjs --free`) heard every word. ASR spelling only: "Pozaj mi" and "šiša iz gradu". The line runs 33.68–38.40 and the film ends at 39.0 (0.6 s after the last word). The vote card still comes in as the line starts (33.62). **Light-up:** option A pops (1.02×, warm #FFE9A8 fill, back in 0.45 s) on "Pozajmi" (34.59), and B does the same on "šišaj" (36.05). The pop is capped at 1.02× so the lit card stays inside x 108–972.
2. **Vote card label:** "Imaš bolju ideju? Napiši je, možda se pojaviš u dijelu 2." sits directly above "Svaki komentar = 1 KM manje duga". It is in gold (#E7C266), Plus Jakarta Sans 700 40 px, the same text shadow as the foot line, balanced over 2 lines, inside x 108–972 (top 1060). The foot line moved from 1124 to 1178, and "Prati za dio 2" from 1236 to 1290 (it ends at ~1374, well above the bottom caption zone). The copy is in `config.js → series.vote.label`, and `HUD.vote` takes `label` (optional) plus `litA`/`litB`.
Length: 38.0 → 39.0 s (the CTA is +1.0 s for "Šta ćeš uraditi?").
**Measured:** npm run check gives 0 errors (the 2 dead_stretch warnings are the canvas-engine ones from earlier rounds). Whisper was run on the new CTA. Mix is −14.1 LUFS, −2.0 dBTP. blackdetect is clean. Stills were checked at 33.7, 34.2, 34.7, 35.3, 36.15, 37.2 and 38.9, and render frames at 20.0 and 36.3.
**NOT heard:** the new CTA in the full mix, by ear.

## Round 7: owner notes on ep1-v6 (2026-12-15)
1. Vote card: use the English word "part" instead of "dio / dijelu".
2. "u can generate elevenlabs v4 voices": re-voice every line on ElevenLabs v4.

### Round 7 build (renders/ep1-v7.mp4 + ep1-v7-tg.mp4, 43.8 s): only the owner's notes
1. **Card copy** (`config.js → series.vote`): the kicker is now "PART 2 · VI BIRATE", the label "Imaš bolju ideju? Napiši je, možda se pojaviš u partu 2." and the follow pill "Prati za part 2". Nothing else on the card changed, and it still fits (label on 2 lines inside x 108–972).
2. **Every line is on ElevenLabs eleven_v4. Nothing is mixed with edge-tts.** I made ONE take per line with `tools/eleven-v7.mjs` (texts and tags in `assets/vo-takes/raw/prompts.json`; API speed 1.1, Davor 1.0) and checked each take with local Whisper `--free`. Doubtful lines were re-checked with Whisper large-v3 and parakeet. `tools/v7-pick.mjs` writes `assets/vo-takes/<id>.mp3` and `words.json`. The build uses `voice.provider "files"`, the owner's `voiceEq` on every line, atempo 1.18 for the narrator, 1.12 for Tarik/Haris/Mama and 1.0 for bad guy 1, squeeze thr −36, and the per-line squeeze overrides from the episode (now really applied; `tools/build.mjs` merges `line.squeeze`).
   | role | voice | tags |
   |---|---|---|
   | Tarik (in scene) | Ivan | [terrified] A ako ne vratim? · [nervous] Klijenti mama. · [nervous] Sad se tako nosi. |
   | Narrator (2nd person + CTA) | Dominik | [amused] n1 · [deadpan] n2, n6 · n3 with [disappointed] placed right before "a jedino što malo znaš" · [dry] n3b · [hopeful] n4a · [hesitant] n4b · [wry] n5 · [curious, energetic] CTA |
   | Bad guy 1 | Davor | [low, menacing] Četrnaest dana, pet hiljada maraka. · [threatening] Vratit ćeš. (speed 1.0, no atempo) |
   | Haris | Slobodan | [casual] Samo malo sa strane. · [confused] Jel to bilo... sa strane? |
   | Mama | Sara | [worried] Tarik, ko su ovi ljudi pred kućom? |
   **Retries (1 each):** n3 lost "Sad" (all 3 engines), so I moved the tag mid-line and the retry came back word-exact. h2's "bilo" was heard as "bio" (all 3 engines), so I added a "..." hesitation and the retry came back word-exact. **ElevenLabs characters:** 718 + 112 (retries) = **830**.
3. **Re-timed from the new voice.** Every cue follows the takes, and the picture and animation are the same as v6. The action gaps are unchanged: sofa break 1.7 s, pants look and insert 2.28 s, buzz 1.0 s, window 0.7 s. The rinse → exterior gap went from 0.4 to 0.3 s. Every other gap is ≤ 0.3 s.
Length: 39.0 → 43.8 s. The v4 takes are slower and more acted than the squeezed edge stand-ins, and they have almost no dead air left to cut.
Key times: b1 0.04, t1 2.79, b2 4.11, land 5.49, n1 6.79, n3 11.16, n3b 15.18, n4a 17.95, n4b 21.35, m1 24.18, t2 26.26, n5 28.01, n6 30.79, h1 32.55, h2 34.75, t3 36.52, CTA 38.81–43.21 (A lights at 39.73, B at 40.94).
**Measured:** npm run check gives 0 errors (the 2 canvas dead_stretch warnings are the same as before). The mix is −14.2 LUFS, −1.7 dBFS peak, and blackdetect is clean. Stills at 1.0, 3.3, 4.6, 5.7, 13, 16.5, 19.8, 22, 25, 27, 29.2, 32.2, 33, 35.5, 37.3, 38.4, 40, 41.2 and 43.6 show the bubbles on their lines and the card text inside its frame.
**NOT heard:** I haven't heard any of it by ear: whether Dominik and Ivan sound clearly different (both have a median pitch of ~140–150 Hz, so the difference is timbre), how strong Davor's menace is, how atempo 1.18 sounds on the narrator, or how the voices balance in the mix.

## Round 8: owner notes on ep1-v7 (2026-12-15)
1. Intro "14 dana, 5000 maraka" (bad guy 1): commando-style army general — strict, LOUD, angry.
2. Outro "šišaj zgradu za petaka": the voice says "petaka" like a form of "petak" (Friday), not "petaka" = 5 KM. Owner: if not possible, just say "5 maraka". Decision: stress can't be verified by transcription, so use "pet maraka" (card B → "Šišaj zgradu za 5 KM").

### Round 8 build (renders/ep1-v8.mp4 + ep1-v8-tg.mp4, 43.8 s): only the owner's two notes
1. **Bad guy 1's intro is now barked like a drill sergeant.** ONE new Davor take (`b1-v8`, speed 1.0, no atempo): "[shouting, angry, military drill sergeant] Četrnaest dana, pet hiljada maraka!". The raw take is −17.3 LUFS (v7 was −27.2), so it really shouts, and it is shorter (2.72 s vs 3.20 s). There is a 0.23 s breath at the comma, and the line squeeze (maxPause 0.2, keep 0.16) shortens it to 0.16 s. Whisper medium and large-v3 both heard "14 dana, 5000 maraka!", which is the right words written as digits. The build can't map digits onto the script words, so I cut the 5 word times from the signal envelope (`raw/b1-v8.json`; Whisper's own output is in `b1-v8.whisper.json`). The shakes follow the new words: 0.06 · 0.71 · 1.27 · 1.47 · 1.99 (v7: ~0.08 · 1.02 · 1.68 · 1.88 · 2.41). "Vratit ćeš." is the same take as v7. The line is levelled to −19 LUFS like every other line, so the loudness comes from the shout itself, not from extra gain.
2. **The outro now says "za pet maraka".** I re-voiced the whole CTA in ONE Dominik take (`cta-v8`, same tag [curious, energetic]): "Šta ćeš uraditi? Pozajmi još za mašinice ili šišaj zgradu za pet maraka. Pišite u komentar." I did this instead of splicing one sentence, so the tone stays the same across the whole line. Whisper medium heard "… za pet maraka" word-exact. Card B is now "Šišaj zgradu za 5 KM", with the sub-line "trimerom" (the duplicate "5 KM" is gone). B lights up on the new "šišaj" at 40.84, and A lights up at 39.55.
Picture, voiceEq, the tempo per role and every other gap are as in v7. Everything after the intro starts ~0.2 s earlier because b1 is shorter, and the film is 43.8 s, as in v7.
Key times: b1 0.04–2.51, t1 2.57, b2 3.89, n1 6.57, n3 10.94, n4a 17.73, n4b 21.13, m1 23.96, h1 32.33, h2 34.53, t3 36.30, CTA 38.59–43.23.
**ElevenLabs:** 78 + 112 = **190 characters**, 0 retries.
**Measured:** npm run check gives 0 errors (the same 2 warnings as before). The mix is −14.2 LUFS, −1.8 dBFS peak, and blackdetect is clean. Stills at 0.1/0.72/1.3/2.0/2.6 show the shake poses and the bubble, and stills at 39.0/39.7/41.0/43.5 show the card with A lit, then B lit, and the text inside the frame.
**NOT heard:** I haven't listened to either take by ear. I don't know whether the shout reads as a "general" or just angry, or whether "pet maraka" now has natural stress (Whisper only confirms the words).

## Round 9: owner notes on ep1-v8 (2026-12-15)
1. After "Sad se tako nosi." Haris replies "Ma nosi se u pičku materinu" — the outro cuts him off: NOT an abrupt cut, his voice is ducked down into the background, and the narrator breaks the 4th wall with something short ("Ahh, nećemo to.") and goes on into the CTA.
2. ~00:10 sushi flashback: the sushi driver is HAPPY; Tarik is ANGRY, jumping, and starts running a bit after them.
3. ~00:37 Tarik's arms are too long and intertwined — fix the hands/arms.
4. Haris (the client) visibly ANGRY and annoyed (after the cut).

### Round 9 build (renders/ep1-v9.mp4 + ep1-v9-tg.mp4, 46.5 s): only the owner's notes
1. **New ending beat.** Right after Tarik's "Sad se tako nosi." (gap 0.04 s), Haris snaps back: "Ma nosi se u pičku materinu." The bubble shows the line with a period. It is ONE Slobodan take `h3`, "[angry, annoyed] … materinu!", with atempo 1.12 and the voiceEq. The squeeze is loosened to maxPause 0.2 so the k-closure inside "pičku" is left alone.
   **The outro takes over on "materinu" (39.41).** Haris's voice is never cut. A new `line.fadeUnder` in tools/build.mjs glides him down by −21 dB over 0.4 s (an S-curve), and he keeps talking underneath until the line ends at 40.16. As the duck starts, the glass vote card comes in (c.cta = c.duck), so his bubble stays up behind the glass, blurred, until his line ends.
   **The narrator's aside comes 0.24 s after "materinu".** It is "Ahh, nećemo to." (Dominik `nt`, "[dry, embarrassed]", atempo 1.18), placed with a new `line.at` that starts a line on a word of an earlier line, over it. The v8 CTA take (`cta-v8`, not re-voiced) follows 0.08 s after "to." A lights up at 42.25 and B at 43.54.
   **Picture.** From "Sad se tako nosi." Haris is ANGRY: the cast's new `angry` mood (steep browF + the turned-down mouth). He turns his eyes to Tarik and leans and tilts his head towards him (lean 4). On h3 the camera whips to a new two-shot `haA` (Haris and Tarik both big). Haris is `furious` (steep brows, open shouting mouth), leans in further (lean 9, headX 10) and jabs his head on "nosi", "pičku" and "materinu". Tarik shrinks back from him, scared. The v8 window beat (the sunglasses at the glass + ZARADIO 0 KM) now plays during h3 at 38.62, with the same pull-out to the wide shot. Then the card comes in.
2. **Sushi flashback (≈ 9.4–10.8).** The driver is HAPPY: the `happy` mood (smiling eyes + the big open grin) from the hop on, with a little head tilt. From the moment Amra hops on, Tarik is FURIOUS (steep brows, an open yelling mouth). Both fists go up on new natural-length zArms (ftL/ftR, need = reach 122), shaking, and he does two angry hops (64 px, at hop + 0.06 and hop + 0.4). From away + 0.08 he runs ~270 units after the scooter (legs swinging, leaning forward, fists pumping), and the gold chain stays on his neck. Shot length and cue times are unchanged. To keep him in frame and big enough, the framing of two existing moves was nudged: fbS x 130 → 40, and fbGo cam(−90, 440, 1.35) → cam(−290, 430, 1.45), which follows his run.
3. **Arms (≈ 33–38 s, the "Sad se tako nosi." shot).** Cause: `drawArm` sets the elbow bend from `need` (the arm's length), and Tarik's trimmer arm had need 200, his free arm 150 and the bathroom arm 190. The real people2d arm is ~118, so the arms were drawn up to ~1.7× too long, and the free arm crossed his torso.
   **Fix.** `drawArm` (lib/engine2d.js) has a new `reach` option: a hand target further away is pulled in, so the arm never stretches, and the function returns the drawn hand so the prop follows it.
   **Tarik at the chair.** The trimmer arm is need = reach 122. His free arm is now his own hanging people2d arm (noR: 0, the thB zArm is off), so nothing crosses the body. After the pass he holds the trimmer by his hip (tilted −22°).
   **The pass.** Haris's head is ~260 units from Tarik, so a real arm can't reach it from where he stood. He now takes a short step in (130 units, legs swing, 0.25 s), leans over (lean −10), runs the trimmer from the brow over the crown, and steps back. The hair bits follow the new blade path.
   **The other clear case: the bathroom rinse.** The arm had been stretched ~218 units across his body to the tap. Now he bends over the sink (sit 40) and holds the trimmer sideways with the blade in the stream, with arm reach 122. The drawer reach uses the same clamp. The thumb-at-the-photo arm was only seen blurred during the tilt, so I left it.
Length: 43.8 → 46.5 s. h3 and the aside add ~2.7 s, and the v8 0.7 s window gap is gone. maxLength was raised from 45 to 47.
Key times: t3 36.30–37.89, h3 37.93–40.16 (duck from 39.41), nt 39.63–41.20, cta 41.28–45.92, film end 46.52.
**ElevenLabs:** 2 calls, 45 + 34 = **79 characters**, 0 retries. Both were word-exact on Whisper medium (`--free`); the only difference was the ASR spelling "Ah" for "Ahh". Whisper started "nećemo" 0.2 s early, inside the sigh, so I fixed it by hand from the envelope (`raw/nt.json`). Logged in `.claude/video/elevenlabs-notes.md`.
**Measured:** npm run check gives 0 errors (the same 2 canvas dead_stretch warnings). The render is −14.1 LUFS with a −1.8 dBFS peak, blackdetect is clean, and the tg encode is 46.53 s. Stills from the render at 9.7/10.5/34.0/37.0/38.2/39.6/42.4/46.3 match the QA stills. QA stills were checked at 9.0–10.82 (10 frames), 17.75/17.95/18.3/21.3/21.6/22.4, 33.3/33.55/33.8/34.0/34.2/34.5/35.2/36.5/36.8, 37.95/38.0/38.3/38.6/38.9/39.2/39.5/39.8 and 42.4/43.7/46.4.
**NOT heard:** I haven't listened to anything by ear. That includes whether −21 dB under the narrator sounds "in the background" or still competes, whether "Ahh" (a sigh of ~0.55 s after tempo) feels quick enough or reads as dry/embarrassed, and how strong Slobodan's anger is.
**Weakest shot:** the step-in for the pass. Tarik stands in front of the edge of Haris's cape for ~0.6 s, with his face close beside Haris's (33.7–34.4). It reads as a barber leaning in, but it is a new move. The wide window shot during "pičku" also shows Haris small for ~0.8 s; his anger reads mostly in the two-shot before it.

## Round 10: owner notes on ep1-v9 (2026-12-15)
1. Bubble text censored with *** (e.g. "Ma nosi se u tri p***").
2. Haris says it for real, like he's been waiting to say it (pent-up, relishing it).
3. Line becomes "Ma nosi se u tri pič…" and the outro cuts him off in the MIDDLE of "pičke", so he never actually says it but everyone understands. (Replaces the round-9 long duck under the narrator.)
4. (added mid-build) ~00:10 sushi flashback: Tarik started running BEFORE the scooter moved, and to the LEFT (away from them). Keep the scooter and all as is; only his run changes: he runs TOWARDS them, the scooter pulls away as he gets there, then he chases it in its direction.

### Round 10 build (renders/ep1-v10.mp4 + ep1-v10-tg.mp4, 46.47 s): only the owner's notes
1. **The cut.** New Slobodan take `h3-v10`: "[furious, finally letting it out] Ma nosi se u tri pičke materine!". It is ONE call, word-exact on Whisper medium (`--free`), 2.96 s, −17.8 LUFS raw. The full sentence was voiced so the delivery runs naturally, and the build cuts it with `to: 1.73` (raw-take seconds; 1.545 s after atempo 1.12) and `fade: [null, 0.05]`.
   - **Inside "pičke" (raw take):** p-closure 1.37–1.50, p-burst 1.51, "i" 1.52–1.66, "č" hiss 1.68–1.76, k-closure 1.77–1.80. So the cut keeps the full "pi" and lets ~20–30 ms of the "č" onset through under the fade.
   - **In the film:** h3 runs 37.93–39.46. "pi" starts 39.28. The fade starts at **39.41** (= c.cut = c.cta) and reaches silence at 39.46. Whisper on the cut clip hears "piti": a clipped "pi-č", the word itself never said.
   - **Removed:** r9's fadeUnder (−21 dB under-bed) and nt's `at`. nt ("Ahh, nećemo to.", the v9 take) now follows with gap 0.1 (39.56–41.13), and the v8 CTA follows 0.08 s later (41.21–45.85). Neither was re-voiced.
   - **Word fix by hand:** "pičke" start 1.32 → 1.51 from the envelope (Whisper had put it on the tail of "tri"). Its end was set to the cut (Whisper's 2.69 swallowed "materine").
2. **The hard outro moment.** HUD.vote has a new `hard` option. At 39.412 the glass slams on in 0.06 s (2 frames) and the card swipes up from y +420 (0.26 s, power4.out), so the bubble is covered by ~39.45. There is a new `cut` SFX pair: whoosh-short (peak aligned on the cut, 0.14) + thud (0.12).
3. **Bubble.** It now reads "Ma nosi se / u tri p***". It is up from the start of his line until the glass covers it.
4. **Acting.** The v9 two-shot, angry lean and furious mood are kept. The jabs were re-timed from the new take: "nosi" / "tri" / "pičke" (38.08 / 38.77 / 39.24).
5. **Sushi run (note 4).** The scooter, the cue times and the hops are unchanged.
   - Right after the 2nd hop lands (hop + 0.68 = 10.04), Tarik charges RIGHT at the scooter: +170 units, leaning in (lean +8), looking at them, fists pumping. He reaches it at ~10.36.
   - The scooter (v9 path, leaving at away + 0.1) rides off past him in front, so he is hidden behind it for ~0.15 s (10.45–10.58).
   - At away + 0.3 (10.38) he turns and chases it LEFT (−360 units by 10.84, lean −8).
   - The camera (fbS → fbGo) now starts its follow at the turn (10.38, 0.46 s) instead of at away, so it doesn't pan left while he charges right.
**ElevenLabs:** 1 call, **66 characters**, 0 retries. Logged in `.claude/video/elevenlabs-notes.md`.
**Measured:** npm run check gives 0 errors (the same 2 canvas dead_stretch warnings). The render is −14.2 LUFS with a −1.8 dBFS peak, blackdetect is clean, and the tg encode is 46.47 s (1080×1920, yuv420p, AAC 192k, faststart). QA stills: 9.3–10.8 (12 frames) and 37.95–40.2 (12 frames, including 39.38/39.41/39.43/39.45/39.48 around the cut). Render stills at 10.3/10.7/39.40/39.47 match.
Key times: t3 36.30–37.89, h3 37.93–39.46 (cut 39.41), nt 39.56–41.13, cta 41.21–45.85, film end 46.47.
**NOT heard:** I haven't listened to anything by ear. That includes how angry and pent-up the take sounds, and whether "pi-" reads as the swear to a listener.
**Weakest shot:** as in v9, the cut lands during the window wide shot (sunglasses at the glass, from 38.58), so Haris is small when he's cut off. His anger reads in the two-shot before it. A tighter version would keep the two-shot through "pi-". That is a recommendation, not built.

## Round 11: owner notes on ep1-v10 (2026-12-15)
1. 00:14 (Tarik in the broken sofa): he has 2 pairs of legs — a second pair under the sofa (behind the ČIPS bag). Remove it.
2. 00:20 (split-screen back view): dots on his hair while he's turned away, like the hair is moving (face features drawn through the back-view hair). Remove.

### Round 11 build (renders/ep1-v11.mp4 + ep1-v11-tg.mp4, 46.47 s): only the two picture glitches
1. **Two pairs of legs on the sofa.** Cause: the episode passes `noLegs: 1` for Tarik on the sofa (and Haris in the chair), but `P2.pose` never read it. So the standing people2d legs and their floor shadow were still drawn under the seat, next to the scene's own knees-up shins (#tsShins). **Fix in lib/people2d.js:** `pose` now hides `.legs` and the leg shadow (new class `lshad`) when `noLegs` is set. Because of this, every seated figure that uses sofa: "broken" in later episodes is fixed too. ep1's `holdW` shadow-strip replace was updated to the new class. The scooter riders (driver, Amra) also passed noLegs, but their shoes on the floorboard read correctly in v10, so their noLegs was dropped and they look exactly as before.
2. **Dots on the back of the hair (split-screen insert).** These were not face features: `svgBack` draws none. Cause: the back view of the curly hair is built from 10 overlapping circles over the skin-coloured head. Where three circle edges met inside the mass, anti-aliasing let tiny skin specks show through, and they flickered as the figure jittered. **Fix in lib/people2d.js:** a new `solidBack()` lays a solid hair-colour polygon (the convex hull of the circle centres) under every circle-built back hair (curly/long, shag, wild), so the back hair is one clean solid shape. The outline is unchanged. The bad guys' back views (lib/cast, the fence shot) use single paths and draw no face features, only the sunglasses' temples and the neck rolls. They were checked and left as is.
**Verified:** npm run check gives 0 errors (the same 2 warnings). The audio stream is bit-identical to v10 (same md5), and the length is the same (1394 frames). I ran a per-frame PSNR of v11 against v10. Real changes appear only at 5.1–5.67 and 10.93–14.87 (the sofa: the under-seat legs are gone), 27.7–30.6 (the group-chat shot: the blurred shoes under the sofa are gone) and 18.5–23.5 (the insert hair, ≥ 50.7 dB). 552 frames are pixel-identical. The rest (31.7–46.4) is ≥ 51 dB encoder noise, and an amplified diff at 42 s shows no structure. QA stills at 4.5–42 (25 times) were checked against v10 stills. The scooter shots (9.5/10.0/10.5) are pixel-identical.

## Round 12: owner notes on ep1-v11 (2026-12-15)
1. Outro: add one narrator line between "Ahh, nećemo to." and "Šta ćeš uraditi? …": "Moraš vratiti dug." (reminds the viewer of the stakes). The rest continues as normal.
2. (owner, extra) "5.000" looks spaced out around the dot in every occurrence (counter "DUG 5.000 KM", bubble "14 dana. 5.000 KM.", vote card, anywhere). Fix at the source so later episodes are fine.

### Round 12 build (renders/ep1-v12.mp4 + ep1-v12-tg.mp4, 47.77 s): only the two owner notes
1. **"Moraš vratiti dug."** One new Dominik take `nd`: "[firm] Moraš vratiti dug." (25 chars, 0 retries). Whisper medium (`--free`) heard it word-exact (Moraš 0.07 / vratiti 0.49 / dug 1.20), −17.8 LUFS raw, 1.84 s. Same voiceEq, narrator atempo 1.18, levelled to −19 LUFS like the others. Spliced tight: nt 39.56–41.13 (unchanged) → gap 0.10 → **nd 41.23–42.42** → gap 0.08 → cta 42.50–47.14 (the v8 CTA take, not re-voiced). Whisper on the final mix: "…to. Moraš vratiti dug. Šta ćeš uraditi? …" (dug 42.22, Šta 42.64).
   - A/B light-ups follow the cues from the shifted CTA: optA 43.47 ("Pozajmi"), optB 44.76 ("šišaj"). Film end 47.74 (was 46.45); `maxLength` raised 47 → 48.
   - **Counter pulse on "dug"** (trivial HUD change, so built): the counter above the card (DAN 1/14 · ZARADIO 0 KM) does a `barSwap` to **DUG 5.000 KM** at 42.21 (shown 42.28–43.07) and swaps back to ZARADIO 0 KM at CTA + 0.5 (43.00).
   - **Mix:** the −14 LUFS master gain is global, so one more loud line moved the whole film by ~0.08 dB. `tools/build.mjs` now prints the master gains and replays `Z.mixGains` if set; ep1 pins v11's gains, so the rendered audio is **sample-identical to v11 up to 41.17 s** (the first AAC frame that touches nd at 41.23). Final −14.2 LUFS, −1.4 dBFS peak; no black frames.
   - `tools/v7-pick.mjs` rewrote words.json from the raw Whisper JSON and dropped the r10 hand fix on h3 ("pičke" 1.51). Restored, and the picker now keeps any entry with a `note` whose take hash is unchanged.
2. **Tight "5.000".** Cause: not tabular figures (Plus Jakarta Sans digits are proportional). The font's "." (and ",") has wide sidebearings (advance 0.41 em for a small dot), so between digits it reads as a gap. Fix at the source: a digit + the separator between digits get letter-spacing −0.1 em (closes the gap after the digit and after the dot).
   - `lib/hud/hud.js`: `tight()` wraps it in `span.nd` in every counter cell (also `count()`'s tween updates, so the number animation still works) and the vote-card option texts; `.nd { letter-spacing: -0.1em }` for #hudbar / #vote / #recap.
   - `lib/engine2d.js`: the speech bubble writes lines via `bubSet()` → `<tspan letter-spacing="−6">5.</tspan>000` (BF 60 × 0.1); its width is measured after, so the bubble fits.
   - Knock-on: GSAP parses the bar's translateX(−50%) into xPercent −50 + a tiny px residual taken from the bar's width at parse time (v11 −0.031 px, now −0.133). ep1 pins x −0.031 so the ZARADIO bar at the window stays pixel-identical.
**Frame check against v11 (pre-outro, frames 0–1182 = up to the cut at 39.41):** browser stills of the v12 composition vs the same code with the r12 picture changes switched off, at 37 times from 0.5 to 39.40: identical everywhere EXCEPT where a "5.000" is on screen: **0–6.42** (bubble "14 dana. 5.000 KM." 0–2.51 + counter DUG 5.000 KM 0.12–6.42) and **11.53–15.04** (counter back on the sofa). Times, cues and audio before the outro are unchanged. Per-frame PSNR on the renders: 540/1183 frames bit-identical; the real changes are 0–6.43 (≥ 25.7 dB) and 11.57–15.0 (≥ 30.7 dB); the rest (6.5–7.4, 15.0–17.5, 31.7–39.43) is ≥ 51 dB x264 noise (rate control shifts when later frames change; the stills there are identical).
**Measured:** npm run check 0 errors (the same dead_stretch warnings). Stills checked: 1.6 / 12.5 (tight dot in counter + bubble), 41.0–47.5 (card, the DUG swap, A lit). tg: 1080×1920, yuv420p, AAC 192k, faststart, 47.77 s.
**Renders:** two `npm run render` passes: the first (before the gain pin and the x pin) had a 0.08 dB global gain shift and a 0.1 px bar shift; it was overwritten by the final one, so renders/ holds only the final ep1-v12.
**ElevenLabs:** 1 call, **25 characters**, 0 retries.
**NOT heard:** nothing listened to by ear — whether "[firm]" sits right between the dry aside and the energetic CTA, and whether the 0.1 / 0.08 s gaps feel rushed.
**Weakest:** the DUG swap lands a beat after "dug" (on the "g"); the counter is small next to the card, so the pulse may go unnoticed.

## Round 13: owner notes on ep1-v12 (2026-12-15)
1. "Šišaj zgradu za 5 KM" is weird → "Šišaj sve iz zgrade za 5 maraka" (spoken: "…ili šišaj sve iz zgrade za pet maraka."; card B text to match).

### Round 13 build (renders/ep1-v13.mp4 + ep1-v13-tg.mp4, 48.03 s): only the owner's note
1. **Spoken CTA, re-voiced whole in ONE call** (so the delivery stays even, no splice): new Dominik take `cta-v13`, "[curious, energetic] Šta ćeš uraditi? Pozajmi još za mašinice ili šišaj sve iz zgrade za pet maraka. Pišite u komentar." (119 chars, 0 retries). Same voiceEq, narrator atempo 1.18, the same per-line squeeze, levelled to −19 LUFS (raw −19.7 LUFS, 6.48 s; v8 was 6.24 s).
   - Whisper medium (`--free`): every word right ("izgrade" = "iz zgrade" run together, "pet maraka" as words) except "Tišite" for "Pišite". Large-v3 on the whole take also heard "Tišite"; large-v3 on the last 1.4 s alone heard **"Pišite u komentar."** (v8 was heard "Pisite"). Not clearly wrong, so no retry; flagged below. Parakeet is not installed on this machine.
   - Whisper split "u raditi?", so its 18 words matched the 18 script words one-to-one but one word late (Pozajmi would have lit at "uraditi"). `raw/cta-v13.json` merges "u"+"raditi?" so the picker aligns letter by letter (raw Whisper output kept as `cta-v13.whisper.json`, note in the JSON). `tools/v7-pick.mjs` PICK cta → cta-v13; words.json changed only for cta.
   - Film: nt 39.56–41.13 · nd 41.23–42.42 (both unchanged) · **cta 42.50–47.43** (v12 ended 47.14). Film end 48.03 (v12 47.74). **`maxLength` raised 48 → 49** (the build stopped at 48.03 s).
   - A/B light-ups re-timed from the new take: **optA 43.40** ("Pozajmi"; v12 43.47), **optB 44.63** ("šišaj"; v12 44.76). The DUG swap (42.21) and swap back (43.00) are unchanged. Whisper on the final mix: …dug 42.16 · Šta 42.64 · Pozajmi 43.40 · šišaj 44.59 · komentar 46.77.
2. **Card B:** "Šišaj sve iz zgrade za 5 maraka" (sub "trimerom" stays). It wraps to 2 lines inside the panel (x 118–962, no overflow). A no-break space keeps "za 5 maraka" together, so the break is "Šišaj sve iz zgrade / za 5 maraka" and never a lone "5" at the end of a line (that happened on the first try). The text has no "5.000"-style separator, so the r12 tight-digit rule has nothing to change here; it still applies everywhere else.
**Verified:** npm run check 0 errors (the same 2 dead_stretch warnings). Master gains replayed (`mixGains` unchanged): the rendered audio is **sample-identical to v12 up to 42.475 s** (the cta starts at 42.50). Video frames 0–1182 (up to the cut at 39.41) against v12: 953 bit-identical, the rest ≥ 50.8 dB (x264 noise). Mix −14.1 LUFS, −1.9 dBTP. Outro stills checked at 39.5–47.9 (DUG swap, A lit, B lit, the end). tg: 1080×1920, yuv420p, AAC 192k, faststart, 48.03 s. One render.
**ElevenLabs:** 1 call, **119 characters**, 0 retries.
**NOT heard:** nothing listened to by ear. Is the "P" of "Pišite" soft enough to hear as "T"? (2 of 3 Whisper passes heard "Tišite".)

## Round 14: owner notes on ep1-v13 (2026-12-15)
1. ~00:17 the 8. razred photo tilts: make the photo's glass CRACK as it moves, with a crack sound effect.
2. ~00:25 exterior: where the basement window and the fence overlap, the area (dark around the fence bars / the basement window) twitches before Tarik actually pops out. Owner screenshot: dark window behind the bars, the bad guys' hands above. Remove the twitch; he should come out cleanly.

### Round 14 build (renders/ep1-v14.mp4 + ep1-v14-tg.mp4, 48.03 s): only the two owner notes
1. **The photo's glass cracks as the frame swings (17.11).** There is a new cue `c.glass = c.jednom + 0.1`, so the crack lands mid-swing, just before the overshoot. The crack is drawn over the picture inside `#phClip` in 3 stages, one frame each: 17.11 the impact star (upper right, off the face, with a white chip), 17.14 six long jagged radial cracks out to the edges, 17.17 the web ring plus branches and a glint. The lines are white with a thin dark under-stroke so they read on both the blue and the skin. The frame jolts a little at the same time (±3/2 units, 0.15 s, decaying).
   - It is a reusable photo STATE in `lib/set/basement.js`: `W.SETX.posePhoto(t, { tilt, crack })` poses the tilt and the crack as a pure function of t. ep1 calls it every basement frame, so the photo stays crooked AND cracked everywhere it shows later (Haris's shots, the window shot, behind the vote card).
   - The crack markup is put into the DOM only from the crack on: it is inserted after `#photoIn` and removed again on a seek back. With the hidden paths always in the wall SVG, Chrome rasterised every basement frame from frame 0 a few levels differently (invisible, but not bit-identical), so they are now added only when needed.
   - SFX: **glass crack** `assets/sfx/dl/glass-crack.mp3` ("Hard Glass Impact" by deleted_user_3656686, https://freesound.org/people/deleted_user_3656686/sounds/418194/, **CC0**, HQ preview, 0.65 s). It plays on `glass` at vol 0.12, about 10 dB under the voice (n3b: vo −19 / fx −29 LUFS), and the repo had no glass sound. The `jednom` scrape stays.
2. **The basement-window "twitch" (exterior, 24.6–25.8).** **Cause:** the idle camera `drift()` (amplitude 0.3) adds a tiny roll (±0.075°) plus a sub-pixel sway. The house (Z 1300), the fence (Z 1150) and the grass (Z 1180) are separate parallax layers, and every frame the roll re-stepped their long horizontal edges into a 1-px staircase that crawled along them. The edges hit were the window's top and bottom, the fence rails and the grass line. This is most visible on the dark window behind the thin green bars: measured on v13, those edges hopped ±0.5–0.8 px back and forth from frame to frame while the camera was "still". It was not Tarik's layer: his clip box is empty until pop − 0.05. **Fix:** the exterior drift fades to 0 during the move to exW (`c.wave − 0.1 … + 0.25`, smoothstep). The frame is then dead still while mama asks, and the pop-in push starts from a still frame. **Check:** in snapshot frame steps 24.93–25.73, the window/bars/rails region does not change at all (the only changed pixels are the bad guys' bobbing hands above it). Tarik rises cleanly at 25.79–25.87.
**Verified:** npm run check 0 errors, 0 warnings. Stills/frame steps at 17.0–17.55 (crack stages, jolt), at 24.5–26.03 (every frame) and at 34 / 40 / 46 (the crack carried over). Video against v13: 778 of 1441 frames bit-identical. Every changed frame falls in one of four groups:
   - (a) 15.87–17.07: x264 lookahead noise ahead of the change, ≥ 54.6 dB.
   - (b) 17.13–17.60: the crack.
   - (c) 23.80–24.53: lookahead noise, ≥ 49.5 dB; then 24.57–27.67, the held exterior camera.
   - (d) 31.67–48.0: the basement shots where the cracked photo is on screen. Outside the photo, the difference is an invisible raster level (the crack paths in the wall SVG); 30.53–30.57 is encoder noise at 55.8 dB.
   Audio: `mix.wav` is sample-identical to a no-crack build except 17.14–17.79 (the glass SFX), and the rendered audio is sample-identical to v13 up to 17.118 s. After that the AAC encode differs slightly, the same as in r13 after its change. Mix −14.1 LUFS, −1.9 dBTP (mixGains replayed). tg: 1080×1920, SAR 1:1, yuv420p, AAC 192k, faststart, 48.03 s.
**Renders:** two `npm run render` passes. The first had the crack markup always in the DOM, which gave the invisible raster drift from frame 0 described above. It was overwritten, so renders/ holds only the final ep1-v14.
**ElevenLabs:** 0 calls.
**NOT checked by ear:** the glass SFX level against "razredu" was set by the meters only.

# EP2 "Investitori" (the owner-LOCKED script: episodes/ep2-SCRIPT.md)

## Ep2 round 1 build (renders/ep2-v1.mp4 + ep2-v1-tg.mp4, 43.28 s, 1080×1920, 30 fps)
**What was built:** `episodes/ep2.js` (config `episode: "ep2"`), every row of the locked script, spoken text word for word (TTS spellings "Jutjubu" / "Jutjub" for "YouTubeu" / "YouTube"; the bubbles keep the script spelling).
1. 0–1.0 s: the glass recap over the garage at night: "VI STE IZABRALI" · A card "Pozajmi još za mašinice" · the 77 % stamp slams on "izabrali". Counter DAN 1/14 · DUG 5.000 KM + the new PLAĆENO strip; DUG → 5.500 on "petsto".
2. Garage (new set `garage`: night, one steady lamp): the 3rd guy (new `CAST.BG3`: tall, skinny, long leather coat, toothpick, slide-down shades) steps out of the dark, opens his coat on "od još" (dark-red lining, 10 clippers), hands Tarik a "PRO" box on "likova".
3. Basement: Tarik unboxes the clippers behind the coffee table (hopeful), the 3rd guy sinks into the broken sofa (knees up), bad guys 1 + 2 come down the stairs (the doorway now clips them, `doorClip`). MUSIC DEAD STOP as they land: they look at him (1.2 s wide) → the 3rd guy close: shades slide down, he looks back (1.0 s) → wide: hold, all three turn to Tarik (1.0 s) → Tarik "…Investitori." terrified + tiny shrug.
5. Night (window only: moon + stars; room light unchanged): sofa + phone light on his face (people2d `glow`), eye bags grow (`bags`), 4 energy cans pop onto the table, DAN 1 → 4; then the teddy in the chair, the new clippers, its shag crossfades into a fade + line-up (`PROP.teddy({ id })`); the old ep1 trimmer flies into the bin on "spavao"; one nod at the teddy.
6. Haris in the doorway in a red cap; cap off on "ovo" (ep1's stripe); whip into the cut: two passes, hair bits, the fade swap (`LOOK.harisF`).
7. Mirror (music stop): head + eyes down to the propped mirror 0.5 s, hold, "…Brate." then 0.4 s to the camera, "Ko te ovo naučio?".
8. "YouTube." the first `cool` smirk; Haris hands over a 10 KM note: 5.500 → 5.490, PLAĆENO 0,2 %.
9. The BAKŠIŠ jar close-up: 26 coins fall in one by one (a ting every 2nd coin), DUG 5.490 → 5.464.
10. The 3-way split screen (screen-fixed panels, racing wall clocks, the phone buzzing on a stool in each): +10 KM (5.454), +10 KM (5.444); client 3 (sunglasses) "Platit ću ti sutra." and walks out, "+0 KM" red, the DUG cell shakes. The counter moves to the line between panel 1 and 2 while the split is up.
11. "Po deset maraka…": the counter swaps to TREBA 544 KM/DAN, his face drops on "pedeset".
12. The 3rd guy at the bottom of the stairs (toothpick): "Petsto. Vraćaš sedamsto." DUG 5.444 → 5.644, the PLAĆENO fill turns red and shrinks.
13. The CTA on Tarik's terrified face, the glass vote card on "Šta" (PART 3 copy exactly as the script), A lights on "Digni", B on "radi".
**Libs extended (reusable):** `lib/cast/cast.js` BG3 + LOOK.tarikZ / harisF / cl1–cl3; `lib/people2d.js` `bags` + `glow` (only for looks with `bags: 1`); `lib/set/props.js` teddyHair, clippers, can, bin, box, towel, mirror, jar, coin, note10, phone; `lib/set/basement.js` shop `"tools"`, `doorClip`, `tableItems`; `lib/set/house.js` `garage`; `lib/hud/hud.js` the "need" cell, `prog` / `progTo`, `shake`, `recap2`, and `count()` is now seek-safe (a setter object, not onUpdate). `tools/v7-pick.mjs` keeps the other episodes' words.json entries; `tools/eleven-v7.mjs` knows Adnan.
**Measured:** npm run check 0 errors (warnings: dead_stretch from the drawn world, line_unread on "+0 KM" ~1 s). Mix −14.1 LUFS, −2.1 dBTP, voice over music ≥ 21 dB. One-frame outlier scan of all 1299 frames: none. ep1 still builds: 48.032 s, mixGains replayed, its audio correlates 0.9997 with ep1-v14 and its stills match v14 at 37.5–39.5 dB PSNR (encode noise).
**ElevenLabs:** 13 calls, **687 characters**, 0 retries (log in .claude/video/elevenlabs-notes.md). Whisper medium on all, large-v3 on e2n2 + e2b3. e2n4's "Dvadeset šest maraka" word times set by hand (Whisper wrote "26").
**NOT heard / verified:** nothing listened to by ear (levels by meter only). Not checked: whether "Jutjub" sounds smug enough; Martin's "Petsto." menace; the SFX levels of the 13 coin tings and the bass hit on "sedamsto"; whether "Pišite" reads as "Tišite" again.
**Known glitch in v1 (fixed in the source after the render, not re-rendered):** the "+10 KM" pop in the split panels wrapped to two lines ("+10 / KM"); now `white-space: nowrap`.
**Weakest moments:** (1) the PLAĆENO bar: by the script's formula the paid share is 0,2 % → 1,0 % → back to 1,0 %, so the fill is a few pixels and "growth" does not read at a glance; (2) the 3rd guy on the sofa in the wide stare shots reads as tall-but-seated only in the close-up; (3) the TREBA shot (row 11) is 2.5 s on one face with a slow push.

## Ep2 round 2: owner notes on ep2-v1 (2026-12-16)
Voice rule: NO ElevenLabs until the owner says so; keep every EL take; new/changed lines = edge stand-ins, switchable per line. Notes: (1) 00:01 the recap must HIT (stamp/slam + shake) · (2) 00:02 the 3rd guy hidden by the labels; "…od još sumnjivijeg lika" (singular) · (3) 00:05 Tarik has no legs · (4) 00:09 the energy cans feel off → another prop · (5) 00:20 a hand + money frame before anything happens on "YouTube" · (6) 00:34 the 3rd guy hidden again + whispering → confident, calm, strong, firm · (7) "Investitori" disappointed, a bit shy, prolonged, slow · (8) ~00:17 the GTA twist: hair grows back in the middle, snap back, still empty; Haris "A sredina? Vrati mi kosu u sredini." / Tarik "Druže, nije ti ovo GTA." · (9) sometimes boring / missing twists · (10) ~00:30 "Za deset maraka trebaš šišati pedeset ljudi dnevno, a zadužio si se za još petsto maraka." → 3rd guy "Petsto?! Vraćaš sedamsto!" · (11) more + stronger SFX · (12) 00:05–00:08 the stare is boring: tension, angles, faster cuts.

### Ep2 round 2 build (renders/ep2-v2.mp4 + ep2-v2-tg.mp4, 50.93 s, 1080×1920, 30 fps): only the owner's notes
1. **Recap slam** (lib/hud/hud.js `recap2`): the kicker + option card come in at 1.7–1.9× and slam to 1 with an accelerating ease (impact 0.12 s), the 77 % stamp slams on "izabrali" (impact ~0.50 s); each impact shakes the whole picture (#cam) + the card (±22 / ±16 px, 0.3 s). Sound: office stamp + low boom on the first impact, stamp + punch on the 77 %.
2. **Garage reframe**: cams g0/g1/g2 lower + wider (1.5/1.6/1.75): the 3rd guy's whole head is under the counter in every garage frame (checked 1.6, 2.4, 2.6, 3.4). Narrator line now singular (edge stand-in).
3. **Tarik's legs**: in the stare he now STANDS behind the coffee table with legs (no `noLegs`, no 150 px drop); the clippers lift from his waist to his chest; the "…Investitori" close re-aimed. Legs checked in every stare frame and the later shots.
4. **Cans → coffee mugs**: new `PROP.mug(c)` (lib/set/props.js); 4 mugs (orange, blue, white, red), the 4th stacked on the 2nd, each drops in with a ceramic ting + thud.
5. **Payment**: `pay` = the end of "YouTube." (+0.06); Haris's arm + the note only appear at pay + 0.12, the note rising from his lap. No hand/note in any frame during the line (checked 26.6, 27.1, 27.2).
6. **3rd guy at the kamata**: his close puts the head at ~860 px (bubble top 420); the wide (b3w) re-aimed so his head is well under the bubble. Voice = edge stand-in (Goran −14 Hz, −6 %), "Petsto?!" then "Vraćaš sedamsto!", inner pause cut to 0.26 s.
7. **"Investitoriii…"**: edge stand-in Goran −35 % −4 Hz, no atempo: 1.45 s on screen (v1 0.84 s). Face now `disappointed` + the tiny shrug (owner's delivery note; the locked script said terrified).
8. **The GTA beat** (17.90–21.83): after the two passes the fade keeps ep1's stripe as an EMPTY gap in the middle (new `LOOK.harisF.cutPath/cutBase`, inside the fade's cap, no skin above the hair); close on his head (push 3.1→3.5): a generic game card slides up ("FRIZURA · SREDINA", key cap **E**, "VRATI KOSU · 0 KM", a fill bar), the key press (18.32), the middle grows back (18.44, 0.3 s) with sparkles + "GOTOVO ✓", Haris hopeful (eyes up) … SNAP (19.06): white flash 0.04 s up / 0.2 s down, the card glitches out in 0.16 s, record scratch + camera jolt, the gap is back, music stops. Eyes down into the mirror → "A sredina? Vrati mi kosu u sredini." (confused, new mood `confused`) → Tarik deadpan (`dead` face, half lids, no smirk) "Druže, nije ti ovo GTA." (music back) → music stops again for "…Brate. Ko te ovo naučio?" → "YouTube." stays the FIRST smirk. No GTA logo, font, colours or art.
10. **Rows 11–12 rewrite**: e2n6 = edge stand-in, new text; a heartbeat thump on "zadužio"; then e2b3. DUG 5.444 → 5.644 unchanged.
11. **SFX**: about 2–3× the v1 levels + new real sounds (assets/sfx/dl/CREDITS.md: stamp CC0, stairs CC0, game coin-up CC0, heartbeat CC BY, drone CC BY, boom CC BY, till CC BY; Openverse/Freesound). Added: recap slam, heavy stair steps, record stop + boom on the landing, heartbeat + low drone under the stare, clipper buzz through the passes, key press / coin-up / sparkle / record scratch for the GTA beat, till on the payment, louder phone buzz, coins, whooshes, +0 punch. Voice still ≥ ~5 dB over the fx in every line (the loudest: e2b3 fx −24.1 vs vo −19 LUFS; e2n1 −24.5).
12. **The stare** (3.66–8.40, 5 shots): wide (unboxing, heavy boots heard off screen, Tarik looks up) 0.88 s → LOW ANGLE on the stairs (dutch −5°→−3.5°, push in, they come down five steps and land: record stop, boom, music dead) 1.0 s → close on both pairs of sunglasses (they look at the 3rd guy) 0.95 s → the 3rd guy close (shades slide down, he looks back) 0.95 s → wide, all three turn to Tarik 0.96 s → Tarik. Heartbeat (≈64 bpm) + drone under the silence.
- **+10 KM wrap** (v1 glitch): verified on one line in the render.

**Measured:** npm run check 0 errors (3 warnings, same kind as v1: dead_stretch from the drawn world ×2, line_unread on "+0 KM"). Mix −14.1 LUFS, −1.5 dBTP; voice over music ≥ 21.2 dB. One-frame outlier scan of all 1528 frames: none. ep1 still builds: 48.032 s, its still at 35.5 s matches ep1-v14 at 37.6 dB PSNR. Length 43.28 → **50.93 s**: `maxLength` raised 49 → 51 (the GTA beat + its two lines ≈ +4.6 s, the longer stare +1.4 s, the slower "Investitoriii" +0.6 s, the longer row 11 +1.4 s).
**Gaps:** intended: the stare (3.56–8.46) and the cut + GTA fantasy (16.73–19.68). Otherwise: "YouTube." → "Raja…" 0.85 s (the payment beat, till sound), "Platit ću ti sutra." → "Za deset…" 0.5 s (v1 had the same).
**NOT heard:** nothing listened to by ear (levels by meter, words by Whisper/parakeet). Unknown by ear: whether the edge narrator (Srecko) clashes with the EL narrator (Dominik) in the same film; whether Goran −14 Hz sounds firm rather than processed; the stair-steps recording's character; whether the heartbeat + drone read as tension or as noise; the music returning for only ~2 s on Tarik's GTA line.
**Voices:** EL (unchanged takes): e2n1, e2n3, e2h1, e2h2, e2t2, e2n4, e2n5, e2c3, e2cta. EDGE stand-ins: e2n2, e2t1, e2h3 (new), e2t3 (new), e2n6, e2b3. 0 ElevenLabs calls this round.
**Weakest moments:** (1) row 11 is now a 4.5 s single shot on Tarik's face under the long narrator line (36.1–40.3), the deadest stretch; (2) the edge stand-in voices next to the EL voices (most obvious on the narrator: e2n2 and e2n6 sound like a different man); (3) 50.9 s is over the ≤ 50 s target.

## Ep2 round 3: owner notes on ep2-v2 (2026-12-16)
Voice rule unchanged (NO ElevenLabs; every voice exactly as v2). Notes: (1) 00:17–00:19 remove the "random" progress bar in the GTA beat · (2) same beat: the speaker looks at the bottom-left corner while talking about the middle · (3) 00:04 the two bad guys come out of the WALL (top + right), not the door · (4) 00:07 the shades drop and THEN the eyes move: eyes already there, only the shades drop; the stare is too long, getting boring · (5) 00:07 the 3rd guy's pose (standing stiff in front of the sofa) → clearly seated, cool · (6) 00:11 Tarik has no legs on the sofa; check every shot for missing/extra legs.

### Ep2 round 3 build (renders/ep2-v3.mp4 + ep2-v3-tg.mp4, 50.20 s, 1080×1920, 30 fps): only the owner's notes
1. **Game card removed**: the whole dark card (key "E", "VRATI KOSU · 0 KM", the fill bar) and its key-press sound are gone (read the owner's "progress bar" as that card). The beat stays: purple tint, the middle grows back with sparkles + coin-up + "GOTOVO ✓", then the snap (flash, scratch, gap back).
2. **Gaze**: from the snap through "A sredina? Vrati mi kosu u sredini." Haris's eyes stay UP on the middle of his own head (confused); on Tarik's GTA line he looks at Tarik; only for "…Brate." do head + eyes go down into the mirror (0.5 s, now on screen in the mirror shot), hold, then to the camera.
3. **Door**: the doorway clip was a fixed box on the figures' plane (Z 1062) while the door is on the wall (Z 1130), so with the low angle / closer cameras the opening and the clip drifted apart → heads + shoulders over the wall. Now `W.SETX.poseDoorClip(C0)` (lib/set/basement.js) projects the opening onto the figures' plane every frame (seek-safe, dutch angle safe). On the upper steps you see legs first, then they walk down inside the opening; nothing shows over the wall in any stare frame (checked 3.9–7.3).
4. **Stare shortened 4.74 → 4.03 s** (e2t1 gap 4.9 → 4.19): the close on both pairs of sunglasses is cut; they turn their heads to the 3rd guy at the end of the low angle (landing at +0.62). Shots: wide 0.88 · low angle 1.2 · 3rd guy close 1.0 · wide 0.95 → Tarik. The 3rd guy's pupils are on the two from the start (behind the shades); only the shades slide down (0.28 s).
5. **3rd guy seated** (lib/cast/cast.js BG3: arms no longer inside the coat group so the seated coat fold never squashes them; new `coat` length + `needL/needR` arm length): slouched in the broken middle, leaning, right arm along the backrest, left hand on his crossed knee, the coat ends at the lap, legs crossed (left knee up, shin to the floor; right leg over it, shin hanging out, pointed shoes), toothpick, still sinking.
6. **Legs**: Tarik on the sofa at night now has his own seated legs (knees under the phone, shins, shoes in front of the seat). Checked every full-body shot (garage, stare, night, teddy, doorway, the cut, payment, split panels, TREBA, kamata, CTA): no missing or extra legs. Source note: `noLegs` / BG3 `sit` hide the legs by design and the scene must draw shins; ep2 had forgotten them for Tarik.

**Measured:** npm run check 0 errors (same 3 warnings as v2). Mix −14.1 LUFS, −1.5 dBTP, voice over music ≥ 21.2 dB. 0 ElevenLabs calls. One-frame scan (1506 frames): one flag at 39.57 s = the existing whip into the kamata shot (whip-out right past him, whip-in from the left; same in v2), not a glitch from this round. ep1 still builds: 48.032 s, stills at 8 s / 35.5 s match ep1-v14 at 41.8 / 41.1 dB PSNR. Length 50.93 → **50.20 s**.
**NOT heard:** nothing listened to by ear. The audio only lost the key-press and moved the stare sounds 0.7 s earlier.
**Weakest moments:** (1) the 3rd guy's crossed legs are stick-straight tubes, readable but stiff in the close; (2) the whip into the kamata shot bows (right, then back from the left); (3) still 50.2 s (> 50 s target) and row 11 is still one long face shot.

## Ep2 round 4: owner notes on ep2-v3 (2026-12-16)
Voice rule unchanged (NO ElevenLabs; every voice exactly as v3). Notes: (1) 00:03 the 3rd guy's coat bugs: the clippers show before the coat opens and still after it closes · (2) 00:19 the GTA beat: remove the hair filling the middle ("not connected at all… we can have the GOTOVO") · (3) 00:04 the step sound hits only once: at least 3 steps on the stairs · (4) 00:07 the light bulb breaks/explodes from the tension while Tarik says his line.

### Ep2 round 4 build (renders/ep2-v4.mp4 + ep2-v4-tg.mp4, 49.80 s, 1080×1920, 30 fps): only the owner's notes
1. **Coat** (lib/cast/cast.js BG3): the lining + clippers are clipped (per-figure `<clipPath id="<id>Lc">`) to the open gap between the centre line and each flap's inner edge, posed from the same `open` value as the flaps (seek-safe), hidden below open 0.02. In the garage the coat now closes fully as he hands the box over (v3 stayed 45 % open). Frame-stepped 2.48–3.62: clean closed → slit → open → closing → closed.
2. **GTA beat**: the growth, sparkles, purple tint, white flash and the glitch are gone; Haris's middle is EMPTY on every frame. Tarik finishes → "GOTOVO ✓" pops (game coin-up) → Haris looks up at the middle, hopeful → record scratch + music stop as he realises (GOTOVO fades) → "A sredina? Vrati mi kosu u sredini." (eyes up) → "Druže, nije ti ovo GTA." (looks at Tarik). e2h3 gap 2.95 → 2.55 s.
3. **Steps**: the one long stairs recording (only one loud hit before the landing) → four single boots (assets/sfx/dl/step-a…d.wav, cut from the CC0 recording, two pitched down; CREDITS.md), each on the lead guy's foot-down (c.st1–st4, 0.212 s apart), levels 0.7–1.0, tails cut at 0.24 s; the 5th foot-down is the landing (record stop + boom). The old unsynced quiet thud list is gone.
4. **Bulb** (lib/set/basement.js `W.SETX.poseBulb(t, { state: "ok" | "breaks" | "broken", at })`, ep1 untouched = "ok"): on "…Investitoriii" (c.pop = line start + 0.62) a short fizz, then the glass pops (glass-crack.mp3): a small burst at the glass, 7 shards + 6 sparks fly and fall, the bulb swings hard and settles; ONE light dip (black 35 %, 0.05 s in, 0.35 s out, under the bubbles), then the room is as lit as before. Tarik's "Investitori" shot is reframed wider (k 1.6, head low, the bulb at the top; the close was k 2.6) so the bulb is on screen for the line; small flinch, eyes up. From the pop on the bulb is a jagged stump with a dead filament in every later basement frame.
- **ep3+: pass the bulb state "broken"** (`W.SETX.poseBulb(t, { state: "broken" })`) or fix it in-story.
**Measured:** npm run check 0 errors (same 3 warnings as v3). Mix −14.0 LUFS, −1.6 dBTP; voice over music ≥ 21.2 dB; fx under "…Investitori" −22.8 LUFS (vo −19). 0 ElevenLabs calls; every voice as v3. One-frame outlier scan (1494 frames): none. ep1 still builds: 48.032 s, its still at 35.5 s matches ep1-v14 at 38.1 dB PSNR. Length 50.20 → **49.80 s**.
**NOT heard:** nothing listened to by ear (levels by meter). Unknown: whether glass-crack.mp3 (the ep1 photo crack) reads as a bulb popping; the step samples' character.
**Weakest moments:** (1) the bulb is small in the "Investitori" shot (~50 px, top of frame) and that shot is now a medium (k 1.6) instead of the face close; (2) the realisation beat (GOTOVO → record scratch) has no new visual event besides his eyes; (3) row 11 is still one long face shot.


## Ep2 round 5: owner notes on ep2-v4 (2026-12-16)
Voice rule unchanged (NO ElevenLabs; every voice as v4 except the one changed line). Notes: (1) the bulb must break DURING THE STARE ("when they are watching between"), not on "Investitori" · (2) 00:09 a glitched frame: a 2nd Tarik (the night sofa + phone) and dark strips at the left edge of the "…Investitori." shot · (3) 00:23 Haris looks at the bottom-left while talking: he should look at Tarik · (4) "…Brate. Ko te ovo naučio?" → **"Gdje si učio šišat?"** (he just complained: a question, not praise); Tarik still answers "YouTube.".

### Ep2 round 5 build (renders/ep2-v5.mp4 (rendered twice: the first pass showed the bubble / split overlaps, fixed, re-rendered over it) + ep2-v5-tg.mp4, 49.57 s, 1080×1920, 30 fps): only the owner's notes
1. **Bulb in the stare**: `c.pop = wide2 + 0.12`, in the last wide while bad guys 1 + 2 and the 3rd guy still look at each other; the turn to Tarik now starts right after it (wide2 + 0.3, was + 0.22). Same pop as v4 (fizz, glass pop, shards + sparks, swing, ONE dip, stays broken). The wide (`w2`) sits 30 px higher so the bulb is in the upper frame, not at the edge. Tarik's flinch plays only inside the pop's 0.5 s. **"…Investitori." is back to the v3 close** (`tk: face(TK.x, …, 2.6, 760)`, was k 1.6 wide).
2. **The glitch**: cause = the night scene's layers switched on 0.2 s BEFORE the cut (`sofaN` / `winNight` from `c.night − 0.2`), so the last 6 frames of the "Investitori" shot (9.18–9.38) showed the sofa-Tarik with the phone, his shins and the night window (v4's wider k 1.6 framing put the sofa in view; v3's close had hidden it). Fixed at the source: every scene's people/props now switch on exactly at the cut into their shot (night, teddy, standing barber, shop, tools, Haris in the door / in the chair, the 3rd guy on the stairs). Frame-stepping every cut then found three bubbles outliving their shot by 1–4 frames ("Popravi ovo." over the chair shot, the Haris question over Tarik, "Petsto?!" over Tarik): each bubble now ends before the next cut. The split-screen exit used to reveal the jar shot under the sliding panels before the whip to TREBA; now the TREBA shot is already underneath (no whip; Tarik's "hopeful" face from the panel exit).
3. **Haris's gaze**: after Tarik's GTA line the music stops, head + eyes go down into the mirror (0.45 s), hold, then head + eyes turn to TARIK (his right, as on the GTA line) 0.34 s before he asks, and stay on him for the whole question. Other Haris lines checked, NOT changed: "A sredina? …" (eyes up at his own empty middle, as built in r3 on the owner's note); "Popravi ovo." in the doorway has his pupils slightly to screen-RIGHT (look +4), while Tarik stands to his left: recommended fix = look −6 (one value in `hd`), not built.
4. **"Gdje si učio šišat?"**: edge stand-in `assets/vo-takes/edge/e2h2.mp3` (hr-HR-SreckoNeural +4 % −18 Hz, ×1.12, the same as e2h3), `voice.map.e2h2`; the EL take e2h2.mp3 (old text) is kept on disk. Whisper (free, --whole) heard "Gdje si učio šišat?". Gap 0.2 → 1.0 s (the mirror look now sits before the line). Face: new mood `suspicious` (lib/cast/cast.js: half lids, one brow up, flat mouth). Bubble "Gdje si učio šišat?".
**Measured:** npm run check 0 errors, 0 warnings. Mix −14.0 LUFS, −1.5 dBTP; voice over music ≥ 20.7 dB. 0 ElevenLabs calls. One-frame outlier scan (1487 frames): none. Every cut frame-stepped (12 frames around each of 22 cuts; looked at for two scenes / duplicate people / strips): clean after the bubble + split fixes. ep1 still builds: 48.032 s, its still at 35.5 s matches ep1-v14 at 41.1 dB PSNR. Length 49.80 → **49.57 s**.
**NOT heard:** nothing listened to by ear. Unknown: the new Haris stand-in next to Haris's EL take on "Popravi ovo." (different voice in one scene).
**Weakest moments:** (1) the bulb is still small in the wide (~40 px at the top); (2) Haris's new line is an edge voice right after his EL line, the most obvious stand-in mix; (3) row 11 is still one long face shot.

## Ep2 round 6: owner notes on ep2-v5 (2026-12-16)
Voice rule unchanged (NO ElevenLabs; every voice as v5 except the one changed delivery). Notes: (1) 00:01 the 77 % stamp is on screen first, then animates and stamps: hidden until it stamps · (2) 00:07 the punch-in on "Investitori" is the weakest scene: stay on the wide, said FAST and disappointed, move on · (3) 00:23 the eyes drop to the bottom-left AGAIN (raised 3×): remove the mirror look-down entirely, he asks "Gdje si učio šišat?" looking at Tarik; check every character's gaze in every shot · (4) the "Gdje si učio šišat?" bubble is too high: lower, readable.

### Ep2 round 6 build (renders/ep2-v6.mp4 + ep2-v6-tg.mp4, 47.97 s, 1080×1920, 30 fps): only the owner's notes
1. **Stamp** (lib/hud/hud.js `recap2`, ep2 only): `#recap2 .st span` is `opacity: 0` in CSS + `tl.set(opacity 0)` at 0; on "izabrali" (0.356) it is set to 1 in ONE frame at 2.8× and slams to rest in 0.14 s. Frame-stepped 0–1.5 s: nothing of the stamp before 0.367. The other recap pieces (kicker, card) only exist from the slam at 0.
2. **"Investitori" on the wide**: the `tk` close-up and its punch sound are gone; the stare wide (`w2`) holds from the bulb through the line to the whip into the night. New edge stand-in `assets/vo-takes/edge/e2t1f.mp3` (bs-BA-GoranNeural +0 % −6 Hz, ×1.12 = 0.80 s; the r2 slow 1.45 s take `edge/e2t1.mp3` stays on disk), `voice.map.e2t1 = "edge/e2t1f"`. Gap 4.19 → 4.02 (the line starts as the turn ends). He looks at the two who came in (look +7, up), tiny shrug; the 3rd guy on the sofa now looks right/up at Tarik when they turn (was right/down).
3. **No look-down**: the mirror look-down / hold / turn (`c.toT`, the eyes-down lerp) is deleted. The cut back to Haris is 0.12 s before the line, e2h2 gap 1.0 → 0.2; from the first frame he is `suspicious`, head + eyes on Tarik (look +9, lookY 0). Saved ~0.8 s. No eyes-down / look-down helper exists in lib/; ep2 had only this one. **Gaze audit, every shot** (fixed where nobody was looked at): Haris in the doorway looked screen-right (away from Tarik) → look −6; Tarik's "YouTube." looked right, away from Haris → at Haris (look −6); Tarik's face drop on TREBA had eyes going down → eyes stay on the camera (mood + face drop kept). Kept: "A sredina?" eyes up at his own empty middle (r3 owner note), Tarik on the sofa at night eyes on his phone, at the teddy while practising, at the head while cutting.
4. **Bubble**: "Gdje si učio šišat?" top 230 → 700: just above Haris's head, mid-frame, clear of the photo and faces (HUD is off in this shot).
- Script doc (episodes/ep2-SCRIPT.md) updated: row 2 singular, row 3 bulb, row 4 fast on the wide, GTA beat rows 6a–6c, row 7 without the look-down, rows 11–12 as built in r2.

**Measured:** npm run check 0 errors (warnings: the drawn world's dead_stretch ×2, line_unread "+0 KM", a lint `negative_z_index` on `.sweep` from the shared index.html). Mix −14.1 LUFS, −1.4 dBFS peak. 0 ElevenLabs calls. One-frame outlier scan (1439 frames): none. Frame-stepped ±2 frames around 26 cuts: no two-scene frames, no bubble over the next shot. ep1 still builds: 48.032 s (unchanged). Length 49.57 → **47.97 s**.
**NOT heard:** nothing listened to by ear; whether the edge "Investitori." reads as disappointed (edge has no emotion control; the falling period is all it has).
**Weakest moments:** (1) on the wide Tarik is small (~100 px head), so the disappointed face reads less than the bubble; (2) the edge stand-ins next to EL voices; (3) row 11 is still one long face shot.

## Ep2 round 7: owner notes on ep2-v6 (2026-12-16)
"Don't change anything else." Voice rule unchanged (NO ElevenLabs). Notes: (1) 00:08 "Investitori": Tarik SCARED, head + eyes at the camera; the 3rd guy changes his arm position on the last frames of the scene: keep his pose · (2) 00:38 the "Petsto?! Vraćaš 700!" bubble touches the PLAĆENO bar: slightly lower · (3) "GTA" spoken the Bosnian way, "getea" · (4) 00:25 Haris pays with a slightly ANNOYED face, no smile (face only) · (5) 00:31 client 3's mouth moves while "Platit ću ti sutra." plays.

### Ep2 round 7 build (renders/ep2-v7.mp4 + ep2-v7-tg.mp4, 47.47 s, 1080×1920, 30 fps): only the owner's notes
1. **"…Investitori."** (tarK from c.tk − 0.05): mood `scared` (wide eyes, brows up, pressed mouth), look 0 / lookY 0 (at the camera), wide 1.1; the tiny shrug, sweat, timing and the wide shot unchanged. **The 3rd guy's arm**: cause = his sink into the sofa ran until c.night, so the backrest hand (handR, compensated for the sink) drifted past the arm length (needR 182) and the elbow snapped straight at 8.30 s (v6 frames 249–255). The arm now uses the sink of c.night − 0.3: bent, the same pose to the last frame (frame-stepped 8.27–8.47).
2. **Bubble** "Petsto?! Vraćaš 700!": top 420 → 450 (~38 px clear of the PLAĆENO card). 460 was tried: the tail then pokes into his hair on the wide (b3w); at 450 the tail tip sits on his hair line as in v6.
3. **"getea"**: new edge stand-in `assets/vo-takes/edge/e2t3g.mp3` (bs-BA-GoranNeural +0 % +0 Hz, ×1.12, text "Druže nije ti ovo getea."), `voice.map.e2t3 = "edge/e2t3g"`; the r2 "Dži Ti Ej" take `edge/e2t3.mp3` stays on disk. Bubble keeps "GTA" (like "YouTube" → "Jutjub"). Free Whisper heard "Druže nije ti ovo geteja". The take is shorter (edge ran "Druže nije" without the r2 take's pause): e2t3 1.91 → 1.42 s, so everything after it is **0.49 s earlier** (cues from the voice; all gaps unchanged). Length 47.97 → **47.47 s**.
4. **Haris pays**: new mood `annoyed` (lib/cast/cast.js: half lids, brows pulled down, flat mouth) from c.pay instead of `smile`; gaze, arm, note, timing unchanged.
5. **Client 3 talks**: `talk` (people2d's mouth opening) on panel 3's client only, during e2c3: one 0.12 s open/close flap per vowel, from the line's own character times (seek-safe). Nothing else in the series moves its mouth.
**Measured:** npm run check 0 errors (warnings as v6: dead_stretch, line_unread "+0 KM", the lint warning). Mix −14.1 LUFS, −1.9 dBTP. 0 ElevenLabs calls. One-frame outlier scan (1424 frames): none. ep1 still builds (48.032 s; its still at 35.5 s matches ep1-v14 at 41.1 dB PSNR); config left on ep2.
**v6 comparison:** 0–19.9 s: every video frame ≥ 45 dB PSNR vs ep2-v6 except 7.50–8.50 (note 1, 30–41 dB); voice / fx / music stems bit-identical (≥ 137 dB SNR). 19.9–21.3: the new GTA take, and Tarik's slow push-in ends 0.49 s sooner. After 21.3 (v7 t vs v6 t + 0.49): voice + fx stems identical (≥ 147 dB SNR); exact-time stills: the jar 24.6–27.6 identical (inf dB), others 29–38 dB = only the idle motions (bob, blink, drift, wall clocks), which run on absolute time and so sit at another phase (checked side by side); 23.6–24.1 = note 4, 37.1–38.6 (20.7 dB) = note 2's bubble; the vote card 42.6–47.1 ≥ 53 dB. The music bed stays on its absolute grid (not shifted); its dead stops, ducking and end fade moved with the voice.
**NOT heard:** nothing listened to by ear; whether "getea" sounds natural from Goran (Whisper hears "geteja").
**Weakest moments:** (1) the "getea" take runs "Druže nije…" without the little pause the old take had (it's what edge gave); (2) client 3 is the only moving mouth in the series (owner asked); (3) on the wide Tarik is still small, so the scared face reads less than the bubble.

## Ep2 round 8: owner notes on ep2-v7 (2026-12-16)
"its good, generate voices where they are missing" = v7 approved; ElevenLabs for exactly the 7 lines on edge stand-ins. Nothing else changes.

### Ep2 round 8 build (renders/ep2-v8.mp4 + ep2-v8-tg.mp4, 49.67 s, 1080×1920, 30 fps): only the voices
1. **7 ElevenLabs eleven_v4 takes, one call each, 0 retries, 371 characters** (tools/eleven-v7.mjs; prompts in assets/vo-takes/raw/prompts.json; logged in .claude/video/elevenlabs-notes.md): e2n2-v8 Dominik `[amused]` (62) · e2t1-v8 Ivan `[disappointed] Investitori.` (27) · e2h3 Slobodan `[confused, demanding]` (57) · e2t3 Ivan `[deadpan, firm] Druže nije ti ovo getea.` (40) · e2h2-v8 Slobodan `[suspicious, annoyed]` (41) · e2n6-v8 Dominik `[dry]` (95) · e2b3-v8 Martin `[firm, confident, deep] Petsto?! Vraćaš sedamsto!` speed 1.0 (49).
2. **Checks:** free Whisper medium heard every take right (digits "500", "10", "50", "700"; "kosu" split "ko su"; e2t3's "getea" written "GTA!"); large-v3 on e2t3 and e2h3: word-exact ("Druže, nije ti ovo getea.", "A sredina? Vrati mi kosu u sredini!"). **The 3rd guy is NOT whispering:** spectrogram shows clear harmonics on every vowel (the v1 take was noise only), raw −20.3 LUFS (v1 −25.1), 37 % of loud frames voiced (v1 8 %); "Petsto?!" rises (f0 ~260 Hz), "Vraćaš / sedamsto" lower and flat.
3. **Wiring:** tools/v7-pick.mjs PICK + `e2n2/e2t1/e2h2/e2n6/e2b3: "<id>-v8"` (e2h3 / e2t3 = new ids); `voice.map` in episodes/ep2.js is now `{}` (the old map is in a comment: the edge stand-ins stay on disk in assets/vo-takes/edge/, the v1 EL takes in raw/). words.json hand fixes (raw Whisper jsons untouched): e2b3 Vraćaš 1.16→1.00 / sedamsto 1.47→1.56 (Whisper stretched "500" over the pause), e2n6 trebaš 1.22→1.12, e2n2 od 2.00→1.92 / lika 3.38→3.30 (3-band envelope). e2t1 `from: 0.38`: the take opens with a 0.35 s unvoiced sigh before "Investitori", skipped so the word stays quick (0.94 s in the film; stand-in 0.80).
4. **Timing:** all gaps unchanged, cues from the new words. New line lengths: e2n2 2.46→3.02, e2t1 0.80→0.94, e2h3 2.03→2.22, e2t3 1.42→1.78, e2h2 1.12→1.57, e2n6 4.53→4.90, e2b3 2.00→2.13 s. Everything after e2n2 slides later (e2t1 +0.56 s, the GTA beat +0.70, the jar +1.71, e2b3 +2.07, the CTA +2.20 s); the stare between e2n2 and e2t1 is the same length (cues hang off e2n2's end). Length 47.47 → **49.67 s** (maxLength 51 not raised). Levels: every line at −19 LUFS (build gains +0.4 to +4.8 dB on the new takes).
**Measured:** npm run check 0 errors (warnings as v7: 2× dead_stretch, line_unread "+0 KM"). Mix −14.0 LUFS, −1.9 dBTP. One-frame outlier scan (1490 frames): none. Stills at each new line (2.6, 3.9, 8.6, 19.8, 21.9, 23.8, 33.2, 36.5, 40.4, 41.2 s): bubbles, box hand-over, client-3 panel, debt swap in place. Free Whisper on the final mix heard all 15 lines (only "lika" as "liga"; large-v3 on that stretch: "…od još sumnjivijeg lika."). ep1 still builds (48.032 s); config left on ep2.
**NOT heard:** nothing listened to by ear. Possibly doubtful: "Petsto?!" is exclaimed rather than calm (the "?!" in the text); "Investitori" is disappointed but not audibly scared.

## Ep2 round 9: owner notes on ep2-v8 (2026-12-16)
"go generate" for exactly 3 re-voiced lines (one take each, ≤ 1 retry). (1) Row 12, the 3rd guy: voice not deep enough and sounds surprised; must be calm, strong, deep, mocking ("pff… petsto"), not slow, no smiling/laughing. (2) Row 4 "Investitori" (00:08): came out proud and fast; must be disappointed, pitch going down, slower. (3) Row 9 (00:27): the narrator said "radja", not "raja". Vote options, CTA and picture unchanged.

### Ep2 round 9 build (renders/ep2-v9.mp4 + ep2-v9-tg.mp4, 50.07 s film / 50.10 s file, 1080×1920, 30 fps): only the three voices
1. **The 3rd guy, new voice Jusuf `mP6GNwIkel9neaN9zZIg`** (hr, middle-aged, "Calm, Narrative"): voice list read for free; previews measured with an autocorrelation f0: Jusuf median 104 Hz (p10 81) vs Martin 116 (p10 106); Davor (103) is cast, every other BCS male higher. No pitch shift. Take e2b3-v9 `[calm, deep, mocking, dismissive] Petsto? Vraćaš sedamsto.` (speed 1.1, no atempo): voiced, word-exact (large-v3 "500 vraćaš 700."), falls to ~80 Hz with creak on "sedamsto" (r8 Martin take: median 244 Hz, exclaimed). Cut at 2.31 s (`to`, 50 ms fade) before a short breathy puff; the 0.38 s pause after "Petsto?" squeezed to 0.26. Bubble now "Petsto? / Vraćaš 700." (no "?!"). Line 2.13 → 2.09 s.
2. **"…Investitori."** take e2t1-v9 Ivan `[disappointed, resigned] Investiitori...` at API speed 1.0 (build tempo 1.12 as before): no leading sigh (r8's `from: 0.38` removed), f0 falls 144 → 80 Hz across the word, trailing off. 0.94 → 1.30 s in the film. Bubble and Tarik's scared face unchanged.
3. **"raja"**: the first try `[warm] Raja, iz komentara …` still said "Rađa" (zoomed spectrogram: the same d-closure + release burst before the j as the v1 take). Retry (the one allowed) `[warm] A raja iz komentara ostavila bakšiš. Dvadeset šest maraka.` (lowercase, mid-sentence, like ep1's "Pozvo si raju"): smooth j glide, no closure. Whisper medium and large-v3 write "rađa" on all three takes (transcriber bias), so the spectrogram decided. The line now opens with "A" (text in ep2.js `say`/`speak`; cue `coin0` on "raja"). 3.29 s (v1 3.18).
4. **Wiring:** tools/v7-pick.mjs PICK `e2t1: "e2t1-v9", e2b3: "e2b3-v9", e2n4: "e2n4-v9-r"`; tools/eleven-v7.mjs knows `jusuf`; prompts in assets/vo-takes/raw/prompts.json. Old takes stay in raw/. words.json hand fixes with `note` (raw Whisper jsons untouched): e2b3 (Petsto 0.08, Vraćaš 1.06, sedamsto 1.66: Whisper stretched "500" over the pause), e2n4 (all words from the envelope; Whisper wrote "26").
5. **Timing:** gaps unchanged, cues from the words. Everything after e2t1 is +0.36 s later, after e2n4 +0.47, after e2b3 +0.42 s. Length 49.67 → **50.07 s** (maxLength 51 not raised).
**Measured:** 4 ElevenLabs calls, 227 characters (58 + 40 + 64 + retry 65), logged in .claude/video/elevenlabs-notes.md. npm run check 0 errors (3 warnings as v8: 2× dead_stretch, line_unread "+0 KM"). Mix −14.1 LUFS, −1.8 dBTP. One-frame outlier scan (1503 frames): none. Stills at 8.3, 9.2, 27.2, 39.8, 41.2 s: the Investitori bubble on the wide, the jar, the "Petsto? / Vraćaš 700." bubble clear of the PLAĆENO card. Free Whisper on the final mix heard all 15 lines ("Arađa" for "A raja", "liga" for "lika" as in v8). ep1 still builds (48.032 s); config left on ep2.
**NOT heard:** nothing listened to by ear. Doubts: "Petsto?" still rises (108 → 175 Hz) because of the "?" (mocking question, much lower than r8's 260 Hz); "A raja" adds a word the owner did not ask for (needed to get rid of the d); "Investitori" is now voiced disappointed while the face stays scared (r7 owner note, picture not changed).

## Ep2 round 10: owner notes on ep2-v9 (2026-12-16)
"Don't change anything else." (1) "Investitori" (00:08): Tarik's face DISAPPOINTED (matching the falling voice), not scared · (2) 00:19 move the text bubble down a bit more · (3) still "radja": reword row 9 to "Ljudi iz komentara su ostavili bakšiš. Dvadeset šest maraka." (owner approved ElevenLabs for this one line).

### Ep2 round 10 build (renders/ep2-v10.mp4 + ep2-v10-tg.mp4, 50.06 s film / 50.07 s file, 1080×1920, 30 fps): only the owner's notes
1. **"…Investitori."**: mood `scared` → `disappointed` (heavy lids, worried brows, mouth turned down; the existing cast mood), the scared `wide: 1.1` eyes dropped; look 0 / lookY 0 (at the camera), the shrug, sweat, wide shot and timing unchanged.
2. **00:19 bubble** = Haris's "A sredina? / Vrati mi kosu u sredini." (18.81–21.03): top 230 → 330 (100 px lower). Still above his head, the tail on him, clear of the 8. RAZRED photo's face and no HUD in that shot.
3. **Row 9**: one ElevenLabs call, Dominik `[warm] Ljudi iz komentara su ostavili bakšiš. Dvadeset šest maraka.` (67 chars, 0 retries; prompts.json id e2n4-v10, PICK `e2n4: "e2n4-v10"`; old takes stay in raw/). Free Whisper medium word-exact ("26" as digits): words.json hand fix with `note` (bakšiš 1.66, Dvadeset 2.48, šest 3.05, maraka 3.50 from the envelope + sibilant band). Text in ep2.js `say`/`speak`; cue `coin0` now on "Ljudi" (the first word, as "raja" was), `coin1` still on "maraka": the 26 coins land through "Dvadeset šest maraka". Same tempo 1.18, voiceEq, −19 LUFS, squeeze. Line 3.29 → 3.28 s; everything after it 0.01 s earlier. Length 50.07 → **50.06 s**.
**Measured:** npm run check 0 errors (3 warnings as v9: 2× dead_stretch… / line_unread "+0 KM"). Mix −14.1 LUFS, −1.9 dBTP (file −14.2 / −1.7 dBFS). One-frame outlier scan (1502 frames): none. Stills at 8.3, 8.9, 9.35 (disappointed face at the camera), 18.9, 19.5, 20.5, 21.0 (bubble lower, tail on Haris), 26.8, 28.5, 29.9 (jar + coins). Free Whisper on the final mix: "Ljudi iz komentara su ostavili bakšiš, 26 maraka." ep1 still builds (48.032 s); config left on ep2.
**NOT heard:** nothing listened to by ear.

## Ep2 round 11: owner note on ep2-v10 (2026-12-16)
"Platit ću ti sutra." (client 3, the split-screen timelapse, ~00:31): Adnan sounds "like he's talking from the bathroom with lots of echo". Re-voice it with another voice. Owner approved ElevenLabs for this one line. Nothing else changes.

### Ep2 round 11 build (renders/ep2-v11.mp4 + ep2-v11-tg.mp4, 50.10 s film / 50.13 s file, 1080×1920, 30 fps): only the owner's note
1. **New voice Marko "Conversational, Detached" `peXmQaCErbfrWCM5FqjH`** (hr, young, casual). This is NOT the echoey Marko `ocaele7kOTNS1wQzhbSM`. The voice list was read for free. The free previews of uncast young/casual BCS males were measured for decay after phrase ends (−10 → −35 dB below peak): Marko 37 ms with a −66 dB noise floor (dry studio), Mihael 140 ms, Adnan 252 ms. One call, 0 retries, 48 characters: e2c3-v11 `[casual, cheeky, dismissive] Platit ću ti sutra.` (speed 1.1, as the other client lines). tools/eleven-v7.mjs now knows `markoc`. The prompt is in raw/prompts.json, and the pick is in tools/v7-pick.mjs (`e2c3: "e2c3-v11"`). Adnan's take stays in raw/e2c3.mp3. `voice.map` stays `{}` (it only routes edge stand-ins).
2. **Checks:** free Whisper medium heard the take word-exact ("Platit ću ti sutra!"), and the final mix at 32.7–34.3 s word-exact too. Tail: after "sutra" the take falls −30 → −60 dB in ~0.15 s. Adnan's take sat on a −21…−30 dB plateau for ~0.3 s before decaying.
3. **Timing:** same role tempo (1.12), voiceEq and −19 LUFS. The line is now 32.93–33.94 in the film (1.01 s; Whisper words taken as they are, no hand fix). The mouth flaps come from the line's own character times, so they follow the new take: frames at 33.2 and 33.6 s show the mouth open. Only what comes after the line moves, by ~0.04 s. Length 50.06 → **50.10 s**.
**Measured:** npm run check 0 errors, 0 warnings. Mix −14.1 LUFS, −1.9 dBTP. One-frame outlier scan (1504 frames): none. Snapshot stills at 32.9, 33.2, 33.6 and 33.95 s: the bubble, the talking client and the walk-out are in place. ep1 code and takes untouched (v7-pick only rewrites ep2 lines); config left on ep2.
**NOT heard:** nothing listened to by ear. Whisper put a "!" after "sutra", so the take may come out a touch exclaimed rather than flat-dismissive.

## Ep2 round 12: owner note on ep2-v11 (2026-12-16)
~00:43: the 3rd guy's "Vraćaš sedamsto" is cut off mid-word; he doesn't finish "sedamsto". Nothing else changes. No ElevenLabs call.

### Ep2 round 12 build (renders/ep2-v12.mp4 + ep2-v12-tg.mp4, 50.33 s film / 50.33 s file, 1080×1920, 30 fps): only the owner's note
1. **Cause: our cut, not the take.** The raw take e2b3-v9 (2.64 s) holds the whole word. An envelope, spectral-centroid and voicing read of its tail shows: "s" hiss 2.14–2.28 s, the "t" closure (silence, −62 dB) at 2.30 s, then the "t" release plus a creaky, low "o" at 2.32–2.48 s (−37 dB), decaying to −72 dB by 2.60 s. Round 9 took 2.32–2.45 for "a short breathy puff" and set `to: 2.31`, which cut exactly in the "t" closure. Every build since played "sedams-". Nothing upstream was involved: the CTA line, the music and the fades all start after the cut.
2. **Fix** (episodes/ep2.js e2b3): `to: 2.31` → `2.6` (−72 dB), and the line's squeeze gets `tail: 0.08` (the default 0.04 would trim the decaying "o"). The 50 ms fade-out stays. The take is cut at 2.578 s, where the source sits at −57 dB. words.json e2b3 hand fix: "sedamsto" ends at 2.31 → 2.48 (span too), with the note extended; the raw Whisper json is untouched. The CTA still follows at the same 0.12 s gap. The line is now 39.54–41.85 s (2.31 s, was 2.09). Every cue after it moves +0.225 s (CTA 41.97–49.73). Length 50.10 → **50.33 s** (maxLength 51 not raised).
3. **Other line endings, scanned, not changed:** the source level at each line's cut (with the build's tempo and EQ) and the loudest 20 ms in the 0.3 s after it. e2n1 −60, e2n2 −60, e2t1 −46, e2n3 −49, e2h1 −51, e2h3 −63, e2t3 −50, e2h2 −64, e2t2 −54, e2n4 −54, e2n5 −59, e2c3 −47, e2n6 −49, e2b3 −57, e2cta −56 dB. Nothing after any cut is louder than the cut itself (within 3 dB), so no word carries on past a cut. Five cuts sit at −46 to −50 dB: e2t1 and e2c3 were checked by voicing, and both are unvoiced exhale tails after the word has ended ("…tori" voicing ends at 1.24 s; "sutra" at ~0.96 s). Each fades out over 50 ms. **No other chopped endings.**
**Measured:** npm run check 0 errors (3 warnings as v9/v10: 2× dead_stretch, line_unread "+0 KM"). Mix −14.1 LUFS, −1.9 dBTP. Free Whisper on the final mix at 39.4–46 s: "500? Vraćaš 700." ("700" ends at 41.87 s), then "Sumnljivi lig ti je udario kamatu, ostalo ti je 10 dana. Šta ćeš uraditi?". The one-frame outlier scan (1510 frames) found the same isolated hits as v11 (the film's own cuts and stamps), nothing new. A still strip at 41.6–42.2 s shows the "Petsto? / Vraćaš 700." bubble through the word, then the cut to Tarik. ep1 still builds (48.032 s); config left on ep2.
**NOT heard:** nothing was listened to by ear.

## Ep3 round 1 (renders/ep3-v1.mp4 + ep3-v1-tg.mp4, 44.87 s film / 44.90 s file, 1080×1920, 30 fps, 2026-12-17): first draft
Script ep3-SCRIPT.md as locked; draft voices (edge-tts). Waiting for the owner's notes.
- Built: the whole picture in episodes/ep3.js (basement + lib/set/square.js + lib/handphone.js). Shared code, opt-in only: `HUD.whole` (PLAĆENO in whole %), `HUD.recap2` without a stamp when `pct` is null, basement `wallExtra` (the clock) and `jarCap`.
- Time added (39.6 → 44.9 s): the recap card, the sit-down, the half-cut beat, the DM read, the bar jump, the boots, the bad guy leaving, the vote card.
- Checked: `npm run check` 0 errors on ep1, ep2, ep3; stills of every beat; from the finished render 4 frames around each of 15 cuts and one frame every 0.73 s; ep2 stills at 3 times match ep2-v12; longest silence (−45 dB) under 1 s.
- Fixed on the way: bad guy 1's arm showed at the end of the "Znam." shot; the flowered cape was invisible in the basement (a pattern id shared with the hidden square); bubbles over faces ("Ovo je prevara.", "…Hvala?").
- Open: the ep2 vote % (`recap.pct` in episodes/ep3.js, then add the stamp sound); real voices; Chairo app 2.0.0 live before posting.

## Ep3 round 2: owner notes on ep3-v1 (2026-12-17)
1. On the square the counter must show DAN 6.
2. From 0:09 he is already cutting; the client asks "Koliko dugo šišaš?" while being cut; people laugh in the background; the client is worried, eyes wide open.
3. Highlight the clippers breaking (electricity or similar); his hand brings them down, toward himself; he hits them, says something like "Uvijek radi" and continues.
4. Then "Otišao si viralno! 300K pregleda!" and "Odmah si dobio sumnjivu poruku za sponzorstvo."
5. "Svi te zovu" isn't a real pain point yet: he cuts like that for one day, sees he can't, then installs the app.
6. "Dvadeset maraka / u pet je deset" is bad: replace or remove. (Removed, replaced with the +10 → +20 money beat.)
Glitches fixed unasked: bubbles too close to the HUD, the HUD covering the wall clock.

### Ep3 round 2 build (renders/ep3-v2.mp4 + ep3-v2-tg.mp4, 49.70 s film / 49.73 s file, 1080×1920, 30 fps, 2026-12-17): V2 CHANGES only
- Square: DAN 6 from its first frame; he cuts from 9.0 s (cape on, hair falling), the question and answer happen during the cut; from "Šesti dan" the bystanders laugh with the whole body (one points), the client's eyes go wide.
- The break (12.3–14 s): yellow ink-lined bolts + sparks local to the clippers (redrawn 12 × a second, no full-frame flash), the motor chokes and dies, music stops, smoke, he draws them down to his chest, the smack (star + jolt), "Uvijek radi.", they run, the fade.
- Viral: the counter races to a gold 300.000, confetti, hearts, Tarik jumps with a fist up. Then the DM on its own line.
- DAN 7: three rings, each one stops the cut; the third stays at his ear for "Brate, šišaš mene ili telefon?"; night, 83 propuštena poziva, DUG −150, then the app.
- DAN 8: +10, +10, the clock at 21:00 (+ a "21:00" sticker), +20, +20, −400, 4 % → 11 %. One steady shot; the cape flies up to swap clients.
- Glitches: bubbles moved to ≥ ~75 px below the HUD; the wall clock moved and the basement shots reframed, so the HUD covers neither clock nor window (the clock is hidden in the jar close-up).
- New sounds: zap.wav + clipper-die.wav (made locally), dl/laugh.mp3 (copied from sin-ili-kci).
- Checked: npm run check 0 errors (ep1, ep2, ep3), ep1 / ep2 build; stills of every changed beat; from the render 4 frames around each of 12 cuts; −14.1 LUFS; no silence ≥ 0.5 s at −45 dB; free Whisper large-v3 on the 9 new takes: word-exact. Nothing was listened to by ear.
- Known: scrubbing BACKWARDS in the preview shows "DAN 0/14" (the HUD counters); the render is not affected.
- Open: recap % (still null), real voices, app 2.0.0 live before posting.

## Ep3 round 3: owner notes on ep3-v2 (2026-12-17)
1. "Ovo je prevara" → "Ne mogu reklamirat prevaru", so it connects with the question at the end.
2. B won with 67 %.
3. 60 comments = 60 KM bakšiš (was 48).
4. The electric shock is too much; easier on the eye, and probably the sound too.
5. He adds the app but our branding is nowhere, and the screen doesn't match our app. Fitting the film's style is no reason to depart from the real app.

### Ep3 round 3 build (renders/ep3-v3.mp4 + ep3-v3-tg.mp4, 49.92 s film / 49.93 s file, 1080×1920, 30 fps, 2026-12-17): V3 CHANGES only
- Row 7: "Ne mogu reklamirat prevaru." (bubble on screen ~1.7 s, the swipe comes at the end of the line).
- Recap: 67 % stamp, opacity 0 until the hit, with ep2's stamp + punch sounds. 60 coins fall; DUG 5.644 → 5.584 → 5.434 → 5.034, PLAĆENO 1 → 2 → 5 → 12 %, TREBA 839 KM/DAN.
- The break: bolts, glow disc and flicker are gone. Six thin sparks leave the blade once (≤ 60 px), a wisp of smoke, a small 5-ray smack mark, half the camera jolt. zap.wav, clipper-die.wav and the record scratch are out of ep3; new local sounds clipper-choke.wav (the house motor slowing down, low-passed) + crackle-soft.wav. In the render: choke −28 dB mean / −14 dB peak, the line before it −18 / −3 (v2: −23 / −5).
- App beat: lib/chairo-app.js = the app's screens in pt, rebuilt from bsaas-app (price-rule-sheet.tsx, discounts-rewards-modal.tsx and their components, global.css, bs copy, the app's Inter files in assets/fonts/app). Chairo icon tap → launch screen (chair on black) → Popusti i nagrade → Dodaj pravilo → Novo pravilo: Doplata, all 7 days, 21:00–24:00, 100 % → Sačuvaj → the saved row "Pon–Ned · 21:00–24:00, +100%". The phone comes close (1.28 → 2.3 ×), the hand stays. White touch dots = the film's, not app UI.
- Known differences from the app: the chair launch screen is Android's (iOS launches on plain black; our phone is an iPhone); no spinner on Sačuvaj; sample-price note is below the fold (as in the app until you scroll); the home screen behind the icon is generic; CSS corners instead of iOS "continuous" ones.
- Gaps trimmed to stay ≤ 50 s: before "Uvijek radi." 2.0 → 1.8, before the client's line 1.25 → 1.15, before "Gledali smo video." 1.45 → 1.35. The app beat got +0.45 s.
- dl/laugh.mp3 licence: same file (sha1 e0ed04f4…) as aukcija/assets/sfx/a/laugh.mp3 and sin-ili-kci; its tags say Epidemic Sound, "Crowds, Laughter, Crowd Laughs, Small Medium Group 04" (aukcija/src-v3/REVIEW.md says the same). Needs an active Epidemic Sound licence; not CC0.
- Checked: npm run check 0 errors (ep1, ep2, ep3), ep1 48.03 s / ep2 50.33 s still build; stills of every changed beat; 4 frames around each of 10 changed moments from the render; −14.6 LUFS, peak −1.2 dBFS, no silence ≥ 0.5 s at −45 dB; free Whisper large-v3 on both new takes: correct. Nothing was listened to by ear.
- Open: real voices, app 2.0.0 live before posting, the Epidemic licence.

## Ep3 round 4: owner notes on ep3-v3 (2026-12-17)
1. (approved fix) Hide the debt counter while the phone is up close in the Chairo beat.
2. (approved fix) Give the Chairo beat about 1 s more, taken from the end vote card hold; the saved rule must be readable.
3. (approved fix) Pull the phone back a little so Tarik's face is visible.
4. ~0:36: people in the shop end up behind the door, and the bad guy passes over the people in the shop, coming down AND going back: looks weird. Fix the layering / positions.
5. The before/after figures in the scam DM: proper figures instead of "potatoes".
Voices: still free edge-tts; the owner has NOT said "generate".

### Ep3 round 4 build (renders/ep3-v4.mp4 + ep3-v4-tg.mp4, 49.95 s film / 49.97 s file, 1080×1920, 30 fps, 2026-12-17): only the five notes
- Counter: leaves just before the phone comes close (27.9 s), back with the DAN 8 scene (32.9 s: 8/14, 5.434 KM, 5 %), 3 s before the −400. The 7 → 8 change itself happens while it is hidden.
- Chairo beat 4.95 → 5.92 s: the same take at tempo 1.12 (was 1.18) + a 0.3 s breath after "Ne može ovako.", then 1.08 s after the last word. 100 % stands ~0.5 s before Sačuvaj; the saved row is on screen ~1.1 s (~0.9 s fully still). Paid for by the vote card's hold after the last word: 1.3 → 0.36 s (the card is up ~5 s in total).
- Phone 2.3 → 1.92 × (2.25 × for the saved row), top edge below his chin; camera `SH.app` moves his face to the top of the frame. lib/chairo-app.js untouched.
- Bad guy: he moves in depth. Z 1130 on the stairs (feet on the drawn treads, cut off by the door frame) → Z 1062 in the room (clip released while he is wholly inside the opening). Leaves the same way, now with his back to us (ep1's back figure). The two waiting men moved from the doorway to the wall right of it (basement `roomWho`, opt-in); the low shot is wider and further right (1.2 → 1.04). DAN 7 and DAN 8 had the same man in the doorway: gone there, since his new place is outside those frames.
- Scam DM: one people2d man twice (glasses, side tufts, same jumper): sad and bald / beaming with a huge glossy wig, white cut-out edge, pasted on crooked. The picture is 30 pt taller, PRIJE / POSLIJE sit on a black strip, so the buttons sit 30 pt lower.
- Checked: npm run check 0 errors (ep1, ep2, ep3), ep1 48.03 s / ep2 50.33 s build; from the render: walk-in every 2nd frame, walk-out every frame, the app beat, both DMs, DAN 7, the vote card; −14.7 LUFS, peak −1.2 dBFS, no silence ≥ 0.5 s at −45 dB. Nothing was listened to by ear.
- Known: 2.9 s without a voice between the app line and "Četiristo maraka…" (was 2.4; music, the save click and the pings play).

## Ep3 round 5: owner notes on ep3-v4 (2026-12-17)
1. 0:32, the last phone scene: 0.3 s shorter.
2. 0:13, when the clippers stop he says "A jeb…", doesn't finish the swear, hits the clippers and says "Uvijek radi."
3. "Gledali smo video." → "Još šest dana." (added "Još").
Voices: still free edge-tts; the owner has NOT said "generate".

### Ep3 round 5 build (renders/ep3-v5.mp4 + ep3-v5-tg.mp4, 49.96 s film / 49.97 s file, 1080×1920, 30 fps, 2026-12-17): only the three notes
- Saved rule: `c.full` 1.08 → 0.78 s after the last word, so the shot is 0.3 s shorter, all from the still hold (save tap and narration unchanged). Row on screen ~1.1 → ~0.8 s, fully still ~0.6 s. The voice gap to "Četiristo maraka…" is 2.63 s (was 2.93).
- "A jeb…": new line e3t7 (12.78–13.19 s) in the gap where the clippers are dead. The take says "A jebem ti."; the build cuts it inside the closure of the b, before its release, with a 30 ms fade. The smack (picture + sound) sits on the cut, 0.08 s earlier than in v4; "Uvijek radi." starts at 13.43 s as in v4, so the moment did not grow. Annoyed face, eyes on the clippers; bubble up ~0.6 s. The line sits 1.5 dB under the others (muttered).
- "Još šest dana.": new take e3b2-v3, same settings; 1.33 s (was 1.05).
- The 0.3 s saved went mostly to the longer "Još šest dana."; hold after the last word 0.36 → 0.39 s.
- tools/build.mjs: lines under 0.45 s are measured for loudness as a repeated clip (R128 needs 0.4 s); optional `line.db`. Neither touches ep1 / ep2 (no line that short, none uses db).
- Checked: npm run check 0 errors (ep1, ep2, ep3); ep1 48.03 s / ep2 50.33 s build; stills of the changed beats; render frames around 12.6–13.6, 31.3–32.9, 39.7–42.4 s; Whisper large-v3 on the final mix: "A jeb, uvijek radi." / "Još šest dana."; −14.0 LUFS, peak −1.5 dBFS. Nothing was listened to by ear.

## Ep3 round 6: owner note on ep3-v5 (2026-12-17)
1. The ad offer goes to 1.200 KM, so the benefit / risk choice is close.

### Ep3 round 6 build (renders/ep3-v6.mp4 + ep3-v6-tg.mp4): text only, in both DM shots and vote card A. No voice or timing change.

## Ep3 round 7: owner note on ep3-v6 (2026-12-17)
1. Card A's "ali ljudi ti možda okrenu leđa" speculates about the next episode; needs something else. → "1.200 KM za jedan video".

### Ep3 round 7 build (renders/ep3-v7.mp4 + ep3-v7-tg.mp4): that one line only. No voice or timing change.

## Ep3 round 8: owner on ep3-v7 (2026-12-17)
"its good generate voices": picture approved, vote card B stays as is, **ElevenLabs approved for ep3**. Also in this round: a longer hold after the last word.

### Ep3 round 8 build (renders/ep3-v8.mp4 + ep3-v8-tg.mp4, 51.78 s film / 51.80 s file, 1080×1920, 30 fps, 2026-12-17): real voices + the longer end hold
- All 18 lines on ElevenLabs eleven_v4 (table in NARACIJA.md): 19 calls, 942 characters, 1 retry (e3t7 "A jebem ti.": the first take was whispered).
- Length: the real takes laid out on v7's gaps gave 54.25 s (with v7's 0.39 s hold). Gaps and picture holds trimmed to 51.78 s. Over the 50 s target, inside the 52 s limit; narrator tempo stays at ep2's 1.18. `maxLength` in config.js 51 → 52.
- Hold after the last word 0.39 → 0.80 s.
- Retimed: recap out 0.22 s before "ostavili" (was 0.3); the sparks → dead clippers slightly shorter; phone rings closer together; app taps start 0.25 s before "stavio" because the take runs faster there, 100 % stands ~0.45 s before Sačuvaj; +10 / +10 / +20 / +20 slightly closer; "Četiristo maraka…" starts as the second +10 lands, both +20s fall inside it, the bar jumps on "jedan dan". Longest stretch without a voice 2.15 s (was 2.63). Picture content unchanged.
- Checked: npm run check 0 errors (ep1, ep2, ep3; ep1 and ep2 built in a scratch copy, 48.03 s / 50.33 s); Whisper large-v3 on the final mix: every line right; level and sample jumps at every line edge (no clicks); frames of the final render at every cue. Nothing was listened to by ear.
- Open: the licence of laugh.mp3 (owner's answer pending).

## Ep3 round 9: owner notes on ep3-v8 (2026-12-17)
1. "A jeb…" should start about 0.1 s after the trimmer breaks.
2. The square guy's "Koliko dugo šišaš?" sounds weird, unclear, hollow.
3. The cut at 0:09 is weird: the camera is there and the guy arrives, then a cut: no camera, cape already on. Make it smooth; the camera must not disappear.

### Ep3 round 9 build (renders/ep3-v9.mp4 + ep3-v9-tg.mp4, 51.65 s film / 51.67 s file, 1080×1920, 30 fps, 2026-12-17): only the three notes
- **"A jeb…"**: the clippers now choke for 0.40 s (was 0.58) and their sound stops when they die (13.10 s). The voiced "A" starts at 13.20 s = 0.10 s later; the breathy lead-in of the take is audible from ~13.12. v8: ~0.2 s after the die cue, but ~0.8 s after the first sparks (now 0.50). Bubble at 13.16. The smack is still on the cut-off.
- **"Koliko dugo šišaš?"**: the hollow sound is in the raw Marko take: boom at 80–300 Hz, 500–3000 Hz 14–22 dB under the total, nothing above ~8 kHz, a weak last "šaš". Our EQ took another 2 dB out at 300–500 Hz (makes it slightly worse, not the cause); tempo, squeeze and levelling changed nothing. The shared EQ stays. New voice: Martin (the only approved one left), +1.5 semitones, length kept. 2 calls, 69 characters (first take whispered the last syllable).
- **One continuous square scene** (6.5–15.1 s, no cut): chair + phone down, the guy sits (8.35), Tarik swings the flowered sheet (carried folded on his shoulder) over him (8.31–8.83), takes the clippers out of the hoodie pocket, the camera eases in, bystanders walk in from both sides, cutting from 9.16, question at 9.73. The old cut at "Šesti dan." is a 0.4 s push-in.
- The phone stays at x −250 in all square framing, with a live picture on its screen and the lens side to the chair. Bystanders moved so nobody stands in it; close framing 2.05 → 1.76 so part of it stays in view.
- Hair: a stripe from the middle out to his left side while he cuts, then the right side after the smack (v8 jumped to half, then to done).
- Checked: npm run check 0 errors (ep3 here; ep1 48.03 s and ep2 50.33 s built + checked in a scratch copy); Whisper large-v3 on the final mix: "Koliko dugo šišaš? / A jeb... / Uvijek radi." right; every 3rd frame 6.9–15 s of the final render, then one frame per second to the end; −14.1 LUFS; hold after the last word 0.80 s. Nothing was listened to by ear.
- Weak: the square guy is high-pitched (median f0 ~310 Hz; raw retry ~290); if he sounds too young, use the retry unshifted (raw/e3g1-v9-r.mp3, no new call). During the close shot only about two thirds of the phone is in the frame.

## Ep3 round 10: owner note on ep3-v9 (2026-12-17)
1. "Koliko dugo šišaš?" must be a casual question, not sceptical / worried; and the new voice "sounds like a woman, bad voice" (Martin, worried, +1.5 st, ~310 Hz median).
2. (added) The contrast between "A jeb…" and "Uvijek radi." is too big.

### Ep3 round 10 build (51.61 s, built + checked, NOT RENDERED 2026-12-17: note 1 still needs a voice)
- **"Koliko dugo šišaš?" OPEN.** Martin, both allowed calls failed: `[casual, relaxed]` median f0 267 Hz, `[casual, firm, deep]` (speed 1.0, stability 0.5) 235 Hz, and both whisper the last "šaš" (retry: 27 dB under the peak). Same tracker: v9 film take 314, DAN 7 client (e3k3) 250. The film still plays v9's take. No more calls without a new OK.
- **Face**: relaxed, small smile from sitting down through the question; worried + wide eyes from "Šesti dan." (11.62), as in v9 afterwards.
- **"A jeb…" / "Uvijek radi."**: v9 cause: "jeb" rose to ~270 Hz, then "Uvijek" started at 136 and fell to ~108, duller, and 2.1 LU louder. Now both come from the joint prompt "A jebem ti. Uvijek radi." (2 calls): "A jeb" from the retake (cut at raw 0.60, inside the b), "Uvijek radi." from the first take (its own "A jebem ti" is a whisper). They are two takes: the retake's own "Uvijek" starts at 291 Hz, a jump up; the first take's starts at ~225, next to "jeb" ~200. Both lines -18.9 LUFS, same EQ / tempo, no squeeze, -1.5 dB offset gone.
- Audible "A" from ~13.16, peak 13.22 (dies 13.10); smack 13.605, on the cut. Everything after is 0.04 s earlier than v9.
- Checked: npm run check 0 errors; Whisper large-v3 on the mix: words right; stills 9.0-14.1 s. Nothing was listened to by ear.

### Ep3 round 10, owner on the "A jeb… / Uvijek radi." preview (2026-12-17)
"its not working like this": → "A jeb… evo ga" is enough; "evo ga" emotion = finally, bored, annoyed.
Owner on the voice for "Koliko dugo šišaš?": "u can use slobodan ok" (Slobodan approved; which voice = closed, a usable take is still missing, see below).

### Ep3 round 10b build: "A jeb… Evo ga." (renders/ep3-preview-evoga.mp4, 3.5 s clip = film 11.40-14.90; film 51.58 s; ep3-v10 NOT rendered)
- **Voice**: both halves from ONE Ivan take (raw/e3t76-evoga, `[annoyed, bored] A jebem ti... evo ga.`). In the film: "A jeb" -19.2 LUFS, median 160 Hz; "Evo ga" -19.2 LUFS, median 139 Hz, falling from ~155 to ~85. Raw, "A jeb" was about 8 dB quieter and it is breathy. The last "ga" is breathy too (lifted 10 dB). The one retry (`[annoyed, bored, firm] A jebem ti. Evo ga, brate.`) is not used: its "Evo ga" sits ~3 semitones above its "A jeb".
- **Timing**: die 13.10, "A" audible ~13.18, smack 13.66, motor on 13.76, "Evo ga." 13.99-14.63, fade 14.59, next shot 15.05. The motor (clipper-on.wav) now runs until the fade; before, it dropped to about -60 dB under the line.
- **Face** on "Evo ga.": the `annoyed` mood (half lids, brows down, flat mouth). Bubble "Evo ga."
- Checked: npm run check 0 errors (1 dead_stretch warning); Whisper large-v3 + medium on the mix: "Šesti dan. A jeb... Evo ga."; frames 12.0-15.0 s. Nothing was listened to by ear.
- **"Koliko dugo šišaš?" was still open here (solved in round 10c below).** Slobodan, both allowed calls miss the brief: take 1 median 173 Hz but the last "šaš" is whispered; the retry has every syllable voiced but median ~220 Hz ("dugo" 220-270). The film still plays the rejected v9 take, so v10 was not rendered. No more calls without a new OK. Possible without a call, not in the film: take 1 + the retry's "šaš" joined inside the "š" (median 140 Hz, all voiced, word-exact; "dugo" still rises to ~300 Hz).

### Ep3 round 10c build (renders/ep3-v10.mp4 + ep3-v10-tg.mp4, 51.14 s film / 51.17 s file, 1080×1920, 30 fps, 2026-12-17): "Koliko dugo šišaš?" with Slobodan. No new calls.
- **Voice**: his two takes joined inside the second "š" (take 1 = the casual read, the retry = a voiced last "šaš"); recipe in NARACIJA.md + tools/e3g1-join.py. No click or doubled "š" on the spectrogram; the retry's piece is level-matched across the join. The rise on "dugo" is eased from ~308 to ~255 Hz (PSOLA); stronger flattening made Whisper medium mishear the line. Median 146 Hz (v9 film take: 314), every syllable voiced, -19.0 LUFS.
- **Timing**: the question is 0.44 s shorter, everything after it 0.44 s earlier. Question 9.73-10.88, "Šesti dan." 11.03, die 12.66, smack 13.22, "Evo ga." 13.55-14.19. The "A jeb" gap, faces and 0.8 s end hold as in 10b.
- **Sound fix**: this hyperframes render came out 3 dB under the mix (-17.1 LUFS), so the delivered file is the render's picture + assets/audio/mix.wav (tools/final.mjs). The Telegram copy takes that audio with `-c:a copy`: the usual second AAC encode peaked at +1.6 dBFS.
- Checked: npm run check 0 errors (1 dead_stretch warning); both files -14.1 LUFS, sound in sync with the mix (0 ms); frames 8.5-15.5 s at 3 per second and one per second for the whole film; Whisper large-v3 on the final render: "Koliko dugo šišaš / šesti dan / A jeb... / evo ga". Nothing was listened to by ear.

## Ep3 round 11: owner note on ep3-v10 (2026-12-17)
1. 0:11 "Koliko dugo šišaš?": the guy is cut off before he finishes.

### Ep3 round 11 build (renders/ep3-v11.mp4 + ep3-v11-tg.mp4, 51.29 s film / 51.30 s file, 1080×1920, 30 fps)
- Cause: the r10c join took the ending from "… šišaš brate?", where the final "š" is ~60 ms and runs into the voiced "b" of "brate"; the fade-out stopped inside that "b".
- Fix (no new call): tools/e3g1-join.py now also writes raw/e3g1-slob-join3.mp3 = take 1 "Koliko dugo ši-" + the retry's "ša" (1.080–1.260 s) + take 1's own final "š" with its whole decay (1.215–1.540 s, +4 dB). Line tail 0.12 s; the gap before "Šesti dan." is 0.2 s (was 0.15).
- Checked: npm run check 0 errors; the voice track decays to silence at 10.97 s, "Šesti dan." from 11.17 s; Whisper large-v3 on the final render hears "Koliko dugo šišaš? Šesti dan. A jeb... Evo ga"; stills; −14.2 LUFS, peak −2.3 dBFS. Not listened to by ear.

Owner after ep3-v11: "we are done with this one". **ep3-v11 = FINAL.** Next: HANDOFF-ep4.md.

## Ep4 "Lajv" (season finale), round v1 (2026-12-18)
Script: episodes/ep4-SCRIPT.md (approved). Recap: B 73 % + 143 KM bakšiš.

### Ep4 round v1 build (renders/ep4-v1.mp4 + ep4-v1-tg.mp4, 53.5 s, 1080×1920, 30 fps). Edge-tts stand-in voices only, no ElevenLabs.
- **New**: episodes/ep4.js; lib/hud/live.js (a generic live overlay: LIVE pill, viewers, BAKŠIŠ ticker, time-of-day clock pill, a chat with initial avatars, tip/spam/mama rows, hearts; no platform branding); cast.js BG gets `sh2` (2nd pair of shades), `eyes` (the eyes under them), `sit`; People2d mood `asleep`; HUD.floor (PLAĆENO never rounds to 100 % before it is paid). Voices: assets/vo-takes/edge/e4*.mp3 (narrator Srecko, Tarik/inv/bad1 Goran pitched, Mama Vesna).
- **Money** (HUD): 5.034 → 4.891 (tips) → 2.891 DAN 14 → the cut = +200 red (2.811 → 3.011) → tips drain → 640 (20:00) → 160 (23:00) → FALI 20 at 23:58 → the price flip 10 → 20 KM → 0, PLAĆENO 100 %, VRAĆENO stamp. Chat tips total 2.551 KM.
- **Timing** (line starts): n1 0.22 · n2 3.77 · t1 7.19 · t2 11.70 · i1 14.57 · i2 16.55 · n3 19.78 · t3 22.58 · n4 24.35 · m1 28.45 · b1 36.60 · b2 38.47 · t4 40.32 · b3 41.37 · t5 43.78 · n5 47.77 · cta 50.36. Music: the funk track with dead stops at the die, the 20:00 sleep, and 23:00 (bad guys).
- **Edge number words**: edge's word times are wrong around numbers (it times digits; "sto" matched inside "posto"). The stamp, recap-out, coins, "Dvjesta", FALI, price flip and notif cues are anchored to Whisper-measured offsets in ep4.js. They must be re-measured when the voices change.
- **Fixed after the first look**: the chat rows rendered as black bars (the class `.row` collided with an existing style, so the classes are now `lv*`); the investor stayed on screen in later shots (the wrappers now use display:none outside their beats); the investor shot was reframed (his head was cut); the chat moved below the faces (top 1296); the new chat row slides up from below instead of overlapping; the time stickers moved into the live overlay as a clock pill; the montage pacing now follows the line end.
- Checked: npm run check passed (0 errors, 0 warnings); snapshots at ~60 times plus 7 frames of the render; Whisper (free) heard every line; final.mjs put mix.wav back (-14.1 LUFS, peak -1.2 dBFS on both files). **Not listened to by ear.**
- **NOT verified**: the funk dead stops by ear; the bubble at 16.5–19 s ("Dvjesta maraka. Do ponoći.") sits over the left live pills; the 23:00 close on bad guy 2 crops the bald guy at the left edge; whether the chat is readable at phone speed (rows hold ~1.5–3 s).
- **Weakest shot**: the 23:00 two-pairs-of-shades gag (34–36 s). It is one big face filling the frame and the joke is only the small sh1 → sh2 → eyes change; it needs a sharper beat (a push-in on each pair, or a hand pulling them off).

### Ep4 v1: owner notes (2026-12-18)
"its so shit" / "story and execution both are underwhelming": donations like it's nothing, so many views; clipper rent effortless; falls asleep standing while cutting; app put in is forced; end out of thin air, no resistance to the bad guys, no tension. → v1 story dropped; new pitch (ep4-SCRIPT V2) before any build.

## Ep4 V2: owner note on ep4-v1 (2026-12-18)
"its so shit": donations and views came like nothing, the rent was effortless, asleep standing while cutting, the app forced, the ending from thin air with no resistance or tension. New story: ep4-SCRIPT.md "# V2: NEW STORY" (he does NOT pay; they take everything; tease "Kako da im se Tarik osveti?").

### Ep4 V2, round v2 build (renders/ep4-v2.mp4 + ep4-v2-tg.mp4, 56.2 s, 1080×1920, 30 fps). Edge-tts stand-ins only.
- **Rebuilt** episodes/ep4.js (v1 kept as episodes/ep4-v1.js, not loaded). No Chairo, investor, rent, sleeping, mama walking down, sunglasses gag. New edge takes e4n6 e4n7 e4t6–e4t9 e4b4–e4b8 e4n8 e4n9 (bad1 = Goran −10 % −22 Hz ×0.86).
- **Through the phone**: the live parts are a close camera on Tarik in a phone frame (rounded black border) with the chat, LIVE and the clock pill; the close shots (stairs, the look, knuckles, Haris, the head turn) drop the frame and the chat. One HUD bar: DAN · DUG/FALI · UŽIVO (viewers).
- **Numbers**: UŽIVO 4 → 38 (15:00) → 31 (ajla.m leaves) → 40 → 3.000 during the tug/lift (no tips) → 41.200 while the phone lies on the floor; LIVE ZAVRŠEN · 41.200 gledalaca. Tips +1, +2, +0,50 KM. DUG 2.891 → FALI 2.400 at 23:00 → DAN 15/14 · DUG 2.400 KM + NIJE VRAĆENO.
- **Beats built**: boots on the stairs; "Ugasi to." with the point; bad2 takes the jar + lifts the chair; tug of war (4 scrapes); bad1 lifts Tarik by the hoodie (tear); the two look at each other over him (music off); drop; knuckles (2 crunches); bad2 sits; shaking hands, 🙏 chat; 0.4 s sepia flash of Haris with ep1's stripe; the clippers spark and die with half the flat-top done (cast.js: tufts per half, st.tuftL/tuftR); bad2's slow head turn; the old ep1 trimmer; finish; the cracked mirror, he touches his hair, nods, Tarik's first smile; "Nosite sve."; Tarik jumps; the phone falls: ceiling, swinging broken bulb, 5 thuds, the chat explodes; bad1's face upside down over the phone; "Lajv je gotov."; black LIVE ZAVRŠEN; dawn on the trg (warm tint, birds), bruised (black eye, plaster), cracked phone with notifications piling; end card KRAJ SEZONE 1 · "Kako da im se Tarik osveti?" · "Napiši u komentar." · "Ako bude dovoljno komentara, ide sezona 2."
- **Fixed during the round**: the ceiling's bad-guy figure and the chat rows set their own visibility:visible and showed through hidden parents (a small bald man over Tarik in every shot; the chat on the trg in the render) → both now hide with display:none (live.js too).
- Checked: npm run check passed (0 errors, 1 lint warning); ~55 snapshots + 15 frames of the render; Whisper (free) heard every line (it writes "Ugasito", "Ostavit' to", "Lajv je goto"); −14.4 LUFS, true peak −2.4 dBTP after final.mjs. **Not listened to by ear.**
- **NOT verified / simplified**: the old trimmer comes out of his hoodie pocket (not off a shelf: no shelf within reach in the set); the "carry everything out" is bad2 with the jar + chair (the mirror stays, it is the cracked-mirror shot); the tear in the hoodie at dawn is barely visible; the time stickers are a small clock pill in the phone UI.
- **Weakest shot**: the tug of war (23.5–24.7 s) in the wide phone view: the bad guys fill the frame, the chair is small behind Tarik and the pull reads weakly.

## Ep4 V3, round v3 (2026-12-18)
Story: ep4-SCRIPT.md "# V3: NEW STORY" (owner rewrite after v2). Owner change during the build: the notification behind the garages reads **"mama: gdje si ti???"** (the live-chat "jesi jeo?" on DAN 11 stays).

### Ep4 V3 build (renders/ep4-v3.mp4 + ep4-v3-tg.mp4, 54.17 s, 1080×1920, 30 fps). Edge-tts stand-ins only, 0 ElevenLabs calls.
- **Files**: new episodes/ep4.js (V2 kept as episodes/ep4-v2.js, not loaded). lib/people2d.js: `TOP.briefs` (bare chest + white briefs) and three opt-in look hooks `bodyX` / `faceUnder` / `faceOver` (older looks unchanged). Sets: `ext4` = the exterior without the fence, lawn strip and street (registered in the episode); `gar4` = the garages + a near layer at Z 880.
- **New edge takes** (assets/vo-takes/edge/): e4n10, e4n11, e4n12 (narrator, hr-HR-Srecko +0 % +8 Hz) · e4k1 "Ja idem." (the live client: Srecko −6 % +6 Hz, size ×1.16, tempo 1.12) · e4t10 "Ja bježim." (Tarik, Goran −6 Hz) · e4t11 "Ovo im nije trebalo." (Tarik, Goran −10 % −12 Hz, tempo 1.0: colder, slower) · e4b9, e4b10, e4b11 (bad1, Goran −10 % −22 Hz ×0.86) · e4m2 "Nema ga." (Mama, bs-BA-Vesna). Reused: e4n1, e4t1, e4n6, e4n7.
- **Line starts (s)**: n1 0.22 · n10 3.77 · t1 6.96 · n6 9.52 · n7 12.26 · k1 17.46 · n11 19.27 · t10 22.13 · b9 26.73 · m2 29.17 · b10 30.15 · b11 38.80 · t11 46.74 · n12 49.08.
- **Beats built**: recap + coins (as v2) → DAN 9 / DAN 10 one steady wide, two clients a day (4.891 → 4.091) → DAN 11 00:00 the live through the phone (4 viewers, mama "jesi jeo?", +1/+2/+0,50) → 15:00, 38 viewers, a client with half a head: the clippers spark, smoke, die (music dead from here to the end card), punch-in → "Ja idem.": he flings the cape, stands, walks out left; chat 😂😂, two "napustio lajv" rows, viewers 38 → 2 → the live ends; close on Tarik: "Tri dana do roka…", HUD FALI 3.600 → night, he stuffs a tee into a backpack: "Ja bježim." → exterior at night (blue tint): the basement window pane swings up, the bag is shoved out, he rises from below the sill (clipped), climbs out, grabs the bag, runs left → DAN 14 day: bad1 knocks (his hand at the door), the door opens, Mama in the doorway: "Dobar dan. Gdje je Tarik?" (a small nod) → Mama steps out, arms cross: "Nema ga." → "Onda uzimamo ovo." → whip → they come out of the dark doorway past her (lit as they step out): bad2 with the TV on the console (the mirror on top), bad1 with the kitchen chair over his head and the BAKŠIŠ jar with the clippers in it; Mama turns sad → behind the garages (DAN 14 night): Tarik crouched hugging the bag, the two pass in the foreground (legs + lower bodies, 6 steps), heartbeat, silence, the ping + the banner "mama · gdje si ti???" (his face lit by the phone) → they walk back → wide: both over him, bad1 lifts him by the hoodie (bag + phone fall): "Nije ti to trebalo." → black, 5 thuds → DAN 15 the trg: briefs only, black eyes, plasters, split lip, body bruises, hunched with arms covering; 7 bystanders (P2 cast quality) holding phones up beside their heads with flashes + shutter clicks (no laugh sfx); DAN 15/14 · DUG 3.600 KM + NIJE VRAĆENO slam → fade to black → his eyes (big, low light, cold half-lid stare, black eyes), "Ovo im nije trebalo." in a bubble below the face → SEZONA 1 GOTOVA · "Šta da Tarik radi u sezoni 2?" · "Piši u komentarima." (music back quietly under the card).
- **No bruise look before the beating**: Tarik's eye-bag group is posed at 0 in every shot (v2's tired circles are gone).
- **Checked**: npm run check 0 errors / 0 warnings; ~90 snapshots (every beat; the door, the carry-out, the pass, the ping, the lift, the trg, the eyes looked at and fixed: Mama hidden behind the open door leaf, Mama's arms drawn off her body, the chair covering bad1's face, the garage pass fist over Tarik's face, two bubbles covering bad1's face / the HUD, the eye bubble hidden under the overlay); 9 frames of the final render. final.mjs: −14.3 LUFS, true peak −2.3 dBTP; the tg copy re-encodes video only (`-c:a copy`).
- **Whisper (free) on vo.wav**: every line heard except **"Ja bježim." (heard "i obježi")**, and "hiljade" heard "fiđade". The edge take of e4t10 is weak; retake it before the owner's final.
- **NOT verified / simplified**: not listened to by ear. The entry into the house is hidden by a whip (they never walk in on screen). The carry is two trips (one per bad guy) because there is only one door: each carries three things. The clock pill + the wall clock sit together top-left in the POV shots (as v2). Flashes are 0.1 s, so only some frames show them. The night exterior is a multiply tint over the day set (no lit windows).
- **Weakest shot**: the climb out of the basement window (23.3–25.6 s): the figure rises cleanly but the pull-up arms are stiff and the house at night reads flat brown-grey; it is the least "drawn" shot of the film.

### Ep4 v3: owner notes (2026-12-18) → build exactly these for v4
1. 0:16 narrator: "pola marke" instead of "pedeset feninga" ("Bakšiš: jedna marka. Dvije. Pola marke.").
2. 0:19 when the client walks out, Tarik reacts: both hands on his head, "NEEE, gdje ćeš?!"
3. 0:20 "Tri dana do roka": Tarik has no eyes in this shot (bug). He sits on the floor, curled up a bit, thinking while the narrator speaks → a light bulb appears over his head + click sfx → "Bježim!" (replaces "Ja bježim.") → he jumps out of the scene.
4. Window escape: too bland ("few bland blocks, hella boring", no proper sfx). Add bushes and real exterior detail at night; when he comes out he falls and hits himself (crack/thud sfx), then runs off.
5. 0:30 house/door scene also too bland: richer background, more going on.
6. Mama answers "Nema ga." crying, sad, she doesn't know. Bad guy 1: "Nema?" (replaces "Onda uzimamo ovo."), they go INTO the house, take everything, leave.
7. Garages → a bush: Tarik in a bush close to camera (foreground), the two bad guys walk slowly behind the bush without seeing him; his phone lights up with the notification; a record-scratch "hold up" sfx; they walk back to the bush. The footstep sfx is reused and not good: new steps.
8. Beating: darken the background but not fully (we still see what's happening), fight sfx, comic colour pops/flashes.
9. Then a slow fade in: the trg, Tarik on the floor curled up in the briefs, shaking a bit like he's cold. One guy comes, takes photos and video, then a few more join.
10. Hard cut with a boom to black; he appears out of the black shaking his head and says "Ovo im nije trebalo."

## Ep4, round v4 (2026-12-18)
Built exactly the 10 owner notes on v3 (above). V3 code kept as episodes/ep4-v3.js (not loaded). Edge-tts stand-ins only, 0 ElevenLabs calls. config.js maxLength 64 → 66.

### Per note
1. n7 retaken (edge/e4n7b, Srecko +0 % +8 Hz): "Bakšiš: jedna marka. Dvije. Pola marke." Tip chip stays +0,50 KM.
2. New line e4t12 "NEEE, gdje ćeš?!" (Goran +10 % +6 Hz, text "Neeeeee! Gdje ćeš."): from the client's exit Tarik puts both hands on his head (clippers stay in the left hand), mood shock, bubble.
3. Eyes fixed (mood dead + lookY −9 hid the pupils): floor shot, Tarik sits on the floor hugging his knees (sad → thinking → hopeful), clippers lie on the rug; light bulb pops over his head with a click (switch + ting) on "…hiljade"; "Bježim!" (e4t13 retake, text "Bježimm!"), then he jumps up and out of the top of the frame (whoosh).
4. New night set `night4`: sky gradient, ~90 stars, moon, clouds, far town with lit windows, house with mama's lit upstairs window and TV flicker, porch lamp + glow, moth, hedge, flowers, grass, bin, fence, street lamp cone, foreground bushes, fireflies. Camera tilts down from the sky. Bag thrown out, he climbs out of the basement window, trips and falls flat on his face (crunch + thud + punch, dust puffs, daze stars, ouch face, no voice), scrambles up, grabs the bag, runs off. Sfx: window creak (new, CC0), rustle (new, CC0), running steps (new step-run.wav, CC0).
5. Day door set: neighbour fence, curtain window with a moving curtain, flower pot, lantern with a sparrow (flies off when they go in), doormat, bushes, flowers, birdsong bed.
6. Mama "Nema ga." retaken crying (Vesna −22 %, pitched, vibrato + tremolo): tears + streams, hand at her mouth, trembling. Bad1 "Nema?" (e4b12, replaces "Onda uzimamo ovo."). They turn (back view), walk into the house one after the other (heavy boot steps), come back out carrying everything (v3 carry: TV, console, chair, BAKŠIŠ jar, mirror, clippers) and leave.
7. Garages → bush: Tarik crouched big in the foreground behind a bush (`bigBush`); the two walk slowly past behind (new heavier boot steps boot-h1/boot-h2, alternating, distinct from v3); phone lights "mama · gdje si ti???", record scratch, they freeze, turn, walk back to the bush. Lift shot: bad1 pulls him up out of the bush by the hoodie, feet clearly off the ground, "Nije ti to trebalo."
8. Beating: background darkened (radial, still readable), comic dust cloud with flailing limbs, POP bursts and stars, 8 hits (4 punch sfx alternating), whip-crack + yelp (edge take), jolts.
9. Slow fade (1.1 s) into the trg: Tarik lying curled on the ground in the white briefs, bruised, shivering; bystander 1 walks in, photos (flash + shutter) then video (REC dot), three more walk in one by one and film. DAN 15 · DUG 3.600 and NIJE VRAĆENO stay.
10. Hard cut on a boom to black (HUD and stamp cut with it); his bruised face comes out of the black (high angle, low light), shakes his head, "Ovo im nije trebalo."; outro as v3.

### Measured
- Delivered renders/ep4-v4.mp4 (63.40 s, 1080×1920, 30 fps; final.mjs −14.4 LUFS, −2.2 dBTP) + renders/ep4-v4-tg.mp4. Film 63.39 s, 15 lines. npm run check: 0 errors (1 craft warning: dead_stretch on the root, same as v3).
- Line starts (s): n1 0.22 · n10 3.77 · t1 6.96 · n6 9.52 · n7 12.26 · k1 17.29 · t12 18.35 · n11 20.83 · t13 23.79 · b9 30.88 · m3 33.42 · b12 34.68 · b11 45.19 · t11 55.98 · n12 58.32.
- Whisper large-v3 on the new takes: n7b "…pola marke" ✓, t12 "Neeeee... Gdje Češ?" ✓, t13 "Bježim." ✓, b12 "Nema." ✓, m3 heard "Ne maga" (crying smears it). The build's transcriber (weaker) heard t13 as "Bijažim" and m3 as "Nemaga".
- ~110 snapshots incl. every transition frame (whips into the floor shot, night, door, bush; cut to wide; beat → black → trg; boom → eyes).

### NOT verified / simplified
- Not listened to by ear. Edge voices: "Bježim!" and crying "Nema ga." are the weakest takes; the crying is processed (vibrato/tremolo), not acted.
- No parked car / mailbox in the door scene (lantern + sparrow + curtain + fence instead).
- The walk-in is a squash-turn to a back view then the figure darkens into the door frame (no interior shown).
- boots.mp3 (source of the new heavy steps) was copied from var-provjera/assets/sfx/x/; its licence is not recorded there.
- The yelp in the fight is an edge-tts "Aaaa!" pitched up.

### Weakest shot
- The lift (44.3–46.7 s): bad1's grabbing hand is hidden behind Tarik's chest, so the "by the hoodie" grip reads only from Tarik's feet off the ground and his hands at his collar.

### Ep4 v4: owner notes (2026-12-18) → build exactly these for v5
1. 0:22 floor shot: start as now (curled), then hands on his face, looking down: really sad. "Bježim!" bubble is too high and fully hides the light bulb: bubble lower, bulb clearly visible.
2. Window escape: the walking/footstep sounds are bad. Do NOT fall ("falls like a statue… you can't make it nicely"): he climbs out and runs.
3. Mama opens the door ALREADY crying.
4. The bad guys taking things out is bland: "can't see the seriousness of the situation".
5. 0:40 bush: Tarik sits facing us, on his butt, knees up to face height, bush right behind him, arms over his face again (sad), phone on the grass beside him. The sudden notification + screen light is what alerts the bad guys; they come to check.
6. When they find him: one says "A tu si.", then the one who picks him up says "Nije ti to trebalo."
7. The fight effect in the centre of the screen is "insanely bad": replace it.
8. Scene transitions have nothing exciting; from the fight to the trg no emotion; "muted video for half the time" (measured: music stopped 16.7 s → 58 s).
9. Trg: when people appear, crowd sounds + lines like "Ko je ovaj levat?".

## Ep4, round v5 (2026-12-18)
Built the 9 owner notes on v4. V4 code kept as episodes/ep4-v4.js (not loaded). Edge-tts stand-ins only, 0 ElevenLabs calls. maxLength 66 → 68.
Delivered **renders/ep4-v5.mp4** (66.23 s, 1080×1920, 30 fps; final.mjs −14.1 LUFS, −1.2 dBTP) + **renders/ep4-v5-tg.mp4** (x264 crf 23, `-c:a copy`). npm run check: 0 errors.

### Per note
1. Floor: curled up → on "Fali" both hands over his face, head down, a small sob bob → the bulb pops (hands drop, looks up). Camera moved so Tarik sits left of centre: the "Bježim!" bubble sits beside his head (top 1060), the bulb fully visible above his head, clear of the HUD.
2. Window: the fall is gone (he climbs out, grabs the bag, runs). Steps = new synthesized light sneaker steps (syn/sneak-*), 6 quick ones + 2 on the climb. boots.mp3 / boot-h1 / boot-h2 (unknown licence) deleted; the bad guys' steps are synthesized (syn/boot-1/2).
3. Mama: crying from the first frame of the door (tears + streams, hand at her mouth, trembling).
4. The strip (34.1–39.3 s): "Nema?" → whip + bass hit INTO the basement; close cuts, one hit every 0.7 s, a dark arm comes into frame each time, hard jolt: chair yanked out (scrape + wood + thud) → mirror pulled up (glass) → BAKŠIŠ jar flipped over a bag, coins pour (synth coin pour) → TV screen dies and is carried off (switch + zap + heavy step) → the 8th-grade photo swiped off, falls, glass shards fly up from the bottom (smash) → wide: the empty room, the bulb swinging, Mama crying at the bottom of the stairs (sob). Driving tense music under it. Then straight to the night bush.
5. Bush: Tarik sits facing us, knees up to his face, arms over his face, the bush right behind him, the phone lying on the grass to his right; the two walk slowly behind the bush; ping + "mama · gdje si ti???" banner, the screen glow on the grass; record scratch (dead stop 0.75 s); they turn and come back over the bush.
6. New line e4b13 "A tu si." (bad2: sl-SI-RokNeural −8 % −14 Hz, then ×0.88 lower/slower; Whisper: "A tu si." ✓), bubble over the bush. Then the lift: bad1's fist is drawn on top of the hoodie (visible), feet off the ground, "Nije ti to trebalo."
7. Fight replaced: from behind their backs (two big back-view figures fill the frame, background darkened but readable), 6 punches on the 128 BPM grid: wind-up → drive, hard camera shake, 2-frame white/yellow flash, punch + synthesized body-thud tail, a stab + crash in the music; the yelp + the sneaker flying out on the 4th punch, landing near the camera; they dust off their hands and walk off left/right → only the sneaker on the grass. No cloud, no blood.
8. Score (tools/build.mjs `music.score`, new): funk (live) → dead stop on the die (0.75 s) → funk under the walk-out → SAD pad + piano from the live ending (starts 0.15 s before the floor picture) → sneaky pulse for the escape → TENSE from the knock → DRIVING through the strip → tense at the bush → dead stop on the scratch (0.75 s) → driving as they come back + riser → HIT + drone on the lift → FIGHT drums → drone while they walk off → the funk SLOWED ×0.72, low-passed, + a low sad pad on the trg (starts 0.45 s before the fade-in) → boom (0.45 s black) → low drone under the eyes line → funk under the card. Whooshes/hits on the cuts (whoosh-rev into the floor, whoosh into the bush, impact on the strip and the lift).
9. Trg: crowd murmur bed (8 edge voices layered, 3 overlapping layers so it grows as people arrive), lines from edge voices (off-screen): "Ko je ovaj levat?" (Srecko +18 Hz), laughter (3 edge laughs), "Snimaj, snimaj!" (Gabrijela), "Jel to onaj s lajva?" (Vesna +34 Hz), "Joj, bruka, brate." (Rok); shutters as before. laugh.mp3 NOT used.

### Line starts (s)
n1 0.22 · n10 3.77 · t1 6.96 · n6 9.52 · n7 12.26 · k1 17.29 · t12 18.35 · n11 20.83 · t13 23.79 · b9 29.43 · m3 31.97 · b12 33.23 · b13 43.64 · b11 44.98 · t11 58.82 · n12 61.16. Crowd: 53.03 / 54.13 / 55.03 / 56.13, laughs 53.88.

### Audio map (mix.wav + music.wav, 0.5 s windows)
- Full mix never below −40 dBFS except the last 0.5 s (the master fade-out). Loudest window −8 dBFS (the strip).
- Music absent (< −50 dB) only at: 16.5 s (the clippers die, 0.75 s dead stop), plus dips to −44 at 42.0 (the record scratch, 0.75 s) and −47 at 57.0 (the boom, 0.45 s); the mix stays −10…−21 dB there (sfx). No other gap; v4's 16.7 → 58 s silence is gone.
- Levels: funk sections −38…−45 dB (ducked under the voice), synthesized sections −25…−35 dB, voice over music min 14 dB.

### NOT verified / simplified
- Not listened to by ear. The score is synthesized (plain synth pad/pulse/drums), not a composed track; the tension sections sit ~8–10 dB above the funk in the stem.
- The strip shows only the bad guys' arms (no full figures in the basement); the TV and mirror leave the frame fast.
- Crowd lines are off-screen voices (no bubbles); c3 heard by Whisper as "Je li to ona iz lajva", c4 "bruke".
- During the fight Tarik is never seen; after they walk off only the sneaker remains (as recommended).
- tools/transcribe.mjs overwrites the take's .json: e4b13.json was restored after the check; assets/sfx/crowd/c*.json are Whisper outputs (unused).

### Weakest shot
- The fight punches (46.5–49.2 s): the back-view arms are drawn limbs on a flat back, so the wind-up/drive reads mostly through the shake, flash and sound, not the body.

### Ep4 v5: owner notes (2026-12-18) → build exactly these for v6
1. 0:23 as he sits down: real sad music (clearly audible, melodic: piano/strings), not a faint pad.
2. The bad guys knocking on the door have no sfx: add a heavy knock.
3. The notification sound is "so bad, not at all like a noti": one clean ping.
4. Beating: the flying shoe looks like a bug: it is fully bright and sharp while everything else is dimmed. It must sit in the same dim light and move like a real object (arc, spin, bounce, roll), or come out.
5. 0:52 trg: start TOP-DOWN on Tarik lying on his back on the trg; he slowly wakes, opens his eyes, blinks; then the camera zooms out and he curls up (tucks in). Then the people arrive.
6. The sounds at the end (crowd) should grow and get louder toward the end.

## Ep4, round v6 (2026-12-18)
Built the 6 owner notes on v5. V5 code kept as episodes/ep4-v5.js (not loaded). Edge-tts only, 0 ElevenLabs calls, no new voice lines. maxLength 68 → 72.
Delivered **renders/ep4-v6.mp4** (69.83 s, 1080×1920, 30 fps; final.mjs −14.2 LUFS, −1.7 dBTP) + **renders/ep4-v6-tg.mp4** (x264 crf 23, `-c:a copy`). npm run check: 0 errors, 0 warnings.

### Per note
1. Sad music on the floor shot: a new score kind `sadp` in tools/build.mjs (70 BPM, D minor: a felt-piano melody A4 → G4 F4 → F4 → E4 over a broken-chord left hand, a slow string section Dm → B♭ → A, a sub), sad0 → bulb (20.03–23.29 s); the last note rings into the escape pulse, which still starts on the bulb. vo `duck: 14` on e4n11 (build.mjs: a positive `duck` now RAISES the music's floor under that line), so it stays present under the narrator. Music stem there −27…−28 dB (v5 −35); e4n11 voice over music +9.7 dB (v5 ~+15). The spectrogram shows the four melody notes clearly.
2. Knock: assets/sfx/dl/knock-heavy.wav (CC0 "SingleKnock_Wood" from dvanaest-recenzija, pitched ×0.8, low shelf +6 dB, onset 0.020 s) ×3 + a soft thud under each, at door +0.22 / +0.44 / +0.66 s (28.43 / 28.65 / 28.87). Picture: bad1's fist pulls back and hits the door exactly on each knock (34 px), and the door leaf shudders (3 px, 0.12 s).
3. Notification: ONE clean ping (assets/sfx/dl/ping-phone.wav = jesi-otvoren chime-tight.wav, onset 0.021 s, compensated); the banner now appears on the ping's onset (41.79 s; v5 0.08 s later). notification.mp3 no longer used.
4. The shoe: moved under the night tint + the beating's darkening layer (z 48, the same grade as the scene); an arc up out of the pile toward the camera with two slowing turns, motion blur while flying (from its speed), a soft ground shadow that tightens as it comes down, a hit on the grass at 48.56 s (thud), a small bounce, then it rolls/rocks to a stop on its sole (second tap + a little rustle at 48.76 s). It stays lying, dim, until the fade.
5. Trg re-staged (trg 50.93 s, all after it +3.6 s): fade from black onto a TOP-DOWN close shot (a camera rolled 90°, his head at the top), Tarik on his back on square stone tiles (a top-down paving plane with a crack, gum, cigarette end, leaves, a drain, a bottle cap, his soft shadow), legs out, arms along his sides, eyes shut. New eyelids on the figure: a crack open (51.78), hold, open (52.83), blink 52.98, blink 53.35, a look to one side and back. Then one eased move: pull-out + roll back to 0 (53.73 → 55.53), while he curls up on his side (53.93–54.53: the upper body drops onto drawn-up knees, the arms come in, the shivering starts), the top-down paving dissolves into the trg (54.68–55.38), and the move lands on the v5 wide, then the slow push in as v5. HUD DAN 15 at 55.43; bystanders from 55.43 as in v5; NIJE VRAĆENO 59.23; boom 60.73.
6. Crowd: new assets/sfx/crowd/swell.wav (3 murmur layers + 13 pitch-varied voices + 9 laughs from the v5 edge crowd takes, rising −15 → 0 dB over 5.6 s), on top of the v5 layers/lines; every crowd sound is cut at the boom. fx stem: −37 dB at 55.5 → −32 (56) → −22…−17 (56.5–59.5) → −15.7 at 60.0 → the boom.

### Line starts (s)
Unchanged up to e4b11 (44.98). e4t11 62.42 · e4n12 64.76. Crowd lines 57.43 / 58.53 / 59.43 / 60.53.

### Audio map (music.wav, fx.wav, mix.wav, 0.5 s windows, 0–69.8 s)
- Music < −50 dB only at 16.5 s (the clippers-die dead stop, 0.75 s, as v5). Mix never below −40 dB except the last 0.5 s (master fade-out).
- 20.0–23.0 s (floor shot): music −25.7…−27.9 dB; voice −17.6…−22.7; mix −12…−18.
- Trg: the crowd climbs as above; music (funk slowed + pad) −28…−31 dB under it; the boom cuts the crowd dead (fx −56 dB at 63.0 apart from the boom tail).

### NOT verified / simplified
- Not listened to by ear. The sad piano is synthesized (additive piano + saw strings), not a recorded instrument.
- ping-phone.wav: its source (the shared chime.mp3) is not confirmed (most likely Pixabay, md5 differs from the media-use bundle's file).
- The top-down → trg change is a dissolve of the paving during the continuous camera move (not a true 3D tilt); the buildings fade in over ~0.7 s.
- The tuck is 0.6 s: for ~2 frames (≈54.1 s) the straight legs and the drawn-up knees overlap half-transparent.
- The top-down figure is the front rig lying flat (seen from above, a person on his back = the front view).
- The HUD/banner overlap at the bush is unchanged from v5.

### Weakest shot
- The tuck (53.93–54.53 s): the legs fold up as a quick crossfade into the knees while the camera rolls; it reads as "he curls up" in motion, but the single frames around 54.1–54.3 are a tangle of arms and fading legs.

### Ep4 v6: owner notes (2026-12-18) → build exactly these for v7
1. "Some rewind sound on the phone ding": the record scratch sat on the ping (ping 41.79, scratch 41.91).
2. "Else is ok i guess, just make the voices" = ElevenLabs for every line.

## Ep4, round v7 (2026-12-18)
V6 code kept as episodes/ep4-v6.js (not loaded; it still plays the edge stand-ins). maxLength 72 → 74.
Delivered **renders/ep4-v7.mp4** (71.97 s, 1080×1920, 30 fps; final.mjs −14.2 LUFS, −1.5 dBTP) + **renders/ep4-v7-tg.mp4** (x264 crf 23, `-c:a copy`). npm run check: 0 errors (2 known dead_stretch warnings).

### Per note
1. The ping plays ALONE: it rings out and is faded just before the scratch (sfx maxDur → "scratch"); no boot steps under it (the step that landed on the ping and the 2nd guy's step 0.25 s later are gone). The record scratch is cut to one short stroke (0.36 s) and moved to **ping + 0.65 s** (41.78 → 42.43): the bad guys now stop walking and turn their heads on the scratch (their freeze/turn is tied to the scratch cue), and the music's dead stop (0.75 s) starts there as in v6. Everything up to "A tu si." moved 0.53 s later with it (e4b13 gap 9.8 → 10.33).
2. Every line is a real ElevenLabs eleven_v4 take (table in NARACIJA.md "Ep4 voice"): ONE call per character, cut per line by tools/e4-cut.mjs; the four trg crowd lines too (crowd/c1-el … c4-el.wav). 9 calls, 918 characters, 1 retry (unused).

### Side changes the real voices forced (report)
- Cues re-pinned to real word times (hand word starts, FIXALL in tools/e4-cut.mjs): the 73 % stamp on "posto", recap out after "lajv", coins from "sto"; the tips on "marka" / "Dvije" / "Pola", "Jedno", "Fali", the bulb, "Bježim", knocks → "Dobar dan", "Nema?", "A tu si", "Nije ti to trebalo", the boom → eyes line, the outro all follow the lines (cues are relative to the line times as in v6).
- The trg is 1.35 s longer (boom TB + 6.2 → TB + 7.55; e4t11 gap 16.1 → 17.45): the real crowd lines run longer than the edge ones; c3 / c4 now come after the NIJE VRAĆENO stamp (TB + 4.98 / 6.05; v6 3.9 / 5.0), the crowd laugh moved to TB + 4.25 (it sat on "levat?" / "Snimaj"); the swell starts where it did and is stretched to the boom (crowd/swell-v7.wav, atempo 0.806), at 0.45 (v6 0.75); crowd lines at 1.1 / 1.25 / 1.15 / 1.7 (louder toward the boom: the crowd still grows); shutters 0.36 → 0.2. The camera push on the trg is the same move, 1.35 s longer.
- Sfx that covered words: the tip tings 0.22/0.22/0.16 → 0.07/0.14/0.06 and tip1/tip3 0.25 s long; coin dings 0.07 → 0.045; the client's steps under "NEEE, gdje ćeš?!" 0.55/0.55/0.5/0.45 → 0.3/0.25/0.1/0.1; the "wrong" sting moved after "Fali" (+0.05 → +0.4, 0.16 → 0.1), the face flap 0.16 → 0.1; the impact tail before "Nije" 1.0 → 0.6 s, the lift thud 0.25 → 0.12; the boom tail 2.2 → 1.6 s (it sat on "Ovo"); the card thud moved before "Sezona"; the cape whooshes 0.14 → 0.08, the first whoosh 0.15 s earlier; the clipper buzz 0.12 → 0.08.
- Music: e4n11 duck 14 → 7 (the sad piano still rises between lines; under the narrator −35 dB vs v6 −28); e4b13 duck −4, e4b11 −5, e4t11 −4.
- Line tempos: narrator 1.18 (e4n6 / e4n7 1.12), Tarik / client 1.12, eyes line / Mama / bad guy 2 1.1, bad guy 1 1.0.

### Line starts (s)
n1 0.22 · n10 4.00 · t1 6.95 · n6 9.74 · n7 12.50 · k1 17.70 · t12 18.93 · n11 21.22 · t13 24.31 · b9 30.07 · m3 32.06 · b12 33.41 · b13 44.16 · b11 45.90 · t11 64.70 · n12 66.97. Ping 41.78 · scratch 42.43 · back 43.18 · crowd 57.36 / 58.46 / 60.44 / 61.51 · NIJE 60.16 · boom 63.01 · eyes 63.46.

### Measured
- Whisper large-v3 on the MIX (per line): e4n1 "73% za live i 143 marke bakšiša." · n10 "Još dva dana po 400, palaj!" (voice stem: "Pa live") · t1 "24 sata. Ne spavam." · n6 "Live gleda četvero ljudi…" · n7 "…pola marki." (also on the voice stem: the whispered "-ke") · k1 "Ja idem" · t12 "Ne, gdje ćeš?" · n11 "Tri dana do roka, fali tri i po hiljade." · t13 "Bježim!" · b9 "Dobar dan, gdje je Tarik?" · m3 "Ne, maga." (crying; spectrogram = "Nema ga") · b12 "Nema." (pitch rises 105 → 198 Hz) · b13 "A tu si..." · b11 "Nije ti to trebalo." · t11 "Ovo im nije trebalo" · n12 "Sezona 1 je gotova. Šta da Tarik radi u sezoni 2? Pišite u komentar." Crowd on the mix: c1 "Koja ovaj leva?" (alone: "Koji je ovaj levat?") · c2 "Snimaj, snimaj!" · c3 "Jel to onaj slajd?" · c4 "Bruka, brate!".
- Voice over music + fx per word (250 Hz high-passed, active voice frames): all ≥ 6 dB except the voice-bar onset of "Dvadeset" (the sparkle of the live button) and "marke" at 6.
- Audio map (0.5 s windows): the mix never under −40 dB; music < −50 dB only at 17.0 (the clippers' dead stop), 42.5 (the scratch's dead stop) and 63.0 (the boom's black), as planned since v5.
- Snapshots at every line + the ping, scratch, back, crowd, boom, eyes, card: the bubbles sit with their lines, nothing covers a face.

### NOT verified / simplified
- Not listened to by ear. "Fali" is whispered by the take (and by the retry): lifted +10 dB, large-v3 hears it on the mix, but it is a breathy word. "Bježim!" is excited and high (peak ~330 Hz), not low. The crowd line c1's "levat" is soft on the mix.
- Crowd lines are off-screen sfx (no bubbles), sped ×1.1 like the other characters.

### Weakest line
- e4n11 "…Fali tri i po hiljade." (whispered "Fali", music pulled down under it).
