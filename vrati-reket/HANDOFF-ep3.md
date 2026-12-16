# Vrati reket: handoff for episode 3 (written 2026-12-16)

Read this first, then `SERIES.md` (bible + **Arc** section), `episodes/ep2-SCRIPT.md` (the ep2 script as built), the ep2 rounds in `REVIEW.md` (12 rounds of owner notes, the best record of what the owner wants), `NARACIJA.md` (ep1 + ep2 voice tables), `.claude/video/memory.md` ("Never do" overrides everything) and `.claude/video/elevenlabs-notes.md`. `HANDOFF-ep2.md` still holds the project mechanics (engine, build, render, Telegram ffmpeg command).

Follow the video-playbook as orchestrator. The order is: get the owner's inputs → pitch the ep3 script as a table (who · line · picture · DUG) → owner approves → builds run in subagents → one render per round (`renders/ep3-vN.mp4` + `-tg.mp4`) → build ONLY the owner's notes and recommend any creative fixes.

## Where ep2 ended
- Final: `renders/ep2-v12.mp4` (50.33 s, 1080×1920, 30 fps) + `ep2-v12-tg.mp4`. Approved after 12 rounds. Not committed yet (ask first).
- Ep2 story: recap stamp "VI STE IZABRALI · A · 77 %" (DUG 5.000 → 5.500) → the 3rd guy (Jusuf voice, long leather coat, toothpick) sells clippers out of his coat → basement: the 3rd guy on the broken sofa, bad guys 1+2 come down the stairs, a silent tense three-way stare, the bulb bursts → Tarik, disappointed, to camera: "…Investitori." → 3 days of YouTube tutorials, no sleep, coffee mugs piling up, a fade on the teddy (DAN 1 → 4) → Haris: "Popravi ovo. I ne pričaj." → "GOTOVO ✓" game beat, but the middle stays empty: "A sredina? Vrati mi kosu u sredini." / "Druže, nije ti ovo GTA." → "Gdje si učio šišat?" / "YouTube." (Haris pays, annoyed) → "Ljudi iz komentara su ostavili bakšiš. Dvadeset šest maraka." (BAKŠIŠ jar) → split-screen timelapse: +10, +10, client 3 "Platit ću ti sutra." (+0) → "Za deset maraka trebaš šišati pedeset ljudi dnevno, a zadužio si se za još petsto maraka." (TREBA 544 KM/DAN) → 3rd guy: "Petsto? Vraćaš sedamsto." (+200) → "Sumnjivi lik ti je udario kamatu. Ostalo ti je deset dana. Šta ćeš uraditi? Digni cijenu na dvadeset maraka ili radi od sedam do ponoći. Pišite u komentar."
- **Counter at the end of ep2:** DAN 4/14 · DUG **5.644 KM** · 10 days left · TREBA ~544 KM/DAN. PLAĆENO shows one decimal (small amounts don't show as whole percentages).
- **Ep2 vote:** A = "Digni cijenu na 20 KM" (manje ljudi, više para) · B = "Radi od 7 do ponoći" (više ljudi, nema spavanja).
- **Comment rule since ep2:** 1 comment = 1 KM in tips (bakšiš), and tips come OFF the debt. The card says "Svaki komentar = 1 KM bakšiša".

## What ep3 needs from the owner before scripting
1. Which option won (A or B) and its % for the recap stamp.
2. The combined TikTok + IG comment count for ep2 (= KM of tips off the debt).
3. Then pitch the ep3 script for approval.

## Ep3 plan (from the Arc, not approved as a script)
- **Ep3 is the big WIN.** Chairo is the turn: his day fills up by itself and the bar finally jumps. The story must create the problem Chairo solves. Ep2 did NOT really show booking chaos (the phone was only background in the timelapse), so ep3 has to show that pain on screen first, coming out of the winning option:
  - A won (20 KM): fewer, pickier clients expect a proper time slot, and his chaotic phone loses them.
  - B won (7 to midnight): more people than he can schedule, so overlaps, people waiting on the stairs, no-shows.
- The app is mentioned casually. It's real Chairo UI (`_template/README.md` §6 app truth, `lib/screens.js`, design boards), held in Tarik's hand in the scene and never floating full-screen.
- Setback idea from the Arc: **Amra books a cut… for the sushi driver.** Whether he does him dirty or clean is a natural ep3 vote.
- Show the math every time (DUG, PLAĆENO, TREBA/DAN), so viewers can see it will be "close but possible". Every episode needs one unexpected setback and ends on a number worse than viewers hoped.
- Arc after that: ep4 is a big group job (matura/wedding) and the knockoff clippers from the 3rd guy die. Ep5 is day 14, a few hundred KM short, and the comments close the gap → he PAYS (show the happy ending) → final gag: the bad guys book their own haircuts through Chairo.
- Vote options must be long-term decisions that come out of a problem the episode actually SHOWED. The owner rejected one-off actions ("ošišaj sumnjivog lika da skine kamatu") and options the video never set up ("uzmi Harisa za telefon", "šišaj maturu").

## Set state carried into ep3
- Basement: `sofa: "broken"`, photo crooked + cracked (`posePhoto`), **bulb broken** (`poseBulb` state "broken"; ep3 can fix it in-story), `shop: ["chair", "tools"]` (clippers on a towel, propped mirror, BAKŠIŠ jar). Add more shop upgrades as he grows.
- Cast: Tarik, bad guys 1+2 (`CAST.BG`), the **3rd guy** (new in ep2: tall, skinny, long black leather coat, toothpick, sunglasses), Haris (stripe fixed, fade), Mama, Amra, the sushi driver, client 3.
- New ep2 HUD: the debt bar + PLAĆENO, the TREBA X KM/DAN readout, the recap stamp (`HUD.recap`), and mouth flaps (used only on client 3, on the owner's request).

## Voices
| Role | Voice | ID |
|---|---|---|
| Narrator (2nd person) | Dominik | `5yVJCbHWDunWzfyT4PLW` |
| Tarik | Ivan | `jJ1MUnCKtrOI23TlUUHc` |
| Bad guy 1 | Davor | `kpx2bGcCm6NK1UJ5jxMH` |
| 3rd guy | **Jusuf** (deep; Martin was too light) | `mP6GNwIkel9neaN9zZIg` |
| Haris | Slobodan | `adxhr4Ei7ASJ3Cz7fxwX` |
| Mama | Sara | `4vkn1E85GfXGoH86xgU7` |
| Client 3 | Marko "Conversational, Detached" | `peXmQaCErbfrWCM5FqjH` |
Don't use: Adnan `FXFcxnjikw0naYO1PPrU` (echoey, "bathroom") or Marko `ocaele7kOTNS1wQzhbSM` (echoey).

**ElevenLabs is OFF until the owner says "generate" for that episode/round.** The ep2 handoff said it was "on for the series", and ep2 v1 was voiced without asking, which made the owner angry. Draft rounds use edge-tts stand-ins (bs/hr voices, never sr-RS), switchable per line in `voice.map`. Once approved: one take per line, Whisper check, at most one retry, and log every call.

Pronunciation lessons: the TTS text gets "Jutjub" and "getea" while the bubbles show "YouTube"/"GTA". Dominik reads "raja" as "rađa" every time, so reword it ("ljudi"). A `to:` cut can land inside a silent "t" closure and chop a word ("sedams-"), so check the level at every cut.

## Owner preferences learned on ep2 (on top of ep1's)
- **Gaze:** characters look at the person they talk to. NEVER the ep1-style "eyes drop to the bottom-left, hold, then to camera" beat. The owner flagged it 3 times; it's in memory.md "Never do".
- **No punch-in close-up for a throwaway line.** Keep the wide and say it fast.
- **Tension beats need sound + angles:** footsteps that are actually steps (×3–4), a record stop, a heartbeat/drone, low angles, the bulb bursting.
- **Stamps/stickers must be hidden until they hit**, with no pre-visible frame.
- **Things the owner caught:** missing legs (the scene must draw seated legs; the helper hides them), scenes bleeding into the previous shot's last frames (switch each scene on exactly at its cut), people entering through walls instead of the door, a pose snapping on a scene's last frame, props that don't read (energy cans → coffee mugs), bubbles touching the HUD or sitting too high, a progress bar nobody asked for.
- **Twists:** the owner wants more surprise. The GTA beat was his idea. Expect him to add twists, and pitch 1–2 real-life ones in the script (no sitcom reveals).
- **Faces follow the line:** scared vs disappointed, and an annoyed (not smiling) client paying.
- **Length:** ≤ ~50 s. Ep2 is 50.3 s.
