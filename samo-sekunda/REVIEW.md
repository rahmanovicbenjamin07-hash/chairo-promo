# Chairo — "Samo sekunda" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 9 · 2026-12-23 · renders/v9.mp4, v9-final.mp4 (coordinator's fix on v8)

"Drž' se." bubble: in v8 the re-timing anchored it before the camera move, so it sat to the right with a long thin tail. Now above Kenan's head (cx 640 → 270 in episodes/sekunda-picture.js).

**Measured:** 54.35 s · −13.9 LUFS · −5.3 dBTP · check 0 errors, 1 warning (dead_stretch, as before) · audio identical to v8-final (same MD5) · picture differs from v8 only at 37.8-38.6 s.
**Not verified:** not listened to, not played back, not seen on a phone.

## Round 8 · 2026-12-23 · renders/v8.mp4, v8-final.mp4 (camera after "Gore.", real voices)

**Owner's words:** "at 00:25 when guy says gore camera moves up then insta snaps back weirdly, thats the only weird part i see else is ok u can fix that and generate voices"

**Camera**
- After "Gore." the camera goes up to the hole, holds, then comes down in one eased move (27.4-28.1) as the phone rings and Kenan looks down. It settles before his foot lifts. The clipper hand and the clock now move with it; his face changes as the ring starts.
- Same fault at line 20 ("Harise, ne zovi."): a jump closer to Kenan. Now an eased push-in (29.5-30.1).
- Every frame was checked for camera jumps. What is left are cuts to another place, plus two inside the shop, left as they were: end of the split screen (24.7) and the cut to the door when Sara comes (45.4).

**Voices:** ElevenLabs v4. Kenan + outro Ivan, Tarik Martin, Haris Slobodan, Adnan Dominik, Dino Davor, Sara Sara. 6 calls, 1184 characters, 0 retries. Owner's EQ from memory.md; tempo 1.0-1.25. Line 7b reuses the second "ne može" of line 3. Screams and groans are now Adnan's and Dino's own voices; the Freesound recordings are not used any more.
**Timing:** 54.4 s (+2.2): the real takes are longer. All cues follow the voices.
**Measured:** −13.9 LUFS · true peak −5.3 dB · check 0 errors, 1 warning (dead_stretch, as before) · seat 0 backwards frames before "Gore." · silence only after "Gore."
**Whisper on the final:** large-v3 hears every line right, except "vidiš šta" as "vidi šta".
**Not verified:** nobody has listened to it or watched it on a phone: acting, screams and groans need the owner's ear.
**Weakest points:** the last "e" in "U pet ne može" is very weak · "vidiš šta" runs together · line 2 is the fastest (tempo 1.25)

## Round 7 · 2026-12-23 · renders/v7.mp4, v7-final.mp4 (screams, groans, outro higher)

**Owner's words:** "as they hit the floor face down they should prosb go like "ajjjj" and while falling like "aaaaa" u know some effect with voice or sound whatever" · "also lift a bit the outro content its too down"

**Changed**
- Screams "Aaaaa!": Adnan 39.33-40.39, Dino 39.44-40.64 (deeper). Thin and quieter in the sky, brighter and louder after the cut (40.01), cut off by each one's own splat. One bubble each in the sky.
- Groans "Ajjj...": Adnan 40.79-41.35, Dino 41.07-41.77 (lower; runs into the first clipper stroke at 41.17). Head lifts a little, a foot kicks. One shared bubble. Kenan glances down with the first groan.
- The tip-out, fall and beat on the floor are 0.50 s longer in total (sky +0.12, shop fall +0.10, groans +0.28). Sky camera a little higher so the bubbles fit.
- Outro block moved up 190 px as one unit. Measured on the last frame: top 610, bottom 1262, centre 936 (of 1920).

**Sound sources, all CC0 1.0 (licence read on each sound's own page)**
| Used for | Freesound | What was done |
|---|---|---|
| Adnan's scream | 856147, riippumattog, https://freesound.org/people/riippumattog/sounds/856147/ | trimmed, filtered |
| Dino's scream | 855877, riippumattog, https://freesound.org/people/riippumattog/sounds/855877/ | slowed to 0.72 (lower), trimmed, filtered |
| Adnan's groan | 103072, iggy1345, https://freesound.org/people/iggy1345/sounds/103072/ | see below |
| Dino's groan | 171758, deleted_user_2104797, https://freesound.org/people/deleted_user_2104797/sounds/171758/ | a little lower, see below |

No free groan with a clear "aj" was found, so tools/groans.py keeps the real man's breath, pitch and loudness and takes only the mouth shape a -> j from a free edge-tts "Aaaaj". Both are muffled above 2.6 kHz.

**Measured:** 52.2 s (+0.5) · −14.2 LUFS · −5.3 dB peak · check 0 errors, 1 warning (dead_stretch, as before) · per 0.1 s: screams −19 in the sky to −12/−13 at the splat, groans mostly −14 to −18, voices typically −15 (loudest −8)
**Whisper:** all lines after the quake are heard. Adnan's groan alone = "Aj!" (two models); Dino's groan alone is not recognised as "aj" by either.
**Not verified:** nobody has listened to it. How the screams and groans sound to a person (funny or not, natural or not) is unknown. Not played back, not seen on a phone.
**Weakest points:** Dino's groan (robotic risk, partly under the clipper) · both screams are by the same performer, told apart by pitch · the falls still pass behind Kenan · the two overlap for about a second, so they may blend into one scream

## Round 6 · 2026-12-23 · renders/v6.mp4, v6-final.mp4 (the two who fall in)

**Owner's words:** "only weird part for me right now is the 2 guys jumping also with haris from the ceiling on 00:36 we should drop them in the shop with the chair somehow or make them face plant the floorbcs of the chair hitting "earthquake" bcs right now they aint connected with the story here"

**Changed (37.2-42.9 s):** Tarik drops alone · THUD 38.77: bigger jolt, lamp, sign, clock and bottles move, dust ring, plaster from the hole, Kenan hops · 39.13-39.89 sky: the shock bends the poles from the bottom up, both look down, panic, tip out, the chairs stay · Adnan face-plants at 40.17, Dino at 40.42, in front of the bench · Kenan glances at them, first clipper stroke 40.67 · they lie there through the haircut (a slow breath, one foot twitch each) and are half visible, blurred, under the outro. The door shot does not show that floor. One wider framing for the haircut.
**Sound:** lower thud + short rumble, bottle rattle, pole rattle and rumble in the sky, two body splats with a cape flap. All from files already in assets/sfx. No music.
**Measured:** 51.7 s (+1.2) · −14.2 LUFS · −5.3 dBTP · check 0 errors, 1 warning (dead_stretch, as before) · sound identical to v5 up to the thud (38.77 s) · picture up to the lever (37.03 s): 806 of 1111 frames identical, the rest differ in at most 0.08 % of pixels · Whisper hears all lines after the quake.
**Not verified:** not listened to, not played back, not seen on a phone.
**Weakest shots:** the falls are fast (about 0.3 s each) and pass BEHIND Kenan's head and body · Dino's hand lies on Adnan's hair · Tarik and Kenan are smaller during the haircut than in v5 · the chair turn is still a 2D squash

## Round 5 · 2026-12-23 · renders/v5.mp4, v5-final.mp4 (outro only)

**Owner's words:** "lets change outro to not be napisi frizer u komentar but instead call them to the link in bio bcs thats our website with all the needed data"

**Changed:** voice: "Nek ti klijenti zakazuju sami preko aplikacije. Klikni link u bio, tamo imaš sve." (free edge-tts, same settings) · screen: "Klikni / LINK / u bio", the same chip, chairo.app at 52 px, bold and fully opaque (was 38 px at 85 %). LINK is 290 px (FRIZER was 216), so it is about as wide as the chip.

**Measured:** 50.5 s · −14.2 LUFS · −5.3 dBTP · check 0 errors, 1 warning (dead_stretch, as before) · voice 45.57-49.80, card fully in at about 45.9, "bio" spoken at about 48.5 · all five rows centred within 1.5 px · Whisper (two models) hears "Klikni link u bio, tamo imaš sve."
**Same as v4 before the outro:** sound identical sample for sample up to 45.4 s in the final (45.57 s in the mix). Picture up to 45.6 s: 953 of 1368 frames identical, the rest differ in at most 0.08 % of pixels by more than 12 levels (picture code unchanged).
**Build note:** the mix gain is now fixed at 7.2 dB in tools/build.py, so a new outro cannot change the level of the film. If other sounds change, check the loudness again.
**Not verified:** not listened to (including how "bio" sounds), not played back, not seen on a phone; what the link in the bio opens was not checked.

## Round 4 · 2026-12-23 · renders/v4.mp4, v4-final.mp4 (owner's 3 notes)

**Owner's words**
- A. "he should be pumping like mini steps from the start almost, not just like when he answers, should be like continous motion of him stepping and this guy going up, then when needed you intensify the move"
- B. "dosao samo na konture" should be something different, maybe simpler, like "dosao samo na frizuru"
- C. "from 00:34 to 00:36 like the app and stuff its too bland and boring weird looking somehow"

**Changed**
- A. 45 small steps, about 0.48 s apart, from 0.4 s to "Gore."; each lifts the seat 6-11 units. Big pumps stay at 3.39, 4.95, 6.00, 6.61, 10.98 and 20.06 s. The opening camera is a little wider so foot, pedal and seat are visible. The small settle after a big pump is gone, because the seat may not move backwards.
- B. Line 11 is "Od podne. Došao samo na frizuru." (voice, bubble, script).
- C. 32.6-37.0 s: clear press, "Zakazano" builds up in about half a second, camera pulls back, the "Novi termin" card falls through the hole (34.3-35.0) and stays beside Kenan until 36.3. No full-screen lock screen.

**Measured:** 50.9 s (v3: 50.1) · −14.2 LUFS · −5.3 dBTP · check 0 errors, 1 warning (dead_stretch, as before) · seat 0.45 s to "Gore.": 0 backwards frames, 0 frames without rise · step sounds about −20 dB in the shop, −22 in the flat, −31 in the sky; big pumps −7 to −11; voices typically −15 · below −60 dB only 24.7-25.5 (after "Gore.") · line starts: l1 0.1 · l2 1.7 · l3 3.5 · l4 6.3 · l5 7.4 · l6 8.5 · l7 9.8 · l7b 10.5 · l8 12.1 · l9 13.1 · l10 13.7 · l11 14.6 · l12 16.6 · l13a 17.6 · l13b 17.6 · l14 18.7 · l15 21.1 · l16 22.1 · l17 23.0 · l18 24.2 · l19 26.0 · l20 27.5 · l21a 31.0 · l21b 31.5 · l21c 33.5 · l21 31.0 · l22 35.7 · l23 42.0 · l24 43.1 · l25 44.3 · cta 45.6 · l13 17.6
**Whisper on the final:** every line is found. Misheard: "Sutra" as "Suprat" (also on the voice track alone, so not the steps), "Ne zovi" as "Ne zove"; "zvali" as "zvani" by one of two models, only with effects.
**Not verified:** not listened to, not played back, not seen on a phone.
**Weakest shots:** the card beside Kenan leaves the right half of the shop empty and cuts the pump at the left edge · the card cannot be read while it falls (0.75 s), only after it lands · the step sound in the sky may be too faint for a phone speaker · from earlier rounds: chair turn, "Otvori Chairo…" held shot

## Round 3 · 2026-12-23 · renders/v3.mp4, v3-final.mp4 (coordinator's 8 notes)

1. First small pump at 3.39 s, before "Sutra?"; then 4.95 and 6.00: three rising steps, Tarik reacts to each, the last height as before.
2. Chair turn: never under 52 % of full width; front and back swap there.
3. App: phone about 806 px wide, half of Haris's face and the room stay in frame. The confirmed screen slides over the time step as an opaque cover, no fade; it stands still for about 1.1 s.
4. Push row fully in for about 1.3 s: the card comes earlier, "Drž' se." starts over the close-up.
5. Drop: Dino stands further right and the camera is a little wider: Dino never crosses Tarik.
6. Haircut: one framing with Tarik, Kenan and both on the bench; Adnan and Dino sit closer to Kenan.
7. "Kenane?" sits above the hair; the camera eases a little wider on the third pump.
8. "A u sedam?" re-spoken with edge-tts (slower, a small pause after "A"); Whisper now hears "A, u 7".

**Measured:** 50.1 s · −14.2 LUFS · −5.3 dBTP · check 0 errors, 1 warning (dead_stretch, as before) · silent only 24.7-25.5 (after "Gore.") · line starts: l1 0.1 · l2 1.7 · l3 3.5 · l4 6.3 · l5 7.4 · l6 8.5 · l7 9.8 · l7b 10.5 · l8 12.1 · l9 13.1 · l10 13.7 · l11 14.6 · l12 16.6 · l13a 17.6 · l13b 17.6 · l14 18.7 · l15 21.1 · l16 22.1 · l17 23.0 · l18 24.3 · l19 26.1 · l20 27.5 · l21a 31.0 · l21b 31.5 · l21c 32.7 · l22 35.1 · l23 41.2 · l24 42.4 · l25 43.5 · cta 44.8
**Not verified:** not listened to, not played back, not seen on a phone. Whisper still hears "Ne zovi" as "Ne zove" (twice).
**Weakest shots:** the chair turn is still a 2D squash · Dino leaves the drop partly cut by the right edge for a few frames · "Otvori Chairo…" is a held shot

## Round 2 · 2026-12-23 · renders/v2.mp4, v2-final.mp4 (self-review fixes)

**Changed from v1:** Adnan and Dino now fall out of the hole (they crossed the unbroken ceiling before) · Tarik's phone goes down with the hand at the start of the drop (it vanished in one frame) · "U šest ne može." sits clear of Tarik's hair · the app shot opens with the whole phone in frame.

**Built / measured**
- 1080x1920, 30 fps, 49.5 s · −14.2 LUFS · −5.3 dBTP · `npm run check`: 0 errors, 1 warning (dead_stretch: the checker does not see motion made by the engine's own function of time)
- line starts: l1 0.1 · l2 1.7 · l3 3.4 · l4 6.2 · l5 7.3 · l6 8.0 · l7 9.3 · l7b 10.1 · l8 11.6 · l9 12.7 · l10 13.3 · l11 14.1 · l12 16.1 · l13a 17.2 · l13b 17.2 · l14 18.3 · l15 20.7 · l16 21.6 · l17 22.6 · l18 23.8 · l19 25.6 · l20 27.1 · l21a 30.5 · l21b 31.0 · l21c 32.3 · l22 34.7 · l23 40.6 · l24 41.7 · l25 42.9 · cta 44.2
- the only stretch below −60 dB in the mix is 24.3-25.0 s, after "Gore."; no place without a voice or an effect for 0.8 s or more elsewhere
- local Whisper large-v3 on the final: every line is there. Misheard: "A u sedam?" as "Kao u 7", "Ne zovi!" as "Ne zove"
- voice: free edge-tts stand-ins

**Decisions:** line 16 is a split screen; 17 and 18 are the shop in full frame, so the pole, the hole and "Gore." read together · the others are revealed by one big cloud passing · the lever is on the viewer's right of the base

**Not verified:** nobody has listened to it: sound is measured and transcribed only. The film was looked at as stills and frame strips, not played. Not seen on a phone.

**Weakest shots:** the push close-up (its text is small at true scale, about 0.9 s) · "Od podne…" and "Otvori Chairo…" (held shots, only small face moves) · the chair turn (a flat 2D squash)

## Round 1 · 2026-12-23 · renders/v1.mp4 (first full film)

**Fixed before the render, from stills:** round hole art looked like a wooden barrel, now broken bricks and beams · Dino's bubble covered Tarik · the reveal of the others was a pop · the app phone too small and Haris's arm not reaching it · Dino out of frame during the haircut · Kenan had no gesture on line 20.

**Sound sources** (no music): Freesound, licence CC0 read on each sound's own page: 749886 pneumatic office chair (pump, lever) · 457294 air pressure release (hiss) · 653418 ceiling falling (breaks, rubble) · 518090 strong wind 03 · 673424 falling body · 336491 FloorBang_01. The rest (ring, clipper, buzzes, ticks, tap, chime, whoosh, thud, cape, door bell, room tones) are recordings already in this repo's sfx folders; their licences were not checked again.

**Edit points:** lines and pauses → tools/build.py (`npm run build`) · poses, camera, bubbles → episodes/sekunda-picture.js · app → lib/app-screens.js
