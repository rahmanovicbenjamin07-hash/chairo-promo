# Poziv: ElevenLabs text-to-speech prompts

**Setup:** elevenlabs.io → Text to Speech → model **Eleven v3** (the only one that understands the `[tags]`) → language Bosnian
(if it isn't listed: Croatian) → Stability **Natural**. Generate each line **separately**, 3–4 takes each, and keep the best.
Save as `v01.mp3`, `v02.mp3`… (the names below) in `poziv/snimak/tts/`.

Tips:
- Write `frizer` in lowercase. In caps, "FRIZER" sometimes gets spelled out letter by letter. Emphasis comes from the tags and the `!`.
- `...` = a short pause, `—` = a slightly longer one. **Not in the first two lines:** the hook has to be quick, with no pause (the first second decides whether people keep watching). If a take still starts slowly or with a breath, pick another one; I'll also trim the silence at the start.
- If a word is stressed wrong, change only that word's spelling (e.g. separate it with a hyphen) and try again.
- Tags in English work best; the text stays in Bosnian.

---

## Narrator: joyful, warm, like a friend telling a story (a female voice, e.g. Katie)

| File | Prompt |
|---|---|
| v01.mp3 | `[energetic] [playful] Zamisli da si frizer.` |
| v02.mp3 | `[exasperated] Usred šišanja, i opet telefon!` |
| **v01-02.mp3** (v9, in use: replaces v01 + v02) | `[energetic] [playful] Zamisli da si frizer usred šišanja [exasperated] i opet telefon!` — one continuous take |
| v09.mp3 | `[cheerful] Neko zove... [upbeat] neko zakaže u aplikaciji.` |
| v10a.mp3 | `[warm] [confident] A ti sve vidiš — na jednom mjestu.` |
| v10b.mp3 | `[playful] [relieved] Bez sveske... i olovke.` |
| v11.mp3 | `[excited] [curious] Hoćeš li je za svoj salon?` |
| v12.mp3 | `[excited] Napiši frizer u komentar... [emphatic] [joyful] i dobij je besplatno!` |

## Kenan: barber, young-to-middle-aged, relaxed, mid-cut, friendly (e.g. Will or a Croatian male voice)

| File | Prompt |
|---|---|
| v03.mp3 | `[casual] [friendly] Reci, Senade.` |
| v05.mp3 | `[thoughtful] [mumbling] Čekaj da vidim...` |
| v06.mp3 | `[helpful] [questioning] U dva?` |
| v08.mp3 | `[cheerful] [relaxed] Evo, upisujem te.` |

## Senad: an older man (~70), warm, a bit loud like an old man on the phone, slower

| File | Prompt |
|---|---|
| v04a.mp3 | `[loud] [warm] [old man] Kenane, sine... ima li šta danas?` |
| v04b.mp3 | `[chuckles] [self-deprecating] Ma ja ti te aplikacije... ne znam.` |
| v07.mp3 | `[satisfied] [warm] Može.` |

---

## If you can't find a voice: Voice Design (Voices → Create → Voice Design)

- **Narrator:** `A warm, joyful young Bosnian woman in her late twenties, bright and friendly smile in her voice, clear Balkan Slavic pronunciation, conversational storyteller for a social media ad, close studio microphone.`
- **Kenan:** `A relaxed Bosnian barber in his early thirties, friendly and easygoing, slightly busy, medium-low voice, natural Sarajevo street speech, close phone-call feel.`
- **Senad:** `An elderly Bosnian man around seventy, warm and slightly raspy, talks a bit loudly like on an old phone, slow and kind, grandfatherly, natural Bosnian pronunciation.`

Design preview text (paste it into the preview field): `Kenane, sine, ima li šta danas? Ma ja ti te aplikacije ne znam. Može, može.`
