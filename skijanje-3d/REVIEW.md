# Skijanje 3D — review log

## Roblox-like round 10 (v10, 2026-11-30): two cuts (brzo / normalno) + TikTok / Reels safe zones. Delivered: `video/Skijanje Roblox v10 brzo.mp4` + `video/Skijanje Roblox v10.mp4` (v1–v9 kept)

**1. Two cuts, one switch.** `config.js` ends with `window.Z.variant = "brzo" | "normalno"` (left on **normalno**): an IIFE sets `voice.tempo`,
`voice.head` / `voice.tail`, every line's gap, and `Z.cut` = the offsets after "fokus" (`cross = e(v04) + crossAfter`, `meme0 = cross +
memeAfter`); v05's gap is computed so it starts `v05Lead` after the phone settles. `tools/build.mjs` already divides every word time (and the
words.json hand fixes, and from / to) by the tempo, so every cue still lands on its word (checked: call on "zove", tings on "piše" / "poruke",
logo on "Koristi", Mirza on "sjedne" all follow). Nothing is cut inside a take.
- **normalno** = v9 exactly (tempo 1.0, head / tail 0.04 / 0.05, the v9 gaps, crossAfter 0.08, memeAfter 0.1, v05Lead 0.08): timing.js is
  byte-identical (md5) to v9's.
- **brzo**: Sara ×1.1 (atempo), head / tail 0.025 s, gaps v01 2.17 · v02 0.10 · v03 0.03 · v04 0.03 (≈0.15 / 0.08 / 0.08 s of silence: the hook
  is one breath) · crossAfter 0.02, memeAfter 0.05 (the meme ≈0.10 s after "fokus" ends; v9 0.22) · v05Lead 0 (v05 on the settled phone) ·
  v06 0.40 · **v07 1.32** · **v08 0.55** · v09 0.90. Picture limits: v07 can't come sooner, the app booking (color → aStripe) is a fixed 3.7 s of
  taps / drums and "sjedne" must land after Raspored is up (lands[0] = landed + 0.12 = sjedne − 0.05 exactly); v08: the Raspored stripe
  (0.6 s) must mostly pass before the whip to the replay (replay = stripe + 0.46); v09 0.90 keeps the replay jump landed before the brake.

**2. Safe zones** (union of TikTok + IG Reels, conservative: TOP y 0–200 · RIGHT x 900–1080 × y 650–1600 · BOTTOM y 1520–1920 · text ≥ 60 px
from the left). New `tools/safezone.mjs`: red-tinted zones + labels (yellow left margin) on stills from a RENDER (or a qa-snap folder before
rendering), cue expressions for times (`call+0.6`), one contact sheet; the shot list is `tools/safezone-shots.txt`. v9 baseline:
`snaps/v10sz/v9-before.jpg`. Collisions found and fixed (numbers in `config.js` → `Z.safe`, used by lib/film.js):
- **Call card** (Mirza, buttons) sat in TOP (y 40–252) → top 220 (y 220–432); it still enters from / leaves to the same place.
- **Message stack** follows it: 280 / 296 / 312 → 460 / 476 / 492 (ends y ≤ 642, so its right end at x 1020 stays above the RIGHT column).
- **Replay push** "Novi termin – Mirza…" at y 196 (touching TOP) → 232; same enter / exit positions.
- **App phones** (both, scale 1.95 → 1.98, centred): Nastavi / Zakaži / Gotovo at y ≈1680 and Raspored's Mirza 17:30 row ≈1500 + tab bar in
  BOTTOM; the 20 KM column at x ≈887 brushing RIGHT → scale **1.74 → 1.765, y −130 → −142** (entry 1.62 / 1.6 from y 430 / 490): key rows now in
  x ≈210–870, y ≈230–1475 (only the bezel edge / status bar / home bar touch the zones).
- **End card DM box** (x 120–960 × y 960–1092) ran into RIGHT → 700 px wide, centred (x 190–890; the pulsing send button stays < 900).
  The rest of the end card (logo, Chairo, "Pošalji mi u DM:", "Šaljem ti besplatan link.", chairo.app at y ≤ 1362) was already clear.
- Already clear (no change): the cold-open / loop phone, the headline (y 280+), the logo + word, the bear (left of centre), the crash pine,
  the whole 3D. Decorative REC UI / corners / skis / DM bubbles stay in the zones by design.

**Measured:** brzo **34.94 s** (v01 2.17–3.83 · v02 3.93–6.24 · v03 6.27–7.38 · v04 7.41–9.12 · v05 15.75–19.05 · v06 19.45–22.07 · v07 23.39–26.95 ·
v08 27.50–29.35 · v09 30.25–34.54; call 5.64 · **meme 9.19** · **crash 14.41** · still 15.75 · freeze 16.05 · colour 19.07 · Raspored 23.71 · replay
27.10 · end card 30.50). normalno **39.00 s** (= v9: meme 10.41, crash 15.63). Both: check --no-cache 0 errors (see doubts), render 1 m 31 s /
1 m 37 s, final brzo **−14.0 LUFS / −1.9 dBTP**, normalno **−14.1 / −2.0**; blackdetect none; loop last vs frame 0 PSNR 40.7 / 39.7 dB (v9 by
the same method 39.8; normalno frame 0 = v9 frame 0, PSNR ∞). Voice over the ringtone alone (rebuilt as placed): brzo v03 +8.8 / v04 +8.8,
normalno +8.7 / +8.8 LU; over all fx v03 +5.9 (the three tings, as v8/v9); over the music ≥ +15.3. Over "zove" (ring's first attack under the
word's tail) +3.9 / +3.8, as in v8.
**QA:** `snaps/v10sz/brzo-safezones.jpg`, `snaps/v10sz/normalno-safezones.jpg` (from the FINAL renders: cold open, call, messages, swipe,
bear, pine, phone, headline, logo, every app step, Zakazano, Raspored + Mirza, full day, replay push, end card built, last frame) —
nothing important in a zone. `snaps/v10sz/brzo-edges.jpg` = full-size crops of the right edge (DM box, 17:30 drum, Raspored 20 KM).
Renders: `renders/v10-brzo(-final).mp4`, `renders/v10(-final).mp4`; each one's timing / stems / sfx events beside it (`renders/v10-brzo.*`,
`renders/v10.*`). v9 sources: `handoffs/v9-backup/`.
**Not verified / doubts:** not heard. At ×1.1 Sara may sound hurried in v05 / v09 (pitch is kept). The brzo hook's 0.08 s joins (v02→v03→v04)
are by measurement only. **HyperFrames' own check** uses much stricter zones (its union clear box ≈ x 120–780 × y 288–1248): it reports
24 layout warnings (the REC UI, the phones' 17:30 drum / prices / Mirza row / status bar, "Šaljem ti besplatan link.") — these are outside
the zones of this brief and were left; meeting HF's zones would need phones at ~1.2× (a very different look). The phones are ~11 % smaller than
v9. chairo.app on screen 1.06 s (brzo) / 1.16 s (the same warning as v8 / v9).
**Weakest:** brzo v07 still needs a 1.32 s gap (the app booking's own length); to go faster, the booking taps themselves would have to be quicker.

---

## Roblox-like round 9 (v9, 2026-11-30): the phone GETS there. Delivered: `video/Skijanje Roblox v9.mp4` (v1–v8 kept)

**User feedback on v8:** "make the transition when he smashes into the tree look better. Right now the phone on the floor looks like it
just appears there." → the crash → phone moment is now one physical sequence (lib/slope3d.js, lib/film.js, config cues):
1. **Impact** (unchanged): the 3-frame white flash + kick, ONE thud (+ the soft snow puff) at `crash`.
2. **Thrown** (`flashEnd` → `slam`, 0.48 s): the phone IS the camera: the recording flies off the pine on an arc (back + right, ~1.3 m up)
   at a near-constant spin (pitch over backwards ≈ 1¼ turn + 1.5 rad yaw + 1.9 rad roll): trees, the night sky, snow sweeping past,
   with a real motion blur (new grade-pass taps along each frame's pitch/yaw smear + roll spin, 180° shutter). The camera's lamp is
   off while it flies (it blew the snow out to white).
3. **Slam** (`slam` → `dropCut`, 4 frames): the lens digs into the snow (−9 cm, a rattling jolt), a pale snow-light jolt, snow cubes
   just in front of the lens + soft snow clumps on the lens (DOM `#lslam`), and a crack line shoots across the recorded image
   (SVG drawn on in 2 frames). REC dot stops.
4. **Hard cut to the outside shot** (`dropCut`): the phone drops into frame from the top, hits the snow at `pHit` (the screen crack
   spreads from the impact point over 0.22 s, a puff of 3–9 mm snow cubes + a faint dust), one small bounce (lands `pHit2`), a short
   skid + turn, settled at `still` on `PH_REST` = exactly the frame-0 pose; the puff cubes fall back and melt into the snow by
   still + 0.45. The camera eases in from the cut (dropShot u over dropCut → still + 0.3). The cold open / loop tail never run the
   landing (PH_REST + the full crack), so frame 0 and the seamless loop are unchanged.
- Cues: `slam` = crash + 0.58 · `dropCut` = slam + 0.12 · `pHit` = dropCut + 0.14 · `pHit2` = pHit + 0.2 · `still` = pHit2 + 0.3
  (= crash + 1.34, was + 0.6). v05 gap 6.08 → 6.82 so it still starts still + 0.08 (the turn right after the phone settles).
- Sound: + ONE soft landing thump (`thud.wav` 0.16) at the slam + a tiny crack tick (`tick.wav` 0.06) at pHit. Nothing else added.

**Measured:** film **39.00 s** (v8 38.26). crash 15.63 (f469) · throw 15.73–16.21 (f472–486) · slam 16.21 (crack f489) · cut 16.33 (f490)
· phone in frame f493 · hit 16.47 (f494) · bounce lands 16.67 (f500) · settled 16.97 (f509) · lonely ting 17.17 · freeze 17.27 ·
v05 17.05–20.69 · colour 20.71 · v06 21.44 · v07 25.78 · v08 30.27 · v09 33.86–38.60. check --no-cache 0 errors; render
`renders/v9.mp4` 1170 frames in 2 m 43 s; final **−14.1 LUFS, −2.0 dBTP**; last frame vs frame 0 PSNR 43.5 dB. Settled frame (f509)
vs frame 0: same phone pose; the camera is still easing in, the lonely banner not yet in, a few puff cubes still melting (PSNR 21 dB).
**QA from the render:** `snaps/v9r/sheet-crash-to-settle.jpg` (EVERY frame f469–f509), `snaps/v9r/sheet-settle-plus1s.jpg`
(f510–f539: the ting, the freeze, the headline), `snaps/v9r/sheet-loop.jpg` (frame 0 · settled f509 · last f1169). Pre-render
iterations: `snaps/v9a`–`v9d`.
**Not verified / unsure:** not heard. f484–486 (the last 3 frames before the slam) are a flat blue-white snow surface (the ground near
the crash site has little texture at 0.3–0.8 m); f471–472 are the green wall of the pine right after the flash. The landing thump is on
the POV slam and the crack tick on the outside hit (one each, as asked); the outside phone's first hit has no thump of its own.
**Weakest:** f484–486 flat snow before the slam. v8 sources: `handoffs/v8-backup/`.

---

## Roblox-like round 8 (v8, 2026-11-30): the REAL voice. Delivered: `video/Skijanje Roblox v8.mp4` (v1–v7 kept)

**What changed:** the edge-tts Goran stand-in is gone; the voice is now the user's **ElevenLabs "Sara – Sharp & Professional"
(Eleven v4, playful tags)**, one take per line: `source/sara-raw/t01.mp3 … t09.mp3` (= v01 … v09). Picture unchanged except where
the cues follow the new word times.
- `tools/build.mjs`: new `voice.provider: "files"` (`dir`, `map` {line → take}, `tempo` 1.0, `lufs` −19, `head` 0.04, `tail` 0.05):
  each take is trimmed to its speech (10 ms RMS over −45 dB, + head/tail, 8 ms / 30 ms fades; an mp3 end click in t02 at 2.74 s is
  left out), loudness-matched per take to −19 LUFS, then laid out with config gaps through the existing one-file-per-line path.
  Nothing is inserted inside a take; tempo 1.0 (no atempo).
- `tools/sara-words.mjs` (new): word times. Each take → 16 kHz mono wav in its own temp folder → `hyperframes transcribe --engine
  parakeet --language hr` → mapped onto the SCRIPT words (same count → by position; different count → letter alignment), cached in
  `source/sara-raw/words.json` (keyed on the take's sha1 → the build is deterministic). Hand fixes measured from the loudness /
  fricative trace live in each entry's `fix` (+ `note`): t04 izgubiš 0.30 · t05 Koristi 2.56, Čero 3.07 (parakeet merged them into
  "Coristiro") · t07 sjedne 1.14 · t08 skijaš 0.62, na 1.23, miru 1.42 (heard "A T es que nameiro") · t09 i 2.49, šaljem 2.59, Čero 4.19.
  Parakeet's other starts were checked against the trace (e.g. t02 "te" 1.76 / "zove" 1.92) and kept.
- config: gaps re-set for the new head/tail (v01 2.20 · v02 0.27 · v03 0.12 · v04 0.12 → ≈0.35 / 0.2 / 0.2 s of silence, the hook flows
  as one sentence; v05 6.08; v06 0.75 · v07 1.45 · v08 0.55 · v09 1.55). `cross` = e(v04) + 0.08 (was − 0.1: the line end now sits
  0.04 s after the speech, not 0.22) → the swipe 0.12 s and the meme 0.22 s after "fokus" ends, as in v7. Ringtone 0.16 → 0.13.

**How to swap a take:** export the new line from ElevenLabs, save it over the old one in `source/sara-raw/` (same name, e.g. `t05.mp3`),
`npm run build`. The build sees the changed file, transcribes it again (parakeet, ~3 s) and drops that take's old hand `fix` (it says so):
check the cue words it prints (`words  t05: heard … → Koristi@… Čero@…`) and, if parakeet merged words again, put a new `fix` in
`words.json`. `node tools/sara-words.mjs` does the word step alone. Then `npm run check` → render → final.

**Measured:** film **38.26 s** (v7 35.23: the real takes are slower and more natural; tempo left at 1.0). Lines (film): v01 2.20–4.05 ·
v02 4.32–6.87 · v03 6.99–8.23 · v04 8.35–10.23 · v05 16.31–19.95 · v06 20.70–23.59 · v07 25.04–28.98 · v08 29.53–31.57 · v09 33.12–37.86.
Cues: call 6.20 ("zove") · tings 7.08 ("piše") / 7.57 ("poruke") / 7.99 · focus 8.64 ("izgubiš") · swipe 10.31 · **meme 10.41** ·
**crash 15.63** · still 16.23 · v05 16.31 · freeze 16.53 · logo 18.74 ("Koristi") · Chairo 19.29 ("Čero") · colour 19.97 · Raspored 24.79 ·
replay 29.13 · end card 33.37 · loop0 37.91. check 0 errors / 1 warning (the url "chairo.app" is on screen 1.17 s < 2 s; it still appears
on "link", as in v7). Render `renders/v8.mp4` 1148 frames in 1 m 33 s; final **−14.1 LUFS, −2.1 dBTP**; blackdetect none; last frame
vs frame 0 PSNR 44.4 dB.
**Voice vs the rest (stems, LUFS per line):** every line vo −19.0; music −35.0 / −35.2 / −35.4 / −35.1 / (silent) / −37.2 / −37.2 / −35.0 /
−34.8 (≥ +15.8 LU); fx v01 −37.7 · v02 −33.1 · v03 −24.9 (the three tings) · v04 −28.5 · v05 −31.0 · v06 −36.2 · v07 −41.1 · v08 −35.5 · v09 −27.6.
Ringtone alone (as placed): v03 −27.7, v04 −27.8 → the voice **+8.7 / +8.8 LU** over it; over "zove" itself (6.20–6.82, the ring's first
attack under the word's fading end) only +4.1.
**QA from the render:** `snaps/v8r/sheet-hook.jpg` (f0 phone, f61 rewind, f64 REC 00:00, v01 f68/100, v02 f131/170, the card on "zove"
f186→192, the messages f213/228/240, izgubiš f259, the drift f285, the swipe f305, the meme f313/384/411, the crash f469, the phone f487) +
`snaps/v8r/sheet-rest.jpg` (freeze, headline, logo on "Koristi", Chairo on "Čero", colour, the app, Zakazano, Raspored empty/full, the
replay + push, the end card, DM, url, dissolve, f1147 vs f0).
**Not verified / unsure:** not heard (no ears here). Parakeet heard the brand as "čejero" in t09 and "…tiro" in t05: the trace shows
Č-e-(r tap)-o in both, so it is probably "Čero", but it may sound like "Čejro"/"Čairo": listen. t09 opens "Pošaljem je…" in parakeet's
ears ("Pošalji mi"?). The meme now starts at 10.4 s (v7 8.95): the hook is ~1.5 s longer; voice.tempo 1.05 would win back ≈1.3 s.
**Weakest:** the hook is longer before the meme pays off. v7 sources: `handoffs/v7-backup/`.

---

## Roblox-like round 7 (v7, 2026-11-30): the voice says WHY he falls. Delivered: `video/Skijanje Roblox v7.mp4` (v1–v6 kept)

**User feedback on v6:** "we're losing the point of WHY he loses his balance." New hook voice (edge-tts Goran stand-in, natural pace):
v01 "Ti si frizer na skijanju." · v02 "I niotkuda, neko te zove…" (the call on "zove") · v03 "…piše ti poruke…" (the messages) ·
v04 "…i izgubiš fokus." (the drift shows; the swipe + the meme right after). CALL FIRST, then MESSAGES. Everything else from v6 kept.
**Changed:**
- Script: v01–v04 at `voices.hook` (+8 %, was +32 % for v01); gaps v02 0.2, v03/v04 0.05; v05 gap 9.24 → 5.90 (still starts
  still + 0.08).
- Cues: `call` = w(v02 "zove") − 0.04 = 5.28; tings = w(v03 "piše") + 0.04 = 6.05, w(v03 "poruke") + 0.04 = 6.55, + 0.42 = 6.97;
  `focus` = w(v04 "izgubiš") = 7.48; `cross` = e(v04) − 0.1 = 8.85; meme0 8.95; `rings` every 1.0 s from the call (5.28 / 6.28 / 7.28 / 8.28).
- Ringtone: `tools/make-ringtone.mjs` now writes `ringtone-v7.wav` (6 rings, 1.0 s apart, each with the vibration); played from the call
  until `cross` (build.mjs: an sfx 6th item may now be a cue name = play until that cue), at 0.16 (v6 0.34) because the voice now
  speaks over it. The music still ducks −12 dB under the whole ring (`cues.ring`).
- The card + the messages (film.js / index.html): the card is up first; each message slides out from BEHIND the card (`#callb` z-index
  10, from y 110 → 280) and the older ones step back into the iOS stack (296 / 312, scale 0.95 / 0.9) on each ting.
- The drift (slope3d `HK`, start x 10.5): dead straight to the call, an unnoticed 0 → 6° drift while it rings and pings, 6 → 18° from
  "izgubiš fokus" to the swipe (the trees swing in), 21° as the meme starts (x 17.2 at meme0: he looks up at the trees too late), then
  the v6 meme steering. Max heading rate still 60°/s (the "Lijeva!" turn).
- The mast spotlights dim when the lens passes within ~5–16 m of the mast (the bottom-of-frame white haze at ~5.2 s, from the new
  line close to the right-hand masts, is gone).
**Measured:** film **35.23 s**. v01 2.18–3.79 · v02 3.99–5.90 · v03 5.95–7.23 · v04 7.28–8.95 · v05 14.85–17.97 · v06 18.67 · v07 22.90 ·
v08 27.88 · v09 30.83–34.83. crash 14.17 · still 14.77 · colour 17.99 · Raspored 22.65 · replay 27.48 · end card 31.08 · loop0 34.88.
check 0 errors / 0 warnings; render `renders/v7.mp4` 1057 frames in 1 m 22 s; final **−14.0 LUFS, −1.9 dBTP**; blackdetect none;
last frame vs frame 0 PSNR 40.4 dB.
**Voice vs the phone (stems, LUFS):** v02 vo −19.0 / fx −30.6 / music −35.2 · v03 vo −19.0 / fx −24.1 (ringtone + 3 tings + wind) / music −35.5 ·
v04 vo −19.0 / fx −26.6 / music −35.5. The ringtone alone (as placed) −27.0: the voice is **+8 LU** over the ringtone, +5.1 over all the
effects in v03 (the tings), and the ringtone is +8.6 over the music. Crash window (13.67–16.17): `thud.wav` + the snow puff at 14.200,
the lonely ting 15.000. Nothing else.
**QA from the render:** `snaps/v7r/sheet-hook.jpg` (f0–63 phone + the 4 rewind frames, f64 REC 00:00, v01 f75–130, v02 f150, the card on
"zove" f158–170, the messages f190 / 200 / 212, the stack f215–258, the drift f245–265, the swipe f268, the meme f275–355, the jump
f330, the bear f390–415, the flash f424–428, the fall f432–443, the phone f450) + `snaps/v7r/sheet-rest.jpg` (the freeze, the app,
Raspored, the replay + push, the end card, frames 1055 / 1056 / 0). Pre-render: `snaps/v7a`, `snaps/v7b`.
**Not verified / unsure:** not heard. With three short hook lines the edge-tts stand-in reads the "…" as small pauses; the real voice
will change the cue times (all derived from the words, so a rebuild follows them). The meme now starts at 8.95 s. At 4.3–5.0 s a light
haze remains low in the frame near a mast (much less than before).
**Weakest:** the two frames before the flash (f424/425) are a flat wall of green cubes. v6 sources: `handoffs/v6-backup/`.

---

## Roblox-like round 6 (v6, 2026-11-30): a viewer's 7 notes. Delivered: `video/Skijanje Roblox v6.mp4` (v1–v5 kept)

**Feedback (the user's friend):** (1) the cold open should say the whole "…medo je tamo, medooo!"; (2) the ringtone can't be
noticed; (3) the call banner should look like a real iOS incoming call; (4) the rewind and the crash transitions feel messy;
(5) "Ti si frizer na skijanju." too slow, the hook should be quicker; (6) the run is unrealistic (perfect, then ~45° sideways);
(7) the crash sound repeats 3–4 times.
**Changed:**
1. **Cold open = the phone + "…medo je tamo, medooo!"** cut from `meme-offroad.wav` 9.50–11.45 (= the original clip 25.45–27.40; cut in the
   −36 dB gap before "medo", matched by loudness: the gaps at offroad 9.45 / 10.37 / 11.20 line up with meme-short 3.80 / 4.72 / 5.55),
   15 ms in / 150 ms out → `assets/sfx/meme-medo-open.wav` (1.95 s), at 0.03 s. The phone shot holds 0 → `rw0` 2.00.
2. **Ringtone:** `tools/make-ringtone.mjs` → `assets/sfx/ringtone-v6.wav`: an original marimba phrase (E6 A6 E6 B6 A6 E6 C7, sine + the bar's
   4× / 9.9× overtones + a mallet click, a short room, a 220 Hz phone-speaker high-pass), played twice (2 rings in 1.6 s) + a ~170 Hz
   vibration buzz on each ring. In the fx stem at 0.34 (the only SFX that got louder), cut at the swipe (1.72 s). New `cues.ring =
   [call, cross]`: the music ducks −12 dB (`config.ringDuckDb`, 50 ms in / 250 ms out) and the wind −4 dB under it.
3. **The call card** (`#callb`, index.html + film.js): a 1008 × 212 dark glass card (rgba 32,32,36,.78 + backdrop blur 38 px), a 136 px
   round avatar "M" (grey contact gradient) with two soft pulse rings, "Mirza" 56 px bold / "mobitel" 36 px, 118 px round red (handset
   rotated 135°) + green buttons. Slides down with expo.out (0.55 s, no bounce). Each ring (`cues.rings` = call, call + 0.8): the avatar
   pulses + breathes, the green button jiggles (±16° keyframes) + swells. The 3 banners slide down under it into an iOS STACK (the newest
   in front at y 280, the two older ones peeking 16 px each below, scale 0.95 / 0.9): more of the slope stays visible under the card.
4. **Transitions.** Opening: `run0 = rw0 + 4/30`: exactly 4 rewind frames, each a different clean moment going backwards (the pine at
   crash − 0.2, the jump approach, the forest edge, the piste), the first with ONE RGB-split flash (`uRgb`), all with fine scanlines +
   a light line jitter (the tear band, noise bars and washed colour are gone), a steady ◀◀, then a hard cut to REC 00:00 (2.133).
   Crash: the crash pine moved 1.5 m further (`TREE_D` 3.85: its lowest tier starts ~0.25 m past the crash point, so the lens TOUCHES it on
   the hit instead of riding 2 frames into green cubes; the bear + the burst moved with it) → a 3-frame white flash (12.133 / .167 / .2)
   with a camera kick → a 0.5 s readable fall seen from outside the pine (knocked ~2.2 m back under the flash, then drops onto his side:
   roll → 69°, the snow + needle cubes flying, turning away from the bear) → a hard cut to the phone settling in the snow at `still` =
   crash + 0.6 (was + 0.95). No spin, no white-out, no white veil.
5. **Hook:** v01 at edge-tts `+32 %` (`voices.quick`), 2.18–3.55 (1.37 s, was 1.72); ting1 = the line's end − 0.16 (3.39), then 3.99 / 4.54,
   the call 5.09 (run start → call 2.96 s; v5 4.07 s).
6. **Realistic skiing** (lib/slope3d.js): the line is integrated from a heading (`HK`, degrees off the fall line): he starts at x 9.5,
   straight, drifts ≤ 6° from the first ting, curves gradually to 19° while it rings (in the trees by meme0), "Desno ski, Suade!" carves
   right to 25° and back, "Lijeva!" a left carve to −15°, then dead straight at the pine (the jump on the way). The skis + the camera
   always point along the travel (the camera yaw = the heading + ≤ 2° shake); max heading rate 60°/s (the one short left turn); the
   lean (roll from the turn rate, ±0.2 rad) also works in the drift. XC 25.4 (v5 19).
7. **Crash SFX:** v5 played thud + impact-bass + a 9-crack snap burst + 3 synth crunches (crash, +0.42, white) + a tumble whoosh + a second
   thud + an impact-bass on the freeze. Now ONE: `thud.wav` 0.45 + one soft snow puff (the crunch synth at 0.125) on the same instant.
   build.mjs logs every placed SFX (`assets/audio/sfx-events.json`) and prints the crash window.
**Measured:** film **33.17 s** (v5 33.60). Cues: rw0 2.00 · run0 2.133 · v01 2.18–3.55 · tings 3.39 / 3.99 / 4.54 · call 5.09 · cross 6.79 ·
**meme0 6.89** · crash 12.11 · still 12.71 · v05 12.79 · freeze 13.01 · colour 15.93 · s8 20.59 · Mirza 21.81 · replay 25.42 · end card 29.03 ·
loop0 32.82. `npm run check` 0 errors, 0 warnings. Render `renders/v6.mp4` 996 frames in 1 m 18 s (`renders/v6-pre.mp4` = a first
render before the pine move, not delivered). `tools/final.mjs` → **−14.1 LUFS, −2.0 dBTP** (first pass) → `video/Skijanje Roblox v6.mp4`.
blackdetect: none. Loop: last frame (995) vs frame 0 PSNR **40.8 dB** (994 vs 995: 47.6; the difference image shows only grain).
**Ring (stems, LUFS, 5.12–6.78):** the ringtone alone −19.6 vs the ducked music −26.9 → **+7.3 LU** over the music (the music before the
ring, 3.9–4.5: −17.3, so the duck is −9.6 LU); the mix stays at −13.8 (no jump).
**SFX events crash − 0.5 … crash + 2 (11.61–14.11):** 12.142 `thud.wav` 0.45 · 12.142 snow puff 0.125 · 12.942 `ting.wav` 0.187 (the
lonely ting on the phone, 0.83 s later, not an impact). The meme's "medooo" (voice stem) ends at crash + 0.38. fx 11.6–12.1 −37.2,
12.1–12.7 −26.4, 12.7–14.1 −28.1 LUFS.
**QA from the render:** `snaps/v6r/sheet-open.jpg` (frames 0 / 30 / 59 the phone, 60–63 the 4 rewind frames, 64 REC 00:00, the tings,
the card sliding in 155, the card + stack 158–203, the drift 165–215, the forest, the jump 290–310, the bear 320–355, the pine 360–363,
the flash 364–366, the fall 367–381, the phone 382 / 390) + `snaps/v6r/sheet-rest.jpg` (the freeze + headline, Chairo, the app, Raspored
with Mirza, the replay push + the clean jump, the hockey stop, the end card, the dissolve 990, frames 994 / 995 / 0).
`snaps/v6r/loop-compare.jpg` = frame 995 | frame 0 | difference. Pre-render stills: `snaps/v6a`–`v6d`.
**Not verified / unsure:** not watched or heard in real time. The cut point of "medo je tamo" was found by loudness gaps, not by ear
(no Whisper installed): if the first syllable is clipped or a "-ke" of "basamake" is in, move the 9.50 start ±0.1 s. The ringtone is an
original synth melody (not the iOS tone), loud by measurement only. The card's backdrop blur is barely visible (the card is mostly
opaque). The rush pines still pass as big flat green faces at 6.9–7.7 s. The REC 00:00 frames (2.13–2.5) have a bright haze at the bottom
(a mast's light pool, as in v4/v5).
**Weakest shot:** f363 (12.10, the frame before the flash): the lens touches the pine's lowest tier, a big green cube face with a bloomed
snow cube at the left; the fall (12.23–12.69) is busy (a wall of flying cubes), though the tilt into the snow reads.
v5 sources: `handoffs/v5-backup/`.

---

## Roblox-like round 5 (v5, 2026-11-30): no look-down, a blocky bear. Delivered: `video/Skijanje Roblox v5.mp4` (v1–v4 kept)

**User feedback on v4:** (1) remove the look-down: the view stays forward through the tings + the call, he drifts off the piste
while it rings, the meme starts (~7.0 s) as he enters the forest; every other v4 timing kept. (2) add a blocky bear (the meme's
"medo"), clearly visible near the crash pine during "…ne u basamake, medo je tamo", alive, never hiding the pine at the hit.
**Changed (lib/slope3d.js; config.js only drops `c.look`):**
- The look-down (pitch −0.8 rad, the hold, the snap-up) is gone; only a small roll wobble on the ring. KX now drifts −2 → 16 between
  call − 0.2 (5.07) and meme0 (6.97), then right 26 / LEFT 19 / the jump / the pine as before. All cues identical to v4.
- **The bear:** a toy-block bear (~2.6 m: dark-brown legs + feet, a brown body with a light belly, arms on shoulder pivots, a head
  with a light muzzle, black nose + eyes with white glints, block ears with light insides), its own meshes (`BR`, `poseBear(t)`),
  standing 2.3 m left of his line, 1 m in front of the crash pine's bottom tier, body half-turned to the line. Life: breathing; the
  head looks off into the woods, turns to the camera at m_straight + 0.35 → + 0.8 (10.1–10.6) and keeps tracking it; the right paw
  waves from m_straight + 1.0 (10.8) on "medo je tamo" to the hit; a surprised hop (0.6 m) with both arms up at the crash. A thin
  wedge between his straight approach (last 36 m) and the bear is kept free of trees (`bearClear`; the left rush row is gone there).
**Visible:** a speck at ~9.8, small next to the jump block at 10.2, clear and facing the camera 10.6–11.2, big and waving
11.5–11.85, at the hit (12.0) only its paw at the left edge while the pine fills the frame. The hop at the crash is not seen (the lens is
in the pine). Not in the cold open (the optional peek was skipped), so the loop is unchanged.
**Measured:** film 33.60 s (unchanged); check 0 errors; render `renders/v5.mp4` 1 m 20 s; final −14.1 LUFS, **−1.5 dBTP**; blackdetect none;
the last frame vs frame 0 PSNR 42.0 dB. QA from the render: `snaps/v5r/sheet.jpg` (0–12.8 s dense + f1007 vs f0); pre-render `snaps/v5a`, `snaps/v5b`.
**Unsure / weakest:** during the call the pill + the 3 banners cover the top third, so the drift reads as trees swinging in at the
top left (5.9–6.8) more than as a visible piste edge. The left side of the last stretch is now a clearing (for the bear's sight line).
v4 sources: `handoffs/v4-backup/`.

---

## Roblox-like round 4 (v4, 2026-11-30): cold open + rewind, look-down call, Mirza closes the loop, a 4 s end card that loops. Delivered: `video/Skijanje Roblox v4.mp4` (v1–v3 kept)

**The 4 approved changes (handoffs/build-4.md):**
1. **Cold open (0–1.2 s).** 0–0.7: the cracked phone in the snow (the settled drop shot, a slow push-in, the lonely banner already in)
   + the "medooo" tail (`assets/sfx/meme-medo-tail.wav` = meme-short.wav 4.95–5.70, 20 ms in / 120 ms out, cue `open0`, 1.1 in the fx
   stem). 0.7–1.2: a VHS REWIND: `slope3d.rewindT` runs the film clock backwards (the white-out → the tumble → the snow flying back into
   the pine → the whole run streaking back to its start) + the `grade` uniform `uRw` (line jitter, a rolling tear band, a tracking-noise
   bar, an RGB split, scanlines, washed colour) + a blinking ◀◀ glyph (`#rwui`) + whoosh-rev at 0.1. The run + REC 00:00 at
   `run0` 1.2 (`recStart` = run0; the frozen screen's timer = crash − recStart). v01 "Ti si frizer na skijanju." 1.40–3.12. Music +
   wind hushed through the cold open (`cues.hush0`, build.mjs: two hush windows); the music grid starts on a downbeat at run0
   (`cues.musicIn`).
2. **The call = a compact pill + he looks down.** `#callb` is now an 880 × 118 iOS pill at the top (avatar M, "Mirza", "mobitel",
   decline/accept), the banners move 40 px (was 250). Tings 3.17 / 3.92 / 4.62, call 5.27 (ringtone cut at the snap-up: `config.sfx`
   6th item = max duration). `c.look` = call + 0.2: the camera pitches down 0.8 rad over 0.25 s (only snow + the skis, no horizon),
   holds ~1 s, SNAPS UP at `c.cross` 6.87: the forest dead ahead (KX now drifts −2 → 18.5 during the look-down; the rush rows start at
   cross − 0.4). **Meme0 6.97**, crash 12.19.
3. **Mirza closes the loop.** Raspored: the board's 17:30 "Dino" row is now **Mirza** (Fade + brada · do 18:15 · 20 KM), the old 13:00
   Mirza is **Nedim** (Mirza appears once). Mirza lands first, on "sjedne" (22.24), with a cream ring + glow that stays, a small pop and
   a white stripe. Replay (25.85): ONE quiet banner at 26.35–27.95 with the Chairo logo icon and the REAL push copy from
   `bsaas-app/supabase/functions/send-push/copy.ts` (bs, staff_bookings, booking_created): **"Novi termin" / "Mirza: Fade + brada, pet
   4.12. u 17:30"** (`config.replayPush`), one soft ting at 0.085. He lands the SAME jump clean: a copy of the wedge (red lip, orange
   sides) + the ice-blue block on the replay line (x −2.5), its own mesh shown only in the replay (the replay line crosses the run's
   first stretch); wedge 26.90–27.10, air to 28.00 (`jumpY2`), a soft landing, rides on, hockey stop 28.40.
4. **End card ~4 s + loop.** endIn = s(v09) + 0.25 = 29.45, film 33.60 (card 4.15 s). Logo 29.50, Chairo 29.70, "Pošalji mi u DM:"
   29.83, the DM box 29.98, ODMOR typed 30.33–30.63, sent 30.88, "Šaljem ti besplatan link." 31.10, chairo.app 32.13 (on "link"); all
   stay. From `loop0` 33.25 the card dissolves (0.3 s) into the cold-open pose, which slope3d renders on its own clock (tw = t − filmEnd)
   so the push-in and the falling cubes are continuous through the loop point; master fade 0.35 s (`config.fadeOut`).
   v08 gap 0.6 → 0.5, v09 2.3 → 1.5.

**Measured:** build: film **33.60 s**, mix −14.0 LUFS, −2.0 dBTP (WAV); voice over music v01 +15.7, v06–v09 +15.5 … +18.4. Cold open
mean −18.6 dB (the medooo at the meme's level), rewind −34.5 (quiet), last 0.4 s −19.6 fading to 0. `npm run check`: **0 errors**
(32 safe-zone warnings on the Raspored phone UI, as in earlier rounds). Render `renders/v4.mp4`: 1008 frames in **2 m 03 s**.
`tools/final.mjs` → `renders/v4-final.mp4` **−14.1 LUFS, −1.5 dBTP** on the first pass (no limiter, no hand re-encode needed: the
file starts on the 20 ms faded medooo, not a full-level downbeat) → `video/Skijanje Roblox v4.mp4`. blackdetect: none.
**Loop:** the last frame (n 1007) vs frame 0: PSNR **41.7 dB** = the same as two consecutive frames (n 1006 vs 1007: 41.1 dB).
**QA from the render:** `snaps/v4r/sheet-open.jpg` (0.3 cold open, 0.75–1.1 the rewind, 1.4 REC 00:00, the tings, 5.4 the pill,
5.8–6.85 the look-down, 6.95 the snap-up into the forest, 7.3–10.6 right / left / the jump, 11.6 the pine, 12.15–12.4 the hit,
13.3 the phone) + `snaps/v4r/sheet-rest.jpg` (the freeze, the app, Zakazano, Raspored with Mirza 17:30 highlighted, the replay banner
26.6–28.2 + the clean jump 27.05–27.6, the hockey stop, the end card 30–33.3, then frames 1006 / 1007 / 0 side by side). Pre-render
stills: `snaps/v4a/`.
**Not verified / unsure:** not watched in real time (stills + key times only). The look-down shows the ski tops with the blue binding
blocks large in frame; reads as "looking down", but it is a lot of ski. The rewind is 15 frames: the tumble reverses clearly, the run
part strobes (by design, a fast rewind). The replay banner overlaps the run's approach to the jump (26.35–27.95) and slides up just
before the landing. The REC timer in the replay counts from 00:00 again (as v3). Sound measured, not heard; the stand-in voice/
ringtone/ski sounds are the user's to replace. v3 sources are kept in `handoffs/v3-backup/`.
**Weakest shot:** the first rewind frames (0.75–0.85) are mostly white/green blur (the reversed white-out + hit) before the
tumble reads.

---

## Roblox-like round 3 (v3, 2026-11-30): a much shorter hook, the call, a fast turn. Delivered: `video/Skijanje Roblox v3.mp4` (v1, v2 kept)

**User feedback on v2:** a much shorter hook ("Ti si frizer na skijanju."), no v03/v04, no storm; 2–3 single banners then an
INCOMING CALL; he veers off; the meme at ~7 s; a very short turn (v05 faster, straight to the app once "Čero" lands).
**Changed:**
- Script: v01 "Ti si frizer na skijanju." (0.30–2.02); v03 + v04 deleted; v05 "Ne dozvoli da ti se ovo desi. Koristi Čero." said
  at +24 % (`voices.fast`, `who: "fast"`), gap 11.23 → 13.25–16.37, right on the cracked phone. v06–v09 unchanged.
- Cues: ting1 2.07 / ting2 2.97 / ting3 3.82 (3 single banners, no storm: `c.storm = []`), **call 4.62**, the swipe (`c.cross`)
  6.88, **meme0 7.00** (absolute), m_r1 7.10, m_l1 8.90, m_straight 9.80, **crash 12.22**, still 13.17, lastTing 13.27, freeze 13.45
  (v05 + 0.2; cap1 on the freeze), cap2 13.98, brandIn 15.37, wordIn 15.79, **color (app start) 16.39** (= wordIn + 0.4), s8 21.05,
  replay 25.98, end card 29.33. buzzes = 3 tings + the lonely one; buzzGain [1, 1, 1, 1.1].
- The call: `#callb` (index.html + lib/film.js), an opaque dark iOS-like card at the top: avatar "M", "Mirza", "mobitel", red
  decline + green accept (breathing with the ring); the 3 banners slide down under it; swiped off with them at `c.cross`. Ringtone:
  `assets/sfx/ringtone.wav` (new, synthesized: a two-bar marimba-like E-major arpeggio, 2.4 s, faded) at 0.12 (tings 0.17).
- 3D: a call wobble (pitch down + roll: he looks at it) from `c.call` to the swipe; the path drifts off the piste during the call
  (x −2 → 12.5 by meme0), then RIGHT 26 → LEFT 19 → straight at the pine (the zig dropped, the jump kept: wedge 10.20–10.40,
  apex 10.79); the garland arch moved from s 96 to s 60 (the veer passed next to its right pillar).
**Measured:** film **36.43 s**; mix −14 LUFS, −2.0 dBTP; voice over music v01 +14.9, v06–v09 +15.7…+18.3. Crash → app 4.17 s.
`npm run check`: 0 errors, 0 warnings. Render `renders/v3.mp4`: 1093 frames in **3 min 11 s**; blackdetect: none.
**Delivery peak:** `tools/final.mjs` gave +0.2 dBTP even through its −3.5 dB limiter; the overshoot was the FIRST AAC frame (the mix
starts on a full-level downbeat at sample 0, 0.77 FS). `renders/v3-final.mp4` was re-encoded by hand with the same command + a 12 ms
`afade` in front of the limiter → **−14.1 LUFS, −1.4 dBTP** → `video/Skijanje Roblox v3.mp4` (36.43 s). (final.mjs itself unchanged.)
**QA from the render:** `snaps/r3/sheet.jpg` (28 frames: 0.5, each ting, the call 4.9–6.5, the swipe 6.95, the forest 7.6, right
8.4, left 9.3, the wedge lip 10.3, the block 10.8, the pine 11.6, the hit 12.15, the tumble 12.35, the burst 12.8, the cracked phone
13.3, the freeze + headline 13.7–15.5, the logo 16.1, the app 16.8–19, Raspored 23, the replay 27–28.6, the end card 31.5–36.2).
**Not verified / weakest:** not watched in real time. The veer during the call is mostly hidden behind the call card + banners
(the drift is real but reads late, at the swipe). The headline appears 0.2 s after "Ne dozvoli" starts. The ringtone is a synth
stand-in (no real iOS tone). 36.4 s is just over the 33–36 s aim (the end card keeps its 7 s).

---

## Roblox-like round 2 (v2, 2026-11-30): the short meme. Delivered: `video/Skijanje Roblox v2.mp4` (v1 kept)

**User feedback on v1:** "It's okay", but the meme part is too long: keep it to 5–7 s.
**Changed:**
- `config.meme` → the user's edited clip `assets/sfx/meme-short.wav` (5.75 s, −18 LUFS), still ONE dry play at gain 1.0 in the
  voice stem; `crashAt` 5.22; `words` r1 0.1 / l1 1.9 / straight 2.8 / medo 5.0. Verified by 50 ms RMS: speech 0.10–1.45
  ("Desno ski, Suade!"), 1.90–2.45 ("Lijeva!"), silence 2.50–2.75, 2.80–4.95 ("…ne u basamake, medo je tamo"), 5.00–5.60
  ("medooo", loudest at 5.20).
- v05 gap 13.65 → 7.92 (0.05 + 5.22 + 2.65); `maxLength` 54 → 48. Everything after the crash moves 5.73 s earlier.
- `lib/slope3d.js`: KX re-keyed: swerve RIGHT to x 26 by m_r1 + 1.15 → hard LEFT to 18 by m_l1 + 0.55 → one quick zig onto the
  line (23.5) by m_straight + 0.35 → straight at the pine. The jump kept (it fits on "…ne u basamake"): wedge 15.95–16.15, air
  to 17.05, apex over the block at 16.54, then ~0.9 s straight at the crash pine (dead ahead from ~16.4). The old z1/z2 zig-zag is gone.
**Measured:** film **44.50 s** (v1 50.23); crash 17.97, freeze 20.32, colour 24.56, Raspored 29.20, replay 34.05, end card
37.41. Mix −14 LUFS, −1.7 dBTP; voice over music +15.7 … +18.3 (unchanged levels). `npm run check`: 0 errors, 0 warnings.
Render `renders/v2.mp4`: 1335 frames in **3 min 01 s**. Final `renders/v2-final.mp4`: −14.2 LUFS, −3.3 dBTP (the final.mjs limiter
pass) → `video/Skijanje Roblox v2.mp4`, 44.50 s. blackdetect: no black frames.
**QA from the render:** `snaps/r2/sheet.jpg` (28 frames: 0, a ting, the swipe, right 13.3–14.0, left 14.8, the zig 15.4, the
wedge 15.75, the lip 16.05, over the block 16.3, the pine ahead 16.6–17.6, the hit 17.9, the tumble/burst 18.05–18.4, the
white-out, the cracked phone 19.8, the freeze + logo, the app, Raspored, the replay + spray, the end card 39–44.3). Pre-render
stills of the new section: `snaps/v2a/sheet.jpg`.
**Not verified / weakest:** not watched in real time: the swerve-to-shout sync is set from the RMS word times, not by ear. Right →
left → zig + jump in 5.2 s is busy; if it feels crowded, drop the zig (KX key at m_straight + 0.35) or the jump. The meme's level
vs the music was not re-measured separately (same clip loudness and gain as v1, which led by ~+18 dB).

---

## Roblox-like round 1 (v1, 2026-11-30): the blocky toy world. Delivered: `video/Skijanje Roblox.mp4`

**The hang (qa-snap never got past page load):** a module exception, not Chrome. With `c.push = 0` and 12.5 m/s from frame 0
the crash moved to s = 387 m, so `fence(14.8, SC + 60, 440)` got n = round(−7/4) = −2 → `new InstancedMesh(…, -1)` →
`new Float32Array(-16)` → "Invalid typed array length: -16" → lib/slope3d.js died before resolving `__hf.buildReady.world`, and
qa-snap waited forever (its PAGEERROR only showed without the `| tail` pipe). Fixed: the fence is guarded and now runs SC+60 → SC+170;
`tools/qa-snap.cjs` now gives up after 120 s with a TIMEOUT line instead of hanging. (Two stale qa-snap node/Chrome pairs from 16:40
and 16:43 were still alive when this round started; they sat under their own `timeout 600` and were not the cause.)

**Built (lib/slope3d.js rewritten for the look; the machinery kept: distAt / runX / pathXatS, the rush row, shot(t), the crash
timing, the tumble, the white-out, the drop-shot screen canvas, the post chain, the mast-spot recycling):**
- **Terrain:** a 190 × 420 grid of 2 m cells; each cell's offset over the base slope (banks + fbm) is quantised to 0.5 m; tops
  tilt with the slope, vertical risers where neighbours differ (one indexed mesh, normals explicit, winding checked per quad).
  Piste cells brighter, a faint checker per cell, a stud bump map (one stud per 0.5 m) on the tops only. His forest line gets
  gentle steps only (corridor factor 0.4); the crash/phone site is level. The camera rides `rideY(t)` = the ground under him
  averaged over the last 0.16 s (a step = a little drop, never a teleport). Far peaks: a 240 × 240 voxel terrace (37.5 m cells,
  25 m steps), coloured by height (snow tops, purple rock, teal forest) + purple haze.
- **Sky:** blue → indigo → purple-magenta horizon, 2200 SQUARE stars (a few coloured), a glowing cube moon + halo, purple fog.
- **Look:** glossy plastic (Standard r 0.38 + a PMREM toy environment of coloured light panels at 0.55; clearcoat on ornaments/
  gifts/skis), hemisphere 1.35 + the moon from behind the camera, exposure 1.12 (forest +0.3), saturation 1.25, bloom 0.55.
- **Voxel pines:** 3 variants (4–5 stacked boxes alternating 0°/45°, two greens, a snow slab + a snow lump on each tier, a block
  trunk), each ONE merged vertex-coloured geometry → 3 InstancedMeshes, 2280 trees; cube fairy lights on the lit ones.
- **Blocks:** floodlight masts (foot block, red bands, crossbar, 3 lamp blocks with glowing faces, a cube light chain), orange
  block fences with white/orange rails + cube lights, a green-cube garland arch with cube ornaments, the blocky Christmas tree
  (9 tiers 0°/45°, snow slabs, cube ornaments on every face, ~290 cube lights, gift blocks, a flat extruded block star), 5 block
  chalets (log lines, a stepped red/blue roof with snow on each step, chimney, lit window blocks, a cube wreath, eave lights). All
  static blocks merged into 3 meshes (plastic / shiny / glow). No gondola station, no summit, no Jahorina.
- **The jump (new):** at `m_z2 − 0.7` a white block WEDGE (sheared to the slope, red lip, orange side blocks) → 0.9 s of air
  (apex 1.6 m over an icy-blue snow block with white caps) → a landing squash; the ski tips tilt up the wedge.
- **Steering:** KX keys sharpened (right 21 → harder right 32 → LEFT 21.5 → zig 30 / 22.5 / 30.5 / 24 → straight 27.5); the
  camera banks INTO each turn (roll from the yaw rate, ±0.32). Rush pines are slimmer (rf 0.40–0.52) at 0.45–1.85 m from his line.
- **Crash pine:** a voxel pine of ~1.4k 0.5 m cubes (7 tiers × 4 layers, circular, radius 3.6 m at the bottom, snow on each
  tier's top layer) whose lowest tier reaches 1.25 m before the crash point: at `frozen` the lens is ~1.2 m from a wall of green
  cubes; at the hit the lens is inside them. Burst = 900 cubes (70 % snow, 30 % needle-green) + the soft powder cloud.
- **Particles:** falling snow = 3200 + 420 tumbling CUBES (InstancedMesh; hidden within 1.3 m of the lens), the replay spray =
  800 snow cubes; glints are square points.
- **Skis:** chunky red blocks with a yellow stripe, a tilted tip block + cap, block bindings (white toe/heel, blue lever). No hands.
- **Drop shot:** the real phone (rounded box) in a crater of 48 × 48 snow voxel columns (4.5 cm) with a raised rim, a broken block
  branch with green cube needles, needle cubes and snow crumbs, falling micro-cubes; screen canvas unchanged (the frozen frame =
  the wall of green cubes).
- **Fest / blur:** the blocky Christmas tree and the block piste through the same BokehPass (cube-light bokeh behind the phones).
- **Grade:** the game-cam fisheye barrel 0.12 (was 0.075) normalised so the centre doesn't zoom; CA 0.003; grain 0.022.

**Measured:** `npm run build` re-run → timing.js + mix.wav byte-identical (md5) to the handoff's: film **50.23 s**, −14 LUFS,
−1.8 dBTP, voice over music +15.8 … +18.3. `npm run check`: **0 errors**. Render `renders/v1.mp4`: 1507 frames in **3 min 22 s**
(~7.5 fps; the realistic version was ~2.7 fps). `tools/final.mjs` → `renders/v1-final.mp4` −14.2 LUFS, −1.2 dBTP (AAC overshoot →
re-encoded through the −3.5 dBFS limiter) → copied to `video/Skijanje Roblox.mp4` (1080×1920, 30 fps, 50.23 s).
blackdetect over the whole render: no black frames. qa-snap: world built in ~25 ms after load, ~0.12 s per frame.
**QA from the render:** 34 frames (`snaps/r1/sheet-run.jpg`, `snaps/r1/sheet-rest.jpg`): 0, 2, the tings, the storm, the swipe,
each steer (13.5 → 18.3), the wedge lip (18.8), over the block (19.3), the straight (21.8), the crash pine (23.2), the frozen
wall (23.6), the hit (23.75), the burst (24.1), the white-out (24.6), the cracked phone (25.6), the freeze + headline, the logo,
the app steps, Raspored, the replay, the hockey-stop spray, the end card. Nothing half-loaded, no black frames.

**Not verified / weakest:**
- Not watched in real time: the swerve rhythm against the shouts and how the zig-zag feels in motion are judged from stills + the
  key times only. The banking roll in the zig-zag could feel strong.
- 42.4 s: the hockey-stop spray + the white haze fill most of the frame (as in the realistic version).
- The near-miss pines at 12–15 s still pass as big flat green faces near the lens (by design; slimmer than the first try).
- The phone in the snow: the 4.5 cm voxels read as big tiles at macro distance; blocky, but the phone looks "on" the crater rather
  than sunk into it.
- Audio unchanged and not re-listened (only measured).

---


## 3D round 1 (v1, 2026-11-30) — the v2 story rebuilt in REAL 3D, the look of "147 poruka", the new script + the real meme

**Built:** `lib/slope3d.js` (new, ~800 lines; the `decembar/lib/world3d.js` pattern: ES module, importmap three@0.181.2,
`renderAt(t)` on `hf-seek`, `window.__hf.buildReady.world`, renders `#gl` inside `#stage` under the DOM overlays). Replaces
`lib/pov.js` + `lib/drop.js` (left in lib/ but no longer loaded). One world, five shots:
- **World:** a 380 × 840 m displaced near terrain (summit plateau → 0.25 slope, banks, forest-floor fbm), a corduroy piste ribbon,
  a 9 km far-mountain bowl (ridged noise, vertex-coloured snow/rock/forest + haze) with the lit village ~2.3 km down (placed so
  it sits ABOVE the slope's tangent from the summit), a gradient sky dome, 2600 stars, a moon sprite + halo. ~2000 instanced pines
  (3 shapes, 7 jagged tiers + snow caps, a canvas needle texture + bump), string lights on the ones by the piste; 32 floodlight
  masts (3 emissive heads, glow, light-tree spiral, an additive pool decal each; the 4 nearest get a real SpotLight, assigned per
  slot = mast index mod 4 so nothing pops), fences with nets + fairy lights, the garland arch, the big Christmas tree (110 PBR
  ornaments, 520 lights, an emissive star, gifts), 5 chalets (lit windows, wreaths, eave lights, warm spill), the gondola top
  station (lit window band, bull-wheel housing) + the cable with lit cabins down to the valley. All ~8.3k little lights are ONE
  InstancedMesh twinkled per frame. Lights: hemisphere + a moon DirectionalLight (2048 shadow map, its frustum follows the shot),
  4 spots, 3 chalet points, a forest fill light on the camera, the drop-shot key.
- **POV:** the camera = his phone (80° vfov, 1.15 m, pitch −26°): ski tips + bindings on a rig (heading only, tilted to the slope),
  bob + handheld shake from the speed, a wobble per ting, a look-up at the swipe. The path: the run distance is the integral of
  `cues.spdV`; the lateral line is keyframed (`KX`): centre → drift right → out between two masts → weaving through the forest.
  Trees are cleared from that line at build time; a "rush" row of slim pines lines both sides of it.
- **Crash:** a card-built pine (trunk, 14 whorls × 8 branches, ~2k needle cards + snow clumps) + a wall of low branches right in
  the camera's line → white flash, 1400 soft snow particles + a powder cloud + 140 flying needle sprigs → the tumble (thrown back,
  roll ~410°, pitch swing to the sky and down) → the white-out (grade uniform) → the DOM white veil fades into the next shot.
- **Drop (3D):** a displaced snow patch with an impact crater at the crash site (the terrain is levelled there), the phone (rounded
  box, steel band), its screen a canvas texture = the frozen frame (rendered once at build from `cues.frozen`, cropped 390:844) +
  the camera UI + the crack (the v2 crack generator, drawn with Path2D) + the lonely banner (redrawn only when its offset changes),
  a glass sheen, a snapped branch, needles, crumbs, macro flakes, a warm key; DOF on. The freeze = a CSS filter on `#glwrap`.
- **Fest / blur:** the big Christmas tree (scene 7) and the floodlit piste (scene 8) through BokehPass (focus 0.5 m) → coloured bokeh.
- **Replay:** the clean line from s = 26 m past the tree, the hockey stop (yaw −72°), spray particles rising in front of the lens +
  a white haze.
- **Post:** MSAA ×4 HalfFloat target → BokehPass (only in drop / fest / blur) → UnrealBloom (0.55, threshold 0.9) → OutputPass (ACES)
  → grade (S-curve, saturation, a cool lift, vignette, grain; on the recording a phone-lens barrel + slight chromatic aberration;
  the hit flash; the white-out).

**Script (edge-tts Goran stand-in):** v01 "Zamisli: skijaš na vrhu Jahorine." · v02 "Snimaš svoj spust…" · v03 "I odjednom: poruka.
Pa još jedna. I još jedna." · v04 "Izgubiš kontrolu…" · [meme ×3] · v05 "Ne dozvoli da ti se ovo desi. Koristi Čero." · v06–v09 as v2.
**Meme:** the user's clip `assets/sfx/meme-basamake.wav` (config.meme): 3 plays at meme0 + 0 / 0.85 / 1.7 s; the first high/low-passed
+ a 3-tap aecho at 0.42, the second lighter at 0.7, the last dry at 1.25. It is mixed into the VOICE stem (it ducks the music +
the wind like the voice). The crash = the last play + 2.95 s (the tail of "medooo"; `meme.medoEnd`).

**Measured (build):** film **45.21 s**; mix −14.0 LUFS, −2.1 dBTP (WAV). Voice over music +15.0 … +20.4 dB (v05 +51, music cut).
Meme section (stems, LUFS): far take vo −26.4 / music −35.0 / fx −36.8 (+8.6 over music); overlap −22.0 / −35.4 / −36.5;
the dry take −15.2 / −35.4 / −36.6 (+20 over music, ~4 dB above the voice lines: "loud and close"). Crash 18.7–20.0: fx −23.6.
Storm: music −18.5 / fx −26.8 (no voice there). SFX levels unchanged from v2 (halved).
`npm run check`: **0 errors**, 34 warnings (the same phone-UI-near-the-edge safe-zone warnings as v2).
**Determinism:** 6 frames rendered in forward vs reverse seek order: identical (PSNR ∞; one tumble frame 99 dB).

**Gotchas (3D):**
- `log(1 + exp(x))` overflows to Infinity far down the valley → NaN vertices in the far terrain → a black screen (use a guarded softplus).
- A moon light from in front of the camera makes every pine a black cutout: the moon SPRITE stays front-left, the LIGHT comes
  from behind-left.
- From a summit on a convex slope you cannot see anything below the slope's tangent: the valley must be far enough to sit above it.
- The piste ribbon (transparent, polygon offset) swallowed the rear half of the skis: the skis ride 6 cm up.
- Points close to the lens become solid discs: flakes within 1.3 m of the camera are dropped; burst particles use a soft sprite.
- A 2 m terrain mesh on 1 m forest-floor bumps buries a 1 cm phone: level the terrain around the drop site.
- Spray emitted along the skis traced their silhouette in white: emit it ahead of the tips.
- `qa-snap.cjs` now waits for `window.__hf.buildReady` and dispatches `hf-seek` itself (seeking the GSAP timeline alone does not
  render the 3D).

---
*(the 2D film's log, rounds 1–2, below)*

# Skijanje — review log

## Round 1 (v1, 2026-11-30) — first full build from the approved storyboard

**Built:** machinery copied from `njujork/` (voice-timed `config.js`, `tools/build.mjs`, end card, Raspored fill, iPhone).
New: `lib/pov.js` (the phone-camera POV on a floodlit night piste, a canvas drawn from the clock by a setter tween:
perspective piste, net fence, floodlight masts + light cones + pools, pines, moguls, ski tracks, distant skiers, falling snow
streaking with speed, ski tips with bindings, pole tips (no hands), spray on the lens, the tumble, the white-out, the replay
hockey stop), `lib/drop.js` (the phone face-up in the snow, the cracked glass, the café bokeh), a fresh `index.html`
(new class names), the web booking page from kako-radi round 13 (book.ts copy, Geist), `film.js` rewritten.

**Sound:** `build.mjs` music is now an upbeat synth (122 BPM, Am–F–C–G: kick, claps, hats, offbeat saw bass, chord stabs,
arp); cut hard at the crash (`cues.hush` = crash → colour), a light bed under scenes 7–8, the full groove + a riser at the
replay. Wind = the sea synth driven by `cues.windV` (follows the speed), ducked −8 dB under the voice. Synthesized carving
"shhh" per turn, crash crunches, braking spray. Per-ting levels in `config.buzzGain`.

**Measured:** film 38.6 s; mix −14.1 LUFS, true peak −1.8 dBTP (WAV). Voice over music +15.0…+18.1 dB on every line
(+51 at the freeze: music silent). Voice over FX: v02 +4.5, v03 +5.9, **v04 +2.6** (the ting storm + full wind: deliberate
chaos), v08 +5.1, others ≥ +8. Section loudness: storm −13.2, replay −11.5 (hot: music + spray), end card −14.1.
`npm run check`: 0 errors; 38 layout warnings are phone-UI text near the bottom safe zone (Raspored rows, camera mode
labels on the lying phone) + one `negative_z_index` (the stripe, as in njujork).

**Gotchas hit:** a canvas `ctx.filter = blur()` per object made every seek take minutes (replaced by ghost copies);
the barrel bend must be clamped or far off-screen points fold back across the frame; zero-length `fromTo` tweens do not
revert on a backwards seek (use `tl.set` for visibility).

**Not verified:** the sound was measured, not heard. The stand-in voice is edge-tts Goran.
**Weakest shot:** the tumble (abstract: rotating sky/ground + spin arcs; could use a real snow-surface close-up).

## Round 2 (v2, 2026-11-30) — the user's six notes

**Changed:**
1. **Grade.** `pov.js makeBG`: near-flat ink/navy sky (`#060B1A`→`#101C3C`), a small moon glow (170 px, was 420), no clouds, no
   valley haze band; the peaks are flat moonlit fills with a crisp rim and one shaded facet per peak (the v1 full-height shade
   wedges read as curtains). Snow: two clean stops `#6A7CA6`→`#B2C1DE`→`#ECF1FA` (was a 4-stop grey-blue), lighter moguls,
   amber pools at 0.42 (was 0.6), the full-frame warm wash at half, mast cones at half, glows smaller. Skis: flat fills, no sheen
   gradient. `#lensvig` 0.62 → 0.4. `drop.js` snow bed: crisp white-blue with a fine grain (no big soft blobs). App screens untouched.
2. **The run.** No carving anywhere (`cvT*` windows + carve sfx gone). `pathX` = −1.2 m + a 0.6 m drift; from ting 1 to the
   crash the distracted skier drifts slowly (≤ 10°, camera yaw 0.35 × heading) toward a lone pine at the piste edge (x 10.4 m),
   arriving heading straight at it. Three single tings (v03 is now "I onda: poruka. Pa još jedna. I još jedna."), then the
   storm. At `cross` (crash − 0.45 s) he looks up: the banner stack is swiped up off the frame and the pine (h 12 m, 6 tiers,
   ragged needle edges, no motion ghosts) fills the frame; the hit = white flash + snow burst + flung needle sprigs, then the
   tumble (thrown back off the tree) and the white-out. The cracked phone's frozen frame shows the pine; the snow bed has a
   snapped branch and sprigs.
3. **Line.** v05 "Ne dozvoli da ti se ovo desi. Koristi Čero." (cap Chairo). Headline "Ne dozvoli da ti / se ovo desi.",
   logo on "Koristi", "Chairo" on "Čero".
4. **In-app booking.** The web page is gone. Scene 7 = the real app screens (dizajn.html via kako-radi `lib/dz.js` → new
   `lib/dzapp.js`): Kod koga ćeš? → tap Kenan → Nastavi → Fade + brada (20 KM) → Nastavi → the day drum rolls to "Pet 4.", the
   time drum to 17:30 (the title fills "u petak" / "u 17:30") → Zakaži · 20 KM → Zakazano (check pops, stripe over "Zakazano";
   Dan "Petak, 4. decembar"). v06 "Klijenti sami zakažu termin u aplikaciji." Raspored now shows Petak, 4. decembar (strip Pon 30
   … Sub 5, Pet 4 selected).
5. **Christmas.** World objects in `pov.js`: a big decorated tree (ornaments, a spiral of lights, a glowing star, a warm pool)
   at the left of the start, seen in the hook and passed; twinkling string lights on ~60 % of the pines; light-trees on every
   floodlight mast; fairy lights along the fence's top rope; a text-free garland arch over the piste; chalets with lit windows,
   wreaths and eave lights; snow glints; coloured lights in the valley. Music: sleigh bells (band-passed noise + metallic partials,
   16ths with shakes on 2 + 4) and a bell melody (sine + 2.76 / 5.4 partials) over the chords, also under the app scenes.
   Scene 7 background = festive bokeh (red / green / gold). End card: 12 small gold stars twinkling at the edges.
6. **SFX −6 dB.** Every `sfx` / `sfxLists` volume ×0.5, `buzzSfx` 0.34 → 0.17, `snowSfx` ×0.5, wind `sea.volume` 0.26 → 0.13,
   crash thud 0.45, impact-bass 0.07 (freeze 0.06). New: a short dry branch-snap burst at the hit (synth, at the crunch level).

**Measured (build):** film 41.83 s; mix −14.0 LUFS, −1.9 dBTP (WAV). Voice over music +15.3 … +18.3 dB (v05 +51, music silent).
Voice over FX: v01 +25, v02 +18.4, v03 +12.6, **v04 (the storm line) +8.6** (v1 +2.6), v05 +14.4, v06 +16.6, v07 +21.8,
v08 +18.4, v09 +30.1: the voice leads everywhere. Sections (stems, LUFS): crash 14.8–16.2 fx −22.8 (lands, not harsh); replay
music −16.6 / fx −21.0 (the groove + the spray, no voice for most of it).
`npm run check`: **0 errors**, 35 warnings, 7 info (phone-UI text near the bottom safe zone as in v1, the drums' rolling rows
overlapping mid-roll, the lying phone's panels, the bokeh camera's deliberate overflow).

**Gotchas (v2):** full-height shade wedges on a flat ridge fill read as vertical curtains (use one facet per local peak);
the crash tree is invisible under a full banner stack: the stack must leave (the "he looks up" swipe) before the tree can fill
the frame; needle sprigs that all start at the same radius make a ring that reads as a wreath (randomise the start radius).
`hide()` the pushed-from app layer after the push (its −110 px slide is otherwise still painted under the new screen).

**Render:** `renders/v2.mp4` → `renders/v2-final.mp4` (41.83 s, −14.1 LUFS, −1.5 dBTP AAC) → `video/Skijanje v2.mp4`. Stills from the
final render: `snaps/v2/` (+ `sheet-run.jpg`, `sheet-app.jpg`): straight run with the Christmas tree / arch / chalets, the
three tings, the storm, the swipe-off + the pine filling the frame, the hit, the tumble, the cracked phone, the headline, every
app step, Zakazano, Raspored Petak 4. decembar, the replay, the end card.

**Not verified:** the sound was measured, not heard (the bells/jingle balance, the branch snap). The stand-in voice is edge-tts Goran.
**Weakest shot:** the tumble (14.95–15.7 s) is still abstract (spin arcs + snow + a rotating pine); the lone pine close-up is flat
vector tiers (reads as a tree, but simple).

## v11 brzo (2026-11-30): the opening transition fixed
User: the transition in the first 3 s needed correcting. v10's cold open held a static phone, then a 4-frame "tape rewind" of four
unrelated moments (one with a full RGB split) and a hard cut: it read as a glitch / flicker, not a rewind.
- 1.35 → 1.77 s: the camera DIVES into the cracked screen (accelerating, rolls to the screen's own up, ends with the screen filling the frame).
- 1.80 → 2.10 s: a CONTINUOUS 10-frame rewind that starts on the screen's frozen frame (the pine; POV zoomed to the screen's crop, eased
  out over 4 frames), runs the recording backwards slow → fast → slow (past the bear, out of the forest, under the gate) and stops 2 frames
  after REC 00:00; RGB split on its first frame softened (0.45). Reversed whoosh lengthened to 0.36 s.
- run0 unchanged (2.133): no voice line, cue or later shot moved (only rw0 2.0 → 1.8, new cue zoomIn).
Measured: −14.0 LUFS, −1.9 dBTP, 34.97 s. Checked every frame 1.2–2.4 s (QA snaps + the final mp4). Not heard on a phone yet.
Output: renders/v11-brzo-final.mp4 → video/Skijanje Roblox v11 brzo.mp4. v10 sources in handoffs/v10-backup/. The normalno cut was NOT re-rendered (same code, would get the same transition).

## v12 brzo (2026-11-30): photo-flash pop instead of the dive
User: instead of zooming into the phone, try a flash / a "pop" like taking a photo.
- The dive into the screen is gone: the cracked phone just holds (slow push-in) until rw0 (1.80 s).
- rw0: a PHOTO-FLASH POP: the frame blows out white (additive flash 1.0 → 0.62 → 0.34 → 0.16 → 0.06 over 5 frames) while the picture
  kicks in ×1.10 and settles to ×1.0 over 4 frames; the continuous rewind (slow → fast → slow back to REC 00:00) comes out of the flash.
  No RGB split any more.
- Sound: a camera shutter click (assets/sfx/shutter.wav, tools/make-shutter.py: two clicks 56 ms apart), 0.32 → peaks −9 dB vs the
  "medooo" at −6 dB; the reversed whoosh stays under the rewind.
- run0 unchanged: no voice line / later cue moved.
Measured: −14.0 LUFS, −1.9 dBTP, 34.97 s. Checked every frame 1.67–2.17 s (QA snaps + the final mp4). Click not yet heard on a phone.
Output: renders/v12-brzo-final.mp4 → video/Skijanje Roblox v12 brzo.mp4. v11 (the dive) sources in handoffs/v11-backup/.

## v13 brzo (2026-11-30): just a white flash, no rewind
User: don't go backwards; just a quick white flash, then switch to the run.
- The tape rewind (frames, ◀◀ glyph, reversed whoosh, VHS jitter) is removed. rw0 = run0 = 2.133: the phone holds until then.
- #popflash (DOM, full frame incl. the REC UI, lib/film.js): one full-white frame on the phone's last frame (2.10), then the run starts
  under 0.75 white fading to 0 over 4 frames (clear by 2.27); the 3D kicks in ×1.08 → 1.0 (POP) under it. Shutter click on the white frame.
- run0 unchanged: nothing later moved.
Measured: −14.0 LUFS, −1.9 dBTP, 34.97 s. Frames 1.93–2.43 checked in QA snaps and the final mp4. Not heard on a phone.
Output: renders/v13-brzo-final.mp4 → video/Skijanje Roblox v13 brzo.mp4. v12 (flash + rewind) sources in handoffs/v12-backup/.

## v14 brzo (2026-12-01): no glitch frame before the drop + a landing sound
User: the glass shatter showed up on top of the effects at the slam (it looked like a glitch / a leftover frame); the phone should just
drop on the snow and the scene go on as it does after that frame. And the drop animation had no audio cue.
- slam → dropCut: the DOM crack lines + white snow clumps over the recording (lib/film.js #lslam) are OFF, the 3D lens-snow burst and the
  pale white jolt (lib/slope3d.js) are OFF. The thrown phone now lands face-down (the blue snow close-up, the jolt stays) and hard-cuts to
  the outside shot; the screen crack still spreads on the phone itself at pHit (unchanged).
- Sound: tools/build.mjs `land` synth (muffled packed-snow "pff" + a 78 Hz body thump, 0.4 s) at pHit (config.snowSfx.land 0.2) and ×0.4
  on the bounce (pHit2). Peaks in the fx stem: crash −9.6, slam −21.3, LAND −14.4, bounce −22.1 dBFS (subtle, ~5 dB under the crash).
- No cue / voice line moved (timing identical to v13).
Measured: −14.0 LUFS, −1.8 dBTP, 34.94 s. Frames 14.4–16.0 s checked in the final mp4. The landing sound was measured, not heard.
Output: renders/v14-brzo-final.mp4 → video/Skijanje Roblox v14 brzo.mp4. v13 sources in handoffs/v13-backup/. Project left on "normalno".

## v15 brzo (2026-12-01): everything inside the Instagram box (tall iPhones crop the sides)
User: on Instagram (iPhone 17) the corners/edges got cut. Instagram fills the taller screen → ~100 px cut off each side. First try
(scaled film over a blurred copy, "v14 brzo (Instagram).mp4") rejected: keep the picture full-frame, just move everything into the box.
Box: x 108–972, y 192–1728. The 3D scene still fills the whole frame; only the overlays moved:
- REC UI: corners at 120 / 206 px from the edges, REC pill top 226, 4K·30 left 206 / top 245, battery right 214 / top 248.
- Call card 1008 → 840 wide at x 120 (avatar 124, buttons 106, icons 54); message banners + the replay push 960 → 840 at x 120 (body 33 px).
- App phones scale 1.74/1.765 → 1.6/1.62, y −130/−142 → −58/−64 (top of the phone ≥ y 195, bottom ~1597 as before).
- End card: DM bubble lanes x 10 / 866 → 124 / 750, bubbles fade in/out at y 196 / 1660; sparkles pulled inside.
- config variant switched to "brzo" (left on brzo). No cue / voice line moved.
Checked in QA stills with the box drawn: REC UI, call + messages, app screens, Zakazano, Raspored ×2, push, end card.
Output: renders/v15-brzo-final.mp4 → video/Skijanje Roblox v15 brzo.mp4. v14 sources in handoffs/v14-backup/.
