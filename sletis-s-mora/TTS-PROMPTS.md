# Sletiš s mora: ElevenLabs text-to-speech prompts

**Setup:** elevenlabs.io → Text to Speech → model **Eleven v3** (the only model that understands the `[tags]`) → language Bosnian
(if it isn't listed: Croatian) → Stability **Natural**. Generate each file **separately**, 3–4 takes each, and keep the best.
Save the files under the names below in `sletis-s-mora/snimak/tts/` (mp3 is fine).

Tips (from poziv):
- Write `frizer` in lowercase. In caps it sometimes gets spelled out letter by letter.
- If **Chairo** comes out wrong, write it as `Čero` in the prompt and generate again. The subtitles keep the correct spelling.
- `...` = a short pause, `—` = a slightly longer one. **v01 has no pause:** the hook has to be quick. If a take starts slowly or with a breath, pick another; I trim the silence anyway.
- If a word is stressed wrong, change only that word's spelling and try again. Tags in English, text in Bosnian.
- Some files are **one take on purpose** (v01, v04, v06). Two separately generated lines glued together sounded disconnected in poziv. I cut these takes at the pauses myself.

---

## Narrator: warm, joyful, a friend telling a story (same as poziv: Katie)

| File | Prompt | Scene |
|---|---|---|
| **v01.mp3** | `[playful] [energetic] Frizer na moru. [exasperated] A klijenti opet zovu!` | hook, big type slams in |
| v02.mp3 | `[sighs] [frustrated] Pola godišnjeg potrošiš na dogovaranje termina.` | sunset, still on the phone |
| v03.mp3 | `[warm] [confident] Ili se odmaraš... a Chairo zakazuje za tebe.` | split frame |
| **v04.mp3** | `[cheerful] Novi termin. [playful] I opet. [amused] I opet.` | pushes stacking (keep the three short and rhythmic, about half a second between) |
| v05a.mp3 | `[relaxed] [warm] Klijenti zakažu sami.` | 3 clients book |
| v05b.mp3 | `[lazy] [content] Ti ne podigneš ni slušalicu.` | Kenan asleep under the hat |
| **v06.mp3** | `[happy] [relaxed] Vratiš se odmoran... [proud] a sedmica već puna.` | back in the shop, full week |
| v07.mp3 | `[excited] [curious] Hoćeš li je za svoj salon?` | CTA |
| v08.mp3 | `[excited] Napiši frizer u komentar... [emphatic] [joyful] i dobij je besplatno!` | CTA |

## Clients: five different voices, quick and pushy, talking over each other (they overlap, about 0.5 s apart)

Use a different voice for each. Keep every line **short and fast** (about 1–1.3 s). Phone-call feel is fine.

| File | Who | Prompt |
|---|---|---|
| q1.mp3 | young guy, casual | `[casual] [fast] Kenane, ima li šta u petak?` |
| q2.mp3 | man ~40, a bit impatient | `[impatient] [fast] Jesi li otvoren u subotu?` |
| q3.mp3 | young guy, pleading | `[pleading] [fast] Možeš li me ubaciti sutra?` |
| q4.mp3 | a woman (calls for her son/husband) or another young guy | `[annoyed] [fast] Brate, kad se vraćaš?` |
| q5.mp3 | deep older voice | `[gruff] [low voice] Ima li termin za bradu?` |

---

## If you can't find a voice: Voice Design (Voices → Create → Voice Design)

- **Narrator:** use Katie from poziv, so the series sounds the same.
- **Clients:** `A young Bosnian man in his twenties, casual and a bit pushy, fast talker, natural Sarajevo street speech, phone-call feel.` Change the age and tone for each one (impatient forties, pleading twenties, gruff fifties with a deep voice).

Preview text: `Kenane, ima li šta u petak? Jesi li otvoren u subotu? Brate, kad se vraćaš?`

When the files are in `snimak/tts/`, tell me. I'll switch `config.js` to one file per line, cut v01/v04/v06 into their parts, re-time the cues from the real words (Scribe), and render the next version.
