# Chairo — "Koliko je fade?" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 4 · 2026-11-29 · renders/v5-final.mp4

**Your notes:** "Uz svaku uslugu" at ~0:11: the white highlight is too much; it should be like before, a white span passing left → right just to point at it, not a full held highlight (looked bad).

**Changed:** the home-card band is back to a light 170 px pass, left → right in 0.8 s, clipped to the card radius (no held solid band). Nothing else touched.

**Built / measured:** 28.96 s · −14.0 LUFS · −1.4 dBTP · check 0 errors.

## Round 3 · 2026-11-29 · owner notes on renders/v3.mp4

**Your notes:**
- CTA end: floating pills of people who sent us a message, like before (poziv/komentar stream).
- Music is boring.
- Video still arrives as a stretched square in Telegram (bot sends no width/height; fixed in the bot's telegram_io.py, needs a bot restart).
- Sweat drops, hair etc. must move with the head, never stay fixed on screen.
- Highlights over in-app buttons too sharp: at 0:10 a rectangle band on a rounded button.
- "Fade + brada" name not centred in its pill.
- Gap before and after "Ti samo šišaš" weirdly long.
- Still feels like something is missing / off (maybe the voice).

**Changed:** (v4 → `renders/v4.mp4`, delivery `renders/v4-final.mp4`, 28.97 s)
- CTA: the komentar/poziv stream is back. 24 small pills (avatar + handle + "FRIZER") float up through the whole frame from the send to the logo, at different depths, drifting sideways, behind the big FRIZER. A pill crossing the copy block drops to 18 % while it is behind the words. They clear as the chair draws. The brand close moved ≈ 1.7 s later so the pills get ≈ 2 s on their own.
- Music (`tools/build.mjs`): a real arrangement at 108 BPM in F instead of one loop. There is a 2-bar pluck hook (marimba + saw pick), a pumping bass, off-beat stabs, toms, a crash and open hats. Bar map below.
- Head-parenting: Kenan's sweat drop now lives inside `#kn-head`, with the hair, brows, eyes, mouth and neck. The head shake carries all of them. Mirza's head doesn't move, only his eyes.
- Highlight bands: each band lives in a rounded host (`overflow: hidden` + radius; rows with no radius of their own get 16 px). Top and bottom are feathered with a mask and the ends with the gradient. "Usluge i cijene" (the 0:10 one) is clipped to its card's 22 px radius. The Raspored price pulse now grows leftwards (origin right) so it stays inside its rounded row.
- "Fade + brada": the name + "45 min" block and the "20 KM" price are optically centred on the card's centre line (cap top → sub-line baseline).
- Gaps: v04 → v05 is 1.72 s (was 2.3), filled by the whip back, "Novi termin" and the pull-back. v05 → v06 is 0.46 s (was 1.2). The CTA starts 0.3 s after "šišaš." "šišaš" lands on beat 31 (17.225 s = 31.00 beats).
- Hook: Kenan's tired "Petnaest." (stand-in Goran −8 %, −14 Hz) at 4.35 s gets a mustard bubble over his reflection. His head holds still and his mouth moves on the syllables, with a half-blink. q8 "Koliko je fade?" asks again 0.2 s before he finishes, then q9 and q10 pile on. The last three DMs land with them. The client voices before him are tighter (1.62 → 3.3 s). Narrator stand-in livelier: Vesna +14 %, +3 Hz.

**Built / measured:**
- 28.97 s · −14.0 LUFS · true peak −1.4 dBTP · `npm run check` 0 errors. Warnings: lock-screen DM cards and Raspored rows in the bottom safe zone; "Cijena za bradu?" / "Koliko je fade?!" bubbles 0.67 / 0.37 s (they are pile-up texture).
- 1080×1920 H.264 + AAC 48 kHz stereo, 16.8 MB, moov first. v4 was rendered from the current files (hyperframes render revision = the current hashes of config.js, film.js, timing.js, index.html and mix.wav).
- Frame-diff audit over 869 frames: 0 one-frame flashes, 0 near-black frames. The big frame-to-frame changes are all continuous moves: release 6.10, push 7.5–8.0, whip 10.1–10.6, punch-out 12.2–12.4, whip back 15.1–15.3, notification 15.5, pull-back 16.8–17.1, CTA 18.5.
- Contact sheet of the hook at 8 fps (2.5–6.5 s, mirror crop): the sweat drop, hair and brows move with the shaking head; the head is still during "Petnaest.".
- Full-res crops of every band (answers 8.4 / 8.95, "Usluge i cijene" 11.0 / 11.6, Fade + brada 13.35, Zakazano 14.75, Novi termin 15.95): every band is inside its element's radius, with no hard corners.
- Music bar map (108 BPM, beat 0.556 s, bar 2.22 s):

  | Section | Beats | Time | What plays |
  |---|---|---|---|
  | H · hook / pile-up | 0–10 | 0–6.11 s | Dm–Bb–A, kick 1+3 → four on the floor from beat 4, light claps, 16th shaker, pumping bass, stabs whose filter opens across the hook, the motif teased low, snare build (8ths → 16ths) into the release |
  | K · break | 11–12 | 6.11–7.22 s | "Deseti put danas.": drums out, Bb pad + held bass + 8th shaker, C–E pickup |
  | G · groove | 13–29 | 7.22–16.67 s | Drops on the push: F–Dm–Bb–C, four on the floor, claps, open hats, bass riff, hook lead. Tom fills 9.6–10.15 (whip in) and 14.7–15.26 (whip back). Snare roll on beats 28–29 into the payoff |
  | P · payoff | 30–32 | 16.67–18.33 s | Crash, lead doubled an octave up, keys, snare under the claps, busier bass |
  | C · CTA | 33–45 | 18.33–25.56 s | Crash; same size plus bells answering the hook |
  | E · end | 46+ | 25.56 s → end | Resolves on F: kick + crash, marimba roll, bells with the logo, pad + bass to the end |

- Music stem (after the voice duck), integrated per section: H −25.2 · K −33.1 · G −28.3 / −25.7 / −21.1 (under v03/v04 it sits at −30…−33 momentary, −21…−23 between lines) · P −22.2 (loudest groove, ducked only −4 dB) · C −23.4 (−18…−20 after v07 ends) · E −22.7 LUFS. It never drops to silence at a cut: the lowest momentary reading after 0.5 s is −35 LUFS, in the break and under v07.
- Full mix per section: H −12.3 · K −12.3 · G −15.1 · P −12.4 · C −14.1 · E −17.9 LUFS.

**Not verified:** sound is measured, not heard: whether the pluck hook is catchy rather than busy under the pile-up; whether "Petnaest." (a stand-in Goran pitched down) reads as Kenan, tired, and is audible over q7 / q8; the livelier Vesna; the tom fills against the whip whooshes. The pills' 18 % step-back behind the copy was seen on two stills, not frame by frame.

**Weakest shot:** the break (6.1–7.2): the music stem falls to −33…−35 LUFS under "Deseti put danas.". That is meant, but the music could read as dropping out right after the loudest moment. The CTA groove under v06/v07 also sits low (−28…−31, −11 dB duck), so the "biggest lift" in the CTA is only clearly heard once v07 ends (23.1 s).

## Round 2 · v3 (critic pass) · 2026-11-29 · renders/v3.mp4

**Input:** four critics on v2 (`handoffs/critique-v2.md`: design, readability, pacing, brand-sound).

**Changed:**
- Selling point reads: whip lands on the client's home, the phone punches in ×3.1 on "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM" (row centred, sub-line ≈ 24–25 px at 720p), a full-row band held 1.3 s. v03 is split: "U Chairu je cijena već tu." (Raspored answers) / "Uz svaku uslugu." (lands on the punch-in). Service step shows only the picked "Fade + brada · 20 KM" card.
- Answers: only four bubbles land (Adnan 15, Mirza 20, Senad 12, Dino 20) one at a time on 8th notes; the other six dissolve during the push; the four park small at the left edge (off the prices) while the phone pushes in; never below 40 %; price pulse ×1.95; Raspored clean ≈ 0.8 s before the whip. Fixed a v2 bug: "Adnan" landed on Mirza's price (target lookup now starts from the name).
- Release: on the beat (5.56); all bubbles dim to 42 % / 0.86; client voices + clipper hard-cut (60 ms); v02 +2 dB; big cream "Deseti put danas." caption in its own spot.
- Payoff: Kenan lowers the phone out of frame on the pull-back (no black slab); slow push toward his smile + Mirza; clipper pass on "šišaš"; big cream caption on the cape held to the CTA; music lift lands on the pull-back (beat) and is ducked only −4 dB under the line.
- "Novi termin": the camera pushes onto the banner (≈ 80 % width), then pulls back.
- Ghosting: solid DM cards (no Raspored showing through on the unlock), the lock clock fades as it slides, picker neighbour rows hidden, kicker leaves before the DM thread rises, no shop showing under the kicker.
- CTA: chair mark above "Besplatno"; DM thread 980 px wide (64 px header, 72 px composer, 120 px solid yellow sent bubble); salon cards full opacity, bigger, popping into a band y 1300–1710 (nothing clipped), "Brko Barber"/"kenan.cuts" removed (Kenan's own salon). Brand: the chair starts drawing while the cards are still up — no black frames (blackdetect-style scan: 0 near-black frames).
- Mirror: the reflection now has the raised clipper arm going behind Mirza's head (his phone hand is below the mirror's visible area); glare moved off his face; stronger frown.
- Hook: hero bubble + one DM on screen at frame 0; q1 and q2 heard alone, then ≤ 4 voices at once; no pops on the voices; haptic on every 2nd DM only; music duck −5 dB under the clients.
- Clock 12:10 (matches "SAD" at 12:00 and "Prvi slobodan: danas u 15:30").
- Tooling (`tools/build.mjs`): per-line `duck` (dB) and `cutAt` (cue), sfxLists jitter (5th field).

**Built / measured:**
- 28.76 s · −14.1 LUFS · true peak −1.5 dBTP · `npm run check` 0 errors (warnings: lock-screen DM cards in the bottom safe zone during the hook; "Koliko je fade?!" bubble 0.86 s; chip 1.2 s on screen)
- 1080×1920 H.264 + AAC 48 kHz stereo, 15.8 MB, moov first; frame-diff audit over 863 frames: 0 one-frame flashes, 0 near-black frames
- music stem momentary: hook −23…−26 LUFS (v2 −28…−33); under "Ti samo šišaš." −18…−22 (v2 −26); v02 −16 vs pile-up peak −15 (v2 4 dB under)

**Not fixed (and why):**
- Barber-side price screen ("Šta ti radiš i tvoje cijene"): the answers still land in Raspored rows; rebuilding the landing on the profile-edit screen is a bigger change — next round if the owner agrees it reads as "his schedule".
- No v03 caption: the only places for it are on/over the phone during the app flow (banned); the punch-in + band carries it sound-off, the end card repeats it.
- No camera push on the Raspored price column (would break "full phone with margin"); readability comes from the ×1.95 pulse instead. The client punch-in and the "Novi termin" push do crop the phone on purpose (active row at the frame centre).
- Music is not hard-cut to silence at the release (memory: never drop music at a cut); the release is carried by cutting the voices + clipper and the louder narrator.
- No riser into the release, no "Dino walks in" beat. Length 28.8 s, a bit under the 30–34 s target: cut dead time rather than pad.

**Not verified:** sound is measured, not heard: intelligibility of q1/q2 and the denser pile-up, the 60 ms client cut at the release, the jittered answer pops.

**Weakest shot:** the CTA kicker (19.7–21.2): chair mark + "Besplatno / za tvoj salon" alone on the dark ground for ≈ 1.4 s while v06 plays.

## Round 1 · 2026-11-29 · renders/v1.mp4

**Your notes** (timestamp + what you felt, in your own words; "feels slow at 0:07" is perfect):
- "Aspect ratio a cube": the file is 1080x1920 9:16 (ffprobe, moov first, same as poziv). Telegram's inline preview showed it square.
- Hook: "Koliko je fade? Koliko je brada?" + other services must OVERLAP each other a bit (several voices), urgency + stress.
- CTA: send FRIZER to our DMs and get it free.
- Feels bland, maybe too short, slow paced. Something is missing.

**Changed:** (v2 → `renders/v2.mp4`, 30.1 s)
- Hook: ten client voices talk over each other (edge-tts: Goran, Srećko, Nicholas, Gabrijela, Sophie + pitch/rate variants; starts 0.8 → 0.25 s apart, 0.3–0.6 s+ overlaps, panned L/R, vol 0.85–0.92). Each spoken question pops its own bubble on the voice (hero "Koliko je fade?" first). DMs ("Koliko je fade?", "Brate, koliko brada?"…) stack on Kenan's lock screen and the phone buzzes. Camera pushes in and shakes harder with the pile-up; the narrator's "Deseti put danas." is the hard release (shake stops in 0.32 s).
- Kenan's face is now visible: his reflection in the arch mirror (we stand where he stands). Neutral → frown, brows down, squint, sweat drop, head shake → long blink on the release → smile on "Ti samo šišaš.".
- Push into Kenan's phone: the DM lock slides up into Raspored and every question bubble flies into its real price and pops (Adnan Fade 15 KM, Mirza Fade + brada 20 KM, Senad Klasično 12 KM, Dino Fade + brada 20 KM), one pop sound per landing, white band on each answered row.
- Fix 4: client screens are no longer on Kenan's phone. Whip-pan to the CLIENT's own phone (another room, right hand, darker skin, denim sleeve, terracotta case): home "Usluge i cijene · Šišanje od 12 KM · brada od 8 KM" → service step Fade + brada 20 KM ("vidi") → Nastavi ("zakaže") → "Zakazano" ("dođe") → whip back to Kenan's lock screen: "Novi termin / Dino: Fade + brada, pet 9.10. u 17:30" (matches the booking: Dino, Fade + brada, petak 9. oktobar 17:30).
- Before/after: shop calm, no bubbles, phone asleep, Kenan smiling; the music goes to the full CTA groove on "Ti samo šišaš." (`music.bigAtRowIn`).
- CTA: comment pill replaced by a generic DM thread ("Chairo" header, "Poruka…" composer): FRIZER typed and sent → yellow sent bubble + "Poslano" → big FRIZER with "Pošalji nam" / "u DM" + yellow "besplatno za tvoj salon" chip → logo draw last. VO: "Hoćeš li je za svoj salon?" / "Pošalji nam FRIZER u DM i dobij je besplatno!".
- Tooling: `tools/build.mjs` places a line at `at` (absolute) or with a negative `gap` (overlap), mixes per-line `pan` / `vol`; `tools/tts.py` takes an optional pitch (voice `pitch`). Hook box removed (the bubbles carry the words).

**Built / measured** (filled in by Claude after each build):
- 30.12 s · −14.1 LUFS · true peak −1.1 dBTP (final file) · `npm run check`: 0 errors (warnings: lock-screen DM cards low in the frame during the hook sit in the platform bottom safe zone; "Poslano" 0.2 s line_unread — it stays on screen, the check only sees its fade)
- render: 1080×1920 H.264 + AAC 48 kHz stereo, 16.1 MB, moov at the start (+faststart)
- frame-diff audit over all 904 frames: 0 one-frame flashes; the only big frame-to-frame changes are the push (7.7–7.9), the two whips (10.7–10.9, 15.0–15.2) and the CTA darkening (19.5–19.6), all continuous moves (strips checked by eye)
- voice: stand-ins (edge-tts) for narrator and all clients

**Not verified:** sound is measured, not heard: whether the overlapping client voices read as "stress" rather than mush (levels/pans may need a pass), the Bosnian pronunciation of Srećko/Gabrijela (hr) and Nicholas/Sophie (sr) voices, "di-em" for "DM" in the stand-in narrator, how loud the ten answer pops are in a row, and the music lift on "Ti samo šišaš.".

**Weakest shot:** the client-phone stretch (10.5–14.9): clear, but the hand is Kenan's hand mirrored and the room is plain; "dođe" is only the "Zakazano" screen — there is no shot of Dino actually walking into the shop. Next: a 1 s beat in the calm shop where Dino comes in the door (needs a door + a walking figure from `lib/people.js`).

**Edit points:** client voices/overlaps → `config.js vo[]` (`at`, `pan`, `vol`) and `voices` (rate/pitch); bubble copy + which price answers it → `config.js bubbles`; lock-screen DMs → `config.js dms` / `cues.dms`; answer timing → `cues.answers`; whip timing → `cues.whipIn` / `whipBack`; push copy → `config.js push`; shake strength → `lib/film.js hookCam`; Kenan's expressions → `lib/film.js` "Kenan's face in the mirror"; music lift → `music.bigAtRowIn` / `cues.rowIn`.
