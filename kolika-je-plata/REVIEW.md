# Kolika je plata? · REVIEW

## Round 1 · v1 · 2026-12-27
**Script:** v1, approved by the owner ("ok go on build"), word for word. 46.8 s with the outro (brief: about 35-45 s). The voices are at a normal speed; the length comes from the action beats (Germany, the crashes, the run-up, the silence). If it must be shorter: Faruk's question (l6) first, then the run-up.

**Built:** new set (big shop window behind the bench and the chair), new hero Edin with three heads (overgrown, half, finished), Dino, Tarik, Faruk, Senad, Kenan as in sjedi / na-nulu; `lib/cars.js` (saloon without logo or plate with damage states, old van, lamp post); Germany insert with the booking screens (uto 29.12. u 11:00; strings, row labels and the countdown read against bsaas-app ae53daf).
**Voices:** free edge-tts. **No music.** 59 sounds, all Freesound CC0, licence read on each page (`source/sounds.md`).

**Changed while checking**
- Second crash → hug: 0.4 s more, so that the tear can be seen (it had 0.18 s).
- Senad leaves in a hurry, no smirk (he is not nasty). Tarik horrified instead of angry. Kenan proud, not smug.
- The free voice said "mirni sam" (l20), "moje" (l18), "tiško" (l17): the `say` texts are written so that it says the right words. **Check these three with Whisper again after any change of voice.**

**Measured:** −14.3 LUFS, true peak −2.2 dBTP. Loudest effects: crash 2, crash 1 (1.1 dB less), gasp, brake. Voices 9-19 dB over the effects while they sound, l18 6 dB (the brake sits in its pause). One silence, planned (after "MOJ JE!"). `npm run check` 0 errors, 1 known false warning (`dead_stretch`: it does not see a picture drawn as a function of t).

**NOT verified:** nobody has listened to it. By ear: does crash 2 sound like ONE crash, is the gasp a group of men, does the lamp post groan like metal, is the breath before "Hiljadu i dvjesta" Edin's. Whisper hears "gurnuti" as "burnuti" and l6 "Ima l' tamo" unclearly (both have a bubble).

**Weakest:** Senad's exit (0.24 s, no back view) · Edin holds the key almost still for about 2 s in l1 · Dino half stands up from the bench in l4, l11, l14.

**Own additions, for the owner to judge:** a pigeon on the lamp post that flies off at the second crash (`BIRD`, `poseBird`) · Edin glances at the men on "svi će" (l8).

**Posting:** keep some days between this film and `drzi-ovo` (also a vehicle outside a shop window). Before about 10 January 2027.

### Owner's notes on v1 (2026-12-27)
> "from 00:26 everything goes downhill, noone understands its the guys from chair car from that sentence, then the hitting and him barely caring, i mean car hitting can be cool but its somehow weird, also sentence at the end we give the app like its a problem "termin sam zakazao mir nisam" we shouldnt mention mir or whatever in this negative context"

- Nothing named before 0:26: l1-l13 stay as they are.
- New second half written in `NARACIJA.md` ("v2"), approved by the owner ("ok good go build").

## Round 2 · v2 · 2026-12-27
**Changed (only from 0:26 on; l1-l13 and their picture and sound are as in v1):**
- l14 to us: "Moj je! A rekao sam im hiljadu i dvjesta!" with the car key; the car's lights blink behind him as in frame 0.
- ONE crash (tail and lamp post 0.15 s apart) instead of two. No smile, tear, hug, run-up, brake; the lamp post no longer falls at the end.
- "MOJ AUTO!": out of the chair, hands on his head; then a NEW set, the shop window from the street: he slams into the glass over his wrecked car and slides down it, the four stare from behind.
- Last line: "Auto ide limaru. Al' prvi put sam za praznike ošišan bez čekanja.", his hand goes over the new haircut.
- Senad walks out of frame (0.75 s; weakest shot of v1).

**Measured on v2-final.mp4:** 47.7 s, 1080x1920, 30 fps, −14.3 LUFS, true peak −1.5 dBTP. Loudest: crash −5.6, slam on the glass −7.4, gasp −7.4 dB. Voices 8 dB or more over the effects ("MOJ AUTO!" 14). `npm run check` 0 errors, the known false warning. All cuts clean, no one-frame flashes. Whisper: l13-l18 and cta all right, "gurnuti" too (spelled "malo... gurnuti").
**NOT verified (nobody has listened):** one crash or several sounds · does the slam sound like a body on a window · is the squeak on the glass funny or annoying · Whisper hears "mir" in l3 only in context (same take as v1).
**Own additions, for the owner to judge:** the lights blink on "Moj je" · the shot from the street (the script said "runs to the window").
**Weakest:** the last line is 4.2 s with little movement until the hand on the hair · Senad's walk out has no visible steps.

## Round 3 · v4 · 2026-12-27
**Owner on v2:** "at 00:28 we should do sum like "ne smijem im rec da je moj, inace je gotovo" and generate voices". Nothing else named.
**Changed:** l14 = "Ne smijem im reć da je moj, inače je gotovo!" (replaces the whole line; "Moj je!" would say it twice); the car blinks on "moj". All voices ElevenLabs v4, one call per character: Edin = Luka, Dino = Dominik, Tarik = Martin, Faruk = Davor, Kenan = Ivan, Senad = Boris; 6 calls, 909 characters, no retry. Pictures and sounds unchanged, they moved with the voices.
**In the cut, no credits:** the swallowed end of "Ničiji" lifted 5-9 dB, street noise at the door 6 dB lower while Senad speaks (Whisper heard "Nići?" on v3); "MOJ AUTO" at tempo 0.82 (0.95 → 1.2 s), the rest 0.95-1.12.
**Measured on v4-final.mp4:** 46.5 s, 1080x1920, 30 fps, −14.3 LUFS, true peak −1.9 dBTP; 5.5 syllables/s; crash loudest (−5.6 dB); every line at least 9 dB over the effects while voiced. `npm run check` 0 errors, the known false warning. All cuts clean. Whisper large-v3: every line right (l7 "Kad ćeš" runs together as "Kaćeš", natural).
**NOT verified (nobody has listened):** the acting, above all the panic in l14 and the shout in l16 · the open points of round 2 (one crash, slam, squeak).
**v3** = the same with "Ničiji" unclear, not shown. **Weakest:** "Hiljadu i dvjesta" is said quickly (1.1 s) for the line the plot hangs on.

## Round 4 · v5 · 2026-12-27
**Owner on v4:** "at 00:37 when they take stuff, we should not do anything extra, but make client sad and he is telling the outro "auto ide limaru..." · 00:32 guy leave shop in front of the doors, also the "moj auto!" the voice there is so modified weirdly somehow it aint fitting for the moment at all · "...inace je gotovo" then we do some mouth animation and keep him longer than he should be on screen, this scene should cut earlier"
**Changed:** (1) "A kolika je rata?" and the second lean-in are out, also the hand over the hair; Edin sad, Kenan sorry for him. (2) Senad steps back into the doorway and walks off outside, behind the wall and the window; the door shuts. (3) "MOJ AUTO!" = new take, tempo 1, no `fx` (v4 had tempo 0.82 + the "shout" drive); "Auto ide limaru…" from the same call, sad. 1 call, 107 characters (Luka). (4) Cut to Senad 0.03 s after "gotovo" (v4: 0.5 s later).
**Measured on v5-final.mp4:** 45.3 s, −14.4 LUFS, true peak −2.0 dBTP, crash loudest, "MOJ AUTO!" next voice-wise (−8.7 dB); check 0 errors, the known false warning; all cuts clean. Whisper: all right except "Ničiji?" → "Nići?" (flips with the cut; same take as in v4, the owner had no note on it, left alone).
**NOT verified (nobody has listened):** the new shout and the sad line.
**Weakest:** the last shot stands still for 5 s (only his face and Kenan's hand).

## Closed · 2026-12-27
**Owner on v5:** "were done". v5 is the final film: `renders/v5-final.mp4` (45.3 s). Nothing changed after that render.

## Round 5 · v7 · 2026-12-27 (reopened by the owner; v6 = own check render, not shown)
**Owner on v5:** "it should be in 1.1x / the "moj auto" should be stronger more emphasized / outro should be something related like "frizeru nek..." and something about dijaspora or whatever so barbers know its bout them and we can myb showcase problem shown in this video". On the three outro lines offered: "outro card and all stays the same just the narration over it changes a bit, we can do the third one".
**Changed:**
- **1.1x:** `speed: 1.1`, picture, pauses and every v5 line exactly v5 / 1.1, pitch unchanged. Only the new scream keeps its natural tempo. (v6 held ten lines back at 6.2 syllables/s and was only about 5 % faster: the owner's number counts, not our limit.)
- **"MOJ AUTO!":** new Luka scream (about 420 Hz, v5 310), 4.5 dB over his talking (v5: 2), no effect, no stretch; camera crashes in and shakes, eyes and mouth wider, words in a jagged burst, whoosh + one low hit; he runs at the glass still screaming, the slam ends it.
- **Outro:** card unchanged; he says "Frizeru, nek te dijaspora ne zove tek kad stigne. Klikni link u bio, tamo imaš aplikaciju besplatno." ("aplikaciju besplatno" = the owner's ending from samo-nemoj-zvat.)
- **l13:** street and clipper lower under "Zatvorio me", it lost its last syllable at 1.1x.

**Measured on v7-final.mp4:** 45.3 s (the longer outro and scream use up what the speed saves), −14.3 LUFS, true peak −1.3 dBTP, crash > slam > scream in loudness, 18 cuts clean, `npm run check` 0 errors (known false `dead_stretch`). ElevenLabs: 2 calls, 195 characters, no retry.
**NOT verified (nobody has listened):** the scream, the outro tone, the speed.
**Weakest:** "Chaira" in l2: Whisper hears "Čeina" in the mix (right on the voice alone; v5 "Čeira"). Less certain too: "plata" (l4), "stigne" (outro).
**Back to v5 / v6:** `versions/`.
**Owner on v7:** "yes commit it and push".
