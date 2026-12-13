# Naracija — Telefon daje otkaz (v8, as spoken)

All roles on **ElevenLabs `eleven_v4`** with audio tags (owner OK, round 5), `language_code: bs`, similarity 0.75. Generator
`tools/eleven-v5.mjs`, prompts `snimak/v5/prompts.json`, candidates `snimak/v5/cand/<id>-<n>.*`, picks `snimak/v5/<id>.mp3`
(raw takes, no cuts; `tools/v5-pick.py` copies them).
**v7:** the phone (v02, v03, v05, v06) is **Slobodan** (`adxhr4Ei7ASJ3Cz7fxwX`, owner pick after `snimak/phone-audition/`):
`tools/eleven-v7.mjs`, prompts `snimak/v7/prompts.json`, candidates `snimak/v7/cand/`, picks `snimak/v7/<id>.mp3` (`tools/v7-pick.py`,
same word-start rules).
**v8:** the phone lines re-voiced ANGRY with no sigh/breath (owner round 8): `tools/eleven-v8.mjs` (adds per-take `speed`, ≤ 1.1),
prompts `snimak/v8/prompts.json` (4–5 takes per line), candidates `snimak/v8/cand/`, picks `snimak/v8/<id>.mp3` (`tools/v8-pick.py`;
hand word starts from the signal: v02 "Brate" 0.10, v03/v06 "Ja" 0.03). No atempo on any phone line. Every line also gets the owner's cleanup EQ (`config.voiceEq`, since v6). Words: Scribe (`snimak/v5/<id>.scribe.json`), phrase starts after a pause
fixed from the signal → `snimak/v5/<id>.json`. Film times from `npm run build` (speech start–end incl. the take's breath/sigh).

| id | who | voice | take · prompt (tags) | tempo | film (s) | line |
|---|---|---|---|---|---|---|
| v01 | narator | 4vkn1E85GfXGoH86xgU7 | v01-1 · `[excited] [knowingly, with a smile]`, stab 0.5 | ×1.05 | 0.00–3.99 | Zamisli da si frizer, usred šišanja, i opet telefon! |
| v02 | telefon | Slobodan (adxhr4Ei7ASJ3Cz7fxwX) | v8 v02-1 · `[furious] [shouting] [fast]` "Brate! …danas!", stab 0.0 | — | 4.59–7.44 ("Brate" voiced 4.61 = 0.24 s after take-off 4.37, landing 4.87) | Brate! Četrdeset sedmi poziv danas! |
| v03 | telefon | Slobodan | v8 v03-3 · `[defiant] [angry] [fast]` "…otkaz!", stab 0.3, speed 1.1 | — | 7.49–9.08 | Ja dajem otkaz! |
| v04 | Kenan | Davor (kpx2bGcCm6NK1UJ5jxMH) | v04-3 · `[panicked] [shouting]` "?!", stab 0.0 | — | 9.11–10.71 | A ko će mi zakazivat'? |
| v05 | telefon | Slobodan | v8 v05-5 · `[shouting] Čero! [defiant] [fast]`, stab 0.0, speed 1.1 (gap 0 after Kenan) | — | 10.71–14.35 | Chairo! Klijenti vide slobodne termine i zakažu sami! (typed "Čero") |
| v06 | telefon | Slobodan | v8 v06-1 · `[defiant] [cocky] [fast]` "…more!", stab 0.0, speed 1.1 | — | 14.41–15.70 | Ja idem na more! |
| v07 | narator | 4vkn1E85GfXGoH86xgU7 | v07-3 · `[playful] … [warmly] … sami!`, stab 0.0 | — | 15.80–19.90 | Telefon ne može više? Ne mora. Neka zakažu sami. |
| ctaAsk | narator | 4vkn1E85GfXGoH86xgU7 | ctaAsk-1 · `[warmly] [inviting]`, stab 0.5 | — | 19.95–21.70 | Hoćeš li je za svoj salon? |
| ctaLine | narator | 4vkn1E85GfXGoH86xgU7 | ctaLine-1 · `[warmly] [excited]` "FRIZER", stab 0.5 | — | 21.73–25.05 | Napiši FRIZER u komentar i dobiješ je besplatno! |

Film 26.25 s (v7 30.37, v5/v6 29.18, v4 25.37). v8: no sigh anywhere; v02 starts mid-jump (gap 0.60 after v01), gaps v03 0.05, v04 0.03,
v05 0, v06 0.06. The v7 sigh takes stay in `snimak/v7/` (unused since v8).
(v7 note, superseded:) Film 30.37 s (v5/v6 29.18, v4 25.37). v01 is one run: no silence ≥ 60 ms under −45 dB anywhere in the line (only a quick in-breath before
"usred", 1.44–1.56 s in the file). v02 opens with a real sigh (v7: ~1.2 s unvoiced exhale, Scribe `[uzdah]` 0.06–1.38), placed 0.1 s after the landing
(after the pop/thud, the boing has faded); "Brate." comes 1.35 s after the landing (v5 1.12, v4 0.17); its subtitle waits for the word (6.07).
The v5 Marko phone takes stay in `snimak/v5/` (unused since v7).
The v2–v4 edge-tts stand-ins stay in `snimak/edge/`, v1's ElevenLabs takes in `snimak/tts/` (both unused).
