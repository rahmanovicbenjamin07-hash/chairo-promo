# Od 6 do 23 — review rounds

## Round 1 (2026-12-02) — v1 (the first "sketch", built end to end without questions)

**Built from** `glasovna/` (the 3D shop `lib/shop3d.js`, the app screens `lib/dz.js` + `lib/dzapp.js`, `tools/build.mjs`, `tools/final.mjs`).
`config.js`, `index.html` and `lib/film.js` are new; `lib/shop3d.js` got a new shots / acting / renderAt block (the Glasovna
variant logic is gone). Script = the brief's v01–v10, edge-tts **bs-BA-GoranNeural +12 %** (stand-in).

**What is in v1** (times from the build):
| time | line | picture |
|---|---|---|
| 0–3.6 | v01 "Frizer si? Radiš od šest ujutro…" | wide 3D shot, dawn in the window, the digital wall clock **06:00** above it (frame 0 half lit, the lights come on at 0.15 s), Kenan cutting client A |
| 3.5–7.8 | v02 "do jedanaest navečer," | time-lapse: the sun rises and sets, clouds race, the clock races 06:00 → 23:00 on the same function as the sky (`Z.hourAt` → `Z.dayU`), clients B / C / D take the chair, the clipper runs faster |
| 7.8–9.9 | v03 "a opet ništa ne stigneš?" | night, low over the counter: his phone on a stand lights up with every DM, Kenan glances at it, exhales, heavy lids; DM banners (generic messenger, Balkan wording) pop in on top, stack, max 3 visible |
| 9.9–12.9 | — / v04 starts | grey freeze, the music cuts; "Šišaš cijeli dan." / "Dopisuješ se cijelu noć." (2.0 s alone before the voice) |
| 12.9–14 | v04 "Evo ti besplatno rješenje: Čero." | the logo draws, "Chairo" on "Čero", colour + the groove return (a riser into it), the phone rises (centred, ×1.52) over the blurred midday shop |
| 14–18 | v05 | the client's real booking flow: Kod koga ćeš? → Kenan → Nastavi → usluga (Fade + brada 20 KM) → Nastavi → day drum to Pet 4. → the free times scroll (stripe) → 17:30 → Zakaži · 20 KM → Zakazano (stripe) |
| 18.4–20 | v06 | flip to Kenan's phone: lock screen 12:58, three "Novi termin" pushes stack quietly (Mirza 17:30 first) |
| 20–23.5 | v07 | he opens a push → Početna: "8 termina još danas" rolls up, "Zadnji u 19:30 · Dino", today's rows, then "Očekivana zarada" 135 KM rolls up ("8 zakazanih termina") |
| 23.5–24.9 | v08 "Ubaciš pauzu, i sjedneš." | "Kako izgleda dan?" → Dodaj pauzu → "Pauza 13:00–13:30" + its block drops into the day bar |
| 24.9–26.5 | | cut to the 3D shop, sharp: Kenan sits in the chair, mug up, smiling, the wall clock 13:05 |
| 26.5–29.9 | v09 | a second client (Senad, fade 15 KM) had 17:30 open → Zakaži → "Termin je upravo zauzet, izaberi drugi" → 17:30 fades out of the drum, rolls to 18:00 → Zakaži → Zakazano 18:00 |
| 30.1–36.0 | v10 | end card: a card of "this video" + three barber contacts → tap "Edo frizer" → the card + a paper plane fly into him → ✓ → the chair logo draws itself, "Chairo" |

**Decisions / assumptions (decided myself, change any):**
1. **No greyed "Zauzeto" rows in the client's time picker.** The real app shows clients ONLY free times ("Samo slobodna vremena",
   booking-flow-modal.tsx); "Zauzeto" only exists as a preview status. So v05 shows the free times scrolling, and v09 shows the
   real double-booking guard: the time that was just taken disappears and the app answers with the real error
   `bookings.errors.slot_taken` ("Termin je upravo zauzet, izaberi drugi"). This is how "svako vidi šta je zauzeto" is true in the app.
2. The pushes and Kenan's phone sit on the lock screen (real behaviour: with the app open there is no banner). Push texts follow
   send-push/copy.ts ("Novi termin", `Mirza: Fade + brada, pet 4.12. u 17:30`).
3. "Očekivana zarada" is the analytics card copy (analytics.ts); I put it as a card on Početna under the rows (the app shows it on
   the analytics screen) — 8 termina, 135 KM (15–20 KM each).
4. "Kako izgleda dan?" / "Radno vrijeme" / "Pauze" / "Nema pauze. Dodaj je ako ti treba, npr. za ručak." / "Dodaj pauzu" /
   "Pauza 13:00–13:30" are real strings (schedules.ts); the day bar is drawn in the app's dark style, not lifted from a screen.
5. Part 2 happens at midday (12:58 on the phones, 13:05 on the wall clock in the sitting shot, matching the 13:00 pause).
6. The wall clock is a slim digital panel above the window (modern, not the rejected analog wall clock). It is hidden in the night
   close-up only (a sliver of it would have shown at the frame edge).
7. The share animation is generic (a video card + round contacts + a paper plane), no app branding. No chairo.app line, no DM word.
8. Music: part 1 = the Glasovna "bore" theme (drone + drooping music-box line + soft ticks that race with the clock); silence under
   the headline; a riser into "Čero"; the 116 BPM groove from there (no bells/jingles).
9. Voice: v04 gap 2.25 s gives the headline 2 s alone on screen before the voice; v08 is said "Ubaciš pauzu, i sjedneš." (a comma
   for the dash).

**Measured (not heard):** 36.07 s · 1080×1920 · 30 fps · −14.0 LUFS · −1.3 dBTP (final.mjs) · `npm run check` 0 errors.
Stems (build): voice −19 LUFS per line; music under the voice 17.1–17.8 dB below it (part 2), absent in part 1 (the bore theme
lives in the fx stem); fx under v01–v03 ≈ 9–10 dB below the voice (clipper ×0.55 + bore theme), under v04–v10 17–23 dB below.
SFX are about half of the njujork/skijanje v1 levels (taps 0.18, tings 0.07–0.08, chime 0.15, whooshes 0.06–0.1).
Nothing was listened to; all of this is measured. The voice is the edge-tts Goran stand-in.

**Audit done:** QA stills of every beat + a frame sheet from the render (snaps/v1-sheet.jpg) + the TikTok/IG safe-zone sheet
(snaps/safe-v1.jpg). Fixed before delivery: the wall clock cut by the left edge (moved over the window), the white counter
blowing out at night (now grey stone), a clock sliver at the night frame's edge (hidden in that shot), dark AO squares around
Kenan's beard from steam sprites (removed), "000 KM" sitting on Početna before its count (the card now comes in on its word), the
"Chairo" wordmark overlapping the rising phone (it leaves before the phone arrives), the second client's phone showing 12:58
under the 13:06 wall clock (now 13:06), the phone's bottom button inside the bottom UI zone (phone moved up 56 px: 279–1545).
Taps: the next screen moves ≤ 0.06 s after each tap; the 17:30 → Zakaži and 18:00 → Zakaži taps follow the drum landing at once.

**Files:** deliverable `video/Od 6 do 23 v1.mp4` (= renders/v1c-final.mp4); renders/v1.mp4, v1b.mp4 are earlier internal passes.
Leftovers copied from glasovna that are unused here (safe to delete by hand): assets/sfx/glasovna.wav, breath-sweep.wav,
tools/make-glasovna.mjs, make-breath-sweep.mjs, make-ringtone.mjs, the old assets/vo/v00·v03b·v05b·v05c files.

**Known weak spots / edit points:**
- Weakest shot: the night close-up over the counter — the phone on its stand reads, but the counter takes the bottom third.
- The client swaps in the time-lapse are hard jump changes (time-lapse style); if they read as glitches, a 2-frame dip can go on each.
- The KM counter rolls three digit reels with different speeds (slot-machine look) — fine in motion, odd in a still.
- The end card holds ~2.4 s (card + contacts) under "Znaš frizera kojem ovo treba?" before the tap — the slowest part of the CTA.
- The sitting shot: the mug hand is a simple fist around the mug.

---

## Round 2 — v2 (2026-12-02)

**User feedback on v1:** liked the pause beat (Kenan with the coffee) — kept. Fix: (1) a classic analog clock, (2) the phone flat on
the counter with the DMs as cartoon speech clouds rising out of it + a better night composition, (3) logical numbers everywhere,
(4) Kenan's head (cap-like hair, ball nose, odd face) + the sitting pose / mug hand, (5) the CTA as a real "send it in a chat" moment.

**What changed**
1. **Clock** — the digital clock is now a round, modern-minimal analog wall clock above the window (slim matte-black rim, white
   face, bold hour bars, black hands; 0.49 m so it reads on a phone). Same `Z.hourAt`: 06:00 on frame 0, the hands race to 23:00
   with the sun (painted with a motion-blur fan in the time-lapse so they don't strobe), 13:05 in the sitting shot.
2. **Night** — his phone lies flat on the counter, screen up, and lights up with each DM. The DMs are 7 white cartoon speech clouds
   (puffy outline, bubble tail toward the phone) that pop out of the phone and stack upward, the older ones moving up a slot and the
   oldest fading at the top — fast, no shake. The generic messenger banners are gone. New night camera: higher, the phone low-left,
   Kenan tired at the top; the counter is dark stone now and fills ~22 % of the frame (was the bottom third, pale). Room lights dim
   to 60 % at 23:00.
3. **Numbers** (all computed from what is on screen, real prices only: Fade 15 KM/30 min, Fade + brada 20 KM/45 min,
   Klasično 12 KM/30 min):
   - Početna: **5 rows → "5 termina još danas"**, Očekivana zarada **82 KM** = 20 + 12 + 15 + 20 + 15 (film.js sums the rows),
     "5 zakazanih termina", "Zadnji u 19:00 · Dino". Rows start at 13:30, so nothing collides with the pause 13:00–13:30 he adds next;
     the last ends 19:30, inside Radno vrijeme 09:00–20:00.
   - Mirza books Fade + brada, Pet 4.12. 17:30 (→ 17:30–18:15); the push says the same.
   - Senad (Fade, 30 min) had 17:30 open → "Termin je upravo zauzet, izaberi drugi" → **17:30 and 18:00 both drop out** (Mirza holds
     17:30–18:15; the app shows only free times) → the drum lands on **18:30** → Zakazano 18:30 – 19:00 · 15 KM. (v1 gave him 18:00,
     which overlapped Mirza.)
   - The bell badge = 3 = the 3 pushes; the phone clocks 12:58 / 13:06 vs the wall 13:05 are unchanged.
4. **Kenan's head** (all heads use the same builder) — ONE mesh: the skull + jaw union, sculpted (a real nose with bridge, tip and
   nostril wings; shallow eye sockets under a soft brow ridge; cheekbones). The buzz cut and the beard are painted onto that same
   mesh with soft edges (hairline, sideburns into the beard, moustache) — no cap shell, nothing floating. The skin sheen is off
   on the head (it tinted the hair tan). New ears (rim + darker bowl, angled back), eyes set into the sockets with relaxed upper
   lids, capsule brows.
   **Sitting:** leans back in the chair, right elbow down by the armrest, the mug held **by its handle** (fingers hooked through a
   C-shaped handle, the thumb along its top), left forearm along the other armrest, eyes open + one slow blink, a smile. The
   camera is wider so the clock (13:05) is in the shot.
5. **CTA** — a generic messenger (neutral light UI: white, ink, soft grey; no WhatsApp/Viber/IG colours or shapes): the chat list
   ("Poruke") → tap **Edo frizer** on "frizera" → his chat ("Opet radim do kasno, brate") → this video drops into the composer →
   tap send on "Pošalji" → the video bubble (a real still from the film, 0:36) lands, "Dostavljeno ✓✓" → the phone drops → the
   chair logo draws + "Chairo". No idle holds (the attachment fills the wait between the two taps).
6. Removed the unused glasovna leftovers (nothing referenced them): glasovna.wav, breath-sweep.wav, make-glasovna/-breath-sweep/
   -ringtone.mjs, the old vo takes v00/v03b/v05b/v05c/v06c/v07b/v07c.

**Decisions I made**
- The clouds carry only the message text (no names/avatars): reads as speech at a glance, nothing app-like.
- The phone sits low-left at the freeze (≈ x 360, y 1535: just inside the bottom UI zone); the clouds — the content — are all in
  y 690–1300, x 150–800.
- The thumbnail in the video bubble is Kenan with his coffee (a frame from this film): assets/thumb.jpg.
- Rows/prices/durations live in config.js; the count + KM are derived, so they can't drift apart again.

**Audit:** stills at 10–15 fps around the cut to night, the first clouds, the freeze, the time-lapse clock, the sitting shot in/out,
Senad's error → roll → tap, every CTA tap; head close-ups (front, ¾, above) with a QA camera. `npm run check` 0 errors.
- Caught in the v2 render: under the freeze headline the cloud text still read at full strength although `#dms` was at opacity
  0.05 (Chrome did not apply the container's opacity to the drop-shadowed clouds inside the grayscale `#overlay`). Now each cloud
  fades and the container is hidden as the headline lands → v2c.

**Measured (not heard):** see the delivery line below. Voice/music/SFX levels unchanged from round 1 (same VO, same mix recipe; the
cloud tings are the same soft ting ×0.07, now 7 of them).

**Files:** deliverable `video/Od 6 do 23 v2.mp4` (= renders/v2c-final.mp4). renders/v2.mp4, v2b.mp4 = internal passes (the cloud
ghosts under the headline).

**Known weak spots / edit points:**
- The phone at night sits at y ≈ 1460–1600: inside the TikTok/IG bottom UI band (the clouds above it are clear).
- The cape still fills the middle of the night frame (the clouds sit over it); Kenan is small at the top.
- The heads are still stylised primitives (one sculpted mesh now, but egg-shaped); the hair reads as a buzz cut in the medium
  shots, as a dark cap-shaped area only from very close.
- The mug hand: fingers through the handle + thumb along it — believable at this size, not a hero close-up.
- After sending, the composer keeps its taller (attachment) height for the last second.
- edge-tts Goran is still the stand-in voice.

---

## Round 3 — v3 (2026-12-02)

**User feedback on v2:** (1) with one cape for everyone the time-lapse swaps read wrong — every client needs his own cape colour;
(2) "the look of our barber is different from how it used to be" — the v2 head rework had changed Kenan; restore him to the
glasovna Kenan and fix the coffee close-up only locally. Everything else stays as v2.

**What changed**
1. **Kenan = glasovna's Kenan again.** His head is built by glasovna's `makeHead`, byte for byte: the same buzz-cut shell, nose,
   ears, eyes, brows, beard and colours. His body/outfit were never changed. Checked side by side against a glasovna v17 frame
   (snaps/r3c-vs-gl.jpg). The v2 one-mesh head is now `makeHeadClient`, used ONLY for the clients. `faceSet` carries each head's own
   lid/brow bases, so Kenan's eyes + brows behave exactly as in glasovna.
2. **The coffee shot, fixed locally (his design untouched):** the camera sits a little ABOVE his eye line and slightly to his left
   (y 1.84; it was level/below, which showed the hair shell's front edge as a "cap"), his head tips down a touch (0.2 rad), eyes
   open with one slow blink, a smile. The v2 mug grip (fingers through the handle, thumb along it) and the relaxed lean-back pose
   are kept; the analog clock (13:05) is still in the frame.
3. **Clients:** each has his own cape (the cream chair-logo print stays readable on all) and his own head:
   A charcoal (morning; dark buzz, no beard) → B navy (fair skin, light-brown hair) → C deep green (darker skin, black hair, beard)
   → D deep burgundy (grey hair; he stays for the night shot) → E camel (midday client behind the app phones; light-brown buzz,
   beard). No two consecutive clients share a cape. (The pause shot has no client: Kenan himself sits in the chair.)
4. **The swaps read as time-lapse jumps:** each one lands on a short exposure flash (brightness 1 → 1.5 → 1 over 0.2 s) with a soft
   shutter click (×0.05).

**Audit:** every swap at ~15 fps (snaps/r3b-sheet.jpg: 4.38–4.58, 5.48–5.68, 6.58–6.78); cape colours in the morning, time-lapse,
night and midday shots; a Kenan close-up vs glasovna; the sitting shot. `npm run check` 0 errors.

**Files:** deliverable `video/Od 6 do 23 v3.mp4` (= renders/v3-final.mp4). renders/shop3d-v2.js.bak = the v2 3D file (backup).

**Weak spots:** the burgundy cape sits next to the red chair (darkened, still in the same family); the flash is a stylistic
choice — if it feels too strong, lower FLASH to brightness 1.3 in lib/film.js. The rest as round 2.

---

## Round 4 — v4 (2026-12-02)

**User feedback on v3:** (1) every character needs a properly sculpted nose, not a ball; (2) "clouds over the messages" meant the
messages FLOATING over the phone — they don't have to look like clouds; (3) the "Chairo is free" turn: the voice must not say
"besplatno"; the logo should draw itself big, a small yellow "Besplatno" label, then hand over smoothly to the phone.

**What changed**
1. **Kenan's nose** (`makeNose` in lib/shop3d.js; ONLY the nose — the rest of the glasovna head is untouched): one lathed mesh, a
   narrow bridge that starts between the brows (y 0.148), widens and comes forward to a rounded tip that tucks under, and soft
   nostril wings grown out of the SAME mesh (a flare at the back of the base), so nothing reads as a sphere stuck on. Separate
   sphere wings were tried and dropped (they either vanished into the face or read as two little balls).
   Checked front-on + 3/4 with QA cameras at the coffee close-up (snaps/r4g.jpg) and in the cutting shots.
   **Clients:** their v2 one-mesh heads already carry a displaced, blended nose (bridge, tip, wings) — checked front + 3/4
   (snaps/r4h.jpg); unchanged.
2. **Night messages = floating message cards** (no clouds): white rounded cards with a round coloured avatar + initial, the name
   (Mirza, Senad, Adnan, Edin, Tarik, Dino, Faruk) and the DM text — a neutral messenger look. Each pops out of the flat phone
   (scale 0.25 → 1, back.out), floats up into the stack, bobs gently (±7 px, ±0.6°) and the stack climbs; the oldest fades when
   the 5th arrives. No shake. Text 38 px / name 29 px, all inside the safe box. Phone at night: y ≈ 1405–1476 (above 1520).
   The cards are gone (0.18 s fade) before "Šišaš cijeli dan." lands — the audit caught them ghosting under it for ~0.25 s.
3. **The turn** — new VO line v04: **"Zato postoji Čero."** (on screen: "Chairo"). No "besplatno" in the voice; v05 ("Klijenti sami
   biraju…") doesn't repeat it. Picture: headline leaves (12.21) → grey deepens → the chair logo draws itself big + centred (12.55)
   → wordmark "Chairo" with "Čero" (13.10) as the colour returns → the yellow **Besplatno** pill (13.42, the only pill) → hand-over:
   the brand glides up + shrinks (0.5×) and fades while the phone rises from below (14.30, 0.6 s power3.out). ~2.1 s logo→phone.

**Audit (before render):** noses front/3/4 (r4g, r4h); floating cards 7.80–10.20 at 12.5 fps (r4cards1/2.jpg); the turn
12.10–15.20 frame by frame at 30 fps (r4turn0–3.jpg) + the fixed hand-over 14.00–14.90 (r4t2.jpg). Found + fixed: a 2-frame
full-size phone flash at 14.27–14.30 (#sc-app was shown 0.05 s before the rise started) and the shrunken wordmark parked on the
phone's header for ~0.4 s. No headline + logo overlap (the headline is gone by 12.50, the logo starts drawing at 12.70).

**Check:** lint/runtime/layout/motion/craft/audio 0 errors. Contrast flags ONE sample at 17.981 s: "Petak, 4. decembar" in the
booking-confirmation screen caught mid screen-push, ~90 % clipped off the phone screen, measured against the blurred room —
a sampling artefact on the unchanged v3 app screen (the text is white on #141414 once the screen settles).

**Files:** deliverable `video/Od 6 do 23 v4.mp4` (= renders/v4-final.mp4). renders/shop3d-v3.js.bak = the v3 3D file.

**Weak spots:** the cards climb over the client's face at the top of the stack (9.3–9.7 s) — busy, by design ("drowning");
the cut from the grey night to the colour midday shot lands on "Čero" (a hard cut, as before); the "Besplatno" pill is small
(42 px) as asked — if it should read stronger, raise #mb-free font-size to ~50 px. edge-tts Goran is still the stand-in voice.

---

## Round 5 — v5 (2026-12-02)

**User feedback on v4:** (1) nothing on screen from ~25 to ~29.5 s; (2) sending the video: "the whole video is in the input field";
the CTA phone should be centred and big over the blurred shop; (3) the night shot: "we are looking at the client and the cape is
going all over it — place the phone somewhere else". Noses, cards and the "Zato postoji Čero" turn stay as v4.

**What changed**
1. **The empty 25–29.5 s — ROOT CAUSE (my v4 edit):** in lib/film.js the v4 fix for the 2-frame phone flash appended a `// …`
   comment in the MIDDLE of the line `show("#sc-app", c.phoneIn); hide("#sc-app", c.sit); show("#sc-app", c.sitEnd - 0.02);
   hide("#sc-app", c.endIn + 0.3);` — everything after it became a comment, so the app layer was hidden at the coffee shot and never
   shown again (the v09 flow played invisibly). Now one call per line; I also grepped film.js for other calls hidden behind
   trailing comments (none). The phone returns at sitEnd and v09 plays fully (17:30 → slot taken → 18:30 → Zakazano).
2. **The CTA, like a real messenger:** chat list → tap "Edo frizer" → his chat → tap (+) (new cue `plus`, with a tap click) → the
   video waits as a SMALL rounded chip (66 px thumb, play icon, 0:36) in a tray ABOVE the input bar → tap send → the chip leaves,
   the video bubble (thumbnail + play + 0:36) lands → "Dostavljeno ✓✓". The input stays a one-line field with "Poruka".
   The CTA phone is the same rig/scale as the app shots (×1.52, centred) and now stands over the blurred shop: #sc-end is
   transparent, the dark gradient moved to #e-bg which fades in only under the end logo; the app phone fades as the messenger
   phone rises.
3. **The night shot:** the phone (still flat, screen up) moved off the foreground counter onto a small black barber trolley beside
   the chair on the window side (dark stone trays, chrome legs, a clipper + comb on it). New camera from the front-left, low over
   the trolley (solved numerically for the layout, then checked): phone lower-left (≈ 360,1430–1461, above 1520), the cards rise in
   a column at x ≈ 420–455 over the wall/shelves, tired Kenan's face at ≈ 800,535, the client's head + cape pushed to the right edge.

**Audit:** see the end of this entry.

**Audit (2026-12-03, from the final file renders/v5.mp4, 35.97 s, 1080×1920, 30 fps):** render completed cleanly (snaps/render-v5c.log).
Contact sheets in snaps/a5/ (1 fps whole film; 2 fps over 24–36 s).
- 25–29.5 s: the phone is on screen the whole time: Pauza → coffee shot → 17:30 → "Termin je upravo zauzet" → 18:30 → "Vidimo se u petak u 18:30." No empty frames.
- Night shot: the phone lies flat on the trolley, lower-left; the bubbles rise above it in a column; the client and his cape are at the right edge.
- CTA: Poruke → Edo frizer → + → small video chip above the input → send → video bubble lands → logo. The input stays one line.
- Delivered: renders/v5-final.mp4 (mix.wav on top, −14.0 LUFS, −1.3 dBTP) → video/Od 6 do 23 v5.mp4.
- NOT verified: the audio was not listened to (only measured).
- Weakest shot: the CTA phone fills the frame, so the + / send buttons (y ≈ 1790) fall in the bottom TikTok/IG overlay zone. The app shots were accepted like this in v1–v4; left as is.

## Round 6 — v6 (2026-12-03)

**User feedback on v5:** (1) the music at the beginning is too loud; (2) likes the new phone position (night shot: keep);
(3) the grey part was split into two scenes → one scene; (4) dislikes "Šišaš cijeli dan. / Dopisuješ se cijelu noć." — the point is
that they work all day and because of the messages they cannot finish their work: overtime, and still not done.

**What changed**
1. **Opening music:** the bore theme sits in the fx stem (not ducked under the voice): drone 0.33→0.14, tune 0.075→0.034, tick
   0.03→0.014 (≈ −7 dB); clipper 0.55→0.4. Measured in the no-voice gap 5.45–7.55 s: −23.1 → −29.9 LUFS. Opening 0–10 s now −14.2
   LUFS vs the app part −14.0 (v5 the opening was carried by the music).
2. **The point:** voice v03 "a opet ništa ne stigneš?" → "a zbog poruka ništa ne stigneš?" (the messages are the reason, said
   while the bubbles pile up). Headline → "Radiš prekovremeno. / A posao opet nije gotov." Both lines land at once (one thud).
   Headline sizes 92/74 → 78/66 px so the wider line stays inside x ≈ 156–924 (right-side UI column).
3. **One grey scene:** v5 had grey+headline, then the headline left and the logo drew alone on the grey (a second beat, extra
   dim step). Now the grey freeze + headline hold 10.3 → 13.25 s, then ONE cut on "Čero": headline out (0.1 s), colour back, logo +
   "Chairo" + "Besplatno" all at once (no stroke draw). The brandIn whoosh + cap2 thud removed.

**Delivered:** renders/v6b-final.mp4 → video/Od 6 do 23 v6.mp4 (renders/v6.mp4 = same film with the 92 px headline, superseded).
**NOT verified:** listened — no (measured only). Weakest: the edge-tts stand-in voice on the new v03 line.

## Round 7 — v7 (2026-12-03): the user's new script, fast

**User brief:** argue the barber who works from morning till 23:00 and still gets nothing done → "that's because you don't use
Chairo: you still message clients the old way, agree the time, then write it in the book" → with Chairo: clients download the app
and book themselves, you get a notification and see your schedule → clear pauses for the day → statistics at the end of every day
(what to improve) → in the morning you just open your schedule. FAST, the viewer must not wait.

**What changed**
- Script (12 lines, edge Goran +18 %): v03 "a koliko god radio, opet ništa ne stigneš?" · v04 "Znaš zašto? Jer još uvijek ne koristiš
  Čero." · v05 "Dopisuješ se s klijentima, dogovaraš termine, pa sve upisuješ u svesku." · v06 "Sa Čerom, toga nema." · v07 "Klijenti
  skinu aplikaciju i sami zakažu termin." · v08 "Tebi stigne obavijest, i odmah vidiš svoj raspored." · v09 "Pauze su jasno
  postavljene, pa ne gubiš vrijeme bez veze." · v10 "Na kraju dana vidiš statistiku, i znaš šta da popraviš." · v11 "A ujutro samo
  otvoriš raspored, i znaš kako ti izgleda dan." · v12 CTA unchanged. Film 41.0 s.
- NEW old way (12.7–17.2 s): over the grey, blurred shop a messenger chat ping-pongs with Senad (5 → 6 → pola 7 → 7?), then a paper
  appointment book slides over the phone: "17:00 Senad" is struck out, "19:00 Senad – fade" is handwritten in (Segoe Print via
  local(), no font file copied). ONE cut on "Čerom": the phone + book drop away, colour + logo + Chairo + Besplatno.
- Removed: the second client / "Termin je upravo zauzet" beat (not in the brief; it cost ~4 s).
- NEW statistics (28.2–31.5 s): Kenan's phone after the coffee, 20:14, night in the window: the REAL Analitika screen
  (dizajn.html, tools/dzstat-extract.py → lib/dzstat.js): Ova sedmica 30. nov – 6. decembar, bars grow, ZARADA counts 0 → 391 KM
  (P 90 + U 77 + S 107 + Č 117), ↑ 12 % gets a stripe; TERMINI 39, 78 % popunjeno.
- NEW morning (31.5–35.2 s): the phone turns → lock screen Petak, 4. decembar 07:40 (dawn in the window) → swipe up → Početna:
  5 termina danas, prvi u 09:00 · Amar, the 13:00 Pauza row, Adnan 15:00 + Mirza 17:30 (the bookings made earlier in the film),
  Očekivana zarada 74 KM (= the rows).
- Z.hourAt runs 12:58 → 13:05 (coffee) → 20:14 (stats) → 07:40 (morning): the blurred shop's sky and wall clock follow.
- Bug caught in QA: the old phone showed through the headline at 9.6 s (an inline visibility:visible on its layer beat the hidden
  section) → the layer is now shown by the timeline at oldIn.

**Delivered:** renders/v7-final.mp4 → video/Od 6 do 23 v7.mp4 (−14 LUFS).
**NOT verified:** not listened (measured only); the stand-in voice's pronunciation of "Čerom".
**Weakest:** the grey headline holds ~3.8 s under v04 (text + a different spoken line at once); the old phone is smaller than the
app phones (×1.3 vs ×1.52) to leave room for the book.

## Round 8 — v8 (2026-12-03)

**User feedback on v7:** dislikes "Znaš zašto?" + the grey screen with "Radiš prekovremeno / posao nije gotov" → rework; go through
the WHOLE film and pick the best picture for every line. Don't ask, deliver.

**Line by line (what is said → what is shown)**
- v01–v03 "Frizer si? … od šest ujutro do jedanaest navečer, a koliko god radio, opet ništa ne stigneš?" → unchanged: 06:00 →
  time-lapse → 23:00, the client DMs pile up over the phone on the trolley.
- v04 "To je zato što još ne koristiš Čero," (was "Znaš zašto? Jer još uvijek…") → NO freeze, NO headline: the phone LIFTS off the
  trolley to the camera (x −180, y +480, tilted, ×0.32 → centred ×1.3) while the night shop goes dark + soft (not grey).
- v05 "nego se s klijentima dopisuješ, dogovaraš termine, i sve upisuješ u svesku." → the chat ping-pong spread over "dopisuješ …
  termine", the paper book lands on "upisuješ", 19:00 written on "svesku". The bore theme keeps droning under it (the old way =
  boring), cut at the turn.
- v06 "Sa Čerom, toga nema." → unchanged one cut: colour + logo + Chairo + Besplatno.
- v07 "Klijenti skinu aplikaciju, izaberu frizera i termin, i sami zakažu." (new words, one per step) → NEW generic home screen (no
  real brands): the Chairo icon installs (ring fills, "Učitava…" → "Chairo") → tap → the app opens out of the icon → Kenan →
  today's free times → Zakaži → "Vidimo se danas u 17:30." (booking moved to TODAY: only times free today: 15:30/17:30/18:00/18:30/19:30).
- v08 "Tebi stigne obavijest, i odmah vidiš svoj raspored." → ONE push, exactly that booking ("Mirza: Fade + brada, čet 3.12. u 17:30")
  → tap → Početna: Mirza's 17:30 row slides into today's list (6 termina, 102 KM = the rows).
- v09 pauses → unchanged (Dodaj pauzu → Pauza 13:00–13:30 → he sits with a coffee, the wall clock 13:05).
- v10 "… i znaš šta da popraviš." → the highlight moved from "↑ 12%" (a success) to the 78 % POPUNJENO card (11 empty slots = what
  to improve): stripe + pulse + a cream outline.
- v11 morning → unchanged flow; Friday's list: Mirza → Tarik (Mirza booked today now); Senad 19:00 = the time scribbled in the book.
- v12 CTA → unchanged.

**Delivered:** renders/v8-final.mp4 → video/Od 6 do 23 v8.mp4 (40.4 s, −14 LUFS). **NOT verified:** listened (measured only).
**Weakest:** the chat bubbles are small text on a ×1.3 phone; the install icon is ~90 px on screen.

## Round 9 — v9 (2026-12-03)

**User:** the opening must say "Jesi li ti frizer koji radi od jutra do mraka".
**What changed:** v01 "Jesi li ti frizer koji radi od jutra…" (06:00, dawn window) · v02 "do mraka," (the time-lapse races to night) ·
v03 unchanged "a koliko god radio, opet ništa ne stigneš?" (gap 1.0 → 1.5 so it starts as night falls; the DMs pile up under it).
Time-lapse min 3.6 → 3.2 s, swaps at +0.75/1.55/2.35. Everything after is v8, ~1 s earlier. Film 39.4 s.
**Delivered:** renders/v9-final.mp4 → video/Od 6 do 23 v9.mp4 (−14 LUFS). **NOT verified:** listened (measured only).

## Round 10 — v10 (2026-12-03)

**User:** improve the pace at the beginning.
**What changed:** no silence in the opening: gaps v01 0.3→0.12, v02 0.2→0.08, v03 1.5→0.3 (the 1.5 s hole after "do mraka" is gone);
the day races ON "jutra" (tl0 = the word, was the end of the line) and is shorter (3.2 → 2.4 s, swaps every 0.6 s); the night DMs pop
faster (0.25 → 0.16 s apart). The old chat: 5 slow bubbles (0.93 s apart) → 8 fast ones (0.54 s apart, ending "Može. Vidimo se.");
the book now writes "19:00 Senad + brada" and Friday's list has Senad 19:00 Fade + brada (20 KM → 79 KM). Film 37.9 s.
Timeline: 06:00 0–1.6 s · day 1.6–4.0 · DMs 4.1–5.3 · the phone lifts 6.3 · chat 6.8–10.6 · book 11.0 · Chairo 14.4.
**Delivered:** video/Od 6 do 23 v10.mp4 (−14 LUFS). **NOT verified:** listened (measured only).

## Round 11 — v11 (2026-12-03): the polish pass

**User:** likes everything; make it look better / more interesting, catch attention, decoration. (Story, voice, timing = v10.)
**What changed (lib/film.js "v11 POLISH" block + index.html layers):**
1. Hook: frame 0 punches in (the shop ×1.22 → 1 in 0.7 s, power3.out).
2. A living backdrop behind every app phone: 22 drifting warm light specks (seeded, one linear tween each + a twinkle) and a
   breathing cream glow behind the phone (#fx, hidden during the sharp coffee shot).
3. Time-of-day grade over the blurred shop: Analitika (20:14) sinks into deep blue night (#g-eve, multiply .55); the morning (07:40)
   glows warm from the window side with a slow sun beam (#g-morn screen 1.0 + #g-beam).
4. A glare sweeps over the glass every time a phone arrives (old phone, client, Kenan ×3, CTA).
5. The turn on "Čerom": a light flash, an expanding ring and 14 sparks (yellow + cream) from the logo; a shine over Besplatno.
6. The paper book: a pen comes in, strikes "17:00 Senad" out and writes "19:00 Senad + brada" (it follows the handwriting), then lifts away.
7. The end: a soft glow breathes on the logo and the word (a stripe on the full-width word showed as a white block → replaced).
**Checked:** snapshots 0 / 0.35 / 11.45 / 12 / 13.06 / 13.3 / 14.2 / 20 / 26.5 / 30 / 36.2 / 37; the 1 fps sheet's blank frame at
~23 s = the rack focus into the coffee shot (frame-by-frame: a clean cut, the phone never vanishes on its own).
**Delivered:** video/Od 6 do 23 v11.mp4 (37.9 s, −14 LUFS). **NOT verified:** listened (measured only).

## Round 12 — v12 (2026-12-03): camera moves instead of cuts

**User:** make the video flow: no cuts, camera movement (zoom in / zoom out) from one screen to the next, so it feels live and nothing pops.
**What changed (story, voice, timing = v11):**
1. Day → night: the 3D camera glides (arc lift) from the day framing into the night trolley shot (shop3d.js G0→G1), no swap.
2. Old way → Chairo: the camera flies into the old phone's glass (×3.4) while the paper book whips out bottom-left → the turn.
3. Brand → the client's phone: one tilt down. The brand card rises off the top as the phone rises in (rotationX 8 → 2).
4. Phone → phone (client → Kenan, Kenan → CTA): rail pans sideways with a small zoom-out dip in the middle, both phones on one rail.
5. Pauze: the camera flies THROUGH Kenan's screen into the 3D coffee shot, then pulls back out of it onto the phone at Analitika.
6. Evening → morning: a zoom into the screen (×1.95) carries us from 20:14 to the 07:40 lock screen.
7. End: the CTA chat recedes (scale 0.32) as the camera pulls back to the logo.
8. A gentle handheld drift on the whole film (#cam: ±0.3° rotation, ±6 px), so it never stands dead still.
**Checked:** snapshots at 3 points of every transition; a 2 fps contact sheet (snaps/q12/v12sheet.jpg) has no blank or popped frames.
**Delivered:** video/Od 6 do 23 v12.mp4 (37.9 s, −14 LUFS, TP −1.4). **NOT verified:** listened (measured only).

## Round 13 — v13 (2026-12-03): the camera dives onto the phone on the trolley

**User:** when the first phone is shown, flow into the phone on the desk; the camera moves so the phone ends up in the middle.
**What changed:** the 2D phone no longer lifts off the trolley. From the end of "…ništa ne stigneš?" (dive0 = oldIn − 0.55) the 3D camera
dives from the night shot down onto Kenan's phone lying on the trolley (arcs over, pitches down, rolls so the phone's top points up the
frame) and stops straight above it at the exact size + spot of the chat phone (1097 px tall, centre y 790) at dive1 = oldIn + 0.25.
The floating DM cards fly past the camera (scale 2.2 from the phone) as it dives; the 3D phone's "Poruke" inbox crossfades into the
2D Senad chat on top of it, and only then does the tray behind go soft. A soft whoosh on the dive. (shop3d.js shot() now can return `up`.)
**Checked:** snapshots 5.6 / 5.9 / 6.1 / 6.3 / 6.45 / 6.55 / 6.65 / 7.2 — the 3D phone and the chat phone line up at the handover.
**Weakest:** ~6.3 s, mid-dive, the tray fills the frame at a steep angle for a few frames (reads as motion).
**NOT verified:** listened (measured only).

## Round 14 — v14 (2026-12-03): smoothing + bug pass, ElevenLabs sheet

**User:** smooth everything, fix any bugs, make it look perfect; then send the ElevenLabs prompt line by line.
**Audit:** v13 at 4 fps (whole film) + 15 fps strips over every transition.
**Fixed:**
1. BUG: the pull-back out of the coffee shot showed a huge ghost of the Pauza screen (~25.1 s): L-day → L-stat swapped at statIn,
   after the phone was already back on screen → swapped at statIn − 0.14 (while the phone is hidden).
2. The dive onto the trolley phone rolled ~70° mid-air (the tray read as a spinning brown wall) → now an ORBIT round the phone: it swings
   to the phone's bottom edge while rising + pitching down, lands upright with no spin; the DM cards clear faster (0.22 s).
3. The coffee shot started nearly still (read as a crossfade) → it now arrives moving forward (from CZ+2.45, ease-out cubic) and settles.
**Left as is (intentional):** the time drum scans down the free times then lands on 17:30 ("i termin").
**Delivered:** video/Od 6 do 23 v14.mp4. ElevenLabs sheet: ELEVENLABS-PROMPT.md (Sara, v3, 4 parts, [playful] on every line).
**NOT verified:** listened (measured only); the voice is still the Goran stand-in until the Sara takes arrive.

## Round 15 — v15 (2026-12-03): the real voice (ElevenLabs Sara)

**User:** generated the takes (Downloads), match the film's flow to the audio.
**Takes:** 10 files (ElevenLabs_2026-12-03T09_26_15 … 09_29_32, Sara v3) → source/sara-raw/t01–t10. Take 1 = lines 1+2, take 2 = lines
3+4 → split at her own pauses (3.27 s after "mraka," / 2.50 s after "Ceiro,") → source/sara/v01, v03, v04, v05 … v13.wav (one per line).
**Config:** voice.provider "files" (parakeet word times → source/sara/words.json, all 12 match the script); tempo 1.0 (her rhythm, no
speed-up); v01 = "…od jutra do mraka," (v02 dropped), v12 split into v12 "Znaš frizera kojem ovo treba?" + v13 "Pošalji mu ovaj video.";
"Čero" → "Ceiro" in the script; the cues re-pointed (tl1 → end of v01, the turn on "Ceirom", send/logo on v13). Gaps inside a split take
= her own pause (v03 0.12, v05 0.15). maxLength 46 → 52. The Goran stand-in kept as voiceStandIn.
**Film:** 44.3 s (was 37.9). Every cue follows her words; audited at 2 fps.
**Weakest:** the slower voice leaves calm holds: the home screen while the app installs (16.5–18.8), Analitika after the count (31–33),
the morning list (36–38). Each still has the drift/particles; none is frozen.
**NOT verified:** listened (measured: −14.1 LUFS, TP −2.1).
