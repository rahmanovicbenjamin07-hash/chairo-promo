# Kod njenih: review log

## v1 (2026-12-13)

File: `video/Kod njenih v1.mp4` (= `renders/v2-final.mp4`, the second render; 35.2 s, 1080×1920, 30 fps, 21 MB). Script: `SCRIPT.md`.

### The 70 / 90 map, real times

| t (s) | What lands | Level |
|---|---|---|
| 0.0–2.8 | The hair (flat side / wild side) + "večeras upoznajem njenog oca"; the comb presses, the hair springs back at 1.1 and 2.1 | **70** |
| 3.4–3.7 | The camera rises: "ćelav" = the bald head | 80 |
| 4.0 | "brkat" = push-in on the moustache | 85 |
| 4.6–5.8 | "televizor" (the word at 5.23) = the TV on in his shop | **90** |
| 6.0–7.3 | "A kako se zove cura?", eyes half shut | 80 |
| 7.5–9.0 | "Lana." → the photo 7.73, music dead, BZZZ 7.93, Dino's eyes 8.55 | **90** |
| 9.1–11.0 | Frozen two-shot, sweat drop, the hand comes down 10.38 | 80 |
| 11.1–14.2 | Clock back to 17:00, coach BEČ 11.5, flat side 12.4, kid grins 12.7, wild side 13.4, pigeon 13.6 | 70 |
| 14.3–17.5 | Headphones 14.3, PETAK 15.4, a wall of PETAK 16.3, more of them falling 17.1 | 70, a gag about every 1 s |
| 17.6–20.8 | The app: taps 18.1 / 18.7 / 20.2, only 18:00, Zakazano 20.3 | 75 |
| 20.9–21.7 | Zlatko polishes his head; "Novi termin" 21.1 | 75 |
| 21.7–23.7 | "Ćelav, kažeš?" → the clipper comes down, cut before it touches | **90** |
| 23.7–25.0 | The door, the hair hidden behind the bouquet, the bell 24.4 | the question |
| 25.1–27.0 | Lana 25.1, the clean haircut 25.5 | peak |
| 27.1–28.0 | Zlatko in the doorway, "Ja." | peak |
| 28.1–30.7 | "Ko zakaže i dođe na vrijeme…" hand on the shoulder 29.9 | peak |
| 30.8–32.8 | "Ma kakav faul!" 31.0, the two look at each other 31.8, Dino at us 32.2 | the laugh |
| 32.9–35.2 | End card, silent | – |

Longest hold on one picture: 28.1–29.7 (1.6 s, the threat before the hand; only a sweat drop and eyes move).

### Measured
- `npm run check`: 0 errors, 2 warnings (`negative_z_index` inherited; `dead_stretch` cannot see the drawn world, which moves through one proxy tween).
- Final file: −14.1 LUFS, true peak −1.4 dBTP, 1056 frames, no frozen picture ≥ 0.3 s, no silence ≥ 0.3 s under −45 dB.
- Build: lines at about −19 LUFS; music at least 20 dB under; effects at least 10 dB under every line.
- Safe zones: 21 stills of render 1. Bubbles, Novi termin and the end card are clear. Only the word "sada" in the push sits under the app buttons.

### Rounds
1. Render v1 (the PC slept during it; frame count and freeze check were clean). Fixed after it: the kid's hands in the coach window had no arms,
   Zlatko's hand started in front of the bouquet, third barber framed wider, pale edges on the whip-pan frames.
2. Render v2 = the delivery. 2 fps sweep of the final file + every frame of the hand on the shoulder.
Before render v1: clipper arm redrawn, TV shot widened so Zlatko is whole, hands removed from the booking phone, hand moved onto the shoulder.

### Not verified
- Nobody has heard it. Local Parakeet on the final file, line by line, finds speech for all 15 lines; z1, l1, z4 and z6 came back garbled.
- Not watched in real time, not tested on a phone or in the apps.

### Weakest
1. 28.1–29.7, the hold before the hand.
2. 29.8–29.87, Zlatko's raised hand passes over Dino's cheek for about 2 frames.

## Round 3 (renders/v3.mp4, delivered as "Kod njenih v1")

Changed after a frame-by-frame look at the second render:
- The clipper stopped at apron height, far from the hair. It now comes down until its teeth are in the spikes, right before the cut.
- The forearm looked detached (white sleeve on a cream wall). Zlatko's shirt is now light blue, and the elbow sits lower.
- At about 29.8 s his hand crossed Dino's face on the way to the shoulder. It now comes up from below.
- During "Ko zakaže i dođe na vrijeme" Zlatko slowly leans towards Dino, so the 1.6 s hold is less still.

Not heard by anyone: pronunciation, timing of the jokes, music feel. Sources before this round: src-v1/.

## v2 (renders/v4.mp4, delivered as "Kod njenih v2")

Owner on v1: liked it, and the transitions. Asked for a question mark over the barber who doesn't say which Friday, and ElevenLabs prompts without [playful].
- Question mark: pops over the third barber at `c.qm`, hops again on "koji". Quiet pop.
- "Ko zakaže i dođe na vrijeme": the camera closes in on Dino and Zlatko, then pulls out as the hand lands (this was the weakest moment of v1).
- ELEVENLABS-PROMPT.md written. Voices are still stand-ins. Sources of v1: src-v1-delivered/.

## v3 (renders/v5.mp4, delivered as "Kod njenih v3"): the owner's voices

- Takes (Downloads, 2026-12-13 17:49-17:50 → assets/vo-takes/raw): b1 Ivan = Dino (8 lines), b2 Davor = Zlatko (6), b3 Sara = Lana (1). Cut by tools/split-takes.mjs.
- Between "oca" and "Kažu" there is no silence: Ivan breathes, then chuckles ([laughing]). The breath is cut, the chuckle stays; Dino's face laughs with it.
- Tempo 1.22 for Dino; Zlatko 1.0-1.14 (slower, heavier), Lana 1.15. d1 word times fixed by hand (words.json → fix).
- 36.1 s (v2 was 35.2 s); "televizor" lands at 5.8 s.
- NOT listened to. Check by ear: the chuckle, "Ćelav, kažeš?", "Ma kakav faul!". Sources of v2: src-v2/.
