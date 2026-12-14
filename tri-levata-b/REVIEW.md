# Chairo — "Tri levata u 19:55 (kod-njenih style)" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 4 · 2026-12-14 · renders/v4.mp4 (deliver renders/v4-final.mp4)

**Your note on v3** (verbatim):
> at 00:20 the hands go under frame on phone, also hands look hella weird, going over some content also

**Changed** (only Levat 1's phone shot, 20.25–21.96 s, and its bubble; voices, timing and other shots untouched):
- **The hand:** the old flat hands (thin finger pills lying over the screen, sleeves cut by the frame bottom) are gone. In their place is
  the owner-approved phone-in-hand rig, copied as is: `hand()` from frizer-me-ostavio/lib/film.js (= ne-dodje-b / poziv v11 geometry).
  - It is his right hand (mirror), with a back layer behind the phone (palm + forearm + sleeve) and a front layer over it (thumb on the
    right rim, four fingertips curled round the left rim).
  - Skin P2 SKIN b, sleeve = Levat 1's blue tracksuit `#24308A` (cuff `#1A2466`).
  - The fingertips sit on the left rim and the card's edge only. No text or button is covered.
- **Framing:** the phone is scale 1.4 (was 1.75), centred at x 540, y 1010. The whole phone is in frame: rim y ≈ 404 → 1616, so there
  is 300+ px of margin top and bottom. Only the forearm leaves the frame, as in the approved rig.
  - The last booking content ("Leo's Barbershop" in the summary) ends at y ≈ 1430, and the URL bar at ≈ 1535.
  - The shop and Levat 3 stay visible (soft) around the phone.
- **Bubble:** "A što ne danas?!" now sits above the phone (bottom at y 330, was 400). Only its tail reaches the phone's top rim, so the
  booking and "Termin je zakazan" (21.41 → the drop at 21.76) are fully clear.
- Files: `index.html` (#rigP holds `#hb-l1` / `.ph` / `#hf-l1`), `lib/film.js` (the hand + rig S/RY), `lib/levati2d.js` (the bubble's
  `bot`).

**Measured**
- `npm run check`: 0 errors, 0 warnings.
- 33.6 s. Mix −14.1 LUFS, true peak −2.1 dBTP (unchanged).
- freezedetect (0.5 s): only 29.27 → end, the end card, the same as v3.
- silencedetect (−45 dB, 0.3 s): none.
- 0.5 s sweep: no empty or broken frame.
- Snapshots: every 0.2 s from 19.6 to 22.0 in `snaps/r4/` (qa-snap), plus `snaps/r4/final-20.4/21.0/21.6.jpg` from the final file.

**Not verified:** nobody has watched it in motion at full speed.
- The phone rises in (0.24 s) and drops out (0.2 s) on the old cues. The smaller phone (1.4) makes that move shorter on screen.

**Weakest shot (here):** the bubble's tail points straight down at the phone, not at Levat 1's face. His face is behind the phone in the
blurred world.


## Round 3 · 2026-12-14 · renders/v3.mp4 (deliver renders/v3-final.mp4)

**Your notes on v2** (verbatim):
- "else is pretty good"; ElevenLabs is OK for this film.
- "make sure narration is good and fast, sometimes you will need to drop commas, especially when its written like '..., brate' then the delay from sentence to brate is too much, in that case u drop the comma to keep the fast pace"
- "use mortal combat 'ROUND ONE' 'KO' sounds for the box scene"

**Changed** (voice and the two fight calls only; picture otherwise = v2):
- **Every line is now ElevenLabs `eleven_v4`.** There are no edge voices left. Output is mp3_44100_128 (the account maximum).
  - Each role's emotion is set with audio tags.
  - 3–6 takes per line. Every take was transcribed back with Scribe. The pick is a word-exact transcript, then the shortest natural length.
  - The picked takes are cut from the first word's onset, so a leading [laughs] or breath is left out.
  - Then: your cleanup EQ (`config.voiceEq`, from telefon-otkaz v6) on every line, and `voice.tempo` 1.1 (atempo, pitch kept) on the characters.
  - The announcer has no tempo.
  - The inner pauses are squeezed (`config.squeeze`).
- **Commas dropped in the text sent to ElevenLabs** (config.js `vo[].say` = the sent words). The bubbles and the CTA keep their punctuation.
  - v01 "Pet do osam zadnja mušterija gotova a cura me čeka u autu"
  - v02 "Brate nas trojicu na nulu dvije minute svaki"
  - v03 "Ni selam ni radiš li samo na nulu"
  - v04 "Ajde ba šta se mrštiš nula je to"
  - v05 "Nula je dvije minute ja sam s curom od osam"
  - v06 "Brate jesi ti tu?"
  - v07 "Link je na vratima zakažite se"
  - v10 "Dobro jutro majstore!"
  - v12 "Pošalji ovo svom frizeru a ti napiši jesi li ti nekad bio levat"
- **The fight calls are our own English fighting-game announcer.**
  - This is not ripped Mortal Kombat audio and not an imitation of that game's announcer (copyright; the orchestrator's call).
  - The voice is "Tyler - Energetic Arena Announcer" from the ElevenLabs library (`GyIXYY876myKNtA1j8NI`), with these takes:
    - "[shouting] [epic] Rouuund... ONE!": "Round" is drawn out (0.88 s), and the pause before "one" is cut to about 0.1 s;
    - "[shouting] K.O.!": two separate syllables, "Kay" + "Oh".
  - Then, in `tools/r3-pick.py`:
    - your EQ;
    - +4 dB low shelf at 110 Hz;
    - a synthetic hall (RT about 1.9 s, two slap-back echoes at 0.19 / 0.38 s, 50 % wet).
  - The tail is kept: about 0.7 s after "one" and about 0.3 s after "Oh"; the record scratch cuts the K.O. tail.
- **On-screen type** (same kod-njenih font/stroke, no MK font or logo):
  - "ROUND" slams on "Round", and "1" punches in on "one". The card holds until "one" rings out, under the first two jabs.
  - "K.O.!" replaces "NOKAUT!".
- **Re-timed from the takes.** All cues come from words, so the picture follows.
  - Fight: the bell/switch is 0.08 s before "Round", and the hits keep v2's spacing (one every 0.3 s).
  - The KO straight is 0.15 s before "K". The scratch is 0.24 s after the K.O. tail.
  - The music dead stops are on the scratch and on "cura" (cues mstop/mstop2, unchanged).

**Casting** (all eleven_v4, language bs, except the announcer: en)

| role | voice | id |
|---|---|---|
| Leo (v01 v03 v05 v07 v09 v11 v12) | Ivan - Clear Croatian Narrator (young) | `jJ1MUnCKtrOI23TlUUHc` |
| Levat 1, loud/cocky (v02 v08) | Davor - Conversational, Casual | `kpx2bGcCm6NK1UJ5jxMH` |
| Levat 2 (v04) | Slobodan - Persuasive, Narrative | `adxhr4Ei7ASJ3Cz7fxwX` |
| Levat 3, dopey (v06) | Dominik - Casual (young) | `5yVJCbHWDunWzfyT4PLW` |
| v10 unison | Davor + Slobodan + Dominik layered (0 / +25 / +50 ms, parts 2–3 at −2 dB) | |
| Announcer (ann1, ann2) | Tyler - Energetic Arena Announcer (library) | `GyIXYY876myKNtA1j8NI` |

- The approved narrator id `4vkn1E85GfXGoH86xgU7` is "Sara", a female voice, so it is not used for Leo.
- Marko (either one) is never used.

**Take picks** (sent text → Scribe on the raw take; then Scribe on the line cut from the final vo.wav)

| line | take | sent | raw Scribe | final vo.wav Scribe |
|---|---|---|---|---|
| v01 | v01-1 | `[annoyed] [fast] Pet do osam zadnja mušterija gotova a cura me čeka u autu.` (stab 0.3, speed 1.1) | Pet do osam, zadnja mušterija gotova, a cura me čeka u autu. | Pet do osam, zadnja mušterija gotova, a cura me čeka u autu. |
| v02 | v02-2 | `[loud] [pushy] Brate nas trojicu na nulu dvije minute svaki!` (stab 0, speed 1.12) | Brate nas trojicu na nulu dvije minute svaki. | Brate nas trojicu na nulu dvije minute svaki. |
| v03 | v03-1 | `[deadpan] [annoyed] Ni selam ni radiš li samo na nulu.` (stab 0.3, speed 1.1) | Ni selam ni radiš li samo na nulu. | Ni selam ni radiš li samo na nulu. |
| v04 | v04-3 | `[cocky] [fast] Ajde ba šta se mrštiš nula je to.` (stab 0.3, speed 1.15) | Ajde, baš šta se mrštiš? Nula je to. | Ajde, baš šta se mrštiš? Nula je to. |
| v05 | v05-3 | `[angry] [fast] Nula je dvije minute ja sam s curom od osam!` (stab 0.3, speed 1.15) | Nula je dvije minute, ja sam s curom od osam. | Nula je dvije minute, ja sam s curom od osam. |
| ann1 | ann1-2 | `[shouting] [epic] Rouuund... ONE!` (stab 0, speed 1) | Round one. | Round one. |
| ann2 | ann2-1 | `[shouting] K.O.!` (stab 0.3, speed 1) | KO. | KO. |
| v06 | v06-3 | `[confused] [nasal] Brate jesi ti tu?` (stab 0.3, speed 1.1) | Brate, jesi ti tu? | Brate, jesi ti tu? |
| v07 | v07-3 | `[firm] [fast] Link je na vratima zakažite se!` (stab 0.3, speed 1.15) | Link je na vratima. Zakažite se! | Link je na vratima. Zakažite se. |
| v08 | v08-2 | `[offended] [loud] A što ne danas?!` (stab 0, speed 1.12) | A što ne danas? | A što ne danas? |
| v09 | v09-3 | `[smug] [fast] Jer je danas cura.` (stab 0.3, speed 1.15) | Jer je danas cura. | Jer je danas cura. |
| v10 | v10a-3 + v10b-3 + v10c-3 | `[cheerful] [fast] Dobro jutro majstore!` (stab 0.3, speed 1.15) | Dobro jutro, majstore! + Dobro jutro, majstore! + Dobro jutro, majstore! | Dobro jutro, majstore! |
| v11 | v11-1 | `[smug] [amused] Vidi kako ste fini kad imate termin.` (stab 0.3, speed 1.1) | [laughs] Vidi kako ste fini kad imate termin. | Vidi kako ste fini kad imate termin. |
| v12 | v12-1 | `[excited] [playful] Pošalji ovo svom frizeru a ti napiši jesi li ti nekad bio levat!` (stab 0.3, speed 1.1) | Pošalji ovo svom frizeru, a ti napiši jesi li ti nekad bio levat? | Pošalji ovo svom frizeru, a ti napiši jesi li ti nekad bio levat. |

- **v04:** Scribe writes "baš" because "ba šta" merges into one š. Whisper large-v3 hears "Ajde ba šta se mrštiš, nula je to". Kept.
- **v12 "Pošalji":** 5 of 6 takes came back from Whisper large-v3 as "Pošalje" (Scribe always heard "Pošalji"). The pick, v12-1, is the
  only take both hear as "Pošalji". It is about 0.5 s longer than the fastest take.
- **v03:** first pick v03-3 → the processed line came back "Ni sela/Selena…" ("selam" weak), so it was switched to v03-1. Its
  "selam" is heard by Scribe twice.

**Built / measured**
- 33.6 s (v2 31.1), 1080×1920, 30 fps. Mix −14.1 LUFS, true peak −2.1 dBTP.
- Each line is at −19 LUFS. The music sits at least 21.1 dB under every line.
- Lines run end to end: a gap of 0.06–0.08 s, v03→v04 overlapping by 0.04 s. These gaps are designed sound-only:
  - ann1 → ann2: the fight, 0.76 s after ann1's hall tail;
  - ann2 → v06: 0.55 s (scratch + wave);
  - v09 → v10: 1.70 s (20:00 → 09:00).
- `npm run check`: 0 errors. One warning, `dead_stretch` (the drawn world moves through one proxy tween; as in v1/v2).
- Rendered with `--no-browser-gpu`; final via tools/final.mjs.
- freezedetect (0.5 s): only 29.27 → end, the CTA hold over the blurred scene.
- silencedetect (−45 dB, 0.3 s): none.
- 0.5 s sweep of the final file: no empty or broken frame.
- Chopped-word check (tools/r3-verify.mjs, on vo.wav): every line's last sound frame is −58 to −70 dB, so no cut is louder than −50 dB.
- Stills: `snaps/v3/` (`f-*` from the final file, `s-*` from the composition):
  - 12.75 ROUND;
  - 13.85 ROUND 1;
  - 15.95 K.O.!;
  - 17.6 snap;
  - 18.4 wave;
  - 29.5 / 32.5 CTA.

**Not verified:** nobody has heard it. Check by ear:
- the acting/emotion of each take (picked by transcript and length only);
- whether Ivan reads young/raw enough for Leo;
- the v10 three-voice layer;
- the announcer's size and hall (judged on levels, not by ear);
- whether tempo 1.1 sounds natural.

Tools: `tools/eleven-r3.mjs` (takes + Scribe), `tools/r3-measure.py` (lengths), `tools/r3-pick.py` (cut, announcer chain, words.json),
`tools/r3-verify.mjs` (transcribe back + tail levels). The raw takes are in `assets/vo-takes/raw/cand/` (prompts.json, chars.log: 54 takes,
2 661 characters).

## Round 2 · 2026-12-14 · renders/v2.mp4 (deliver renders/v2-final.mp4)

**Your notes on v1** (verbatim):
- "the boxing part is bad, i dont like how its sorted out, we should do actual boxing and fighting i guess, instead of the cutting and stuff, kind of confusing after fight a guy says something and i cant connect it with the story, lets copy the outro cta layout and idea from 'frizer me ostavio' i like that. so boxing must be quicker, faster, more action filled, actual boxing or whatever, not a fade montage"

**Changed** (only these three things; the rest is v1):
- **The fantasy is now actual boxing.** It is 11.92 → 16.27 s (4.35 s; v1 was 6.5 s). The trimmer uppercut, cape whip, spray and mid-air fade are gone. There is no haircut in the fight.
  - **Entry:** the v05 push carries on into Leo's eyes (twitch + flicker). Then a hard switch to the fight: he tosses the trimmer aside, boxing gloves pop onto his hands, and he puts his guard up and bounces.
  - **The fight, about one hit every 0.3 s:**
    - jab, jab, cross on Levat 1 (12.54 / 12.84 / 13.14; he staggers back, stars);
    - Leo slips under Levat 2's haymaker (13.42), then lands a body shot (13.64) and a hook (13.94; Levat 2 spins, birds);
    - HONK: the CURA ČEKA bar drops (14.11);
    - a big uppercut sends Levat 3 into the air with a full flip (14.30);
    - Levat 1 and 2 charge from both sides, Leo ducks, and their heads bonk: a double KO (14.70). Both slump to the floor with stars and birds;
    - Levat 3 staggers back in, takes the KO straight (15.12) and flies out through the door. Leo puts his gloves up.
  - **Effects:** 2-frame hit-stop on every impact, a shake and a punch-in on every hit, impact bursts, and speed lines on the straight punches. White hit frames (2 frames, 0.55) only on the switch and the four big hits.
  - **HUD:** the LEVATI bar loses a chunk on each hit. The counter climbs 1 → 9 HIT (the bonk counts as two).
  - **Camera:** four continuous moves that follow the action, with no cuts inside the fight:
    - Leo vs Levat 1;
    - a whip left to Levat 2;
    - wide for the uppercut and the bonk;
    - follow the KO to the door.
  - **Announcer:** "Runda prva!" is unchanged. "Završi ga!" and "Savršen fade!" are replaced by one word, "Nokaut!", at the knockout (ann2, the same edge voice chain).
  - **Sound:** a CC0 punch on every hit (punch-k3/k4/u1/u5 from tri-levata/assets/sfx/dl, Freesound CC0, licences in tri-levata/REVIEW.md), plus the bell, the honk, birds and the door kick. The music runs under all of it.
- **The snap-back now connects.**
  - **Setup:** during v04, Levat 3 wanders up and stands next to Leo, so he is beside him through v05.
  - **The cut:** the record scratch cuts back to Leo's SAME eye shot and the SAME frame as just before the fantasy (same face, trimmer in hand) for 0.25 s. Then comes the blank stare.
  - **The wave:** Levat 3 waves his open hand in front of Leo's eyes, drawn over Leo, from 16.35. His other hand is in his nose. The camera pulls back (16.57 → 17.1), and all three are untouched: Levat 2 in the chair, Levat 3 beside Leo, Levat 1 at his spot.
  - **The line:** "Brate, jesi ti tu?" plays over the wave, word for word. Leo blinks and snaps out of it on "tu" (17.97).
  - **After:** Levat 3 steps aside as Leo points at the door. The music dead stop still lands on the scratch (16.25 → 18.09, back on the point).
- **The outro is frizer-me-ostavio's.** The kod-njenih end card (chair mark, FRIZER, besplatno pill) is removed. Instead, frizer-me-ostavio's #endg/#endq CSS + layout + timing, copied as is:
  - glass blur + dark over the still-playing morning cape shot from 27.16;
  - the whole block at once, centred: "Pošalji ovo / svom frizeru." · "Jesi li ti nekad / bio levat?" · gold "Napiši u komentar ↓" · the white pill "Frizeri: Chairo je besplatan · link u biu";
  - spoken by Leo (v12, edge-tts Goran): "Pošalji ovo svom frizeru, a ti napiši, jesi li ti nekad bio levat". It has commas only: no "." or "?" inside a TTS line;
  - the film ends 0.6 s after the last word.

**Built / measured**
- 31.1 s (v1 32.3), 1080×1920, 30 fps. Mix −14.0 LUFS, true peak −1.7 dBTP. Music ≥ 20.8 dB under every line.
- `npm run check`: 0 errors. One warning, `dead_stretch`, the same kind as v1: the drawn world moves through one proxy tween.
- Rendered with `--no-browser-gpu`; final via tools/final.mjs.
- freezedetect (0.5 s): only 27.7 → end, the CTA hold over the blurred scene.
- silencedetect (−45 dB, 0.3 s): none.
- 0.5 s sweep of the final file: no empty or broken frame.
- Lines run end to end (≤ 0.1 s), except where v1 also has gaps: ann1 → ann2 (the punches), ann2 → v06 0.54 s (scratch + wave), v09 → v10 (20:00).
- Transcribed back, Whisper large-v3 on lines cut from vo.wav:
  - ann1 "Runda prva";
  - ann2 "Knockout" (= Nokaut);
  - v06 "Brate, jesi ti tu?";
  - v12 "Pošalje ovo svom friziru, a ti napiši jesi li ti nekad bio levat". medium hears "Pošalje … frizeru". The edge stand-in's "Pošalji" ending sounds like "-e": check it by ear.
- Stills: `snaps/v2/` (from the final file).

**Not verified:** nobody has heard it. Check by ear:
- the punch SFX density and level under "Runda prva";
- "Nokaut";
- the scratch → v06 gap;
- v12 "Pošalji".

## Round 1 · 2026-12-14 · renders/v1.mp4 (deliver renders/v1-final.mp4)

**Your notes** (timestamp + what you felt, in your own words; "feels slow at 0:07" is perfect):
-

**Changed:** first build. Same story and lines as tri-levata v2, now made fully in the kod-njenih style.
- **Engine:** kod-njenih's drawn 2.5D world. `lib/levati2d.js` is ported from `njenih2d.js`: multiplane camera, pans, pushes and whips with
  motion blur, no slideshow cuts. Figures come from people2d (kod-njenih). The arms are drawn shoulder → hand, so no hand floats.
- **Speech bubbles:** centred and large, the tail turns to the speaker, no moving mouths. v10 is one bubble with three tails.
- **The shop:** kod-njenih's room, kept almost as is.
  - Cream striped wall, blue wainscot, warm wood floor, red chair, mirror + shelf, an ink "LEO" board with gold type.
  - The price list is in KM.
  - Added: a window with the cura's car at the kerb, a bench, a glass door with the ZAKAŽI ONLINE / QR / chairo.app/book/LEO sticker and
    OTVORENO, and a light switch.
- **The levati:** new looks in the kod-njenih drawing style.
  - L1: tracksuit, backwards cap over overgrown curls, phone in his hand.
  - L2: puffer, gold chain, shag hair.
  - L3: hood up over a shaggy fringe.
  - Leo: fade, beard, dark tee; a blue puffer when he leaves.
- **Frame 0:** kod-njenih has no headline, so it is designed in its type: an ink board with gold "FRIZER, 19:55" and a gold pill "CURA ČEKA U
  AUTU.". Leo speaks from 0.0 s.
- **The fantasy:**
  - Our own HUD in kod-njenih fonts and colours (ink boards, gold, cream). LEO / LEVATI ×3 bars, a 19:56 timer, a CURA ČEKA bar that
    drains, a combo counter.
  - The announcer words are big gold type with a thick ink stroke.
  - The tint, 2-frame hit flashes and a shake on every hit.
  - The hits: uppercut (L1 flips, then a shaved stripe + stars); cape burrito spinning out the door (L2); spray → slip → up (L3); the
    mid-air fade with speed rings and flying hair; a clean frame with the new fade at 16.2–16.7; the landing on the bench, sitting, with
    birds.
- **Snap and booking:**
  - The snap is a hard cut to normal light; L3 picks his nose.
  - The booking is tri-levata's web-booking copy on a held iPhone: L1's hands with tracksuit sleeves, taps answered ≤ 0.05 s,
    Screens.reveal().
- **20:00 and after:**
  - Lights off on "cura".
  - One 20:00 street shot: ZATVORENO, the clock through the glass, Leo runs to the car, the car door, the cura smiles.
  - A whip to 09:00: daylight, the three sitting straight with hands on knees.
- **End:** kod-njenih's silent end card, verbatim. The chair mark is on a black circle, then "Napiši u komentare", FRIZER and the
  besplatno pill, with a comment icon and an arrow. v12 is not spoken.
  - **Deviation from memory.md:** memory says the end is always the glass quick CTA. The owner asked to copy kod-njenih fully, so this film
    uses kod-njenih's end card.
- **Sound:**
  - kod-njenih's real funk track (`assets/audio/music-funk.wav`), with dead stops (kod-njenih `music.edit.stops`):
    - from the snap (18.45) until Leo points (20.45);
    - from the lights-off (23.88) until the whip to the morning (25.51).
  - No synth music and no ambience beds.
  - SFX are quiet, at kod-njenih levels; the CC0 set is from tri-levata (licences: tri-levata/REVIEW.md).

**Built / measured**
- 32.3 s, 1080×1920, 30 fps. Mix −14.1 LUFS, true peak −1.6 dBTP. Lines at −19 LUFS; music ≥ 19.5 dB under every line.
- `npm run check`: 0 errors. The warnings are the same kinds kod-njenih has: `negative_z_index` (.sweep) and `dead_stretch`. The check
  cannot see the drawn world, which moves through one proxy tween.
- Rendered with `--no-browser-gpu`.
- freezedetect (0.5 s): only 30.47 → end (the end-card hold).
- silencedetect (−45 dB, 0.3 s): none.
- Frame-difference scan: every spike is a planned whip, set change or 2-frame hit flash. 0.5 s sweep: no empty or broken frame.
- Voice: edge-tts stand-ins, no ElevenLabs.
  - Leo bs-BA-GoranNeural +22 %.
  - L1 hr-HR-SreckoNeural +24 % +12 Hz (loud).
  - L2 Goran +16 % −20 Hz (cocky).
  - L3 Srecko −6 % −26 Hz (dopey).
  - Announcer Goran pitched ×0.88 + short echo.
  - v10 = the three mixed.
  - No "." "?" "!" inside a TTS line.
- Transcribed back (Whisper `--free --whole`, each line cut from vo.wav). Matches word for word except:
  - v03 "na novo" (na nulu);
  - v05 "sturom" (s curom);
  - v06 "jesti" (jesi);
  - v08 "Ašto" (A što);
  - v10 "maestro je" (majstore; the 3-voice unison smears it);
  - ann3 "fejt" (fade; same as tri-levata).
- Snapshots: `snaps/v1/` (from the final file). kod-njenih reference stills: `snaps/kod-njenih-ref/`.

**Not verified:** nobody has heard it. To check by ear:
- the music stops and restarts;
- the announcer;
- v10 unison;
- the voices told apart by pitch only;
- SFX sit under the voice (measured).

**Weakest shot:** 24.45–25.5, the 20:00 exterior. Leo is small (camera k 1.25) and the cura is a tiny face in the car window. Fix: a
tighter, two-step framing (the door → the car).
Also weak: 12.0–13.0, the fantasy wide. The figures are small under the HUD, and L2 is half out of frame at the left.

