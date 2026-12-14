# Chairo — "Kako radi" · narration

<!-- The script, readable. config.js → vo[] (+ shops[id].voice) is the machine copy: keep them identical. -->

Spoken BY THE SHOP to its clients ("kod nas"). Film (round 10, v11, Stefan): 27.67 s, max 32 s. (Round 9 shop finals: 28.7–29.8 s, made with the old split v05.)
Round 13 (v13, Zile): + the web booking line w01 → 34.93 s, max 36 s. w01 is a free edge-tts STAND-IN until he records it (see "Re-recording a line").
No subtitles (`captions: false` in config.js; `true` brings them back).

**Voice (round 9): the user's own voice**, native Bosnian, phone recordings in `snimak/ja/`, word times by ElevenLabs Scribe in
`rNN.json` next to each file. `r01.m4a` = every shared line, in order; `r02`–`r08` = one file per shop with its two sentences.
Each line is cut out of its file at the silences between his words (`from` / `to`, seconds in the file), tempo 1.0 (his own pace).
Light clean-up only: high-pass 80 Hz, mild FFT de-noise (afftdn 8 dB), mild 2:1 compressor; each file level-matched to −19 LUFS over
the parts used, then each line ≥ 0.45 s matched on its own (±3 dB cap). (The old ElevenLabs takes in `snimak/tts/` are not used.)

| # | id | file · cut (s) | words | Scene |
|---|----|----------------|-------|-------|
| 1 | v01 | r01 0.05–3.30 | Ne moraš nas više zvati ni čekati odgovor na poruku. | the shop: the phone rings, nobody picks up → his unanswered message, "Viđeno" |
| 2 | v02 | shop file | Termine kod **{SHOP}** sad zakazuješ u aplikaciji Čairo. | turn: the chat dissolves, the phone glides out as "Chairo" builds |
| 3 | v03a | shop file | Prvi put? | the mirror with the code card |
| 4 | v03b | shop file | Unesi naš kod **{KOD}** i odmah si kod nas. | the code typed (last letter as he finishes the code) → "Je li ovo tvoj salon?" → Pridruži se → Početna |
| 5 | v04 | r01 3.54–5.36 (a lip click at 3.47 left out) | Dodirni Zakaži termin. | Početna → stripe + tap on "Zakaži termin" |
| 6–8 | v05 | r01 5.52–7.85, ONE continuous piece as he said it (round 10: no cut, no silence inside) | Odaberi frizera, uslugu i vrijeme. | 1/3 tap Kenan as "frizera" starts · 2/3 the service drum lands on "uslugu" · Nastavi → 3/3 on "vrijeme"; the day + time drums run on after the sentence |
| 9 | v06a | r01 7.88–8.85 | I to je to. | the full sentence → tap Zakaži · 20 KM |
| 10 | v06b | r01 8.93–9.95 | Zakazano. | the check pops, the stripe runs over "Zakazano" on the word |
| 11 | v07 | r01 10.06–12.15 | Uveče prije termina stiže podsjetnik. | lock screen 18:00, "Sutra imaš termin" on "podsjetnik" |
| 12 | v08a | r01 12.25–13.08 (an inhale after it left out) | Ne stižeš? | tap the reminder → the app opens → the Termini tab |
| 13 | v08b | r01 13.38–15.12 | Pomjeri ili otkaži u terminima. | Termini: stripes on "Pomjeri" / "otkaži" |
| 13b | w01 | r10 1.20–4.42 (his re-take, round 15; r09 = round 14; the edge-tts stand-in in `snimak/stand-in/` is no longer used) | Nemaš aplikaciju? Zakaži preko našeg linka. | round 13, web booking: app switch → generic browser, empty focused address bar → `chairo.app/book/{code}` typed over "Zakaži preko našeg", "Idi" on "linka" → the booking page: Kenan → Fade + brada → pet 11 → 17:30 → "Termin je zakazan" (runs on into the 3.5 s gap before v09) |
| 14 | v09 | r01 15.465–17.08 (a lip click at 15.45 and a sound at 17.13 left out) | Vidimo se u stolici. | the shop: Mirza in Kenan's chair |
| — | end | — | — | "{shop} × Chairo", Kod salona: {code}, chairo.app/book/{code} (2.7 s, no voice) |

## Per shop (lines 2–3, `config.js → shops[id].voice`)
| shop | file | v02 | v03a | v03b | v04 gap | he says |
|------|------|-----|------|------|---------|---------|
| stefan | r02 | 2.79–6.24 | 6.70–7.37 | 7.59–10.55 | 0.55 | "Barbershop Stefan", code "Mica" |
| still | r03 | 1.34–5.31 | 5.65–6.35 | 6.49–9.47 | 0.55 | "frizerski salon Still", code "Still" |
| eman | r04 | 0.59–4.13 | 4.53–5.19 | 5.555–8.14 | 0.57 | "Barbershop Eman", code "Eman", app **"Čero"** |
| kila | r05 | 0.83–4.23 | 4.59–5.26 | 5.47–7.90 | 0.77 | "Barbershop Kila" (Scribe: "Kiva"), code "Lazar" |
| beli | r06 | 0.76–4.23 | 4.43–5.05 | 5.28–7.82 | 0.59 | "Barbershop Beli **sada**", code "Beli" |
| harun | r07 | 0.77–4.00 | 4.27–4.95 | 5.19–7.78 | 0.69 | "Barbershop Harun", code "Harun" |
| zile | r08 | 0.83–4.17 | 4.43–5.10 | 5.36–7.94 | 0.65 | "Barbershop Zile", code "Zile" |

The "put?" of every shop file is followed by an inhale; the v03a / v03b cuts leave it out. The app name: he says "Čairo" in six
files and "Čero" in r04 (his choice, kept).

## Re-recording a line
Same phone, same room, half a second of silence around it. Put it in `snimak/ja/`, transcribe it (`node tools/transcribe.mjs <file>`),
point the line's `file` / `from` / `to` at it, make `say` match what you said, `npm run build`. The picture re-times itself.
