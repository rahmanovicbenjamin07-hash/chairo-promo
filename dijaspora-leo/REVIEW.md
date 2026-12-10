# Dijaspora stiže 2: Leo — review log

## v1 (2026-12-07)
**Brief:** Dijaspora v9 (38.6 s) got ~15k views on IG but no leads, because people didn't read it as an ad. The asks:
- same 3D world and style, new idea
- more CTAs
- say it is FREE and explain a bit more
- shorter for watch time
- Instagram only

**Idea:**
- Leo, the barber from part 1, now tells *other barbers* about his December. Opens: "Frizeru, ovo je tvoj salon kad dijaspora dođe kući."
- The problem in pictures: DM storm on the lock screen (the clock runs 09:14 → 17:49), then the door locked on the queue.
- Freeze to grey + a Chairo card with a "Besplatno" pill, on "besplatnu aplikaciju za zakazivanje".
- How it works: the Munich client opens Leo's profile → chairo.app/book/leo → service → day → time → booked.
- The payoff: 5 "Novi termin" pushes while he cuts; empty street on Sat 26 Dec; Emir walks straight in; chair.
- CTA (3 beats): "Hoćeš li je za svoj salon?" → "Napiši frizer u komentar… i dobij je besplatno!" (comment pill, big FRIZER,
  "besplatno za tvoj salon" chip, FRIZER stream) → Chairo logo close "Šišaj. Ne dopisuj se."
- "Free" appears 4 times: spoken in the turn, the turn pill, the CTA kicker + chip, and spoken in the CTA.

**Measured:**
- Film 33.93 s (part 1 was 38.6 s). Mix −14.1 LUFS, −1.6 dBTP.
- `npm run check`: 0 errors.
- Full scan every 0.5 s of v1-final: no clipping, no idle frames, copy inside the IG safe box. Only the decorative FRIZER stream reaches the edges.
- Music and SFX are fresh Epidemic downloads in assets/sfx/es/leo/. The music stops on the lock and fades at the end.

**Not heard / not verified:**
- Leo is an edge-tts stand-in (Goran, +20%). "Čeiro" pronunciation not checked by ear.
- I did not listen to the mix by ear.
- No ElevenLabs takes yet. The prompts follow only after the user approves the video.

**Weakest shot:** the lock beat (6–9 s), Leo is half hidden behind the ZATVORENO sign. Second: Emir's approach (19–20 s) is a plain walk to camera.

## v2 (2026-12-07) — user feedback on v1
**Feedback on v1:**
- It reuses a lot of part 1's shots: the opening, and everything else.
- Use the actual app, not the web link.
- Make it happier: the colours are too dark.
- Use Christmas colours (red, yellow), but no Christmas theme.

**Changes:**
- **New shots, none from part 1.**
  - Hook: inside the shop, Leo says line 1 to camera, the queue's faces pressed to the glass door behind him.
  - Lock: a crane down the red facade and the queue onto the door, the plaque flips to ZATVORENO, seen frontally.
  - App: the phone over a sunny Munich flat, kept soft.
  - Pushes: over Leo in the shop.
  - Payoff: from inside, Leo opens the door, Emir walks in from the empty sunny street.
  - End: Leo's smiling face while he finishes the cut.
  - The CTA sits over the sunny street.
  - Removed: the car dolly, the over-shoulder lock shot, the Munich POV, the web booking, the street tracking shot, the date tag and the mirror two-shot.
- **The real app.** The lib/screens.js client booking flow (app truth): "Kod koga ćeš?" Leo → Nastavi → the service wheel to Muško šišanje → Nastavi → only free times, the wheel to 10:00 → "Zakaži · 15 KM" → Zakazano. Line 5 is now "Klijent iz Minhena otvori aplikaciju, izabere mene, uslugu i slobodan termin." The web-link sticker on the door is gone.
- **Bright, red and gold.**
  - Sunny blue sky and a warm sun; no dusk.
  - Red shop front, gold sign with red letters, warm string lights only.
  - Red side walls inside, a gold mirror frame, a red cape.
  - Lock screens on a red→gold wallpaper with light banners.
  - The grey freeze is now a red wash, then the red turn card with a gold pill.
  - The CTA is on red with a cream comment pill and gold FRIZER.
  - Grade: vignette 0.28 → 0.12, saturation 1.10 → 1.22, no cold tint.
  - The window Christmas tree is removed (no Christmas props).

**Measured:** film 34.98 s. `npm run check` 0 errors. Mix −14.1 LUFS, −1.9 dBTP.
**Not heard / not verified:** the voice is still the edge-tts stand-in (Goran). I didn't listen to the mix by ear.
**Weakest shot:** the lock close-up (6.5–8.5 s). Leo behind the door glass reads pale, and the opening-hours sticker sits over his apron.

**Delivered:** renders/v3-final.mp4 (= video/Dijaspora stize 2 Leo v2.mp4). Render v3 adds a slow drift on the app's first card (12–14 s); the v2 scan showed a near-still hold there. I checked the whole v2 final every 0.5 s: no leaks, no clipping, copy inside the IG safe box.


## v3 (delivered: renders/v5-final.mp4 = video/Dijaspora stize 2 Leo v3.mp4) — user feedback on v2, point by point
- Leo: no beard (clean buzz cut, 3D + a matching "leo" app portrait).
- Faces at the glass: bodies 0.5 m back, lean 0.07, hands at the face (not on the glass), no fog; checked from the side + top: nothing crosses the glass.
- Matte: exposure 0.92, bloom 0.03 (thr 0.98), no S-curve, sat 1.06, lifted blacks (col*0.9+0.035); interior lights ×0.55, light strips 0.35,
  sign not glowing (muted gold #B8913A, dark text), day bulbs 0.12, deeper matte reds, glass opacity 0.05 / no clearcoat; flashes cream 0.4.
- Plaque at 6–8 s: readable (OTVORENO → ZATVORENO + the hours).
- Turn card: matte black ground, matte gold pill; holds 1.1 s (the app comes in on "aplikaciju"), then Emir in Munich (3D, sharp) before the phone.
- Pace: voice +30 %, gaps tightened, app flow + door beat retimed → 24.8 s (was 35.0).
- Phones centred at x 540, scale ≤ 1.8.
- Walking: Leo + Emir leg cycles follow the distance walked (stride 1.1–1.2 m), Emir's walk 1.7 m (was 3.2), no sliding.
- Ending: shared lib/cta.js removed; Leo v09 "Napiši frizer u komentar i dobij je besplatno." + matte comment bar typing FRIZER → big FRIZER +
  "Chairo · besplatno za tvoj salon" chip; CTA start → end = 2.85 s. No red.
- Measured: 24.80 s, −14.0 LUFS, −1.4 dBTP; check 0 errors; final scanned every 0.5 s.
- Render note: the 3D build now takes ~47 s → render with --player-ready-timeout=180000.
- Not verified: the edge-tts stand-in voice only (final ElevenLabs after approval); Emir's phone lies flat on his palm in Munich (reads as
  "looking at his phone"). Weakest shot: 18–19 s, Leo's back fills the door frame as he walks to open it.

## v4 (delivered: renders/v6-final.mp4 = video/Dijaspora stize 2 Leo v4.mp4) — user feedback on v3
- Mouths: the smile line + the open mouth were drawn together, and Leo's mouth flapped on a timer in the chair. Now one shape at a time
  (people3d faceSet), and lipsync follows the voice loudness per frame (tools/mouth.mjs → lib/mouth-env.js, run by npm run build).
  Leo says v08 + v09 on camera in the chair.
- Door glass: 2 men only, standing (no lean), hands cupped beside the eyes, off the glass.
- The Chairo chair mark printed on Leo's apron (people3d o.apronLogo, a canvas texture drawn from #logo-src).
- Lock screens: the user's wallpaper (assets/img/lock-wall.jpg, from Downloads/download.jpg) with a dark top for the clock, full battery,
  flashlight + camera shortcuts at the bottom, green Messages icons.
- No red walls: the facade is matte charcoal tiles under the gold sign; the inside walls are warm cream plaster.
- The door: Emir opens it himself (left palm on the glass by the bar, a lean into the push); Leo is no longer at the door (his door
  swung through him). Leo steps (leg cycle) instead of sliding in the lock shot. Doorbell rings as the door opens.
- Measured: 24.8 s, −14.0 LUFS, −1.4 dBTP; check passed (warnings only); final scanned every 0.5 s.
- Not verified: lipsync watched as stills only, not in motion at full speed. Weakest: 10–11.5 s, Emir's phone flat on his palm in Munich.

## v5 (delivered: renders/v7-final.mp4 = video/Dijaspora stize 2 Leo v5.mp4) — user: the men at the door face us, better walking, better hook + decoration
- Hook decor (front wall inside): LEO'S BARBERSHOP board over the door (matte black, gold), two black pendant lamps, a doormat, a tall
  plant in a black pot, a red cap + gold scarf on the hooks; the poster now reads LEO'S · 2019 (was KEMAL · 1998 from part 1).
- Hook people: the two at the glass face the camera, one hand shading the eyes (the outer arm, the elbow away from the neighbour), the
  other in a pocket, closed mouths; two more behind them (a crowd in the doorway). Hook camera: a stronger push-in from 1.0 m with an arc.
- Walking: hip twist + side sway, a fuller arm swing (0.2), longer thigh swing + knee lift (people3d walk).
- Fixed a v3 bug: a comment had swallowed the watchers' rotation statement.
- Measured: 24.8 s, −14.0 LUFS, −1.4 dBTP; check passed; final scanned every 0.5 s.
- Weakest: 10–11.5 s, Munich (the phone flat on his palm).

## v6 (delivered: renders/v8-final.mp4 = video/Dijaspora stize 2 Leo v6.mp4) — user: big hook captions, new hook line, Munich resonance, plain colours, hands, no narrator lips
- Script: v01 "Frizeru, kad dijaspora dođe kući, telefon ti puca od poruka." v02 "Pola ih ni ne stigneš pročitati." v03 "A pola ostane ispred zaključanih vrata."
- Big captions over v01–v03 (Z.caps; cream, black outline, the key word gold; one chunk per beat, popped on the word; lower third y≈1215, x 190–890).
- Hook: Leo holds his buzzing phone, looks down, shakes his head, looks up fed up; 7 message banners pop in a stack at the top (+49/+43/+41).
- Leo never lip-syncs any more (voiceover): no mouth in the hook or the chair.
- Munich rebuilt to speak to the diaspora: a German wall calendar (MÜNCHEN · DEZEMBER 2026, the Frauenkirche towers, the 23rd circled + "KUĆI!"),
  the bus ticket MÜNCHEN → SARAJEVO, Mama + Tata's photo, a suitcase packed with gifts + coffee on a bench; Emir already in the navy puffer + red scarf
  he walks into the shop with; wide framing, slow push.
- Plain cartoon colours: one matte pass over every material (no clearcoat/sheen, roughness ≥ 0.8), off-white snow.
- Haircut restaged as a frontal mirror two-shot: Leo right behind the chair; clipper at the side of the head, the other palm on the crown; then a
  hand on the shoulder. Emir grins (no open mouth).
- Door hours vinyl removed (captions sit there).
- Measured: 24.4 s, −14.1 LUFS, −2.1 dBTP; check passed; final scanned every 0.5 s.
- Weakest: the clipper is still mostly hidden by the client's curly hair.

## v7 (renders/v9-final.mp4 = video/Dijaspora stize 2 Leo v7.mp4) — user: "implement the changes you think fit best"
- Physical hook: the film opens ON Leo's phone, held out to us and buzzing hard; three messages land on its real lock screen (the
  user's wallpaper, 09:14, the diaspora numbers, "+52 poruka"), then on "dijaspora" the camera pulls back: Leo + the crowd at the door.
  The 2D banners take over the stack after the pull-back (5 instead of 7, different senders).
- "A pola ostane ispred zaključanih vrata": over Emir's shoulder (navy puffer, red scarf, his suitcase beside him), alone at the door;
  Leo flips ZATVORENO + locks; Emir's head drops. The queue near the door is cleared. Story arc: locked out last year → books from Munich
  → walks straight in.
- Haircut: the chair shot opens from the clipper's side (the clipper readable at the side of the head), arcs round to the frontal two-shot
  as the cut finishes.
- Measured: 24.4 s, −14.1 LUFS, −2.1 dBTP; check 0 errors; final scanned every 0.5 s.
- Not done (need the user): a real barber count (social proof), real shop footage, the ElevenLabs voice.
- Weakest: the clipper is readable for ~0.5 s only (the chair beat is short).

## v8 (renders/v10-final.mp4 = video/Dijaspora stize 2 Leo v8.mp4) — user: "Remove captions"
- config.js `caps: []`: the big hook captions (v01–v03) are gone; nothing else changed (the message banners, the lock screen and the FRIZER end card stay).
- Measured: 24.4 s, −14.1 LUFS, −2.1 dBTP; check 0 errors; hook frames at 1.0/2.5/4.0/6.0/6.8 s checked: no captions.

## v9 (renders/v11-final.mp4 = video/Dijaspora stize 2 Leo v9.mp4) — user: "don't make him turn the phone, keep it always facing him" + ElevenLabs sheet
- Leo's phone faces him from the first frame (no more held out to us, then turned); he holds it at chest height like reading.
- The opening shot is now over his right shoulder onto the screen in his hand (the three messages landing on it); on "dijaspora" the camera
  cranes up over the phone/his head and down to the front wide (the aim stays on him + the phone until the camera is in front, so it never
  flies through his shoulder or the plant).
- ELEVENLABS-PROMPTS.md rewritten for this film (it was a copy of part 1's): one full-script block + 9 per-line blocks, Leo, [playful], "Ceiro".
- Checked as stills (0.1–2.8 s); the crane not watched at full speed in motion. Weakest: the move from 0.9–1.1 s is fast (a top-down pass over the phone).

## v10 (renders/v12-final.mp4 = video/Dijaspora stize 2 Leo v10.mp4) — user: the ElevenLabs script take is in Downloads
- Voice: the user's take "ElevenLabs_2026-12-08T11_14_09_Ivan - Clear Croatian Narrator…v4.mp3" (whole script, 29.1 s) → source/ivan-full.mp3,
  cut at its 8 pauses (silencedetect −40 dB) into source/ivan/v01–v09.wav; config voice { provider "files", tempo 1.12 }. Word times by
  parakeet → all 9 lines matched by position (v08 by letters); cues re-timed from the words.
- tools/build.mjs fix: "files" lines were laid out twice (the TTS fallback loop didn't skip FILES) → `else if (!FILES)`.
- Measured: 26.4 s (was 24.4), −14.1 LUFS, −2.1 dBTP; check 0 errors; frames sampled across the film.
- Not heard: the mix by ear. The transcriber heard "Ceiro" as "Cero": the user should judge the brand pronunciation.
