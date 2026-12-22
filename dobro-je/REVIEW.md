# Dobro je · REVIEW

## Round 1 (2026-12-22): v1 → v4, before the owner has seen anything
v1 first full render · v2: the seventh's arm goes out over the lower edge of the mirror, towel fills the frame at the cut, Kenan's arm stays on the moving mirror, tings from a documented source · v3: white stripe over "Poruku vide samo…", less echo on lines 7 and 8, finger rests off the phone · v4 (`renders/v4-final.mp4`): lines 7, 8 and 15 clearer.

### Different from NARACIJA.md
- Mirror ratio 0.5 (script ~0.45), flight 2.2 s (script ~2.0).
- The seventh sits in his T-shirt with the cape hanging behind his shoulders (script: arms folded over the cape).
- The sixth covers the seventh's mouth before the way out, not in the pause (he would be ~5 px big there).
- The seventh catches Edin's wrist, not the thumb; Edin uses a finger; the phone stands on the shelf until the tug.
- Lines 14, 17 (second half) and 18 have no bubble: the app screen carries them.
- Kenan's count is in bubbles beside each reflected Kenan.
- No scissor snip in the ear close-up (nothing on screen would make it); snips are only behind the end card.
- 50.9 s; the script guessed ~49.5 s.

### Sounds (all CC0 on Freesound unless noted; cut points in assets/sfx/dj/)
ting2 549899 Tairblenn · glass-wood-b 454222 kyles · drip 658157 courter · room-bath 272395 danhelbling · buzz-glass 384487 mobaudio · squeak 540146 aidansamuel · grab 652661 sound_and_fury + 484020 Joao_Janz · towel 543527 Shneak · comb 189677 sangtao · breath-in 271245 bertiehs · breath-out 65619 otherthings · skin 69658 BCS · key 335241 megmcduffee · tap 712045 vicleb · phone-wood-up 51160 RutgerMuller · phone-wood-down 637747 kyles · snip 390167 megashroom · dl/501015 Crinkem (creaks) · dl/540222 Sheyvan (tunnel tone).
haptic.wav: synthesised in this repo (chairo-307/tools/build-sfx.mjs). mmm.wav: edge-tts, low-passed.
`shop-ambience.mp3` and `clipper-on.wav` (no known licence) were replaced in round 2; `ting.wav` was dropped for the same reason.

### Not verified
Nobody has listened to the film. Listen first to: squeak, glass-wood-b, grab, breath-in, mmm.

### Measured on v4-final
50.87 s, −14.2 LUFS, −1.6 dBTP, check 0 errors (1 known dead_stretch warning). Longest still picture inside the film 0.8 s (first PAUZA, 10.2–11.0), then 0.7 s on "Je l' sad dobro?". Voices start 24–80 ms after plan (measured on the v2 build). Whisper large-v3: every line recognisable, weakest is line 7 ("ugrijedim" for "uvrijedim"; the raw take is read correctly).

## Round 2 (orchestrator's review, 2026-12-22): v5 (`renders/v5-final.mp4`)
Words, story, timing of the lines and length unchanged.
1. Sleeves (lib/arms.js, option `nk`): shoulder + sleeve are one shape that starts at the shirt's shoulder line, with a hem; no round cap. While they hold the phone the elbows hang down and the forearms come up to it. The arm shadow on the counter is gone.
2. Charging stand with a cable, there from the first bathroom frame, never moves. The tug lifts the phone out, Edin holds it while the seventh types, he puts it back at 26.95 (`c.land`; the landing sound moved from 20.95 to there).
3. Count: the film's own bubble, fixed on the screen. 1–5 upper right, "Šest" upper left (on the right it would cover Kenan's eyes). Each is up until the next number starts. "Pet" covers one eye of the sixth Kenan for its last ~3 frames.
4. Kenan's phone comes up straight into the "Ne poznajem čovjeka." composition, scale 1.78 (v4: 1.86, then 1.5). Kenan stands a step to the right from 28.6 to 35.5.
5. Kenan's hand is tied to the real upper edge of the turning mirror.
6. Kenan at the ear: elbow down at his side, clipper hand lower.
7. Line 7: no hollow effect, short room only. Whisper large-v3 now reads "Neću da ga uvrijedim."
8. No blink by Kenan before 1.1 s.
9. New CC0 sounds (both pages say CC0 1.0):
   - `dj/room-shop.wav`: Freesound 860933, artemditkovsky, "Room Tone Small Apartment", https://freesound.org/s/860933/ · HQ preview 35–55 s, high-pass 70 Hz, low-pass 300 Hz to match the old warm tone. It is an apartment, not a shop.
   - `dj/clipper-run.wav`: Freesound 546372, PanosA, "Hair clipper machine", https://freesound.org/s/546372/ · HQ preview 3.2 s from 1.9 s.

### Measured on v5-final
50.87 s, 1080×1920, 30 fps, −14.2 LUFS, −1.6 dBTP, check 0 errors (same known dead_stretch warning). Sound against mix 0 ms. Voices start 20–45 ms after plan. Clipper: planned 28.690 / 35.840, measured 28.68 / 35.83. No digital silence: nothing below −38 dB for 0.35 s.

### Seen, not changed (already in v4)
- ~21.35: the bubble "Privatno je." ends up under the seventh's face for a few frames during the push-in, its tail pointing up.
- ~37.4: Edin's turning ear stands a little off his head for a moment.

### Not verified
Nobody has listened to v5. Listen to line 7 (now dry next to hollow lines), the new clipper and the room tone.

## Round 3 (2026-12-22): owner's note on v5
"its interesting but im like getting motion sickness a bit while we zoom into the mirror like go all the way in/out, maybe we dont need sedmi but a bit smaller num or something or some trick so its easier to the eye"
**Chosen:** the odd one is the THIRD (Treći), slower flights, no flights back out (cuts), one calm framing for the argument.

### v7 (`renders/v7-final.mp4`; v6 = the same film before two small picture fixes)
1. Third instead of seventh, second instead of sixth: lines 3, 18, 22, 28, typed text, Kenan's phone, voice names. "Jedan," and "dva…" are two takes, so each number falls on its mirror.
2. Levels 4–9 behind the third: dimmer, no nod, no bubble; they look at him and drop their shoulders.
3. Flights: 3 levels, one ease, even zoom in the middle, camera tied to the third's place on the screen (`TUN.q`, `him()`). Edges soft and slightly dark while moving (`#edgeV`: 6 px blur, 20 % dark).
4. No flights out: cuts at 8.78 (one ting) and 44.47 (no ting, only the breath).
5. One still framing 3.11–8.78; ear close-up 4.71–5.93 by cut. The second flight ends in the same framing and holds to 44.47.
6. Sounds: 2 tings per flight (on the two mirrors we pass, none on the arrival), 2 softer creaks.

**Camera, sampled at 30 fps from both versions** (1 octave = twice as big):
| | v5 | v7 |
|---|---|---|
| flight 1 | 7.33 oct, peak 5.62 oct/s | 2.65 oct, peak 2.11 oct/s (38 %) |
| flight out 1 / 2 | peak 21.0 / 20.2 oct/s | none |
| flight 2 | 7.33 oct, peak 4.08 oct/s | 2.65 oct, peak 2.00 oct/s (49 %) |
| the odd one's face on the screen | 789–879 px path, up to 1158 px/s | 267 px path, up to 212 px/s |

**Side changes:** Kenan's "Je l' sad dobro?" now comes from the second Kenan (the third is half out of frame) · the headrest gives when shoulders drop (it showed over the hair) · the pointing arm's sleeve has the cape's colour ·
the turning ear no longer floats off the head (known flaw from round 2) · "Ne pitam tebe." bubble stays to the end of the line.

**Measured:** 48.83 s, 1080×1920, 30 fps, −14.3 LUFS, −1.7 dBTP, check 0 errors (same dead_stretch warning). Whisper large-v3 (whole mix + changed lines alone): "Potpis treći", "Potpisan treći", "Jedan. Dva. Jel sad dobro?",
three "Dobro je." then "Nije." Its only slips: "Živimo ovdje" (unchanged take), "friziru". Voices start 20–40 ms after plan ("Je l' sad dobro?" is masked by the tail of "Dva."). Nothing below −38 dB for 0.35 s.

**Weak spots:** the third's face is ~235 px wide on "Nije." (v5: ~380), the price of the calm framing · in the held framing Kenan's face is bigger than the third's · 41.4–44.5 is a 3 s still frame, only the acting moves.

**Not verified:** nobody has listened to it or watched it in motion; whether the nausea is gone is for the owner's eyes on a phone. Zoom rate and frames were checked, not the feeling.

## Round 4 (2026-12-22): owner's note on v7
"make voices, end is a bit weird bcs guy says dobro je then zooms out stays there and we go out, myb as he says dobro je we zoom out and blur bg for outro same time no need to keep pause on shop"
**Built (v8):** ElevenLabs v4 voices (Kenan Ivan; Edin, Drugi, Treći Martin, Treći 1 semitone lower; owner's EQ). End: no shop at all; while Treći says "…Dobro je." the camera pulls back a little and slowly, and the outro blur comes in; the outro voice starts 0.32 s after him. The breath out is quieter and shorter so it doesn't sit on the outro voice.
**v9 (after the orchestrator's check of v8):** in v7 and v8 both faces in the bathroom had lost their expressions: round 3's extra mirror copies had the ids `ed8`/`ed9`, the same as the two bathroom figures. Bathroom ids renamed (`bEd`, `bSv`), no duplicate ids left on the page.
**Not verified:** nothing was heard, only measured. Whisper large-v3 (on v8's mix, same audio) hears every line right except the outro: "Pošalje". The retry had a clear "i" but a ~0.2 s pause, so the first take stays.
