# Ne dođe B: ElevenLabs text-to-speech prompts

**Setup:** elevenlabs.io → Text to Speech → model **Eleven v3** (only v3 understands the `[tags]`) → language Bosnian
(Croatian if Bosnian isn't listed) → Stability **Natural**. Generate each line **separately**, 3–4 takes each, keep the best.
Save under the file names below in `ne-dodje-b/snimak/tts/`.

Tips (same as poziv):
- "Chairo" is written **Čero** so it's said right.
- `...` = short pause. **No pauses in the hook (v01 + v02):** the first second decides. If a take starts slow or with a breath, take another.
- If one word is stressed wrong, change only that word's spelling and regenerate.
- Lines run almost back to back in the film, so short, tight takes work best.
- The CTA ("Hoćeš li je za svoj salon?" / "Napiši frizer u komentar…") already exists as shared takes in `_template/assets/vo/cta/`. No need to generate it again.

---

## Narrator: warm, energetic, like a friend telling you a story (female, e.g. Katie, same as poziv)

| File | Prompt |
|---|---|
| **v01-02.mp3** (preferred: one take) | `[energetic] [playful] Zamisli da si frizer. [exasperated] Subota, gužva... a Mirza u deset ne dođe.` |
| v01.mp3 (fallback) | `[energetic] [playful] Zamisli da si frizer.` |
| v02.mp3 (fallback) | `[exasperated] Subota, gužva... a Mirza u deset ne dođe.` |
| v05.mp3 | `[frustrated] [fast] Dok se on javi, cijeli dan ti se pomjeri.` |
| v06.mp3 | `[upbeat] [confident] Sad mu Čero sam piše, dva sata prije.` |
| v08a.mp3 | `[casual] I samo ga pomjeri.` |
| v08b.mp3 | `[cheerful] A deset odmah uzme Adnan.` |
| v09a.mp3 | `[satisfied] Stolica puna.` |
| v09b.mp3 | `[playful] [smug] A ti nikoga nisi zvao.` |

## Kenan: barber, early thirties, waiting by the empty chair, a bit annoyed but friendly (e.g. Will, as in poziv)

| File | Prompt |
|---|---|
| v03.mp3 | `[annoyed] [phone call] Mirza, gdje si, brate?` |

## Mirza: young guy, just woken up by the phone, groggy, guilty

| File | Prompt |
|---|---|
| v04.mp3 | `[groggy] [just woke up] [sheepish] Joj, bruda... zaboravio.` |
| v07.mp3 | `[sleepy] [mumbling] Uh, u deset ne mogu...` |

---

## If you can't find a voice: Voice Design (Voices → Create → Voice Design)
- **Narrator:** `A warm, energetic young Bosnian woman in her late twenties, a smile in her voice, clear Balkan Slavic pronunciation, conversational storyteller for a social media ad, close studio microphone.`
- **Kenan:** `A relaxed Bosnian barber in his early thirties, friendly but impatient, medium-low voice, natural Sarajevo street speech, phone-call feel.`
- **Mirza:** `A Bosnian man in his mid twenties who just woke up, groggy and hoarse, mumbling, casual Sarajevo slang, close phone-call feel.`

When the takes are in `snimak/tts/`, tell me and I'll swap them in (re-time to the voice, check subtitles against the real takes).
