# ElevenLabs prompts for the Čekat ću ja tebe narrator

<!-- Fill this in for the new script and hand it to the owner (format from napravio-si-chairo/snimak/tts/PROMPTS.md).
     Keep the text identical to config.js vo[].say (only tags and „…" quotes added). -->

**Settings:**
- Model: **Eleven v3**
- Voice: **Matijasević Boris** (or Mihael / Marko "Energetic and lively")
- Stability: **Natural** (if it sounds flat, try Creative)
- Language: auto
- Output: mp3 44.1 kHz

Tone: one guy telling a mate a quick story. Fast, energetic and a bit cheeky, in the style of "you just built X" reels.

## Option A (recommended): one take, the whole script
Paste this as a single generation. The voice keeps the same energy all the way through, and I split it into lines afterwards
with word timings (`node tools/split-take.mjs snimak/tts/full.mp3`). Save it as `snimak/tts/full.mp3`.

```
[energetic] Otvorio si frizerski salon. Prvi klijent je došao, sjeo, ošišao se, otišao. Kad se termin približi, stigne: „Termin uskoro." [amused] Čestitam, upravo si napravio Chairo.
```

## Option B: one file per line
Save each one as `snimak/tts/v01.mp3` … Make 2–3 takes of each and keep the best.

| file | prompt |
|---|---|
| v01 | `[energetic] Otvorio si frizerski salon.` |
| v02 | `[energetic] Prvi klijent je došao, sjeo, ošišao se, otišao.` |
| v03 | `Kad se termin približi, stigne: „Termin uskoro."` |
| v04 | `[amused] Čestitam, upravo si napravio Chairo.` |

Short lines have no tag on purpose, because a tag on a short line makes it drag.

## Check each take for
- "Chairo" said as **"Čero"** (CHAIR-oh). If the voice gets it wrong, write `Čeiro` in the prompt for that take only.
- č / ć / š / ž / đ said clearly, with no English accent.
- No long pauses. I cut pauses down anyway, but a take that rushes the line is fine.
