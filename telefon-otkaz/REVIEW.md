# REVIEW — Telefon daje otkaz

## Round 1 (v1) — 2026-12-12
Build from the brief (no owner notes yet). Render: `renders/v1.mp4` (28.5 s), Telegram copy `renders/v1-tg.mp4`.

**Voices** — all ElevenLabs (TTS worked): narrator Katie, phone Marko, Kenan Davor, `eleven_v4` with audio tags; CTA = the shared Katie v3 takes.
Katie is the house CTA voice (hr-verified BCS), so narrator and CTA match. 2–3 candidates per line, picks:
v01 katie-2, v02 marko-2, v03 marko-1, v04 davor-3, v05 marko-2, v06 marko-1, v07 katie-3.

**Scribe word check** (every pick transcribed back): v02, v03, v05 ("Ćero" = spoken Čero), v06, v07 match word for word; v04 is the only
candidate saying "zakazivat" (others said "zakazivati"); v01 transcribes "Zamysli" — a Scribe quirk on every voice incl. native ones, heard as "Zamisli" in the waveform-aligned words, treated as a match.

**Measured**: `npm run check` 0 errors; mix −14.1 LUFS, −1.5 dBTP; bakes on the 30 fps grid (no in-between frames); snapshots every ~0.5 s + 100 % crops of the phone (bag pick-up, glasses), Kenan/Mirza faces, OTS flow, beach, CTA; rendered frame sheet (2 fps) has no empty frames. Captions/hook sit at y 1290–1460 (above the bottom 20 %), same as ne-dodje-b; the checker's stricter platform safe-zone warning applies to that shared position.

**SFX**: repo files + `assets/sfx/sea-waves.mp3` (sletis-s-mora), `door-bell.mp3` (samo-da-pitam), zip = Freesound #447449 "short sound of a zipper" by florianreichelt, **CC0** (cut + levelled: `assets/sfx/dl/zip-cut.wav`).

**NOT heard/verified**: the mix was not listened to (measured only) — check buzz vs hook voice, the silence beat after the buzz, zip/door levels, waves under the CTA. Lip timing of the phone mouth checked on frames only.

**Weakest shot**: the beach pose — the stick legs lie straight along the lounger and read thin; the hands behind the head look a bit like ears. Second: the bag pick-up is quick (0.6 s) and small in frame.

## Round 2 (v2) — 2026-12-13
Owner notes on v1 (build exactly these):
1. Fix the beach pose (thin stick legs, hands behind the head read as ears).
2. Add the "47" missed-call badge on the lock screen as the phone stands up.
3. Stand-up: no 90° rotation from flat to upright — the phone jumps up from lying flat and gains its legs mid-jump.
4. OTS scene (sunglasses pushed up on top): the phone frame draws above the sunglasses and the hands sit behind the frame — sunglasses and hands must be in front.
5. Door exit: after passing the door's left frame the phone is still visible, so the frame reads as a pillar. The wall must hide it once it's through the door.
6. CTA: remove the "još 27 mjesta" label and the countdown completely.
7. The bag hangs oddly off the phone's side — make it hang naturally.

Standing owner rule (memory.md 2026-12-13): no ElevenLabs. v2 re-voices every role with edge-tts stand-ins, timed with local Whisper `--free`.

### What was built (v2) — render `renders/v2.mp4` (26.6 s), Telegram copy `renders/v2-tg.mp4`
1. **Beach pose** — knees softly up, legs 44 pt (were 30 pt stick-straight, ext 1.4), soft curved legs resting along the seat, right
   foot crossed over the left, sneakers toes-up (×1.12); left arm rests on the lounger's edge, right hand holds the orange juice by
   its chest (glass upright in the world, small breathing bob). Nothing above the top corners any more. The side-table glass is gone
   (the juice is in its hand). Sunglasses, smile, banners kept. Snap: `snaps/v2-beach2/crops.jpg`.
2. **"47" badge** — the shop phone's lock screen shows the iOS Phone icon (green, white handset, 184 pt) with a red badge "47"
   (132 pt, 84 pt bold) under 14:32; it pops in on the way up (`c.badge`) and pulses on the landing; lock holds until `c.face`
   (0.55 s after the landing). `config.lock.missed = 47`. Snaps: `snaps/v2-jump/contact-sheet-2.jpg`.
3. **Stand-up = a jump** — the slab → bot hand-off in the slab's exact pose (rot −90°, edge-on), then ONE ballistic arc
   (`c.sitUp` → `c.upLand`, 0.5 s, apex 125 px): flips upright (power2.inOut) while the screen turns to us (power2.out), legs grow
   mid-air (`c.legs`, back.out) tucked then reaching down, lands on them: squash (legs bend 200→138, body 0.9 tall / wider) and a
   back.out settle; arms out to the hips after (`c.arms`). Sounds: whoosh on the launch, pop on the legs, thud on the landing
   (replaces v1's scrape). The 0.34 s pivot rotation is deleted. Snaps: `snaps/v2-jump/contact-sheet-1.jpg` (13 frames 4.10–5.10 s).
4. **OTS layering** — cause: lib/iphone.js's `.iph-ring` (z 46) escaped into the bot's stacking context and drew over the props
   svg. Fix: `.bot .host { z-index: 0 }` (index.html) — the phone is its own stacking context, so sunglasses, bag, strap, arms and
   hands draw in front of the frame in EVERY bot (shop, OTS, beach). Checked: OTS 12.05–16.15 s (`snaps/v2-ots/crops.jpg`), the
   shop wides, the beach.
5. **Door exit** — `#wallL` (svg in the shop camera, after the phone): the wall left of the doorway + baseboard + the left jamb
   repainted in front of the phone, so it vanishes behind the wall as it passes the jamb; then the door shuts. Frame by frame
   16.4–18.25 s: `snaps/v2-door/crops.jpg`.
6. **CTA counter** — `count` removed from this film's `config.cta` (lib/cta.js draws no label/number without it) and the ctaCount
   tick sfx removed. `_template/` untouched. Snap: `snaps/v2-beach/contact-sheet.jpg` (22 / 24 / 26.5 s).
7. **Bag** — the charger-cable strap now: the hand takes the cable loop standing up off the bag on the counter, lifts the bag by it
   (held short), hooks the strap over the phone's top-right corner ("shoulder"); the bag slides down the strap (power2.in) to hang at
   the right hip, pushed out against the side, and settles with a damped swing. The bag always hangs world-down (counters the
   body's lean/crouch), trails the hop off the counter, swings out on the landing and sways with the steps of the walk. Front strand
   up the right edge, over the corner, back strand down outside it (taut lines). Same rig in the OTS. Snaps: `snaps/v2-bag/crops.jpg`,
   `snaps/v2-bag2/crops.jpg` (after fixing a folded-back arm as the hand lets go).

**Voices (no ElevenLabs)** — edge-tts via `tools/tts.py`: narrator + CTA **bs-BA-VesnaNeural** (v01 +5 %), phone
**bs-BA-GoranNeural** (v02/v03 −5 %, v05/v06 +0 %), Kenan **hr-HR-SreckoNeural** (+8 %). Same line text as v1 ("Čero" typed for
Chairo). The CTA lines are Vesna too (config.js points the cta lines at `snimak/edge/`; the Katie mp3s are not used). Edge puts
~0.9–1.0 s silences after each sentence; cut to 0.32 s (v02 after "Brate." 0.5 s) from the middle of the silence (no other
processing; raw takes in `snimak/edge/raw/`). Word times: local Whisper `--free` on every file (`snimak/edge/<id>.whisper.json`);
Whisper put "Usred" 0.33 s late and "Klijenti" 0.37 s early (both right after a pause, silencedetect shows the speech edges), heard
"47" for "Četrdeset sedmi" and "ke jo" for "ko". Per the memory rule (fix Whisper times from the signal), `snimak/edge/<id>.json` =
edge-tts's own word boundaries mapped through the pause cuts; they agree with silencedetect at every pause (±0.03 s) and with
Whisper elsewhere (±0.1 s). v02 gap 1.45 → 2.05 s: no audible sigh any more, the sigh is silent on the face, "Brate." comes 0.6 s
after the face appears. Film 28.5 → 26.6 s; every cue follows the voice (checked: hook words, bag on "dajem", glasses on "ko",
taps on "Klijenti / slobodne / zakažu", wide on "more", beach on "Ne mora", banners on "Neka / zakažu / sami").

**Measured** — `npm run check`: 0 errors (2 craft warnings: the v04 and v06 subtitles are on 1.24–1.30 s, under the 1.3–1.5 s
reading floor; the lines are that short spoken). Mix (assets/audio/mix.wav and the rendered v2.mp4): −14.0 LUFS integrated,
true peak −1.2 dBTP (mix) / −1.0 dBTP (AAC in the mp4), LRA 1.5 LU. v2 and v2-tg: 1080×1920, SAR 1:1, yuv420p, AAC 192k,
+faststart, 26.63 s. Rendered frame sheet at 2 fps: `snaps/v2-render/sheet.jpg`.

**NOT heard / verified** — nothing was listened to. Unheard: whether the edge voices pronounce every word right (Whisper's "ke jo"
for Kenan's "ko", "dobije" / "bezplatno" in the CTA, "otkas"); whether Goran reads as a tired phone at −5 %; the cut pauses (any
breath/click at the seams — cut points sit mid-silence below −45 dB); the new whoosh/pop/thud levels on the jump. Lip timing on frames only.

**Weakest shot** — the beach legs: heavier and bent now, but most of the thighs are behind the phone and the crossed ankles read
only at full size (at phone size it is "two thick legs with knees up"). Second: the bag pick-up is still fast (0.6 s + 0.22 s fall),
small in the wide.

**Recommendations (not built)**
- Zakazano hand-off (OTS ~14.72–14.95 s, also in v1): the flow fades out and Zakazano reveals item by item, so the screen is
  near-black for ~0.15 s with only the tap ring. A crossfade (done in while flow out) would hide it.
- Kenan's v04 subtitle (1.3 s) and v06 (1.24 s) are short for reading; a +0.2 s gap after each would satisfy the check.
- The pick-up could get ~0.3 s more (owner noted it is quick in v1) and a slight camera push toward the counter.
- The hand on the hip sits in front of the hanging bag in the OTS/shop (hand resting on the bag); move the right hip hand lower if it bothers.

## Round 3 (v3) — 2026-12-13
Owner notes on v2 (build exactly these):
1. Opening: "Zamisli da si frizer" → cut/zoom-in → "Usred šišanja" must be ONE continuous shot and one continuous line of narration (no cut, no punch-in, no gap in the talk).
2. Remove the "47" missed-call badge/lock-screen beat; the phone starts talking right away once it's up.
3. Add a sound effect on the phone popping up (the jump has to be clearly heard).

### What was built (v3) — render `renders/v3.mp4` (25.27 s, was 26.63), Telegram copy `renders/v3-tg.mp4`
1. **Opening = one shot, one line.** Cause of the "cut": `#cam` sat at the CSS default (1.0×) until "Usred", where the
   `immediateRender:false` F0→F1 tween started and snapped it to F0 (1.1×) = a one-frame punch-in (scene score 0.158 in v2).
   Now `gsap.set("#cam", F0)` at frame 0 and ONE `sine.inOut` push F0 → F1 (1.1× → 1.2×) from 0 to `c.stop` (3.46 s) — no other
   camera move until the jump (`c.push1` deleted). Rendered v3, 0–3.7 s: max scene score 0.029 (no cut). Voice: v01 regenerated
   with edge-tts (Vesna +5 %, same voice/rate) as ONE sentence, "Zamisli da si frizer, usred šišanja, i opet telefon!" — edge reads
   the comma as a breath: "frizer" ends 1.384 s, "usred" starts 1.492 s (0.11 s, no silence ≥ 50 ms under −45 dB anywhere between
   them; the trimmed v2 take had a 0.32 s silence). Chosen over trimming v2's pause because the v2 take still had sentence-final
   intonation on "frizer." and memory.md (pola-fadea) asks for the hook as one run. Line 3.75 → 3.38 s. Words: edge's own
   boundaries (`snimak/edge/v01.json`), Whisper `--free` agrees word for word, ±0.06 s (`v01.whisper.json`). v2 take kept as
   `snimak/edge/v01-v2.*` / `raw/v01-v2.*`. Cue words updated ("frizer,", "usred").
2. **No badge, no lock hold.** `config.lock.missed` removed (lib/film.js draws the icon/badge only when it is set), badge tweens
   and `c.badge` deleted. `c.face = c.upLand − 0.1`: the face fades in 4.16–4.46 s around the landing (4.26 s). v02 gap
   2.05 → 1.03 s: "Brate." speech at ~4.43 s = 0.17 s after the landing. Jump itself untouched (spring up, legs mid-air,
   squash landing). Every later cue shifts −1.4 s via the voice. Snaps: `snaps/v3-jump/contact-sheet-1.jpg`, `-2.jpg`
   (3.70–4.83 s every 2 frames): lock 14:32 only (no icon/badge) in the air, face on at landing, mouth open on "Brate." at 4.43 s.
3. **The jump is heard.** No boing in any repo SFX folder (checked every `*/assets/sfx/`). Take-off: Freesound #731262
   "cartoon-sound-single-boing" by sdroliasnick, **CC0** (https://freesound.org/people/sdroliasnick/sounds/731262/, licence
   https://creativecommons.org/publicdomain/zero/1.0/), HQ preview kept as `assets/sfx/dl/fs-731262-boing.mp3`, cut to 0.65 s with
   a 0.3–0.65 s fade (`assets/sfx/dl/boing-cut.wav`) so its wobble ends with the landing, before "Brate."; vol 0.6 on `c.sitUp`.
   Landing: repo `pop.mp3` (0.7, peak-aligned to `c.upLand`) + `thud.wav` (0.35). v2's whoosh and mid-air pop removed (one sound
   per beat). The music used to come back up (un-duck + a drum hit at 3.85 s) right on the boing and masked it, so a new
   `config.duckSpans: [["hookOut","upLand"]]` (tools/build.mjs, this film only) keeps the bed at its under-voice level through the
   jump; it then stays ducked into v02 (no pump).
   Note: memory.md 2026-11-08 (amer promo) lists "cartoon boings" as disliked; the owner asked for exactly that here, so built.

**Measured** — `npm run check`: 0 errors (same 2 craft warnings as v2: the v04/v06 subtitles 1.23–1.30 s). Stem levels
(max 100 ms RMS / sample peak, dBFS, stems as mixed): boing 3.75–4.15 s fx −13.8 / −3.0 vs music −22.4 (v2 setup: music −13.9 over
a −15.8 whoosh); landing 4.24–4.42 s fx −15.1 / −2.1 vs music −21.3; voice max 100 ms RMS −10.8 (v01) / −12.9 (v02), peaks −3.2.
So the boing sits ~8.6 dB over the bed and 1–3 dB under the voice's loudest moments; the pop ~6 dB over the bed. Mix: −14.0 LUFS
integrated, true peak −1.2 dBTP (mix.wav and v3.mp4), LRA 2.0 LU; v3-tg −14.0 LUFS / −1.2 dBTP (audio stream-copied from v3, so
no re-encode overs; v2-tg had hit 0.0). v3 and v3-tg: 1080×1920, SAR 1:1, yuv420p, H.264 High (tg: CRF 23 like v2-tg, 0.94 Mbps),
AAC 192k, +faststart, 25.27 s. Snaps: opening every 0.25 s `snaps/v3-open/contact-sheet-1.jpg`, `-2.jpg` (0–4 s: one steady push,
framing never jumps); rendered 2 fps sheet `snaps/v3-render/sheet.jpg`, jump strip `snaps/v3-render/jump.jpg`.

**NOT heard / verified** — nothing was listened to. Unheard: whether the new v01 sounds natural as one run (edge's comma breath,
"usred" lower-case read) and whether "frizer," still lands; the boing's character (picked from its spectrogram: a classic decaying
pitch wobble) and whether it reads "fun" rather than cheap; the boing/pop level by ear (numbers only); the continuous duck from the
hook into v02 (the bed is lower for ~1 s longer than in v2).

**Weakest shot** — still the beach legs (unchanged from v2). In this round's area: the hook caption swap — box A fades out and box B
is empty for ~0.1 s before "Usred" (also in v2); it is a text change, not a camera cut, but it is the one discontinuity left in shot 1.

**Recommendations (not built)**
- Hook captions: the box still reads "Zamisli da si / frizer." then a second box "Usred šišanja," while the voice now runs on.
  One box (or "frizer," + lower-case "usred") and no empty-box flash would match the continuous line.
- The 0.55 s camera re-frame to 2.1× on the jump (`c.camRe`, shot 2) is fast; if the owner reads it as a punch-in too, slow it.
- The silent-sigh lid droop (`c.sigh`) now overlaps "Brate." — reads as tired; drop it if it looks like a blink mid-word.
- From v2, still open: Zakazano crossfade (~0.15 s near-black screen), +0.2 s after v04/v06 subtitles, slower bag pick-up, hip hand
  over the bag.

## Round 4 (v4) — 2026-12-13
Owner notes on v3 (build exactly these):
1. Door exit: the phone is still seen sliding behind the brown left jamb (owner screenshot `snaps/owner-r4-door.png`). It must disappear a bit earlier, at the door hinge, never visible squeezed between the jamb and the door.
2. CTA: "dobij" → "dobiješ" in both the voice and the on-screen text (more personal).
Hook captions: OK as they are, don't change. Everything else in v3 is OK.
(Possible standing preference to ask at wrap-up: CTA "i dobiješ je besplatno" for every film?)

### What was built (v4) — render `renders/v4.mp4` (25.37 s, was 25.27), Telegram copy `renders/v4-tg.mp4`
1. **Door exit: gone at the hinge.** Geometry (lib/film.js): door frame x 0–250, opening 10–236, leaf hinged on the left at x 10,
   pushed open to `scaleX 0.16` → the open leaf stands at x 10–46; v2's `#wallL` cover ended at the jamb (x 34), and the leaf was
   drawn BEHIND the phone, so for ~4 frames the phone showed over the open leaf's strip (34–46, its glass at the top) = "squeezed
   between the jamb and the door" (owner screenshot). Now the occlusion line is the open door's edge at the hinge (x 46 =
   `HINGE + 226 × LEAF_OPEN`): the leaf markup is one string (`LEAF`) drawn twice — the shop's leaf behind the phone, and a copy
   in `#wallL` (in front of the phone) clipped to x 10–46; both get the same open/shut tweens (`["#door-leaf", "#door-leaf-f"]`).
   The front strip is pixel-identical to the leaf behind it whenever nothing passes there (the phone stays right of x ~180 until
   the leaf is open), so nothing pops on the opening or the shut. `#wallL` svg widened 514 → 526 px (viewBox −480…46). Walk, bag
   rig, timing untouched: it walks into the doorway, passes behind the open leaf (body, then strap, then the bag, which swings
   last), gone at 16.5 s (f495), botW hidden at 16.77 s as before, door shuts 16.76–17.21 s.
   Checked every frame 15.53–17.30 s (f466–f519, before the leaf opens until after it is shut): `snaps/v4-door/crops-1.jpg`,
   `crops-2.jpg` (door region), `snaps/v4-door/crops-hinge.jpg` (hinge, 1:1, f483–f519), `snaps/v4-door/crops-full-height.jpg`
   (f486–f494 at the screenshot moment: the phone/strap/bag cut at the leaf edge, the leaf's glass strip in front of it, no
   gap); rendered strip `snaps/v4-render/door-strip.jpg` (f466–f513 from v4.mp4).
2. **CTA "dobiješ".** Voice: new edge-tts take, bs-BA-VesnaNeural +0 % (as v3), text "Napiši FRIZER u komentar i dobiješ je
   besplatno!", processed the same way as the v3 take (raw 24 kHz mp3 → 44.1 kHz 192k mp3, used whole, no cuts; level −22.1 dB
   mean / −6.4 dB max vs v3 −22.2 / −6.5). Edge's word boundaries for "FRIZER", "frizer", and "frizer…" variants came out
   identical (it does not spell the caps; the v3 take's "…" gave only a 0.05 s pause anyway), so the brief's exact text was used.
   `snimak/edge/ctaLine.json` = edge's own boundaries (no trims to map); Whisper `--free` (`ctaLine.whisper.json`) hears
   **"Napiši frizer u komentar i dobiješ je besplatno."** — "dobiješ" and "besplatno" both heard right (v3 was heard as "dobije
   bezplatno"); Whisper starts words 0.1–0.27 s earlier than edge from "frizer" on (its usual offset), speech ends agree
   (2.96 vs 2.93 s; silencedetect 2.987 s). Line 2.71 → 2.84 s (film 21.32–24.16 s); filmEnd = line end + 1.2 s hold → 25.36 s.
   v3 take kept as `snimak/edge/ctaLine-v3.*` / `raw/ctaLine-v3.*`. Text: `config.cta.offer` = "i dobiješ aplikaciju besplatno";
   the ctaLine `say` is overridden in config.js (lib/cta.js's shared default untouched, `_template/` untouched). The CTA line has
   no subtitle (noCap), so no caption to change. Fits: the offer line spans x ≈ 170–910 at 56 px, "š" draws in Plus Jakarta Sans
   (latin-ext face, same as "Napiši"). Snaps: `snaps/v4-cta/frame-02-at-24.2s.png`, `snaps/v4-cta/contact-sheet.jpg`.

**Measured** — `npm run check`: 0 errors (the same 2 craft warnings as v2/v3, v04/v06 subtitles 1.23–1.30 s). Mix
(`assets/audio/mix.wav`): −14.0 LUFS integrated, true peak −1.2 dBTP, LRA 1.9 LU; v4.mp4 and v4-tg.mp4: −14.0 LUFS / −1.2 dBTP.
v4: 1080×1920, SAR 1:1, yuv420p, H.264 High 30 fps, AAC 192k, 25.37 s. v4-tg: same, CRF 23 (0.91 Mbps), audio stream-copied
from v4, +faststart (moov before mdat). Rendered 2 fps sheet `snaps/v4-render/sheet.jpg`.

**NOT heard / verified** — nothing was listened to. Unheard: the new CTA take's read ("dobiješ" is heard by Whisper, but not
whether the stress/flow sounds natural without the v3 "…" beat, and whether "FRIZER" gets any extra emphasis — edge timing is the
same as lower-case, so probably not); the extra 0.13 s of CTA voice against the music end. The door change is picture only (no
audio touched); not checked on a phone screen at real speed, only frame by frame.

**Weakest shot** — still the beach legs (unchanged). In this round's area: the exit is now clean, but the phone's right hand and
the bag stay visible ~3 frames after the body is gone (f492–f495) — reads as the arm swinging behind the door, fine at speed.

**Recommendations (not built)**
- If the owner wants the old "Napiši frizer u komentar… |" pause back, edge gives none for "…"; a 0.15–0.2 s cut-in silence after
  "komentar" would do it (the v3 take had only 0.05 s too, so v4 sounds like v3 there).
- Standing preference to ask at wrap-up (from the notes): CTA "i dobiješ je besplatno" in every film → then change lib/cta.js's
  DEF text + the shared CTA takes in `_template/` (not done: this film only).
- From v3, still open: Zakazano crossfade (~0.15 s near-black screen), +0.2 s after v04/v06 subtitles, slower bag pick-up,
  hip hand over the bag, the 0.55 s camera re-frame on the jump, the silent-sigh lid droop over "Brate.".

## Round 5 (v5) — 2026-12-13
Owner: v4 picture approved ("its good"). Now voice it on ElevenLabs `eleven_v4`:
- Narrator (v01, v07) AND the CTA lines: voice id `4vkn1E85GfXGoH86xgU7` (owner's pick). Never the shared Katie CTA takes.
- All voices (narrator, phone, Kenan) with real emotion — "don't make them dead".
- Text stays exactly as v4 (v01 as one run-on sentence, CTA "dobiješ").

### What was built (v5) — render `renders/v5.mp4` (29.20 s, was 25.37), Telegram copy `renders/v5-tg.mp4`
Picture untouched (lib/film.js not edited); only the voice, the cues that follow it, and one subtitle rule changed.

**Voices / model** — ElevenLabs `eleven_v4`, `language_code: bs`, similarity 0.75, stability 0.5 or 0.0 per take
(`tools/eleven-v5.mjs`, prompts `snimak/v5/prompts.json`, 27 candidates in `snimak/v5/cand/`, every one transcribed back with Scribe
`scribe_v1` with audio events on). Narrator v01/v07 + both CTA lines: owner's voice `4vkn1E85GfXGoH86xgU7` (no Katie mp3s).
Phone v02/v03/v05/v06: Marko `ocaele7kOTNS1wQzhbSM` (as v1). Kenan v04: Davor `kpx2bGcCm6NK1UJ5jxMH` (as v1). No edge or old takes mixed in.

**Prompts (3 takes each) and picks** — prosody measured on every candidate (numpy YIN-style F0 tracker: p5–p95 pitch range in
semitones; speech-frame energy SD in dB). The tracker makes octave errors on the male voices, so the numbers are relative, but every
pick moves far more than the v4 edge take of the same line (edge in brackets).
| line | pick | prompt | why | range / energy SD |
|---|---|---|---|---|
| v01 | v01-1 | `[excited] [knowingly, with a smile] Zamisli da si frizer, usred šišanja, i opet telefon!` | the only take with NO silence anywhere (v01-2 had 4 gaps incl. "opet… telefon", v01-3 a 0.15 s stop after "šišanja,"); widest pitch range | 12.0 st / 6.2 dB (edge 6.7 / 5.6) |
| v02 | v02-2 | `[long sigh] [fed up] Brate. Četrdeset sedmi poziv danas!` | a real sigh (Scribe `[uzdah]` 0.10–0.94; local Whisper "Hhh,") then the words exactly; v02-1 opens "Ah," (word mismatch), v02-3 no sigh | 11.9 st / 7.0 dB (edge 6.1 / 6.2) |
| v03 | v03-1 | `[defiant] Ja dajem otkaz!` | all 3 word-exact; widest range, sharp drop on "otkaz!" | 14.7 st / 7.3 dB (edge 3.8 / 7.2) |
| v04 | v04-3 | `[panicked] [shouting] A ko će mi zakazivat?!` (stab 0.0) | all 3 say "zakazivat" (no -i); most range and loudest, shortest (1.38 s) | 9.2 st / 8.5 dB (edge 5.3 / 4.9) |
| v05 | v05-2 | `[smugly] Čero! [confident] Klijenti vide slobodne termine i zakažu sami.` | the only word-exact take (v05-1/-3 open with "Hm," / "kćero"); Scribe "Ćero" = spoken Čero, Whisper "Čero." | 13.6 st / 7.1 dB (edge 9.5 / 6.1) |
| v06 | v06-2 | `[dreamily] [happily] Ja idem na more!` | all word-exact; v06-1 near-flat (5.8 st), v06-3 a "idem… na" pause; v06-2 lifted and bright | 11.8 st / 5.7 dB (edge 3.6 / 5.0) |
| v07 | v07-3 | `[playful] Telefon ne može više? Ne mora. [warmly] Neka zakažu sami!` (stab 0.0) | all word-exact; widest range, shortest (4.0 s) | 11.6 st / 5.8 dB (edge 6.0 / 5.7) |
| ctaAsk | ctaAsk-1 | `[warmly] [inviting] Hoćeš li je za svoj salon?` | -1/-2 exact, -1 widest range (rising question) | 11.7 st / 5.7 dB |
| ctaLine | ctaLine-1 | `[warmly] [excited] Napiši FRIZER u komentar i dobiješ je besplatno!` | -1/-3 exact ("dobiješ"), -2 said "dobijaš"; -1 has a small beat before "i dobiješ" | 9.7 st / 5.8 dB |

**Scribe checks** — every pick word-for-word except v01, which Scribe hears as "Zamislite" on all three takes (the known Scribe
quirk on this word, v1 got "Zamysli"); local Whisper (`transcribe.mjs --free`) hears **"Zamisli"** on v01-1 and the word is
0.38 s long (too short for 4 syllables), so treated as a match. Word times: Scribe starts words after a pause ~0.1 s late
(checked against the 10 ms envelope + zero-crossing rate), so `tools/v5-pick.py` moves those starts to the signal onset: v01 "usred"
1.68→1.60 (by hand: 1.44–1.56 is a noisy in-breath), "i" 2.80→2.77; v02 "Četrdeset" 2.08→2.05; v07 "Ne" 1.88→1.75, "Neka"
2.86→2.77; ctaLine "i" 1.84→1.80. Scribe's "telefon" 3.50 was checked and kept (3.18–3.22 is the "p" closure in "opet").

**Re-timing** — tempo only within ±5 %: v01 ×1.05 (3.94→3.75 s of speech), v02 ×1.05, v05 ×1.05; v05 also skips its 0.3 s lead-in
breath (`from: 0.36`). Gaps as v4 except v02: 1.03 → 0.98 s so the sigh starts at `upLand + 0.10` (4.97 s): after the pop/thud and
after the boing (sitUp 4.37, gone by ~4.95; stems: boing 4.40–4.85 s, pop 4.90, sigh onset 5.00 — no overlap). Duck span unchanged
(the bed stays down from the hook through the jump into the sigh). "Brate." at 5.98 = 1.12 s after the landing (v4 0.17 s).
Every cue follows the voice through config (L.s/L.e/L.w): hook push 0→4.07 s continuous, jump 4.37–4.87, bag 9.56, glasses 11.14,
OTS 12.68, taps 13.63/14.45/15.65, wide 17.84, hop 18.09, door 18.59–19.73, beach 20.09, banners 21.38/21.88/22.38, CTA 23.08
(no counter), end 29.18. `tools/build.mjs` (this film's copy): a line's first subtitle now starts at max(line start − 0.12,
first word − 0.15), so "Brate." appears at 5.83 s, not over the sigh (other lines move by their lead-in breath, ≤ 0.2 s).

**Measured** — `npm run check`: 0 errors, 0 warnings (the old v04/v06 short-subtitle warnings are gone: the lines are longer).
Mix (`assets/audio/mix.wav`): −14 LUFS, true peak −1.5 dBTP. v5.mp4 and v5-tg.mp4: −14.0 LUFS integrated, peak −1.3 dBTP
(ebur128 true peak), LRA 2.1 LU. v5: 1080×1920, SAR 1:1, yuv420p, H.264 30 fps, AAC 192k, 29.20 s, 2.5 Mbps. v5-tg: same, CRF 23
(0.88 Mbps), audio stream-copied from v5, +faststart (moov at byte 36, before mdat).
Snapshots: every line start + jump/door/CTA moments `snaps/v5-check/contact-sheet-1..4.jpg` (subtitles = the spoken words, hook
boxes on the words); phone mouth crops `snaps/v5-mouth/contact-sheet-1.jpg` (closed through the sigh 5.3/5.9 s, open on "Brate"
6.05 s, closed in the pause 6.45 s, open 7.0/8.6 s, closed between lines 9.2 s); rendered 2 fps sheet `snaps/v5-render/sheet.jpg`,
jump strip `snaps/v5-render/jump.jpg` (3.6–5.4 s).

**NOT heard / verified** — nothing was listened to. Emotion was judged from tags, Scribe/Whisper text and pitch/energy numbers only:
whether each read actually sounds smug/dreamy/panicked, whether the narrator voice sounds native on "Zamisli…" (Scribe's "Zamislite"
is the one word not confirmed by Scribe), whether v02's sigh reads as a tired sigh rather than a breath noise (loud: −18 dB at onset,
as loud as the words), whether the ×1.05 tempo is audible, and whether the stability-0.0 takes (v04, v07) have any odd artefact.

**Weakest moment** — the wait between the landing and "Brate." (1.12 s, was 0.17 s): filled by the sigh and the lid droop, but the
owner asked in v3 for the phone to talk right away; if it feels slow, use v02-3 (no sigh, same voice) or start the sigh earlier.
Second: the film grew to 29.2 s (v4 25.4) — the expressive takes are slower (v02 +0.9 s, v05 +0.3 s, v06 +0.8 s, CTA +0.6 s).
Still open from earlier rounds (picture, approved as is): the ~0.15 s near-black Zakazano hand-off (~15.7 s), beach legs.

## Round 6 (v6) — 2026-12-13
Owner on v5: "all voices feel low quality, like they are inside a well, not crisp and clear".
Orchestrator diagnosis: build.mjs adds nothing to the voice (no reverb/EQ; music-only reverb send, master tanh + limiter), takes are mp3 44.1 kHz 128 kbps (the account's max: pcm_44100 needs Pro, mp3_192 needs Creator), tails decay normally. So the hollow character is in the eleven_v4 takes themselves (model/voice), not our chain.
A/B pack for the owner to pick by ear: `snimak/ab/` (v01 narrator + v05 phone): A current v4 · B v4 + speaker boost, similarity 0.9, style 0 · C eleven_v3 + speaker boost · D multilingual_v2 (no tags, no language_code) · E current + cleanup EQ (−4 dB @380 Hz, +3 dB @3.8 kHz, air shelf). `v01-0_in_v5_mix.wav` = the hook as it sits in v5. Tool: `tools/eleven-ab.mjs`.
Owner pick: **E** (current v5 takes + cleanup EQ). Build: apply that EQ to every voice line (same takes, same timing), render v6.

### What was built (v6) — render `renders/v6.mp4` (29.20 s, as v5), Telegram copy `renders/v6-tg.mp4`
Only change: the cleanup EQ "E" on every voice line (v01–v07, ctaAsk, ctaLine), nothing else (same snimak/v5 takes, nothing
regenerated; picture, SFX, music, cues untouched).
- EQ: `highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2`, set as
  `config.voiceEq` (config.js, under `voice`).
- `tools/build.mjs`: `voiceChain(tempo)` = atempo (if any) then `voiceEq`, used by every voice decode path. In `fileLine` (this
  film's path) the trim points are still found on the un-EQ'd decode and the EQ'd audio must have the same sample count (build
  stops otherwise), so trims/word times cannot move; TARGET_RMS levelling runs on the EQ'd audio.

**Measured** — `timing.js` byte-identical to v5 (cmp; a clean v5 rebuild first reproduced v5's timing.js and mix.wav exactly);
build log identical apart from the loudness line. `npm run check`: passed, 0 errors.
Mix (`assets/audio/mix.wav`): −14.1 LUFS, true peak −1.4 dBTP. v6.mp4 and v6-tg.mp4 (ebur128): −14.2 LUFS integrated (v5 −14.0),
true peak −1.3 dBTP, LRA 2.0 LU. v6: 1080×1920, SAR 1:1, yuv420p, H.264 High 30 fps, AAC 192k, 29.20 s, 2.5 Mbps. v6-tg: same,
CRF 23 (0.85 Mbps), audio stream-copied from v6, +faststart.
Levelling: per-line voice-stem level (vo.wav, each line's span) moves −0.1…−0.3 dB vs v5 (all lines within 1.8 dB of each other,
as in v5) — still levelled.
Band energy, 0–27.98 s (all voice), volumedetect mean after a bandpass (300–500 Hz: f 387 width 200; 3–5 kHz: f 3873 width 2000):

| | 300–500 Hz | 3–5 kHz |
|---|---|---|
| voice stem v5 → v6 | −27.4 → −29.4 dB (−2.0) | −33.5 → −30.8 dB (+2.7) |
| v5.mp4 → v6.mp4 (full mix) | −23.2 → −25.3 dB (−2.1) | −29.1 → −27.2 dB (+1.9) |

**NOT heard / verified** — nothing was listened to. Whether the EQ actually removes the "well" sound in the full mix, whether 3.8 kHz
+3 dB makes any take sibilant/harsh (esp. the phone voice and the CTA "besplatno"), and whether the music now sits differently
against the thinner low-mids, are all unverified. No snapshots taken: the picture is unchanged (same timing.js).

**Weakest moment** — unchanged from v5 (the sigh-to-"Brate." wait); audio risk: sibilance on the brighter takes.

## Round 7 (v7) — 2026-12-13
Owner on v6: the phone voice (Marko) is bad — echoey, "like he's in an empty room". Regenerate the phone with a different person.
Audition (eleven_v4, same v5 tags, owner EQ applied): `snimak/phone-audition/<voice>-v02|v05_eq.wav`, all in one file `ALL-in-order.wav` (tomislav, slobodan, mihael, martin, adnan, dominik, markoD; each says v02 then v05). Tool: `tools/eleven-phone-audition.mjs`. Davor (Kenan) and Ivan (pola-fadea) excluded.
Owner pick: **Slobodan** (`adxhr4Ei7ASJ3Cz7fxwX`) for all 4 phone lines (v02, v03, v05, v06). Same emotion/tags as v5, owner EQ, picture unchanged; render v7.

### What was built (v7) — render `renders/v7.mp4` (30.37 s, was 29.20), Telegram copy `renders/v7-tg.mp4`
Only the 4 phone lines changed voice. Narrator (v01, v07), Kenan (v04) and CTA takes are the v5 files, untouched (`snimak/v5/`);
picture (lib/film.js), SFX, music, owner EQ (`config.voiceEq`) unchanged; cues just follow the new phone timings.

**Tools** — `tools/eleven-v7.mjs` (= eleven-v5.mjs, voice map `slobodan: adxhr4Ei7ASJ3Cz7fxwX`, writes `snimak/v7/cand/`), prompts
`snimak/v7/prompts.json` (the v5 phone prompts, same tags; 3 more v02 prompts added, see below), `tools/v7-pick.py` (= v5-pick.py, same
word-start rule) → `snimak/v7/<id>.mp3 + .json + .scribe.json`. config.js: the phone lines carry `file: "snimak/v7/<id>.mp3"`.
eleven_v4, `language_code: bs`, similarity 0.75, mp3_44100_128; every candidate transcribed back with Scribe `scribe_v1` (audio events on).
Prosody: numpy YIN F0 (60–420 Hz; p5–p95 range in semitones, still octave-error prone, relative only) + speech-frame energy SD,
plus a 50 ms pitch contour per take.

| line | candidates (Scribe) | pick | why | range / energy SD |
|---|---|---|---|---|
| v02 | -1 "Ah, brate, četrdeset…" · -2 "Ah, brate, 47. …" · -3 "Brate, 47. …" (no sigh) · -4 "Ah, brate…" · -5 "Ah, brate…" · **-6 `[uzdah]` 0.06–1.38 + "Brate, četrdeset sedmi poziv danas."** | v02-6 `[exhales slowly] [tired, fed up] Brate... Četrdeset sedmi poziv danas!` stab 0.5 | the first 3 v5 prompts all failed: -1/-2 open with a breathy sigh that Scribe reads as the word "Ah," (extra word), -3 has no sigh. Added 3 prompts (-4 `[sighs heavily]`, -5 `[long sigh]` stab 0.0, -6 `[exhales slowly]`): only -6 gives Scribe's `[uzdah]` and the words exactly. Sigh = 1.2 s unvoiced exhale (zcr 2–3 kHz, no voicing), then a slow, drawn-out tired read ("Brate," 0.68 s, 0.5 s pause). Not flat (8.0 st; -1/-4 were 5.7/6.4 st) but less wide than -2/-5 (11–12 st, rejected for "Ah") | 8.0 st / 5.5 dB |
| v03 | -1/-2/-3 all exact | v03-3 `[defiantly, done with it] Ja dajem otkaz!` stab 0.0 | widest range and energy, highest peak (~275 Hz on "dajem"), "!" fall on "otkaz"; -2 ends flat "." | 13.7 st / 9.0 dB (-1 10.9/8.1, -2 10.6/8.5) |
| v05 | -1 "Hm, kćero…" ✗ · -2 "Ćero! Klijenti…" ✓ · -3 `[laughs]` + "Ćero, …" | v05-2 `[smugly] Čero! [confident] Klijenti vide slobodne termine i zakažu sami.` stab 0.5 | -1 extra "Hm" + "kćero"; -3 opens with a laugh and has 3 stops (0.15–0.2 s, before "i" too), +0.5 s; -2 has no lead-in breath (0.10 s is the "Č" fricative) → no `from`, widest range. Scribe "Ćero" = spoken Čero (as v5) | 16.3 st / 5.0 dB |
| v06 | all exact | v06-2 `[dreamily] [happily] Ja idem na more!` stab 0.5 | sits ~9 st higher than -1/-3 (210–262 Hz vs ~130 Hz), rising arc on "more!" to 262 Hz, loudest = lifted, bright; -1 flat ~130 Hz, -3 low and falling with an "idem… na" pause | 5.3 st within-line (register lift, not range) / 4.5 dB |

**Word times / re-timing** — word-start fixes by v7-pick.py (after a pause, Scribe late): v02 "četrdeset" 2.62→2.59, v03 "otkaz!"
1.12→1.05, v05 "Klijenti" 1.30→1.28. Tempo within ±8 %: v02 ×1.08 (5.36 s take, the slow read), v05 ×1.05, v03/v06 none. Gaps as v5.
v02 sigh starts at 4.97 = upLand 4.868 + 0.10, after the boing (4.40–4.85) and the pop peak (4.90; fx stem −13 dB at 4.90, the
sigh rises from −55 dB at 4.95 under the pop's decay — no collision). "Brate" at 6.22 = 1.35 s after the landing (v5/v6 1.12);
its subtitle at 6.07 (waits for the word). New film times: v02 4.97–9.84, v03 9.92–11.70, v04 11.80–13.39, v05 13.51–17.63,
v06 17.75–19.82, v07 19.91–24.01, ctaAsk 24.06–25.82, ctaLine 25.84–29.17, end 30.37 (+1.17 s: v02 +0.67, v05 +0.22, v03 +0.17,
v06 +0.14). Cues e.g. bag 10.33, glasses 11.98, OTS 13.51, taps 14.62/15.44/16.64, wide 18.87, door 19.62–20.76, beach 21.27, CTA 24.26.

**Measured** — `npm run check`: passed, 0 errors, 0 warnings. Mix (`assets/audio/mix.wav`): −14.1 LUFS, true peak −1.4 dBTP.
v7.mp4 and v7-tg.mp4 (ebur128): −14.1 LUFS integrated, true peak −1.3 dBTP, LRA 3.3 LU (v6 2.0). v7: 1080×1920, SAR 1:1, yuv420p,
H.264 High 30 fps, AAC 192k, 30.37 s, 2.4 Mbps. v7-tg: same, CRF 23 (0.83 Mbps), audio stream-copied from v7, +faststart (moov at 36).
Voice-stem levels (median of speech frames): every line −20…−25 dB except v03 −31 (short, loud bursts; mean −20.0 like the others)
— levelled. The v02 sigh sits at −36 dB mean, ~16 dB under the words (v5's Marko sigh was as loud as the words); against the music
bed (duck ends at upLand): broadband the bed is 8 dB louder over the sigh body (5.0–5.6 s), but in 2–6 kHz (where the sigh lives)
the sigh is 10 dB above the bed; its tail (5.6–6.15) is under the bed. This, not the words, raises the LRA.
Snapshots `snaps/v7-check/` (contact-sheet-1..3; frames at 4.6 jump, 4.95 landing, 5.4/6.0 sigh, 6.12 "Brate." subtitle, 6.35 "Brate",
7.05 pause, 7.6 "Četrdeset…", 9.95/10.5 v03, 11.9 v04, 13.6/14.7/16.75 v05, 17.85/18.5 v06, 19.9 door, 24.5, end): lids droop and
mouth shut through the sigh, open on "Brate", shut in the pause, open on "Četrdeset"; subtitles = the spoken words; app taps land
on "Klijenti"/"slobodne"/"zakažu"; 16.75 is the known near-black Zakazano hand-off.

**NOT heard / verified** — nothing was listened to. Emotion judged from tags, Scribe text, pitch contours and energy only: whether
Slobodan's v02 read sounds exhausted/fed-up (slow, 8 st) rather than just slow; whether the quieter sigh still reads as a sigh over
the bed on a phone speaker; whether v03-3 (stability 0.0) has any artefact; whether v06-2's high register sounds dreamy-happy or
strained; whether ×1.08 on v02 is audible; whether Slobodan has any of Marko's room sound (the audition was the owner's ear).

**Weakest moment** — the landing → "Brate." wait is now 1.35 s (v6 1.12). If it drags: start "Brate" earlier by trimming the sigh's
quiet tail (`from`/a cut in the take), or v02-3 (no sigh, 3.84 s). The film is 30.4 s (+1.2 s). If the sigh is lost under the bed:
lift only the sigh (+6 dB on the first 1.2 s of the take) or extend the duck to the first word — not built (owner's call).

## Round 8 (v8) — 2026-12-13
Owner on v7 (angry): "hhhh brate" takes so long — the phone pops up and takes forever to start talking; the constant moaning is killing the video.
1. No sigh. The phone starts ranting AS it jumps — angry, crashing out — not tired.
2. After "A ko će mi zakazivat?" the phone answers "Čero" (Chairo) fast and angrily, as the solution, with *inat* (spite/defiance) — orchestrator reads "in bosnian it is said Inat" as the attitude, not a word change.
3. All phone lines lose the moaning: fast, angry/defiant energy.

### What was built (v8): render `renders/v8.mp4` (26.27 s, was 30.37), Telegram copy `renders/v8-tg.mp4`
Only the 4 phone lines, the face during the jump/v02/v03, the boing/pop levels and the cues that follow the voice changed. Narrator
(v01, v07), Kenan (v04) and CTA takes are the v5 files, untouched; EQ (`config.voiceEq`), scenes, door, beach and CTA are as in v7.

**Tools.** `tools/eleven-v8.mjs` is eleven-v7.mjs plus an optional per-take `speed` (≤ 1.1). It writes `snimak/v8/cand/`, with prompts in
`snimak/v8/prompts.json`. `tools/v8-pick.py` is v7-pick.py with HAND word starts taken from the signal (autocorrelation-voiced onset):
v02 "Brate" 0.20→0.10 (prevoiced B), v03 "Ja" 0.18→0.03, v06 "Ja" 0.14→0.03. Without them the mouth opened 0.1–0.15 s after the
voice. Settings: eleven_v4, `language_code: bs`, similarity 0.75, stability 0.0–0.3. Every take went back through Scribe (scribe_v1).
Analysis: signal onset (> −50 dBFS), first voiced frame, internal silences (≥ 60 ms < −45 dB), F0 p5–p95 range (autocorrelation,
relative only), and speech-frame level median/SD.

| line | takes (prompt · stab · speed) | Scribe | pick | why |
|---|---|---|---|---|
| v02 | -1 `[furious] [shouting] [fast]` 0.0 · -2 `[angry] [fast]` 0.3 ×1.1 · -3 `[frustrated] [shouting]` 0.0 ×1.1 · -4 `[furious] [crashing out] [fast]` 0.2 ×1.05 · -5 `[annoyed] [shouting] [fast]` 0.3 ×1.1 | all 5 exact, no events (no `[uzdah]`) | **v02-1** | Scribe alone writes "Brate!" with "!" (the others write "Brate,"). It is the loudest take (median −23.2 dB, SD 8.7) with F0 median 254 Hz (v7 sigh take 119), range 15.6 st and 2.79 s of speech (v7 5.21). Voiced from the first sample over −50 dB (0.095 s), so there is no breath. One 0.1 s stop after "Brate!" |
| v03 | -1 `[angry] [decisive]` 0.0 ×1.1 · -2 `[furious] [shouting]` 0.0 · -3 `[defiant] [angry] [fast]` 0.3 ×1.1 · -4 `[shouting] [fed up, decisive]` 0.2 ×1.05 | all exact | **v03-3** | shortest (1.47 s; v7 1.70), the only take with no internal stop, widest range 15.9 st, highest peak (p95 358 Hz). Voiced at the onset |
| v05 | -1 `[spiteful] [fast] Čero! [annoyed]` 0.0 ×1.1 · -2 `[defiant] [shouting] … [fast]` 0.2 ×1.1 · -3 `[annoyed] [spiteful]` 0.3 ×1.1 · -4 `[angry] [fast] … [spiteful]` 0.0 ×1.05 · -5 `[shouting] Čero! [defiant] [fast]` 0.0 ×1.1 | -1/-4/-5 "Ćero" (the known quirk, = Čero); -2/-3 **"Šero"** ✗ | **v05-5** | shortest of the valid takes (3.57 s; v7 4.24), highest F0 (median 258 Hz) and the most energy movement (SD 8.1). "Čero!" punched, then a 0.22 s beat before "Klijenti". The first 0.1 s is the Č fricative (zcr 6–10 kHz), with voicing from 0.125 s. -1 has 3 stops |
| v06 | -1 `[defiant] [cocky] [fast]` 0.0 ×1.1 · -2 `[spiteful] [cocky]` 0.3 ×1.1 · -3 `[shouting] [defiant]` 0.0 ×1.05 · -4 `[cocky] [fast]` 0.2 ×1.1 | all exact | **v06-1** | 1.22 s (v7 2.03), loudest (−20.7), range 14.3 st, no stop. -4 is as short but nearly flat (8.3 st). -2 has a pause, -3 is 1.95 s |

None of the 4 picks gets atempo (generation speed ≤ ×1.1). Leading silence is trimmed by build.mjs (first sample > −50 dBFS minus 15 ms head).

**Jump / face.** `c.face = c.sitUp`: the face fades on over 0.3 s from take-off. Before, it came on at the landing. The face is new
and ANGRY (lib/film.js `lidD/lidL/browD`, `st.angry`): each lid line is a V (outer end +18 up, inner end +16 down), thick cream
brows sit above it, slanted down and in, a closed mouth is a frown, and the talking mouth widens up to +40 when it opens. Anger ramps
in over 0.2 s at take-off and stays until `c.turn` (v05), replacing the tired droop and the sigh sink of v5–v7. Blinks are kept. The
jump motion is unchanged. The camera pull-out off the face was timed from the v02 start (+0.35); now it is `c.camOut = c.upLand + 0.45`,
the same moment as in v7. Otherwise its hold would have been 0.07 s.
**Timing.** v02 gap 0.98 → 0.60, so the line starts 0.22 s after take-off. Jump start (`c.sitUp` 4.368 s) → first sample of "Brate"
over −50 dB in vo.wav at 4.601 s = **0.233 s**. First voiced sample at 4.606 s = 0.238 s. The landing comes at 4.868 s, so "Brate!"
starts 0.26 s before it. (v7: the sigh ran from 4.97 and "Brate" came 1.35 s after the landing.) Gaps v03 0.08 → 0.05, v04 0.1 → 0.03,
v05 0.12 → 0 ("Čero!" right on the end of Kenan's take tail), v06 0.12 → 0.06. Lines: v02 4.59–7.44, v03 7.49–9.08, v04 9.11–10.71,
v05 10.71–14.35, v06 14.41–15.70, v07 15.80–19.90, ctaAsk 19.95–21.70, ctaLine 21.73–25.05. Film 26.25 s (render 26.27), 4.1 s shorter.
App taps: tap1 11.59 sits on "Klijenti" (11.64). tap2 12.41 sits on "slobodne" (12.40; the drum's minimum spacing put it 10 ms after
the word start). tapZ 13.61 lands inside "zakažu" (13.40–13.90), 0.21 s after it begins, because the day/time drums need their 0.36 s
each. Other cues: bag 7.80, glasses 9.29, OTS 10.71, wide 15.04, door 15.79–16.93, beach 17.16, banners 18.45/18.95/19.45, CTA 20.15.
**SFX / music.** The boing is cut to 0.22 s with a fade from 0.10–0.22 (`assets/sfx/dl/boing-short.wav`, from boing-cut.wav). It runs
4.37–4.59 and its tail peaks at −16.7 dB at 4.59. The voice starts at 4.60, so they don't overlap. The landing pop goes from 0.7 to 0.5.
It peaks at 4.90, inside the "Bra|te" closure (voice −32 dB in that 50 ms, "te" −14 dB at 4.95 vs fx −20), so it doesn't sit on a
syllable. Thud stays at 0.35. The duck span `[hookOut, upLand]` is kept. It now just bridges v01's end to v02's start at the same
under-voice level, so there is no pump and no hole: the music stays ducked into the voice. The bed dips at 4.85–4.95 (−41/−48 dB).
That is in the synth arrangement before the landing, not the duck, and the music's cues are unchanged from v7.

**Measured.** `npm run check` (with `--no-cache`): 0 errors. Warnings: 1 lint (`.wave` z-index), 7 safe-zone layout warnings plus 7 info
(subtitle/hook/status-bar positions and beach/OTS svg overflow, unchanged from earlier rounds), and 1 craft warning: v06's "Ja idem
na more!" subtitle is on screen 1.23 s, under the 1.27 s floor (the line itself is now 1.29 s). Mix (`assets/audio/mix.wav`): −14.1
LUFS, true peak −1.4 dBTP. v8.mp4: −14.1 LUFS integrated, true peak −1.5 dBTP, LRA 2.2 LU (v7 3.3: the sigh was the cause).
1080×1920, SAR 1:1, yuv420p, H.264 High 30 fps, AAC 192k, 26.27 s, 2.6 Mbps. v8-tg.mp4: same at CRF 23 (0.90 Mbps), audio
stream-copied from v8, +faststart (moov at byte 36), −14.1 LUFS.
Snapshots:
- `snaps/v8-jump/contact-sheet-1..2.jpg`, every 2 frames over 4.30–5.23 s: lock screen on the counter, take-off 4.37, face fading on
  while it flips, angry face mid-air from 4.57, "Brate!" subtitle at 4.63, landing 4.87.
- `snaps/v8-face/contact-sheet.jpg`, face crops at 4.57/4.63/4.70/4.77/4.83/4.90/5.5/6.0: frown before the word, mouth open
  (wide, shouting) in the air at 4.63–4.77, closed in the "Bra|te" gap at 4.83, open again at 4.90.
- `snaps/v8-face-v03/`: the mouth opens on "Ja" at 7.53/7.62.
- `snaps/v8-check/contact-sheet-1..2.jpg`: every line start, the taps (Nastavi / Fade / 17:00 → Zakaži), Zakazano, v06 wide, door,
  beach, CTA, last frame.
- `snaps/v8-render/jump.jpg`: the rendered jump at 15 fps.
Scene-cut scan of v8.mp4: only the 2 intended cuts (10.73 OTS, 15.07 wide).

**NOT heard / verified.** Nothing was listened to. Anger, inat and cockiness were judged from tags, Scribe text ("Brate!" with "!"),
pitch and level numbers only. Not verified by ear:
- whether v02-1 sounds like a fed-up crash-out or just loud;
- whether v05-5's "Čero!" sounds spiteful ("evo, očito") rather than shouted;
- whether v06-1 sounds cocky rather than angry;
- whether the stability-0.0 takes have artefacts;
- whether "Brate!" over the end of the boing and the pop inside "Bra|te" read cleanly on a phone speaker;
- whether gap 0 after Kenan sounds like an interruption or a clipped join.
Not verified by eye at speed: whether the angry face reads in the 0.3 s fade during the flip.

**Weakest moment.** The tapZ "Zakaži" press comes 0.21 s into "zakažu", because the faster v05 squeezes the 3 drums (they kept their
v7 spacing). If it reads late, shorten the day/time drum spacing (0.36 → 0.28 s) so the tap lands on the word start. Second: the v06
subtitle is short (1.23 s, craft warning). Still open from earlier rounds: the ~0.15 s near-black Zakazano hand-off (~14.4 s), the beach legs.
