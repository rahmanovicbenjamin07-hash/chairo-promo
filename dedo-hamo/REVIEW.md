# Dedo Hamo — review

## Round 1

**Deliverables:** `video/Dedo Hamo v1.mp4` (first render) and `video/Dedo Hamo v2.mp4` (fix for the safe zone), each about 37.4 s. Voice is the edge-tts stand-in (Vesna +12%). Music is a synthesized 110 BPM groove. Final master is −14 LUFS with a true peak of −2.2 dBTP.

### What was built
| Time (s) | Line | Shot |
|---|---|---|
| 0–2.8 | v01 | The shop in blurred 3D with Kenan cutting. A TikTok "Odgovor korisniku @berber.iz.mahale" sticker sits in the safe box from frame 0. |
| 2.8–7.2 | v02 | The sticker whips past to reveal Dedo Hamo's living room in 3D: oak slats, floor lamp, red armchair. The side-table phone lights up. He turns, lifts his glasses with his right hand and looks at the phone. |
| 7.2–9.2 | v03 | Orbit dive onto the table phone. The 3D lock screen hands over to a matching 2D lock screen, then the chat "Kenan frizer" opens with Dedo's question, the message "Dedo, evo link, zakaži se sam 👍" and the link card. |
| 9.2–17.8 | v04–v06 | The link card is highlighted and tapped. The browser sheet opens on chairo.app/book/kenan and steps through Kenan, Šišanje, pet 4. at 10:00, the typed details, the code 482915, and "Termin je zakazan" with its summary. Slides use push() and there are no holds after a tap. |
| 18–20.5 | v07 | Rail pan to Kenan's lock screen (19:42) and one push: "Novi termin · Hamo: Šišanje, pet 4.12. u 10:00". |
| 20.7–24.2 | v08 | Brand turn: the logo, "Chairo" and the yellow "Besplatno" all appear at once with a burst, over a dark blur. The voice never says "besplatno". |
| 24.2–30.3 | v09–v10 | The shop at 10:00 by the wall clock. Dedo is in the chair under a petrol cape and Kenan uses clippers. Slow push-in, then a smile, a thumbs-up and a wink. |
| 30.3–33.5 | v11 | CTA messenger rises: chat list, "Edo frizer" ("Moji su stari, neće oni to"), +, attach the video, send, ✓✓. |
| 33.5–37.4 | v12 | The logo draws, then "Chairo" appears, then a TikTok-style comment pill types "Moj ima 91 😄" and sends. |

### What was checked
- `npm run check` reports 0 errors.
- QA snapshot sheets of the home shot, the dive handover, the web-booking steps (sampled at 12 points) and the morning shot.
- A 4 fps contact sheet of the whole v1 final (`snaps/audit1/`) and of v2 (`snaps/audit2/`).
- Fix from the v1 audit: in the morning shot the thumbs-up sat at about y 1600 on the left, inside TikTok's caption zone. For v2 the hand was raised and the camera target lowered, which puts it at about y 1410. Kenan's head stays below y 200.
- Earlier fixes:
  - A black frame during the rail pan.
  - Dedo's head and arm were cut off in the home shot.
  - The chat ghosting over the lock screen as it opened.
  - The music was silent (a NaN in the duck).
  - A double exposure at the dive handover.

### Weakest shots
- **Dedo's look:** his grey buzz still reads close to bald, and his limbs are long and tube-like. His seated pose in the armchair is stiff, with straight arms on the armrests.
- **Home shot:** the phone on the side table is barely in frame while it lights up. The viewer mostly learns about the phone from the dive.
- **Hold at 9.5–11.6 s:** the chat stays fairly static for about 2 s, with only drift and the card highlight, before the tap.
- **Brand-card exit at about 24.25 s:** the brand card flies past over the already sharp morning shop for one frame.

### NOT verified
- **Audio was not listened to.** Levels were checked by meter only: the voice sits about 18.6 dB over the music and the final master is −14 LUFS. SFX timing and the music feel are unheard.
- The voice is the edge-tts stand-in. The final ElevenLabs Sarah pass, with one prompt per line from NARACIJA.md, is still to do and will retime the cues.

## Round 2 (v3)

**Deliverable:** `video/Dedo Hamo v3.mp4`, 37.37 s, −14 LUFS, true peak −2.2 dBTP. The script and cue logic are unchanged. Only two cue tweaks: a new `typIn`, and `msgIn` now lands on "link".

### Fixed (coordinator's list, in order)
1. **Phones are bigger.**
   - Every 2D phone is now SC 2.05: about 800 px wide (x 140–940) and 1730 px tall, centred at y 1000 (`Z.phone` in config.js).
   - That covers the lock screen, chat, all six web-booking steps, Kenan's lock screen and the CTA messenger.
   - The coordinator asked for 860 px wide, but that would make the phone 1860 px tall, too tall for the frame. 800 px is the most that fits with only the status bar (top) and home bar (bottom) past the safe box.
   - The 3D dive now lands on the new size: HV and the target offset are derived from `Z.phone`, and the distance is interpolated in log space so the last frames before the handover match in size. The cross-fade is now 0.1 s.
2. **The idle chat is alive.**
   - The chat opens with only Dedo's question, then three typing dots bounce.
   - Kenan's message and the link card land on "link". The bubble is 304 px wide, so 👍 stays on the first line.
   - During v04 the camera pushes in on the card (rig ×1.01 → ×1.15, the card drifting toward the centre). Then the card highlight on "skidati", the tap on "klikne", and the push releases as the browser slides up.
3. **Dedo is less stiff.**
   - Both hands rest together on his lap with the elbows out, so the bend reads from the front. Knees and ankles are closer together.
   - The torso breathes (width, rise and tilt). Before the phone lights up his head makes slow turns and small nods.
   - The hair is an old man's horseshoe on the same single painted shell: grey (0x6f6d6a) round the sides and back, a bald crown and a receded front. It applies in both sets. Nose, glasses and moustache are kept.
4. **Brand turn.**
   - (a) The brand flies out from `morn − 0.38` and is hidden at `morn`, so it is fully gone before the blur starts to clear (15 fps strip 23.8–24.8 s).
   - (b) The card pushes in continuously (×1.0 → 1.07, drifting up 24 px). Behind it the blurred shop slowly pushes in and slides (×1.08, −36 px), then settles back as the morning sharpens.

### Checked
- `npm run check` reports 0 errors. There are 26 safe-zone warnings: the bigger phone's status bar and edge UI touch the platform margins, as accepted. The `#mb-word` warning is a full-width element whose text sits at x 330–750.
- 4 fps sheets of the full v3 are in `snaps/audit3/sheet-1..4.jpg`.
- 15 fps strips are in `snaps/audit3/strip-7.5-12.jpg` and `strip-23.8-24.8.jpg`.

### Still weak
- The 3D notification sits slightly lower than the 2D one for about 3 frames of the handover cross-fade (7.70 s).
- Dedo's limbs are still simple capsules. The pose reads relaxed now, but the build is cartoon-simple.
- In the CTA chat, the attached-video thumbnail in the composer tray is small, at the bottom left (about y 1650), and sits in TikTok's caption zone for about 0.8 s.
- The typing dots show for only about 0.3 s before the message lands on "link".

### NOT verified
- **Audio was still not listened to.** It is metered only: the voice sits about 18.6 dB over the music and the final master is −14 LUFS.
- The voice is still the edge-tts Vesna stand-in.
