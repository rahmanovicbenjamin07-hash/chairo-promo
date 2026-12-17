# Chairo — "Jesi otvoren?" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 7 (owner note) · 2026-12-17 · renders/v7.mp4 (+ v7-tg.mp4)

**Owner note → changed:** the booking "bing" was not on the bookings. `chime.mp3` has 0.40 s of silence before the sound, so each one came 0.43 s late
(Mirza's on the split, Adnan's under "Deset", Tarik's after his line). Now `chime-tight.wav` (silence cut, 0.95 s, so they don't smear together), vol 0.3 → 0.5,
and Adnan / Tarik are booked while they say the time (was after the line): Zakazano + bing on the same frame. The save ping (0.08 s late) is aligned too.
The wait before the bench is 0.25 s shorter.

## Round 6 (owner notes) · 2026-12-17 · renders/v6.mp4 (+ v6-tg.mp4)

**Owner notes → changed:**
- 0:14 sofa ("cursed, guy looks hella weird, his hand turned to us"): the over-the-shoulder Kenan (`ken34`) is gone. He faces us on his sofa, the phone held
  out beside his head: Mirza's approved framing + hand rig, Kenan's own room (dusk window, print, lamp, blue sofa). He smirks when the schedule is saved.
- The toast "Raspored je sačuvan" is on one line.
- "Onda ponedjeljak u 9." bubble: top 120 → 320 px, out of the platform header zone.

**Measured:** 29.42 s, voices + mix unchanged from v5. Stills: `snaps/round6`.

## Round 5 (owner notes + real voices) · 2026-12-17 · renders/v5.mp4 (+ v5-tg.mp4)

**Owner notes → changed:**
- "u 9 / pola 10 / 10": steps 2 and 3 faster. "u 9" → "Pola 10" 2.39 → 2.00 s, "Pola 10" → "10" 1.11 → 0.72 s (line starts). Panels slide in 0.36 s (was 0.42);
  the "10." bubble now pops on his word (it waited behind "Pola 10." before).
- Voices: ElevenLabs v4, every role (owner: "u can generate voices"). Cast in `config.js` §1. 17 calls, 663 characters, 0 retries.
  Tempo 1.12 Kenan + cura / 1.18 narrator / 1.15 the rest. k2 skips ~0.7 s of opening breath (`from: 0.74`), its word starts set by hand (`fix` in words.json).

**Measured:** 29.42 s (v4 28.43) · v5-tg −14.1 LUFS, true peak −1.9 dBTP · voice 12.6–17.7 dB over the music · `check` 0 errors.
Whisper large-v3 on the final mix: every line right ("Sutra rano" without the short "A", "doći" for "doć", "odmaran" = transcriber spelling).
Stills: `snaps/round5`. **NOT verified:** nothing was heard.

## Round 4 (owner notes) · 2026-12-17 · renders/v4.mp4 (+ v4-tg.mp4)

**Owner notes → changed:** a1 "Samo konture." → "Samo šiške." · e1 "Jesi doma, …" → "Jesi kući, mogu doć kod tebe?" (voice, DM card and lock-screen banner).

**Measured:** 28.43 s · mix −14.1 LUFS, true peak −2.1 dBTP · `check` 0 errors · Whisper medium: "Samo šiške. Jesi kući mobu doć' kod tebe?"
Edge-tts stand-ins only. Stills: `snaps/round4-lines`. **NOT verified:** nothing was heard.

## Round 3 (owner notes) · 2026-12-17 · renders/v3.mp4 (+ v3-tg.mp4)

**Owner notes → changed:**
- k1 → "Nedjelja je, brate, odmaram." · s2 → "A samo malo ovdje, vidiš?" (the dead stop now lands on "vidiš").
- n2 → "Klijenti vide da je danas zatvoreno."
- c2 → "Kako je lijepo kad više ne zvoni." Her face is now a smile (was surprised: it was a question).
- cta + outro text → "Pošalji ovo frizeru koji ne spušta telefon."
- 0:20 split: the lower panels were opaque from the first frame and covered Mirza while his hand + phone floated over them. Now the three
  panels are one stack pushed up from below; sets, phones, clips and divider bars all ride on the same edges (`edges()` in `episodes/jesi.js`).

**Measured:** 28.41 s · mix −14.1 LUFS, true peak −2.2 dBTP · `check` 0 errors · Whisper medium hears the 5 new takes as written
(k1 "odmara." and n2 "zatvorenu." = last letter). Edge-tts stand-ins only. c2 is sent to edge-tts with "!" (Gabrijela returns no audio for the same text with ".").
Stills: `snaps/round3-split` (every frame of the transition), `snaps/round3-lines`.

**NOT verified:** nothing was heard.

## Round 2 (fix subagent, internal) · 2026-12-16 · renders/v2.mp4 (+ v2-tg.mp4)

**Notes worked from** (the orchestrator's internal list; script, line order, music and outro untouched): the alley, the opening phone, the sofa, Mirza's room + hand, the bench, the split top panel, and a voice check of c1 / n1.

**Changed:**

| time | shot | what changed |
|---|---|---|
| 0:00–0:05.7 | opening | His phone is now a real iPhone (`lib/film.js` rig V): it shows the lit lock screen (BH Mobile, 12:40, nedjelja 27. decembar). The five DMs land as true-size iOS banners, newest on top. He holds it with the proven hand (his left hand, mirrored) at his chest under the chin, and the upper arm (`kUA`) runs from his shoulder to the sleeve's round elbow. On "Ugasi to." the screen goes black, the phone goes down into the coat pocket and fades, and then the drawn arm takes over at the pocket. |
| 0:05.7–0:12.7 | alley | It is now three beats with soft glides (0.45 s, e3, no whips). **A** (5.7–8.5, k 2.7→2.82): Senad walks in from the right on "E, Kenane!" and points; a slow push. **B** (8.5–10.9, k 3.15→3.24): a couple shot. Kenan keeps walking and answers dead-eyed, and she smiles at "mašinica" (new cue `okay`). **C** (10.9–12.7, k 2.7): Senad hurries in after them, gap 230→160, with longer steps (no phase pop), leaning in, finger on his neck. It is held through the dead stop, where she turns her stern look on Kenan. Bubbles now sit over the speaker's head (engine `fx`, alley bubbles only). |
| 0:12.7–0:15.5 | sofa | Kenan is now a 3/4 over-the-shoulder figure (`ken34` in `episodes/jesi.js`): the back of the quiff, his ear, brow, an open eye, the nose and cheek in profile, looking down at the phone. He sits 30 world units further left so the profile clears the phone, and the arm's shoulder moved with him. The room now has a window at dusk with the city lights, curtains, a framed print, a shelf (books + plant), a floor lamp that is on with its glow, and a ceiling line. The dark TV band is gone. |
| 0:15.5–0:19.5 | Mirza | Mirza now has a lived-in room: the sofa back sits low behind his shoulders (two back cushions), a TV with a football game on (no text), a window at dusk, and a shelf with the console, books and a plant. Headphones sit round his neck. The red "FK" poster (the stray "F") is gone. The phone rig is scaled 1.0 → 0.86 (the hand read oversized), with the upper-arm width scaled too. |
| 0:19.5–0:22.4 | split | Only the top panel changes (it is Mirza's frame). It shows no stray element, just the bottom of the window and the TV. |
| 0:22.4–0:25.2 | bench | Tighter framing: k 2.8, with the couple at ±70 (was ±95). The people fill ~46 % of the frame and the ground is ~19 %. A swan + duck sit right of Kenan and a small swan behind her. The phone comes up off the bench into HIS left hand (proven hand, mirrored) beside his head. It stays fully inside the frame (right margin ≈ 36 px), the upper arm runs from his shoulder, and Raspored is readable. Then it goes face down again (`bPh`). Fixed `c.smirk`: it sat inside a comment, so in v1 Kenan never smirked. Now he reads the phone, then turns to her with the smirk on "nedjeljom". |
| voice | c1 | The take was re-spoken with free edge-tts only: `speak: "Ugasi too."`, rate +4 % (per-line `voice` override, new in `tools/build.mjs voiceOf`). It runs 0.564 s against the old 0.562 s, so every line and cue time is identical to v1. |

**Built / measured:**
- Length 28.03 s.
- Loudness: −14.1 LUFS integrated, true peak −2.1 dBTP, LRA 2.8 LU. v2-tg measures the same.
- `check`: 0 errors.
- All 17 line times are unchanged vs v1.
- **Whisper large-v3** (each line padded with 1 s of silence):
  - c1, old take: "Ugasita".
  - c1, variants tried: "Ugasi to." at +8 % and +0 % → "Ugasita"; "Ugasi to!" → "Ugasita."; "Ugasi tó." → "Ugasite."; "Ugasi, to." → "Ugasi to." (exact, but 0.24 s longer, which would shift every later cue); "Ugasi too." at +4 % → "Ugasito".
  - c1, new take: "Ugasito". That is an "o", same length; the joined word is a Whisper artefact.
  - n1 (unchanged): "Kenan učeiru nedjelju stavi da ne radi." There is no phantom "u", so the TTS text is left as is.
- **Frame-diff v1 vs v2**, mean absolute difference out of 255 (≤ 0.4 = identical within encoder noise):

| region | time | mean diff |
|---|---|---|
| DM cards + bridge sky (top 560 px) | 0–5.6 s | 0.20 |
| Kenan's sofa phone screen | 12.9–15.5 s | 0.37 |
| Adnan panel | 20.1–22.3 s | 0.26 |
| Tarik panel | 20.1–22.3 s | 0.23 |

  - The outro glass differs because the bench under it was reframed.
- Stills:
  - changed shots: `snaps/round2-a`, `snaps/round2-b` (with 100 % crops `round2-a/crop100.jpg` and `round2-b/sofa100.jpg`);
  - from the MP4: `snaps/round2-mp4/scan.jpg` (every 0.5 s) and `cuts.jpg` (every cut ±1 frame).
  - No empty or glitched frames.

**NOT verified:**
- **Nothing was heard.** The new c1 take is measured only.
- The new arm/hand joins on the walk (the drawn hand appearing at the pocket after the real phone fades, ~5.9 s) were checked at sheet size only, not frame by frame.
- The bench upper arm runs mostly behind the phone; only the sleeve below it shows.

**Weakest shot:** 0:05.7–0:08.5, alley beat A.
- With three people on a 145/230 spacing, she is cut to a sliver at the left edge.
- For the first ~0.9 s "E, Kenane!" is called from off screen, before Senad walks in.

Runner-up: alley beat C, where Senad's far shoulder is cut by the right edge.

**Recommended, not built:** Mirza books at 19:02 on his phone, but Kenan switches Sunday off on the sofa at 21:14 the same evening. Mirza's time should come after Kenan's (e.g. 21:30), or the sofa clock should come earlier.

**Edit points:**
- **cues (new):** `okay` 9.59 · `kIn` 8.51 · `cIn` 10.86 · `smirk` 24.20 (now real).
- **alley framings:** `SH.alA`, `alB`, `alC`, and Senad's gap in `senGap()` (`episodes/jesi.js`).
- **opening phone:** `W.rigV` in `poseVrelo` (`SW` = phone size, `P0` = hold point) and rig V in `lib/film.js`.
- **bench phone:** `SB`, `HOLD` and `FO` in `lib/film.js` (B).
- **Mirza:** `Z.held.mir.s` in `config.js`.
- **c1 take:** `vo[c1].speak` / `.voice`.

## Round 1 · 2026-12-16 · renders/v1.mp4 (+ v1-tg.mp4)

**Your notes** (timestamp + what you felt, in your own words; "feels slow at 0:07" is perfect):
-

**Changed / built** (animatic + build-out in one pass, on the dolazim-27 2.5D engine; script and order as approved):

| time | scene | what happens |
|---|---|---|
| 0:00–0:05 | lakeside walk (park, swans, bare trees, plank bridge) | Kenan and his girl walk in a close two-shot. Five client DMs pop over his head (newest lowest, max 3 stacked), each with a buzz; the five edge-tts voices overlap by ~0.15 s. Her face goes from smiling to fed up. On "Ugasi to." he locks the phone (click) and pockets it (one more buzz/jolt). |
| 0:05–0:12 | wider alley | Senad (red puffer) points: "E, Kenane! Imaš mašinicu u autu?" → Kenan: "Nedjelja je. I mašinica se odmara." → Senad, hand at his neck: "Samo ovdje malo." The music dead-stops on "malo". |
| 0:12–0:15 | the sofa, last Sunday evening | Kenan seen from behind, the phone in his right hand (proven rig). Profil → "Moje radno vrijeme" → Ned toggle off ("Ne radi", dashed bar, hint 64 → 60 h sedmično) → "Sačuvaj raspored" → toast "Raspored je sačuvan". The music returns at this cut. |
| 0:15–0:19 | Mirza | The shop page shows "Danas · Danas ne radi · Zatvoreno" (with a stripe). He taps Kenan in Tim → Fade 15 KM, Ponedjeljak 28., 09:00 → Zakazano (instant) → "Onda ponedjeljak u 9." |
| 0:19–0:22 | 3-panel split | Mirza squeezes to the top panel. Adnan (09:30) and Tarik (Fade + brada, 10:00) slide in, each in his own room, each with Zakazano + a chime on his line. |
| 0:22–0:25 | the bench, next Sunday | Her: "Šta je, ne zvoni?" He lifts the phone: Raspored Ponedjeljak 28., 5 termina · 77 KM (his five DM clients) → "Ne radi nedjeljom." with a smirk → phone face down (thud) just before the CTA. |
| 0:25–0:28 | glass outro | His voice comes first. 0.1 s later: glass + "Pošalji ovo frizeru / kojem pišeš nedjeljom." + white label "Uzmi Chairo besplatno · link u bio". It ends 0.6 s after the last word. |

- **App copy** is real bsaas-app i18n:
  - profile: "Moje radno vrijeme" / "Kad primaš termine";
  - member-schedule-modal "Po danima": "Ne radi", "Sačuvaj raspored", "Raspored je sačuvan", weekHint;
  - shop-profile-modal: "Danas ne radi", "Zatvoreno", "Tim";
  - the booking flow / Zakazano.
  - The "Neradni dani" screen is not used.
- **New SFX:** `assets/sfx/dl/park.mp3` is Freesound #393873 "Small suburban stream with birds" by gaetanh, **CC0 1.0** (https://creativecommons.org/publicdomain/zero/1.0/), HQ preview. It plays as ambience under both park scenes. All other SFX are from the repo. Music: the kod-njenih funk track (`assets/audio/music-funk.wav`).
- **Code tweaks:**
  - `lib/engine2d.js`: stacked `views` panels; no motion/cut blur inside split views.
  - `lib/screens.js`: the Zakazano title wraps onto 3 lines ("u ponedjeljak u 09:00." overflowed the screen).

**Built / measured:**
- length 28.03 s · −14.1 LUFS integrated · true peak −2.1 dBTP (v1-tg: −2.0) · LRA 2.8 LU · `check`: 0 errors, 1 warning (stale-skills notice)
- voice: **free edge-tts stand-ins** (bs-BA Goran/Vesna and hr-HR Srećko/Gabrijela, with pitch-shifted variants for the clients). No ElevenLabs, no sr-RS.
- voice sits 12–19 dB over the music.
- Silences > 0.3 s under −40 dB: exactly one, 11.99–12.73 (0.74 s). That is the intended dead stop after "malo", running into the sofa cut.
- **Whisper** (local medium, `--free`) per line vs the script:

| result | lines | what Whisper heard |
|---|---|---|
| exact | m1, a1, t1, d1, e1, k1, s2, m2, a2, c2 | t1 as "na 5 minuta" |
| Whisper artefact | s1 | "Ekenane, imaš …" |
| Whisper artefact | n2 | "Klienti" |
| Whisper artefact | t2 | "Desed" |
| **listen** | c1 "Ugasi to." | "Uga se ta!": the short line may be mushy |
| **listen** | n1 | "Kenan u čeru u nedjelju …": "Čeiru" heard as "čeru", plus a phantom "u" |
| **listen** | k2 / cta | "nedijeljom": a vowel glide from Goran |

- Stills at every line start, tap, cut ±1 frame and the outro: `snaps/r1`–`r7`. A 0.5 s scan of the rendered MP4: `snaps/scan/scan.jpg`.

**Not verified:**
- **Nothing was heard**, so these are measured only:
  - the mix balance;
  - the dead stop;
  - the 5-voice DM overlap;
  - "Čeiro";
  - the c1 / n1 / k2 / cta pronunciation above.
- The screen text was proofread only at sheet size, not at 100 %; the split-panel phones are small.
- The taps land on their buttons by coordinates; this was not checked frame by frame.

**Weakest shot:** 0:05.7–0:12, the alley. It holds one wide shot for ~6 s, with three people in a row at ~35–40 % of the frame height, so the "one new thing every ~0.8 s" rhythm sags exactly under the joke. Recommended next fix (not built): cut in to a tighter Kenan/Senad two-shot on "Samo ovdje malo." and hold it through the dead stop. Runner-up: the sofa (2.8 s of Kenan from behind; the head reads as a flat dark disc).

**Edit points:**
- **cues (seconds):**
  - lock 5.71 · Senad in 5.79 · music stop 11.62 ("malo") · sofa 12.72;
  - Ned toggle 13.89 · save 14.84 · Mirza 15.56 · Zakazano 18.75;
  - split 19.55 · bench 22.37 · lift 23.70 · face down 24.95 · CTA 25.17 · end 28.03.
  - All are derived in `episodes/jesi.js` (`cues(L)`) from the voice.
- **gaps:** voice gaps are in `episodes/jesi.js` `vo[]`.
- **app copy:** in `config.js`, under `week`, `profile`, `shopPage`, `raspored` and `booking`.
- **framing:** camera shots are in `episodes/jesi.js` `shot()`.
- **phones:** in `lib/film.js` (rigs K, M, A/T, B).
