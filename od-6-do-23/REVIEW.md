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
