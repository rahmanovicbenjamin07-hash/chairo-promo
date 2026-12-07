# ElevenLabs prompts for the Od kupatila narrator

<!-- Text identical to config.js vo[].say (only tags and „…" quotes added). -->

**Settings:**
- Model: **Eleven v3**
- Voice: **Matijasević Boris** (or Mihael / Marko "Energetic and lively")
- Stability: **Natural** (if it sounds flat, try Creative)
- Language: auto
- Output: mp3 44.1 kHz

Tone: one guy telling a mate a quick story. Fast, energetic and a bit cheeky, in the style of "you just built X" reels.
Line 1 is the hook: say it like the start of a legend ("you're fourteen and…"). "PlayStation" as Bosnians say it
("plejstejšn"); "FIFA" as "fifa".

## Option A (recommended): one take, the whole script
Paste this as a single generation. I split it into lines afterwards with word timings
(`node tools/split-take.mjs snimak/tts/full.mp3`). Save it as `snimak/tts/full.mp3`.

```
[energetic] Imaš četrnaest godina i šišaš raju u kupatilu. Pročulo se. Red ti ide do ulice. [sarcastic] Pa ti je došla inspekcija. [confident] Pa si otvorio pravi salon. Ali raji dosadno dok čeka. Pa si dodao zvučnike i PlayStation. [frustrated] Sad je salon pun, a niko se ne šiša. Pitaš: „Ko je sljedeći?“ [confident] Pa si napravio da svako sam uzme svoje vrijeme. I sjedne tačno kad je red. [amused] A FIFA? FIFA ostaje. Čestitam, upravo si napravio Chairo.
```

## Option B: one file per line
Save each one as `snimak/tts/v01.mp3` … Make 2–3 takes of each and keep the best.

| file | prompt |
|---|---|
| v01 | `[energetic] Imaš četrnaest godina i šišaš raju u kupatilu.` |
| v02 | `Pročulo se. Red ti ide do ulice.` |
| v03 | `[sarcastic] Pa ti je došla inspekcija.` |
| v04 | `Pa si otvorio pravi salon.` |
| v05 | `Ali raji dosadno dok čeka.` |
| v06 | `Pa si dodao zvučnike i PlayStation.` |
| v07 | `[frustrated] Sad je salon pun, a niko se ne šiša.` |
| v08 | `Pitaš: „Ko je sljedeći?“` |
| v09 | `[confident] Pa si napravio da svako sam uzme svoje vrijeme.` |
| v10 | `I sjedne tačno kad je red.` |
| v11 | `[amused] A FIFA? FIFA ostaje.` |
| v12 | `[amused] Čestitam, upravo si napravio Chairo.` |

Short lines have no tag on purpose, because a tag on a short line makes it drag.

## Check each take for
- "Chairo" said as **"Čero"**. If the voice gets it wrong, write `Čeiro` in the prompt for that take only.
- č / ć / š / ž / đ said clearly, with no English accent.
- No long pauses. I cut pauses down anyway.
- When swapping to the recording: remove the `speak` fields from config.js vo[] (they only respell for the stand-in).
