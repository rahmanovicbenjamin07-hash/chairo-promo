# Sin ili kći: review log

## v5 (2026-12-14): the real voices
Ivan = Filip, Davor = the policeman, Dominik = Boris (Downloads 10:07–10:09, untouched copies in `assets/vo-takes/raw/`). Last line is now
"Žena ti se porađa, je li?". 39.05 s. Word times by parakeet, "Gdje" set by hand at the end of the pause. Sources of v4 are in `src-v4/`.
Not verified: nobody on our side has listened to it.

## v4 (2026-12-14): the owner's notes on v3
Sources of v3 are in `src-v3/`. 35.05 → 38.05 s, 14 lines.

| Owner's note | What changed |
|---|---|
| From "Pa što ne kažete" to the barber shop it is empty, no vehicle noise | Engine from the moment he pulls away until he brakes (about 11 dB under the voice), brakes, car door |
| The main character should make fun of the policeman | New shot in the moving car: he imitates him ("Pa što ne kažete, vozite!"), then "Nasjeo je ko dijete!"; the policeman still waves behind him |
| "Your wife is giving birth", then he slaps a ticket on his forehead | "Žena ti se porađa, a?", the towel drops, the ticket out of his pocket, slap, it stays on the forehead |

Sounds (CC0, Freesound HQ previews in assets/sfx/dl/): 450778 car pull away (kyles), 208695 car door close (monotraum), 209764 Slap 2
(peridactyloptrix). The brake is slijece's skid.mp3 (its source is not noted there).
Render v12: 38.07 s, check 0 errors; whole file looked at in stills at 2 fps. Only the end card stands still.
Not verified: levels were set by number, nobody has listened to it.

## v3 (2026-12-14): the owner's notes on v2
Sources of v2 are in `src-v2/`. 41.0 → 35.05 s, 16 → 12 lines.

| Owner's note | What changed |
|---|---|
| Too much going on at the beginning, remove the police car | Van removed; the car, the policeman and the "50" sign are left |
| On the wall keep only his name and the digital clock | Mirrors, shelves, bottles, price list, barber pole, wall stripes and the cap hook are out. The policeman keeps his cap on |
| "Sin, ili kći?" is not clear, why would he uncover him? | Boris no longer asks or pulls the towel. The policeman sees the curls (close-up), and lifts it himself |
| End on "wife is giving birth?" | "Žena se porađa, a?", Filip looks at us, end card. "Frizura", the ticket and "Meni isto" are out |
| Maybe it is the narration | v2 sent every question to the voices without "?", so they were read as statements (measured: "jurio" ended at 88 Hz, with "?" at 250 Hz). Punctuation is back; voices slower and closer to their natural pitch |

Note for other films: `say` lines need their "?" and "!" with edge-tts. kod-njenih and ko-je-mirela configs are also written without them.

Render v11: 35.07 s, −14.1 LUFS, −2.2 dBTP, check 0 errors; whole file looked at in stills at 2 fps, the ending at 6 fps. Only the end card stands still.
Not verified: nobody has listened to it. The film no longer says "sin ili kći"; the folder and file name are kept.

## v2 (2026-12-13): new, simpler story
Delivered: `video/Sin ili kći v2.mp4` = `renders/v10-final.mp4`, 41.0 s. Why: the owner could not follow v1 and found it unrealistic.
Sources of v1 are in `src-v1/`.

**v10 (after v9):** the push "Novi termin / Goran · danas · 17:30" is cut: if 17:30 could still be booked at 17:22, "još samo jedan termin, u pet" was
not true. The film now goes from the app straight to the door, so every time after 19.3 s in the v9 notes below is 0.96 s earlier. The bubbles of f2 and
"Pokrij me!" moved down 28 px, off Boris's beard. Check 0 errors, −14.1 LUFS, −2.2 dBTP. The end card is almost still (0.6–0.7 s pieces), on purpose.

### What the viewer now knows
| t (s) | What they see | What they now know |
|---|---|---|
| 0–2.2 | Policeman with a notepad at a car window, "50" sign, "Devedeset kroz grad. Gdje žurite?" | He was speeding and is about to get a fine |
| 2.2–3.2 | "Žena mi se porađa!" | His wife is giving birth (they believe it) |
| 3.2–4.6 | The stern face melts, the notepad goes down | The policeman believes it too |
| 4.6–6.2 | He stops a car and waves Filip through | No fine, he is let go |
| 6.2–7.2 | The car brakes at a plain building | He has arrived, probably at the hospital |
| 7.2–8.1 | BORIS, FRIZERSKI SALON | It is a barber shop: he lied |
| 8.1–12.3 | In the chair: "Rekao sam policajcu…", "nemaš ni curu!" | The lie said aloud; there is no wife |
| 12.4–14.9 | Comb stuck in the bush, "večeras mi je prvi dejt" | Why he needs a haircut today |
| 14.9–19.3 | "A što si toliko jurio?", the app, 17:00 | Why he was speeding: the one free slot |
| 19.3–20.3 | "Novi termin, Goran, danas, 17:30" | Someone has booked the slot after him |
| 20.3–23.9 | The same policeman in the door, "termin u pola šest" | Goran is the policeman |
| 23.9–25.7 | Huge eyes, "Pokrij me!", towel | Filip is hiding from him |
| 25.7–28.4 | Cap on the hook, "Danas sam jednog pustio…" | He still believes it, next to the liar |
| 28.4–30.2 | Boris asks, pulls the towel off | Boris gives him away |
| 30.2–33.3 | Face to face, "Sin, ili kći?" "Frizura." | Caught, and he admits it |
| 33.3–36.8 | Notepad again, KAZNA 90 / 50 on the cape | He gets the fine after all; book earlier |
| 36.8–39.6 | "Meni isto.", two identical haircuts | No hard feelings |

### Blind retelling (stills at 2 fps in order, only pictures and bubbles)
"A policeman stops a curly-haired young man for doing 90 in a 50 zone, and lets him go because he says his wife is giving birth. In fact he was
rushing to his barber before a first date, and the same policeman walks in as the next client, finds him under the towel and writes the fine."
Matches the brief's two sentences. It was written by the builder, who knows the brief, so it is not proof. A person who has not seen it is.

### How long each place and person is held
| Place | Held | | Person | First seen | Held |
|---|---|---|---|---|---|
| Roadside, at the window | 0–4.62 = 4.6 s | | Filip, policeman | frame 0 | 4.6 s together |
| The road from the side | 4.62–6.22 = 1.6 s | | Driver of the blue car (extra) | 4.7 | 1.5 s |
| Shop front | 6.22–8.07 = 1.85 s (sign whole about 0.8 s) | | Boris | 8.07 | 8.1 s; 2.5 s before his first line |
| The chair | 8.07–16.14 = 8.1 s | | Policeman in the door | 20.5 | 3.4 s: 1.2 s whole figure, then his face |
| App | 16.14–19.34 = 3.2 s | | | | |
| Counter, Boris's phone | 19.34–20.32 = 1.0 s | | | | |
| Shop, all three | 23.89–39.6 = 15.7 s | | | | |

### Measured
- `npm run check`: 0 errors, 1 warning (`dead_stretch` cannot see the drawn world, which moves through one proxy tween).
- −14.0 LUFS, true peak −2.1 dBTP. Lines −19 LUFS, music 21–22 dB under them (silent under p3 and f5).
- Freeze test on the delivered file: no still picture of 0.3 s or longer (v8 had one of 0.33 s, on the end card).
- First word 0.12 s. App on screen 3.2 s, from 38 % of the film. 16 lines, 3 voices. "Chairo" spoken once.
- Length 42.0 s: **4 s over the 35–38 target**. Speech alone is 25 s and the card 2.3 s; the rest are holds that carry the story.

### Rounds
Stills before v7: Boris moved out from between the two chairs (his arm crossed the policeman's face, his head was behind the bubbles) and he now backs
out of the face-to-face; towel throw redrawn (his arm crossed his own face); f2 and "Pokrij me!" bubbles moved off his face; waving hand off
Filip's window; sign no longer visible before the tilt; the policeman's pen hand.
- v7 → closer shot of Boris on b1/b2 (eight seconds in one framing), Filip stays worried until the sign is seen, shorter gaps.
- v8 → the ticket got only 0.1 s on the cape before the next line; now 0.36 s and it stays in view to the end card. v9 = the delivery.

### Not verified
- Nobody has listened to it. Parakeet, line by line: in the v8 mix b1, f3, p3 (partly), f6 and p6 are recognisable, p2, f2 and p4 came back empty,
  the rest garbled. The raw voice files of p1, p2, f1, f2 and p4 were then read almost correctly, so the words are there; how clear they are
  over the music is not known.
- Not watched in real time, not on a phone, no test viewer.
- In the two-shots the policeman's cheek and shoulder sit under the app buttons (right of x 900); no bubble does.

### Weakest
1. 8.1–16.1: eight seconds of talk in one chair with four bubbles. It explains the lie, but little happens besides the comb.
2. 34–37: Boris finishes half a head of hair and the ticket is torn and stuck on within about three seconds; the fresh cut simply appears on the pull-out.

## v1 (2026-12-13)

File: `video/Sin ili kći v1.mp4` (= `renders/v6-final.mp4`, the sixth render; 38.6 s, 1080×1920, 30 fps, 25 MB). Script: `SCRIPT.md`. Spec: `BRIEF.md`.

### The 70 / 90 map, real times (levels are the builder's own judgement, the times are measured)

| t (s) | What lands | Level |
|---|---|---|
| 0.0–2.2 | The shaved stripe + "Slagao sam policajcu…" | **70** |
| 2.2–3.4 | "Pravom policajcu?" | 75 |
| 3.6–5.1 | kapa 3.60, značka 4.06, lisice 4.58 (complete 5.1) | **90** |
| 5.4–7.9 | "A je l' sin, ili kći?", music dead, the towel slides 6.89, Filip's eyes 7.51 | **90** |
| 8.1–9.9 | Frozen two-shot; his frown turns to a smirk | 75 |
| 9.9–12.4 | Clock back to 08:10, ring, the clipper 11.4, the cat 12.0 | 75 |
| 12.4–15.1 | Three barbers: 12.4 / 13.4 / 14.1, slap 14.8 | 70 |
| 15.1–18.4 | App 2.7 s + Novi termin 0.5 s | 70 |
| 18.45–19.0 | Past the "50" sign, the police lights 18.67 | 80 |
| 19.0–20.9 | "Gdje gorimo?" "Žena mi se porađa!" | 80 |
| 20.9–22.2 | Escort, PORODILIŠTE | 85 |
| 22.3–24.5 | Bridge: side door 0.82 s, cap on the hook, towel, 17:05, the two-shot 0.33 s | 75 |
| 24.5–27.9 | Ema, "Čestitam!", "Na čemu?" 26.28, ring 26.88, the looks 27.5 | **90** |
| 27.9–30.5 | "Na prosidbi." the kneel, "Da!" | release |
| 30.6–33.0 | The quotable line, slow close-in, hand on the shoulder 32.13 | 80 |
| 33.0–36.0 | SEPTEMBAR, "Opet?" 34.75, the cap jumps 35.3 | **last laugh** |
| 36.3–38.6 | End card | – |

### VIRAL-FORMULA §3 numbers

| measure | this film | target | |
|---|---|---|---|
| First word | 0.10 s | < 0.3 | ok |
| First peak complete | 5.1 s | by 6 | ok |
| Length | 38.6 s | 30–37 (brief 34–38) | **over by 0.6 s** |
| Something new happens | 58 beats before the card, one per 0.63 s (the earlier count plus the knee and the speeding shot) | ≤ 1 s | ok |
| Longest wait between beats | about 1.2 s (0.97–2.2, the hook after the knee slap) | < 2 | ok |
| Words | 88 in 17 lines | 80–100 | ok |
| Someone speaking | 65 % of the film (70 % up to the card) | 65–75 % | ok |
| Longest pause in speech | 3.9 s (20.9–24.9, escort + bridge, no words on purpose) | 1.5 | **over** |
| App on screen | 2.7 s + 0.5 s notification | < 4 | ok |
| App first appears | 15.1 s = 39 % | 45–55 % | **early** |
| "Chairo" spoken | once | once | ok |
| End card | 2.3 s | 2–2.5 | ok |
| Speaking characters | 4 (Boris has one line) | 2–3 | **one over**, from the brief |

### §9 pass / fail
1 yes (no slot in 20 minutes, no speeding, no lie) · 2 yes (a friend who lies his way out of things) · 3 partly: the stripe reads at once, the lie
needs the bubble · 4 yes, 5.1 s · 5 yes, the proposal tonight · 6 three peaks yes; there is no cut before an answer, the ring silence does that job ·
7 "Drugi put zakaži ranije, pa ne moraš juriti" · 8 yes, same line, same road · 9 yes for length, but at 39 %, not half · 10 yes · 11 partly:
"the man next to you is the one you are talking about" is close to Kod njenih; the September ending is new. → 8 clear, 3 partly. 1 and 2 pass;
3, a required one, passes only with the bubble read.

### Measured
- `npm run check`: 0 errors, 2 warnings (`negative_z_index` inherited; `dead_stretch` cannot see the drawn world, which moves through one proxy tween).
- Final file: −14.1 LUFS, true peak −1.7 dBTP, 1158 frames, no frozen picture ≥ 0.3 s.
- Build: every line about −19 LUFS, music at least 20 dB under, effects at least 12 dB under every line.
- Silence under −45 dB: 26.80–27.11 and 27.41–27.95 (the ring, on purpose).
- Safe zones: 22 stills of render v3; bubbles, the push title and the end card are clear. "sada" in the push is under the app buttons, the
  policeman's cheek too in some shots. SEPTEMBAR ran under them and was made narrower for v4.

### Rounds
Stills before the first render: Boris's arm crossed Filip's face, "Na čemu?" covered Boris's mouth, the wheelchair floated, the policeman stood
behind the phone in the booking shot, short sleeves so his forearms read, steam smaller, PORODILIŠTE whole in the last framing.
1. v1 → policeman's cap stuck out of the van, Ema's hand did not cover her mouth. 2. v2 → p1 less muffled, hair over the cat, slap lines.
3. v3 → the hospital wall ended during the whip, SEPTEMBAR narrower, shorter blank in the app. 4. v4 = the first delivery.
5. v4 → v5, after the coordinator's frame-by-frame review (not shown to the owner before this):
   - **Ring 28.3–33.0:** the hand had no arm. Now: yellow sleeve from under a fold of the cape, cuff, hand, four fingers over the front of the box.
     Ema steps back; her hand stays clear of it.
   - **Belly 33.9–36.2:** redrawn as a big round belly in a pink striped jumper, one hand on top, one below; taller windscreen; closer camera on f8.
   - **New 18.45–19.0:** past the "50" sign, police lights on (Boris's notification is 0.1 s shorter for it).
   - **Side door** 0.56 → 0.82 s. Paid by the repeated two-shot (0.45 → 0.33 s) and shorter gaps before f3–f6.
   - **30.7–32.0:** the camera closes in on the two faces, pulls out as the hand lands.
   - **Hook 0.8–1.2:** the knee jumps under the cape and is slapped down.
6. v5 → v6: the ring box rose for 3 frames with no hand; now he reaches down and lifts it. v6 = the delivery.

### Not verified
- Nobody has heard it. Local Parakeet found speech for every line, but f1, f2, p1, p2, f7 and p4 came back garbled (line by line, on v5; f3, f4 and f8 were only found in longer pieces, on v6). The low muffled p1 is the riskiest, and
  it is the main joke.
- Not watched in real time, not tested on a phone or in the apps. No test viewer: sound-off clarity is the builder's own judgement.

### Weakest
1. 21.0–24.9: no words for 3.9 s and five places. The side door now reads, but the whole chain is still a lot for a first watch.
2. 18.45–19.0: the speeding shot is short; the "50" and the car read, the lights coming on (0.33 s) can be missed.
