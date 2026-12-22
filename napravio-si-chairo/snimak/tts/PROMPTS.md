# ElevenLabs prompts for the napravio-si-chairo narrator

**Settings:**
- Model: **Eleven v3**
- Voice: **Matijasević Boris** (or Mihael / Marko "Energetic and lively")
- Stability: **Natural** (if it sounds flat, try Creative)
- Language: auto
- Output: mp3 44.1 kHz

Tone: one guy telling a mate a quick story. Fast, energetic and a bit cheeky, in the style of "you just built X" reels.

## Option A (recommended): one take, the whole script
Paste this as a single generation. The voice keeps the same energy all the way through, and I split it into lines afterwards with word timings. Save it as `snimak/tts/full.mp3`.

```
[energetic] Otvorio si frizerski salon. Prvi klijent je došao, sjeo, ošišao se, otišao. [excited] Ali salon je eksplodirao, i svi su počeli dolaziti odjednom! Pa si dodao kauč, i kauč se napunio. [frustrated] Sad ljudi čekaju dva sata, smore se i odu. [confident] Pa si rekao: „Svakog ću upisati u svesku." [sarcastic] Ali opet su svi tu. Sva četvorica u isto vrijeme. [excited] Pa im termin odleti na telefon! Sad čekaju kod kuće. Svako ima svoje vrijeme. [confident] Aplikacija zna koliko traje svako šišanje. Kad se termin približi, stigne: „Termin uskoro." Uđe i sjedne pravo u stolicu. [amused] Čestitam, upravo si napravio Chairo.
```

## Option B: one file per line
Save each one as `snimak/tts/v01.mp3` … `v14.mp3`. Make 2–3 takes of each and keep the best.

| file | prompt |
|---|---|
| v01 | `[energetic] Otvorio si frizerski salon.` |
| v02 | `[energetic] Prvi klijent je došao, sjeo, ošišao se, otišao.` |
| v03 | `[excited] Ali salon je eksplodirao, i svi su počeli dolaziti odjednom!` |
| v04 | `[energetic] Pa si dodao kauč, i kauč se napunio.` |
| v05 | `[frustrated] Sad ljudi čekaju dva sata, smore se i odu.` |
| v06 | `[confident] Pa si rekao: „Svakog ću upisati u svesku."` |
| v07 | `[sarcastic] Ali opet su svi tu. Sva četvorica u isto vrijeme.` |
| v08 | `[excited] Pa im termin odleti na telefon!` |
| v09 | `Sad čekaju kod kuće.` |
| v10 | `Svako ima svoje vrijeme.` |
| v11 | `[confident] Aplikacija zna koliko traje svako šišanje.` |
| v12 | `Kad se termin približi, stigne: „Termin uskoro."` |
| v13 | `[energetic] Uđe i sjedne pravo u stolicu.` |
| v14 | `[amused] Čestitam, upravo si napravio Chairo.` |

Short lines (v09, v10, v12) have no tag on purpose, because a tag on a short line makes it drag.

## Check each take for
- "Chairo" said as **"Čero"** (CHAIR-oh). If the voice gets it wrong, write `Čeiro` in the prompt for that take only.
- č / ć / š / ž / đ said clearly, with no English accent.
- No long pauses. I cut pauses down anyway, but a take that rushes the line is fine.
