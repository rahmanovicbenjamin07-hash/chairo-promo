# Chairo — "Ponoć" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 3 · owner notes on renders/v7.mp4 (2026-12-09)

**Your notes:**
- "A mogao je zakazati sam": Mirza's fingers and hand look all wrong.
- Intro timing/tone: "Zamisli da si frizer." → right after "Ponoć je, ti i žena…" → right after, strong, disappointed / a bit angry: "a opet telefon!" (owner's wording: "a opet", not "i opet"). Three lines back to back, no gaps.
- The gaps between the phone-call lines (v03–v07) are too long: the dialogue should flow smooth and easy-going.
- "Ujutru samo vidiš": Kenan's mouth flicks weirdly; the beard disappears around the mouth for a frame (blip).
- End: put the phone in hand again (Kenan holding it in the morning), not lying on the table.

**Changed** (renders/v8.mp4, 37.23 s):
- **Mirza's hand (note 1):** redrawn from scratch as `lib/hand.js` (`PhoneHand.make`), a flat-illustration left hand in phone points.
  - ONE continuous silhouette path (forearm, heel of the palm, thenar, thumb, three fingertips), one skin tone + one shade tone, no outlines.
  - The thumb rests on the left bezel, angled up, with a rounded nail-less tip; it is the same silhouette drawn again over the phone, clipped to the thumb. It stays off the screen, so it never covers the app's left column.
  - Three tapered fingertips of different lengths (index, middle longest, ring) peek past the right edge, with a shade line under each.
  - The heel sits under the phone with the phone's contact shadow on it. The wrist goes into a ribbed hoodie cuff and sleeve.
  - Study first: `snaps/hand-study.png` (source `snaps/study/hand-study.html`, 4 iterations: balloon fingertips → tapered; a vertical blob thumb → an angled thumb; the thumb over the screen → on the bezel).
  - In the film the rig is ×1.36 (was ×1.5) and 110 px higher, so the wrist and the cuff are in frame.
- **Intro (note 2):** three lines back to back: v01 "Zamisli da si frizer." → v02a "Ponoć je, ti i žena…" → v02b "A opet telefon!" (the owner's "a opet").
  - Measured silences: 0.09 s and 0.11 s.
  - The ring starts on "A opet": a cut to his phone ringing on the nightstand (00:12, Mirza). The lamp click and the re-hook land on "telefon!". The phone shot is 0.42 s, and the call banner is in place in 0.14 s.
  - v02b uses Vesna at rate +22%, pitch −14 Hz, volume +40%, plus +2.5 dB in the mix (`line.gain`, new in build.mjs; `voice.volume`, new in tts.py).
  - Transcribed back (`tools/transcribe.mjs --free --whole`): v02a "Ponoć je, ti i žena." · v02b "A opet telefon." · v04a "Brate, jesi budan?" · v04b "Ima li šta sutra za fade?". All match word for word.
  - **The real anger/disappointment will only come with the final voice:** edge-tts can't act. TTS-PROMPTS.md has v02b: `[frustrated] [disappointed] [angry] A opet telefon!`.
- **Call gaps (note 3):** build.mjs now trims edge lines to the voice itself (first/last sample over −50 dBFS, + 0.02 s head / 0.08 s tail). Edge's word boundaries used to leave 0.3–0.4 s of hidden silence.
  - v04 is split into v04a/v04b, which removes the 0.8 s pause inside it.
  - Measured silences between the call lines: v03→v04a 0.21 · v04a→v04b 0.19 · v04b→v05 0.21 · v05→v06 0.20 · v06→v07 0.19 s. Before: 0.31 / 0.80 / 0.36 / 0.35 / 0.19.
  - Shots and subtitles follow the cues. By construction the trim can't chop a word (the cut is 80 ms after the last sample over −50 dB).
- **Kenan's mouth (note 4):** the cause was the smile group. It drew a skin-coloured ellipse over the mouth, which erased the beard round his mouth when he smiled in the morning. The yawn mouth also opened and shut during the narrator's "Ujutru samo vidiš".
  - Mouth shapes are now only drawn ON TOP of the beard. A smile swaps with the face's own lips (`#<id>-lips`, new in people.js) and never covers anything.
  - The yawn is gone: a mouth moves only on its own line.
  - Checked every 0.25 s talking frame of Kenan, Mirza and the wife (4.5–12.75 s) and the morning faces in 100% crops: the beard is whole in all of them.
- **End (note 5):** "Novi termin" and Raspored are now on the phone in Kenan's hand (his POV, the same hand component, his skin, bare forearm since he wears a t-shirt). The thumb is on the bezel.
  - Behind it is the morning bedroom from where he sits up (window and sun, the blanket over his legs), with a static 14 px blur. The wooden table is gone for these shots; the night ring shot keeps the nightstand.
  - The phone is upright and centred: ×1.44 on the lock screen and ×1.5 on Raspored, with ≈230 px margin left and right. The rows read: the names are ≈19 px at 1080. The white stripe on Mirza's 17:00 row is kept, as are the proof stripes.
  - He lifts the phone into view at lockAM. The floor shadow is off in his hand. The subtitle sits under the phone over his wrist.

**Measured:**
- check: 0 errors.
- Length 37.23 s (was 39.97).
- Mix −14.1 LUFS, true peak −1.3 dBTP.
- Rendered with `--no-browser-gpu`.
- Frame-diff scan of v8 at 30 fps: no one-frame outliers. The jumps are the planned cuts (2.60 ring, 3.00 lamp, 13.17/13.67 rewind, 17.37, 20.93, 22.43) and the planned moves.
- Frames looked at: every 0.25 s over 0–13, 13.6–17.6 (the hand) and 19.5–27.5 s (the morning; v7's 15.5–20 and 22–30 windows moved 2.2 s earlier), and every 0.5 s elsewhere. Hands and faces were also checked in 100% crops.

**Not verified:**
- Nothing was listened to. That includes how angry v02b sounds (the stand-in can only be lower, faster and louder) and whether the 0.42 s phone shot reads at speed.
- Whisper confirms the words, not the tone.

**Weakest shot:** the 0.42 s phone cut on "A opet" (2.60–3.02 s). It is short, because the ring has to start on "A opet" and the lamp land on "telefon!".
- Recommendation (not built): let the ring start on the bed (the nightstand lights and buzzes on "A opet"), and show the 00:12 / Mirza close-up after the lamp, while he reaches.
- Also still there: the empty over-the-shoulder room for ≈0.35 s at 13.7 s before Mirza's phone comes up (round 2b).

## Round 2b · 2026-12-09 · renders/v7.mp4 (39.97 s)

**Notes** (orchestrator's frame check of v6):
- (1) "U ponoć, za deset sekundi." showed over Mirza's Zakazano screen at ~19.5 s.
- (2) Mirza's hand looked crude: pill fingers, a blob thumb and palm, no sleeve.

**Changed:**
- Subtitles never start on the shot before their own. If a cut (ring, bedLit, split, mroom, bed2, morning, lockAM) comes within 0.45 s after a subtitle's start, the subtitle starts on the cut. This moves v09 to the bedroom cut and "Ponoć je." to the phone cut.
- I checked every subtitle across every cut in the v7 frames (0.5 s steps). None sits over phone UI: they are under the phone on the phone shots and on the bed in the bedroom.
- Mirza's hand is redrawn:
  - four fingers of different lengths (index highest and longest, little finger lowest and shortest), curling over the right edge in one skin tone, with knuckle creases
  - the thumb up the left edge, sized to the fingers
  - a small palm with the phone's contact shadow line on it
  - a ribbed hoodie cuff, and the sleeve going down-left out of frame
  - the phone moved 80 px up so the cuff is in frame
  - the phone's 140 px floor shadow is off in his hand: it darkened the palm
- I looked at it at 100% before rendering.

**Measured:** check 0 errors. Length 39.97 s. I looked at every 0.5 s of v7.

**Not verified:** sound unchanged since v6; still measured, not heard.

**Weakest shot:** the empty over-the-shoulder room for about 0.4 s at 16.0 s, before his phone comes up.

## Round 2 · 2026-12-09 · renders/v6.mp4 (39.97 s; v3–v5 = internal passes of this round)

**Notes:** the owner's round-1 notes (below), relayed by the coordinator, with the morning fix Claude recommended.

**Changed:**
- **Voices (gibberish):** every non-CTA line is now a Bosnian voice.

  | Speaker | Voice | Rate | Pitch | Note |
  |---|---|---|---|---|
  | NAR | bs-BA-Vesna | +14% | – | |
  | KENAN | bs-BA-Goran | +0% | −6 Hz | v06 at −6% / −3 Hz |
  | MIRZA | bs-BA-Goran | +16% | +14 Hz | |
  | ŽENA | bs-BA-Vesna | +0% | −6 Hz | |

  - Tempo is ×1.05 for all of them (it was ×1.08).
  - `tools/tts.py` and `build.mjs` now take a `pitch` and a per-line `voice` override.
  - v10 is spoken "vidiš, novi termin": the colon version came back from Whisper as "vidiš joj"; the words are unchanged.
- **Icons:** the cause was one CSS rule, `#kshot svg` / `#mroom svg { position:absolute; left:0; top:0 }`. It caught every icon inside the phones (status-bar signal and wifi, the call buttons' handsets, the push's chair icon) and pinned them to the top-left corner.
  - The rule is now scoped to `> svg`.
  - The Raspored sat inside DZ's `.scr` padding (58 px down, a blank band at the bottom). It is now a plain full-screen wrapper.
  - All screens were checked in 100% crops (call banner, Mirza's status bar, Raspored header + tab bar, push).
- **Phones:**
  - Kenan's phone is upright (rotation 0), centred, and the whole phone is in frame with even margin: ×1.55 on the lock screens, ×1.6 on Raspored. The rows read: name text ≈ 21 px at 1080.
  - The Pauza row is back.
  - The unlock is an opaque swipe-up that reveals the full Raspored. In v3 the lock screen cross-faded over it, a ghost.
- **Eyebrows:** the face's own brows are now hidden whenever the angry brows show (Kenan and the wife), and restored at the rewind.
  - The wife's long hair is drawn behind her torso now. It used to sit over her pyjamas like a bib.
- **Mirza's room:** a lived-in gaming room.
  - Navy wall, purple LED strip.
  - A wall TV playing a generic platformer: flat shapes, no text, no real IP, scrolling.
  - A console, an energy drink (no text), a rust couch, a poster, a chips bag.
  - Mirza on the couch with a headset round his neck and the controller in his other hand (button taps on "Ima").
  - The same room is used for the split and for the booking.
- **"A mogao je zakazati sam":** no floating phone.
  - We are over his shoulder: the TV still playing in front of him, the controller set aside on the couch arm.
  - The phone comes up in his LEFT hand (poziv's hand rig, hoodie sleeve): thumb on the left edge, fingers wrapping the right edge, forearm down-left.
  - Phone ×1.5, −2° hand tilt, whole phone in frame, screen readable. Same flow: Kenan → Fade → Sutra 17:00 → Zakaži → Zakazano.
- **Rewind SFX:** a DJ vinyl rewind replaces the reversed music, and the music stops dead under it.
  - Sound: "record rewind.mp3" by richienoodles, **CC0**, https://freesound.org/people/richienoodles/sounds/178555, via media-use / Openverse.
  - Trimmed to 0.27–1.63 s and ×1.3, saved as `assets/sfx/dj-rewind.wav`, gain 0.85.
  - Rewind is now 1.0 s.
- **Morning:** stretch first (23.47), the coffee as his arms come down (24.17), then his phone (24.92), the push (25.2). v10 gap 0.2 → 0.6.

**Voice check: every line transcribed back** (local Whisper medium, `tools/transcribe.mjs --free --whole`, on the ×1.05 audio):

| id | script | heard | ok |
|---|---|---|---|
| v01 | Zamisli da si frizer. | Zamisli da si frizer. | yes |
| v02 | Ponoć je. Ti i žena… i opet telefon! | Ponoć je. Ti i žena i opet telefon. | yes |
| v03 | Halo…? | Halo? | yes |
| v04 | Brate, jesi budan? Ima li šta sutra za fade? | Brate, jesi budan! Ima li šta sutra za fade? | yes |
| v05 | Reci mu da spavaš. | Reći mu da spavas. | yes (Whisper diacritics; the first take "spalaš" was regenerated) |
| v06 | Spavam, Mirza. | СПАВАМ, МИРЗА! | yes (Cyrillic output; the ×1.05 take came back "Vzpa vam" and was regenerated) |
| v07 | Dobro, u koliko onda? | Dobro, ukoliko onda. | yes |
| v08 | A mogao je zakazati sam. | a mogao je zakazati sam. | yes |
| v09 | U ponoć, za deset sekundi. A ti spavaš. | Uponoć za deset sekundi. A ti spavaš. | yes |
| v10 | Ujutru samo vidiš: novi termin. | Ujutru samo vidiš, novi termin. | yes (the "vidiš:" take came back "vidiš joj" and was regenerated) |
| v11 | Klijenti zakazuju sami. Tvoj telefon šuti. | Klijenti zakazuju sami. Tvoj telefon šuti. | yes |

**Built / measured:**
- Length 39.97 s. Mix −14.1 LUFS, true peak −1.2 dBTP. Check: 0 errors.
- Rewind window: mean −16.8 dB, peak −1.0 dB, with the music silent, so the scratch is the loudest thing there.
- Every subtitle starts inside its line.
- Frame-diff scan of v6 (30 fps): no isolated one-frame spikes. The spikes are the planned cuts (1.50, 2.87, 3.90, 15.4, 15.85, 19.6, 23.4, 24.9); the runs are the planned moves (split, shudder, phone up, unlock).
- Every 0.5 s of the render was looked at; phone screens and faces were checked in 100% crops.

**Not verified:**
- Nothing was listened to. Whisper confirms the words, not how natural Goran sounds pitched up as Mirza, or whether the DJ rewind feels right.
- Edge stand-ins are still stand-ins.

**Weakest shot:** the over-the-shoulder hand is poziv's rig as is. The thumb reads large and flat against a dark phone, and the palm under the phone is a big beige area. Fix next: a smaller thumb, a shadow line between the palm and the phone back, and a hoodie cuff over the wrist.
Next: at 16.0 s, for about 0.4 s before his phone comes up, the POV is an empty room with a lot of plain floor.

## Round 1 · 2026-12-09 · renders/v2.mp4 (v1.mp4 = the first pass, same cut; v2 fixes two subtitle positions)

**Your notes** (owner, 2026-12-09, angry: "how the hell are you failing so much"):
- Icons are all over the place (call banner, Raspored header/tab icons, status bars: misplaced/misaligned).
- The client (Mirza) talks gibberish, not an actual language.
- Phone frames are shifted and not made nicely (tilted, off-centre, cut at the edge, Raspored tiny and rotated).
- The barber (Kenan) has 2 sets of eyebrows.
- Mirza's room doesn't look casual enough: the viewer should feel his day is completely normal: a video game on a TV in the background, headphones, a different room setup.
- The rewind SFX should be a DJ mixing sound (vinyl rewind/spin-back), not the random one.
- "A mogao je zakazati sam": too much focus on a full-screen phone; show it in his hand / in the scene. Looks weird.

**Changed / built (first build, from NARACIJA.md, words unchanged):**
- The whole film is built on the poziv flat look: the bedroom (moon, phone light, lamp and sun as overlays on one drawing), Kenan
  (stalni face), his wife and Mirza (new, same style), the split call with Mirza on top, a tape rewind 00:12 → 23:59, Mirza's own
  booking (Kenan → Fade → sutra 17:00 → Zakazano), the blanket, the morning (stretch + coffee), the push, Raspored with Mirza's 17:00
  row striped, then the shared comment CTA and the logo draw.
- Internal passes (snapshots r1a–r1d) fixed:
  - Kenan's arm bent the wrong way (elbow at his chin); it is now a two-bone arm from the shoulder, elbow out on the mattress, sleeve + skin forearm.
  - The call banner covered 00:12; it now sits under the clock, the phone is smaller, and the subtitle sits under the phone.
  - The phone light read as a white blob; it is softer now.
  - "A ti spavaš." stayed up over the morning cut; the morning now waits for the line.
  - The morning Raspored lost its Pauza row, its 14:00 slot and its ticks (it is 07:31), so the 17:00 row is clear of the tab bar.
  - Both of them smile in the morning.
  - v07's subtitle was left on screen into the rewind; it now leaves as the tape starts.
  - "Klijenti zakazuju sami." sat over the lock screen; it now sits under the phone.
- Timing: tighter flow taps, rewind 0.8 s, gaps v08 0.9 / v09 2.75 / v10 0.2 to fit ≤ 40 s.

**Built / measured:**
- Length 39.92 s (v2) · mix −14.1 LUFS, true peak −1.1 dBTP · check 0 errors (warnings: the rolling rewind digits, on purpose).
- Voice: STAND-IN (edge-tts; no ElevenLabs key in `.env`). NAR bs-BA-Vesna, KENAN bs-BA-Goran, MIRZA sr-RS-Nicholas, ŽENA hr-HR-Gabrijela, all ×1.08.
- Subtitles: 12 caps, each inside its line's time (T.caps vs T.lines). The last 20 ms of every line is silent (≤ −73 dB), so no word is cut at a split.

**Not verified:**
- Sound is measured, not heard: the ring, the lamp-click music hit, the reversed-music rewind and the duck level.
- The stand-in voices: Mirza (Serbian) and the wife (Croatian) are not Bosnian voices.
- The rewind digits and the stamp were only seen in single frames and on a 2 fps strip of the render.

**Weakest shot:** the morning (23.3–25.0 s). It is short, and the stretch and the coffee hand-off happen at the same time. Fix:
give v10 more room (cut v09's gap), stretch first, then the coffee as he lowers his arms, then the cut to the phone.
Next: the rewind (15.0–15.9 s) reads as a shudder plus a clock more than "things flying back".

**Edit points:** the copy → `config.js vo` · the timing → `config.js cues` · the voices → `config.js voices` (final:
`TTS-PROMPTS.md`) · the push / Raspored copy → `config.js push`, `rasp` · the CTA close lines → `config.js cta.closeLines`.

