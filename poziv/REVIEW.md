# Chairo — "Poziv" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 11 (2026-11-28) → `renders/v11.mp4` (hand anatomy only; picture change only, audio identical to v10; v1–v10 untouched)
**Change (user v10 note):** the phone hand was a left-hand grip (thumb left, fingers right) on a forearm + sleeve entering from the
bottom RIGHT, so with the clipper arm (top right) Kenan had two right arms. Now the phone is in his **LEFT** hand, seen over his shoulder.

- `lib/film.js`, phone-hand block only (`#hand-back` / `#hand-front`, rig units, so it rides the rig transform in every framing):
  - **removed** the bottom-right sleeve + forearm and the palm blob that stuck out right of the phone;
  - **back layer (under the phone):** mustard sleeve (`#B98A2E`, same as the clipper arm) + forearm entering from the bottom LEFT,
    wrist under the phone's lower-left corner, one palm shape behind the phone: thenar bulge left of the phone, heel of the hand visible
    under the phone bottom (with a soft contact shadow), ulnar edge running up behind the right edge to the finger bases;
  - **front layer (over the bezel):** a short two-segment thumb up the LEFT edge, tip over the bezel (clear of the time labels);
    four fingertips curled over the RIGHT edge as before (over the bezel, not over row text), now index → little getting smaller
    (68/68/62/52 thick) with the little finger low on the edge (y 118 → 320 of ±422). Same skin tones (`KEN.skin`), flat fills.
- Clipper arm, camera framings, timing, captions untouched. `npm run build`: mix.wav / timing.js unchanged.

**Measured:** check 0 errors (77 warnings, same as v10). v11: 1171 frames, 1080×1920, 30 fps. Decoded audio PCM md5 v11 = v10
(`f19faa514e218649cfa472e68547ff57`). Full-frame audit (all frames, 270×480 diff vs i−1 / i+1 / i−1 vs i+1): **no 1-frame spikes**; the
jump list is frame-for-frame the same as v10's (split, push, sheet up/down, pull-back, dim/sveska, cut to dark). Tiles looked at: split
f130–155, push f362–401, sheet f484–503 / f560–579, pull-back f678–717, dim f728–755 (hand moves with the phone, no pops). Full-res stills
at 1.0 / 3.5 / 7.0 / 12.5 / 15.5 / 17.0 / 19.5 / 22.5 / 24.0 s. Delivery `renders/poziv-final.mp4` rebuilt from v11 (picture stream md5 =
v11): −14.1 LUFS, −1.3 dBTP.
**Not verified:** how the hand reads on a phone screen at arm's length. **Weakest:** in the opening MED / split framings only the thumb tip
and fingertips are in frame (the palm and sleeve are below the frame edge); the sleeve shows only in the full-screen app framing (bottom-left corner).

## Round 10 (2026-11-28) → `renders/v10.mp4` (app reframing only; picture change only, audio identical to v9; v1–v9 untouched)
**Change (user v9 note):** 0:13–0:24 the zoomed-in phone sat too high (top bezel / Dynamic Island / header cut by the frame top, strip
of hand at the bottom), so the eye went to the top. Now the whole phone is in frame with margin and the active rows sit at the centre.

- **Framing** (`lib/film.js` camera block; effective on-screen scale = rig × `#cam` 1.12):
  - FULL (push-in end) `{x −22, y −98, rot −3.2, scale 1.786}` → `{x −27, y −86, rot −3.2, scale 1.571}` · on screen ≈ 2.00× → **1.76×**
  - FULL2 (end of the slow drift, = pull-back start) `{x −22, y −126, rot −3.7, scale 1.8}` → `{x −27, y −89, rot −3.7, scale 1.589}` ·
    ≈ 2.02× → **1.78×**; the drift is now ≈ 3 px up instead of ≈ 31 px.
  - "Kome zakazuješ?" sheet: the v3 `#cam` raise (y 0 → −60 on `sheet`, back on `sheetDown`) is **removed**; the sheet uses the same framing
    (Dalje now ≈ y 1470 without it, clear of the bottom band). Push (SPL2 → FULL) and pull-back (FULL2 → PULL) are the same single tweens,
    only their in-app endpoints moved, so both stay one continuous move.
- **Measured on the render** (frames 398–682, dark-bezel scan of the top rows): phone top **≥ 92 px** below the frame top on every frame
  (v9: 0 px, cut on every frame). At rest: top bezel ≈ y 85–140, 13:00 Mirza row ≈ y 950, 14:00 row (Slobodno · Zakaži → Senad) ≈ y 1045,
  Dalje ≈ y 1470, phone bottom ≈ y 1635. Row names ≈ 26 px cap height at 1080 (≈ 17 px at 720p), readable. "+ Zakaži" moved in from x ≈ 850
  to ≈ 760 (less into the side rail). Fingers still over the right bezel, clear of the row text.
- Audio: `npm run build` left `mix.wav` / `timing.js` byte-identical (no cue changed); decoded audio PCM md5 of v10 = v9
  (`f19faa514e218649cfa472e68547ff57`).

**Measured:** check 0 errors (77 warnings, same count/kind as v9: safe-zone on phone UI text; in the app stretch only the 19.5 s sample:
"12 KM" TikTok right edge, the hidden sheet's "Senad" field, status clock top edge). v10: 1171 frames, 39.03 s. Full-frame audit (all frames,
270×480 diff vs i−1 / i+1 / i−1 vs i+1): **no 1-frame spikes**; jump flags all intended (same list as v9: hook fade, split, captions, push
f370–397 ramping smoothly up and down, sheet up f487–498, sheet down/landing f565–576, pull-back f686–716, dim/sveska, cut to dark, logo).
Tiles looked at: push f362–400, sheet up f484–502, sheet down + landing f558–596, pull-back f678–716; before/after stills at 13.5 / 15.5 /
16.9 / 18.2 / 19.5 / 21.5 s. Delivery `renders/poziv-final.mp4` rebuilt from v10 (picture stream md5 = v10): −14.1 LUFS, −1.3 dBTP.
**Not verified:** how 1.78× reads on a real phone at arm's length (text is smaller than v9 by ≈ 12 %). **Weakest shot:** the sheet's
"Kome zakazuješ?" / Gost row still sits in the upper half (≈ y 750–800); centring it would push Dalje into the bottom band.

## Round 9 (2026-11-28) → `renders/v9.mp4` (opener swap; 39.03 s container / 39.006 s film, 1080×1920, 30 fps, −14.1 LUFS / −1.4 dBTP; v1–v8 untouched)
**Change (user):** v01 "Zamisli da si frizer." + v02 "Usred šišanja, i opet telefon!" were two TTS takes glued with a 0.25 s gap and
sounded disconnected. Now ONE continuous take, `snimak/tts/v01-02.mp3` (prompt `[energetic] [playful] Zamisli da si frizer usred šišanja
[exasperated] i opet telefon!`), narrator ×1.12 as before.

- **Placement:** two line ids on the same file. `tools/build.mjs` lines mode got `line.file` (own take instead of `{id}`) and `line.join`
  (the line is the next stretch of the previous line's take: starts sample-exact where it ends, gap ignored, no fades at the seam, one
  shared level measured over both). v01 = file 0.034 s (after tempo; voice onset 0.039, head 0.005) → the pause after "frizer" (`to: 1.42`
  file s, inside the 1.384–1.462 s gap, `tail: 0`) = film 0.000–1.206; v02 joins = film 1.206–3.972. Audio is the uncut take.
- **Scribe** (`snimak/tts/v01-02.json`, file s): Zamislite 0.20–0.60 · da 0.64–0.70 · si 0.76–0.84 · frizer 0.96–1.32 · usred 1.52–1.84 ·
  šišanja 1.90–2.40 · i 2.76–2.84 · opet 3.10–3.46 · telefon. 3.56–4.28. ("Zamislite" again = Scribe; the letter aligner maps it to "Zamisli".)
- **Opener cues (film s):** hook words 0 / 0.498 / 0.605 / 0.783 (frame 0 shows "Zamisli"); `ring` = "Usred" = 1.323 (ring sfx + banner);
  `hookOut` = ring − 0.13 = 1.193 (hook box 0.12 s fade, gone 1.313); "Usred šišanja," subtitle from 1.313, "i opet telefon!" from 2.371;
  2nd ring 2.923; notebook glance on "telefon" 3.145; accept 4.362.
- **Shift:** the take is 0.75 s shorter than v01 + gap + v02. v03 gap 0.55 → 0.74 so everything from v03 on moves exactly ONE beat (−0.556 s
  at 108 BPM): every later cue moves with its word by the same amount (checked cue by cue against a v8 rebuild: all −0.555/−0.556), and the
  beat-snapped cuts (push 12.222, cut to dark 28.333, brand 35.556) keep their v8 relation to the words. Taps on "Evo", stripe on "U dva?",
  bands on "zove"/"zakaže", strike on "sveske", FRIZER typing, chip on "besplatno": all unchanged relative to their words.
- `endSeconds` 3.4 → 3.45: at the new frame phase `check` measured chairo.app 1.96 s (< 2.0 floor); now clean. Film 39.006 s ≤ 40.
- Other audio unchanged except the time shift (same files, gains, music generator; the music follows the cues).

**Measured:** build → check 0 errors (77 safe-zone warnings on phone UI text, pre-existing kind; 1 lint warning `.wave` z −1).
Final audit on the v9 render: all 1171 frames, per-frame diff at 270×480 vs i−1 / i+1 / i−1 vs i+1: **no 1-frame spikes**. Jump flags all
intended (hook fade f37–38, split f134–151, caption swaps f173–174 / f252–254 / f362–363, push f370–398, sheet, segmented, pull-back,
notebook handoff, cut to dark f851–863, FRIZER, logo). Tiles looked at: f0–11, hook out + banner in f30–53 (hook last trace f38, f39 clean,
subtitle from f40, banner first visible f42 sliding out from under the status bar, opaque; hook box and banner never on screen together),
2nd ring/accept/split f125–160, v03 caption f143–160, push f360–371, cut to dark f846–869, logo draw f1077–1100, end f1150–1170.
**Not heard:** the seam can't be heard by me; it is sample-exact in a 78 ms pause of the original take, so the opener IS the take.
"frizer." is fully up 1.08–1.19 s only (fades in 0.78, out from 1.19) because the voice runs straight on into "usred" — listen whether
the hook box reads long enough. Is ×1.12 on the one take still natural? **Weakest shot:** unchanged (voiceless Gost → Senad → Dalje, now 17.2–19.3 s).

## Round 3 · 2026-11-28 · renders/v3.mp4 (your v2 notes + the four Phase 6 critiques)

**Your notes** (timestamp + what you felt):
-

**What changed, per your v2 note:**
1. **Strike sound:** the marker scratch is gone. Now it's ONE soft pencil-on-paper swipe (`assets/sfx/swipe.wav`, made in
   `tools/build.mjs`): band-limited noise around 0.5–3 kHz with no high hiss and no crackle. It's exactly as long as the stroke, swells
   gently and **peaks as the stroke ends, after "olovke"**. Measured −32.2 dB fx over the strike (voice −18.4), peak window −28 dB.
   The strike itself is now a **tapered, slightly bowed hand stroke** (thin start, full middle, thinner end) running top-left →
   bottom-right. It crosses the pen and ends inside the notebook, drawn along its centre line.
2. **CTA wording:** v11 "Hoćeš li je za svoj salon?" and v12 "Napiši frizer u komentar i dobij je besplatno!". The kicker
   "Besplatno / za tvoj salon" comes up with the question (v11). FRIZER is sent as "komentar" ends, so the big 3D FRIZER lands under
   "i dobij je besplatno" (31.3 s). The yellow chip lands **on "besplatno"** (31.76). The whole FRIZER card is fully readable
   ≈ 3.2 s before the brand close (35.0).
3. **Kept:** music as in v2 (108 BPM), the sveska centred with the background dimmed (incl. the phone), the yellow chip.

**Critic fixes applied:**
1. **Cream slab over the CTA:** fixed twice. The pill placeholder class is now `pph`, and `tools/dz-extract.py` scopes the board
   CSS under `.iph-content` so it can't leak again. "Dodaj komentar…" shows (snap 29.6).
2. **Hook box + v02 subtitle off the phone:** the phone sits ≈ 110–130 px lower in MED/RING. The hook box is on the cape (y 650–890)
   and "Usred šišanja… / i opet telefon." sits at y ≈ 650, between Mirza's chin and the phone top. The phone, Raspored and the call
   banner read clear on frame 0 and during the ring.
3. **Sveska payoff:** truly centred (centre y 960, clear of Mirza's face). It sits above both the dim and the cut to dark, so it stays
   fully lit until it lifts away. Staggered: pull-back (22.09–23.39) → v10a subtitle once the camera has nearly settled (22.94) → dim
   +0.15 s (23.54) → sveska rises (23.64–24.49). v10 split into **v10a / v10b with a 0.35 s gap** (no word changes); the strike is
   keyed to v10b ("sveske" → end of "olovke"). The v10 subtitles now sit under the sveska (y 1272).
4. **Split dead air:** v04 split into **v04a / v04b, gap 0.3** (the 0.94 s TTS pause is gone). The push into the app is beat-snapped
   just after v04b.
5. **"Reci, Senade." no longer floats:** the split starts 0.02 s after the accept and the subtitle waits until the seam has settled
   (`cues.capV03`).
6. **The white stripe steers now:** it's a soft-edged white band (140 phone px ≈ 280 px on screen, full row height), drawn *behind*
   the text so the text keeps its colour. 14:00 sweep 13.22–14.07, under "U dva?" (header still ≥ 0.45 s first). Header count ticks
   6 → 7 termina 0.35 s after the landing, with a band over it. On "Neko zove" the band runs over Senad's **G** avatar and slows to
   rest on **"gost"**. On "zakaže u aplikaciji" one chained band goes over the photo avatars of **Mirza → Adnan → Dino**, 0.62 s each.
7. **"Kome zakazuješ?":** a band over the title as the sheet settles; the thumb glides in to "Gost" 0.45 s before the tap. After the
   tap, "Nedavni klijenti" + the list fade to 0.15. "Senad" holds 0.42 s before the Dalje tap. The frame rises 60 px while the sheet
   is up (Dalje ≈ y 1510, out of the caption band). The Gost tap moved to the end of "te" (−0.37 s idle).
8. **Row landing:** the free card fades out first (0.12 s), then the Senad card lands from y −14 (0.3 s power3.out). There's one
   14:00 label (it brightens from 50 % to 100 %, nothing doubles).
9. **Now-line:** now halfway down Mirza's 13:00–13:45 card (`tools/dz-extract.py`, top 439 → 464).
10. **Ring:** volume 0.3 → 0.16 (ring −24.2 dB vs v02 −17.4 dB). The swoosh is dropped; the banner drops right after v01 (1.80),
    and v02 gap is 0.45 → 0.35.
11. **CTA layout:** the block is centred lower (kicker 560 / pill 1000; Napiši 580, FRIZER 720, u komentar 985, chip 1130 → centre
    ≈ y 900). The kicker is fully gone (0.3 s, power2.in) before "Napiši" comes in. Untyped letters are `display:none`, so the caret
    follows the typing. The kicker starts 0.3 s after the cut to dark. The comment stream runs on 3 fixed lanes (left / centre /
    right, cards ≤ 290 px, 0.9 s apart per lane ≥ 120 px clear), never overlapping, only below the chip (y 1960 → 1300). The two
    longest names were shortened ("salon.lejla", "frizer.edo") so the lanes can't touch.
12. **Brand close:** `endSeconds` 3.9 → 3.4. Cues come 0.2 s earlier (logo +0.15, word +0.75, lines +1.0 / +1.2), and the url comes
    at +1.35 so it holds 2.05 s (the check's closing-line floor). chairo.app is 42 px, cream 85 %, 48 px under the lines. The brand
    chord is +5 dB (music stem: CTA −14.5 dB → brand hit −9 → hold −18…−21 dB: a ≈ 5 dB fall, not 10). One soft chime when "Chairo"
    lands (peak on 35.75, fx −16 dB peak).
13. **Beat grid:** phoneIn 11.667 (beat 21), cta 27.222 (beat 49), brand 35.000 (beat 63), on the 108 BPM grid from 0. Taps not snapped.
14. **Mix:** −14.0 LUFS integrated, true peak −1.4 dBTP (render's own audio, measured). `build.mjs` now aims at −14 LUFS, with a
    5 ms look-ahead peak limiter.

**Built / measured:**
- length **38.40 s** (mp4 38.400 s; v2 37.36) · 1080×1920 · 30 fps · check: 0 errors (warnings: safe-zone on phone rows/big FRIZER
  as before, one contrast note on a hook word mid-fade, "A ti sve vidiš…" on screen 1.83 s vs a 1.95 s floor because it waits for
  the camera)
- Where the length went: the new CTA copy (+0.84 s voice), the FRIZER card held ≥ 2.8 s (brand at 35.0, beat-snapped), and the
  pull-back now waits for the avatar bands (v10a gap 0.9). Saved: v04 (−0.6), v10 (−0.55), ring/swoosh (−0.1), brand close (−0.5).
- Levels (stems, dB RMS): voice under speech −17…−19; ring −24; strike −32; music between lines ≈ −24, ducked ≈ −27
- Snapshots: `snaps/v3/` (34 times, all looked at; the hook re-shot at `at-0s.png` / `at-1.2s.png` after moving the box)

**Not verified (nothing was heard):** the swipe's character (it's synthesized noise shaped like a pencil stroke; it could read as
"breath" or "hiss" rather than paper); the chime against the brand chord; whether the +5 dB brand hit feels like a lift or a bump; the
limiter's effect on the CTA groove; the stand-in voices on the new v04a/b, v10a/b, v11, v12 takes.

**Weakest shot:** 21.76–22.09: v09 has ended while the last band (Dino) finishes, so there are 0.3 s with no voice before the
pull-back. Also the now-line: halfway down Mirza's card it runs between "Mirza" and "Fade + brada" and touches
"20 KM", so at a glance it can read like a strike-through on his booking. If it bothers you, put it on the card's bottom edge (13:45
is the end) or set the clock to 13:00.

**Edit points:**
- stripe look → `.wave` in `index.html` (band alpha 0.36, width) · stripe timing → `config.js cues` freeStripe / titleStripe / count /
  senadStripe / proof / proofEach
- strike sound → `tools/build.mjs` "the strike sound" + `config.js sfx` strike volume 0.18 · strike shape → `lib/film.js` `B4` / `width()`
- payoff stagger → `config.js cues` pullBack / pullD / capV10a / dim / svIn; v10a gap 0.9
- CTA layout → `index.html` tops of `#k-free #pill #k-nap #big #k-kom #k-chip`; stream lanes → `lib/film.js` (RISE, Y0/Y1, GAPT, OFF)
- beat snapping → `config.js cues` `snap()` (phoneIn / cta / brand) · loudness → `tools/build.mjs` LUFS / TP

## Round 2 · 2026-11-28 · renders/v2.mp4 (build-out, your v1 notes applied)

**Your notes** (timestamp + what you felt):
-

**What changed, per your v1 note:**
1. **Order:** payoff → CTA → logo. v11 now follows v10 after 0.7 s (was a 3.0 s brand gap); FRIZER stays fully readable ≈ 1.7 s
   (`endHold` 2.1), then the whole CTA lifts away and the brand close runs LAST (`endSeconds` 3.9): chair draws stroke by stroke,
   "Chairo", "Jedan raspored." / "Za sve klijente.", and now `chairo.app` (was missing in v1). Every closing line holds ≥ 2 s.
2. **Music, more energy:** 104 → 108 BPM, near-straight 8ths (less swing), bass in 8ths, soft kick on 1 + 3 and light claps from
   frame 0, 16th shaker. "Može." → four-on-the-floor + full claps + octave marimba answers; landing → bell + high runs; CTA → the
   biggest (snare under the claps, chord stabs, busier bass); brand close → held F chord + bells. Ducking deepened −7 → −11 dB.
3. **App section ~15 % faster:** push → pull-back now 9.65 s (11.94 → 21.59), was 11.45 s: **−15.7 %**. Only gaps/holds cut:
   v05 gap 0.25 → 0.2, v06 0.9 → 0.55, v07 0.2 → 0.15, v08 0.3 → 0.2, v09 2.9 → 2.05 (Gost tap +0.35 → +0.22 after "te",
   name → Dalje 0.95 → 0.88, Dalje → landing 0.6 → 0.52, stripe after landing 0.45 → 0.38), pull-back starts on "aplikaciji"
   instead of after it. Typing speed, sheet/row motion and every tween duration unchanged. No words changed.
4. **Senad on screen (split):** new flat illustrated older man in the people.js style (`People.face` + grey side hair, thin top,
   glasses, grey moustache, forehead lines, cardigan, an old bar phone at his ear), at home on a terracotta sofa with a window and a
   framed picture. Right after the accept tap (4.84) the frame splits in one 0.7 s move: his half slides down over the top 860 px while
   the shop slides down beneath it. Subtitles sit **on the seam** (clear of his face above and Mirza + the phone below). His mouth moves
   with his own letter timing, small nods, blinks. At the push (11.94) his half leaves upward in the same move that takes the phone full
   frame. **"Može." is voice only** (no split back): the app is mid-read at 14:00 and bringing him back for 0.7 s would break the
   one-continuous-move rule and pull the eye off the free row.
5. **Sveska payoff redone:** back in the shop on "vidiš" the shop dims (ink at 74 %, muted, the shop still reads through); the counter
   sveska rises to the centre, big (760 px), with the pen across the right page; on "sveske" one hand-drawn strike (cream edge, ink core)
   draws through sveska and pen, finishing just after "olovke". One soft paper sound on arrival, ONE marker scratch on the strike. Then
   straight to dark and the CTA. The counter copy hides the frame the big one leaves (never two). The v1 "shut" is gone.
6. **Yellow chip kept** (your OK). Also fixed from v1: status bar whole in the app section (phone now ≈ 2.0×, a touch left of the
   action rail; status pill ≈ y 130, Dino 17:30 ≈ y 1370, was ≈ 1745); FRIZER frame: the comment stream now rises only below the chip
   (y 1900 → 1000, dissolving before it reaches the text), so "u komentar" reads clean; blinking caret in "Ime ili broj telefona"
   (solid while typing, letters push it along); call banner: slightly larger drop with a settle, the green button breathes with each ring,
   on accept the banner shrinks up into the status clock where the green pill appears.

**Built / measured:**
- length 37.36 s (mp4 37.37 s) · 1080×1920 · 30 fps · check: 0 errors (warnings: platform safe-zone on phone rows — the strict
  288–1248 px band can't hold a readable full-screen phone; off-screen sheet rows; CTA kicker vs pill placeholder copied from komentar)
- mix.wav −15.2 LUFS, true peak −1.2 dBTP; render audio −15.2 LUFS
- voice vs music **under speech: 8.8 dB gap** (v2 mix, after deepening the duck; it was 4.2 dB with the v1 −7 dB duck on the new groove).
  Music between lines −22.9 dB; stems by section (music): hook −24, call −25, Može→landing −21, CTA −20, brand −24; never silent
  across the split, push, pull-back, dim, CTA or brand (quietest 250 ms window −43.7 dB at 14.75 s = ducked under "Može.")
- fx: ring −23 dB in its stretch, sveska/strike stretch −30 dB

**Not verified (nothing was heard):** the new groove's feel and whether 108 BPM reads "energetic but warm"; the duck depth by ear;
the scratch tone on the strike; whether "Može." under a −11 dB duck still feels like the lift (the claps/kick land right after it);
the stand-in voices.

**Weakest shot:** the split's first 0.5 s (4.84–5.3): "Reci, Senade." appears on the seam's final position while the seam is still
sliding, so for a moment the box floats over Mirza's head. Fix if it bothers you: start the split 0.3 s before the accept (needs the
tap to land mid-move) or delay that one subtitle.

**Edit points:**
- split timing/length → `config.js cues.split / splitDur`; split framings → `lib/film.js` camera block (`SPL`, `SPL2`, `CAM_SPLIT`)
- Senad's look → `lib/film.js` "Senad at home" block (SEN colours, SX/SY/SS)
- app framing → `FULL` / `FULL2` in `lib/film.js`; app pace → `config.js vo` gaps + cues gost/typeName/dalje/rowIn
- payoff → `config.js cues.dim / svIn / strike / strikeEnd`; dim strength `#dim` opacity 0.74 in `lib/film.js`
- CTA → brand hand-off → `config.js endHold`; brand length → `endSeconds`
- music → `tools/build.mjs` "music" (BPM in `config.js music.bpm`), duck depth `−11` in the duck block

## Round 1 · 2026-11-28 · renders/v1.mp4 (animatic)

**Your notes** (timestamp + what you felt, in your own words; "feels slow at 0:07" is perfect):
-

**What's in v1:** the whole film blocked in on one continuous camera, timed from the stand-in voices.
Shop at full light on frame 0 (Kenan's clippers at Mirza's temple, sveska open on the counter, phone with Raspored) + hook box
"Zamisli da si / frizer." word by word → swoosh → "Senad" call banner drops onto Raspored, two rings → thumb taps accept, green
in-call pill → call subtitled (v02–v04), clippers keep going, Mirza's eyes go to the sveska then to the phone → push into Raspored
(header "6 termina · 96 KM") → stripe over 14:00 "Slobodno · 30 min" → tap Zakaži → "Kome zakazuješ?" → Gost → "Senad" typed →
"Dalje · usluga i vrijeme" → sheet down → the board's row "G · Senad · Klasično · gost · do 14:30 · 12 KM" lands at 14:00, header
ticks to "7 termina · 108 KM", stripe → stripe over Adnan and Dino → pull-back to the shop, sveska shuts on "Bez sveske" →
dark brand beat (chair draws, "Chairo", "Jedan raspored." / "Za sve klijente.") → CTA copied from komentar/ (Besplatno za tvoj salon →
FRIZER typed → big 3D FRIZER + comment stream, held 2.6 s).

**Changed (Phase 4):**
- `tools/build.mjs`: per-line voices (`{ ...voice, ...voices[who] }`, in the speak call and the cache hash; tempo per voice);
  synthesized generic two-tone ring → `assets/sfx/ring.wav`; new music (104 BPM marimba + upright bass + brushes, claps from "Može.",
  soft kick + high marimba from the row landing, resolves to a held F chord on the brand beat, groove back under the CTA).
- `tools/dz-extract.py` → `lib/dz.js`: Raspored + "Kome zakazuješ?" re-copied verbatim from `dizajn.html` with Senad at **14:00**
  (before: 14:00 free row; after: the board's own row), both header counts, ids. Replaces `directions/shared/dz.js` (15:30).
- `config.js`: cues rebuilt from the voice (brand + CTA cues, `c.proof` now on "zakaže"), v11 gap 2.4 → 3.0 s (brand beat needed
  time to read; no words changed), sfx/ambience/sfxLists, ring + per-letter keys on FRIZER.
- `index.html` + `lib/film.js`: written for this film (shop, rig, call UI, app flow, sveska, brand beat, CTA, subtitles).

**Built / measured:**
- length 37.66 s (37.667 s in the mp4) · 1080×1920 · 30 fps
- mix.wav −15.3 LUFS, true peak −1.2 dBTP; render's own audio −15.4 LUFS (`npm run final` lays the exact mix on)
- check: 0 errors; warnings = safe-zone (phone rows in the bottom band while the phone fills the frame), CTA stream text under
  the type floor / short reads (copied from komentar as is), FRIZER kicker overlap, the sveska flip pivot (intended)
- stems (mean): music −24…−27 dB everywhere incl. across the push, pull-back, brand beat and CTA (no drop-out); ring −22 dB
  (under v02); clipper/room bed −37 dB in the hook
- voice: edge-tts stand-ins (NAR Vesna, KENAN Goran, SENAD hr Srećko)

**Rough on purpose (animatic):**
- Shop is direction A's scratch as is; the counter + sveska are new and simple (small, at the right edge). Kenan's eyes aren't shown
  (no face in frame): Mirza's eyes do the "glance at the sveska".
- Call banner is a plain generic iOS-style banner with an "S" avatar; the accept → in-call transition is a simple collapse.
- No caret in the name field; typing is a plain letter-by-letter reveal; no title-first stagger inside the sheet.
- During the full-screen app section the phone's status bar (green pill) is cropped at the top; rows at 16:00/17:30 sit in the
  platforms' bottom band.
- Brand beat is short (≈2.4 s incl. the hand-off into the CTA).
- Music is a first pass; levels are measured, not mixed by ear.

**Not verified:** nothing was heard. Not listened to: the music groove and its lifts, the ring (tone/loudness against v02), the clipper
bed level, whether the stand-in voices sound like three people, the key-press per FRIZER letter, the pop on send.

**Weakest shot:** the sveska. It's tiny at the right edge, so "Bez sveske" lands on an object the viewer barely noticed. Next: make
it bigger and nearer (counter under the mirror in the foreground left of the phone, or a short look at it during v02 "i opet telefon").

**Edit points:**
- when things happen → `config.js cues` (ring, accept, tap, gost, typeName, dalje, rowIn, proof, pullBack, notebookShut, brand, cta…)
- the brand-beat length → `config.js vo` v11 `gap`
- camera framings (MED / RING / FULL / PULL) → `lib/film.js` "camera" block
- screens → `tools/dz-extract.py` (re-run `python3 tools/dz-extract.py`), never edit `lib/dz.js`
- music → `tools/build.mjs` "music"; ring sound → `tools/build.mjs` "the phone ring"; sfx levels → `config.js sfx/ambience/sfxLists`

### User notes on v1 (2026-11-28)
1. **Order:** the CTA goes right after "Bez sveske i olovke" (it's the main CTA). Then the closing logo draw last. New order: payoff → CTA → logo/brand close.
2. **Music** is a bit too chill: more energy.
3. **App section ~15% faster** (it's a tad too slow). Shorten by cutting holds/actions, not by speeding motion (house rule).
4. **Senad on screen during the call:** a flat illustrated old man (people.js style), the frame **splits in two** while he's calling/talking, **Senad on top**, Kenan's shop below. At ~0:13, when we zoom into the phone, Senad leaves and the app takes the full frame as now.
5. **Sveska payoff redone:** on "A ti sve vidiš na jednom mjestu" the background gets a dark overlay (muted); the notebook + pen come to the centre; on "Bez sveske i olovke" they get crossed out. Then CTA, then the closing logo draw.
6. **CTA pill chip "besplatno za tvoj salon": keep it** (exception to the no-pill-chips rule, CTA only).
7. Recording: decide later; stand-ins stay.

Unsure if general (ask at wrap-up): "music too chill" — film-specific or all films?

### User notes on v2 (2026-11-28)
1. **Notebook strike sound:** really dislikes it ("scratches my ears"). Needs something nice and subtle.
2. **CTA reworded:** v11 "Hoćeš li je za svoj salon?" · v12 "Napiši FRIZER u komentar i dobij je besplatno!"
3. **Music:** right now (108 BPM). Energetic music is now the default for all films (memory + README §5).
Orchestrator-spotted: sveska sits high over Mirza's face instead of centre, and gets dimmed with the bg after the strike; "Reci, Senade." subtitle floats over Mirza while the split is still sliding in.

### User notes on v3 (2026-11-28)
1. **Strike sound still too strong** (strongly worded). The synthesized 1.5 s swipe is out; orchestrator set `strike` → `flip-a.mp3` at 0.12 (plain, short, quiet). Don't synthesize a replacement.
2. Now-line: set the phone clock to **13:00** (line at Mirza's card top edge, like the board).
3. Length 38 s is fine.
4. Voice: finish with stand-ins; user records later.
Orchestrator-spotted: ~0:05 on accept, "Senad" from the call banner overlaps the "Raspored" title (ghosting).

## Round 4 (2026-11-28) → `renders/v4.mp4` (38.40 s, 1080×1920, 30 fps, −14.1 LUFS / −1.4 dBTP; v1–v3 untouched)
Changed (only the three v3 notes):
1. **Strike sound:** `strike` → `flip-a.mp3` at 0.12 (set by the orchestrator in `config.js`). The swipe synthesis block is
   removed from `tools/build.mjs` (comment left: never synthesize a strike sound) and `assets/sfx/swipe.wav` deleted.
   Measured over strike → strikeEnd + 0.3 (25.16–26.87 s), stems before the master gain (same gain for all, limiter only lowers):
   fx peak −25.7 dBFS / mean (RMS) −51.7 dB; vo peak −8.4 / −22.9 dB → the strike's peak sits **17.4 dB under the voice peak**
   and ~3 dB under the voice's *average* level. mix.wav in that window: peak −3.5 / RMS −16.8 dB (vs −2.3 / −16.4 just before
   the strike, so the strike adds nothing measurable). Volume left at 0.12 (already well past the ≥ 12 dB target).
2. **Clock 13:00:** `config.app.clock = "13:00"` drives the status-bar clock and the green in-call pill (`lib/film.js` no longer
   has the time typed in; `booking.statusTime` also 13:00). `tools/dz-extract.py` puts the now-line at top 431 px (board 381 =
   top of Pauza; v3 464 = through Mirza's card) → the line + dot sit in the gap on the top edge of Mirza's 13:00 card;
   `lib/dz.js` re-extracted. Checked zoomed at 13.0 s and 19.6 s: no line through "Mirza", "Fade + brada · do 13:45" or "20 KM".
3. **~0:05 ghosting:** on accept the banner's content (avatar, "Senad", buttons) fades out in 0.1 s (accept + 0.04) before the body
   moves; the empty dark body then shrinks into the clock while it fades (opacity 0.26 s, shrink 0.32 s from accept + 0.12).
   Render frames 4.67–4.87 s: "Senad" is gone before "Raspored" shows through; never both legible.

Build → check (0 errors; 1 craft warning `line_unread` on cap v10a and the safe-zone advisories are pre-existing) → snapshots
`snaps/v4/` (accept 4.62–5.4, 13, 18.9, strike 25.4/26/26.6) + `snaps/v4b/` (13, 19.6 after the now-line move), looked at → render.
**Not heard:** the flip-a strike in context (measured only). Weakest still: 21.76–22.09 (from Round 3). No preview server started.

## Round 5 (2026-11-28) → `renders/v5.mp4` (39.53 s, 1080×1920, 30 fps, −14.1 LUFS / −1.3 dBTP; v1–v4 untouched)
**The user's own voice.** Three takes, one per speaker: `snimak/narator.m4a` (v01 v02 v09 v10a v10b v11 v12),
`snimak/kenan.m4a` (v03 v05 v06 v08), `snimak/senad.m4a` (v04a v04b v07). No repeated lines found (each file has exactly
one speech run per line, internal pauses ≤ 0.28 s vs ≥ 0.64 s between lines), so nothing had to be dropped.

**Recording mode, several speakers** (`tools/build.mjs`): `voice: { provider: "recording", files: { nar|kenan|senad: { file, words } } }`.
Per speaker: letter-level match of only that speaker's lines against that file's transcript → which speech run is the line;
the cut points come from the audio (10 ms frames over −38 dBFS, grown out to the silences, never into the neighbour line),
+0.06 s head / +0.2 s tail (capped at the middle of the pause), 15 ms fade in / 40 ms fade out. Lines then laid out with the
existing `gap` values (unchanged), each line keeping its own inner rhythm. Single-file recording and edge/elevenlabs modes
unchanged (shared `alignTake()`); `voices{}` stays as the edge fallback.
**Transcription** (`tools/transcribe.mjs --free`, no ElevenLabs key in `.env`): whole-file Whisper was badly off here (narrator's
first word at 0.08 s, real 1.49 s; Senad's v04b ~0.9 s early, inside a silence). `--free` now splits at pauses ≥ 0.45 s and
transcribes each chunk alone (chunks < 0.2 s skipped: a click at 23.2 s made Whisper invent a sentence); `--whole` = old way.

**Transcript vs script** (Whisper chunks; I can't hear, so these are inferences):
- v04b: Whisper heard **"Ma ja ti te aplikacije ne znam."** in both passes → `say` (and subtitle) now start with "Ma". Unsure: the
  first 0.3 s is one voiced blob, could be "A ja…". Please confirm.
- v04a: heard "ima oštadanas" / "imaš što danas" — read as "ima l' šta danas" (script kept).
- v09: "zakažu aplikaciji" = "zakaže u aplikaciji" run together (script kept).
- v12: "dobiji je" / "dobiju je" — most likely "dobij je" with the j's run together (script kept; if he said "dobiješ", tell me).
- v02 "Usrećišanja", v03 "Red sanadi", v05 "Čakaj", v06 "Udva", v08 "Evo pisujem", v10b "Bez veske": Whisper spelling only.
- v01 "Zamisli da si frizer?" — Whisper put a question mark; can't tell the intonation.

**Measured:** film 39.51 s (mp4 39.53; was 38.40 — real lines are longer: v04a 2.43 s, v12 3.40 s; maxLength 40 holds).
Lines on the film: v01 0.20 · v02 1.98 · v03 5.62 · v04a 6.84 · v04b 9.57 · v05 11.86 · v06 13.55 · v07 14.53 · v08 15.46 ·
v09 19.12 · v10a 23.03 · v10b 25.63 · v11 28.56 · v12 30.33–33.73. Mix −14.1 LUFS / −1.4 dBTP (build), render −14.1 / −1.3.
Ducking: music stem RMS −28.7 dB under v09 vs −20.0 dB in the gaps around it (≈ 9 dB duck; same ducker as v4, no change).
Strike (25.63–27.96): fx peak −26.2 / RMS −52.2 dB vs voice peak −5.7 / RMS −24.4 → strike peak **20.5 dB under the voice peak**;
flip-a still 0.12, nothing synthesized.
**Cue checks** (energy envelope of the takes + stills `snaps/v5/`, `snaps/v5b/`): taps land on "Evo" (tap 15.47, Evo 15.51);
stripe over 14:00 runs under "U dva?" (13.25–, voice 13.61); "Senad" typed, landing, count, gost/avatar bands on "zove"/"zakaže"
(19.47 / 20.48; words at ~19.5 / ~20.6); chip on "besplatno" (32.90, word ~32.86).
Nudges: `keysAt` "frizer" −0.05 → **+0.15** (Whisper had "frizer" 0.22 s early: "Napiši" ends at 19.72 s in the take, "f" at
19.75); `strike` "sveske" −0.05 → **−0.15** (the real v10b is 2.1 s with a pause before "olovke", so the eased 2 s stroke first
showed at ~26.2 s, after "sve-"; now it starts on the word).
Build → check (0 errors; safe-zone warnings as before) → snapshots `snaps/v5/` (38 times), `snaps/v5b/` (strike) → render.

**Not heard:** everything. The cuts (clicks, breaths, room tone at the joins between three different recordings), whether the
three takes match in tone/room/loudness (levelled to the same speech RMS only), whether the gaps feel natural for real voices
(they were tuned on TTS), and the uncertain words above.
**Weakest shot:** 16.79–19.12, 2.3 s with no voice during Gost → "Senad" → Dalje → landing (the v09 gap was sized for TTS; it
reads as a pause now that the Kenan lines are real). Candidate: tighten v09 gap by ~0.3 s if it drags when heard.

### User notes on v5 (2026-11-28)
- v04b "Ma ja ti te aplikacije ne znam." confirmed.
- v09 gap 2.33 → 2.0 (pause during Gost → Senad → Dalje drags a bit).
- Voice swap: narrator Katie (m4hBEimiy2ffkQ0hHMVD), Kenan Will, Senad an older male from the library — waiting on key permissions (voices_read, speech-to-speech, speech-to-text).

## Round 6 (2026-11-28) → `renders/v6.mp4` (39.53 s, 1080×1920, 30 fps, −14.1 LUFS / −1.4 dBTP; v1–v5 untouched)
**ElevenLabs v3 voices**, one file per line in `snimak/tts/` (narrator Katie: v01 v02 v09 v10a v10b v11 v12; Kenan Will:
v03 v05 v06 v08; Senad older library voice: v04a v04b v07), generated by the user from `TTS-PROMPTS.md`.

**Voice mode** (`tools/build.mjs`): `voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", tempo: { nar: 1.12, kenan: 1.1, senad: 1.05 } }`.
Each file is trimmed to its first/last sample over −50 dBFS (the takes have a −100 dB digital floor, so that's the voice itself),
+0.015 s head / 0.06 s tail (`line.head` / `line.tail`), 3–8 ms fade in / 50 ms fade out; `line.from` / `line.to` skip a breath;
lines laid out with `gap`. The v5 own-recording `files` config stays in `config.js`, commented out; the other modes are unchanged.
**Hook:** v01 gap 0.2 → 0, head 0.005: voice on frame 0 (measured: vo stem peak −21.9 dBFS in 0–0.1 s). The 0.04–0.26 s before
Scribe's "Zamisli" is voiced (autocorrelation 0.92–0.98, low zero-crossing rate) = the "Z", not a breath, so it stays.
**Transcription:** ElevenLabs Scribe (`node tools/transcribe.mjs snimak/tts/<id>.mp3`), worked first try. Word JSON next to each mp3.

**Length:** at ×1 the v3 takes made the film 43.96 s (slower delivery, "..." pauses, Senad's chuckle). To get ≤ 40:
- tempo (atempo, pitch kept): narrator ×1.12, Kenan ×1.1, Senad ×1.05 (stays the slow old man);
- gaps: v01 0.2 → 0, v02 0.35 → 0.25 (tight hook), v03 0.7 → 0.55 (2nd ring already plays under v02), v04b 0.3 → 0.1
  (the chuckle opens the line), v10a 0.9 → 0.7 (starts during the pull-back), v11 0.8 → 0.6; v09 stays 2.0 (user);
- v04a `to: 2.73` drops a 0.2 s exhale after "danas?"; v04b `from: 0.245` drops the 0.2 s inhale before the chuckle
  (the "heh" and the breath out stay);
- `cues.brand`: the "FRIZER card ≥ 2.8 s" rule is now counted from the card landing (`final + 2.8`) with the chip settled ≥ 2 s
  (was `chip + 0.45 + 2.8`, which snapped to 40.07 s). The card now holds 3.05 s (33.06–36.11), the chip 2.15 s after it settles (v5: 3.2 s).
- The "..." pauses inside the takes were NOT squeezed: their true silences are only 0.15–0.3 s, the rest is breath/decay.
Result: film **39.511 s** (mp4 39.53). Lines: v01 0.00 · v02 1.78 · v03 5.27 · v04a 6.42 · v04b 9.09 · v05 12.76 · v06 14.49 ·
v07 15.29 · v08 16.48 · v09 19.82 · v10a 23.48 · v10b 26.29 · v11 29.09 · v12 30.81–34.28 · brand 36.11.

**Text:** `say` now follows the generated prompts: v02 "Usred šišanja, | i opet telefon!", v04a "Kenane, sine… ima li šta danas?",
v04b "Ma ja ti te aplikacije… ne znam.", v09 "Neko zove… neko zakaže u aplikaciji.", v10a "A ti sve vidiš — na jednom mjestu.",
v10b "Bez sveske… i olovke.", v12 "Napiši frizer u komentar… | i dobij je besplatno!". Subtitles (`cap`) stay clean:
"Kenane, sine, ima li šta danas?", "Ma ja ti te aplikacije ne znam.", "A ti sve vidiš na jednom mjestu.", "Bez sveske i olovke.";
v02's subtitle is "Usred šišanja," / "i opet telefon!". NARACIJA, SPEC, README (one-file-per-line mode) updated.
**Transcript vs script** (Scribe ×2 + Whisper on the suspicious ones; I can't hear):
- v12: Scribe AND Whisper both hear **"i dobije besplatno"** (one "je"). TTS may have merged "dobij je" → "dobije". Please listen.
- v01: Scribe heard "Zamislite" once, "Zamysli" once; Whisper "Zamisli". "Zamisli" is 0.42 s, same as a normal 3-syllable word, so most
  likely fine, but listen for an added "-te".
- All other lines match word for word (v02 Scribe drops the comma/"!", punctuation only).

**Cues** (Scribe times, accurate, so v5's Whisper fixes were revisited): hook words land as spoken (0 / 0.57 / 0.68 / 0.86 vs
"da" 0.61, "si" 0.72, "frizer" 0.90); ring 1.58 right after v01 (ends 1.53), v02 at 1.78; tap 16.56 on "Evo" 16.61; stripe over
14:00 from 14.33 under "U dva?" (14.49); bands on "zove" 20.50 (word 20.37; held by count + 0.5 as before) and "zakaže" 21.43
(word 21.53); `keysAt` back to "frizer" **−0.05** (v5's +0.15 was a Whisper fix): keys 31.38–31.80 on "frizer" 31.43;
post 32.61 ("i dobij" 32.71); chip 33.51 on "besplatno" 33.48.
**Strike:** snapshots (`snaps/v6b/`) showed the eased stroke first visible ~0.5 s after its cue, i.e. at the END of "sveske".
`strike` "sveske" −0.15 → **−0.4** (26.33; visible at 26.85, word 26.73–27.27) and the flip-a sfx offset 0 → **0.4** (it lands
with the visible line, not before it). Measured 26.6–27.8 s, stems: fx peak −25.8 / RMS −50.4 dB vs voice peak −8.4 / RMS −24.3 →
strike peak **17.4 dB under the voice peak**; flip-a still 0.12, nothing synthesized.
**Ducking:** music stem RMS −28.8 dB under v09 (20.0–22.7) vs −19.4 dB in the voiceless taps before it (18.0–19.7) ≈ 9.4 dB.
**Loudness:** mix −14.1 LUFS / −1.5 dBTP (build), render −14.1 LUFS / −1.4 dBTP.
Build → check (0 errors; 74 outside_safe_zone + 2 overlap + 2 panel infos, the same pre-existing kinds) → snapshots `snaps/v6/`
(38 times incl. every cue above) + `snaps/v6b/` (strike), looked at → render. No preview server; warmCheck/headless Chrome killed.

**Not heard:** everything. Whether ×1.12 / ×1.1 / ×1.05 sounds rushed or processed (atempo artefacts), the joins (cuts are at
−50 dBFS edges, should be clean), the trimmed breaths (v04a end, v04b start), the v12 "dobij je" vs "dobije" and v01 "Zamisli"
questions, how the three ElevenLabs voices sit together (levelled to the same speech RMS only).
**Weakest shot:** 17.82–19.82, the 2.0 s voiceless Gost → "Senad" → Dalje → landing stretch (user-set gap, now framed by faster
Kenan lines). Second: the CTA end card is 0.6 s shorter on the chip than v5 (length budget).

### User notes on v6 (2026-11-28): "I like the current state, let's polish"
Voice/timing approved as in v6 (sped-up TTS OK). Polish pass, every frame checked:
1. **Phone frame over the fingers** through the whole video: the iPhone draws over the fingers holding it. Fingers must wrap OVER the phone edge (hand layering), consistently in every framing.
2. **Senad glitches:** his eyes keep "falling"/glitching; glasses and hair don't move with his head. Everything on his head (eyes, brows, glasses, hair, moustache, mouth, ears) must move as one rigid group with the head; blinks clean.
3. **Sveska entrance snaps:** when the dim starts and the notebook starts zooming in, its look switches (small counter render → different big render) and it reads as a bug, then zooms. Reuse one notebook render that scales up continuously from where it sits (or cross-dissolve invisibly); no snap.
4. **No ghosting and no leftover frames anywhere:** earlier versions often kept ONE frame of the old scene inside the new scene (a 1-frame flash). Audit every frame; no element from a previous scene may appear for even one frame after a cut, and no double exposures.

## Round 7 (2026-11-28) → `renders/v7.mp4` (polish only; 39.53 s, 1080×1920, 30 fps; v1–v6 untouched)
No words, gaps, voice, music or story changed. **Audio verified identical to v6**: the decoded PCM of v6 and v7 has the same md5
(`cc292d47…`), and `assets/audio/mix.wav` hashes the same as before the pass. (A first try moved `cues.endLogo`, which also drives the
music's closing bell arpeggio in `tools/build.mjs`; that changed the mix, so it was reverted and a visual-only cue `logoDraw` added.)

**Per user note**
1. **Fingers over the phone frame** (`index.html`): the `.iph-ring` (z 46, the 7 px bezel ring drawn above the screen) painted over
   `#hand-front` (z auto) in the rig's stacking context. `#hand-front` is now z 50, so the four finger tips and the thumb sit ON the
   bezel/rim in every framing (same rig transform, so MED, ring, split, full app, pull-back and dim all follow). Checked at 1.0, 7.0,
   15.2, 18.9 s: tips cover the rim + ≤ 13 px of screen edge, never a time label, KM, Zakaži or Dalje.
2. **Senad** (`lib/film.js`): side hair, top hair, glasses, wrinkles, moustache and the talking mouth were a separate group outside
   `#sn-head`, so they didn't rotate with the nod; now they are inserted INSIDE `#sn-head` (one rigid group with eyes, brows, ears).
   The "falling" eyes: the blink's `svgOrigin` was given in panel coordinates (575, 358) while `#sn-eyes` lives in the head's local
   space (eye centres at y 4), so every blink scaled the eyes toward a point ~350 px away. Origin is now `0 4`: a pure scaleY close/open
   in place (checked frame by frame, f182–191). Blinks 3 → 2 (≈ 3 s apart), fromTo with explicit values. The nod is baked at 30 fps
   (was 15 fps = 2-frame steps) and its amplitude eases between idle and talking instead of jumping.
3. **Sveska entrance** (`lib/film.js`): ONE notebook render (`SVNB`, the detailed 760×540 drawing). The counter notebook in the shop is
   that markup scaled 0.26 around (964, 1248); `#svbig` is the same markup placed at exactly that spot and scale. Handoff at
   `c.dim − 0.1` (camera already at identity, dim not started), on one frame: counter copy hidden, `#svbig` shown — frame diff
   f739→740 = 0 px over threshold (invisible). Then it rises from there (unchanged move). `#caps` raised to z 62 so the v10a/v10b
   subtitle stays above the notebook both on the counter and while it rises (before, the swap would have popped it over the subtitle).
   Note: the counter notebook now looks like the big one (a bit taller, pen across the right page) for the whole film.
4. **Ghosting / leftover frames**: see the audit below.

**Audit** (`ffmpeg` → all 1186 frames; per-frame mean-abs diff + count of pixels changing > 40/255 at 180×320 vs the previous frame and
vs frame i±1, flagging 1-frame flashes, spikes and onsets; every flag and every transition window ±10 frames looked at in tiles):

| frame | time | what | status |
|---|---|---|---|
| f50–56 | 1.67–1.87 | hook box "Zamisli da si frizer." fading out while the v02 subtitle "Usred šišanja," fades in at the same spot (double exposure) | **fixed**: hook out 0.3 → 0.12 s; v02 subtitle waits until it's gone (`hookOut + 0.12`) |
| f490 | 16.33 | touch circle appears (lead-in before the Zakaži tap) | intended, 0.16 s fade |
| f499 | 16.63 | tap press (scale 0.8 yoyo) | intended |
| f503–508 | 16.77–16.93 | touch circle of the Zakaži tap still visible over the rising "Kome zakazuješ?" sheet | **fixed**: touch fades at t+0.14 over 0.14 s (all taps); gone before the sheet moves |
| f542 | 18.07 | one empty-field frame: placeholder hidden 0.01 s before the first letter | **fixed**: placeholder and "S" switch on the same frame |
| f598 | 19.93 | band onset on the header count | intended, 0.15 s fade |
| f739 | 24.63 | new counter → #svbig handoff | invisible (0 px change) |
| f877–881 | 29.23–29.37 | the lifting notebook still visible under the incoming "Besplatno" kicker (double exposure) | **fixed**: notebook opacity out in 0.28 s (lift unchanged), gone before `c.free` |
| f941 | 31.37 | one empty comment-pill frame before "F" | **fixed**: same frame as the "F" |
| f978 | 32.60 | send button press | intended |
| f990–993 | 33.0–33.1 | the leaving comment pill ("FRIZER") over the rising big FRIZER | **fixed**: pill opacity out in 0.3 s (move unchanged), gone before `c.final` |
| f1088–1094 | 36.27–36.47 | the chair logo starting to draw over the fading FRIZER card | **fixed**: new visual cue `logoDraw = brand + 0.4` (music cue `endLogo` untouched) |
| f151–168, 387–414, 504–516, 582–592, 704–731, 743–767, 866–881 | | split, push-in, sheet up, sheet down + landing, pull-back, sveska rise, cut to dark | continuous moves, no leftover element, no rig/hand jump |

Re-render → audit re-run on the final v7: no 1-frame flashes; the remaining flags are the intended ones above (typing letters,
taps, band onsets). Build → check 0 errors (1 pre-existing lint warning: `.wave` z −1, intended) → render.
Snapshots `snaps/v7/` were taken before the ghosting fixes (hand/Senad/sveska checks only); the frame audit was done on the render.

**Not verified / not heard:** audio is byte-identical to v6, so nothing new to hear. The finger tips overlap the dashed "Zakaži" pill
border by a few px in the full-screen app (text clear). The thumb's lower edge (pre-existing straight diagonal into the hand) is unchanged.
**Weakest shot:** unchanged from v6 (the voiceless Gost → Senad → Dalje stretch, 17.8–19.8 s).

## Round 8 (2026-11-28) → `renders/v8.mp4` (polish only; 39.53 s, 1080×1920, 30 fps; v1–v7 untouched)
Work list = the independent frame audit of v7 (`handoffs/audit-v7.md`). No words, gaps, voice, music or story changed.
**Audio verified identical to v7**: decoded PCM md5 of v8 = v7 = `cc292d47…`; `assets/audio/mix.wav` md5 unchanged (`c1ebf6ae…`) after
`npm run build`. No audio-driving cue moved; one visual-only cue added (`callEnd = L.e("v08") + 0.3`).

| audit # | frames (v7) | fix (v8) |
|---|---|---|
| 1 FRIZER loses 3D extrusion in one frame | f1083→1084 | cause: `opacity < 1` on the `preserve-3d` `#big` flattens it. Opacity now lives on a new flat wrapper `#bigw` (which also carries the perspective); `#big` keeps its extrusion + tilt all the way to 0 (in and out). |
| 2 seam over "Reci, Senade." | f168–190 | the 0.9-alpha caption box let the dark seam read through; caption boxes are now solid `#141414` (seam invisible under it). |
| 3 notebook see-through + Besplatno over the dim shop | f873–877 | the sveska is tossed up out of frame as a solid object (`y −1500`, `power2.in`, `c.cta → c.free`), no opacity fade; `#dark` reaches 1 at `c.free − 0.05`, so the shop is fully dark before the kicker's first frame (1 clean dark frame, f876). |
| 4 banner under the status bar, translucent; hook box over it | f49–54 | banner now in `#callclip` (top 54 = under status bar + island): it slides out from under the bar, opaque from its first frame, never touches the clock/island/battery; hook box fades at `c.ring − 0.13` → gone at f48, banner first visible f50. |
| 5 banner crossfades over header; tap circle lingers | f152–155 | banner slides back up under the bar as an opaque object (0.24 s); the accept tap circle fades in 0.08 s (gone f152, before the banner moves). |
| 6 home indicator through "Dalje" | f583–586 | home indicator fades out 0.1 s before the sheet goes down and back after it has left (f584–590). |
| 7 v10a caption over the phone screen | f724–786 | v10a/v10b one-line boxes (max-width 1000) on the cape ABOVE the phone top and above the centred sveska (box top y 590): never on app text, never on the notebook. |
| 8 comment chips / faint FRIZER vanish in one frame | f1095, f1097 | the exit fades used ease-in on opacity (≈ 25 % on the last frame); opacity now eases out (move keeps its ease-in) → reaches 0 smoothly (f1096). |
| 9 logo draw starts as dots | f1098–1106 | each stroke stays at opacity 0 until its dash is ≥ 60 units, then fades in over 0.07 s: first visible frame is a short stroke. |
| 10 dead dark gap Besplatno → FRIZER | f989–993 | pill fade (linear 0.3 s) ends exactly at `c.final` where `#bigw` starts (0.2 s power2.out): no empty frame, no double exposure (f990–995). |
| 11 segmented control crossfade | f533–536 | one cream thumb slides Iz aplikacije → Gost (0.26 s); each label switches colour as the thumb passes. |
| 12 green call pill after the call | f402–740 | at `callEnd` (18.12 s) the green pill eases into the plain "13:00" (0.3 s, same text, same place). |
| 13 notebook handoff shading | f740→741 | root cause: the counter copy sits under the phone's soft drop shadow, `#svbig` (z 61) doesn't. Notebook is now an SVG `<g>` in a full-frame svg (same render path/matrix as the counter copy) and `#svbig` eases in over 0.15 s over the identical counter copy, which hides underneath at +0.16 s (before the rise). Per-frame change in the notebook ≤ 475 px > 15/255 and 0 px > 40/255 (v7: 5.5k px in one frame). Truly identical isn't possible without the phone shadow on top of the notebook. |

**Final audit (on the final v8 render)**: all 1186 frames extracted; per-frame diff at 270×480 vs i−1, i+1 and i−1 vs i+1. 1-frame spike
test: **none**. Jump flags: f45–47 (hook fade), f190–192 / f270–272 / f380–381 / f786–787 (caption swaps), f491 (touch lead-in), f533–535
(segmented thumb slide) — all intended. Tiles i−2…i+2 or wider looked at for: banner in (f44–55), accept (f147–158), seam caption (f165–176),
segmented control (f530–541), call pill → clock (f542–553), sheet down (f578–589), v10a (f722–733), notebook handoff (f735–752, region diff),
cut to dark (f866–883), pill → FRIZER (f984–995), FRIZER out (f1080–1097), logo draw (f1096–1113). Nothing left over, no ghosting, no pop.
Build → check 0 errors (76 pre-existing safe-zone warnings on phone UI text, 1 lint warning `.wave` z −1).

**Not verified / not heard**: audio byte-identical to v7, nothing new to hear. The banner slides out from an invisible edge at y 54 (under the
status bar) instead of from the top of the screen — reads as "from under the bar"; flag if a Dynamic-Island grow is wanted instead.
**Weakest shot:** unchanged (voiceless Gost → Senad → Dalje stretch, 17.8–19.8 s).

### User notes on v9 (2026-11-28, after approval)
- 0:13–0:24 zoomed-in app: the phone sits too high (top touches the frame edge, header cut), so the eye goes to the top and gets lost while the action is lower. Move the phone down / zoom out slightly so the whole phone fits with margin and the key rows sit near the frame centre.

### User notes on v10 (2026-11-28)
- Phone hand is anatomically wrong (user screenshot, app section): left-hand fingers/thumb layout on a forearm entering from the bottom right. Kenan's right arm holds the clippers (top right), so the phone is in his LEFT hand: forearm/sleeve from the bottom LEFT, palm behind the phone, thumb on the left edge, four fingers curled around the right edge. Must be correct in every framing.
