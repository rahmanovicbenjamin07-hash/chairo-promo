# ElevenLabs prompts for the Telefon zvoni narrator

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
[energetic] Otvorio si frizerski salon. Klijenti te zovu da zakažu. [frustrated] Javljaš se usred šišanja, a mušterija čeka. Pa si prestao da se javljaš. Propuštaš pozive, gubiš mušterije. [confident] Pa si prešao na poruke. [sarcastic] Za jedan termin dopisuješ se deset minuta. [confident] Pa si slobodne termine stavio na story. [sarcastic] Dvojica uzmu isti termin. [excited] Pa si napravio da klijent sam vidi slobodne termine. I sam zakaže. Tebi samo stigne notifikacija. A ti mirno šišaš dalje. [amused] Čestitam, upravo si napravio Chairo.
```

## Option B: one file per line
Save each one as `snimak/tts/v01.mp3` … Make 2–3 takes of each and keep the best.

| file | prompt |
|---|---|
| v01 | `[energetic] Otvorio si frizerski salon.` |
| v02 | `[energetic] Klijenti te zovu da zakažu.` |
| v03 | `[frustrated] Javljaš se usred šišanja, a mušterija čeka.` |
| v04 | `Pa si prestao da se javljaš.` |
| v05 | `Propuštaš pozive, gubiš mušterije.` |
| v06 | `[confident] Pa si prešao na poruke.` |
| v07 | `[sarcastic] Za jedan termin dopisuješ se deset minuta.` |
| v08 | `[confident] Pa si slobodne termine stavio na story.` |
| v09 | `[sarcastic] Dvojica uzmu isti termin.` |
| v10 | `[excited] Pa si napravio da klijent sam vidi slobodne termine.` |
| v11 | `I sam zakaže.` |
| v12 | `Tebi samo stigne notifikacija.` |
| v13 | `A ti mirno šišaš dalje.` |
| v14 | `[amused] Čestitam, upravo si napravio Chairo.` |

Short lines have no tag on purpose, because a tag on a short line makes it drag.

## Check each take for
- "Chairo" said as **"Čero"** (CHAIR-oh). If the voice gets it wrong, write `Čeiro` in the prompt for that take only.
- č / ć / š / ž / đ said clearly, with no English accent.
- No long pauses. I cut pauses down anyway, but a take that rushes the line is fine.
- Record at the natural pace: the film speeds the finished mix up by `config.speed` (1.05) itself, pitch kept. Don't speed the take up.
