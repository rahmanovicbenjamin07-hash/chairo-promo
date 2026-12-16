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
