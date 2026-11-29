# Chairo — "Kako radi" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 3 · 2026-11-29 · renders/v3.mp4 → renders/kako-radi-v3-final.mp4

**Your notes**:
-

**Input:** the coordinator's fix after looking at v2's frames. At the mirror → app push (≈ 12.1–12.5 s) the palm and arm faded to
~40 % over the chair: a double exposure, banned in memory.md "Never do".

**Changed**
- **The hand stays fully opaque and physically leaves.** At `push` it lets go and slides down along his forearm, out of the frame
  in 0.4 s (`cues.handOut`, 12 frames, power2.in). Mirza's back (foreground) leaves downward over the same 0.4 s.
- **No crossfade.** Once the hand has gone (12.37 s), the app stage **slides up from the bottom** over the shop, behind the phone:
  an opaque wipe, 0.4 s (`cues.stageIn`, 12 frames, power3.inOut, 12.42 → 12.82). The floor shadow comes up with it. Round 2's
  0.55 s background dissolve and the hand's opacity tween are gone.
- **Whole-film sweep for partial-opacity overlaps of people / hands / phones:**
  - Kenan's smile: the neutral and smiling mouths cross-faded over 0.25 s (two mouths at once for 7 frames). They now swap in 0.1 s (3 frames).
  - Nothing else: phones, hands and people always cut, slide or move opaque.
  - The remaining fades are UI and type only: subtitles (0.1 s), the tap dot, stripes, "Viđeno", the dissolving chat bubble, the
    Termini header slide, the lock-screen clock + reminder before the unlock, the end-card lines.
  - The turn's room-to-cream veil fades a background (window, lamp, sofa) into flat paper, with nothing seen through it.

**Measured**
- length **36.333 s** (1090 frames); final **−14.0 LUFS, −1.9 dBTP** (AAC), LRA 2.8 (audio unchanged from round 2)
- voice over music: min **11.4 dB** (unchanged); `npm run check`: **0 errors** (same warnings as round 2)
- frame audit (all frames): **no 1-frame spikes**. Hard changes are the 4 intended cuts. The new transition shows as motion: the hand
  leaving at 12.20–12.33 s (d 13–17) and the wipe at 12.57–12.60 s (d 14–18).
- ±6-frame strip (frames 354–395, 11.8–13.17 s): `snaps/v3/strips/push-12.0s.jpg`. Single frames at 12.1 / 12.3 / 12.5 / 12.7 s:
  `snaps/v3/frame-at-*.png`. Contact sheet: `snaps/v3/contact-sheet-1.jpg`.

**Not verified:** as round 2 (sound measured only, not heard; the QR not re-scanned with a phone).

**Weakest shot now:** the hand leaving (12.0–12.37 s). It is opaque and quick, but for ~6 frames the palm, usually hidden behind the
phone, shows as a plain tan shape as it drops away. A drawn "let go" pose (fingers opening) would read better.
Runner-up: the plain wall above the mirror in the hook.

**Edit points:** `config.js cues.handOut` (hand exit), `cues.stageIn` (the stage wipe); `lib/film.js` "scenes" block (the wipe), S4 block (the hand).

## Round 2 · 2026-11-29 · renders/v2.mp4 → renders/kako-radi-v2-final.mp4

**Your notes** (timestamp + what you felt):
-

**Input:** `handoffs/critique-1.md` (41 items from 4 critics + the orchestrator). Built without questions, as asked.
Voice (edge Goran +10 %) and script words unchanged; only gaps and subtitle chunking changed.

**Built / measured**
- length **36.333 s** (1090 frames, 1080×1920, 30 fps, H.264 + AAC 256k); round 1 was 38.23 s
- final: **−14.0 LUFS integrated, true peak −1.9 dBTP** after the AAC mux, LRA 2.8 LU
- stems: voice −19.7 LUFS · music −17.7 · fx −25.7
- **voice over music, per line** (LUFS of the stems over each line): v01 13.6 · v02 14.0 · v03a 11.4 · v03b 13.2 · v04 12.8 ·
  v05a 13.2 · v05b 12.4 · v05c 12.4 · v06 13.6 · v07 11.9 · v08a 14.4 · v08b 11.9 · v09 13.5 dB → **min 11.4 dB** (round 1: 4–6 dB from v06 on)
- **music in the gaps between lines**: after build 1 (turn) −20.0 LUFS · after build 2 (Zakazano) −12.6 LUFS → **+7.4 dB step**;
  end card −12.3 LUFS (round 1: −19), troughs between hits ≈ −42 dB (round 1: −50…−65)
- `npm run check`: **0 errors**. Warnings: 30 safe-zone flags from the checker's platform models (its Instagram/TikTok bottom band is
  taller than the brief's 420 px: "Nastavi" at y 1352–1384 is flagged although taps are at y ≤ 1384 as the critique asked; status-bar
  times at the top; TikTok right edge on the end card lines), 2 contrast flags on the QR card's printed micro-type seen through the
  scanner, 1 type-floor flag on "chairo.app" printed on the card (15 px, texture), 1 "line unread" on "ni čekati da odgovorimo"
  (1.13 s: it is up exactly as long as it is spoken; the words and voice are fixed)
- **frame audit** of the delivery file (all 1090 frames, 180×320, diff i−1 / i / i+1): **no 1-frame spikes**. Hard changes only at the
  4 intended cuts (1.733 hook → chat, 7.133 Chairo → mirror, 31.167 Termini → shop, 33.433 → end card). Everything else above the
  threshold is motion (the phone rising 8.2–8.37, the push/dissolve 12.4–12.47, the 1/3 screen push 15.1–15.2, the lock slide 27.1–27.23).
  The first audit caught a 4-frame jump zoom at 28.83–28.93 (Termini push-in only 0.12 s long): fixed (0.85 s), re-rendered, re-audited.
- ±3-frame strips around every cut and every screen transition (14 places): `snaps/v2/strips/` (A/B/C.jpg + one strip per frame
  number). Looked at all of them at ¼ resolution (the numeric audit covers the 1-frame cases): no leftovers, no double exposures
  between screens, subtitles never cross a cut, fingers stay over the phone frame.
- contact sheet (24 frames): `snaps/v2/contact-sheet-1.jpg`; single frames at the key moments: `snaps/v2/frame-at-*.png`

**Critique items → what happened**

A. Hook
1. **Done.** S1 camera 1.35 → 1.45 (push toward the phone); the counter is 18.7 % of the frame (top at y 1562).
2. **Done.** Shop phone 160×330 → 100×202 (palm-sized next to Kenan), silver rim + lit blue-grey call screen, "Dolazni poziv" 13.5 px
   bold white (≈ 19 px on screen), right edge at x ≈ 862 (< 930).
3. **Done.** The brass strip low on the counter (the "seam") is removed.
4. **Done.** First subtitle chunk is on from frame 0; its fade ends at 1.673 s (cut 1.706). Rule in film.js: no chunk ever crosses a hard cut.
5. **Done.** Arm split at the elbow: the sleeve is rolled above a skin elbow, the forearm works the clippers in short eased strokes
   up the temple (0.7 s cycle, slow up / quick back) + a slight sway from the shoulder, baked per frame. Apron badge redrawn: a cream
   comb + silver scissors standing in the pocket (no rings).
6. **Done.** Claps on 2 + 4 and the shaker from frame 0 (shaker +7 dB and longer everywhere; round 1 sat ~−60 dB between hits).

B. Messenger
7. **Changed differently.** The phone is 1.14 → 1.2 (+5 %) and the chat type +20 % (bubble 25 → 30 px), "Viđeno" 15 → 21 px bold
   #3E3B36 (round 1: 45 % grey). A full 1.2× phone would have put the hand on the subtitle (item 8); the punchline is ~1.45× larger now.
8. **Done.** Phone top ≈ 172 px from the frame top (round 1 ≈ 90). Subtitles while the hand-held phone is in the shot sit at y 1396
   (box ends ≈ 1492, above the 420 px band) and clear the palm (palm bottom ≈ 1300); in the hook they stay at y 1150.
9. **Done.** Tapered fingers (thick at the knuckle, rounded narrower tips), a nail on every tip and on the thumb, a soft crease per
   finger, an outline between fingers; ~13 % smaller; still drawn OVER the frame.

C. Turn
10. **Done.** The room fades to plain cream (veil 0 → 1) and finishes before the first letter of "Chairo".
11. **Done / partly different.** v02 gap 0.35 → 0.2, v03a gap 0.55 → 0.35; the glide starts 0.3 s after the dissolve and is ONE
    accelerating move (1.2 s) that ends on the frame the phone leaves the picture; the whoosh peaks on that frame (cue `whoosh`).
    "Chairo" does not start while the phone exits: it builds on "Čero" so the second subtitle chunk gets its reading time (item 12)
    and ends as the word lands. Between them ~0.5 s of the room dissolving to cream (moving, not still).
12. **Done.** v02 = "Termine kod nas sad zakazuješ" / "preko aplikacije Chairo."; the second chunk ends when the last letter lands
    (`capEnd: "chairoLand"`). Back-to-back chunks now swap in one frame (round 1 had a 1-frame empty gap + fade dip between them).

D. Mirror / QR / join
13. **Done.** A real barber chair (padded headrest on a chrome post, tufted leather back with piping, padded arms on chrome posts);
    Mirza seen from behind in the foreground (back of the head, ears, nape, hood, shoulders; soft focus, own parallax); the card moved
    further into the mirror and the framing is 2.3× (wall now ≈ 15 % of the frame, round 1 ≈ 40 %).
14. **Done.** "Prvi put?" ends before the phone comes up (`capEnd: "phoneUp"`); the next chunk waits until the phone has settled
    (`capStart: "phoneSet"`; v03b gap 0.2 → 0.45 for this).
15. **Done.** The viewfinder is live: its picture is tied to the phone's height (the card comes down into it as the phone settles,
    then it sways with the hand and steadies on the scan). It is dark (camera starting) until the phone covers the printed card, so
    only one card is ever visible.
16. **Done.** The sheet slides up on `scanLock` (0.42 s) and is on screen 1.5 s before the tap, 1.1 s of it fully settled (tap now on "nas"); a slight
    push-in (1.2 → 1.24) while it is up; buttons raised 34 → 56 px above the screen bottom (sheet 430 → 470 px).
17. **Done (slide + dissolve).** During the push the hand slides out along the forearm and dissolves (~9 frames), Mirza's back leaves
    downward, and the app stage DISSOLVES in behind the phone (0.55 s) instead of a hard background cut.

E. App section
18. **Done.** One baked camera over the whole stage: per beat an eased push toward the active area (Početna → Zakaži termin 1.86×;
    1/3 Kenan + Nastavi 1.56×; 2/3 drum 1.6×; 3/3 drums 1.6×; Zakazano card 2.02×; lock screen reminder 1.98×; booked Početna with
    the menu 1.55×; Termini action row 1.92×). The phone top always sits at 118 px (never against the frame top); the floor shadow
    follows the phone. Every move is ≥ 0.6 s, sine.inOut.
19. **Done.** Stage base 1.62 → 1.5, phone top 118: the bottom menu sits at y ≈ 1300–1330, "Nastavi" / "Zakaži · 20 KM" ≤ 1384.
20. **Done, with one variation.** The stripe is now a crisp band (solid 52 % white, 6 px soft rim, row height) that sweeps over the
    WHOLE row and rests on it (0.2–0.45 s), text keeps its colour. On the filled "Zakaži termin" button the band runs BEHIND the
    button (9 px taller each side), so the row is framed in white and the white type keeps its contrast (a band over it gave white on
    light grey).
21. **Done.** "Zakaži termin" stripe at 13.96 s (the voice says "Zakaži termin" from 14.01); Zakazano: the headline stripe at "Zakazano"
    (+0.08 s, the screen has settled), then Dan, then Vrijeme.
22. **Done.** Zakazano is on screen 21.52 → 24.18 = 2.66 s (round 1: 1.7 s). `unlock = L.s("v08a")`, v08a gap 0.85 → 0.4.
23. **Done.** v06 gap 0.9 → 0.6; v04 gap 1.65 → 1.2; push at `L.e(v03b) + 0.2`.
24. **Done.** The hero dims to 50 % black during the Zakaži termin stripe; all board portraits get dot eyes, brows and a small mouth;
    the big hero portraits are framed head + shoulders (`meet`) instead of a face-filling crop.
25. **Done.** The tap lands on the name "Kenan" (`#dz-kname`).
26. **Done.** At unlock the clock, date and reminder fade (0.16 s) before the wallpaper slides up; the status-bar "18:01" fades in after the slide.
27. **Done.** The Termini header is laid out so its hero card sits at exactly Početna's y (measured, gap adjusted at runtime); on the
    tab switch only the header changes: Početna's header slides out left, Termini's slides in from the right, the deadline line fades in.
28. **Done.** One stage colour; the dusk tint is gone (the lock-screen wallpaper says evening).

F. App copy / truth (bsaas-app i18n over dizajn.html)
29. **Done.** "Prvi slobodan termin:" / "danas u 15:30" (home.hero.firstFree; 28 px so it fits the card).
30. **Done.** The time drum starts at 15:30 (Danas 15:30 → … → 17:30), matching "danas u 15:30" / "danas od 15:30".
31. **Done.** "Cijene od 12 KM" (home.servicesFrom) and "Upute do salona" (home.directionsSubtitle).
32. **Done.** The "Tvoje" chip is dropped: service-picker.tsx only adds the "Uobičajeno" chip when the client has booked before
    (`if (mine.length)`); Mirza is new.
33. **Done.** Petak, 11. decembar (Zakazano, from `config.app.bookDate`); lock screen Četvrtak, 10. decembar 18:00; drum Pet 11. / Sub 12.
    / Pon 14. ("Danas" = srijeda 9.); deadline "pet 11.12. u 15:30". Weekdays checked (`date`, 2026).

G. Closing shop shot
34. **Done.** Mirza is in the chair from the first frame (no drop, no bob); he looks up to Kenan; no sit thud (nothing lands).
35. **Done.** Kenan's arm: mustard sleeve rolled to the elbow (same as his other arm), tapered forearm, an OPEN hand lying on Mirza's
    shoulder with the fingers draped over it, from the first frame. Mirza's hands are below the counter (no mitts).
36. **Done.** S9 at 1.35 → 1.4: counter 19 % of the frame; the subtitle (y 1396) sits on the torsos, not on any hand.

H. Sound
37. **Done.** The duck pulls the music to a FIXED floor (measured on a high-passed copy ≈ loudness, so claps/snips count) while the
    voice speaks, with a 0.16 s look-ahead and a 70 ms attack: every line 11.4–14.4 dB over the music (see above).
38. **Done.** Build 2 (Zakazano) is +7.4 dB over build 1 in the gaps; build 1 lands on "Čero" (claps double, four on the floor). The hook
    has no gap between lines to measure in (v01 → v02 is 0.2 s).
39. **Done.** "Zakaži · 20 KM" tap = haptic only; chime 0.55 → 1.7 (+9.8 dB); chime and the music accent land on the same frame (`build2`).
40. **Done.** One tick per drum landing (3), +10 dB (0.22 → 0.7).
41. **Changed differently.** `endHold` 0.65 → 0.45, full groove under the logo, one clean hit on the frame the chair is fully drawn
    (`drawn`), a quiet room tone under it so there are no holes. `endSeconds` 3.5 → **2.9** (not 2.5): at 2.5 s the closing lines would
    be up 1.3–1.8 s, under the 2 s a closing line needs (checker); at 2.9 every line is up ≥ 2 s and nothing sits still for long.

**Also changed**
- Subtitle rules in film.js: a chunk's in/out snaps to a cut so no subtitle is ever one frame in the wrong scene; back-to-back chunks swap in one frame.
- build.mjs: `line.capStart` / `line.capEnd` (cues) for the first / last subtitle chunk of a line; the duck floor (`music.floorDb`),
  section gains in config (`music.sections`).
- dz-extract.py: app copy, the Uobičajeno-chip rule, hero framing, faces, `#dz-kname`, `#dz-homehero` (run it again after board changes).
- NARACIJA.md: length, dates, chunking.

**Not verified** (sound is measured, not heard):
- How the whole mix sounds: the louder shaker, the claps under the hook, the build-2 level (−12.6 LUFS in the gaps is hot on purpose:
  the payoff), the end-card room tone, the chime at 1.7. Listen once on a phone speaker.
- The stand-in voice (Goran): unchanged from round 1, still not heard.
- The QR on the mirror card moved (same code): not re-scanned with a real phone (matrix unchanged from round 1, verified then).
- Instagram's own overlay on a real phone: the safe zone is respected by the brief's numbers only.
- Strips around transitions were checked at ¼ resolution plus the numeric audit, not all at full resolution.

**Weakest shot:** the push from the mirror into the app (≈ 12.0–12.8 s). The hand slides out and dissolves over ~9 frames, so for a
moment a semi-transparent palm sits under the phone, and the shop (chair, mirror) cross-dissolves into the sage stage. It reads as a
transition, but it is the least clean moment. Next: draw the hand letting go (fingers opening) instead of a dissolve, or end the shop
shot on a tighter push where the hand is already out of frame.
Runner-up: the hook has ~250 px of plain terracotta wall above the mirror (the counter rule pushed the framing down); a shelf or a
lamp up there, or a slightly taller mirror, would fill it.

**Edit points**
- words / pauses → `config.js vo[]` (gap; `capStart` / `capEnd` for subtitles) · when things happen → `config.js cues`
- music: `config.js music` (`sections` = gain per section, `floorDb` = level under the voice) · sounds → `sfx / sfxLists / ambience`
- app copy → `config.js app` (`bookDate`, `lockDate`, `until`, `days`, `times`) · board screens → `tools/dz-extract.py` → `lib/dz.js`
- camera on the app stage → `lib/film.js` "S5–S8" `SEG` list (start, duration, framing via `stageF(point, scale, rotationY)`)
- story framings → `lib/film.js` `HAND`, `HAND4`, S1 `S0/S1`, S4 `M0–M2`, S9 `V0/V1`; subtitle y → film.js subtitles block (1150 / 1396)

## Round 1 · 2026-11-29 · renders/v1.mp4 → renders/kako-radi-v1-final.mp4

**Your notes** (timestamp + what you felt, in your own words; "feels slow at 0:07" is perfect):
-

**What was built** (whole film, end to end, no stops: the direction and script came from SPEC.md)
- **0:00 hook** (frame 0 = thumbnail, full light): flat illustrated shop (terracotta wall, teal tiles, big brass arched mirror,
  fluted wood counter in front). Kenan (mustard shirt, brown leather apron) mid-cut with clippers on a caped client; on the
  counter the shop phone buzzes on its stand, generic "Dolazni poziv" screen, nobody picks up. Slow push toward the phone.
- **0:01.7** cut → Mirza's phone in his RIGHT hand (navy hoodie cuff; thumb up the right edge, fingertips over the left edge,
  forearm to the bottom right, fingers drawn OVER the frame): a generic cream/coral messenger, chat "Brko Barber", his bubble
  "Imaš li slobodno sutra?", "Viđeno" fades in on "odgovorimo". No reply.
- **0:04** turn: bubble + "Viđeno" dissolve, the phone glides down out of frame, the room fades to plain paper, **Chairo** builds
  letter by letter, a thin terracotta bar draws under it (music builds here).
- **0:07.4** cut → the same mirror, close: the printed card "Zakaži preko Chairo" with a **real QR (https://chairo.app)**.
  His phone rises with the in-app scanner open; the camera view is the actual shop drawing (an SVG `<use>` of the same world),
  so the card is in the viewfinder. Scan → sheet "Tvoj salon / Je li ovo tvoj salon?" (shop card, message, "Pridruži se: Brko
  Barber" / "Nije moj salon") → tap → Početna pushes in with "Dobro došli u salon Brko Barber". The camera pushes into the
  phone and **match-cuts** (same phone, same spot, same screen) to the app stage.
- **0:13.2–0:32.2 app stage** (soft sage wall, cream floor, one phone, slow eased camera drifts with a few degrees of 3D turn):
  stripe over **Zakaži termin**, tap → 1/3 "Kod koga ćeš?" tap Kenan, Nastavi → 2/3 "Kenan mi radi…" the drum rolls Fade →
  **Fade + brada 20 KM**, Nastavi → 3/3 the day drum rolls to **Pet 9.**, the time drum to **17:30**, the title fills in
  "Kenan, fade + brada, u petak u 17:30" → "Zakaži · 20 KM" → **Zakazano** (check pops, music's biggest section, chime),
  stripe over Dan, then Vrijeme → the screen sleeps → lock screen **Četvrtak, 8. oktobar 18:00**, the stage warms to evening,
  notification **"Sutra imaš termin" · "Fade + brada · Kenan, sutra u 17:30"** + stripe → unlock → Početna with the booking →
  tap the calendar tab → **Termini** (Nadolazeći, the booking card, "Pomjeranje i otkazivanje moguće do pet 9.10. u 15:30"),
  stripes over **Pomjeri** and **Otkaži** on the words.
- **0:32.2** cut → the shop, same mirror and QR card: Mirza (navy hoodie) sits down in the chair, Kenan puts his hand on his
  shoulder and smiles. "Vidimo se u stolici."
- **0:34.7 end card**: dark, the chair draws stroke by stroke, "Chairo", "Brko Barber · Ferhadija 12", "Zakaži za par sekundi",
  chairo.app (slow drift, never a static frame).
- Subtitles only on the story (v01–v03, v09): solid dark box just below centre (y 1132), one line per chunk, centred.

**Creative / truth calls I made (no questions asked, per the brief)**
1. **Join flow = the app's real in-app QR flow**, not the invite-link flow: `QrScanner` → `ShopConfirmDrawer` (auth.ts
   joinShop / qr / confirmShop + home.ts "Tvoj salon"), then Početna with the hero label **"Dobro došli u salon {shop}"**
   (home.ts hero.welcome, what the app shows right after joining). The brief listed invites.ts "Tvoj poziv vodi u" /
   "Pridruži se" / "Ne sada" + the success screen; in the app those belong to a friend's invite link
   (invite-confirm-drawer.tsx), while a scanned shop QR goes through shop-confirm-drawer.tsx. The scanner screen is rebuilt in
   the board's style (title "Pronađi svoj salon", "Zatvori kameru" / "Na pultu ili ogledalu u salonu", the square camera view
   with four corners like qr-scanner.tsx, "Usmjeri kameru prema QR kodu u salonu."); the code field above it is left out so no
   shop code is ever on screen.
2. **Booking = the design board's own booking** (dizajn.html section 1, screens lifted verbatim by `tools/dz-extract.py`):
   Kenan · Fade + brada · 45 min · 20 KM · Petak, 9. oktobar · 17:30–18:15. The board HAS a service step (2 · Usluga), used as is.
   Edits to the board copy for a first-time client: "Fade, brade · tvoj frizer" → "Fade, brade"; "45 min · tvoje uobičajeno" →
   "45 min"; "Ćao Dino" → "Ćao Mirza"; "Dobrodošlica u Brko Barber" → the app's "Dobro došli u salon Brko Barber";
   Plaćanje "u salonu" → "U salonu" (bookings.ts payAtShop). Fade's price/duration on the drum (15 KM, 30 min) come from the
   board's Raspored / Analitika (Adnan "Fade · 15 KM", 16:00–16:30). No new prices.
3. **Reminder matches the booking**: "Fade + brada · Kenan, sutra u 17:30" (copy.ts booking_reminder: `<service> · <barber>,
   sutra u <time>`), at **18:00** the evening before (the push migration sends `evening` at 18:00 shop time the day before).
   The SPEC example "Fade · Kenan, sutra u 17:00" was only an example; the booking on screen is Fade + brada at 17:30.
4. **Termini tab**: built from board parts (the booked Početna's hero card with Pomjeri / Upute / Otkaži, the board's
   segmented control) + real copy (bookings.ts tab "Termini", list "Nadolazeći" / "Prošli" / "Sljedeći", cancelUntil
   "Pomjeranje i otkazivanje moguće do …"). The deadline **value** "pet 9.10. u 15:30" (2 h before) is a demo value: the
   shop sets it; it had to fall after the 18:00 reminder for v08 to make sense. Hero chips "Sutra · petak" / "Još 23 h"
   (home.ts hero.inHours). The booked Početna drops the board's "Opet isto?" and "Kosa" cards (no previous visit yet).
5. **Script**: words unchanged. v03, v05, v08 split into parts at "?" / commas (edge-tts pauses ~1.3 s after every "?";
   each pick gets its own beat on screen). "QR" is spoken "ku-er" (edge-tts swallowed "QR"), subtitle shows "QR";
   "Chairo" spoken "Čero", shown "Chairo". Subtitle chunks are cut short (≤ 24 characters) so each stays on ONE line.
6. **Length 38.2 s** (brief: ~35 s target, max 42). Voice rate +10 %, gaps trimmed; I kept the app section unhurried (the user
   rejected a rushed app part before) rather than force 35 s. Cutting to ~35 s: drop v08a "Ne stižeš?" and its gap (−1.9 s).
7. **People**: Kenan (crop + beard, mustard shirt, brown leather apron) is the same drawing in S1 and S9; Mirza (quiff, no
   beard, navy hoodie) is his hand in S2/S4 and the whole figure in S9; the S1 client is a third face under a black cape.
   All bodies are cut by the counter. S9: Kenan's hand lifts to Mirza's shoulder after he lands (a two-bone arm, baked per
   frame) instead of a stiff hanging arm.
8. **Shop phone** in S1: generic call screen ("Dolazni poziv", grey avatar, red/green buttons), no brand, no number.
   It is not on the counter in S9 (another day; it sat half out of the S9 frame).
9. **Music**: percussion only, synthesized in `tools/build.mjs` (kick, hand claps, 16th shaker, knuckle knocks on wood, finger
   snaps, scissor snips); the old bass/marimba/keys/pads/bells are gone. 108 BPM grid from frame 0, never stops at a cut;
   sections: hook (kick 1+3, snaps, knocks) → **build 1 on "Čero"** (four on the floor + claps) → **build 2 on Zakazano**
   (extra kick, doubled claps, knock fills, more snips) → half time under the end card; each build lands with one accent hit
   after a short knock roll. Ducked −11 dB under the voice.
10. **Sounds** (one per beat): buzz (shop phone), whoosh (turn), haptic (QR read), click + haptic per tap, a soft tick per drum
    detent, chime (Zakazano), notification (reminder), a soft thud as Mirza sits. Room tone: shop ambience + clipper under S1,
    shop ambience under S4 and S9. All real files from assets/sfx (buzz-1.59.wav copied from chairo-307/assets/sfx).
11. **No cross-fades between screens** (they read as double exposures): pushes slide an opaque screen in from the right, the tab
    switch is instant, the sleep goes through black. The evening is a warm multiply tint on the stage only.

**Built / measured**
- length **38.233 s** (1147 frames, 1080×1920, 30 fps, H.264 + AAC 256k)
- final: **−14.1 LUFS integrated, true peak −1.9 dBTP**, LRA 2.4 LU (`renders/kako-radi-v1-final.mp4`; mix.wav −14.0 / −1.9).
  Limiter now targets −1.6 dBTP in the WAV (the first mux measured exactly −1.0 after AAC).
- stems (integrated): voice −19.7 LUFS · music −22.1 · fx −26.8. Music by section (ducking included): hook −28.0 · after build 1
  −23.7 · after build 2 −21.0 · end card −22.4 → each build is audibly bigger (+4.3 dB, +2.7 dB).
- `npm run check`: **0 errors**; warnings: 26 safe-zone flags (TikTok / YouTube Shorts models: status bar at the top, the
  phone's bottom buttons, right column; by the brief's numbers all key text sits above y ≈ 1465 (≥ 455 px clear of the bottom) and left of x 885), 2 contrast
  flags on the mirror card's tiny print measured through the scanner dim, 2 "line unread" on short subtitle chunks that follow
  the voice (0.8–1.1 s), small type on the QR card ("chairo.app", 11 px: printed texture), 1 lint note on the stripe's z −1.
- **Frame audit** (all 1147 frames of v1, 180×320, diff vs i−1 / i+1 / i−1 vs i+1): **no 1-frame spikes**. Hard changes only
  at the 5 intended cuts (1.733, 7.467, 13.233, 32.267, 34.733 s). Strips of ±3 frames around every cut and every screen
  transition looked at: no leftovers, no double exposures (two cross-fades found and replaced: scan → Početna and the
  Termini tab switch), the match cut lands on the same phone position, fingers stay over the frame.
- QR: `tools/qr.mjs` (own encoder, version 2-M, mask 6) matches the Python `qrcode` package module for module for all 8 masks.
- voice: stand-in (edge-tts Goran +10 %).

**Not verified** (sound is measured, not heard):
- How the Goran stand-in actually sounds: "ku-er", "Čero", and the split lines "uslugu," / "dan i vrijeme." (separate TTS
  takes; the intonation may sound list-like). Listen once; the final voice is meant to be your recording.
- The percussion's feel (groove, the knock/snip timbres, whether the claps are too dry) and the sfx balance: only measured.
- QR scanned with a real phone off the screen: not tried (matrix verified, see above). Best chance: pause at ~0:08.
- Instagram's own overlay on a real phone (the safe zone is respected by numbers only).

**Weakest shot:** the hook (0:00–0:01.7). It is short, the bottom 40 % is plain counter, and Kenan's cutting arm is stiff.
Next: frame S1 tighter (the camera at ~1.15 from frame 0 on Kenan + the ringing phone), give the hook ~0.5 s more (v01 gap),
and redraw the cutting arm with the elbow higher.
Runner-up: the end of the app part feels like a lot of taps in a row (16–22 s); if it reads rushed, add 0.3 s to v05b / v05c gaps.

**Edit points**
- words / pauses → `config.js vo[]` (gap) · voice → `config.js voice` (rate) · when things happen → `config.js cues`
- the shop for another barbershop → `config.js shop` (name, address); the end-card lines → `config.js endCard`
- app copy (join sheet, reminder, deadline, drums) → `config.js app` · the board screens → `tools/dz-extract.py` → `lib/dz.js`
- the QR's content → `config.js qr.url`, then `node tools/qr.mjs`
- sounds → `config.js sfx / sfxLists / ambience` · music arrangement → `tools/build.mjs` "music: PERCUSSION ONLY" (section
  gains `SG`, volume `config.js music.volume`)
- camera framings → `lib/film.js` (HAND, ST0, S1–S5; shop: `frame()` calls in S1 / S4 / S9)
- known limit for another shop: the board's own shop logo in the app header (the Brko Barber moustache mark) and the board's
  portraits stay; only the name and address are swapped.
