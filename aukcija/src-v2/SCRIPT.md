# Aukcija: script (v2)

Meme shape, now told by a narrator: "Kad frizeru napišeš za subotu… a on ima još samo jedan termin:" → Kenan auctions his
last Saturday slot. The neighbourhood bids with favours; Haris offers five euros and gets laughed at. While the bidding goes
on he books the slot in Chairo in secret. Kenan's phone buzzes: "Čekaj… neko je zakazao. Da vidimo ko." The push names
Haris. Everyone books their own slot and the hall empties. 1080×1920, 30 fps, 34.2 s, flat drawn 2.5D, no captions.
v1 sources: `src-v1/`.

## Cast and voices (edge-tts stand-ins, no ElevenLabs)

| Who | Role | Voice |
|---|---|---|
| Narrator | off-screen, hook + CTA | hr-HR-GabrijelaNeural +24 % / +4 Hz |
| Kenan | the barber, auctioneer | hr-HR-SreckoNeural +12 % / −10 Hz (a10: +2 % / −12 Hz) |
| Mirza | bidder, row 1 | bs-BA-GoranNeural +14 % / +14 Hz |
| Senad | bidder, row 1 | bs-BA-GoranNeural +8 % / −16 Hz |
| Braco | the kum, row 2 | hr-HR-SreckoNeural +16 % / +30 Hz |
| Tarik | car keys, row 2 | bs-BA-GoranNeural +24 % / +2 Hz |
| Nana | handbag, row 3 | bs-BA-VesnaNeural +8 % / −10 Hz |
| Edin | pie under a tea towel, row 3 | hr-HR-SreckoNeural +10 % / −24 Hz |
| Haris | hoodie, overgrown hair, back row | bs-BA-GoranNeural −6 % / +22 Hz |

## Beats (v2 build times)

| t (s) | Picture | Sound |
|---|---|---|
| 0.0–3.7 | Haris's phone, Kenan's chat from frame 0: types "Brate, imaš šta za subotu?" on "napišeš", sends on "a on…", "kuca…" on "ima još…". Headline at once from frame 0: „KAD FRIZERU NAPIŠEŠ ZA SUBOTU… / A IMA JOŠ 1 TERMIN:" | n01 narrator: "Kad frizeru napišeš za subotu… a on ima još samo jedan termin:" |
| 3.7 | Flash + gavel slam: stage | a01 Kenan: "Subota, pet sati! Počinjemo od deset eura!" |
| 6.1–14.1 | Bidders one by one (paddles, keys, handbag, pie) | a02 "Dvadeset!", a03 "Trideset!", a04 "Ja sam ti kum!", a05 "Čuvam ti parking do Nove godine!", a06 "Ja sam te šišala kad si imao pet godina!", a07 "Mama ti šalje pitu!" |
| 14.6 | Haris, back row | a08 "Pet eura…?" — the hall laughs, camera pulls back |
| 16.2 | **FOCUS**: cut in + push on Haris, the crowd dimmed + softened around him; hunched over his phone, a sneaky glance up | bids go on far away: "Četrdeset!", "Pedeset!", "Sto eura!" |
| 16.8–19.0 | His held phone: real app, Kenan → Muško šišanje 10 € → Subota 19. decembar → 17:00 → Zakazano, no holds | taps |
| 18.9 | Kenan raises the gavel; on "dvaput" the phone on the lectern buzzes | a09 "Pita jednom… pita dvaput…" |
| 20.5 | **Music dead stop.** Kenan stares down, the gavel comes down onto the lectern | a10 Kenan: "Čekaj… neko je zakazao. Da vidimo ko." |
| 22.4 | Kenan's lock screen; the camera flies into the push: "Novi termin — **Haris:** Muško šišanje, sub 19.12. u 17:00", big | — |
| 23.8 | Wide hall: everyone in shock, eyes to the last row | a11 Braco "Ma, Haris?!" + Mirza/Nana/Senad "Haris?!" layered |
| 24.8 | Haris shrugs | a12 "Pa pisalo je slobodno u Čeiru." |
| 27.1 | Music back, everyone pulls out a phone | a13 Braco: "Čekaj… može to sam?" |
| 28.4–30.8 | Kenan's lock screen, closer than v1: five more pushes stack, names in bold (Mirza 17:30, Senad 18:00, Nana 18:30, Tarik 19:00, Edin 11:00), held 0.7 s | tings |
| 30.8 | The hall empties along the rows, Haris walks past the camera fixing his hair | — |
| 31.0 | Kenan alone | a14 "Prodano. Svima." — gavel tink on the coffee cup |
| 32.2–34.2 | End card at once: the chair icon on a black circle, **FRIZER**, pill "besplatno" | a15 narrator: "Frizeri, napišite FRIZER." |

## App truth

Booking flow = the real Chairo client screens (`lib/screens.js`). Barber push: title "Novi termin", body "Ime: usluga, dan
dd.mm. u hh:mm". Prices in €. The end card says nothing about a link (there is no link in the bio).

## Notes

- a11 "Ma, Haris?!": a single "Haris?!" risks the v1 problem (too short for the loudness meter). The three extra
  "Haris?!" voices are layered as clips.
- The seat in front of Haris (row 3, seat 6) is empty all film, so no cropped head shows under his phone in the focus.
