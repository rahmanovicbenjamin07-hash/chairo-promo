# Chairo — "Kako radi" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 22 · 2026-12-09 · first SLOVENIAN versions → Chairo x Inas (SLO).mp4, Chairo x Ali Fades (SLO).mp4
- Shops inas_sl / alifades_sl (same names + codes as the Bosnian inas / alifades: INAS, ALIFADES), lang "sl" → Z.applySlovenian
  (end of config.js). One Sara take per shop, Downloads 14:32:48 (Ali Fades) / 14:33:35 (Inas) → snimak/sl/s3248 / s3335.mp3,
  identified with Parakeet on the name line. Script: ELEVENLABS-SLOVENSKO.md.
- My prompt sheet had the names wrong ("Ines", "Ali Fejds Tu"), so the takes are patched: ali.wav = "Tu" cut out; inas.wav = "Ines"
  replaced by Sara's own "Inas" from the Bosnian take x3228. Both re-checked with Parakeet. Neither take speaks the code: it is
  typed over "našo kodo" and her pause after it.
- Word times: Parakeet's Slovenian is unusable (Cyrillic / look-alikes) and Scribe has 0 credits → tools/sl-words.mjs lays every
  sentence between its measured silences + the clear Parakeet words, letters spread evenly.
- The app has no Slovenian (bs + en), so the app screens, the web booking page and the reminder push stay Bosnian; the chat
  ("Imaš jutri prosto?", "Prebrano", "Danes", "Sporočilo"), lock date, keyboards ("presledek", "Pojdi"), "Dohodni klic", the
  mirror card ("Koda salona") and the end card are Slovenian. lib/film.js: tr() also runs for "sl"; the web keyboard's keys now go
  through tr() too.
- v08a "Ne moreš priti?" duck −8 dB (the music swells in the 0.25 s gap before it): 8.7 → 10.4 dB over the music.
- Inas 31.9 s, Ali Fades 32.6 s, −14.1 LUFS, ≤ −1.7 dBTP, voice ≥ 10.2 dB over music. npm run check 0 errors. Snaps snaps/sl-*.
- NOT heard: the two spliced name lines ("pri Inas", "Ali Fejds · zdaj") — check by ear; regenerate line 2 when credits are back.

## Round 21 · 2026-12-05 · new shop → video/final/Chairo x Hodža Fades.mp4
- New shop Hodža Fades, code HODZAFADES (code from the user; the name "Hodža Fades" is how Sara says it, exact spelling not confirmed).
  Sara takes Downloads 12:52 / 12:53 → snimak/sara/v5213 (v02) + v5304 (v03b), identified with Parakeet. Code said as two words, so
  the say joins them ("Hodžafades"). Everything else is the round-19 Sara film.
- Snap strip checked (snaps/shops/hodza.jpg): sign, chat, mirror card, Kod salona field, confirm sheet, end card, chairo.app/book/hodzafades fit.
- Film 36.1 s, −14 LUFS, −1.8 dBTP, voice ≥ 10.7 dB over music. Sound NOT heard.

## Round 20 · 2026-12-04 · two new shops → video/final/Chairo x Hajder Barbershop.mp4, Chairo x Barber Krle.mp4
- New shops: Hajder Barbershop (code HAJDERBARBERSHOP) and Barber Krle (code BARBERKRLE). Sara takes from Downloads 07:43–07:48 →
  snimak/sara/u4359 + u4810 (hajder), u4436 + u4722 (krle), identified with Parakeet. The code is one word on screen; Sara says it as two,
  so the say joins them ("Hajderbarbershop") and the typing spreads over both spoken words. Everything else is the round-19 Sara film.
- 16-letter code checked in snapshots: mirror card, Kod salona field, end card and chairo.app/book/hajderbarbershop all fit.
- Hajder re-voiced the same day with the user's retakes 08:10 (u1051b = v02, u1001b = v03b) → 36.5 s, −14.1 LUFS, −2.0 dBTP.
- Hajder code line re-voiced again (10:07 → u0714c, Sara says only "Hajder"; HAJDERBARBERSHOP still typed on screen) → 35.8 s, check 0 errors.
- Hajder code changed HAJDERBARBERSHOP → HAJDER (the user): mirror card, Kod salona, end card, chairo.app/book/hajder; checked in frames.
- Films 36.2 s / 35.8 s, −14.1 / −14.0 LUFS, −1.8 dBTP, voice ≥ 10.9 dB over music, check 0 errors. Sound NOT heard.

## Round 19 · 2026-11-30 · all 7 shops → Desktop\Chairo videi v19- New Sara takes from the user ("[joyful] Termine kod barberšop … Čeiro" + "Unesi naš kod …"), 18:21–18:28 → `snimak/sara/t<mmss>.mp3`,
  identified with Parakeet (word JSON next to each, text = the script line): stefan t2702/t2723 · still t2627/t2643 · eman t2552/t2609 ·
  kila t2511/t2533 · beli t2432/t2452 · harun t2355/t2413 · zile t2141/t2218; new v04 "Dodirni Zakaži termin." = t2851 (all shops).
- Round 18 timing (tap → Zakazano at once) in every shop. Films 35.4–36.0 s, −14.0…−14.1 LUFS, ≤ −1.6 dBTP, voice ≥ 10.1 dB over music.
- The old kila-final.mp4 was locked open → kila/beli/harun/zile rendered as `renders/kako-radi-<id>-v19-final.mp4` (TAG=v19).
- Sound NOT heard. Parakeet heard Stefan's code as "mića" (may be ASR only).

## Round 18 · 2026-11-30 · video/zile-v18/kako-radi-zile-v18.mp4 (Zile only — others wait for approval)
- **Note:** "big pause between click the button and the appointment, somewhere in the middle": 17:30 landed at ≈16.4 s, then the
  phone sat still ≈0.7 s until the Zakaži · 20 KM tap (it waited for "I to je to." to end), and the check waited for the voice.
- **Fix:** tapBook = swipeT + 0.5 (0.19 s after 17:30 lands), Zakazano slides in 0.04 s after, check at +0.2 (never waits for the voice);
  gaps v06a 0.2 → 0.05, v06b 0.3 → 0.1 so "Zakazano." follows sooner (17.22). Film 35.64 s, −14.1 LUFS, −1.8 dBTP.
- **Measured:** frames 15.8–17.6 s at 15 fps: 17:30 lands → tap → Zakazano on the next frame, no idle hold.

## Round 17 · 2026-11-30 · renders/kako-radi-<id>-final.mp4 → video/svi-saloni-v17/ (all 7 shops)
- **Note:** "there is a pause between the click and something": after every tap the finger dot sat on the button ≈ 0.35 s before
  anything moved (dot down 0.2 s before the press, the next screen 0.1–0.2 s after it; the web "Termin je zakazan" 0.45 s).
- **Fix:** every screen now answers its tap 0.04 s after the press (sheet, homeIn, frIn, usIn, vrIn, zakIn, openApp, tmIn, wUs, wVr);
  wDone 0.45 → 0.25 s after the 17:30 tap. The finger lands 0.1 s before the press (was 0.2) and lifts at +0.04 over 0.08 s (was
  +0.1 / 0.1) so it does not ride along with the camera move. Voice and word cues unchanged; length still 35.99 s.
- **Measured:** frames around Zakaži termin / Zakaži · 20 KM: the push starts on the frame after the press (was 4–5 frames later).
  `npm run check`: 0 errors.
- **Not verified:** nobody has watched the new renders at full speed yet.

## Round 16 · 2026-11-30 · renders/kako-radi-<id>-v16-final.mp4 → video/svi-saloni-v16-sara/ (5 shops)
- Narrator switch `window.Z.narrator = "sara"` at the end of config.js: ElevenLabs "Sara - Sharp & Professional" (v4), made by the user on
  the website, 24 takes in `snimak/sara/` (s<mmss> = generation time). Identified with Parakeet (`hyperframes models install parakeet`,
  `transcribe --engine parakeet --language hr`; ElevenLabs STT quota out); word JSON next to each take, text = the script line.
- "Prvi put?" made once → shared by all shops. Zile v02: retake s3932 used (s3913 unused).
- Later the same day: the two missing takes arrived (s0325 = beli v03b, s0454 = harun v02, Parakeet-verified) → beli + harun rendered
  (35.9 s each); all 7 shops now in video/svi-saloni-v16-sara/.
- (was) MISSING: beli v03b ("Unesi naš kod Beli i odmah si kod nas.") and harun v02 ("Termine kod Barbershop Harun sad zakazuješ u aplikaciji
  Čairo.") → those two shops point at MISSING-… files and stop; not rendered.
- Sara reads ~20 % slower than his voice (38.7 s at 1.0) → tempo 1.12 (atempo), maxLength 37; light af (high-pass + 2:1 comp).
  v06b duck −2.5 dB (was +9.5 dB over the music on the build). Films 35.8–36.1 s, −14.0…−14.2 LUFS, ≤ −1.2 dBTP, voice ≥ 10.3 dB over music.
- `npm run check` 0 errors (zile). Snapshots `snaps/v16/`. Sound NOT heard.

## Round 15 · 2026-11-30 · renders/v15.mp4 → renders/kako-radi-zile-v15-final.mp4 (Zile template only)
- The user re-recorded w01 for a better tone (Downloads "74260 12.m4a" → `snimak/ja/r10.m4a`), cut 1.20–4.42 (speech 1.25–4.30).
- r10.json word times are ESTIMATED from the loudness envelope, scaled from r09's Scribe times: ElevenLabs STT quota is out (1 credit
  left), local Whisper isn't installed (hyperframes: whisper_unavailable; installing faster-whisper was blocked). Words assumed identical
  to r09 ("Nemaš aplikaciju? Zakaži preko našeg linka.") — not machine-verified. Re-run `node tools/transcribe.mjs snimak/ja/r10.m4a` when credits reset.
- Note: tools/transcribe.mjs --free fails on Windows (spawnSync "npx" without shell → r.stderr undefined).
- Film 34.29 s; w01 23.13–26.28, v09 29.78. `npm run check` 0 errors. Snapshots `snaps/v15/`. Sound NOT heard.

## Round 14 · 2026-11-30 · renders/v14.mp4 → renders/kako-radi-zile-v14-final.mp4 (Zile template only)
- w01 is now the user's own take (Downloads "74260 8.m4a" → `snimak/ja/r09.m4a`, Scribe `r09.json`, word-exact), cut 0.06–3.00
  (speech 0.08–2.86; checked: no click before, silence after). Replaces the edge-tts stand-in (kept in `snimak/stand-in/`, unused).
- Film 34.07 s (was 34.93). w01 23.13–26.04, v09 29.54. URL typing over "Zakaži preko našeg" (24.51–25.36), "Idi" on "linka".
- Measured: −14.1 LUFS, −1.3 dBTP; w01 voice +12.3 dB over music. `npm run check` 0 errors. Snapshots `snaps/v14/`. Sound NOT heard.

## Round 13 · 2026-11-30 · renders/v13.mp4 → renders/kako-radi-zile-v13-final.mp4 (Barbershop Zile template only)

**Brief:** add WEB BOOKING (chairo.app/book/<code>, the same code as the join code) as one beat after "Pomjeri ili otkaži u terminima."
and before "Vidimo se u stolici.". Only zile was rendered; the other shops wait for your approval. v12's scenes, voice cuts and
timing up to v08b are unchanged (v01–v08b start at exactly the same seconds as before).

**Changed**
- **New line w01** "Nemaš aplikaciju? Zakaži preko našeg linka." (shared by every shop; the URL is only on screen, never spoken).
  STAND-IN voice: edge-tts `bs-BA-GoranNeural` +10 % (free; no ElevenLabs), `snimak/stand-in/w01.mp3` + `w01.json` (word times in
  the Scribe format build.mjs reads). Cut `from 0.1 / to 4.2` (the silences around the sentence; nothing cut inside it, the TTS keeps
  its own 0.8 s pause after the question). Same clean-up chain + level match as your lines: −24.1 → −19.0 LUFS.
- **The picture (one phone-led scene on the app stage, same camera language, no hands, no titles):**
  - 22.83 Termini slides out left, a GENERIC mobile browser slides in from the right (an app switch; opaque, one eased 0.5 s move).
    A new tab: one plain rounded address bar with a lock, focused right above the keyboard, empty, caret blinking, under "Nemaš aplikaciju?".
  - 25.05–26.13 `chairo.app/book/zile` is typed letter by letter over "Zakaži preko našeg" (key light + pop-up + a soft key click each,
    like v03b), "Idi" at 26.29 on "linka"; the keyboard drops with the bar riding on its top edge to the bottom of the screen, where the
    link stays readable for the rest of the beat; the page fades up 6 px like the site (26.53).
  - The real page (bsaas-landing AuthCard + StepHeader with the 5-step bar + the `bs` copy word for word, Geist): Izaberi frizera → tap
    Kenan 27.03 · Izaberi uslugu (Kenan) → tap Fade + brada · 45 min · 20 KM 27.65 · Izaberi dan i vrijeme (Kenan · Fade + brada,
    Decembar 2026., sri 9 … pon 14) → tap pet 11 28.25 → tap 17:30 28.65 (fills cream) · "Tvoji podaci" + the email code skipped →
    29.10 "Termin je zakazan" (bar full, no back arrow) + "Potvrdu s linkom za otkazivanje poslali smo na mirza@email.com." + the summary
    card (Broj rezervacije K7M2QX · Kada petak, 11. decembar 2026. u 17:30 · Frizer Kenan · Usluga Fade + brada · 20 KM · Salon
    Barbershop Zile); the white stripe passes over "Termin je zakazan" at 29.40. Hard cut to the shop (v09) at 30.21, as before.
  - Each step swap: the old step goes in 2 frames exactly as the next one starts at 25 % and rises 6 px (never an empty card, never both).
- **v09 gap 0.22 → 3.5 s** (the montage runs on after the sentence; never silence inside a sentence).
- **End card:** the small line is now `chairo.app/book/zile` (was `chairo.app`); everything else unchanged. Fit-checked for STILL and
  LAZAR (`snaps/v13/fit/fit-still-lazar.jpg`): the URL bar, the done card and the end card fit.
- **Sound (one per beat):** one soft key click per URL character + "Idi" (key-press.mp3 at 0.24, softer than v03b's 0.34 because they
  are 0.06 s apart); click + haptic per web tap (like the app taps); "Termin je zakazan" = the same chime at 0.5 (Zakazano: 1.15).
- `maxLength` 32 → 36.

**Measured (sound measured, not heard):** final −14.1 LUFS, −1.4 dBTP (`npm run final`). Film **34.93 s** (v12 zile: 27.57 s; STILL builds
to 35.88 s, LAZAR 34.95 s). w01 −19.0 LUFS, voice over music **+13.2 dB** (all lines 11.9–13.7 dB, levels.json). Music never drops out:
ducked to −30…−34 dBFS RMS under w01, full (−12…−15) in the montage gap, ducked again under v09. Payoff on the web done: fx peak −19.2 dBFS
vs −11.9 on Zakazano (≈ 7 dB smaller). `npm run check`: 0 errors (the safe-zone warnings are the keyboard while typing, as in v03b, and the
link bar at y ≈ 1410–1450, inside the house 420 px Reels band rule).
**Frame audit:** every frame 22.73–23.53 (the app switch), 26.20–26.73 (keyboard drop + page load), 27.0–29.6 (each step swap) and
30.0–30.5 (the cut to the shop): no leftover frame, no double exposure, no jump; the cut to v09 is clean on one frame. Round 13 audit
fixes: the address bar slid BEHIND the keyboard for 3 frames (now drawn over it, same ease); an empty card frame + a lone tap dot
between steps (now the 25 % start above); the tap dots moved off the names so "Kenan" / "Fade + brada" stay readable.
Snapshots + contact sheet: `snaps/v13/` (`contact-sheet-1.jpg`).

**Not verified:** not heard, not watched on a phone. The stand-in is a TTS voice; your recording will replace it.

**Weakest moment:** the blank new tab: ≈ 2 s with only the empty focused bar + keyboard while the stand-in says "Nemaš aplikaciju?" and
holds its 0.8 s pause. With your (shorter) recording this shrinks. Runner-up: the web steps read at ≈ 0.5 s each (a fast montage; the
titles are big, the rows are 26 px in the frame).

**To swap in your recording:** record "Nemaš aplikaciju? Zakaži preko našeg linka.", put it in `snimak/ja/` (e.g. `w01.m4a`),
`node tools/transcribe.mjs snimak/ja/w01.m4a`, then in `config.js → vo` change only the w01 line's `file`, `from` / `to` (the silences
around the sentence) and `say`; `SHOP=zile npm run build`. The montage is cued on "linka" and the line's end, so it re-times itself;
if your line is much shorter than 3.8 s, lower v09's `gap` (3.5) by the difference to keep the beat tight.

## Round 10 · 2026-11-29 · renders/v11.mp4 → renders/kako-radi-v11-final.mp4 (Barbershop Stefan only)

**Your note:** "In the part where I say 'uslugu i vrijeme' you made a silent part. Change that: adapt the VIDEO, but don't cut that part inside the audio."
This round covers one template only (stefan), until you approve it. The other shops were not rendered.

**Changed**
- **v05 is one continuous piece** of r01 (5.52–7.85): "Odaberi frizera, uslugu i vrijeme." plays exactly as you said it. There is no cut
  and no fade inside it; the u → i cut and both inserted gaps (0.3 s after "frizera", 1.15 s after "uslugu") are gone. The
  sentence is level-matched as a whole (−18.2 → −19 LUFS), and the extra music duck on "uslugu" is no longer needed.
- I checked the other lines for silence inserted inside a sentence. There was none: every other gap is between two sentences
  ("termin," | "Odaberi…", "vrijeme." | "I to je to.", "to." | "Zakazano.", "Ne stižeš?" | "Pomjeri…").
- **The picture follows your words:**
  - Kenan is tapped as "frizera" starts (13.54 s; the word is at 13.66).
  - Nastavi at 13.90 → 2/3 at 14.00.
  - The service drum rolls from 14.30 and lands at 14.58, inside "uslugu" (14.38–14.70).
  - Nastavi at 14.85 is on "vrijeme" (14.82) → 3/3 comes in at 14.95.
  - Your sentence ends at 15.44. The **day drum (15.23 → lands 15.54) and the time drum (15.79 → 16.10)** run on after it, under the
    0.2 s gap and "I to je to." (15.64–16.50).
  - "u 17:30" fills in, then Zakaži · 20 KM is tapped at 16.42, as "to." ends.
  - The gap before "I to je to." stays at 0.2 s: that is exactly what the screens need (5 ms of slack) and close to your own pause.
- To fit the faster sentence:
  - The service drum roll went 0.42 → 0.36 s and the day/time rolls 0.45 → 0.4 s.
  - The finger dot lifts quicker on the Kenan and Nastavi taps (0.06 s after the press, over 0.08 s), so two dots are still never on screen at once.
  - The drum rolls only once its screen push is ≥ 99.6 % in (0.3 s of the 0.34 s push).
  - Each move is still one eased motion.

**Measured:** v11-final **27.70 s** (was 29.20), −14.1 LUFS, −1.5 dBTP. Voice over music 11.8–14.0 dB. `npm run check`: 0 errors.
Frame audit: no stills ≥ 0.5 s, and the only spikes are the 4 cuts. Through the picks (13.0–16.9 s) each push is one smooth bell, peaking at 8.8 per frame.
The v05 edges are clean (≤ −73 dB at both ends, no step). Snapshots: `snaps/v11/s/`. Contact sheet: `snaps/v11/contact-sheet-1.jpg`.

**Not verified:** not heard and not watched on a phone. The other 6 shops (and `renders/kako-radi-<id>-final.mp4`) still have the
round 9 split v05: they need `npm run shops` once you approve this.

**Weakest moment:** the time drum (17:30) now lands at 16.10, 0.66 s after "vrijeme" and under "I to je to.". The 3/3 screen opens on
the word, but the actual pick comes later. Runner-up, as before: the code card is alone for about 0.8 s before the phone rises.

## Round 9 · 2026-11-29 · renders/v10.mp4 → renders/kako-radi-v10-final.mp4 (Barbershop Stefan master) + all 7 shops

**Input:** replace the narration with the user's own voice, re-time the picture to it, remove the subtitles, and render every shop.

**Voice source:** the user's phone recordings in `snimak/ja/`, with Scribe word times in the `rNN.json` files. `r01` holds every shared line.
`r02`–`r08` each hold one shop's two sentences. Each line is cut from its file with `from` / `to`, in the silences between his words.
Word alignment now only looks at the words inside a line's cut. **Tempo 1.0**: his own pace sets the length.
- r01: v01 0.05–3.30 · v04 3.54–5.36 (a lip click at 3.47–3.50 is left out) · v05a 5.52–6.71 (a 0.1 s dip after "frizera") · v05b 6.71–7.035 ·
  v05c 7.035–7.85 · v06a 7.88–8.85 · v06b 8.93–9.95 (his own pause before "Zakazano") · v07 10.06–12.15 · v08a 12.25–13.08 (the inhale
  after it is left out) · v08b 13.38–15.12 · v09 15.465–17.08 (a lip click at 15.45 and a sound at 17.13 are left out).
- **"uslugu i vrijeme" has no silence between the words.** v05b / v05c are cut on the u → i vowel change (7.035 s, found from the
  1.8–3.2 kHz band), with a 35 ms fade-out and a 20 ms fade-in. There are no clicks: the sample step is under −59 dB. This is the one
  cut that isn't in silence.
- Shop files: every "Prvi put?" is followed by an inhale, and the v03a / v03b cuts leave it out. In r04 (eman), a 20 ms click before
  "Unesi" is skipped (from 5.555). Every take matches the script; none needed a re-take. He says "Čairo" in six files and "Čero" in
  r04. He says "sada" in r06 and "Still" / "Lazar" as the codes. Each shop's `say` is in `shops[id].voice`.
- Clean-up: high-pass 80 Hz, `afftdn` 8 dB (the rooms sit at about −60 dBFS) and a 2:1 compressor, with no EQ. Each file is matched to
  −19 LUFS over the parts used, then each line ≥ 0.45 s is matched on its own, capped at ±3 dB (r01 corrections ran from −1.3 to +1.1 dB).
  Shop lines and shared lines come out at the same −19.0 LUFS.

**Re-timed (all cue-based, config.js)**
- The code is typed so that the **last letter lands as he finishes saying the code** (`L.we`, word 3 of v03b). Then Nastavi → the
  sheet (≥ 0.8 s). The join → push → stage chain is laid out **back from "Zakaži"**: the stage lands ≥ 0.45 s before the stripe.
  The gap before v04 is set per shop (0.55–0.77 s), so the stripe is on his word in all 7 shops (`zStripe − zWord = 0`).
- The turn is timed back from "Chairo": the phone leaves the frame as the word starts to build. His v02 opens with the shop's name,
  and timing the turn from the line start had left about 0.6 s of empty cream frame.
- The picks land on "frizera", "uslugu" and "vrijeme". He no longer says "dan", so the day drum rolls in the gap before "i vrijeme" (v05c gap 1.15 s).
- The check pops on "Zakazano." (v06b gap 0.3). The reminder drops in on "podsjetnik".
- **Termini** opens in the gap after "Ne stižeš?", because "Pomjeri" now comes first. The stripes run on "Pomjeri" and "otkaži".
- "Halo?" waits until the first "Viđeno" has fully read (his v01 is quicker). This fixed a gsap tween overlap.
- Old cue words are gone ("odgovorimo", "aplikacije", "Čero", "QR", "salonu", "dan", "pomjeriš", "otkažeš"). New helpers: `L.w(id, n)`
  for the n-th word (−1 = last) and `L.we` for a word's end.
- **Captions off:** `captions: false` in the config; `true` brings them back. The end card went from 2.2 to 2.7 s, so each closing line reads ≥ 2 s.
- Build: `shops[id].voice` and `shop: true` lines, `from` / `to` as hard bounds, `voice.gate`, `voice.match: "line"`, `line.duck`
  (v05b −6 dB: a kick lands on that short word in some shops). `final.mjs` now re-encodes through an oversampled limiter if the AAC
  goes over −1 dBTP (kila went from −1.9 to −0.6 dBTP on encode).

**Measured**
| shop | final | length | LUFS | true peak | voice over music (min) |
|------|-------|--------|------|-----------|------------------------|
| stefan (master) | kako-radi-v10-final.mp4 / kako-radi-stefan-final.mp4 | 29.20 s | −14.0 | −1.9 | 11.1 dB |
| still | kako-radi-still-final.mp4 | 29.77 s | −14.1 | −1.5 | 12.0 dB |
| eman | kako-radi-eman-final.mp4 | 28.93 s | −14.1 | −1.7 | 10.9 dB |
| kila | kako-radi-kila-final.mp4 | 28.80 s | −14.3 | −2.4 (limiter −3.5 dBFS) | 10.7 dB |
| beli | kako-radi-beli-final.mp4 | 28.77 s | −14.1 | −1.8 | 11.7 dB |
| harun | kako-radi-harun-final.mp4 | 28.73 s | −14.1 | −1.7 | 11.9 dB |
| zile | kako-radi-zile-final.mp4 | 28.80 s | −14.1 | −1.7 | 11.2 dB |

- `npm run check`: **0 errors**. The end-card `line_unread` warnings are gone. The older layout / type-floor warnings are unchanged.
- Frame audit (master, all frames): no stills ≥ 0.5 s. The only hard changes are the 4 cuts (1.60, 6.83, 24.50, 26.50 s). The phone
  rise peaks at 23 per frame, as in v9.
- Every line start and end in vo.wav is clean: first and last 5 ms ≤ −61 dB, no sample steps (except the v05b / v05c vowel cut above).
- One frame per shop at the last typed letter (`snaps/v10/shops/code-typing.jpg`): the right sign, card and typed code in all 7.
  Snapshots are in `snaps/v10/s/` and `snaps/v10/turn/`. Contact sheet: `snaps/v10/contact-sheet-1.jpg`.

**Not verified:** **nobody has listened yet.** That includes the u → i cut, the denoise (no artefacts are expected at 8 dB, but none
were heard), the per-line level matching and his voice against the 118 BPM groove. It hasn't been watched on a phone either.

**Weakest moment:** "uslugu … i vrijeme". The cut is mid-flow, with a 1.15 s gap between the two halves. During the gap the screen
pushes to 3/3 and the day drum rolls. On paper it reads like a natural listing pause; by ear it may sound clipped. If it does, the fix
is to re-record "Odaberi frizera, uslugu, i vrijeme." with a small pause after "uslugu". Runner-up: the code card on the mirror is alone
for only about 0.8 s ("Prvi put?") before the phone rises.

## Round 8 · 2026-11-29 · renders/v9.mp4 → renders/kako-radi-v9-final.mp4 (Barbershop Stefan master)

**Your note:** "Everything is good, I like how the video looks, but you need to improve the pace. It needs to be MUCH faster."

**Length: 39.07 s → 30.03 s (−9.0 s, −23 %).** Story, screens and copy are unchanged. All timing still comes from cues (`L.w / L.s / L.e`),
so a new voice will re-time the film on its own.

**Cut or sped up**
- **Voice:** `voice.tempo: 1.12` (ffmpeg atempo, pitch kept, the allowed maximum). The takes and words are unchanged. This saves about 3 s.
- **Gaps** (`vo[]`): 8.2 s → 2.8 s in total. Most are now 0.1–0.25 s. The longest are v05c (0.3 s, the drum needs it) and v05b (0.25 s).
  The old waits were replaced by shorter actions: v04 1.5 → 0.25, v03b 0.75 → 0.25, v07 / v08a / v09 0.7 → 0.1 / 0.22 / 0.22.
- **Join scene:** the phone rises in 0.5 s (was 0.6) with the camera pull-back in 0.78 s (was 1.0). Typing is ≤ 0.12 s per key
  (was 0.16). The confirm sheet is up for 0.8 s before the tap (was 1.25). The push into the phone now starts 0.45 s after
  "Pridruži se" (was 0.72) and takes 0.6 s (was 0.8). The stage cross-blur takes 0.5 s (was 0.7).
- **App:** screen pushes 0.42 → 0.34 s. Taps: the finger lands 0.2 s before the press (was 0.26). The drum rolls take 0.42 / 0.45 s
  (were 0.55 / 0.6). The camera moves take 0.5–0.68 s (were 0.6–0.85). Each is still one sine.inOut move with the creep in
  between. The Zakazano check pops in 0.4 s. Sweeps take 0.36–0.5 s.
- **Action cut:** the **Dan stripe** on Zakazano is gone, because the headline already says "u petak u 17:30".
- **Lock / notification:** the sleep goes 0.16 s to black and 0.28 s back. The reminder drops in 0.36 s. The app grows out of the
  notification in 0.34 s (was 0.42).
- **Turn:** the bubbles dissolve in 0.35 s and the glide-out takes 0.9 s (was 1.2). "Chairo" letters, the bar and the mark draw a little faster.
- **End card:** 2.9 → 2.2 s, with endHold 0.4 → 0.2. The marks lock at +0.5 s (was +0.64) and the lines fade in over 0.35 s.
- **Guards** (config): the service and day drums never roll before the pushed screen has landed (`usIn / vrIn + 0.3`). Two finger dots
  never overlap (`n1`, `n2`, `swipeT` spacing).
- **Music:** the same percussion kit at **118 BPM** (was 108) to drive the faster cut. Sections and accents are unchanged.

**Measured**
- final **30.03 s** (901 frames), **−14.1 LUFS, true peak −1.5 dBTP**. Voice over music per line is **11.2–14.4 dB** (v03a is the lowest).
- `npm run check`: **0 errors**. New warnings are `line_unread` on two captions ("ni čekati da odgovorimo" 1.14 s, "Skeniraj QR kod u salonu" /
  "i odmah si kod nas." 1.36–1.37 s) and on the end-card lines (1.5–1.6 s on screen, under the checker's 2 s for a closing line,
  because the card is now 2.2 s). Each caption follows the spoken chunk. Re-chunking would push a line over 24 characters.
- Frame audit (`kako-radi-v9-final.mp4`, all frames, 180×320): **no 1-frame spikes, no still ≥ 0.5 s, no move-stop-move**.
  Hard changes happen only at the 4 cuts (1.77, 7.10, 26.00, 27.83 s). The busiest move is still the phone rise and pull-back
  (8.1–8.3 s, peak 22.5 per frame, one bell; v8 18.6).
- Snapshots: `snaps/v9/s/` (16 tightened moments). Contact sheet of the final: `snaps/v9/contact-sheet-1.jpg`.

**Not verified:** not heard. The ×1.12 voice and the 118 BPM groove are measured only. Not watched on a phone. Other shops were not
re-rendered (the orchestrator will do that after the new voice).

**Weakest moment:** the join scene (7.1–11.6 s). The code card is alone for only about 0.75 s before the phone rises. The rise and
pull-back is the busiest move and happens under a 1.36 s caption, and the words still say "Skeniraj QR kod". Runner-up: the end card,
where "Kod salona: MICA" is readable for about 1.6 s.

## Round 7 · 2026-11-29 · renders/v8.mp4 → renders/kako-radi-v8-final.mp4 (Barbershop Stefan master)

**Input:** the orchestrator's review of v7 (3 fixes). Not touched: the narration audio and words, the captions, the opening speed,
no ElevenLabs.

**Changed**
1. **No chair in the mirror / typing shots (8.2–14.5 s).** Scaled to 0.58 it read as a toy. `#chair` is hidden from `c.mirror` and
   back (full size) at `c.stage`, so the hook and S9 keep it. To fill the mirror's lower part, the glass now reflects the room
   behind the camera: the same brass rail + tile wainscot, smaller and washed out (opacity ≈ .22–.5). The rail is at y 922, the tiles
   below it. This is also in S1 / S9, where the people cover it. The card leads a calm, light frame.
2. **Phone framing while typing:** `FLOATR` / `FLOATT` 1.26 / 1.3 → **1.18 / 1.21**, centre y 836 → 860. The phone now runs from about
   y 336 to 1384, the code field sits at about y 590 (level with the card) and the keyboard at about 900–1190. The rise is now **one
   baked move**: an out-ease 1 − (1 − u)^2.5 over 0.72 s plus the sine creep added on top, so there is no settle-and-restart at the
   join. The camera pull-back is 0.85 → 1.0 s and starts 0.07 s earlier, which makes it a little calmer. `phoneSet` and the caption
   are unchanged.
3. **Notification → app (29.29–29.86 s):** the card keeps its frosted look and presses to 0.97 (0.1 s). The tap dot fades out at the
   press (`tap(p, t, out, outD)`). The app's real screen, scaled to the card's width (0.949) and cropped to the card's rect,
   dissolves over the card in 2 frames. Then it grows to full screen in one power3.out move (0.42 s): scale 0.949 → 1 about the
   card's centre, crop → the full screen, corners 24 → 55 px. Its content (the face, 17:30) is there from the first frame, so there
   is no dark slab and no dot left on the wallpaper.

**Measured**
- final: **39.07 s** (1172 frames), **−14.1 LUFS, true peak −1.2 dBTP** (same as v7). `npm run check`: **0 errors**.
- Frame audit of the delivery file (all frames, 180×320): **no 1-frame spikes, no still ≥ 0.5 s**. Hard changes happen only at the
  4 cuts. The 9.47–10.2 rise + pull-back is one smooth bell (peak 18.6 per frame, v7 13–20). 29.33–29.87 is the app opening
  (peak 17.1, one bell).
- Snapshots: `snaps/v8/sA–sE.jpg` (8.6 / 9.5–9.9 / 10.9–13.5 / 29.3–29.85); contact sheet `snaps/v8/contact-sheet-1.jpg`
  (24 frames of the final, including 29.45 = the app inside the card).
- Per-shop fit (`npm run shops:snap`, the 7 shops, `snaps/shops/<id>.jpg`, stacked in `snaps/shops/all-shops-v8.jpg`): every name fits the
  wall sign and the end-card plate, every code fits the card, the typed field and "Kod salona: …"; the smaller typing phone keeps
  the code readable beside the card for all 7. The project was rebuilt for `stefan` afterwards.

**Not verified:** not heard (the audio is unchanged) and not watched on a phone. During the rise the phone briefly crosses the
card's lower corner (9.7–9.8 s, in motion).

**Weakest shot now:** the words vs the picture in the join scene ("Skeniraj QR kod" over a typed code) until that line is
re-recorded. Visually, the 9.5–10.1 s rise + pull-back is still the busiest move in the film, though now smoother.

## Round 6 · 2026-11-29 · renders/v7.mp4 → renders/kako-radi-v7-final.mp4 (Barbershop Stefan master)

**Input:** `handoffs/critique-6.md` (11 ranked fixes from the orchestrator). Not touched, as asked: the narration audio and its
words, the captions, the opening speed. No ElevenLabs call. Kept on purpose (critique): "Dobro došli u salon…" and "Fade, brade".

**Changed (ranked as in the critique)**
1. **Stripes** (Zakazano label, the headline, Dan, the reminder, Pomjeri / Otkaži): `stripe()` rewritten. A bright, soft-edged
   white band (55 % peak, gradient edges, skewX −18°, 70–120 px wide) **sweeps across the row and leaves** (sine.inOut, 0.38–0.7 s);
   nothing rests on the text any more. It is drawn **behind** the text (z −1 in an isolated element), so the text keeps its full
   colour. Rows with no fill of their own (the label, the headline, Dan) get the band in a clip 26 / 12 px bigger than the row with
   a soft mask on all four sides (a passing sheen, not a box the size of the text); filled pills / the notification keep it inside
   their own rounded shape. The round-5 0.6 → 1 brighten on "Zakazano" stays (the label is never washed out).
2. **"Zakaži termin":** the outline ring and the grey bar are gone (the old "behind" clip mode is deleted). The same sweep runs
   **inside the button, behind its label**, lighter (42 %) so the white label keeps its contrast while it passes.
3. **Mirror 8.2–9.5 s:** the chair stands further back in this scene (scaled 0.58 from its base, S4 only; full size again in S9
   where Mirza covers it): only the headrest + the top of the back show in the bottom ≈ 25 % of the frame, under "Prvi put?";
   mirror glass + the card lead. The shop phone is no longer on the counter after the hook (it peeked out beside his phone).
4. **Code legibility while typing:** as the phone rises, the camera eases back and left (scale 2.36 → 1.55, 0.85 s, the same move
   as the phone's rise) so the **code card sits left of the phone at the height of the "Kod salona" field**, only slightly soft
   (blur 2.5 px, was 18) and readable for the whole typing; the phone floats right of centre (x +150) — no copy of the card.
   The full rack focus (18 px) now happens in the push. **Nastavi's tap dot** sits right of the label (+92 px), the label reads.
5. **End card = two brands meeting:** the shop's mark is now **its green sign plate with the brass inlay** (the same drawing as the
   wall sign, shared `plate()`, ×1.9), the name in cream capitals (two lines when one line would be < 56 px). The **× is 108 px**
   (was 72) and **bolder** (11.7 px stroke at full cream, was 8.6 px at 70 %). The cluster is **centred** (≈ 645–1485, centre ≈ 1065;
   nothing below 1500). Hierarchy: lockup → **"Kod salona: MICA"** (code 68 px 800, label 41 px; it fades in first, right after
   the lock) → the slogan **"Termine sad zakazuješ u aplikaciji Chairo"** (one line, ≤ 40 px) → chairo.app (34 px).
   The mirror card's foot is now just the brand: the chair mark + **"Chairo"** (800, 16 px); "Zakaži u aplikaciji Chairo" does not fit
   the 196 px card at a readable size.
6. **"Viđeno":** the string was already "Viđeno" (U+0111, rendered by Inter latin-ext); at the old phone size the đ's bar was
   1 px and read as "Videno". With the push-in (item 10) + 21 → 22 px it is ≈ 35 px on screen; the bar is clearly visible
   (zoom still `snaps/v7/z/`).
7. **26.37–26.43 status bar:** the whole status bar now fades out with the screen (0.2 s) and back in with the lock screen.
8. **29.3–29.9 reminder → app:** a **tap on the notification** (dot + soft click + haptic: `cues.tapNf` in `taps`), the card
   presses (0.97) and **the app opens out of it**: Početna with the booking grows from the notification's rectangle to the full
   screen (clip-path, 0.5 s power3.inOut, opaque, over the lock screen), its content fades + settles in (0.92 → 1); the lock clock
   fades as it goes. The wallpaper slide-up is gone.
9. **14.1 s mirror → app:** no wipe. The stage **cross-blurs** in over the blurred shop (fades up at the shop's 18 px blur, then
   comes into focus at the stage start), and its wall / floor line **rides on the shop's horizon** (the counter's top edge): the
   push now lands the counter edge on y 1322, and the stage's line is moved by the same eased amount (power2.inOut, 0.8 s), so it is
   one continuous line, no jump. The floor shadow fades up with the stage.
10. **Messenger 2.0–6.0 s:** pushed in: the phone is 56 → 58.5 % of the frame width (scale 1.56 → 1.62, top 198 → 180, whole phone
    in frame); bubbles are bottom-anchored like a real messenger. A **second bubble "Halo?"** arrives at 3.32 s ("…poruku"), the
    first one moves up, "Viđeno" leaves it and comes back under "Halo?" at 3.82 s (both seen, no reply). The glide-out ends lower
    (y 1740) so the bigger phone clears the frame. The subtitle box sits over the phone's empty input bar.
11. **Turn 6.0–8.2 s:** the **chair mark draws itself** (stroke by stroke, 0.6 s, the end card's mark) above "Chairo", landing
    with the letters; the lockup (mark + word + the thin bar, kept) is **centred** in the frame and **pushes in continuously**
    (scale 0.95 → 1.05, linear, until the cut).

**House rule** (README §5 + `_template/README.md`): the white stripe sweeps across and leaves, behind the text; never a resting
band, never a ring around a filled button.

**Measured** (the Stefan master; SHOP=stefan)
- length **39.05 s** (1172 frames), unchanged; no cue that the voice drives moved. New cues (config.js): `halo` (v01 "poruku" −0.22 =
  3.32 s), `seen2` (3.82), `turnLogo` (6.39), `tapNf` (29.29), `openApp` (29.39); `taps` has the notification tap.
- final (`renders/kako-radi-v7-final.mp4`): **−14.1 LUFS, true peak −1.2 dBTP** (round 5: −1.8; the extra tap click). Voice over
  music still **12.3–15.1 dB** per line; v08a's fx stem now −28.6 LUFS (the notification tap under "Ne stižeš?").
- `npm run check`: **0 errors**. Warnings: 55 safe-zone flags (the checker's platform bands; +10 vs round 5 from the bigger
  messenger phone, the card beside the phone at x ≈ 30–340 and the end card's new positions — everything is above y 1500),
  `negative_z_index` (the stripe, by design), `first_frame_empty` (frame 0 is the shop: the thumbnail, by design),
  `text_below_floor` (the shop phone's "Dolazni poziv", texture). The sign's top text is cropped ≈ 6 px at the frame top while he
  types (soft background, info level).
- **frame audit** of the delivery file (all 1172 frames, 180×320): **no 1-frame spikes, no still stretch ≥ 0.5 s**. Hard changes
  only at the 4 cuts (2.00, 8.20, 33.80, 36.17 s); the rest is continuous motion: 9.50–9.93 (the phone rises while the camera
  eases back to put the card beside it: the busiest move in the film, 13–20 per frame, no step), 13.93–14.13 (the push + the
  cross-blur), 17.03–17.17 (the 1/3 push), 29.63–29.67 (the app opening out of the notification).
- ±3-frame strips (`snaps/v7/strips/strip-f<frame>.jpg`): "Halo?" arrives (100), the phone up + reframe (286), the cross-blur (420),
  the screen sleeps (791: the status bar goes dark with it), the tap → the app opens (883, 889).
- contact sheet: `snaps/v7/contact-sheet-1.jpg` (24 frames of the final file); working stills `snaps/v7/a … e`, zooms `snaps/v7/z*`.
- The first render of this round is kept as `renders/old/v7-draft1.mp4` (+ `renders/old/kako-radi-v7-draft1-final.mp4`): its audit
  found "Viđeno" fading over the rising "Halo?" for 3 frames and the app's content showing for 2 frames inside the notification
  before its fade. Fixed ("Viđeno" leaves before "Halo?" rises; the window is opaque before the content fades in), re-rendered.
- **Per-shop fit** (`node tools/render-shops.mjs --snap` for the 7 shops + `_long`, no renders; `snaps/shops/<id>.jpg`, all stacked
  in `snaps/shops/all-shops-v7.jpg`): every name fits the wall sign and the new end-card plate. Two-line plates: Barbershop
  Stefan / Eman / Harun, **Frizerski Salon “STILL”** (FRIZERSKI / SALON “STILL”, curly quotes rendered) and the 27-character test
  name; one-line plates: Barbershop Kila / Beli / Zile. Codes STILL / LAZAR / HARUN / GENTLEMAN1 fit "Kod salona: …" on one line,
  the card and the typed field. The project was rebuilt for `stefan` afterwards.

**Not verified: I can't hear.** The new tap on the notification is measured, not listened to. The narration still says "Skeniraj
QR kod u salonu" over the typed code (unchanged, as asked). Not watched on a phone.

**Weakest shot now:** words vs picture in the join scene (9.4–13.7 s) is still the one contradiction until the line is
re-recorded. Visually: the reframe at 9.5–9.9 s (the phone rises while the camera pulls back 2.36 → 1.55 to park the card beside
it: smooth but busy) and, in the typing shot, the smaller chair beside the cup reads a little toy-like. Runner-up: the Zakazano
label's sweep is small (the label is 70 px wide), so it is the least visible of the stripes.

**Edit points (new):** messenger → `config.js chat.out2` + cues `halo` / `seen2`, film.js `FLOAT` / `FLOAT2`; turn lockup →
`#tw-logo` (index.html) + cue `turnLogo`; join scene camera → film.js S4 block (`MB`, `MB2`, `MP`, `HZ`, `MID`), the chair's scale
there; the stage cross-blur → `#stagefocus`; stripes → `stripe(sel, t, d, { pad, alpha })`; notification → app → cues `tapNf` /
`openApp`; end card → film.js end-card block (`PW`, `PK`, `XH`, `stack`), the shared sign drawing → `plate()` / `signLayout()`.


## Round 5 · 2026-11-29 · renders/v6.mp4 → renders/kako-radi-v6-final.mp4 (= the Barbershop Stefan version)

**Your notes** (round 4 → 5, translated):
1. "There isn't a web booking feature right now. We'll change it to a code, so every barbershop has its own code." → the QR part
   of the join scene becomes the app's real code flow; no QR anywhere in the film.
2. Every shop gets its own version (name + code); the real names + codes came from the admin panel (coordinator, mid-round).
3. "We need to mention the barbershop name": visually for now (a sign in the shop + the app screens), the narration later.
4. End scene = a collaboration "{shop} × Chairo".
5. Not now (left untouched on purpose): the narration / voice files and words, the captions, the opening speed.

**Changed: the join flow = the shop's CODE** (bsaas-app join-shop.tsx → FormField → ShopConfirmDrawer; strings verbatim from
auth.ts joinShop / confirmShop, home.ts yourShop, common.ts "Nastavi")
- The mirror card is a **code card**: "Kod salona" + the code big (Plus Jakarta Sans 800, tracked 0.06 em, auto-fitted to the card)
  + a thin rule + the chair mark "Zakaži preko Chairo". It is **sharp and readable ≈ 1.25 s** (8.19 → 9.42 s; v03b gap 0.4 → 0.75 and the phone rises 0.25 s before the line, so
  the first caption chunk still gets its 1.5 s), then racks out of focus as the phone comes up (as before).
- The phone comes up on **"Pronađi svoj salon"** / "Unesi kod svog salona ili skeniraj QR kod u salonu." / the **"Kod salona"** field
  (focused: cream hairline, caret, placeholder "npr. FADEKING") / "Nemaš kod? Pitaj svog frizera, nalazi se u profilu salona." /
  **Nastavi** (dimmed until the first letter) / a dark **iOS keyboard** (capitals: the field is autoCapitalize "characters").
- The code is **typed letter by letter** over "…QR kod u salonu": the key lights + its iOS pop-up, the letter lands in the field on
  the same frame, **one soft key click per letter** (key-press.mp3, peak 72 ms, decayed to −50 dB before the next key: never
  stacked; ≤ 0.16 s apart; a short code starts a little later so the typing sits in the middle of the phrase). The caret is solid
  while typing and blinks softly otherwise (baked per frame).
- Tap **Nastavi** (≈ "odmah") → the keyboard drops as **"Tvoj salon / Je li ovo tvoj salon?"** comes up (shop row, the message,
  "Pridruži se: {shop}" / "Nije moj salon"), readable 1.25 s → tap **Pridruži se** right after "nas" → Početna "Dobro došli u salon
  {shop}" (the round-4 Početna / booking flow unchanged) → the push into the phone.
- **Hidden on purpose:** the app's "ili" divider + "Skeniraj QR kod" card + camera, and the "Imaš kod za poziv?" friend-invite row
  (the code is the one way in). The scanner, its live viewfinder and the scan haptic are gone; `lib/qr.js` and `tools/qr.mjs` are
  deleted (still in git history).
- **Enlarged for the frame (not app-true sizes):** the typed code 17 → 30 px, the field label 12 → 13 px. The phone comes up closer
  than in round 4 (1.26, creeping to 1.3; top ≈ 288, bottom ≈ 1385, the subtitle box at 1396 below it) so the code reads.
- Timing: v04 gap 0.9 → 1.5 (typing + Nastavi + the sheet take longer than a scan) → with the card hold the film is **0.95 s longer: 39.05 s**.
- **The voice still says "Skeniraj QR kod u salonu i odmah si kod nas."** and the caption still shows it (left as asked). The typing is
  timed to "…QR kod u salonu", Nastavi to "odmah", the join tap to the end of "nas". **This line must be re-recorded**; suggestion:
  **"Prvi put? Unesi naš kod u aplikaciju i odmah si kod nas."** (or keep the "Prvi put?" take and record "Unesi naš kod u aplikaciju
  | i odmah si kod nas."). The captions go when the new narration comes; the cues (`c.keys` from "QR" … "salonu", `c.tapNext` from
  "odmah") then move to the new words in config.js.

**Changed: one version per shop** (config.js `shops` + the `SHOP` env var)
- `shops: { stefan, still, eman, kila, beli, harun, zile }` with `name` + `code` exactly as given (Frizerski Salon “STILL” keeps its
  curly quotes), plus two internal test entries `brko` (the old demo, code FADEKING = the app's own placeholder example) and `_long`
  (27-character name + 10-character code). `defaultShop: "stefan"`.
- `address` is optional and **not set for any real shop** (unknown). Without it, like the app: the home "<address> / Upute do salona"
  row is removed (home.tsx renders it only `if (address)`), "Gdje" on Zakazano shows the shop's name (booking-flow-modal.tsx:
  `businessAddress ?? businessName`), the messenger header shows the name alone, the sheet's shop row has no second line.
  "Ferhadija 12" now exists only on the `brko` test entry.
- `tools/build.mjs` reads `SHOP` (default `defaultShop`), checks the code is a real shop code (4–20 letters / digits / dashes, warns
  over 10) and writes the choice into timing.js (`window.Z.shop`). Every place that shows the shop reads it: the wall sign, the code
  card, the messenger (name + initials), the join field, sheet and button, the app header, the welcome chip, "Gdje", the end card.
- The board's invented **"BRKO · EST 2019" badge** in the app header is replaced (every version) by the app's no-photo shop mark
  (shop-photo.tsx: a black tile with the cream StoreIcon); it would have said BRKO in every other shop's film.
- **Auto-fit:** `lib/fit.js` = glyph advance widths of the local fonts, measured once in headless Chrome (`tools/font-widths.cjs`;
  checked against the browser: 0 glyph mismatches, whole strings within 0.4 %), 4 % margin. Nothing is measured in the page (the
  timeline is built before the web fonts load). Fitted: the sign (one line ≤ 50 px, else two balanced lines), the code card, the typed
  code, the messenger name, the header name, the welcome chip, the sheet's name + "Pridruži se: …", "Gdje", the end-card wordmark
  (two lines when one line would be < 84 px), line 1, "Kod salona: {code}".

**Changed: the shop's name on the wall** — a dark-green painted lettering board with a brass inlay, hung on two wires over the
mirror (it overlaps the top of the brass arch a little, mounted in front of it), the name in cream capitals. Seen in the hook
(frame 0 = the thumbnail) and the closing shot. To keep it whole at the top of the frame, the hook's push ends 62 px lower (phone
point y 1378 → 1440; same duration and ease: the opening speed is unchanged); the code card moved right (x 262 → 345), so the hook's
last frames no longer crop it.

**Changed: the end card = a collaboration** ("{shop} × Chairo", 2.9 s as before)
- The shop's name as a wordmark (Plus Jakarta Sans 800 capitals, tracked 0.05 em; two lines for every real name), a "×", the chair
  logo + "Chairo". The wordmark comes **down**, the Chairo mark comes **up** (the chair drawing itself stroke by stroke on the way),
  both accelerate into each other (power2.in) and **lock on one frame** (endIn + 0.64 s): the × snaps in (scale 0.2 → 1, a quarter
  turn, back.out), both marks recoil 9 px and settle, and the music's one accent hit (kick + clap + snip) lands on that frame
  (`cues.drawn = cues.lock`): one sound, no extra effect.
- Then "Termine sad zakazuješ / preko Chairo" (two lines), **"Kod salona: {code}"** (the code biggest: 800, tracked), chairo.app small.
  Each closing line is up ≥ 2 s.
- Language note: the app itself declines the name ("više nije na Chairu"), so the strict genitive would be **"preko Chaira"**; the
  card says "preko Chairo" as you wrote it. It is one word in config.js (`endCard.lines`, `mirrorCard.foot`) if you prefer "Chaira".

**Measured** (the Stefan master; SHOP=stefan)
- length **39.05 s** (1172 frames; round 4b: 38.1 s): +0.2 s v03b gap (the card), +0.6 s v04 gap (typing + Nastavi + the sheet). Under the 42 s max.
- key moments: code card sharp 8.19 → 9.42 s (then the rack focus) · phone up 9.42 → 10.02 · keys **10.50 / 10.66 / 10.82 / 10.98**
  (MICA, on "QR kod u salonu") · Nastavi 11.49 · sheet 11.69 · Pridruži se 12.94 · Početna 13.22 · push 13.66 → stage 14.46 ·
  closing shop 33.77 · end card 36.15 · **lock 36.79** (the × + the music hit) · end 39.05.
- final (`renders/kako-radi-v6-final.mp4`): **−14.1 LUFS, true peak −1.8 dBTP** (final.mjs).
- per line (voice / music / margin / fx, LUFS): v01 −19.0 / −33.1 / +14.1 / −25.4 · v02 −19.0 / −32.7 / +13.7 / −25.5 ·
  v03a −19.0 / −34.1 / +15.1 / — · **v03b −19.0 / −32.3 / +13.3 / −31.7** (the key clicks sit 12.7 dB under the voice) ·
  v04 +13.4 · v05a +14.8 · v05b +12.5 · v05c +12.6 · v06a +14.3 · v06b +12.8 · v07 +13.4 · v08a +12.3 · v08b +13.1 · v09 +13.0
  → **voice over music 12.3–15.1 dB**. The key clicks measured on the fx stem: four separate peaks (−37 dB / 20 ms) at
  10.52 / 10.68 / 10.84 / 11.00 s, back to the room tone (−56…−63) between them: nothing stacks.
- `npm run check`: **0 errors**. Warnings: 45 safe-zone flags (same kinds as round 4: the checker's platform bands), 3 contrast flags
  on the code card's text measured where the dark phone covers it (false positives), 1 type floor ("Zakaži preko Chairo" printed on
  the card, 17 px: texture), 1 z-index lint (the stripe). The first check run also flagged "Skeniraj QR kod u salonu" 1.41 s (< 1.5) and
  the closing lines 1.8–1.9 s (< 2): fixed (v03b gap 0.55 → 0.75 + the phone rises 0.25 s before the line; the lock at endIn + 0.64,
  the lines right after it); the final check has no "line unread".
- **frame audit** of the delivery file (all 1172 frames, 180×320, d(i−1,i) / d(i,i+1) / d(i−1,i+1)): **no 1-frame spikes, no still
  stretch ≥ 0.5 s**. Hard changes only at the 4 cuts (2.00, 8.20, 33.80, 36.17 s); the rest is motion (the phone rising 9.53–9.67, the
  push 14.00–14.07, the 1/3 push 17.03–17.17, the lock slide 29.57–29.73).
- ±3-frame strips (`snaps/v6/strips/strip-f<frame>.jpg`): the cut to the mirror (246), the first key (316), Nastavi → sheet (351),
  Pridruži se → Početna (388), the cut back to the shop (1014), the cut to the end card (1085), the lock (1104). No leftovers, no
  double exposures; the keyboard and the sheet move opaque; the key pop-up is on / off like iOS (a 1-frame fade on it showed a ghost
  letter over the row above in the first render: fixed, re-rendered).
- contact sheet: `snaps/v6/contact-sheet-1.jpg` (+ `-2`); full frames `snaps/v6/at-*.png`; per shop `snaps/shops/<id>.jpg`,
  all 7 stacked in `snaps/shops/all-shops.jpg`.
- **Long-name test** (`_long`: "Barbershop Gentlemen's Club" + "GENTLEMAN1", snapshot only, not shipped: `snaps/shops/_long.jpg`):
  everything fits: the sign on two lines, the card's code at 23 px world, the typed code, the messenger / header / chip / sheet /
  button / "Gdje" fitted, the end card wordmark on two lines, "Kod salona: GENTLEMAN1" on one line. "Frizerski Salon “STILL”"
  (the longest real name) fits the same way, curly quotes rendered.
- The first draft render of this round (before the pop-up / caption-clearance / × fixes) is kept as `renders/old/v6-draft1.mp4`
  (+ `-final`); nothing older was overwritten.

**Not verified: I can't hear.** The key clicks are measured, not listened to (key-press.mp3 at 0.34: do they read as soft phone keys
over the room tone?). The narration is unchanged from round 4b and still talks about the QR (see above). The film was not watched
on a phone; the per-shop versions other than Stefan were checked in 7 stills each, not rendered.

**Weakest shot now:** the join scene's *words vs picture* (9.4–13.7 s): the picture types the shop's code while Sarah says "Skeniraj
QR kod u salonu" and the caption repeats it. It is the one place where the film contradicts itself until the line is re-recorded.
Visually the weakest is the end of the typing for 4-letter codes: the four keys take 0.48 s and then the screen waits ≈ 0.5 s for
"odmah" before Nastavi (the cue follows the old line). Runner-up (unchanged): the plain mirror → app wipe at 13.66–14.46 s.

**Edit points:** shops → `config.js shops` / `defaultShop`; copy → `config.js app.join`, `mirrorCard`, `endCard`; typing → `cues.keys`
(window "QR" … "salonu"), `cues.tapNext`, `cues.sheet`, `cues.join`; sounds → `sfxLists` "keys"; the sign → film.js `SIGN` /
`shopSign()`; the code card → `CARD` / `codeCard()`; the phone in the join scene → film.js `FLOATR` / `FLOATT`; the end lockup →
film.js end-card block (`XC`, `XH`, `GAP`, `TRAVEL`) + `cues.lock`; fitting → `lib/fit.js` (regenerate with `tools/font-widths.cjs`
if the fonts change).

**How to add a shop and render it**
1. config.js → `shops`: add `myshop: { name: "Barbershop X", code: "XCODE" }` (add `address: "…"` only if the shop gave one).
2. One shop: `SHOP=myshop npm run build` (PowerShell: `$env:SHOP="myshop"; npm run build`) → `npm run check` →
   `npm run render -- -o renders/kako-radi-myshop.mp4` → `node tools/final.mjs renders/kako-radi-myshop.mp4`
   → `renders/kako-radi-myshop-final.mp4`.
3. All shipped shops in one go: `npm run shops` (= `node tools/render-shops.mjs`) → `renders/kako-radi-<id>-final.mp4` per shop;
   `node tools/render-shops.mjs still harun` does only those. An existing file is first moved to `renders/old/<name>-<date>.mp4`
   (never overwritten). At the end the project is rebuilt for `defaultShop`.
4. Check the names without rendering: `npm run shops:snap` → `snaps/shops/<id>.jpg` (7 frames per shop: the sign, the messenger, the
   typed code, the sheet, Početna, "Gdje", the end card).
Test entries (`brko`, `_long`, any id starting with "_") are never rendered by `npm run shops`.

**Pending from you**
- **New narration** for v03b (the code instead of the QR; suggestion above) and, as planned, the shop's name in the voice; then the
  **captions go** and the cues move to the new words.
- **Faster opening** (not touched).
- Real **addresses**, only if you want "Upute do salona" / "Gdje" to show one (nothing is invented meanwhile).
- "preko Chairo" vs "preko Chaira" (end line + the mirror card).
- Per-shop renders: only the Stefan master is rendered this round (as asked); `npm run shops` is ready and was tested with `--snap`
  for all 7 shops + the 2 test entries.

## Round 4 · 2026-11-29 · renders/v4.mp4 → renders/kako-radi-v4-final.mp4

**Your notes** (round 3 → 4, translated, in your priority order):
1. "Focus primarily on narration, I want it to sound clean and in pace with the video." ElevenLabs **Sarah**, "sharp and
   professional", one prompt per sentence with emotion tags (takes made by the orchestrator: `snimak/tts/`).
2. "Your rendering of hands holding a mobile isn't quite right. Make the mobile phone the centre of the video, remove the hands,
   and make the background behind the mobile blurry so the phone is in focus."
3. Hunt other bugs and problems.

**Changed: narration (Sarah, Eleven v3)**
- `voice: { provider: "recording", … }`, one file per line; every `vo[]` line names its take in `file` (`say` = what Sarah says;
  subtitles still "Chairo" and "QR"). Natural speed: no tempo change.
- **Clean-up, light only:** high-pass 80 Hz (12 dB/oct) + a mild 2:1 compressor (threshold −22 dB, soft knee) on every take;
  no EQ. Every take is then **level-matched by loudness** (EBU R128, measured over exactly the stretch the film uses) to −19 LUFS
  (build.mjs; round 3 matched raw RMS). Gains applied: s01 +2.0 · s02 +1.0 · s03 +0.9 · s04 +1.7 · s05 +2.0 · s06 +1.2 ·
  **s07 +3.6** · s08 +0.2 · s09-t3 +2.0 · s10 +0.4 · s11 +1.5 · s12 +0.5 dB (after the compressor; s07 was the quiet one).
- **Takes checked sample by sample** (envelopes at every head, tail and pause) and cut around their problems:
  - s03 "Prvi put?": a breath after "put?" (0.82–0.98 s) → `to: 0.78`.
  - s05 "Na Početnoj…": the take opens with a **stray 0.5 s sound before "Na"** (0.10–0.58 s, loud; Scribe left it out) → `from: 0.85`.
  - s04 ("…kod nas") and s11 ("…otkažeš"): **all three takes stop mid-fricative** (the file ends while the "s" / "š" still sounds,
    ≈ −20 dB on the last frame). Nothing better to pick, so both get a 70 ms fade-out (`fade: [0.008, 0.07]`): the hiss dies away
    instead of stopping.
  - s09: the pick (take 1) **stops in the middle of the final "k"** of "podsjetnik" → switched to **take 3** (`s09-t3.mp3`), whose
    "k" decays (word-perfect too).
  - s08 "Zakazano!": a click on the last millisecond of the file (−11 dBFS) → `to: 1.22`. s01/s02/s10/s12: `to` before the end-of-file blips.
- **v05 = one take (s06) cut at Sarah's own pauses** (`from`/`to` 1.45 / 2.37 s, both cuts in −70…−80 dB silence, no breath in either
  pause): v05a "Odaberi frizera," · v05b "uslugu," · v05c "dan i vrijeme." share ONE gain (re-levelling each piece would flatten her
  falling list intonation; per piece −17.7 / −19.2 / −19.9 LUFS). Her pauses (0.34 / 0.25 s of silence) become 0.6 / 0.7 s so each pick
  has its screen moment (tap Kenan → Nastavi → the service drum → Nastavi → the day + time drums).
- **v06 split:** v06a "I to je to." (s07) over the full sentence on 3/3 → the tap on "Zakaži · 20 KM" as it ends → Zakazano slides in →
  the check pops 0.08 s before v06b **"Zakazano!"** (s08); the chime + the music's biggest section land with the word; the "Zakazano"
  label comes up to white and **the stripe runs over it on the spoken word**, then over the headline (day + time), then over Dan.
  The Vrijeme stripe is gone (17:30 is in the headline); the chime 1.7 → 1.15 (it sits under the word now).
- **Clicks:** every line edge measured on the voice stem: ≤ −43 dB within ±3 ms of every start / end, the fades reach zero.
- **Pace (cues + gaps retuned to her words):** v01 0.15 · v02 0.25 · v03a 0.35 · v03b 0.4 · v04 0.9 · v05a 0.45 · v05b 0.6 · v05c 0.7 ·
  v06a 0.5 · v06b 0.5 · v07 0.7 · v08a 0.7 · v08b 0.35 · v09 0.7 s; endHold 0.4. The stripe on "Zakaži termin" starts 0.05 s before the
  word, the taps land on "frizera" / after "termin", the drums roll on "uslugu" / "dan" / "vrijeme", the Pomjeri / Otkaži stripes 0.18 s
  before each word, "Chairo" now **builds from "aplikacije" and lands as she says "Čero"** (round 3 timing left ~0.6 s of empty cream
  with only the subtitle), the reminder is on screen 1.6 s before the unlock (was 1.4).
- Sound under the voice: the hook's room tone + clipper −4 dB and the buzz 0.42 → 0.3 (effects sat only 3.4 dB under the first line).

**Changed: no hands, the phone floats in focus**
- Mirza's hand, sleeve and forearm and his back in the foreground are **gone** (the drawing code too). In the messenger (2.0–6.2 s) and
  the QR scan / join (8.9–13.8 s) the phone **floats centred**: full phone, top ≈ 380 px, bottom ≈ 1330–1345 px, a slight 3D turn
  (3–5°), a soft blurred shadow behind it (`#fshadow`); the subtitle box sits below it (y 1396).
- **Depth of field:** the scene sits in an untransformed `.focus` wrapper (`#roomfocus`, `#shopfocus`) that gets
  `blur(18px) brightness(.84) saturate(.78)`, so the blur is in frame pixels whatever the camera's scale, and the world drawing is far
  larger than the frame (no soft edges). **Rack focus:** the room goes soft over 0.55 s right after the cut to the messenger; the mirror
  goes soft over 0.7 s as the phone rises in front of it. The QR card on the mirror is blurred; the phone's viewfinder (an SVG `<use>` of
  the same world, outside the wrapper) shows it **sharp and framed**.
- **Mirror → app:** no hand to wait for, so the camera's push into the phone (0.8 s, power2.inOut) and the stage's opaque wipe up
  (0.7 s, in step with it) are ONE move; the floating shadow hands over to the stage's floor shadow. No crossfade, no ghosting.
- **Closing shot:** Kenan's hand on Mirza's shoulder (the sleeve floated off his body, the hand read as a clump) is gone. Kenan stands
  just behind the chair, both arms down along his sides (hands below the counter); Mirza is drawn in front of him.

**Bugs found and fixed (own pass: frames at fps 4 + ±3-frame strips at every cut / transition + full-res stills + a per-frame diff audit)**
1. The closing shop shot came back **blurred** (the shop's focus wrapper stayed soft after S4) → reset to sharp when the shop is hidden.
2. "i odmah si kod nas." stayed up **during the push** into the app → its subtitle now ends on `push` (`capEnd`).
3. A **half-cropped coffee cup** (only its handle, like a stray "P") at the left edge of the hook and closing frames → cup + comb moved
   100 px right, fully in frame.
4. **Static holds** (audit: 0.6 s with zero change on the lock screen before the unlock, 0.66 s on Termini before the cut) → the stage
   camera keeps creeping in (1.2 % / s, phone top fixed) between its moves.
5. ~0.6 s of **plain cream with only a subtitle** before "Chairo" built (Sarah's v02 is longer than Goran's) → the build starts on
   "aplikacije", the subtitle ends 0.3 s after "Čero" is spoken, the big word then holds alone ≈ 0.5 s.
6. Audio problems in the takes (above): stray sound in s05, breath in s03, end click in s08, truncated "k" in s09 (take swapped),
   truncated fricatives in s04 / s11 (faded).
7. Effects too close to the voice in the hook (−22.4 LUFS under v01) and under "Zakazano!" → buzz / room tone / clipper / chime lowered
   (now −25.4 / −25.8 LUFS under those lines).

**Measured**
- length **37.880 s** (1137 frames; round 3: 36.33 s; brief ≤ 40, ideally 35–37: kept 0.9 s over the ideal rather than speed Sarah up)
- final **−14.1 LUFS, true peak −1.7 dBTP** (AAC), LRA 2.1 LU; stems: voice −19.5 · music −18.8 · fx −28.1 LUFS
- **per line, after matching** (voice / music under it / margin / fx under it, LUFS): v01 −19.0 / −33.1 / **+14.1** / −25.4 ·
  v02 −19.0 / −32.7 / **+13.7** / −25.5 · v03a −19.0 / −34.1 / **+15.1** / — · v03b −19.0 / −32.1 / **+13.1** / −30.3 ·
  v04 −19.0 / −32.3 / **+13.3** / −32.8 · v05a −17.7 / −31.4 / **+13.7** / −28.2 · v05b −19.2 / −31.3 / **+12.1** / −40.8 ·
  v05c −19.9 / −32.8 / **+12.9** / −40.8 · v06a −19.0 / −31.8 / **+12.8** / — · v06b −19.0 / −31.6 / **+12.6** / −25.8 ·
  v07 −19.0 / −32.0 / **+13.0** / −27.1 · v08a −19.0 / −33.0 / **+14.0** / — · v08b −19.0 / −32.7 / **+13.7** / −29.0 ·
  v09 −19.0 / −31.2 / **+12.2** / — → **voice over music 12.1–15.1 dB** (≥ 10 everywhere). Every build writes this to `assets/audio/levels.json`.
- `npm run check`: **0 errors** (40 safe-zone warnings of the same kinds as round 3: the checker's platform bands are taller than the
  brief's 420 px, plus text that is mid-slide at the sampled instant; 3 contrast + 1 type-floor flags on the printed QR card)
- **frame audit** of the delivery file (all 1137 frames, 180×320, d(i−1,i) / d(i,i+1) / d(i−1,i+1)): **no 1-frame spikes**, **no still
  stretch ≥ 0.5 s**. Hard changes only at the 4 cuts (2.00 hook → messenger, 8.20 Chairo → mirror, 32.60 Termini → shop, 35.00 → end card);
  the rest is motion (the phone rising 9.1, the push + wipe 13.33–13.43, the 1/3 push 16.33–16.47, the lock slide 28.40–28.60).
- contact sheet (24 frames): `snaps/v4/contact-sheet-1.jpg`; key frames `snaps/v4/at-*.png` (0, 2.9, 6, 7.6, 8.6, 10.3, 11.5, 13.4,
  15.4, 17.3, 18.9, 20.9, 23.4, 24.2, 26.9, 30.2, 31.6, 33.8, 36.5 s) + the evenly spaced `frame-*.png`.

**Not verified: I can't hear.** Everything above is measured, not listened to:
- whether Sarah sounds "sharp and professional" in Bosnian: stress, "Čero", "ku-er" → "QR", the tags' effect;
- the v05 seams (in −70 dB silence, so they should be inaudible) and whether the stretched list pauses (0.6 / 0.7 s) sound natural;
- the 70 ms fades on the cut-off "s" of "nas" and "š" of "otkažeš" (they should read as the sound dying away; listen at 12.8 s and 32.3 s);
- whether the 2:1 compressor is audible at all (it should not be), and "I to je to." (+3.6 dB) next to "Zakazano!";
- the chime under "Zakazano!" (23.2 s): the effects measure 6.8 dB under the voice over that line; listen that it doesn't mask the word;
- what the stray 0.5 s sound at the start of s05 was (cut, never heard).
Also not re-done: scanning the QR off the screen with a real phone (the code is unchanged).

**Weakest shot now:** the mirror → app push (12.98–13.78 s). It is one move, but the stage comes up as a straight-edged sage panel
over the blurred shop: clean, but plain. Next: blur the incoming stage too and pull it into focus as it lands (a rack focus instead of
a wipe). Runner-up: Kenan's left forearm in the closing shot hangs like a thin straight pole at the right edge.

**Edit points:** voice → `config.js voice` (`af`, `lufs`) and per line `file / from / to / fade / gap`; blur strength → film.js `SOFT`;
floating framings → film.js `FLOAT / FLOAT2 / FLOAT4 / FLOAT4b`; rack-focus timing → the `move("#roomfocus" …)` / `move("#shopfocus" …)`
lines; the push + wipe → `cues.push / pushD / stageIn`; the hold creep → film.js `CREEP`.

## Round 3 · 2026-11-29 · renders/v3.mp4 → renders/kako-radi-v3-final.mp4

**Your notes**:
-

**Input:** the coordinator's fix after looking at v2's frames. At the mirror → app push (≈ 12.1–12.5 s) the palm and arm faded to
~40 % over the chair: a double exposure, banned in memory.md "Never do".

**Changed**
- **The hand stays fully opaque and physically leaves.** At `push` it lets go and slides down along his forearm, out of the frame
  in 0.4 s (`cues.handOut`, 12 frames, power2.in). Mirza's back (foreground) leaves downward over the same 0.4 s.
- **No crossfade.** Once the hand has gone (12.37 s), the app stage **slides up from the bottom** over the shop, behind the phone:
  an opaque wipe, 0.4 s (`cues.stageIn`, 12 frames, power3.inOut, 12.42 → 12.82). The floor shadow comes up with it. Round 2's
  0.55 s background dissolve and the hand's opacity tween are gone.
- **Whole-film sweep for partial-opacity overlaps of people / hands / phones:**
  - Kenan's smile: the neutral and smiling mouths cross-faded over 0.25 s (two mouths at once for 7 frames). They now swap in 0.1 s (3 frames).
  - Nothing else: phones, hands and people always cut, slide or move opaque.
  - The remaining fades are UI and type only: subtitles (0.1 s), the tap dot, stripes, "Viđeno", the dissolving chat bubble, the
    Termini header slide, the lock-screen clock + reminder before the unlock, the end-card lines.
  - The turn's room-to-cream veil fades a background (window, lamp, sofa) into flat paper, with nothing seen through it.

**Measured**
- length **36.333 s** (1090 frames); final **−14.0 LUFS, −1.9 dBTP** (AAC), LRA 2.8 (audio unchanged from round 2)
- voice over music: min **11.4 dB** (unchanged); `npm run check`: **0 errors** (same warnings as round 2)
- frame audit (all frames): **no 1-frame spikes**. Hard changes are the 4 intended cuts. The new transition shows as motion: the hand
  leaving at 12.20–12.33 s (d 13–17) and the wipe at 12.57–12.60 s (d 14–18).
- ±6-frame strip (frames 354–395, 11.8–13.17 s): `snaps/v3/strips/push-12.0s.jpg`. Single frames at 12.1 / 12.3 / 12.5 / 12.7 s:
  `snaps/v3/frame-at-*.png`. Contact sheet: `snaps/v3/contact-sheet-1.jpg`.

**Not verified:** as round 2 (sound measured only, not heard; the QR not re-scanned with a phone).

**Weakest shot now:** the hand leaving (12.0–12.37 s). It is opaque and quick, but for ~6 frames the palm, usually hidden behind the
phone, shows as a plain tan shape as it drops away. A drawn "let go" pose (fingers opening) would read better.
Runner-up: the plain wall above the mirror in the hook.

**Edit points:** `config.js cues.handOut` (hand exit), `cues.stageIn` (the stage wipe); `lib/film.js` "scenes" block (the wipe), S4 block (the hand).

## Round 2 · 2026-11-29 · renders/v2.mp4 → renders/kako-radi-v2-final.mp4

**Your notes** (timestamp + what you felt):
-

**Input:** `handoffs/critique-1.md` (41 items from 4 critics + the orchestrator). Built without questions, as asked.
Voice (edge Goran +10 %) and script words unchanged; only gaps and subtitle chunking changed.

**Built / measured**
- length **36.333 s** (1090 frames, 1080×1920, 30 fps, H.264 + AAC 256k); round 1 was 38.23 s
- final: **−14.0 LUFS integrated, true peak −1.9 dBTP** after the AAC mux, LRA 2.8 LU
- stems: voice −19.7 LUFS · music −17.7 · fx −25.7
- **voice over music, per line** (LUFS of the stems over each line): v01 13.6 · v02 14.0 · v03a 11.4 · v03b 13.2 · v04 12.8 ·
  v05a 13.2 · v05b 12.4 · v05c 12.4 · v06 13.6 · v07 11.9 · v08a 14.4 · v08b 11.9 · v09 13.5 dB → **min 11.4 dB** (round 1: 4–6 dB from v06 on)
- **music in the gaps between lines**: after build 1 (turn) −20.0 LUFS · after build 2 (Zakazano) −12.6 LUFS → **+7.4 dB step**;
  end card −12.3 LUFS (round 1: −19), troughs between hits ≈ −42 dB (round 1: −50…−65)
- `npm run check`: **0 errors**. Warnings: 30 safe-zone flags from the checker's platform models (its Instagram/TikTok bottom band is
  taller than the brief's 420 px: "Nastavi" at y 1352–1384 is flagged although taps are at y ≤ 1384 as the critique asked; status-bar
  times at the top; TikTok right edge on the end card lines), 2 contrast flags on the QR card's printed micro-type seen through the
  scanner, 1 type-floor flag on "chairo.app" printed on the card (15 px, texture), 1 "line unread" on "ni čekati da odgovorimo"
  (1.13 s: it is up exactly as long as it is spoken; the words and voice are fixed)
- **frame audit** of the delivery file (all 1090 frames, 180×320, diff i−1 / i / i+1): **no 1-frame spikes**. Hard changes only at the
  4 intended cuts (1.733 hook → chat, 7.133 Chairo → mirror, 31.167 Termini → shop, 33.433 → end card). Everything else above the
  threshold is motion (the phone rising 8.2–8.37, the push/dissolve 12.4–12.47, the 1/3 screen push 15.1–15.2, the lock slide 27.1–27.23).
  The first audit caught a 4-frame jump zoom at 28.83–28.93 (Termini push-in only 0.12 s long): fixed (0.85 s), re-rendered, re-audited.
- ±3-frame strips around every cut and every screen transition (14 places): `snaps/v2/strips/` (A/B/C.jpg + one strip per frame
  number). Looked at all of them at ¼ resolution (the numeric audit covers the 1-frame cases): no leftovers, no double exposures
  between screens, subtitles never cross a cut, fingers stay over the phone frame.
- contact sheet (24 frames): `snaps/v2/contact-sheet-1.jpg`; single frames at the key moments: `snaps/v2/frame-at-*.png`

**Critique items → what happened**

A. Hook
1. **Done.** S1 camera 1.35 → 1.45 (push toward the phone); the counter is 18.7 % of the frame (top at y 1562).
2. **Done.** Shop phone 160×330 → 100×202 (palm-sized next to Kenan), silver rim + lit blue-grey call screen, "Dolazni poziv" 13.5 px
   bold white (≈ 19 px on screen), right edge at x ≈ 862 (< 930).
3. **Done.** The brass strip low on the counter (the "seam") is removed.
4. **Done.** First subtitle chunk is on from frame 0; its fade ends at 1.673 s (cut 1.706). Rule in film.js: no chunk ever crosses a hard cut.
5. **Done.** Arm split at the elbow: the sleeve is rolled above a skin elbow, the forearm works the clippers in short eased strokes
   up the temple (0.7 s cycle, slow up / quick back) + a slight sway from the shoulder, baked per frame. Apron badge redrawn: a cream
   comb + silver scissors standing in the pocket (no rings).
6. **Done.** Claps on 2 + 4 and the shaker from frame 0 (shaker +7 dB and longer everywhere; round 1 sat ~−60 dB between hits).

B. Messenger
7. **Changed differently.** The phone is 1.14 → 1.2 (+5 %) and the chat type +20 % (bubble 25 → 30 px), "Viđeno" 15 → 21 px bold
   #3E3B36 (round 1: 45 % grey). A full 1.2× phone would have put the hand on the subtitle (item 8); the punchline is ~1.45× larger now.
8. **Done.** Phone top ≈ 172 px from the frame top (round 1 ≈ 90). Subtitles while the hand-held phone is in the shot sit at y 1396
   (box ends ≈ 1492, above the 420 px band) and clear the palm (palm bottom ≈ 1300); in the hook they stay at y 1150.
9. **Done.** Tapered fingers (thick at the knuckle, rounded narrower tips), a nail on every tip and on the thumb, a soft crease per
   finger, an outline between fingers; ~13 % smaller; still drawn OVER the frame.

C. Turn
10. **Done.** The room fades to plain cream (veil 0 → 1) and finishes before the first letter of "Chairo".
11. **Done / partly different.** v02 gap 0.35 → 0.2, v03a gap 0.55 → 0.35; the glide starts 0.3 s after the dissolve and is ONE
    accelerating move (1.2 s) that ends on the frame the phone leaves the picture; the whoosh peaks on that frame (cue `whoosh`).
    "Chairo" does not start while the phone exits: it builds on "Čero" so the second subtitle chunk gets its reading time (item 12)
    and ends as the word lands. Between them ~0.5 s of the room dissolving to cream (moving, not still).
12. **Done.** v02 = "Termine kod nas sad zakazuješ" / "preko aplikacije Chairo."; the second chunk ends when the last letter lands
    (`capEnd: "chairoLand"`). Back-to-back chunks now swap in one frame (round 1 had a 1-frame empty gap + fade dip between them).

D. Mirror / QR / join
13. **Done.** A real barber chair (padded headrest on a chrome post, tufted leather back with piping, padded arms on chrome posts);
    Mirza seen from behind in the foreground (back of the head, ears, nape, hood, shoulders; soft focus, own parallax); the card moved
    further into the mirror and the framing is 2.3× (wall now ≈ 15 % of the frame, round 1 ≈ 40 %).
14. **Done.** "Prvi put?" ends before the phone comes up (`capEnd: "phoneUp"`); the next chunk waits until the phone has settled
    (`capStart: "phoneSet"`; v03b gap 0.2 → 0.45 for this).
15. **Done.** The viewfinder is live: its picture is tied to the phone's height (the card comes down into it as the phone settles,
    then it sways with the hand and steadies on the scan). It is dark (camera starting) until the phone covers the printed card, so
    only one card is ever visible.
16. **Done.** The sheet slides up on `scanLock` (0.42 s) and is on screen 1.5 s before the tap, 1.1 s of it fully settled (tap now on "nas"); a slight
    push-in (1.2 → 1.24) while it is up; buttons raised 34 → 56 px above the screen bottom (sheet 430 → 470 px).
17. **Done (slide + dissolve).** During the push the hand slides out along the forearm and dissolves (~9 frames), Mirza's back leaves
    downward, and the app stage DISSOLVES in behind the phone (0.55 s) instead of a hard background cut.

E. App section
18. **Done.** One baked camera over the whole stage: per beat an eased push toward the active area (Početna → Zakaži termin 1.86×;
    1/3 Kenan + Nastavi 1.56×; 2/3 drum 1.6×; 3/3 drums 1.6×; Zakazano card 2.02×; lock screen reminder 1.98×; booked Početna with
    the menu 1.55×; Termini action row 1.92×). The phone top always sits at 118 px (never against the frame top); the floor shadow
    follows the phone. Every move is ≥ 0.6 s, sine.inOut.
19. **Done.** Stage base 1.62 → 1.5, phone top 118: the bottom menu sits at y ≈ 1300–1330, "Nastavi" / "Zakaži · 20 KM" ≤ 1384.
20. **Done, with one variation.** The stripe is now a crisp band (solid 52 % white, 6 px soft rim, row height) that sweeps over the
    WHOLE row and rests on it (0.2–0.45 s), text keeps its colour. On the filled "Zakaži termin" button the band runs BEHIND the
    button (9 px taller each side), so the row is framed in white and the white type keeps its contrast (a band over it gave white on
    light grey).
21. **Done.** "Zakaži termin" stripe at 13.96 s (the voice says "Zakaži termin" from 14.01); Zakazano: the headline stripe at "Zakazano"
    (+0.08 s, the screen has settled), then Dan, then Vrijeme.
22. **Done.** Zakazano is on screen 21.52 → 24.18 = 2.66 s (round 1: 1.7 s). `unlock = L.s("v08a")`, v08a gap 0.85 → 0.4.
23. **Done.** v06 gap 0.9 → 0.6; v04 gap 1.65 → 1.2; push at `L.e(v03b) + 0.2`.
24. **Done.** The hero dims to 50 % black during the Zakaži termin stripe; all board portraits get dot eyes, brows and a small mouth;
    the big hero portraits are framed head + shoulders (`meet`) instead of a face-filling crop.
25. **Done.** The tap lands on the name "Kenan" (`#dz-kname`).
26. **Done.** At unlock the clock, date and reminder fade (0.16 s) before the wallpaper slides up; the status-bar "18:01" fades in after the slide.
27. **Done.** The Termini header is laid out so its hero card sits at exactly Početna's y (measured, gap adjusted at runtime); on the
    tab switch only the header changes: Početna's header slides out left, Termini's slides in from the right, the deadline line fades in.
28. **Done.** One stage colour; the dusk tint is gone (the lock-screen wallpaper says evening).

F. App copy / truth (bsaas-app i18n over dizajn.html)
29. **Done.** "Prvi slobodan termin:" / "danas u 15:30" (home.hero.firstFree; 28 px so it fits the card).
30. **Done.** The time drum starts at 15:30 (Danas 15:30 → … → 17:30), matching "danas u 15:30" / "danas od 15:30".
31. **Done.** "Cijene od 12 KM" (home.servicesFrom) and "Upute do salona" (home.directionsSubtitle).
32. **Done.** The "Tvoje" chip is dropped: service-picker.tsx only adds the "Uobičajeno" chip when the client has booked before
    (`if (mine.length)`); Mirza is new.
33. **Done.** Petak, 11. decembar (Zakazano, from `config.app.bookDate`); lock screen Četvrtak, 10. decembar 18:00; drum Pet 11. / Sub 12.
    / Pon 14. ("Danas" = srijeda 9.); deadline "pet 11.12. u 15:30". Weekdays checked (`date`, 2026).

G. Closing shop shot
34. **Done.** Mirza is in the chair from the first frame (no drop, no bob); he looks up to Kenan; no sit thud (nothing lands).
35. **Done.** Kenan's arm: mustard sleeve rolled to the elbow (same as his other arm), tapered forearm, an OPEN hand lying on Mirza's
    shoulder with the fingers draped over it, from the first frame. Mirza's hands are below the counter (no mitts).
36. **Done.** S9 at 1.35 → 1.4: counter 19 % of the frame; the subtitle (y 1396) sits on the torsos, not on any hand.

H. Sound
37. **Done.** The duck pulls the music to a FIXED floor (measured on a high-passed copy ≈ loudness, so claps/snips count) while the
    voice speaks, with a 0.16 s look-ahead and a 70 ms attack: every line 11.4–14.4 dB over the music (see above).
38. **Done.** Build 2 (Zakazano) is +7.4 dB over build 1 in the gaps; build 1 lands on "Čero" (claps double, four on the floor). The hook
    has no gap between lines to measure in (v01 → v02 is 0.2 s).
39. **Done.** "Zakaži · 20 KM" tap = haptic only; chime 0.55 → 1.7 (+9.8 dB); chime and the music accent land on the same frame (`build2`).
40. **Done.** One tick per drum landing (3), +10 dB (0.22 → 0.7).
41. **Changed differently.** `endHold` 0.65 → 0.45, full groove under the logo, one clean hit on the frame the chair is fully drawn
    (`drawn`), a quiet room tone under it so there are no holes. `endSeconds` 3.5 → **2.9** (not 2.5): at 2.5 s the closing lines would
    be up 1.3–1.8 s, under the 2 s a closing line needs (checker); at 2.9 every line is up ≥ 2 s and nothing sits still for long.

**Also changed**
- Subtitle rules in film.js: a chunk's in/out snaps to a cut so no subtitle is ever one frame in the wrong scene; back-to-back chunks swap in one frame.
- build.mjs: `line.capStart` / `line.capEnd` (cues) for the first / last subtitle chunk of a line; the duck floor (`music.floorDb`),
  section gains in config (`music.sections`).
- dz-extract.py: app copy, the Uobičajeno-chip rule, hero framing, faces, `#dz-kname`, `#dz-homehero` (run it again after board changes).
- NARACIJA.md: length, dates, chunking.

**Not verified** (sound is measured, not heard):
- How the whole mix sounds: the louder shaker, the claps under the hook, the build-2 level (−12.6 LUFS in the gaps is hot on purpose:
  the payoff), the end-card room tone, the chime at 1.7. Listen once on a phone speaker.
- The stand-in voice (Goran): unchanged from round 1, still not heard.
- The QR on the mirror card moved (same code): not re-scanned with a real phone (matrix unchanged from round 1, verified then).
- Instagram's own overlay on a real phone: the safe zone is respected by the brief's numbers only.
- Strips around transitions were checked at ¼ resolution plus the numeric audit, not all at full resolution.

**Weakest shot:** the push from the mirror into the app (≈ 12.0–12.8 s). The hand slides out and dissolves over ~9 frames, so for a
moment a semi-transparent palm sits under the phone, and the shop (chair, mirror) cross-dissolves into the sage stage. It reads as a
transition, but it is the least clean moment. Next: draw the hand letting go (fingers opening) instead of a dissolve, or end the shop
shot on a tighter push where the hand is already out of frame.
Runner-up: the hook has ~250 px of plain terracotta wall above the mirror (the counter rule pushed the framing down); a shelf or a
lamp up there, or a slightly taller mirror, would fill it.

**Edit points**
- words / pauses → `config.js vo[]` (gap; `capStart` / `capEnd` for subtitles) · when things happen → `config.js cues`
- music: `config.js music` (`sections` = gain per section, `floorDb` = level under the voice) · sounds → `sfx / sfxLists / ambience`
- app copy → `config.js app` (`bookDate`, `lockDate`, `until`, `days`, `times`) · board screens → `tools/dz-extract.py` → `lib/dz.js`
- camera on the app stage → `lib/film.js` "S5–S8" `SEG` list (start, duration, framing via `stageF(point, scale, rotationY)`)
- story framings → `lib/film.js` `HAND`, `HAND4`, S1 `S0/S1`, S4 `M0–M2`, S9 `V0/V1`; subtitle y → film.js subtitles block (1150 / 1396)

## Round 1 · 2026-11-29 · renders/v1.mp4 → renders/kako-radi-v1-final.mp4

**Your notes** (timestamp + what you felt, in your own words; "feels slow at 0:07" is perfect):
-

**What was built** (whole film, end to end, no stops: the direction and script came from SPEC.md)
- **0:00 hook** (frame 0 = thumbnail, full light): flat illustrated shop (terracotta wall, teal tiles, big brass arched mirror,
  fluted wood counter in front). Kenan (mustard shirt, brown leather apron) mid-cut with clippers on a caped client; on the
  counter the shop phone buzzes on its stand, generic "Dolazni poziv" screen, nobody picks up. Slow push toward the phone.
- **0:01.7** cut → Mirza's phone in his RIGHT hand (navy hoodie cuff; thumb up the right edge, fingertips over the left edge,
  forearm to the bottom right, fingers drawn OVER the frame): a generic cream/coral messenger, chat "Brko Barber", his bubble
  "Imaš li slobodno sutra?", "Viđeno" fades in on "odgovorimo". No reply.
- **0:04** turn: bubble + "Viđeno" dissolve, the phone glides down out of frame, the room fades to plain paper, **Chairo** builds
  letter by letter, a thin terracotta bar draws under it (music builds here).
- **0:07.4** cut → the same mirror, close: the printed card "Zakaži preko Chairo" with a **real QR (https://chairo.app)**.
  His phone rises with the in-app scanner open; the camera view is the actual shop drawing (an SVG `<use>` of the same world),
  so the card is in the viewfinder. Scan → sheet "Tvoj salon / Je li ovo tvoj salon?" (shop card, message, "Pridruži se: Brko
  Barber" / "Nije moj salon") → tap → Početna pushes in with "Dobro došli u salon Brko Barber". The camera pushes into the
  phone and **match-cuts** (same phone, same spot, same screen) to the app stage.
- **0:13.2–0:32.2 app stage** (soft sage wall, cream floor, one phone, slow eased camera drifts with a few degrees of 3D turn):
  stripe over **Zakaži termin**, tap → 1/3 "Kod koga ćeš?" tap Kenan, Nastavi → 2/3 "Kenan mi radi…" the drum rolls Fade →
  **Fade + brada 20 KM**, Nastavi → 3/3 the day drum rolls to **Pet 9.**, the time drum to **17:30**, the title fills in
  "Kenan, fade + brada, u petak u 17:30" → "Zakaži · 20 KM" → **Zakazano** (check pops, music's biggest section, chime),
  stripe over Dan, then Vrijeme → the screen sleeps → lock screen **Četvrtak, 8. oktobar 18:00**, the stage warms to evening,
  notification **"Sutra imaš termin" · "Fade + brada · Kenan, sutra u 17:30"** + stripe → unlock → Početna with the booking →
  tap the calendar tab → **Termini** (Nadolazeći, the booking card, "Pomjeranje i otkazivanje moguće do pet 9.10. u 15:30"),
  stripes over **Pomjeri** and **Otkaži** on the words.
- **0:32.2** cut → the shop, same mirror and QR card: Mirza (navy hoodie) sits down in the chair, Kenan puts his hand on his
  shoulder and smiles. "Vidimo se u stolici."
- **0:34.7 end card**: dark, the chair draws stroke by stroke, "Chairo", "Brko Barber · Ferhadija 12", "Zakaži za par sekundi",
  chairo.app (slow drift, never a static frame).
- Subtitles only on the story (v01–v03, v09): solid dark box just below centre (y 1132), one line per chunk, centred.

**Creative / truth calls I made (no questions asked, per the brief)**
1. **Join flow = the app's real in-app QR flow**, not the invite-link flow: `QrScanner` → `ShopConfirmDrawer` (auth.ts
   joinShop / qr / confirmShop + home.ts "Tvoj salon"), then Početna with the hero label **"Dobro došli u salon {shop}"**
   (home.ts hero.welcome, what the app shows right after joining). The brief listed invites.ts "Tvoj poziv vodi u" /
   "Pridruži se" / "Ne sada" + the success screen; in the app those belong to a friend's invite link
   (invite-confirm-drawer.tsx), while a scanned shop QR goes through shop-confirm-drawer.tsx. The scanner screen is rebuilt in
   the board's style (title "Pronađi svoj salon", "Zatvori kameru" / "Na pultu ili ogledalu u salonu", the square camera view
   with four corners like qr-scanner.tsx, "Usmjeri kameru prema QR kodu u salonu."); the code field above it is left out so no
   shop code is ever on screen.
2. **Booking = the design board's own booking** (dizajn.html section 1, screens lifted verbatim by `tools/dz-extract.py`):
   Kenan · Fade + brada · 45 min · 20 KM · Petak, 9. oktobar · 17:30–18:15. The board HAS a service step (2 · Usluga), used as is.
   Edits to the board copy for a first-time client: "Fade, brade · tvoj frizer" → "Fade, brade"; "45 min · tvoje uobičajeno" →
   "45 min"; "Ćao Dino" → "Ćao Mirza"; "Dobrodošlica u Brko Barber" → the app's "Dobro došli u salon Brko Barber";
   Plaćanje "u salonu" → "U salonu" (bookings.ts payAtShop). Fade's price/duration on the drum (15 KM, 30 min) come from the
   board's Raspored / Analitika (Adnan "Fade · 15 KM", 16:00–16:30). No new prices.
3. **Reminder matches the booking**: "Fade + brada · Kenan, sutra u 17:30" (copy.ts booking_reminder: `<service> · <barber>,
   sutra u <time>`), at **18:00** the evening before (the push migration sends `evening` at 18:00 shop time the day before).
   The SPEC example "Fade · Kenan, sutra u 17:00" was only an example; the booking on screen is Fade + brada at 17:30.
4. **Termini tab**: built from board parts (the booked Početna's hero card with Pomjeri / Upute / Otkaži, the board's
   segmented control) + real copy (bookings.ts tab "Termini", list "Nadolazeći" / "Prošli" / "Sljedeći", cancelUntil
   "Pomjeranje i otkazivanje moguće do …"). The deadline **value** "pet 9.10. u 15:30" (2 h before) is a demo value: the
   shop sets it; it had to fall after the 18:00 reminder for v08 to make sense. Hero chips "Sutra · petak" / "Još 23 h"
   (home.ts hero.inHours). The booked Početna drops the board's "Opet isto?" and "Kosa" cards (no previous visit yet).
5. **Script**: words unchanged. v03, v05, v08 split into parts at "?" / commas (edge-tts pauses ~1.3 s after every "?";
   each pick gets its own beat on screen). "QR" is spoken "ku-er" (edge-tts swallowed "QR"), subtitle shows "QR";
   "Chairo" spoken "Čero", shown "Chairo". Subtitle chunks are cut short (≤ 24 characters) so each stays on ONE line.
6. **Length 38.2 s** (brief: ~35 s target, max 42). Voice rate +10 %, gaps trimmed; I kept the app section unhurried (the user
   rejected a rushed app part before) rather than force 35 s. Cutting to ~35 s: drop v08a "Ne stižeš?" and its gap (−1.9 s).
7. **People**: Kenan (crop + beard, mustard shirt, brown leather apron) is the same drawing in S1 and S9; Mirza (quiff, no
   beard, navy hoodie) is his hand in S2/S4 and the whole figure in S9; the S1 client is a third face under a black cape.
   All bodies are cut by the counter. S9: Kenan's hand lifts to Mirza's shoulder after he lands (a two-bone arm, baked per
   frame) instead of a stiff hanging arm.
8. **Shop phone** in S1: generic call screen ("Dolazni poziv", grey avatar, red/green buttons), no brand, no number.
   It is not on the counter in S9 (another day; it sat half out of the S9 frame).
9. **Music**: percussion only, synthesized in `tools/build.mjs` (kick, hand claps, 16th shaker, knuckle knocks on wood, finger
   snaps, scissor snips); the old bass/marimba/keys/pads/bells are gone. 108 BPM grid from frame 0, never stops at a cut;
   sections: hook (kick 1+3, snaps, knocks) → **build 1 on "Čero"** (four on the floor + claps) → **build 2 on Zakazano**
   (extra kick, doubled claps, knock fills, more snips) → half time under the end card; each build lands with one accent hit
   after a short knock roll. Ducked −11 dB under the voice.
10. **Sounds** (one per beat): buzz (shop phone), whoosh (turn), haptic (QR read), click + haptic per tap, a soft tick per drum
    detent, chime (Zakazano), notification (reminder), a soft thud as Mirza sits. Room tone: shop ambience + clipper under S1,
    shop ambience under S4 and S9. All real files from assets/sfx (buzz-1.59.wav copied from chairo-307/assets/sfx).
11. **No cross-fades between screens** (they read as double exposures): pushes slide an opaque screen in from the right, the tab
    switch is instant, the sleep goes through black. The evening is a warm multiply tint on the stage only.

**Built / measured**
- length **38.233 s** (1147 frames, 1080×1920, 30 fps, H.264 + AAC 256k)
- final: **−14.1 LUFS integrated, true peak −1.9 dBTP**, LRA 2.4 LU (`renders/kako-radi-v1-final.mp4`; mix.wav −14.0 / −1.9).
  Limiter now targets −1.6 dBTP in the WAV (the first mux measured exactly −1.0 after AAC).
- stems (integrated): voice −19.7 LUFS · music −22.1 · fx −26.8. Music by section (ducking included): hook −28.0 · after build 1
  −23.7 · after build 2 −21.0 · end card −22.4 → each build is audibly bigger (+4.3 dB, +2.7 dB).
- `npm run check`: **0 errors**; warnings: 26 safe-zone flags (TikTok / YouTube Shorts models: status bar at the top, the
  phone's bottom buttons, right column; by the brief's numbers all key text sits above y ≈ 1465 (≥ 455 px clear of the bottom) and left of x 885), 2 contrast
  flags on the mirror card's tiny print measured through the scanner dim, 2 "line unread" on short subtitle chunks that follow
  the voice (0.8–1.1 s), small type on the QR card ("chairo.app", 11 px: printed texture), 1 lint note on the stripe's z −1.
- **Frame audit** (all 1147 frames of v1, 180×320, diff vs i−1 / i+1 / i−1 vs i+1): **no 1-frame spikes**. Hard changes only
  at the 5 intended cuts (1.733, 7.467, 13.233, 32.267, 34.733 s). Strips of ±3 frames around every cut and every screen
  transition looked at: no leftovers, no double exposures (two cross-fades found and replaced: scan → Početna and the
  Termini tab switch), the match cut lands on the same phone position, fingers stay over the frame.
- QR: `tools/qr.mjs` (own encoder, version 2-M, mask 6) matches the Python `qrcode` package module for module for all 8 masks.
- voice: stand-in (edge-tts Goran +10 %).

**Not verified** (sound is measured, not heard):
- How the Goran stand-in actually sounds: "ku-er", "Čero", and the split lines "uslugu," / "dan i vrijeme." (separate TTS
  takes; the intonation may sound list-like). Listen once; the final voice is meant to be your recording.
- The percussion's feel (groove, the knock/snip timbres, whether the claps are too dry) and the sfx balance: only measured.
- QR scanned with a real phone off the screen: not tried (matrix verified, see above). Best chance: pause at ~0:08.
- Instagram's own overlay on a real phone (the safe zone is respected by numbers only).

**Weakest shot:** the hook (0:00–0:01.7). It is short, the bottom 40 % is plain counter, and Kenan's cutting arm is stiff.
Next: frame S1 tighter (the camera at ~1.15 from frame 0 on Kenan + the ringing phone), give the hook ~0.5 s more (v01 gap),
and redraw the cutting arm with the elbow higher.
Runner-up: the end of the app part feels like a lot of taps in a row (16–22 s); if it reads rushed, add 0.3 s to v05b / v05c gaps.

**Edit points**
- words / pauses → `config.js vo[]` (gap) · voice → `config.js voice` (rate) · when things happen → `config.js cues`
- the shop for another barbershop → `config.js shop` (name, address); the end-card lines → `config.js endCard`
- app copy (join sheet, reminder, deadline, drums) → `config.js app` · the board screens → `tools/dz-extract.py` → `lib/dz.js`
- the QR's content → `config.js qr.url`, then `node tools/qr.mjs`
- sounds → `config.js sfx / sfxLists / ambience` · music arrangement → `tools/build.mjs` "music: PERCUSSION ONLY" (section
  gains `SG`, volume `config.js music.volume`)
- camera framings → `lib/film.js` (HAND, ST0, S1–S5; shop: `frame()` calls in S1 / S4 / S9)
- known limit for another shop: the board's own shop logo in the app header (the Brko Barber moustache mark) and the board's
  portraits stay; only the name and address are swapped.

---

## Round 4b · 2026-11-29 · clean line endings (orchestrator)
- **Problem:** in every take of s04 ("…kod nas"), s11 ("…otkažeš") and s09 ("…podsjetnik") Eleven v3 stopped the file inside the last consonant (last 50 ms at −22 / −29 / −24 dB). Round 4 hid it with a 70 ms fade.
- **Fix:** regenerated those three sentences with a trailing `[exhales]` tag, so the word finishes and decays before the file ends (tails now −78 / −71 / −63 dB). Each line is cut with `to` just after the last word, before the exhale (s04 3.42, s09 2.86, s11 3.02 s). The fade overrides are gone. The old takes are kept in `snimak/tts/round1/`.
- **Picker:** `tools/eleven-lines.mjs` now also checks diacritics ("Cero" ≠ "Čero"), the end-of-sentence melody (statement vs question) and whether a take ends cleanly.
- **Measured:** every line −19.0 LUFS before the mix; voice over music 12.3–15.1 dB; mix −14.1 LUFS, −1.4 dBFS sample peak (final.mjs). Length 38.1 s. `npm run check`: 0 errors. Hard cuts only at 2.0, 8.2, 32.83 and 35.2 s (the intended ones).
- **Not verified:** the narration is checked by speech-to-text and level measurements only; nobody has listened yet.
- **Final:** `renders/kako-radi-v5-final.mp4`

---

## Round 20 · 2026-12-08 · first ENGLISH version: Young Clippers (code 12345678)
- **Voice:** one ElevenLabs Sara take in English (Downloads → `snimak/en/young.mp3`, Parakeet words `young.json`), cut at its silences into the same line slots (config `Z.applyLang`, tempo 1.0). The user asked that the code is **not spoken**: the take's "Enter our code Youngclippers and you're straight in with us." is cut out; after "First time?" the code 12345678 is typed on screen in silence (cues: `c.keys` at an even pace when there is no v03b). No web-link line in the take → the web montage is left out (cues / film.js skip it when w01 is absent).
- **Copy:** every screen in the app's own English (bsaas-app `src/i18n/locales/en`, push copy.ts for the reminder); board-only demo text translated plainly; prices stay KM. `Z.i18n` + `translateDom` in film.js; the Bosnian versions are unchanged (lang only on shops that set it).
- **Measured:** film 27.8 s; mix −14.2 LUFS, peak −1.3 dBFS; voice over music 10.7–14.3 dB; the Book stripe lands on the spoken "Book" (v04 gap 2.85). `check`: 0 errors. Speech-to-text of the final: the code line is not in it.
- **Not verified:** not listened to by a person; the 2.8 s silent stretch (typing + "Is this your shop?" + Join) before "On Home…" is the weakest part.
- **Final:** `renders/kako-radi-youngclippers-final.mp4` → `video/Chairo x Young Clippers.mp4`

## Round 21 · 2026-12-08 · Young Clippers: "Enter our code" kept, English names
- **Voice (the user):** keep the sentence, cut only the spoken code: "Enter our code" (take 8.70–9.47) · pause, the code 12345678 is typed in it (8 keys, 9.30–10.10) · "and you're straight in with us." (10.33–11.76). The cut at 9.47 sits after the "d" of "code"; speech-to-text of clips cut at 9.42–9.57 hears no "Young". v04 gap 0.3 (Book stripe on "Book").
- **Names (the user: "everything English"):** Kenan → Jake, Mirza → Ryan in every app text node (`Z.names`, film.js translateDom) + the reminder. Prices still KM.
- **Measured:** 28.6 s; −14.0 LUFS, peak −1.5 dBFS; `check` 0 errors; transcript of the final: "…First time? Enter our code, and you're straight in with us. On Home, tap Book appointment…".
- **Not verified:** not listened to by a person (the "code" → pause seam is checked by speech-to-text and the loudness envelope only).
- **Final:** `video/Chairo x Young Clippers.mp4` (+ Downloads\Chairo videi); the round-20 renders are in renders/old/.

## Round 22 · 2026-12-08 · new take of the code line
- The user re-made "Enter our code … and you're straight in with us." without the code (snimak/en/code.mp3), cut at its own pause; the code is typed in the pause. Film 29.5 s. Not listened to by a person.

## Round 23 · 2026-12-08 · code YOUNGSCUTS (spoken), own link
- Code YOUNGSCUTS; the user's take "Enter our code Youngscuts and you're straight in with us." (snimak/en/code2.mp3), typed on the spoken word. End card link = shops.youngclippers.url "chairo.app/en/book/youngsclipers" (as the user wrote it). Film 29.0 s. Not listened to by a person.

## 2026-12-09 — Babakartell → Babacartell
The user: K → C, "Cartell" with two L. Shop id/name/code now babacartell / Babacartell / BABACARTELL (sign, messenger, typed code, mirror card, join sheet, web URL, end card all checked in frames). Voice take unchanged (Sara says "Baba Kartel" — sounds the same). Delivered video/Chairo x Babacartell.mp4 + Downloads\Chairo videi; the old Babakartell copies were removed there (render kept in renders/).

## 2026-12-09 — four new shops (Sara, [playful] only)
Cut by Andrija (CUTBYANDRIJA), Svjetlost Barbershop (MIKI), Ali Fades (ALIFADES), Harun Cutz (HARUNCUTZ). Takes: Downloads ElevenLabs_2026-12-09T10_42_13…10_45_17 → snimak/sara/y<mmss> (Parakeet words, each take checked against its line). Frames checked: sign, messenger, typed code, mirror card, join sheet, web URL, end card. 35.9–36.4 s. Delivered to video/ + Downloads\Chairo videi.

## 2026-12-09 — language in the booking link (Slovenian)
- The user: the Slovenian films must show /sl in the link, and the prefix must follow the film's language.
- New `Z.bookUrl()` (config.js): chairo.app/sl/book/<code> (sl), chairo.app/en/book/<code> (en), chairo.app/book/<code> (bs, no prefix); a shop's own `url` still wins.
  Used by the typed URL in the web beat (cues urlKeys + lib/film.js) and the end card.
- Re-rendered inas_sl + alifades_sl → video/Chairo x Inas (SLO).mp4, Chairo x Ali Fades (SLO).mp4 (old ones in video/old/). Checked: build + check 0 errors; snapshots of the typed URL and end card; end frame of the Inas final.
- NOT verified: that chairo.app/sl/... loads. The local bsaas-landing (2026-11-29) has only the bs + en locales.

## 2026-12-09 — new shop Hrca (HRCA, Bosnian, Sara)
Takes: Downloads ElevenLabs_2026-12-09T18_42_29 (v02) / 18_42_49 (v03b) → snimak/sara/z4229 / z4249. Parakeet heard "…хърца…Cejro" / "Unesi naš kod hrca i odmah si kod nas", so the .json files hold the script's words at Parakeet's times.
Frames checked: sign, messenger, mirror card, Početna, end card (chairo.app/book/hrca). Delivered to video/ + Downloads\Chairo videi.
