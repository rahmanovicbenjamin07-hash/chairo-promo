# Chairo — "Napravio si Chairo" · review log

## Round 1 · 2026-12-04 · renders/v1.mp4 (Telegram copy: renders/v1-tg.mp4)

**Your notes:**
-

**Built (v1, first build):**
- One continuous illustrated world (`lib/world.js`, all SVG/HTML): street with sky, clouds, pale towers, palms, lamp,
  road with dashes; the green "BRKO BARBER" shop (cream diamond wall, analog clock, "CIJENE" board in KM, pendant lamps,
  gold arched mirror with bulbs, barber pole, plant, green chair, checker strip, green couch); the house to its left
  (red scale roof, chimney, window with curtains, picture, floor lamp, blue tufted sofa, rug). Eight front-facing people,
  each distinct (Kenan bearded in a green apron; clients in teal, sage, orange/curly = Mirza, purple, blue, yellow, red).
- Camera = one nested transform (`#zoom` scale × `#world` focus point); framings measured from the reference frames
  (720 → ×1.5) in `lib/film.js` SH: wide street → fast push into the shop → pull/push per line → whip-pans (with blur)
  to the house and back → follow him down the street → pull-out to the wide shot.
- One-word captions from the voice letters, pop 0.55 → 1 (back.out, 0.2 s), Plus Jakarta Sans 800 130 px, white with
  a dark 8 px outline + drop, centred at y ≈ 517 (reference: 345/1280); "Chairo" in green.
- Feature bar: 7 slots, dim → gold (shop, couch, notebook) → red (couch at "smore", notebook at "Niko") → green ✓
  (phone at "telefon", time at "nema reda", timer at "traje", bell on the push); moves to the top while the phone is up.
- Chairo changes: notebook (Caveat handwriting, OFL, `assets/fonts/caveat-*`) with Mirza 17:00 · Senad 17:30 ·
  Adnan 18:00 · Edin 18:30, written line by line; each line flies off the page into a phone. Phone = dark Chairo
  client home (Brko Barber, Ćao Mirza, Kenan card "17:00", "Kenan · fade · 15 KM", "još 40 min" counting down with the
  status-bar clock, then a "Vrijeme 17:00 – 17:30 · 30 min" row). Reminder: he locks the phone, the real push lands on
  the lock screen at true iOS size (".nf" look): "Termin uskoro" / "Fade · Kenan, danas u 17:00".
- End: the sign flips to the Chairo logo on "Chairo"; white card rises (logo draws stroke by stroke, Chairo, chairo.app),
  then "Napiši FRIZER u komentar" + yellow "besplatno za tvoj salon" chip (written, not spoken).

**Measured:**
- Film 39.8 s (speech 0.08–35.87 s vs reference 0.10–35.42 s; each line placed at its reference slot `vo[].at`, long
  Bosnian lines push the next one by ≤ 0.9 s). −14.0 LUFS, true peak −1.2 dBTP. `npm run check`: 0 errors (warnings:
  one-word captions under the "readable" floor and text contrast over the sky — inherent to the reference style).
- Reference audio: −14.1 LUFS; **no continuous music bed** (silences between lines fall to −28…−59 dB, no steady
  floor); speech/edit rhythm autocorrelates at ≈ 112 BPM; its only clear non-voice event in a gap is the end-card tone
  (≈ 785/525 Hz hit + 130 Hz decay, 35.75–38.3 s). Strong "tonal blips" found by analysis are sentence-final vowels, not
  SFX. → v1: light synth groove at 112 BPM, volume 0.32; the end tone cut raw from the reference (`assets/sfx/ref/end-tone.wav`,
  35.50–38.60 s, edge fades only).
- SFX (one per beat, `config.js sfx`): pop (sign, "?" bubbles, crowd arrivals, CTA), click-soft (bar icons), whoosh-short
  (every camera push/whip), door-bell (first client), flap-light (sitting), clipper (cut), thud (couch lands), flip-b
  (notebook), pencil-draw (writing, 1.3 s), haptic (phones), sparkle (phone icon, sign flip), tick (countdown),
  notification (push). Sources: `_template/assets/sfx`, `kosa-raste/assets/sfx` (flip-b, flap-light),
  `komentar/assets/sfx` (pencil), `sletis-s-mora/assets/sfx` (door-bell), the reference (end tone).
- Stand-ins: edge-tts Goran; local Whisper heard every line correctly (minor: "klient", "CEO" for "sjeo,", "čakaju",
  "stignem u" for "stigne mu:", "čeiro" for Chairo).
- Comparison sheets reference | v1 at the same story moments: scratchpad `cmp/sheetA.jpg`, `sheetB.jpg`. Whole render
  scanned at 0.5 s + frame-diff flash check: no empty frames, no 1-frame flashes found.

**Deviations from the reference (on purpose):**
- The banner shows on the lock screen, not over the open app (app truth: no banner while the app is open).
- No queue / "line moves up" (app truth); line 10–11 show his booked time and its length instead.
- Whip-pans with blur are kept because the owner asked for the reference's moves at its speed (house rule §5 says no whips).
- End card adds the FRIZER CTA (house rule) and runs ~1.2 s longer than the reference card.

**Not verified:** sound is measured, not heard: the bed level vs the voice, the pencil and clipper lengths, the end tone
on top of the groove. Caption font is Plus Jakarta 800 (the reference looks like Montserrat ExtraBold); the reference
caption is ~5 % wider per letter.

**Weakest shot:** line 13 (31.5–33 s): Mirza walks ~1900 world px in ~1.1 s with front-facing leg swings — reads as a
slide; the reference cuts it with a blur pan. Next: add the blur on the camera follow, or cut from the house door to
the shop door. Also the phone UI is the true Chairo screen at real scale, so its text is smaller than the reference's
oversized mock UI.

**Edit points:** line timing → `config.js vo[].at / rate / tempo`; cues → `config.js cues`; camera framings →
`lib/film.js SH`; scenery and people → `lib/world.js`; copy (sign, prices, notebook, app, push, card) → `config.js`.

## Round 2 · 2026-12-04 · renders/v2.mp4 (Telegram copy: renders/v2-tg.mp4)

**Your notes (5 fixes, nothing else touched):** bar drawn over the phone (~21–23 s); push unreadable (~29.5–31 s);
caption on the notebook (~17.6–19.6 s); Mirza slides to the shop (~31.4–33.3 s); Chairo screen text too small (~21–28 s).

**Changed:**
1. **Bar vs phone:** the bar now rises to the top at `c.barUp` (= phoneUp − 0.45, during the whip to the shop) and is at
   the top before the phone starts rising; it drops back at `c.barDown` (go + 0.2) instead of while the phone falls.
   `#bar` z-index 60 → 54 (under `#phoneHost` 55), so no frame can draw it over the phone.
2. **Push:** the banner stays the real iOS `.nf` at true scale on the phone. As it lands (`c.banPush` = ban + 0.12) the
   phone pushes in from scale 1.95 to 2.5 (≈ 1000 px of 1080 wide) in one power2.inOut move of 0.9 s, the world
   behind pushes with it (H2 → H2p, ×1.1); no roll (the old ±1.2° rotation buzz is gone). On arrival (`c.bell`): a
   haptic (`haptic.wav`, sfx line `bell`) + a gentle sideways buzz of the phone (±7 px, 0.36 s). Banner text ≈ 37 px
   at 1080 (≈ 25 px at 720p). The phone then leaves fully out of frame.
3. **Notebook:** shots E and F framed higher (E wy 935 → 875, F wy 985 → 793; same scales) so the notebook and the
   seated clients sit lower; the caption stays at its reference height (top 447). Checked every 0.1 s from 12.5 to
   20 s: no caption touches the handwriting; descenders (g, p, j) clear the spiral.
4. **Walk:** reference route (stands up from the sofa → walks right → tracking blur pan → reaches the chair). New
   `stride()` (Mirza only; everyone else keeps `walk()`): profile stepping, swing leg lifts 16 px and goes back → front,
   stance leg pushes back, body bobs 9 px a step and leans 4° into the walk; ~0.17 s a step. One eased move
   (power2.inOut) from the sofa to the chair, the camera tracks it with a 6 px blur at its fastest. Sits at the same
   moment as v1 (`c.arrive13` = stolicu − 0.25).
5. **App screen:** phone scale 1.15 → 1.95 (≈ 803 px wide, ≥ 138 px margin each side, centred), top at y ≈ 647 under
   the caption; Kenan's card, 17:00, "još 40 min" and the 17:00–17:30 row all read at 720p (smallest text ≈ 25 px at
   1080). On the rise the screen staggers in (header, "Ćao Mirza", card, day pill, countdown pill, time block, 0.07 s
   apart); the lock screen staggers too (background, date, time).

**Measured:** `npm run check` 0 errors (65 warnings, same kinds as v1: one-word captions, sky contrast, tile overflow).
−14.0 LUFS, true peak −1.2 dBFS. Audio mix vs v1: sample-identical except 29.99–31.12 s (the added haptic).
Frame-diff v1 → v2 (540 × 960, blurred, > 10 levels): identical 0–12.70 s, 20.80–21.97 s, 32.73–34.60 s; changed
12.70–20.80 (items 3) and 21.97–32.73 (items 1, 2, 4, 5); 34.60–39.8 s differ only in the bottom 9 px rows (v1 left
the phone's soft shadow peeking at the bottom edge after it dropped; v2's phone leaves fully). Whole render scanned
every 0.5 s, bar transit 21.8–22.6 s frame by frame, caption band 12.5–20 s every 0.1 s.

**Not verified:** sound is measured, not heard (the haptic level next to the notification).

**Worth checking:** 22.0–22.45 (bar up, then the phone rises and its screen staggers in), 23.0 (the bigger phone now
covers Kenan cutting in the shop shot), 29.95–30.9 (banner lands, buzz, push-in), 31.5–32.6 (stand, walk, blur pan,
sit), 18.4–19.6 (caption vs notebook spiral: clear, but close on descenders).

**Weakest shot:** the walk is still short (≈ 0.9 s sofa → chair, as in the reference timing); the steps read at both
ends, the middle is the blur pan. The bar passes behind the "Svako" caption for ~3 frames at 22.1 s on its way up.

## Round 3 · 2026-12-04 · renders/v3.mp4 (Telegram copy: renders/v3-tg.mp4)

**Your notes (verbatim where quoted):**
1. "phone must be smaller, it takes too much of the screen now." "while the phone is active through the app I want to see the figures in the video and what's happening, like the reference does it." Copy the reference exactly (20–31 s): small phone, low, scene animating above; oversized key type; the "Termin uskoro" push like the reference's "Your turn is close" banner (size relative to the phone, the buzz); drop the full-screen push-in.
2. "the client goes a bit too much through the chair, should sit taller, and the cape nicely on the neck."
3. The bulbs around the "BRKO BARBER" sign flash in a continuous loop.
4. "the first frames of how the barbershop is created on the screen are not the same as the video, copy it over: some items drop in with a bounce, some pop up, and similar."
5. On "Sad ljudi čekaju dva sata, smore se i odu": one waiting client gets angry (face tints red, steam puffs, stress bounces), then all of them leave QUICKLY.
6. Script: the pain point is now a double-booking. Notebook: Mirza 17:00, Senad 17:00, Adnan 17:00, Edin 17:00. Line 7 → "Ali opet su sjedili tu. Greškom si upisao četvoricu na isti termin." Line 8: each line flies to its client's phone and the times come out right (17:00 / 17:30 / 18:00 / 18:30).

**Changed:**
1. **Phone:** scale 1.95 → 1.1 (458 px wide incl. rim vs the reference's ≈ 465; bottom at y 1902 vs 1887, centred). It rises from below at `c.phoneUp`, stays put in screen space through the whips (like the reference) and drops out at `c.go − 0.05`. New framings keep the figures above it: G (shop, s 1.0, client's head ≈ y 790; Kenan now keeps cutting through the whole shot) and H2 (home, Mirza's head ≈ y 765, his own phone just above the big one; he sways gently while he waits). Screen redesigned with oversized type in the real dark Chairo look and copy: Brko Barber header 25 pt, "Ćao Mirza" 36, Kenan card with **17:00 at 112 pt**, a countdown row (ring + **"još 40 min" at 52 pt**, stepping 40 → 15 with the status clock; the ring empties with it), the Vrijeme row 17:00 – 17:30 · 30 min at 34 pt. The Pomjeri/Upute/Otkaži chips are dropped (unreadable at this size). Lock screen: the banner is ≈ 95 % of the screen width, title 31 pt, body 27 pt (≈ 23 / 20 px at 720p); it slides down onto the lock screen (app truth: still no banner inside the open app). Buzz: haptic + the big phone shakes sideways, and white buzz rings open around the phone in Mirza's hands (as in the reference). The v2 push-in (H2p, phone 2.5×) is gone.
2. **Seated clients:** `sit()` now takes a seat type: chair = the body drops 6 px (belt meets the seat top, torso clearly above it), couch/sofa = 24 px (was 60 for both). New cape: one clean shape with a collar closed under the chin, shoulders wide enough to cover the sleeves, ending just under the seat so the legs show. Checked close up at 3.3 s (c1), 6.3 s (sage), 34.0 s (Mirza). The notebook was raised 24 px and shots E/F reframed by the same amount, so it still clears the heads and the caption.
3. **Sign bulbs:** each bulb is a dark base plus a lit bulb with a glow; a 3-phase marquee chase (one in three dark, stepping every 0.16 s = `c.chase`) runs on the timeline for the whole film, on both the BRKO BARBER face and the Chairo face. Seek-safe (timeline sets, no timers).
4. **Opening build:** copied from the reference's frames 0–48 at 30 fps (cues `bFacade 0.03 · bCornice 0.20 · bSign 0.37 · bLamps 0.37 · bProps 0.47 · bKenan 0.67`, measured from the frames). Frame 0 = empty lot with the cornice floating high (like the reference). Facade grows up from the ground (0.13 s, back.out). The cornice is now its own piece and drops onto the wall with a bounce. The sign falls in from the top (visible all the way down, lands 0.47, hops up 40 px and settles). The pendant lamps unroll down on their cords. Props pop one per frame (prices, clock, mirror, chair, pole, counter, plant: scale 0 → 1, back.out(2.2), 0.12 s; wall pieces from their centre, floor pieces from their feet). Light cones fade in. Kenan drops in from the sign and lands with a squash. Push-in moved from 1.38 to 1.00 s (reference: 0.12 s into "shop" → 0.08 s into "salon").
5. **Angry client + exit:** from "sata" the red-shirted client's face flushes red from the chin up, three soft white cartoon steam puffs rise and fade off his head in a loop (parented to the head), and he hops three times. On "odu" (−0.1) he storms out (0.36 s, in front), and the four on the couch jump up angry and hurry out after him (0.42 s each, 0.05 apart). Whoosh on the exit (sfx `leave5`). The couch stays empty while the notebook opens; each client walks back in and sits as his name is written ("opet su sjedili tu").
6. **Double-booking:** notebook rows all read 17:00 (`config.notebook`); line 7 has the new text. "?" bubbles over the heads (the notebook steps back to 0.86× to make room), on "Greškom" the four 17:00s pulse together twice (ink warms), on "četvoricu" they look at each other (pupils + head tilt), annoyed/confused, and shrug. I didn't do the pointing: the arms crossed the next man's body (interpenetration). Line 8: one row after another, the written 17:00 rolls up and out and the app's own time rolls in green (`config.booked`: 17:00, 17:30, 18:00, 18:30), then each row flies into his phone as in v2. Bar icons unchanged (notebook gold → red on "Greškom", phone green on "telefon").

**New line timing:** v07 "Ali opet su sjedili tu. Greškom si upisao četvoricu na isti termin." runs 15.11–18.64 (3.53 s, was 3.01). Every later line is shifted by the same +0.514 s (the build places each at max(its slot, previous end + 0.08)); no silence was cut inside a sentence. Film 39.79 → 40.31 s. Whisper (local, `--free`) heard "Ali, opet su sjedili tu. Dreškom si upisao četvoricu na isti termin." ("D" for "G" is Whisper's usual roughness, not the voice).

**Measured:** `npm run check` 0 errors (warnings as before). −14 LUFS, true peak −1.2 dBTP. Side-by-side sheets vs the reference: opening `sheet-opening.jpg` (0–1.6 s, every frame to 0.9 s) and phone `sheet-phone.jpg` (12 matched moments 21–31 s ref). Whole render scanned every 0.5 s.

**Not verified:** sound is measured, not heard (the new exit whoosh; the haptic now without a push-in). The steam has no sound on purpose (one sound per beat; no soft real hiss in the kit).

**Deviations on purpose:** the banner lands on the lock screen, not over the open app (app truth), so it sits under the clock rather than at the very top of the screen. Pointing at each other was swapped for looks + a shrug (interpenetration). The phone is a touch taller than the reference's mock (real iPhone proportions), so its top sits ≈ 60 px higher.

**Weakest shot:** line 8 fly-off (≈ 20.0–20.8 s): the four rows fly down-left to the phones at the same time, so the Mirza row crosses the rows below it for a few frames (as in v2). The time change before it reads clearly.

## Round 4 · 2026-12-04 · renders/v4.mp4 (Telegram copy: renders/v4-tg.mp4)

**Your notes (verbatim):**
1. Cape: "I don't like the cape on the client, make it the same as version one. This one looks weird and dirty, it should not be like a shirt."
2. Narrator from 0:15: "can we rephrase it so he has less words instead of making it weirdly fast."
3. Phone: "make the phone smaller, move it up more, it's ok if we make it smaller. You made everything inside insanely big."
4. Notification: "for the notification use the normal look we reuse everywhere. Make that a component so I don't need to mention it anymore. This one is hella weird."

**Changed:**
1. **Cape:** the v1 cape again, recovered exactly from the project history (`hyperframes history peek`, v2 state): off-white `#F7F7F3`
   drape with a `#dcdcd4` edge, the soft `#E8E8E0` band at the top, the same flare (40 wide at the top → 140 at the hem, under the
   seat) and the same ten hair bits. No collar, no shoulders. The only change from v1: its top sits at the base of the neck
   (y 184) instead of the chest (y 228), because the client now sits taller (v3's sit height is kept). Close-ups v1 | v4:
   scratchpad `v4/cape-v1-vs-v4.jpg` (3.6 s c1, 6.5 s sage, end chair).
2. **Voice:** v07–v14 rewritten shorter, all at the stand-in's base rate (Goran +15 %, no per-line rate, no tempo), laid end to end
   (`gap: 0.1`) instead of waiting for the reference slots: "Ali opet su svi tu. Sva četvorica u isto vrijeme." · "Pa im termin
   odleti na telefon." · "Sad čekaju kod kuće." · "Svako ima svoje vrijeme." · "Aplikacija zna koliko traje svako šišanje." ·
   "Kad se termin približi, stigne: Termin uskoro." · "Uđe i sjedne pravo u stolicu." · "Čestitam, upravo si napravio Chairo."
   "šiš" is gone everywhere. Cues moved to the new words (`?` on "svi", the look/shrug on "četvorica", the four 17:00s pulse on
   "isto", time icon on "vrijeme"); every beat is the same and runs while its line is spoken. Lines 1–6 untouched.
   Film 40.31 → **37.70 s**. Whisper (`--free`) heard every line right (only "stigneh termin" for "stigne: Termin", "čeiro" for Chairo).
3. **Phone:** scale 1.1 → 0.92 (≈ 379 px wide incl. the rim, was 458), top ≈ 857 / bottom ≈ 1653 (was 934 / 1902): ≈ 270 px of
   clear ground under it. The home and shop framings (H2, G) moved so the heads sit under the caption with ≈ 40 px to spare and
   Mirza's hands go behind the big phone (it reads as his phone). The screen is the real client home at real proportions
   again (v2's layout and type: Brko Barber header, Ćao Mirza, Kenan card with 17:00, Pomjeri / Upute / Otkaži, the "još N min"
   pill counting down, the Vrijeme 17:00 – 17:30 · 30 min row). v3's oversized type and countdown ring are gone.
4. **Notification = component:** new `_template/lib/notif.js` (global `ChairoNotif`), copied to `lib/notif.js` and loaded in
   `index.html` (and in `_template/index.html`, so every new film has it). The sletis-s-mora / koliko-je-fade card at true iOS
   scale: frosted dark, 24 pt corners, Chairo chair icon 44 pt, title 17 bold, body 15, "sada" on the right. API:
   `ChairoNotif.inject()`, `ChairoNotif.html({ id, title, body, time = "sada", top = 268 })`,
   `ChairoNotif.arrive(tl, sel, t, { shake, from = -90, dur = 0.45, buzz = 0.1 })` (slide down with back.out(1.4), then the phone
   host buzzes ±5 px for 0.36 s; seek-safe fromTo / immediateRender:false). "Termin uskoro" now uses it on the lock screen. The v3
   custom banner, the buzz rings and the in-hand wiggle are gone: one buzz (the phone shakes + the haptic sound on `bell`).
   `_template/README.md` §5 "Phone notifications" + §7 (and this film's README) say every phone push uses `lib/notif.js`;
   `./new-video.sh` copies it (checked with an rsync dry run).

**Measured:** `npm run check` 0 errors, 0 warnings. −14.0 LUFS, true peak −1.3 dBFS (v4.mp4 and v4-tg.mp4). Whole render scanned
every 0.5 s (scratchpad `v4/scan/final1.jpg`) + frame-diff flash check on every frame: no empty frames, no 1-frame flashes (the
large diffs are the whips and camera pushes). Captions are built from the spoken line text, one word each; all 8 new lines
transcribed back to the same words. Sheets: `v4/phone-v3-vs-v4.jpg` (v3 top row, v4 bottom), `v4/phone-v4-zoom.jpg`, `v4/cape-v1-vs-v4.jpg`.

**Not verified:** sound is measured, not heard (the new line rhythm, the 0.7 s natural pause the voice takes after "svi tu." and
after "Čestitam,").

**Weakest shot:** the phone section's screen text is now real size, so at 379 px wide the small labels (chips, "Kenan · fade · 15 KM",
the push body) are ≈ 13 px on a 1080 frame: correct proportions but only readable full screen; the 17:00, Ćao Mirza and the
push title carry the beat. Still from v3: the line 8 fly-off rows cross each other for a few frames.
