# Ponoć: ElevenLabs text-to-speech prompts (for the final voice)

Round 1 runs on free edge-tts stand-ins (`config.js → voices`). There is no `.env` with an ElevenLabs key in the repo root right
now (and the last key had no text-to-speech permission), so these takes have to be made on the website, as for poziv.

**Setup** (as poziv): elevenlabs.io → Text to Speech → **Eleven v3** → language Bosnian (or Croatian) → Stability **Natural**.
Each line separately, 3–4 takes, keep the best. Save as `ponoc/snimak/tts/<file>` with the names below. Then (Claude):
`node tools/transcribe.mjs snimak/tts/<id>.mp3` for each (Scribe word times), set
`voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", tempo: { … } }` and rebuild; check every subtitle against the take
and every line end for a chopped word (memory.md, 2026-12-08).

Tips: write `frizer` in lowercase; `...` = a short pause; tags in English, text in Bosnian. The hook (v01, v02) has no slow start.
Round 5: the CTA is the narrator's own voice (below), not the shared `assets/vo/cta/` take. Round 6: two lines, ctaQ + ctaC (they replace cta1); v11 is split into v11a + v11b (no long pause between the sentences). Round 12 (owner): v11b "Tvoj telefon šuti." is removed from the film (snimak/tts/v11b.mp3 is unused).

## Narrator: Katie (as poziv), warm, a friend telling a story

| File | Prompt |
|---|---|
| v01.mp3 | `[energetic] [playful] Zamisli da si frizer.` |
| v02a.mp3 | `[hushed] Ponoć je, ti i žena...` |
| v02b.mp3 | `[frustrated] [disappointed] [angry] A opet telefon!` (said strongly; round 3, the owner's wording "a opet". The edge stand-in can only go lower, faster and louder: the real emotion comes with this take) |
| v08.mp3 | `[knowing] [playful] A mogao je zakazati sam.` |
| v09.mp3 | `[warm] U ponoć, za deset sekundi, dok ti spavaš.` (round 7: ONE flowing sentence, commas only, no stop in the middle; the build closes any pause inside it to 0.12 s with `maxPause`) |
| v10.mp3 | `[cheerful] Ujutru samo vidiš: novi termin.` |
| v11a.mp3 | `[confident] [warm] Klijenti zakazuju sami.` (round 6: v11 split. Round 12: v11b is cut, so ctaQ follows this line ≈0.4 s later) |
| ctaQ.mp3 | `[playful] [curious] Hoćeš i ti da spavaš sa ženom?` (a real question, the pitch rising on "ženom"; round 6, the owner's wording. The edge stand-in falls at the end. Round 7: it opens the outro, ≈0.4 s after the previous line; round 12: that is v11a "Klijenti zakazuju sami.") |
| ctaC.mp3 | `[warm] Napiši frizer u komentar... i dobij aplikaciju besplatno!` (warm, not shouted; ≈0.15 s after ctaQ) |

Optional: v01 + v02a + v02b as ONE take (no gaps between them, round 3) (`[energetic] [playful] Zamisli da si frizer. [hushed] Ponoć je, ti i žena... [frustrated] A opet telefon!`) split with `to` + `join`
(README §4 C), like poziv v9.

## Kenan: the barber, woken up at midnight (e.g. Will or a Croatian male voice)

| File | Prompt |
|---|---|
| v03.mp3 | `[sleepy] [whispering] Halo...?` |
| v06.mp3 | `[sleepy] [deadpan] Spavam, Mirza.` |

## Mirza: young client, loud, cheerful, wide awake

| File | Prompt |
|---|---|
| v04a.mp3 | `[loud] [cheerful] Brate, jesi budan?` |
| v04b.mp3 | `[casual] Ima li šta sutra za fade?` |
| v07.mp3 | `[unbothered] [cheerful] Dobro, u koliko onda?` |

## Žena (Kenan's wife): dry, sleepy, not looking at him

| File | Prompt |
|---|---|
| v05.mp3 | `[sleepy] [dry] [annoyed] Reci mu da spavaš.` |

## Voice Design (if the library has no fit)
- **Mirza:** `A young Bosnian man in his early twenties, loud, cheerful and carefree, wide awake at midnight, casual Sarajevo street speech, phone-call feel.`
- **Žena:** `A Bosnian woman in her early thirties, sleepy and dry, quietly annoyed, low and calm, deadpan humour, natural Bosnian pronunciation, close microphone.`
- **Kenan:** `A Bosnian barber in his early thirties, just woken up, groggy whisper, medium-low voice, natural Sarajevo speech.`
