# ElevenLabs prompts for the Preko puta narrator

Text is identical to config.js vo[].say (only tags and the spoken "Čero" added).

**Settings:**
- Model: **Eleven v3**
- Voice: **Matijasević Boris** (or Mihael / Marko "Energetic and lively")
- Stability: **Natural** (if it sounds flat, try Creative)
- Language: auto
- Output: mp3 44.1 kHz

Tone: one guy telling a mate a story that gets more ridiculous every line. Fast, energetic, cheeky; the war builds up,
the turn (line 9) is calm and confident, the ending is a grin.

## Step 1: the main take (whole script, one generation)
Save as `snimak/tts/full.mp3`. One take keeps the energy and the build consistent; I split it into lines afterwards.
Lines 4 and 5 are ONE sentence: "…janje ispred salona, i ostavio mu trideset…" (comma, no stop).

```
[energetic] Otvorio si frizerski salon. A preko puta otvorio Dino. Dino spustio fade na pet maraka. Pa si ti spustio na četiri. Pa je on dao kafu gratis. Pa si ti dao ćevape. [excited] Pa je on doveo harmonikaša. Pa si ti okrenuo janje ispred salona, i ostavio mu trideset loših recenzija. Pa ti je on poslao poreznu. [laughing] Sad su oba salona puna. Raja jede, pjeva, a niko se ne šiša. [frustrated] A Mirza, koji je haos čupav, ne može na red ni kod koga. Piše i Dini i tebi, a vi ništa. Obojica ste kod roštilja. [confident] Pa si napravio da raja sama vidi kad si slobodan i zakaže. Ujutro: Mirza u devet, Senad u pola deset, Adnan u deset. Bez ćevapa. Bez harmonike. Po staroj cijeni. [amused] A Dino? Njemu je bolje da otvori ćevabdžinicu. Čestitam, upravo si napravio Čero.
```

## Step 2: pronunciation pickups (separate generations)
These are the lines with the risky words. Generate each one alone, 2–3 takes, keep the best, save under the file name.
If a word in the main take sounds wrong, I swap in the pickup for that line only. If the main take is clean, you don't need them.

| file | prompt | listen for |
|---|---|---|
| `p03.mp3` | `[energetic] Pa je on dao kafu gratis. Pa si ti dao ćevape.` | **ćevape**: soft ć, not "chevape" / "kevape" |
| `p04.mp3` | `[excited] Pa je on doveo harmonikaša. Pa si ti okrenuo janje ispred salona, i ostavio mu trideset loših recenzija.` | **harmonikaša** (stress har-MO-ni-ka-ša), **janje**, comma flow, no stop |
| `p07.mp3` | `[frustrated] A Mirza, koji je haos čupav, ne može na red ni kod koga.` | **haos** = HA-os (two syllables), **čupav** |
| `p08.mp3` | `Piše i Dini i tebi, a vi ništa. Obojica ste kod roštilja.` | **Dini** (DEE-nee, not English "dinny"), **roštilja** |
| `p12.mp3` | `[amused] A Dino? Njemu je bolje da otvori ćevabdžinicu.` | **ćevabdžinicu** = će-vab-DŽI-ni-cu, the punchline, has to be crisp |
| `p13.mp3` | `[amused] Čestitam, upravo si napravio Čero.` | **Čero** (CHEH-ro). If wrong, try `Čeiro` |

If ElevenLabs keeps mangling **ćevabdžinicu**, try writing it as `ćevab-džinicu` in that prompt only.

## Check every take for
- č / ć / š / ž / đ / dž said clearly, with no English accent.
- Line 9 ("Pa si napravio…") audibly calmer than the war: that's the turn.
- No long pauses. I trim them anyway, so a take that rushes is fine.
