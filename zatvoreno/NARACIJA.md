# Chairo — "Pljačka" · narration (path A, script v4 + owner notes through Round 11, 2026-12-03)

`config.js → vo[]` is the machine copy: keep them identical. 128 BPM grid: beat 0.469 s, bar 1.875 s.

**Length (measured, Round 19):** 33.82 s (`maxLength: 35`; Round 17/18: 32.88 — Round 19 adds the punch beat before the glass).
Story voice ends 17.26 s (v08); Senad's booking flow runs to „Zakazano" at 19.27 (held to 20.57); **Round 19: the cut to the shop = THE PUNCH** (Haris's hook lands on Kenan at 21.36, no words), the CTA glass at 21.66 over the boxing brawl; the CTA lines run 22.01–24.41 · 24.66–26.18 · 27.48–29.96; the logo close (30.47 → 33.82) ends the film. v01 has a shout chain (presence EQ + compressor + light saturation, +3.5 LU over the other lines, the fx/music ducked under it).

**Round 11 changes (owner):** after v05 the DMs drop in as lock-screen notifications (no voice change). Senad's line is cut to „Ja… ja sam se zakazao…" (no „preko aplikacije"); NEW v07 Haris, angry: „Šta si se zakazao?!" as the four snap their dryers onto Senad (+ a click + Kenan's gasp); NEW v08 Senad, stammering: „Pa… pa aplikacija…" and he books the four on his own phone. NEW closer (ctaL1–3 below) replaces „Ne možeš odgovoriti svima. / Zato postoji Chairo. / Napiši FRIZER u komentar.".

**Voice now (Round 16): the owner's ElevenLabs v3 takes**, `snimak/tts/<id>.mp3` (v01 v02 v03 v03b v03c v03d v05 v06 v07 v08 ctaL1 ctaL2 ctaL3), word times from Scribe (`snimak/tts/<id>.json`). config.js `voice: { provider: "recording", lines: "snimak/tts/{id}.mp3" }`; the edge-tts line is kept commented above it. Each line is trimmed to its speech (−50 dBFS, 15 ms head, 60 ms tail; `from`/`to` where the take opens with a whimper or ends in a long decay), levelled to the same loudness (≈ −18 LUFS on the voice stem, v01/v07 shouted −17.5; `vol` per line) and caught by a voice-bus peak limiter (−1.5 dBFS).
Scribe on the raw takes (word for word except the spellings): „Ovo je pljačka!" · „Nećemo pare." · „Hoćemo Fejd." · crew: „Hoće na feat." (v03b, muttered) · „Hoćemo fade." (v03c, v03d) · „Mjesec dana nas držiš na sinu." (= seenu) · „J-ja, ja sam se zakazao." · „Šta si se zakazao?" · „Pa, pa aplikacija." · „Znaš frizera koji te drži na sinu?" · „Pošalji mu ovaj video." · „Klijenti se mogu zakazati sami." (v16 take, now `ctaL3-v16.mp3` + `.json`) → **Round 17 take: „Klijenti se mogu i sami zakazati."** (word for word).
Whisper `--free` on the final mix (renders/v16-final.mp4), REVIEW.md Round 16: all lines come back, with Whisper's usual misses („vidjet" for „fejd" under the music, „pošaljem u" for „pošalji mu").
The stand-in notes below are history (≤ v15).
Round 6 results on the final mix (renders/v6-final.mp4), word for word: „Ovo je pljačka." · „Nećemo pare." · „Hoćemo Fade." · „Mjesec dana nas držiš na sino." · „Ja, ja sam se zakazao. Preko aplikacije." · „Hoćeš li je za svoj salon?" · „Napiši frizer u komentar i dobije besplatno!"
Never run Whisper on `assets/vo/*.mp3` directly, because it overwrites the build's `.json` cache.

Stand-in voices:
- **Haris v01–v03:** `bs-BA-GoranNeural`. v03 is at vol 1.3, with the crew layers at 0.10 / 0.08: louder layers made Whisper hear „fredi".
- **Haris v05 (cold):** `bs-BA-GoranNeural` −4 % −6 Hz, vol 1.25.
  - Round 6 line: „Mjesec dana nas držiš na **seenu**" (locative). Goran can't say it: „seenu" → „seno", „siinu" → „sino". The stand-in is spelled „sinu" (Whisper on the mix: „sino").
  - **The real take says „seenu"** (English „seen" + Bosnian ending: „na siinu").
- **Senad v06 (scared):** `hr-HR-SreckoNeural` **−10 % +34 Hz**, vol 1.3, plus a build-time tremble (`shake: { hz 7.5, depth 0.32, vib 0.0011 }`: tremolo + pitch wobble). The stammer „Ja… ja" is in the text; the comma after „zakazao" keeps Whisper from hearing „zakazal".

**Voice final:** ElevenLabs v3, one file per line (`snimak/tts/<id>.mp3`), prompts below.

| # | id | who | Text (exactly as spoken) | Delivery | Lands on (film time; v16 = the ElevenLabs takes, measured) |
|---|----|-----|--------------------------|----------|-------------------------------|
| — | — | (no voice) | — | frame 0: Kenan mid-cut on Senad, cordless trimmer buzzing (upward strokes, flick out). The door SLAMS on beat 1 (0.47, the drop): door BANG, door into the wall. Senad yelps, Kenan shouts. The four pour in. | 0.00 · 0.47 |
| 1 | v01 | Haris (leader) | Ovo je pljačka! | shouted, close, heist-film serious | v16: 1.15–2.46 (OVO 1.22, PLJAČKA 1.70; `to` 1.3) → big type OVO JE / PLJAČKA. |
| 2 | v02 | Haris | Nećemo pare. | cool, flat; he swats the cash away | v16: 2.71–3.91 („pare" 3.51) → NEĆEMO / PARE. (the crew cut waits to 4.22) |
| 3 | v03 | all four (Haris leads) | Hoćemo fade. | low, serious; the crew a hair behind him | v17: 4.21–5.50, crew layers v03b/c/d +0.07/+0.05/+0.06 (each crew „fejd" 40–60 ms after Haris's), at −4.2/−5.3/−5.3 dB under him, panned −0.5/+0.55/+0.1, lp 7/6/6.5 kHz („fejd" 4.91) → HOĆEMO / FADE. (held to the first mask) |
| — | — | (no voice) | — | four masks off on four beats (brass stab + 808 + cloth pull each) | 5.63 · 6.09 · 6.56 · 7.03 (v16: unchanged) |
| — | — | Kenan (vocal SFX, off-screen) | — | **no words, no cut to him**: a sharp gasp heard over the last mask, the trimmer clatters on the tiles off-screen | gasp 7.33 · drop 7.51 · clatter 7.93 |
| 4 | v05 | Haris | Mjesec dana nas držiš na seenu. | **cold and flat**, quiet, no anger; straight from the masks onto him | v16: 7.71–10.05 („držiš" 8.87) |
| — | — | (no voice) | — | Round 15 (owner's pick, replaces the lock-screen flood): on „držiš" Haris SHOVES HIS OWN PHONE at Kenan / the lens: their chat „Kenan Barber 💈", a month of his own unanswered messages (1. okt „Brate imaš termin?" … 8. okt „Halo?" … 15. okt „Kenane??" … 22. okt „Zadnji put pitam."); his thumb flicks it down; „Seen 23:47" under the last one on a hit (tick + low impact), held readable; cut to Kenan's guilty face: a gulp (+ a bead of sweat) | v16: shove 8.81 · scroll 9.13–9.68 · „Seen" 9.71 · Kenan 10.33 · gulp 10.53 · Senad 10.93 |
| 5 | v06 | Senad (client in the chair) | Ja… ja sam se zakazao… | **scared**, trembling, a stammer on „Ja… ja"; Round 15: he is **CUT OFF** in „za-kazao": the take is cut 0.14 s into „zakazao" with a 30 ms fade (`cutAt`), Haris barks over it. For the ElevenLabs take: record the whole line, the build cuts it | v16: 11.02–13.43 (a scared breath, „J-ja" 11.46, a 0.9 s shaky pause, „ja" 12.79, „za-" 13.29, cut 13.43) · cut to the guns 13.22 |
| 6 | v07 | Haris | Šta si se zakazao?! | **angry**, sharp, loud: a bark that INTERRUPTS Senad (overlaps his „za-"); the four dryers snap on + cock on his first word | v16: 13.35–15.13 · „Šta" 13.43 = dryers + the music switch (now on the Brazilian track's bar line, 8 ms before its break) |
| 7 | v08 | Senad | Pa… pa aplikacija… | **terrified, stammering**, almost apologetic; he holds his phone up beside his face, screen out to the four (right hand still up) | v16: 15.35–17.26 (`from` 1.55: the take's 1.5 s of whimpering before „Pa" is skipped; „aplikacija" 16.18) |
| — | — | (no voice) | — | Senad's POV, true scale: he books the four: Kenan → Nastavi → (the time drum on 20:30) ONE tap on 20:00 (the drum rolls to it) → „Zakaži · 15 KM" → „Zakazano · Vidimo se u petak u 20:00." | v16: POV 17.21 · taps 17.51 / 17.85 / 18.47 / 19.07 · Zakazano 19.27 · stripe 19.89 · v19: the punch shot 20.57 (hit 21.36) · the CTA glass 21.66 over the brawl |
| 8 | ctaL1 | narrator (Katie) | Znaš frizera koji te drži na seenu? | knowing, a little teasing; a real question; „seenu" said „siinu" (English „seen" + the Bosnian ending, as in v05); big type on the dark glass | v19: 22.01–24.41 |
| 9 | ctaL2 | narrator (Katie) | Pošalji mu ovaj video. | Round 13 (was „Pošalji mu ovo."): conspiratorial, light, a small smile: a dare; no pause inside the line | v19: 24.66–26.18 → share sheet 24.41 → tap 25.32 → the video bubble → „Seen" 26.71 |
| 10 | ctaL3 | narrator (Katie) | Klijenti se mogu i sami zakazati. | Round 17 (owner's new take; Round 13: „…zakazati sami."): warm, direct, the solution, calm and even; big type under the phone | v19: 27.48–29.96 |
| — | end | — | logo draw · „Chairo" · Šišaj. / Ne dopisuj se. · chairo.app | — | v19: 30.47 → 33.82 |

**Music (Round 15; Round 16: the switch moved to film 13.43 with the real takes, still on „Šta", now on track 1's bar line just before its break; both CC BY 4.0: put the credit lines in the post caption/description):**
- 0 → 12.52: "Phonk Brazilian Aura" by Alex Morgan, CC BY 4.0 (https://freemusicarchive.org/music/alex-morgan/phonk-drift/phonk-brazilian-aura-short-loop/), read from 14.30 s (its drop on the door slam).
- 12.52 → end: "t4k3 d0p3" by DJ HU15051, CC BY 4.0 (https://freemusicarchive.org/music/dj-hu15051/free-phonk/dj-hu15051-t4k3-d0p3/), from its start, the hard cut on Haris's „Šta".
- Licence text: https://creativecommons.org/licenses/by/4.0/ . The THCF clip is out of the film (Round 15).

**Round 13 stand-ins (Whisper `--free`):**
- ctaL2 `narr`, spelled „Pošalji, mu ovaj video." (comma after „Pošalji"): „Posalji mu ovaj video." Tried: „Pošalji mu ovaj video." → „Pošaljimo u ovaj video."; „Pošalji mu, ovaj video." → „Posaljimo ovaj video.".
- ctaL3 `narr`: „Klijenti se mogu zakazati sami." (word for word).
- The real spellings for the final takes are the ones in the table („Pošalji mu ovaj video." / „Klijenti se mogu zakazati sami.").

**Round 11 stand-ins (Whisper `--free`, on the vo stem; the mix in brackets where it differs):**
- v06 `senadScared` (+ shake): „Ja, ja sam se zakazao." [mix: „…zakazal."]
- v07 `harisAngry` = `bs-BA-GoranNeural` +12 % −2 Hz, vol 1.3: „Šta si se zakazao?" (word for word)
- v08 `senadScared` (+ shake): „Pa aplikacija." [mix: „Pa, paplikacija."] (the stammered „pa… pa" merges; fine for a stand-in)
- ctaL1 `narr`, spelled „…na sinu?" (as v05): „Znaš frizera koji te drži na sino." (= „seenu" said aloud; Vesna reads „seenu" wrong)
- ctaL2 `narr`, spelled „Pošalji mu, ovo." (the comma: without it Whisper hears „Pošaljimo ovo"): „Pošali mu ovo."
- ctaL3 `narr`: „Frizeru, klijemti se mogu zakazati sami." (one letter off)

**Round 8 (owner's pick „Short punch", replaced in Round 11):** the CTA is this film's own three lines (above), spoken and written out one line at a time. They replace the shared ask line „Hoćeš li je za svoj salon?" and „Napiši frizer u komentar… i dobij je besplatno!" (the shared takes in `assets/vo/cta/` stay for other films).
Stand-in now: `bs-BA-VesnaNeural` +4 %, vol 1.25, „Chairo" spelled „Čero" (house rule). Whisper on the mix: „Ne možeš odgovoriti svima." · „Zato postoji Čero." · „Napiši frizer u komentar." (one take came back word for word; on the music Whisper often writes „freezer" / „frizeru", the English homophone of the Bosnian word, so it is listed under Not heard-verified in REVIEW.md).

On screen (Round 11): the three heist lines as big type, Kenan's lock screen with the DM notifications, the guns on Senad, Senad's booking flow for the four ending on „Zakazano" 20:00, and the CTA (ctaL1 / ctaL3 big, the share → „Seen" phone). No subtitles.

Removed in Round 6: the cut to Kenan after the masks (gasp is off-screen), the bottles SFX, the per-robber booking beat (only Haris books, the others watch), the music's deflate under Senad.

Removed in v4 (Round 5): the cops, the siren and „Mi smo zakazani u osam."; Kenan's „Pa što mi se niste javili?!"; „Mjesec dana ti pišemo!".

**Vocal SFX (not narration, all CC0 from Freesound, cut with fades in `assets/sfx/dl/`):**

| file | sound | source |
|---|---|---|
| `yelp.mp3` | Senad's yelp on the slam | 402405 „Susto"; its own tail is ~130 ms, padded with silence |
| `shout.mp3` | Kenan's shout | 697439 „Short scream sfx" |
| `gasp.mp3` | Kenan's gasp after the masks | 344407 „Male Gasp 1" |
| `door-kick.mp3` | the door BANG | — |
| `bang-wall.mp3` | the door into the wall | 406641 |
| `bottles.mp3` | (unused since Round 6) bottles knocked over | 762363 |
| `clatter.mp3` | the clipper hitting the floor | 880525: a key on tile, low-passed at 9 kHz. No CC0 recording of a clipper drop exists. |

If ElevenLabs is used for the voices, the gasp/yelp/shout can be re-made with the same actors so they match:
- Kenan: `[gasps sharply]` / `[shouts in surprise] Ej!`
- Senad: `[yelps, startled]`

---

## ElevenLabs v3 prompts (final takes)

**Setup:**
1. elevenlabs.io → Text to Speech → **Eleven v3**.
2. Language: Bosnian (else Croatian). Stability: **Natural**.
3. Make one file per line, 3–4 takes each, and keep the best.
4. Save each as `pljacka/snimak/tts/<file>`, then run `node tools/transcribe.mjs snimak/tts/<file>` (Scribe) for each.
5. In config.js set `voice: { provider: "recording", lines: "snimak/tts/{id}.mp3" }`.

Notes:
- Round 16: the v03 layers (`line.with`) now work in recording mode too (tools/build.mjs fileLine): v03b/c/d sit under v03 at their delay, vol, pan and low-pass and don't move the film clock.
- v01 must start instantly (no breath).

### Haris, the crew leader: late twenties, heist-film tough, loud, close mic
| File | Prompt |
|---|---|
| v01.mp3 | `[shouting] [intense] Ovo je pljačka!` |
| v02.mp3 | `[flat] [unimpressed] Nećemo pare.` |
| v03.mp3 | `[low] [serious] Hoćemo fade.` (the lead of the crew line) |

### The crew under him (v03 only): three other male voices, the same line, layered at −6 / −9 / −10 dB, panned, duller
| File | Prompt |
|---|---|
| v03b.mp3 | `[serious] [muttering] Hoćemo fejd.` (voice 2) |
| v03c.mp3 | `[serious] [sad] Hoćemo fejd.` (voice 3) |
| v03d.mp3 | `[serious] Hoćemo fejd.` (voice 4) |

### Haris, cold (v05): the same voice as v01–v03, now quiet and flat
| File | Prompt |
|---|---|
| v05.mp3 | `[cold] [flat] [quietly] Mjesec dana nas držiš na seenu.` („seenu" = English „seen" + the Bosnian ending, said „siinu": no anger, a cold statement of fact, slight pause before „na seenu") |

### Haris, angry (v07, Round 11): the same voice, now a bark
| File | Prompt |
|---|---|
| v07.mp3 | `[angry] [shouting] Šta si se zakazao?!` (sharp and loud, disbelief + threat; fast, no pause; the dryers snap up on it) |

### Senad, the client in the chair: early twenties, softer and higher than Haris and Kenan
| File | Prompt |
|---|---|
| v06.mp3 | `[terrified] [trembling] [stammering] Ja… ja sam se zakazao…` (Round 11: the line ends there, trailing off; scared for his life, voice shaking, a stammer on „Ja… ja") |
| v08.mp3 | `[terrified] [stammering] [whimpering] Pa… pa aplikacija…` (Round 11: barely gets it out, apologetic, a stammer on „Pa… pa"; dryers in his face) |

### CTA v11: the narrator, the owner's Katie voice (Round 11; replaces the v8 lines)
Three new Katie files, one per line, same session and settings (Eleven v3, Bosnian, Stability **Natural**, 3–4 takes each). ctaL1 and ctaL3 are
written out on screen word by word, so keep the words exactly. Save as `snimak/tts/ctaL1.mp3` / `ctaL2.mp3` / `ctaL3.mp3`, then run
`node tools/transcribe.mjs snimak/tts/<file>` (Scribe) on each.

| File | Prompt |
|---|---|
| ctaL1.mp3 | `[knowing] [teasing] Znaš frizera koji te drži na seenu?` („seenu" = English „seen" + the Bosnian ending, said „siinu"; a real question, a small lift at the end) |
| ctaL2.mp3 | `[conspiratorial] [playful] Pošalji mu ovaj video.` (Round 13; a light dare, a small smile; no pause, „mu" joined to „Pošalji", a small lift on „video") |
| ctaL3.mp3 | Round 17: the owner's new take „Klijenti se mogu i sami zakazati." (2.77 s). Round 13 prompt: `[warm] [direct] Klijenti se mogu zakazati sami.` (Round 13, no „Frizeru,": the solution, calm and even, a slight weight on „sami") |

Preview text (for picking the take): `Znaš frizera koji te drži na seenu? Pošalji mu ovaj video. Klijenti se mogu zakazati sami.`

### Voice Design, if the library has no fit (Voices → Create → Voice Design)
- **Haris:** `A tough young Bosnian man in his late twenties, loud and commanding like a heist-movie gang leader, slightly rough voice, natural Sarajevo street pronunciation, close microphone.` (the same voice does v05 cold and quiet)
- **Senad:** `A nervous young Bosnian man in his early twenties, soft, slightly high and shaky voice, polite, natural Sarajevo speech, close microphone.`
- **Kenan (vocal SFX only):** `A relaxed Bosnian barber in his early thirties, medium-low warm voice, natural Sarajevo speech, close microphone.`

Preview text: `Ovo je pljačka! Nećemo pare. Hoćemo fade. Mjesec dana nas držiš na seenu. Ja… ja sam se zakazao… Šta si se zakazao?! Pa… pa aplikacija…`
