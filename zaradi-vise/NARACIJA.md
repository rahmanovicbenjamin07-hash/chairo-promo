# Zaradi više, radi manje: script (ulica style)

16 lines, one picture each. The readable copy of config.js vo[] (identical). "Chairo" is said **"Čero"**.
The proof: 140 KM for working 9 → midnight; two time leaks (calls, DMs) + two money leaks (Mirza forgets, Senad books
elsewhere) = −20 KM a day. Chairo closes all four: 160 KM a day, +540 KM a month (27 working days in Dec 2026), evenings free.

| # | Bosnian line | Picture | Bar |
|---|---|---|---|
| 1 | Radiš od devet ujutro do ponoći. | Shop builds itself, push to the clock + Kenan cutting; clock spins 9 → 24 | shop gold |
| 2 | A na kasi ti je sto četrdeset maraka. | Register close: 0 → 140,00 KM, Kenan's face drops | |
| 3 | Jer te svaki poziv prekine usred šišanja. | Counter phone rings, Kenan stops mid-cut, client rolls his eyes | call red |
| 4 | Pa na poruke odgovaraš do ponoći. | Night tint, Kenan at the dark kasa, phone: DM inbox 23:52, badge 0 → 37 | chat red |
| 5 | Mirza zaboravi termin, a ti ga čekaš pola sata. | Home: Mirza laughing at his phone → shop: empty chair, clock runs 17:00 → 17:30 | no-show red |
| 6 | Senad ti piše u ponoć, a ujutro je već kod drugog. | Night, Kenan dozes; chat: "Imaš li sutra termin?" 00:12 → morning 08:30 reply → "Kasno brate, već sam se zakazao kod drugog." | lost red |
| 7 | To je dvadeset maraka manje, svaki dan. | Calendar + register: "−20,00 KM" red, every working day of December marked red | money red |
| 8 | Pa si napravio da klijent sam zakaže, bez poziva i poruka. | Home at night: Senad books himself 00:12 — Kenan → Fade · 10 KM → Danas, only free times → 10:00 → Zakazano | call ✓, chat ✓ |
| 9 | Tebi ujutro samo stigne: „Novi termin.“ | Shop morning, Kenan cutting; lock screen 08:01, push "Novi termin · Senad: Fade, sri 9.12. u 10:00" (00:12) | lost ✓ |
| 10 | A Mirzi podsjetnik, da ne zaboravi. | Home: Mirza's lock screen 16:00 "Termin uskoro · Fade · Kenan, danas u 17:00", he gets up | no-show ✓ |
| 11 | Sad šišaš bez prekida. | Kenan cuts Mirza, counter phone dark, clock runs smoothly 12 → 19 | |
| 12 | Na kasi: sto šezdeset maraka. | Register 140 → 160,00 KM, Kenan laughs | money ✓ |
| 13 | To je preko petsto maraka više, svaki mjesec. | Calendar: red marks turn light blue one by one; register "+540,00 KM" | |
| 14 | A zatvaraš na vrijeme, i večer je tvoja. | Street in daylight: shutter down, padlock, Kenan happy on the sidewalk | shop ✓ |
| 15 | Čestitam, upravo si napravio Chairo. | Pull wide; the bar flips to the Chairo logo | Chairo |
| 16 | Napiši FRIZER u komentar i dobiješ ga besplatno. | Blurred end card (jedanaest-mirzi v5), all text at once, 28 → 27 seats | |

Comment stickers: "Do koliko sati ti radiš?" (v01–v02), "Koliko ti dnevno ode na poruke?" (v12–v13).
App truth used: client books himself (barber → service → day & time → Zakazano), only free times, price shown; barber
push "Novi termin"; client reminder push "Termin uskoro" (_template/README §6).

## v2 (2026-12-08): owner notes applied
- v02 ("A na kasi ti je sto četrdeset maraka.") removed: no made-up daily total. v03/v04 lose "Jer"/"Pa".
- v07 → "To su dva klijenta, trideset maraka manje, svaki dan." (board Fade 15 KM pulses; register −30,00 KM)
- v08 → "Sa Chairom, Senad se u ponoć sam zakaže, bez poziva i poruka." (the fix names Senad's leak)
- v10 → "A zbog Chairo obavijesti, klijenti više ne zaboravljaju termine." (owner's wording; Mirza's reminder)
- v12 → "Sad su ta dva klijenta tvoja, svaki dan." (register +30,00 KM)
- v13 → "To je preko osamsto maraka više, svaki mjesec." (27 working days × 30 KM = +810,00 KM)
- Prices: Fade 15 / Klasično 12 / Fade + brada 20 KM (board + app).

## v3 (2026-12-08): owner notes applied
- v15 → "Više zarađuješ, manje radiš. To je Chairo." (said "To je Čero"; the film's promise instead of "upravo si napravio Chairo")
- Price board: 212 → 240 px wide, rows 18 px, so "Fade + brada .. 20 KM" fits; that row is muted red (#E8736B) (config prices.hi = 2)

## v4 (2026-12-08): the hook
- NEW v00 (first line): "Svaki mjesec gubiš preko osamsto maraka. Evo gdje." Picture: the shop builds, the push lands on the
  register close with Kenan behind it; on "osamsto" the register counts 0 → "−810,00 KM" (red), December's working days fill
  red, Kenan shocked; money icon red. The whip to the clock (v01) resets register + calendar. v13 "+810" now pays the hook off.
- Lock screens: the user's swirl wallpaper is out of this film (kept for others); a matte blue wave wallpaper drawn in CSS.

## v7 (2026-12-09): the owner's voice, no music
- Voice: the owner's 3 ElevenLabs takes (Ivan - Clear Croatian Narrator) → snimak/tts/take1–3.mp3 (take1 = v00–v06,
  take2 = v07–v12, take3 = v13–v16), cut per line at the pauses → snimak/tts/vNN.mp3 + .json (word times spread by letter
  count over the speech; ElevenLabs Scribe was out of credits). config.voice = recording.
- Music removed (config.music = null): voice + SFX only. Film 46.8 s (Ivan is slower than the Goran stand-in).
- Render: renders/v8-final.mp4 → video/Zaradi više v7.mp4 + (TikTok).
