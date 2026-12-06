# ElevenLabs prompts for the Ne dođe narrator

<!-- Fill this in for the new script and hand it to the owner (format from napravio-si-chairo/snimak/tts/PROMPTS.md).
     Keep the text identical to config.js vo[].say (only tags and „…" quotes added). -->

**Settings:**
- Model: **Eleven v3**
- Voice: **Matijasević Boris** (or Mihael / Marko "Energetic and lively")
- Stability: **Natural** (if it sounds flat, try Creative)
- Language: auto
- Output: mp3 44.1 kHz

Tone: one guy telling a mate a quick story. Fast, energetic and a bit cheeky, in the style of "you just built X" reels.

## r6 pickups (done)
Line 7 → `Pola ih ne pročita.` and line 14 re-said as "…napravio Čero." (captions/sign stay "Chairo"). The owner's retakes are
`v07.mp3` / `v14.mp3` (originals retake-v07.mp3 / retake-v14.mp3; the r5 lines kept as `v07-r5.mp3` / `v14-r5.mp3`), each
transcribed (`node tools/transcribe.mjs`) with the script spelling in `text` and Scribe's word in `heard`. For a future pickup:
same steps, plus `gain` (dB) on the line in config.js vo[] to match the take's level.

## Option A (recommended): one take, the whole script
Paste this as a single generation. The voice keeps the same energy all the way through, and I split it into lines afterwards
with word timings (`node tools/split-take.mjs snimak/tts/full.mp3`). Save it as `snimak/tts/full.mp3`.
Lines 10–12 are ONE sentence (commas, no stop): "…dan pred termin, i dva sata prije termina, a ako ne može, on ga samo pomjeri."
Say "u pet" as the clock time (five o'clock).

```
[energetic] Otvorio si frizerski salon. Zakazuješ termine, ali Mirza ne dođe. [frustrated] Stolica prazna, sat bačen. Pa si svakog zvao dan ranije. Čitav dan na telefonu. Pa si slao poruke. Pola ih ne pročita. Pa si rekao: „Javi ako ne možeš.“ [sarcastic] A on javi pet minuta prije. [confident] Pa si napravio da mu telefon sam javi dan pred termin, i dva sata prije termina, a ako ne može, on ga samo pomjeri. A termin u pet odmah uzme Adnan. [amused] Čestitam, upravo si napravio Chairo.
```

## Option B: one file per line
Save each one as `snimak/tts/v01.mp3` … Make 2–3 takes of each and keep the best. (v10–v12 are one sentence: Option A
keeps the comma intonation between them much better.)

| file | prompt |
|---|---|
| v01 | `[energetic] Otvorio si frizerski salon.` |
| v02 | `Zakazuješ termine, ali Mirza ne dođe.` |
| v03 | `[frustrated] Stolica prazna, sat bačen.` |
| v04 | `Pa si svakog zvao dan ranije.` |
| v05 | `Čitav dan na telefonu.` |
| v06 | `Pa si slao poruke.` |
| v07 | `Pola ih ne pročita.` |
| v08 | `Pa si rekao: „Javi ako ne možeš.“` |
| v09 | `[sarcastic] A on javi pet minuta prije.` |
| v10 | `[confident] Pa si napravio da mu telefon sam javi dan pred termin,` |
| v11 | `i dva sata prije termina,` |
| v12 | `a ako ne može, on ga samo pomjeri.` |
| v13 | `A termin u pet odmah uzme Adnan.` |
| v14 | `[amused] Čestitam, upravo si napravio Chairo.` |

Short lines have no tag on purpose, because a tag on a short line makes it drag.

## Check each take for
- "Chairo" said as **"Čero"** (CHAIR-oh). If the voice gets it wrong, write `Čeiro` in the prompt for that take only.
- č / ć / š / ž / đ said clearly, with no English accent.
- No long pauses. I cut pauses down anyway, but a take that rushes the line is fine.
