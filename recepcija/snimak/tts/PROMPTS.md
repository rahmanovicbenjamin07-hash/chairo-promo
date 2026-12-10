# Recepcija: ElevenLabs text-to-speech prompts

**Settings:** Eleven v3 (only v3 reads the `[tags]`) · voice **Matijasević Boris** (as in preko-puta; or Mihael / Marko "Energetic and lively") · Stability **Natural** (Creative if flat) · language auto · mp3 44.1 kHz.

Tone: one guy talking straight to a barber mate, fast, cheeky, a bit of sympathy in the pain part, warm at the end.
The text is identical to config.js vo[].say (only tags added). "Chairo" is not spoken in this film.
- **No pause in the hook (v01 + v02):** if a take starts slow or with a breath, take another.
- "fadea" is said **"fejda"**; if v3 reads it wrong, write `fejda` in the prompt (captions keep "fadea").
- v09n must be **"sjedne"** (not "sjedni") and **"pola sedam"** clear.
- If one word is stressed wrong, change only that word's spelling and regenerate.

## Option A (recommended): one take, the whole script → `snimak/tts/full.mp3`
Same energy all the way through; I split it into lines with word timings afterwards.

```
[energetic] [playful] Ti nisi frizer. Ti si recepcioner sa makazama. [teasing] A iza tebe čovjek sa pola fejda čeka dvadeset minuta. [fast] [stressed] Javljaš se na telefon, odgovaraš na poruke, zoveš Mirzu da ne zaboravi, pomjeraš Senada na šest. [deadpan] Pa ti se klijent iznervirao i otišao. [dramatic pause] Pa si otpustio recepcionera. [upbeat] [confident] Sad klijent sam bira slobodno vrijeme i zakaže. Dan prije mu stigne podsjetnik. [casual] A ako ne može, pomjeri termin iz aplikacije. [satisfied] I u pola sedam sjedne tačno na svoje vrijeme. [warmly] [proud] Ti si opet frizer.
```

## Option B: one file per line → `snimak/tts/<file>.mp3` (2–3 takes each, keep the best)

| File | Prompt |
|---|---|
| v01 | `[energetic] [playful] Ti nisi frizer. Ti si recepcioner sa makazama.` |
| v02 | `[teasing] A iza tebe čovjek sa pola fejda čeka dvadeset minuta.` |
| v03 | `[fast] [stressed] Javljaš se na telefon, odgovaraš na poruke,` |
| v04 | `[fast] [stressed] zoveš Mirzu da ne zaboravi, pomjeraš Senada na šest.` |
| v04b | `[deadpan] Pa ti se klijent iznervirao i otišao.` |
| v05 | `[mischievous] Pa si otpustio recepcionera.` |
| v06 | `[upbeat] [confident] Sad klijent sam bira slobodno vrijeme i zakaže.` |
| v07 | `[upbeat] Dan prije mu stigne podsjetnik.` |
| v08 | `[casual] A ako ne može, pomjeri termin iz aplikacije.` |
| v09n | `[satisfied] I u pola sedam sjedne tačno na svoje vrijeme.` |
| v11 | `[warmly] [proud] Ti si opet frizer.` |

The CTA is written on screen, not spoken, so it needs no take.

When the takes are in `snimak/tts/`, say so and I'll swap them in (re-time to the voice, Scribe/Whisper word timings, check the captions against the real takes, check every cut for chopped words).
