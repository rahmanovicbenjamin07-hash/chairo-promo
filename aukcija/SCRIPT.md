# Aukcija: script (v5: v4 with the spoken ending a15 cut, the end card asks for the comment on its own; v4: the pie character
redrawn as a woman, Edina; v3 = v2 with the owner's ElevenLabs voices)

Meme shape, now told by a narrator: "Kad frizeru napišeš za subotu… a on ima još samo jedan termin:" → Kenan auctions his
last Saturday slot. The neighbourhood bids with favours; Haris offers five euros and gets laughed at. While the bidding goes
on he books the slot in Chairo in secret. Kenan's phone buzzes: "Čekaj… neko je zakazao. Da vidimo ko." The push names
Haris. Everyone books their own slot and the hall empties. 1080×1920, 30 fps, 33.9 s (v4: 33.8 s, v2: 34.2 s), flat drawn 2.5D, no captions.
v1 sources: `src-v1/`, v2: `src-v2/`, v3: `src-v3/`, v4: `src-v4/`.

## Cast and voices (v3: the owner's ElevenLabs takes, v4, tempo ×1.22; the v2 edge-tts stand-ins kept only where there is no take)

| Who | Role | Voice (v3) | v2 stand-in |
|---|---|---|---|
| Narrator | off-screen, hook only (v5: the CTA line a15 is cut) | ElevenLabs Sara (b1) | hr-HR-GabrijelaNeural |
| Kenan | the barber, auctioneer | ElevenLabs Sini (b2) | hr-HR-SreckoNeural |
| Mirza | bidder, row 1 | ElevenLabs Dominik (b4), also "Četrdeset!" + "Haris?!" | bs-BA-GoranNeural |
| Senad | bidder, row 1 | **still the stand-in** (no take): "Trideset!", "Pedeset!", "Haris?!" | bs-BA-GoranNeural +8 % / −16 Hz |
| Braco | the kum, row 2 | ElevenLabs Davor (b3), also "Sto eura!" | hr-HR-SreckoNeural |
| Tarik | car keys, row 2 | ElevenLabs Dylan (b7) | bs-BA-GoranNeural |
| Nana | handbag, row 3 | ElevenLabs Zlata (b5), also "Haris?!" | bs-BA-VesnaNeural |
| Edina | pie under a tea towel, row 3; v4: a woman in her thirties (brown shoulder-length bob, gold earrings, teal coat) to match her voice | ElevenLabs Sara, a 2nd take (b8) | hr-HR-SreckoNeural −24 Hz |
| Haris | hoodie, overgrown hair, back row | ElevenLabs Slobodan (b6) | bs-BA-GoranNeural |

## Beats (v2 build times; v3 times are in timing.js, within ±0.5 s of these)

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
| 28.4–30.8 | Kenan's lock screen, closer than v1: five more pushes stack, names in bold (Mirza 17:30, Senad 18:00, Nana 18:30, Tarik 19:00, Edina 11:00), held 0.7 s | tings |
| 30.8 | The hall empties along the rows, Haris walks past the camera fixing his hair | — |
| 31.0 | Kenan alone | a14 "Prodano. Svima." — gavel tink on the coffee cup |
| 31.7–33.9 | v5: end card at once, held 2.2 s: the chair icon on a black circle, „Napiši u komentare", **FRIZER**, pill "besplatno", a comment bubble with a gold arrow pointing down | music only (fading) + one soft pop. ~~a15 narrator: "Frizeri, napišite FRIZER."~~ cut in v5 |

## App truth

Booking flow = the real Chairo client screens (`lib/screens.js`). Barber push: title "Novi termin", body "Ime: usluga, dan
dd.mm. u hh:mm". Prices in €. The end card says nothing about a link (there is no link in the bio).

## Notes

- a11 "Ma, Haris?!": a single "Haris?!" risks the v1 problem (too short for the loudness meter). The three extra
  "Haris?!" voices are layered as clips.
- The seat in front of Haris (row 3, seat 6) is empty all film, so no cropped head shows under his phone in the focus.
