# ElevenLabs prompts for the Klupa narrator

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
[energetic] Frizeru, pet ljudi na klupi, i svaki misli da je on sljedeći. [sarcastic] Pa si imena pisao na papir. Papir se izgubio, svađa ispočetka. Pa si jednom rekao: „Ti si drugi, poslije njega." A drugi ustade, izađe, i ostavi ti jednu zvjezdicu. [frustrated] A najgore? Novi ljudi vide punu klupu, i odu kod drugog. [confident] Zato sad svako sam izabere slobodno vrijeme u Čeru i zakaže. Senad dođe u pet. Adnan u pola šest. Niko ne čeka. [amused] A klupa? Iznesi je. Ne treba ti više.
```

The announcer line (v02) is a separate voice: a boxing ring announcer, big and drawn out. Generate it on its own as
`snimak/tts/v02.mp3`: `[shouting] Seeenad protiv Adnanaaa! Ko će se šišati u peeet?!` (drawn out, boxing-announcer style). Senad and Adnan (v01b, v01c) are two more voices: `[angry] Ja sam bio prvi!` / `[angry] Ma kakav ti, ja sam!` (ElevenLabs v3, a deep announcer voice).
A one-take for v02 needs `voice.files` per speaker in config.js (tools/build.mjs supports it).

## Option B: one file per line
Save each one as `snimak/tts/v01.mp3` … Make 2–3 takes of each and keep the best.

| file | prompt |
|---|---|
| v01 | `[energetic] Frizeru, pet ljudi na klupi, i svaki misli da je on sljedeći.` |
| v01b | (Senad) `[angry] Ja sam bio prvi!` |
| v01c | (Adnan) `[angry] Ma kakav ti, ja sam!` |
| v02 | (announcer) `[shouting] Seeenad protiv Adnanaaa! Ko će se šišati u peeet?!` |
| v03 | `[sarcastic] Pa si imena pisao na papir. Papir se izgubio, svađa ispočetka.` |
| v04 | `Pa si jednom rekao: „Ti si drugi, poslije njega." A drugi ustade, izađe, i ostavi ti jednu zvjezdicu.` |
| v05 | `[frustrated] A najgore? Novi ljudi vide punu klupu, i odu kod drugog.` |
| v06 | `[confident] Zato sad svako sam izabere slobodno vrijeme u Čeru i zakaže.` |
| v07 | `Senad dođe u pet. Adnan u pola šest. Niko ne čeka.` |
| v08 | `[amused] A klupa? Iznesi je. Ne treba ti više.` |

Short lines have no tag on purpose, because a tag on a short line makes it drag.

## Check each take for
- "Chairo" said as **"Čero"** (CHAIR-oh). If the voice gets it wrong, write `Čeiro` in the prompt for that take only.
- č / ć / š / ž / đ said clearly, with no English accent.
- No long pauses. I cut pauses down anyway, but a take that rushes the line is fine.
