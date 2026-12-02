# Koliko je fade: ElevenLabs text-to-speech prompts (final script, v11)

**Setup:** elevenlabs.io → Text to Speech → model **Eleven v3** (the only one that understands `[tags]`) → language Bosnian
(if it isn't listed: Croatian) → Stability **Natural**. Generate each file **separately**, 3–4 takes, keep the best.
Save with the exact file names below in `koliko-je-fade/snimak/tts/`.

Tips:
- Write `frizer` lowercase (caps get spelled out). Write `di-em` for DM.
- No pauses unless shown: the film has no dead pauses. If a take starts with a breath or slowly, pick another.
- If a word is stressed wrong, change only that word's spelling and retry. Tags in English, text in Bosnian.
- Commercial use needs a paid ElevenLabs plan.

---

## 1. Narrator: warm, lively female voice, a friend telling the story (e.g. Katie)

| File | Prompt |
|---|---|
| v02.mp3 | `[firm] [exasperated] Deseti put danas.` |
| v02b.mp3 | `[weary] [storytelling] A navečer, opet isto.` |
| v03.mp3 | `[warm] [confident] U Chairu su usluge i cijene već na profilu.` |
| v04.mp3 | `[upbeat] Klijent vidi cijenu i zakaže.` |
| v04b.mp3 | `[cheerful] Tebi stigne termin i klijent dođe.` |
| v05a.mp3 | `[relaxed] [content] Bez pitanja, bez poruka.` (one take for both, no pause; Claude splits it) |
| v05.mp3 | `[warm] [satisfied] Ti samo šišaš.` |
| v06.mp3 | `[excited] [curious] Hoćeš li je za svoj salon?` |
| v07.mp3 | `[excited] Pošalji nam frizer u di-em... [emphatic] [joyful] i dobij je besplatno!` |

## 2. Kenan: the barber, tired and flat (male, early 30s)

| File | Prompt |
|---|---|
| kenan.mp3 | `[sighs] [tired] [flat] Petnaest.` |

## 3. Dino: the client who booked, relaxed and pleased (male, 20s)

| File | Prompt |
|---|---|
| dino.mp3 | `[cheerful] [casual] E, imam zakazano.` (quick, natural) |

## 4. Clients in the opening pile-up: short, impatient, like voice messages (4 different voices)

**Client A: young man, impatient**

| File | Prompt |
|---|---|
| q1.mp3 | `[casual] [impatient] Koliko je fade?` |
| q6.mp3 | `[friendly] [impatient] Brate, koliko je fade?` |

**Client B: man in his 30s**

| File | Prompt |
|---|---|
| q2.mp3 | `[curious] Koliko je brada?` |
| q9.mp3 | `[short] [curt] Cijena za bradu?` |

**Client C: woman, a mother, polite but rushed**

| File | Prompt |
|---|---|
| q4.mp3 | `[polite] [rushed] Koliko košta šišanje?` |
| q10.mp3 | `[annoyed] [insistent] Koliko je fade?!` |

**Client D: older man (~50), low, gruff**

| File | Prompt |
|---|---|
| q5.mp3 | `[matter-of-fact] Fade i brada, koliko?` |

---

## If you can't find voices: Voice Design (Voices → Create → Voice Design)

- **Narrator:** `A warm, lively young Bosnian woman in her late twenties, bright friendly smile in her voice, clear Balkan Slavic pronunciation, conversational storyteller for a social media ad, close studio microphone.`
- **Kenan:** `A tired Bosnian barber in his early thirties, medium-low voice, flat and worn out after a long day, natural Sarajevo speech, close microphone.`
- **Dino:** `A relaxed young Bosnian man in his mid twenties, friendly and confident, casual street speech, natural Sarajevo accent.`
- **Client A:** `A young Bosnian man around twenty, impatient, sending a quick voice message, casual street speech.`
- **Client B:** `A Bosnian man in his thirties, short and to the point, neutral everyday voice.`
- **Client C:** `A Bosnian mother in her late thirties, polite but rushed, slightly annoyed, everyday speech.`
- **Client D:** `An older Bosnian man around fifty, low gruff voice, matter-of-fact.`

Preview text: `Koliko je fade? Koliko je brada? E, imam zakazano.`

When the files are in `snimak/tts/`, tell Claude: it transcribes them, switches `config.js → voice` to the one-file-per-line layout, and re-times the film.
