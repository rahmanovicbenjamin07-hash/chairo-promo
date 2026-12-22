# Ovo niste vi · script v1 · APPROVED by the owner 2026-12-22 (all [PREPORUKA] lines in, "A, jeste." ending, passport outro). Test clip approved, building v1. NO MUSIC (see the end)

Card: `ideas/2026-12-22/ideas.md` §1. Style and engine: `platio-na-maturi/` (2.5D drawn, people big in frame, no moving mouths, dialogue in bubbles,
funk track with short dead stops). About 46 s, 1080×1920, 30 fps. Seconds below are estimates; the voice decides the real ones.
**Real timings:** v8 is 46.9 s (new outro take, cta 43.46–46.30; all else as v7); v7 (first with ElevenLabs voices) is 47.0 s; v6 was 44.8 s. The film runs at `speed` 1.1 (`config.js`). The exact line times of every version are in `REVIEW.md`.
Feature: finding and booking a free slot. Problem it fixes: the photo is tomorrow morning and no barber answers with a free slot.

Marking: **[PREPORUKA]** = my addition to the card; the owner decides. ★ = the lines the film lives on.

## Cast in v7 (ElevenLabs eleven_v4, stability 0.5, speed 1.05)
Tarik = Martin · policajac = Jusuf · šalteruša = Sara · frizer on the phone = Dominik · bankarka = Nina · recepcioner = Luka · matičar = Davor · Lejla = Maja · Kenan = Ivan.

**Line times (v7, film seconds):** l1 0.09–1.07 · l2 1.14–2.31 · l3 2.99–3.71 · l4 3.82–7.31 · l5 7.26–8.01 · l6 8.12–9.28 · l7 10.05–10.73 · l8 11.59–12.52 · l9 13.07–13.83 · l10 13.91–14.81 · l11 15.37–17.24 · l12 17.80–19.38 · l13 21.13–22.16 · l14 22.84–24.15 · l15 24.87–25.66 · l16 25.90–26.74 · l17 26.92–28.11 · l18 28.67–29.64 · l19 29.75–32.34 · l20 33.52–35.33 · l21 35.79–36.62 · l22 37.66–38.58 · l23 38.69–39.97 · l24 40.61–41.50 · l25 42.23–43.05 · cta 43.46–46.35

## Cast in v1–v6 (free edge-tts stand-ins)
| Who | Role | Voice |
|---|---|---|
| Tarik, 20 → 30 | the man in the passport; tired of the joke, dry. Tells the flashback, so his voice runs over it (no bubble there) | hr-HR-SreckoNeural |
| Granični policajac | airport, first and last scene; slow, serious; ten years older at the end (grey hair, glasses) | bs-BA-GoranNeural, lower |
| Šalteruša | the passport counter, 2016 and 2026, the same woman; bored, never looks up | bs-BA-VesnaNeural |
| Bankarka | bank, one line | hr-HR-GabrijelaNeural |
| Recepcioner | hotel, one line, completely polite | bs-BA-GoranNeural, higher |
| Matičar | wedding, one line, kind | hr-HR-SreckoNeural, much lower |
| Lejla | the bride, then the wife; quick, dry | hr-HR-GabrijelaNeural, faster |
| Kenan, 26 | barber, Brko Barber; the established look; calm, cool | bs-BA-GoranNeural |

## The signature move: the photo does not move for ten years
**What stays still.** Tarik's passport photo: 440 × 566 px (real 35 × 45 mm shape), centred at x 540, y 1060. From the 2016 flash (12.4 s) to the
expiry (24.2 s) it does not move, scale, tilt or drift by one pixel. No idle camera. Everything else is allowed to move.

**Layout.** The photo stands on a counter, facing us. The person at the counter leans in above it on the left, Tarik stands above it on the right.
Both heads are big and higher than the photo, bubbles next to the heads (y ≥ 420), nothing important in the bottom 20 %. So every shot is a comparison:
the same awful photo, next to a Tarik who looks better every time (2018 → 2021 → 2024: hair grows out, a real cut, then a fade, beard and suit).

**How it starts.** 2016, Tarik sits in front of the camera at the counter, his head exactly where the photo will be. FLASH. On the white frame the photo's
border closes around his head: he is now the photo. The room around it is still 2016 for one more line, then it slides away and he stays behind, on paper.

**What makes each cut.** One continuous push from right to left. The seam between two places is always a real object from that place, floor to ceiling,
passing BEHIND the photo:
| from → to | the object that cuts |
|---|---|
| counter 2016 → bank 2018 | the shutter of the counter window, pulled shut |
| bank → hotel 2021 | the hotel's revolving door |
| hotel → wedding 2024 | the bar of light from the hotel copier, scanning across |
| wedding → counter 2026 | the same counter shutter, pulled open again |
Each slide is ~0.45 s, eased, and each place then holds for its line (≥ 1.4 s). The counter top changes with the place (laminate, bank stone, hotel marble,
white tablecloth), the hand that steadies the photo belongs to the place and slides away with it. The year is on something in the room
(bank calendar 2018, hotel desk calendar 2021, wedding sign 2024).

**How it ends.** At the counter in 2026 a hole punch goes through the old passport: CLICK. The photo moves for the first time in ten years: it drops out of frame.

**What the last shot repeats.** Twice:
1. The new photo is made by the same move (same chair, same flash, same border closing), and lands on the same pixels as the old one. Perfect hair, eyes shut.
2. The last scene is frame 0 again: same airport, same framing, same line. The roles moved on: the policeman is grey, Lejla is next to Tarik.

**Test clip after approval (~3 s):** flash → photo → bank → hotel, no voice, only the flash, shutter and door sounds. Pass = frame difference inside the photo is zero.

## Lines and shots
| # | s | Who | Line | Picture | Sound |
|---|---|---|---|---|---|
| 1 | 0.1–0.9 | Policajac | Ovo niste vi. | Frame 0, full light: the policeman big on the left, holding the open passport up next to Tarik's face, eyes going photo → Tarik. We only see the navy cover. Tarik, on the right, has normal hair. | music already running, airport hum |
| 2 | 1.0–2.2 | Tarik | Jesam. Nažalost. | ★ On "Nažalost" the passport turns round to us and the camera pushes in: the photo. A home-cut fringe climbing like stairs, one side gone above the ear, a bit of toilet paper on the ear. | passport flip; music stops on "Nažalost" |
| – | 2.2–2.8 | – | **PAUZA** | The photo, still. Behind it the policeman slowly looks up at Tarik. | silence |
| 3 | 2.8–3.6 | Policajac | Šta se desilo? | Honest concern, passport lowered a little. | music back |
| 4 | 3.7–7.3 | Tarik (telling) | 2016. Slikanje ujutro u osam, a nijedan frizer nema mjesta. | The bathroom slides in from the right, its door frame is the seam; a paper on the mirror: "PASOŠ · sutra 8:00". Tarik at 20, shaggy, phone on his ear, pacing, face falling. | door; ring tone |
| 5 | 6.9–7.7 | Frizer (phone) | Puno je, brate. | Overlaps the end of line 4. Bubble at the phone. Tarik looks from the phone to the scissors on the sink. | phone-filtered voice, hang-up click |
| 6 | 7.8–9.0 | Tarik 20 | Samo malo da poravnam. | ★ Big, face to the mirror (= to us), scissors at the fringe. SNIP left. He checks. Now the right is longer. SNIP right. | two real scissor snips, each with falling hair |
| 7 | 9.8–10.4 | Tarik 20 | Još malo. | SNIP. A clump lands in the sink. He freezes, only the eyes go up. | snip, music cut under the clump |
| 8 | 10.9–11.7 | Šalteruša | Gledajte ovdje. | The counter, eight in the morning. Tarik on the chair, head on the photo's exact spot. She does not look up. | music back; clock tick |
| – | 12.4 | – | *flash* | The border closes round his head. **The photo is born, and stays.** | camera shutter + flash |
| 9 | 12.6–13.5 | Tarik 20 | Koliko ovo važi? | Tarik leans in on the right, above his own photo. | – |
| 10 | 13.6–14.6 | Šalteruša | Deset godina. | ★ Flat. His face drops. The shutter comes down behind the photo: the ride starts. | music stops on "deset godina", then slams back with the shutter |
| 11 | 15.0–16.7 | Bankarka | Kolegice, dođi vidi ovo. | 2018, bank. She looks at the photo, then over her shoulder; a second head pops up behind her, hand over her mouth. Tarik looks at the ceiling. | shutter, a snorted laugh |
| 12 | 16.5–19.2 (v6) | Recepcioner | Moram kopirati. Dvaput. | ★ 2021, hotel. Perfectly serious; the copier light starts behind him. On "Dvaput." a black-and-white copy of the awful photo comes out: he drops it on the counter, against the bell. A second one comes out: eyes forward, he holds it at his chest, folds it once and slides it into his chest pocket; a white corner with the hair stays out. One small pat. Tarik's smirk goes flat on the pat. Then the light bar wipes to the wedding. The bubble comes in two parts ("Moram kopirati." / "Dvaput."), so it never covers a copy. | revolving door, copier, paper out twice, paper fold and slide, soft pat |
| 13 | 19.7–20.8 | Matičar | Jeste li sigurni? | ★ 2024, wedding. He looks at the photo for a long moment, then turns to the bride, not to Tarik. | copier sweep turns into a wedding hall murmur; murmur stops |
| – | 20.8–21.4 | – | **PAUZA** | Lejla looks at the photo. At Tarik. At the photo. | silence |
| 14 | 21.4–22.6 | Lejla | Jesam. Nažalost. | ★ **[PREPORUKA]** Tarik's own line from the opening. Then a small smile, and she takes his arm. | music back, guests laugh and clap |
| 15 | 23.2–23.9 | Šalteruša | Istekao vam je. | 2026, the same counter, the same woman. The hole punch closes on the passport. | shutter; CLICK |
| 16 | 24.0–24.7 | Tarik | Napokon! | ★ **[PREPORUKA]** The only man ever happy about an expired passport, fist in the air. The photo drops out of frame. | paper drop |
| 17 | 24.8–26.2 | Šalteruša | Slikanje sutra u osam. | His fist stays up, the smile goes. Same problem as ten years ago. | music cut under "u osam" |
| 18 | 26.5–27.5 | Lejla | Ne diraj makaze. | **[PREPORUKA]** The same bathroom, renovated. Tarik at the mirror; the scissors lie on the sink, his hand hovering. Lejla in the door takes them away. | bathroom door, music back |
| 19 | 27.6–31.6 | Tarik | Ne treba. Chairo, Kenan, fade, večeras u šest. | He lifts the phone in his hand (the proven hand rig), the bathroom readable around it. One tap per word: Chairo opens → "Kod koga ćeš?" Kenan → Fade → 18:00 → "Zakaži · 20 KM" → "Zakazano". | one tap per press, haptic on "Zakazano" |
| 20 | 31.8–33.8 | Kenan | Za pasoš? Onda nema greške. | ★ The shop, evening. Kenan finishes the fade, one last stroke, brushes the neck. The cape comes off: the best he has ever looked. | trimmer, cape |
| 21 | 34.1–34.9 | Šalteruša | Gledajte ovdje. | The chair and framing of line 8. Tarik, perfect hair, chin up, eyes wide open. | music builds |
| – | 35.0 | – | *flash* | The same move: the border closes round his head, on the same pixels. | same shutter + flash |
| – | 35.1–36.1 | – | **PAUZA** | ★ The white fades: perfect hair. Eyes shut. Tarik leans in from the right, sees it. Then he looks at her. | everything stops |
| 22 | 36.1–37.0 | Tarik | Može još jednom? | Very quiet. | silence stays |
| 23 | 37.1–38.7 | Šalteruša | Vidimo se za deset godina. | ★ Doesn't look up. The shutter closes. | shutter slam, music back |
| 24 | 39.3–40.2 | Policajac | Ovo niste vi. | ★ Frame 0 again, passport next to his face. Grey hair, glasses. Lejla next to Tarik, biting her lip. During the line the passport turns to us as in the opening (v6): the new photo, perfect hair, eyes shut. He looks at it. | airport hum, passport flip; the hum stops after the last word |
| – | 40.2–40.9 | – | **PAUZA** | **[PREPORUKA]** The passport stays open and still. The policeman looks from the photo to Tarik. Tarik says nothing. He closes his eyes: the same face as in the photo. | silence |
| 25 | 40.9–41.7 | Policajac | A, jeste. | ★ **[PREPORUKA]** Looks at the photo, at him, nods; the passport closes on its way down to the desk, stamp. Tarik keeps his eyes shut. | entry stamp THUD, music back |
| 26 | 41.9–45.0 | Tarik | Pošalji ovo nekome ko ima najgoru sliku u pasošu. | Glass blur over the scene, which keeps playing. Big: the same sentence. White label: "Uzmi Chairo besplatno · link u bio". Ends ~45.7 s. | music to the end |

Spoken (TTS) only: "Chairo" = "Čeiro", "2016." = "dvije hiljade šesnaeste". Bubbles keep the punctuation, the spoken text drops commas that make a pause.

## Truth check
- Passport: adults get 10 years; the photo is one of the biometric data taken with the application (IDDEEA/MUP KS rules), so it is taken at the counter, not in
  a photo studio, and the card's photographer became the counter clerk. No printed photo slides out: the flash makes the picture. The sources do not
  state outright that the camera is at the counter.
- In real life the clerk would retake a photo with the eyes shut. That is the joke, not a claim.
- The passport is a plain navy booklet with "PASOŠ" and no real coat of arms or page design.
- Dates: photo in December 2016, expiry in December 2026. Booking: utorak 22. decembar, 18:00; new photo on Wednesday the 23rd at 8:00.
- App: "Kod koga ćeš?" → service → time → "Zakaži · {{price}}" → "Zakazano" (bsaas-app `bookings.ts`). Port: `platio-na-maturi/lib/app-posebni.js`,
  without the "Besplatno" parts. Fade 20 KM. Check against the app's own frames before showing.

## Changed from the card
- Photographer → the counter clerk (see the truth check). She is in the film twice, so "Vidimo se za deset godina" answers her own "Deset godina."
- "Horrible haircut" = scissors and a crooked fringe, not the clipper stripe, so it does not repeat platio-na-maturi.
- The story is chronological after the flashback: opening ~2017, bank 2018, hotel 2021, wedding 2024, expiry 2026, the last scene after that.
- Without the last [PREPORUKA] (eyes shut, "A, jeste.") the film ends on line 24, exactly as on the card.

## Owner decisions after the test clip (2026-12-22): this overrides the Sound column above
- Signature move approved ("its ok go build"), with the four fixes: calendar clear of the colleague, fringe like bad scissor cuts (no pixel steps),
  hotel joke carried by the line + copier light, a real revolving-door sound.
- **NO MUSIC in this film**, outro included: only voices, sound effects and each place's own room sound. Wherever the table says "music stops", the ROOM SOUND
  cuts to silence; "music back" = the room sound returns with that beat's real sound.
- So the film never feels muted: every place has its own audible bed (airport hall, bathroom, office, bank, hotel lobby, wedding hall, barbershop), the next
  place's bed starts just before its seam arrives, every event has one clear real sound, and silence is only the short written pauses (≤ ~1 s).
