# Chairo, "Kenan nije tu" · review log

## Round 1 · 2026-12-22 · renders/v5-final.mp4 (v1–v4 = earlier passes of the same round)
**Measured on v5-final:** 50.43 s · −14.4 LUFS · −2.0 dBTP · check 0 errors, 1 warning (`dead_stretch`: the checker does not see motion driven by the engine) · freezedetect ≥ 0.8 s: none · silencedetect −50 dB ≥ 0.4 s: none · longest gaps without a line: 2.25 s (the rise) and 2.05 s (the door).
**Fixed on the way:** hair looked like mud, redrawn as combed strands · loose bumps in front of Kenan · Kenan's arm through the closed door · first frame of the "Ja!" bubble upside down · cut hair looked like a glove · sounds covered the voices (now ducked) · scream ran into the studio.
**Whisper (local large-v3, whole mix in one pass):** clean: 1–7, 9, 11, 12, 14–16, 18, 20–22. Differences: l8 "raste" → "raspe" · l10 "prođi" → "rođi" · l13 "Peti" → "Pjeti" · l17 (crowd) "Jeno" · l19 "Čeiru" (= Chairu as spoken) · outro "frizeru" → "frizero". Lines cut out one by one read worse (l1, l5, l8, l9, l10, l14, l21); l1, l9, l14 and l21 also from the raw voice: listen to those first.
**App facts:** checked in bsaas-app main 53f4e91 and one marketing still. For the 18th the title reads "pon 18.1. u 17:00", as in the code.
**Looked at:** v5 whole film every 0.5 s, phone in and out at 15 fps; the other transitions at 8–15 fps on v2–v4.
**Not verified:** nothing was heard, only measured. App screens compared by eye, not pixel by pixel; the wheel in motion was not compared with the real app. The key, Emir's steps, the diesel and the kick measure quiet.
**Weakest shot:** the "Ja!" wide: a few hands at the two edges, not a whole street, and Kenan is small in it.
**Sounds (Freesound previews, CC0 on every sound's page; https://freesound.org/s/<id>/):** door rattle 235473 · cup 524999 · scream 241573 · scissors 390167 · puff 432170 · window 679174 · car alarm 548471 · diesel 565597, 870858 · brakes 456764 · kick 555042 · hair 525268 (dry grass), 138271 · surf 549334 · crowd 397434 · key 458405 · door with bell 726253 · boot 501015 · bag 511650 · steps 613849 · sip 360475 · street 727878. Made here: `hair-in/back.wav` (from 525268 + 549334), `ja-0..2.wav` (edge-tts crowd). Rest from earlier films.

## Round 2 (2026-12-22): owner on v5
- "make voices" = ElevenLabs allowed for this film. The proposed picture/sound fixes (tan, "Ja!" shot, phone over Emir, diesel) were NOT answered, so they are not in.

**Built (renders/v6-final.mp4):** all lines on ElevenLabs v4: Haris Boris, Dino Dominik, TV Sara, policeman Jusuf, commentator Davor, goalkeeper Luka, Emir Martin, Kenan + outro Ivan. 8 calls, 992 characters, 0 retries. "Ja!" = four real voices + pitch-shifted copies. Owner's voice EQ, tempo 1.05–1.12, everything retimed.
**Side change:** limiter ceiling −2.4 → −3.4 dB (true peak had come out at −0.5).
**Measured on v6-final:** 51.40 s · −14.3 LUFS · −1.4 dBTP · check 0 errors, 1 known warning · no silence ≥ 0.4 s below −50 dB · no freeze ≥ 0.8 s · voice at least 7.5 dB over the sounds on every line (weakest: the commentator).
**Whisper large-v3 on the whole mix:** clean except "sjednem" → "sjedno", "sedmicu" → "sednicu", "nikom nisi" → "niko mi si".
**Looked at:** whole film every 0.5 s, phone 38.5–44.5 at 3 fps. **Not verified:** nothing was heard.
