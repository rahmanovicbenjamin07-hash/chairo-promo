# Balkanskih 5 minuta: review

## Round 1 (v1 → v2), 3 Dec 2026

### Built (v1)
- The engine comes from sest-klijenata. The shop and Kenan come from od-6-do-23 (look reference, read only).
- VO is edge-tts Vesna +15 %, v01–v11. "Ceiro" is the spoken spelling.
- 3D time-lapse, v03→gap:
  - the espresso steam stops on "ohladi" and the analog clock starts to race;
  - a crane up into a slow orbit; Kenan sits in his own barber chair with the cape over the armrest;
  - winter: snow falls, snow caps on the window bars, an overcast sky;
  - spring: blossoms;
  - summer: green and sun;
  - autumn: orange leaves fall;
  - a linear day flicker through it all;
  - the plant on the sill grows and wilts, cobwebs grow, dust floats, Kenan's head droops into sleep;
  - a cut to his sleeping face, his phone pings on the trolley, his eyes open.
- Phones:
  - frame-0 chat;
  - the reply under the date chip "3. decembar 2026.";
  - the client lock screen at 15:00 with the "Termin uskoro" push;
  - Raspored → drawer → "Označi nedolazak" (NEDOLAZAK pill, 1→2, "Poništi nedolazak");
  - client Home with "Još jedan nedolazak";
  - a share sheet → chat → Amar replies "Evo me za 5 minuta 🏃". This loops back into frame 0.
- Brand turn at v07: logo + "Chairo" + the "Besplatno" pill, all at once, over the present-day shop where Kenan is cutting.
- Synth music, style "seasons": a warm EP slows to 55 % with a detune wobble through the lapse; a low wobble for the face shot; a riser and drop at the turn; a bouncy pizz/marimba after.

### Measurements
| | v1 | v2 |
|---|---|---|
| length | 29.41 s (883 frames @30) | 29.41 s |
| loudness (final) | −14.1 LUFS, −2.2 dBTP | −14.1 LUFS, −2.2 dBTP |
| `npm run check` | 0 errors | 0 errors |
| black frames (blackdetect d=0.03, th=0.08) | none | none |
| loop, frame 0 vs last (SSIM All) | 0.941 | 0.941 |
| VO over music | 16.6–22.6 dB | same mix |

### Fixed in v2
1. **A dark translucent square over Kenan's knee, 6.0–6.75 s.** GTAO drew the steam sprites with zero opacity once it was switched back on after the cup shot. The steam sprites are now hidden when their opacity is ~0.
2. **The phone ghosted over Kenan at ~3.0 s.** It faded out while it was still big over the shop. Now it drops fully out of frame (y +1900 in 0.5 s) and only cuts its opacity in the last 0.06 s.

Checked on stills at 2.8, 2.95, 3.1 and 5.6–6.75 before the render.

### Not heard / not checked by ear
- None of the audio was heard. Levels come from the meters (ebur128, VO-over-music) only.
- Not judged by ear:
  - whether the detuned slow-down reads as "time dragging" or just sounds wrong;
  - whether the turn drop lands on "Sa Ceirom";
  - Vesna's stress on "iskrslo" and on "Ceirom".

### Weakest shots
- **0–2.5 s.** A static chat hold. It has the ping, the stripe and a small drift, but it is still the quietest part of the film at the moment that matters most for retention.
- **The cup close-up (4.3–5.7 s).** The highlights on the white cup are close to blown out, and the steam is subtle on the bright slats.
- **The crane start (5.7–5.9 s).** The camera brushes past Kenan's shoulder and the cape on its way up from the cup. It is a fast, close pass that looks clumsy on a still; it may read fine in motion.
- **Cobwebs and dust.** They exist, but they barely read at 1080×1920 in the orbit framing.
- **The CTA share sheet.** The "Pošalji" button turns from grey to white after Amar is ticked. That is correct, but it is small.

### Decisions
- Kenan waits standing (v02), then sits in **his own barber chair**, reusing the approved od-6 sit pose. There is no bench.
- The CTA uses a share sheet + chat (sent ✓→✓✓, typing, the reply), so nothing has to sit in the bottom 1520+ zone. The chat scroll puts Amar's reply where frame 0's bubble is.
- The client's cut after the turn happens behind the blur under the brand card.
- No ElevenLabs prompt sheet yet. It comes after the video is approved.

## Round 2 (v2 → v3), 3 Dec 2026: the coordinator's 4 fps audit of v2

### Fixed in v3
1. **The hook (0–2.5 s).** Frame 0 is now pushed into the chat: the phone is at 2.95× (it was 2.05×), "Evo me za 5 minuta 🏃" is centred at y 960, and "Čekam te u 17h 👍" sits above it.
   - The bubble text is a 50 px font with a 68 px line; each bubble is ~120 px tall.
   - It cannot go bigger without breaking the safe zone. The text of "Čekam te" has to end before x 900, because it sits at y 650–1600 where the TikTok/IG buttons are. At 2.95× it ends at x ≈ 906, and its timestamp runs off the right edge.
   - A slow 3 % push follows. On "čekaš" (`zoomOut` → `pull`) the camera pulls back to the whole phone, then the phone drops away.
   - The last frame pushes back into exactly the same framing on Amar's reply, so the loop holds.
2. **Kenan's waiting pose.**
   - **Arms:** crossed (bent elbows, hands at the other arm's biceps), with the cape lying over the crossed arms. As he dozes off the arms slacken into his lap, elbows still bent and the hands on his belly, and his head droops.
   - **Foot:** his right foot taps, a heel pivot at ~2.2 Hz, until he falls asleep.
   - **Crane:** the 5.75 s shoulder pass is gone. It is now a hard cut from the cup to a clean two-shot, with a small rise off the cut and then a slow dolly-in.
3. **The time-lapse framing.** It uses a new camera (`config.lapseCam`). The big window is on the left with the clock above it, and Kenan sits in his chair on the right. Winter has snow caps and the pile on the sill, spring pink blossom, summer a dense green crown with the sun, and autumn orange leaves falling.
   - Twice as many leaves and blossoms.
   - Bigger, brighter dust motes.
   - The window-corner cobweb is in frame.
4. **The espresso.**
   - **Angle:** slightly top-down (29°), so the dark espresso and the crema read: a radial crema texture with a latte swirl.
   - **Cup:** an open cup with an inner wall and a rim, in an off-white glaze that no longer blows out.
   - **Steam:** crisp, camera-facing wisps. They thin out and stop on "ohladi".
5. **Brand handovers.**
   - **Into the card:** the chat phone flies past the camera (4.2×, darkened) and is cut at `turn − 0.02`. The brand appears all at once at `turn` (a `tl.set`, no fade).
   - **Out of the card:** the card flies past the camera and is gone at `unturn`. Only then does the lock screen come in (`lockIn = push − 0.5`, `unturn = lockIn − 0.02`).
6. **The client's Home.**
   - **Salon name:** "Kenan Barber".
   - **Hero card:** the skeleton is replaced by the real lastVisit HeroCard from `screens/home.tsx` + `home.ts`: a drawn portrait of Kenan, the pill "Prošli put prije 34 dana", "Vrijeme je za šišanje?", "Šišanje · Kenan". The button is "Zakaži ponovo" (`bookings.list.bookAgain`).
   - **Warning card:** "Još jedan nedolazak" pops in (back.out 2.2 from 0.85), the camera pushes into it (2.85×, centred at y 900), and it holds until the share pan.
7. **The lock screen.** It now comes in from depth and settles in 0.55 s, right as the push lands on "dobije". There is no idle hold.

### Render note
v3 failed twice with HyperFrames' default settings: "window.__hf not ready after 45000ms" and a calibration `Runtime.evaluate` timeout.
- **Found:** the first seek into some sections compiled new shader programs for 4–10 s (the first present-day frame took 8–10 s, the first cup frame 4 s).
- **Fix in the scene:**
  - the cup now reuses the ceramic program;
  - the crema uses a standard material;
  - `lib/shop3d.js` warms every program up at load (`renderAt` at four cue times).
  - QA seeks are back to 0.25–0.9 s.
- **Still failing:** the calibration still timed out with the defaults.
- **How v3 was rendered:** `--workers 1 --low-memory-mode --player-ready-timeout 240000 --protocol-timeout 900000`, about 20 min.
- **Likely cause (unverified):** the user's own Chrome held a 3.3 GB GPU process the whole time.

### Measurements (v3)
| | v3 |
|---|---|
| length | 29.41 s (883 frames @30) |
| loudness (final) | −14.1 LUFS, −2.2 dBTP |
| `npm run check` | 0 errors |
| black frames | none |
| loop, frame 0 vs last (SSIM All) | 0.934. Both frames now use the pushed-in framing; the difference is the video bubble vs "Čekam te u 17h 👍" above the reply. |

What I looked at: the 4 fps sheets of all of v3 (snaps/audit3/sheet01–03), plus 15 fps strips for 0–3 s, 5–11 s, 14.5–17.5 s and the last 2 s.

### Still weak (v3)
- **The brand card holds 2.8 s** (14.83–17.6 s), with only a slow scale drift. This is the price of landing the lock screen right on "dobije" with no idle hold. The next fix could be a second beat inside the card, or the lock screen coming in on "Klijent" with the 15:00 clock as the picture for "dva sata prije".
- **The hook's lower half is empty chat.** The two bubbles are big and centred, but y 1100–1920 is plain beige. The safe zone caps the scale (see fix 1).
- **The crossed-arms pose reads mostly through the cape.** The cape covers the forearms, so you see a grey cloth held across the chest with the hands at either side, rather than clearly crossed forearms.
- **The time-lapse dolly ends close.** By autumn Kenan's head is at the right edge of the frame.
- Audio was still only metered, not heard.

## Round 3: v4 (orchestrator, 2026-12-03)
- Changed: the brand card held 2.8 s with only a drift. The lock screen now comes in at the start of v08 (`c.lockIn = L.s("v08") - 0.12`) and the push lands on "dva" (`c.push = max(lockIn + 0.5, L.w("v08","dva") - 0.05)`); the v08 gap went from 0.3 to 0.2. The brand card now holds 14.82–16.91 s (2.1 s).
- Measured: 29.33 s, −14.2 LUFS, −2.1 dBTP, 0 black frames, check passed. Rendered with `--workers 1 --low-memory-mode --player-ready-timeout 240000 --protocol-timeout 900000` (4.5 min this time).
- Not heard: the audio, metered only; still the Vesna stand-in.
- Weakest: the bottom half of the hook frame is plain chat background. Kenan's crossed arms read mostly through the cape.

## Round 4: v5 (2026-12-04) · video/Balkanskih 5 minuta v5.mp4
- The user liked v4 and made the ElevenLabs Sara takes (Downloads 08:23–08:26 → snimak/sara/s<mmss>.mp3, voice.provider "files",
  words by tools/sara-words.mjs). The Vesna stand-in is kept as config.voiceStandIn.
- The user changed the last line to "Označi u komentarima prijatelja koji uvijek kasni." → the CTA is now a comments screen:
  the box is tapped on "Označi" (the keyboard comes up), "@" → the mention list, Amar is tapped on "prijatelja", sent on "kasni", and the comment lands on top.
  Amar replies "Evo me za 5 minuta 🏃", and the push ends with his reply bubble exactly on frame 0's bubble (checked side by side).
- Measured: 36.1 s (maxLength 36 → 37: Sara is slower than Vesna), −14.1 LUFS, −2.3 dBTP, 0 black frames, check passed.
- Not heard: the audio, metered only.

## Round 5: v6 (2026-12-04) · video/Balkanskih 5 minuta v6.mp4
- Note: the excuse came "after 3 minutes" (16:58) → now 19:55, 3 hours later, the same day: the clock + the reply time change,
  the date chips ("3. decembar 2026." / "Danas") are no longer switched.
- Note: our comment landed on TOP of the comments → it now lands at the bottom, under the old ones; Amar's reply comes in under it.
  The end push still puts his bubble on frame 0's bubble.
- Measured: 36.1 s, check 0 errors, 0 black frames. Not heard: the audio.

## Round 6: v7 (2026-12-04) · video/Balkanskih 5 minuta v7.mp4
- Note: "remove the web from the window" → the window-corner cobweb is removed (lib/shop3d.js WEBS); the two small webs elsewhere stay.
- Measured: 36.1 s, check 0 errors. Not heard: the audio.
