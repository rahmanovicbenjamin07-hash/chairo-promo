# Chairo — "While they're out partying" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 12 · 2026-12-03 · renders/v12.mp4

**Your notes on v11** (verbatim):
"yo the logo should animate like before i liked that, i just dont want everything moving, mb for expressing badly
i also now see on 00:02 as you go on the phone we have a delay before starting motion, remove or reduce to minimal that delay if we keep this it will kill retention
after the last huss huss huss we should wait a bit less then start the zooming out, blurring bg scene, and as soon as it starts pop the cta, dont wait until zoomed out completely"

**Changed:**
- Brand close: the chair draws stroke by stroke again (v9 draw). No logo scale, no rises, no push; "Chairo" and chairo.app fade in place.
- 00:02: the bed between the push into the phone and booking 1 0.45 → 0.06 s (`arr.pieces[1]`). Booking 1 Zakaži 2.675 → 2.285;
  `pushEnd` / `freeLook` now follow the first tap (so the push and the "Slobodno" pass finish before the sheet comes up).
- Before the pull-out: payoff bed 0.40 → 0.15 s. Hit 8.25 → 7.61.
- CTA: FRIZER no longer waits for a music beat ≥ 1.3 s after the hit (`ctaPlan.snap: false`, `first` 0.7): "Napiši" at hit + 0.3 (7.91),
  FRIZER 8.31; glass 1.0 → 0.5 s. (+0.05 s was tried: "Napiši" over the still-sharp phone screen, unreadable.) Brand 12.54 → 11.58.
- Film 15.79 → 14.83 s. The music bed is unchanged, so the hits no longer land on its beats (except the logo, still beat-snapped).

**Measured:** `npm run check` 0 errors · `snaps/v12/`, `snaps/v12b/`.
**Not verified:** how the music feels now that the hit / FRIZER are off its beat grid (not heard).

## Round 11 · 2026-12-03 · renders/v11.mp4

**Your notes on v10** (verbatim): "we dont even need to move the chairo outro, just like stagger appear those 3 elements and thats it"

**Changed:** brand close `closeStill: true` (config.js `cta`, lib/cta.js `brandClose`): no stroke draw, no drift, no scale. The logo (12.69),
"Chairo" (+0.4 s) and chairo.app (+0.9 s) fade in place (0.45 s, power2.out), then hold still. Position as v10 (top 610).
Note: this goes against the house rule "no fully static frames", at the owner's request. Ask at wrap-up whether a still brand close is the new default.

**Measured:** `npm run check` 0 errors · `snaps/v11-close/`.

## Round 10 · 2026-12-03 · renders/v10.mp4

**Your notes on v9** (verbatim):
"the first frame and hook "dok su svi u izlasku btw" its not centered"
"also on the outro chairo closer the text and logo shift and i can see how much pixels they shift as they move, make it a simple continious motion, its also too high up, put it lower down a bit, like a bit above center"

**Changed:**
- Hook caption: `#hook` box left 90 / right 170 → 130 / 130 (index.html). The text was centred on x 500, now x 540.
- Brand close (lib/cta.js `brandClose`, new opts `closeTop` / `closeDrift` in config.js `cta`): the per-element rises (28/20 px power3),
  the logo's 0.86→1 expo scale and the 1→1.035 slow push are gone. Words fade in place. The whole block makes one composited
  drift (translate3d, will-change) up 36 px, sine.out, from the first stroke to the last frame. Block top 460 → 610 (centre ≈ y 880).

**Measured:** `npm run check` 0 errors · snapshots `snaps/v10/` (hook) and `snaps/v10-close/`.
**Not verified:** whether the drift looks smooth at playback speed on a phone (checked on stills only).
**Weakest shot:** unchanged from round 9 (the POV).

## Round 9 · 2026-12-02 · renders/v9.mp4

**Your notes on v8** (verbatim):
"why the hell did u change thumb movement on other ones, i told you only on the third huss we need to update it a little, the previous version was so much better
on the opening scene the first huss huss huss, we need to just make it look like his thumb is clicking something on the phone also, so he doesnt stay still"

**Your notes on v9:**
-

**Built:** `renders/v9.mp4` → `renders/v9-final.mp4` (−14.1 LUFS, −1.6 dBTP) + `renders/v9-telegram.mp4` (1080 × 1920, SAR 1, yuv420p,
faststart, AAC 192k; −14.1 LUFS, −1.3 dBTP). **15.79 s**, same as v7/v8. v1–v8 renders untouched. The audio is bit-identical to v8
(v8-final and v9-final audio MD5 `a5b2691d…` match: the same `assets/audio/mix.wav`, no build).
Stills: `snaps/v9/at-{0.55,0.61,0.72,0.825,1.01,1.2}s.png` (hook, full frame), `snaps/v9/hook-zoom/strip.png` (the hand at
0.55 / 0.61 / 0.72 / 0.825 / 0.93 / 1.01 / 1.2, zoomed), `snaps/v9/at-{6.95,7.04,7.15}s.png` + `snaps/v9/mirza.jpg` (Mirza tap),
`snaps/v9/mirza-v7-vs-v9.jpg` (7.04 s from the renders: v7 left, v9 right).

**1. Thumb motion back to v7, except the Mirza tap (`lib/world.js`)**
- v8's reach fix moved the thumb on Haris and Emir too (their v7 aim was beyond reach, so the slide kicked in and the name aim changed).
  v9 removes v8's `nameAim` / `NAME_PAD`. Every name tap uses v7's aim again (row centre x − 40 pt, row centre y).
- The MCP slide is gated **by cue** to the Mirza tap only: `REACH_ON` is true only between booking 3's Zakaži lift and its Dalje
  approach (`c.books[Mirza].tap[0] + 0.06` → `tap[2] − 0.07` = 6.71–7.32 s). Everywhere else `mcpFor` is v7's formula, exactly.
- Mirza: the same v7 aim (now reached, so the tip lands on his row instead of one row below). The smallest slide that reaches it is used:
  `REACH` 95 % of the phalanges (v8 92 %; knuckle still bent ~143°), so the base slides **25 mm** at contact (v8 used a longer
  slide and also moved the aim to x 177). `META_MAX` is 47 mm. The slide is 0 at both window edges (Zakaži and Dalje are in reach), so
  the path is continuous.

Tip vs target at every tap (projected in the live page, `__opDbg`):

| booking | tap | t (s) | v7 offset (pt) | v9 offset (pt) |
|---|---|---|---|---|
| 1 | Zakaži / Dalje | 2.675 / 3.705 | 0, 0 | 0, 0 |
| 1 | Haris | 3.205 | −6.8, +32.4 | **−6.8, +32.4** (= v7) |
| 2 | Zakaži / Dalje | 4.685 / 5.710 | 0, 0 | 0, 0 |
| 2 | Emir | 5.310 | −29.6, +8.1 | **−29.6, +8.1** (= v7) |
| 3 | Zakaži / Dalje | 6.650 / 7.390 | 0, 0 | 0, 0 |
| 3 | **Mirza** | 7.040 | +14.3, **+63.3** (Haris's row) | **−40, 0** (on his row; = the v7 aim, tip at rest on the glass) |

**2. Hook triplet taps (`lib/world.js`, the `v9` block before the booking waypoints)**
- In the wide shot only the thumb moves. The hand, phone angle (v1 hook pose) and chest heaves are unchanged.
- From 0.31 s the thumb comes off its rest. On each huss onset (`c.t1` = 0.61 / 0.825 / 1.01, the heave instants) it presses the glass
  near the right edge (screen pt ~345, 520, drifting a few pt per tap). Between taps it lifts ~10 mm and eases back out past the edge.
  After the third tap it settles back to rest by 1.35 s, during the orbit. From there the v7 booking path takes over.
- What reads in the wide shot: the screen faces him, so the press itself points away from the lens. The tip shows past the phone's edge
  when lifted and tucks behind it on each press.
- No clipping:
  - The hook thumb is v1's thick one (×1.42 radius). So its contact height carries the extra radius, and its MCP rides ~4 mm higher off
    the glass during the taps only (`hookLift`, eased in and out, 0 elsewhere).
  - Measured every frame 0.2–1.5 s against the phone body: ≥ 0.5 mm clearance for all three thumb segments. Without the lift the
    proximal phalanx grazed the phone edge by ~1 mm.

**3. Kept:** v8's CTA centring, audio, timing, camera, glass, caption, screens.

**Frame diff** (mean abs luma per frame at 270 × 480; "real" = frames with any pixel > 16 levels):
- **v7 → v9:** real changes only at
  - **0.33–1.30** (hook thumb, ≤ 119 px)
  - **6.83–7.20** (Mirza tap)
  - **9.27–12.70** (v8's CTA centring)
- Everything else is identical or H.264 noise inside the same GOP (≤ 0.45 levels, 0 px > 16). That includes:
  - booking 1 and 2 in full (2.6–6.8: Haris and Emir identical to v7)
  - Zakaži 3 (6.65) and Dalje 3 (7.39)
- **v8 → v9:** changes at
  - **0.33–1.43** (hook)
  - **2.77–3.80** (Haris back to v7)
  - **5.03–7.50** (Emir back to v7, Mirza)
- The CTA and logo are unchanged from v8 (0 px > 16).

**Checks:** `npm run check` 0 errors, 0 warnings; contrast 17/17 AA. CLI pin `hyperframes@0.9.94` kept.

**Not verified:**
- How visible the hook taps are at phone size in motion. I checked stills only: the tip peeking past the edge is ~10–15 px at
  1080 × 1920. If it's too subtle, the lever is `OUT` (how far it swings out between taps) in the hook block.
- Whether the Mirza base slide (25 mm up the edge) reads as natural in motion.

**Weakest point:** the hook taps are mostly hidden behind the phone (the screen faces him, not the lens). The tap reads through the tip
appearing and disappearing at the phone's edge, not as a visible press.

**Edit points:** Mirza reach: `REACH` (0.95), `META_MAX` (0.047), window `MIRZA`. Hook taps: `HP` (spot), `HJ` (per-tap drift), `OUT`,
lift heights in the hook block, `hookLift`.

## Round 8 · 2026-12-02 · renders/v8.mp4

**Your notes on v7** (verbatim):
1. "this aint centered, the whole cta part aint centered"
2. "00:07 while clicking Mirza the finger does not stretch to him, but clicks the guy below him, looks a bit weird, make the finger click actually him here"

**Your notes on v8:**
-

**Built:** `renders/v8.mp4` → `renders/v8-final.mp4` (−14.1 LUFS, −1.6 dBTP) + `renders/v8-telegram.mp4` (1080 × 1920, SAR 1, yuv420p,
faststart, AAC 192k; −14.1 LUFS, −1.3 dBTP). **15.79 s**, the same as v7. v1–v7 renders untouched.
Stills: `snaps/v8/render-cta-12.2s.png` (full stack, from the render), `snaps/v8/render-mirza-7.04s.png`, `snaps/v8/render-logo-14.4s.png`,
`snaps/v8/taps.jpg` (all 9 taps in time order), plus `at-*.png` snapshots for each tap.

**1. Why the CTA was off-centre**
- `lib/cta.js` `.cc-stk` was `left:0; right:100px`. That made the stack box 0–980 px, so every line was centred on **x 490**, not 540.
  v6 did this on purpose, so the chip would clear TikTok's right rail (round 6: "centred 50 px left of frame centre"). That makes the
  whole block read as shifted left.
- Second, smaller cause: FRIZER (232 px, letter-spacing −7 px) puts its glyphs **+10 px right** of its own box. The tracking adds −7 px
  after the last R, and F and R have unequal side bearings.

**Fix:**
- `.cc-stk` now spans the full frame (`right:0`).
- The FRIZER line box sits 20 px wider to the left (`.big{left:-20px}`), which moves its glyphs back 10 px.
- The pills' "dim while behind the copy" zone moves with the copy: x 70–940 → 110–970, centred on 540.
- The chip line carries `data-layout-allow-safe-zone`. Centred, its right end (x 842) touches the CLI's TikTok right-rail band. That's
  the trade-off you chose over v6's offset.
- Nothing else in the CTA changed (copy, sizes, timing, motion, glass, bubbles).

**Measured on `renders/v8-final.mp4`:** bounding box of bright pixels (luma > 185) per line, centre x, target 540 ± 4.

| line | v7 | v8 |
|---|---|---|
| "Napiši" | 491.5 (−48.5) | **541.5 (+1.5)** |
| FRIZER (face) | 499.5 (−40.5) | **539.5 (−0.5)** |
| "u komentar" | 493.0 (−47.0) | **543.0 (+3.0)** |
| chip | 490.0 (−50.0) | **540.0 (0.0)** |
| logo: chair (14.4 s) | — | **540.0** |
| logo: "Chairo" | — | **543.0 (+3.0)** |
| logo: chairo.app | — | **540.0** |

The logo close was already centred (`.cc-wrap` is full width) and is unchanged. "Chairo" is +3 for the same reason as FRIZER
(−4 px tracking after the "o"), within tolerance.

**2. Why the thumb hit the row below Mirza**
- The thumb is a 2-bone IK: phalanges 31 + 27 mm from an MCP joint low on the phone's right edge.
- Mirza's row (2nd in "Nedavni klijenti") is ~94 mm from the thumb root, beyond the thumb's reach. So the IK clamped and the tip stopped
  short along the line toward him, right on Haris's row.
- Measured on v7: the Mirza tap landed **63 pt below** his row centre (row height 64 pt, so one row down). The tip also sank 1.6 mm into
  the glass. Haris was 32 pt low (row edge) and Emir 30 pt off in x. Zakaži and Dalje were exact.

**Fix (`lib/world.js`, `lib/phones.js`):**
- **MCP reach:**
  - When a target is further than 92 % of the phalanges' length, the MCP slides **up along the phone's right edge** toward it. The
    knuckle stays visibly bent, never a straight stick.
  - This is the metacarpal swinging up out of the palm, as a real thumb reaches for a high row.
  - x stays put, so the joint never moves over the glass.
  - The slide is capped at a 45 mm metacarpal (a real one is ~45 mm).
  - Nearer targets (every Zakaži and Dalje) are inside reach and keep v7's MCP exactly.
- **Name aim:**
  - `Phones.targets()` now also returns each name's **glyph box** (a DOM Range on the captured sheet).
  - The name tap aims at the row's vertical centre. Its x is 14 pt right of the name, moved right only until the thumb reaches it with
    the knuckle bent.
  - Everything is computed from the measured rows, nothing hard-coded. v7 aimed at row centre −40 pt.

**Measured per tap:** tip contact point vs. the target's centre, projected into screen space at each tap time in the live page
(`__opDbg`), then checked by eye on the rendered frames.

| booking | tap | t (s) | row centre (pt) | v7 offset (pt) | v8 offset (pt) | v8 tip vs row centre (frame px) | reach / max |
|---|---|---|---|---|---|---|---|
| 1 | Zakaži | 2.675 | 328.9, 460.5 | 0, 0 | 0, 0 | 750,1038 vs 750,1038 | 51 / 58 mm |
| 1 | **Haris** | 3.205 | 195, 464.4 | −6.8, **+32.4** | −51.9, **0** | 453,1034 vs 536,1037 | 53.4 / 58 |
| 1 | Dalje | 3.705 | 195, 785 | 0, 0 | 0, 0 | exact | 41 / 58 |
| 2 | Zakaži | 4.685 | 328.9, 518.5 | 0, 0 | 0, 0 | exact | 44 / 58 |
| 2 | **Emir** | 5.310 | 195, 528.4 | −29.6, +8.1 | −57.8, **0** | 443,1132 vs 536,1135 | 53.4 / 58 |
| 2 | Dalje | 5.710 | 195, 785 | 0, 0 | 0, 0 | exact | 41 / 58 |
| 3 | Zakaži | 6.650 | 328.9, 576.5 | 0, 0 | 0, 0 | exact | 37 / 58 |
| 3 | **Mirza** | 7.040 | 195, 400.4 | +14.3, **+63.3** | −17.8, **0** | 507,938 vs 536,939 | 53.4 / 58 |
| 3 | Dalje | 7.390 | 195, 785 | 0, 0 | 0, 0 | exact | 41 / 58 |

- x offsets on the name taps are deliberate: the tip sits just right of the name (Haris x 143, Emir 137, Mirza 177 pt; names end at
  129 / 123 / 132 pt), so the avatar and most of the name stay visible.
- The tip now rests exactly on the glass at every tap (6.8 mm = the tip's radius; v7's clamped taps sank 1.0–1.6 mm into it).
- Knuckle interior angle on the name taps is 134° (bent, not straight). The metacarpal is 37–45 mm (rest 21 mm). The MCP stays at
  x 418–425 pt, off the screen (as in v7).

**3. Kept:** audio (the mix is bit-identical: v7-final and v8-final audio MD5 match), timing, camera, glass, caption, screens (no re-capture).

**Frame diff v7 → v8** (mean abs luma difference per frame at 270 × 480, > 0.3 levels):
- **2.77–3.80**: booking 1, the thumb's approach to Haris and its exit.
- **5.03–7.50**: Emir's approach through Mirza's exit.
- **9.30–12.70**: the CTA stack + pills.
- **Nothing else.** Between taps (5.6–6.6) the residue is ≤ 0.5 levels and ≤ 181 scattered pixels > 16 levels. That's H.264 noise
  carried from the changed frames: the thumb is at rest there and the pose is identical.
- Frames 0–2.7, 8.0 and 13.5+ are pixel-identical.

**Checks:** `npm run check` gives 0 errors and 0 warnings; layout 0 issues (after the chip's safe-zone allowance); contrast 17/17 AA.

**Not verified:**
- Whether the tip just right of a name reads as "tapping him" at phone size, or if you'd rather the tip cover the name itself. That needs
  a longer metacarpal slide (the thumb base climbs higher up the edge).
- Whether the slightly longer reach on Haris/Emir looks different from v7 in motion; I only checked stills.

**Weakest point:** the Mirza reach. The thumb base visibly rises ~28 mm up the phone edge to get there, and a rigid capsule thumb
can't hide that the way a real one would by tilting the phone. It looks natural in the stills, but it's the most extended pose in the film.

**Edit points:**
- Reach: `lib/world.js` `REACH` (0.92 × phalanges), `META_MAX` (0.045).
- Name aim: `NAME_PAD` (pt right of the name).
- Stack centring: `lib/cta.js .cc-stk` / `.big{left}`.
- Pill dim zone: `stream()` `Z0`.

**Rebuild:** `npm run check && npm run render -- -o renders/vN.mp4 && node tools/final.mjs renders/vN.mp4`, then the Telegram re-encode
(timing and screens unchanged: no build or capture needed).

## Round 7 · 2026-12-02 · renders/v7.mp4

**Your notes on v6** (verbatim):
"the first huss huss huss combo is bad still somehow, like the huss is so cut and short its barely understandable, sounds low quality bcs its adjusted for some reason somehow

also the outro cta i need you to zoom out of the phone like go back to where camera started, and a bit of dark overlay i guess or some glass effect on background and you show text faster than this right now in cta normal, like napisi frizer...

all while the scene continues guy in back continues with his huss huss huss, and is visible if you really want but main in focus on centre is the cta"

Plus (relayed): change the hook caption to exactly "dok su svi u izlasku btw" (lowercase, same style and placement).

**Your notes on v7:**
-

**Built:** `renders/v7.mp4` → `renders/v7-final.mp4` (−14.1 LUFS, −1.6 dBTP) + `renders/v7-telegram.mp4` (1080 × 1920, SAR 1, yuv420p,
faststart, AAC 192k; −14.1 LUFS, −1.3 dBTP). **15.79 s** (v6 16.75). v1–v6 renders untouched. Stills: `snaps/v7/contact.jpg` (20 frames
from the render, in time order), `snaps/v7/contact-sheet-1.jpg` / `-2.jpg` (snapshots incl. the 5 pull-out frames), `snaps/v7/cmp.jpg`
(the full stack at 720p).

**Why the huss sounded cut and "adjusted":**
- Since v5 each split booking huss was a dry 80–160 ms slice of trend.mp3 with 8 ms edges and silence around it. Booking 1's Haris hit
  was only 87 ms. In v3 the clip's own bed ran between the breaths, so each breath's tail and room carried. In v5–v6 it was chopped off.
- On top of that, the music ducked up to −8 dB under every breath (`music.hussDuck`, 4 ms / 80 ms). That pumping is the "adjusted" sound.

**What changed:**
- **1. Huss: longer raw stretches, no duck.**
  - Every segment is now the clip's own bed before the onset, the whole breath, and its full tail back to the bed. It fades in over 30 ms
    and out softly over 80 ms (raised cosine, both in the bed). Still one gain (−2 dB). No filter, gate, compressor, rate change or
    reordering.
  - Neighbours from one original triplet are **adjacent, non-overlapping** source stretches: one ends exactly where the next begins.
    No source second is used twice inside the bookings, so nothing loops.
  - Booking 1's Dalje → the accent → booking 2's Zakaži is **one continuous stretch** (2.70–3.83). v3's arrangement played it that way,
    so all three sit at the same film−source offset.
  - **The limit:** inside an original triplet the next breath starts only 0.15–0.25 s after the previous one. So a breath can't run 300 ms
    *from its onset* without containing the next huss. Booking 1 still gets ≥ 300 ms per breath, because the pre-roll before the onset
    is clean bed. The two middle breaths of bookings 2 and 3 (Emir 230 ms, Mirza 160 ms) can't grow: that's all the source there is
    between their neighbours. Their breath and tail are complete; they just have less room.
    Continuing the source from one onset through the next wasn't possible either. The film spacing (0.39–0.63 s) is wider than the
    source's (0.15–0.25 s), so the second onset would land early.
  - `music.hussDuck` is deleted. The music sits at one fixed level, **`music.gain −4` dB** (v6: 0 dB + the duck). I swept −2 / −3 / −4 /
    −5 / −6: each dB lower adds ~0.6 dB of huss margin but costs ~0.5 dB more limiter on the loudest breaths. −4 is the balance.
- **2. The CTA plays over the continuing scene.**
  - **Camera:** on the 8.25 hit (after booking 3's payoff) it eases back out of the POV along the same orbit, reversed (sine in-out,
    8.25–9.45, 1.2 s), and lands on **frame 0's framing exactly**: hook drift, push and creep all return to 1, and the depth of field
    returns to the hook's. The hand and phone don't change pose. Only the hand's *look* eases back to the hook's (v1 finger and thumb
    thickness, v1 skin), the same look change the forward orbit makes. No roll. The light stays gold.
  - **Glass:** 8.25–9.25 a dark glass fades over the live 3D canvas: `rgba(11,11,11,0.5)` + CSS `backdrop-filter: blur(14px)
    saturate(.85)` (`lib/cta.js .cc.glass .cc-ground`; `config.js cta.glass*`). **Checked in the render itself** (not only the preview).
    I first tried 22 px; he became a smear, so it's 14 px now: he reads as Kenan in his chair, subdued.
  - **He keeps breathing:** three **whole original triplets** with tails (A src 2.18–2.95, B 3.58–4.40, C 4.68–5.40), 6 dB under the
    booking huss, with a chest heave on every huss (the hook's heave; no camera breath push under the CTA).
  - **Lines, ~0.4 s apart, on hits:**
    - **9.256** "Napiši"
    - **9.656** **FRIZER**: a music beat and triplet A's first huss
    - **10.101** "u komentar": A's third huss
    - **10.521** the chip "i dobij aplikaciju besplatno": triplet B's first huss
    - Gaps 0.40 / 0.445 / 0.42 s (v6: 0.96 s).
  - **Line motion:** each line rises 0 → 100 % in 0.36–0.48 s (power3/power4 out; FRIZER letter by letter 30 ms apart, bold 800 with the
    gold extrusion). It is fully landed before the next line, then holds perfectly still.
  - **Hold:** the full stack holds 10.52–12.44 (**1.9 s**). Triplet C (11.58, on a beat) breathes in the hold.
  - **Contrast:** a soft dark text-shadow on the lines and a shadow under the chip. Check: 17/17 WCAG AA.
  - **Bubbles:** the sender pills float up between the glass and the lines from 9.81, dim (≤ 44 %), and drop to 10 % behind the lines.
  - **Logo:** at 12.44 the stack lifts away while **deep fades in over the glass** (0.45 s), and the chair draws on the 12.49 beat.
    I picked deep over drawing on the blurred scene because the logo's thin cream strokes and the small chairo.app read cleaner on flat deep.
- **3. Caption:** "dok su svi / u izlasku btw" (the balanced break: 10 / 13 characters; "… u izlasku / btw" left one word alone). Same
  style, box (y 215–390) and dissolve. In the safe zone (check: 0 layout issues); at 720p the 76 px type is ~51 px, clearly readable
  (`snaps/v7/frame-00-at-0s.png`).
- **Kept:** the fixed pose, the POV, the music (one read from 2.193 s), and bookings 2–3 (their timing and picture are as in v6).

**Timeline from booking 3 (film s):** 6.65 Zakaži · 7.04 Mirza · 7.39 Dalje · 7.50 lands · 7.70 payoff · 7.81 row pass · **8.25 hit:
pull-out starts, glass fades in** · 9.256 Napiši · 9.45 back on the wide shot · 9.656 FRIZER (huss A1) · 9.81 pills start · 9.906 huss A2 ·
10.101 u komentar (huss A3) · 10.521 chip (huss B1) · 10.77 / 10.91 huss B2 / B3 · 11.578 / 11.73 / 11.87 huss C (hold) · 12.44 stack lifts,
deep fades in · **12.49 logo hit (beat)** · 12.69 chair draws · 13.09 Chairo · 13.59 chairo.app · 14.49–15.79 music fades · 15.79 end.

**Huss segments (all):**

| seg | source s | film s | length | r (delivered mix) | gain |
|---|---|---|---|---|---|
| hook triplet | 0.50–1.30 | 0.500–1.300 | 800 ms | 0.890 | −2 |
| **b1 Zakaži** | 2.10–2.40 | 2.510–2.810 | **300 ms** | **0.974** | −2 |
| **b1 Haris** | 2.40–2.70 | 3.090–3.390 | **300 ms** (v6: 87) | **0.968** | −2 |
| **b1 Dalje → accent → b2 Zakaži** | 2.70–3.83 | 3.695–4.825 | **1130 ms** | **0.939** | −2 |
| b2 Emir | 3.83–4.06 | 5.205–5.435 | 230 ms (max) | 0.797 | −2 |
| b2 Dalje | 4.06–4.45 | 5.695–6.085 | 390 ms | 0.794 | −2 |
| b3 Zakaži | 4.56–4.94 | 6.395–6.775 | 380 ms | 0.786 | −2 |
| b3 Mirza | 4.94–5.10 | 7.015–7.175 | 160 ms (max) | 0.784 | −2 |
| b3 Dalje | 5.10–5.45 | 7.380–7.730 | 350 ms | 0.844 | −2 |
| hit | 5.45–5.76 | 8.090–8.400 | 310 ms | 0.985 | −2 |
| CTA A | 2.18–2.95 | 9.570–10.341 | 770 ms | 0.960 | −8 |
| CTA B | 3.58–4.40 | 10.411–11.230 | 820 ms | 0.814 | −8 |
| CTA C | 4.68–5.40 | 11.444–12.164 | 720 ms | 0.785 | −8 |
| logo | 5.45–5.76 | 12.380–12.690 | 310 ms | 0.996 | −2 |

**Measured:**
- `npm run check`: **0 errors, 0 warnings**; layout 0 issues; contrast 17/17 AA.
- **Huss stem = the source:** each segment is a sample copy × one gain with the edge fades, so the stem is exact by construction.
- **Delivered-mix proxy** (v7-final's mix minus the music stem, both aligned to the master's 0.96 ms look-ahead, vs. trend.mp3 over each
  segment's full-gain interior, table above): booking 1 **0.94–0.97**; bookings 2–3 0.78–0.84.
  - The gap from 1.0 is the master limiter's gain riding the whole mix (music included), so the subtraction leaves music residue.
  - Bookings 2–3 sit lower because the song is loud there (its drop) while the bed between the breaths is quiet, so that residue weighs
    more.
  - No per-breath duck anywhere: `music.hussDuck` is gone, and the music stem's only level changes are the end fade.
- **Huss over music after the master** (20 ms at each peak):
  - hook +7.1 / +7.1 / +3.1
  - **booking 1 +4.6 / +7.7 / +5.0**, accent +3.9
  - booking 2 +12.5 / +14.0 / +16.0 (the song's break)
  - booking 3 +7.2 / +6.4 / +5.5
  - hit +2.9
  - CTA A −0.6 / −3.5 / +2.0, B +0.5 / +2.3 / −0.1, C +2.7 / +6.7 / +7.5 (≈ level with the music, as intended: the text leads)
  - logo +2.5
  - v6 had +9…+15 on the bookings, but bought it with the duck.
- **Limiter reduction per hit** (peak dB):
  - hook −1.5 / −1.6 / **−4.3**
  - **booking 1 −1.1 / −2.3 / −1.7**, accent 0.0
  - booking 2 −0.5 / −1.0 / −1.3
  - booking 3 −2.4 / −1.1 / −0.7
  - hit 0.0, CTA 0.0 … −0.7, logo 0.0
  - (v6: 0.0 except the hook's third huss, −0.6.)
- Frame diff over all 474 frames: **no single-frame flash**. Largest steps: the pull-out's middle (8.50–8.77, mean 31–35 levels) and the
  forward orbit (1.67, 32), the same path in reverse at about the same speed.
- Breathing behind the glass: frame-to-frame change over his torso is 0.85 levels on a CTA huss vs 0.55 between breaths (the floating
  pills are in that region too). The heave is real but small through the blur.
- Final −14.1 LUFS, −1.6 dBTP (Telegram −14.1 / −1.3).

**Not verified (measured, not heard):**
- Whether the longer segments now sound like *his breathing* rather than chopped hits.
- Whether the clip's bed fading in 30 ms before each breath and out 80 ms after reads as "room" or as a hiss swelling under the music.
- Whether −4 dB music feels too quiet against v6.
- Whether the limiter's 1–2.5 dB on booking 1's breaths (−4.3 on the hook's third) is audible as softening. If it is, the fix is a
  lower `music.gain` with a lower `huss.gain`, or accepting a slightly hotter master ceiling.
- Whether the 0.4 s line rhythm feels natural against the triplet.
- Whether the CTA triplets at ≈ music level are too quiet or too busy.

**Weakest points:**
1. **Emir (230 ms) and Mirza (160 ms)** are still short, because the source has no more room between their neighbours. Booking 1 is
   fixed (≥ 300 ms each); bookings 2–3's middle breaths are what's left.
2. **The pull-out's middle (8.5–8.9).** It's the forward orbit in reverse, so it passes close behind his head and arm; mid-move the phone
   sweeps through the frame at an angle. The glass is only ~half on by 8.8, so this is seen fairly clearly.
3. **Breathing behind the glass is subtle.** The heave is v1's few-mm chest/shoulder lift; through a 14 px blur it reads as a slight
   shift, not obvious breathing. If you want it visible: a bigger CTA heave or less blur (`cta.glassBlur`).
4. The hook's third huss now meets −4.3 dB of limiter (v6 −0.6): the price of no duck at −14 LUFS.

**Edit points:**
- Huss ranges / fades / gain: `config.js huss` (`segs` a–b, `fadeIn`, `fadeOut`, `gain`, `cta`).
- Music level: `config.js music.gain`.
- Pull-out: `config.js ctaPlan.pull` (s), `cues()` `c.pull`.
- Glass: `config.js cta.glassDark` / `glassBlur` (+ `ctaPlan.glass` s).
- Line timing: `ctaPlan.first` / `lead` / `gap` / `hold`.
- Line motion: `lib/cta.js stack()` `D`.
- Logo on deep vs. scene: `cta.brandDeep` (1 = deep; e.g. 0.8 = the scene faintly through).
- Caption: `config.js caption`.

**Rebuild:** `node tools/build.mjs && npm run check && npm run render -- -o renders/vN.mp4 && node tools/final.mjs renders/vN.mp4`, then
the Telegram re-encode (screens unchanged: no capture needed).

## Round 6 · 2026-12-02 · renders/v6.mp4

**Your notes on v5** (verbatim):
"on opening he should not tilt phone to match scene moving onto him, phone and hand stay as they are
the first huss huss huss combo is too slow, speed it up a little, you slowed it down too much
on the outro cta we should probs ditch narrator, and write it out cleanly so users know right away what it is, do not make it overwhelming they must understand everything so line by line with text, nice type animation and the bubbles behind"

**Your notes on v6:**
-

**Built:** `renders/v6.mp4` → `renders/v6-final.mp4` (−14.1 LUFS, −1.8 dBTP) + `renders/v6-telegram.mp4` (1080 × 1920, SAR 1, yuv420p,
faststart, AAC 192k; −14.1 LUFS, −1.9 dBTP). **16.75 s** (v5 15.65). v1–v5 renders untouched.

**What changed:**
- **1. The phone no longer turns toward the camera.** His hand and phone keep v1's hook pose (screen facing his eyes) from frame 0 to
  the end. Gone: v4's mid-orbit wrist turn (`rig.orbitTurn`), the v2/v3 turn toward the lens in the POV (`hookTurn`, 35 %), and v1's
  wrist roll that stood the phone upright for the POV. Only the camera moves (his breathing on the hook triplet still lifts the
  phone a few mm, as in v1).
  - **The POV is new, chosen by measurement.** With the phone fixed, I placed the camera in the phone's own frame
    (`config.js rig.pov: a 20, phi 75, D 1.2`): 1.2 m out, 20° off the screen's normal, toward the top of the phone. That is above
    and a little in front of his forehead, looking down the line he is looking along.
  - Searched ~3,300 camera spots around the phone for the smallest roll + off-axis that keeps the sight line clear of his head.
    Result: the screen reads **0.2° rolled** with `camera.up` = world up (no camera roll), **20° off-axis** (text foreshortened
    ~6 %), the sight line passes **0.22 m** from his head centre (clears the hair by ~8 cm). v5's spot over his right shoulder
    would show this unturned phone **34° rolled and 47° off-axis**, so the old POV can't be kept.
  - The camera never gets closer than **0.92 m** to his head during the move.
  - Read at 720p: every row of Raspored is legible (`snaps/v6/pov-720p.png`).
  - Because the POV now sits further round (above him instead of beside his shoulder), the orbit is 0.15 s longer
    (`orbitEnd` 1.85 → 2.0, `pushEnd` 2.20 → 2.32, the 16:00 pass 2.32 → 2.36).
  - What still changes on the hand: only its look, as in v3–v5 (fingers ease from v1's thickness to the slimmer v2 hand in the
    orbit, the palm/forearm a little narrower and darker in the POV). Its pose and the phone's angle do not change.
  - His shoulder is no longer in the POV frame (the lens is above his head now): the shot is the phone, his fingers and thumb, the
    floor beyond.
- **2. Booking 1 is faster.** This is the combo I changed: booking 1's three huss (Zakaži · Haris · Dalje) were **0.83 / 0.635 s**
  apart; now **0.53 / 0.50 s** (`arr` beds 0.62 → 0.32 and 0.48 → 0.345). Booking 1 is 1.03 s from Zakaži to Dalje (was 1.465),
  booking 2 is 1.025 s (0.625 / 0.40), booking 3 0.74 s (0.39 / 0.35), so it still escalates 1 ≥ 2 > 3 (1 and 2 are now nearly the
  same length; 2 is the one to tighten if you want a clearer step).
  - Why booking 1: the hook triplet (0.61 / 0.825 / 1.01) is the untouched original clip, so it can't have been slowed; booking 1 was
    the slowest "combo" (v2 stretched it so each step reads). **Please confirm this is the combo you meant.** The hook triplet is
    exactly as before.
  - The raw segments are re-placed at the new times and everything after them is 0.435 s earlier (picture cues follow: the sheet,
    the pass over Haris, the landing, the row pass on the accent huss). Each step still reads: 2.675 Zakaži pressed → 2.70–2.96 the
    sheet → 2.95–3.17 the pass over Haris → 3.205 Haris selected → 3.705 Dalje → 3.815 the row lands → 4.115 the row pass.
  - The music is still one read from track 2.193 s, so after booking 1 the picture sits 0.435 s earlier against the song: the
    song's drop now lands on booking 2's row landing (5.82) instead of the Emir tap, and the dark hit (8.25) falls on the song's
    half-beat. Everything from the CTA on is placed on the song's beats again (below).
- **3. The CTA has no narrator; it is written out line by line.** The CTA voice (the Vesna stand-in) and its −8 dB music duck are gone
  (`vo: null`). The comment pill and the typing are gone too. On the dark:
  - **8.69** "Napiši" · **9.66** **FRIZER** (big) · **10.62** "u komentar" · **11.58** the yellow chip "i dobij aplikaciju
    besplatno". Each line rises on a beat of the song, one beat (0.96 s) apart.
  - Type animation: each word (FRIZER: each letter, 45 ms apart) fades up from 0 and rises 34 px (FRIZER 70 px with a 92 → 100 %
    scale) on power3/power4 out, 0.5–0.6 s, no steps. The chip grows in from 94 %, then its words rise in. Once a line has landed it
    holds perfectly still (v5's FRIZER wobble and chip pulse are gone).
  - The full stack holds from 11.58 to 13.45 (1.9 s, ≥ 1.2 s fully settled), then lifts away together and the logo draws on the next
    beat (13.50), then "Chairo" and chairo.app (held 2.2 s).
  - Plus Jakarta Sans 700 (lines 86 px) / 800 (FRIZER 232 px with the gold extrusion), cream on `#0b0b0b`, tight tracking. The stack
    is centred 50 px left of frame centre so the chip clears TikTok's right rail.
  - The sender pills ("salon.ena · FRIZER" …) float up behind from 9.81: 64–76 % size, 30–44 % opacity, dropping to 10 % while
    behind the lines, so they never cover the text.
  - Huss in the CTA: one raw breath on FRIZER (the b2 Zakaži breath) and one on the chip line (the b3 Dalje breath), plus the
    clip's thump on the logo. v5's two whole triplets under the voice are gone (they would make it busy).
- **4. Kept:** the music (one read from 2.193, no loops), the raw huss (one gain −2 dB + 8 ms edge fades), `music.hussDuck`.

**Timeline (v6, film s):** 0–1.0 hook (caption, triplet 0.61 / 0.825 / 1.01) · 1.0–2.0 orbit to above his forehead, push to 2.32 ·
2.36 pass over 16:00 · **booking 1** 2.675 / 3.205 / 3.705, lands 3.815, pass 4.115 (accent huss 4.205) · **booking 2** 4.685 /
5.31 / 5.71, lands 5.82, pass 6.13 · **booking 3** 6.65 / 7.04 / 7.39, lands 7.50, pass 7.81 · 7.70 payoff (no Slobodno) · **8.25
dark hit** · 8.69 Napiši · 9.66 FRIZER · 10.62 u komentar · 11.58 chip · 13.50 logo hit, chair draws · 14.05 Chairo · 14.55
chairo.app · 16.75 end (music fades over the last 1.3 s).

**Huss placement (v6):** hook triplet 0.572 (unchanged) · b1 2.652 / 3.183 / 3.680 · accent 4.185 · b2 4.647 / 5.260 / 5.680 · b3
6.570 / 7.010 / 7.365 · dark hit 8.225 · CTA FRIZER 9.618 (src 3.6525–3.83) · CTA chip 11.553 (src 5.085–5.25) · logo 13.477
(segment start times; the same source ranges as v5 except the two CTA breaths).

**Measured:**
- `npm run check`: **0 errors, 0 warnings** (v5's FRIZER-shadow contrast and typed-"FR" warnings are gone with the pill/typing).
- **Huss is still raw:** each of the 15 segments vs `source/trend.mp3`: huss stem correlation **1.0000**, gain −2.0 dB on all; in the
  delivered film (v6-final minus the music stem) **0.9985–1.0000** at a constant 0.98 ms lag (the master's look-ahead).
- Huss over music after the master, 20 ms at each peak: hook +9.4…+11.9 · booking +9.1…+14.8 · CTA FRIZER +9.9, chip +12.5 · dark
  +6.5 · logo +5.9. Limiter on the hits: 0.0 dB except hook huss 3 (−0.6, as v5).
- Frame diff over all 502 frames: **no single-frame flash** (no frame that differs from both neighbours while they match). The
  largest frame-to-frame changes are the orbit at 1.5–1.8 s (mean 30 levels; v5's orbit peaked at 25): the move goes 40° further
  round than v5's.
- POV geometry (above). Stills of every beat: `snaps/v6/contact.jpg` (32 frames, 0 → 16.7); `snaps/v6/pov-720p.png`.
- Final −14.1 LUFS, −1.8 dBTP (Telegram −14.1 / −1.9).

**Not verified (measured, not heard):**
- Whether booking 1 at ~0.5 s per step now feels right next to booking 2 (they are nearly equal length now).
- Whether the song still feels "on" the bookings with everything after booking 1 0.435 s earlier against it (drop now on booking 2's
  landing; the dark hit is on a half-beat).
- Whether the two CTA breaths on FRIZER / the chip sound like the bookings (they are booking breaths, raw) or feel busy.
- Whether the orbit feels too quick at 1.5–1.8 s (it travels further than v5's in 0.15 s more time).

**Weakest points:**
- **The orbit's middle (1.4–1.8).** The camera now has to go round and up to above his forehead to see the unturned phone upright,
  so mid-move the phone sweeps through the frame at an angle (the camera is moving, the phone isn't) and the image changes ~20 %
  faster than in v5. If it reads as the phone tilting, the next step is a longer orbit (`orbitEnd`) or a slower ease, not a wrist turn.
- **The POV hand** is unchanged in shape: v1's grip seen from above, so the four fingertips on the left edge read as round pads.
- The Nedavni klijenti sheet opens with Dino pre-selected (white row + check) on every booking before the tapped name takes over;
  that is the captured board state, unchanged since v2, but it shows more now that booking 1 is quicker.

**Edit points:**
- POV: `config.js rig.pov` (`a`, `phi`, `D`, `fov`, `look`); the orbit `cues()` `orbitEnd`, `pushEnd`.
- Booking 1 spacing: `config.js arr` beds after b1 Zakaži (0.32) and after Haris (0.345); gap = bed + 0.21 / 0.155 s.
- CTA: `config.js ctaPlan` (`first`, `hold` beats, `tail`), `cta` (`stack: true`, `lines`, `chip`); look and motion: `lib/cta.js`
  (`.cc-stk` CSS, `stack()`, `stream(true)`). CTA huss: `config.js huss.segs` `cF` / `cC`.

## Round 5 · 2026-12-02 · renders/v5.mp4

**Your notes on v4** (verbatim):
"why did you change the huss huss huss ??? the sound is completely different, cut it out from the old sound and put it on top of this one, now the tempo changed also, the clicks are not happening like before"

**Your notes on v5:**
-

**Built:** `renders/v5.mp4` → `renders/v5-final.mp4` (−14.0 LUFS, −1.8 dBTP) + `renders/v5-telegram.mp4` (1080 × 1920, SAR 1, yuv420p,
faststart, AAC 192k; −14.1 LUFS, −1.9 dBTP). 15.65 s. v1–v4 renders untouched.

**Why v4 went wrong:**
- **It didn't sound like the clip.** `tools/huss.mjs` put each breath through a 110 Hz high-pass and a gate at the bed level, then
  cut it to 60–160 ms. In the mix it got a fast compressor, a dB offset per hit and a 0.96–1.03 rate change, so the pitch moved too.
- **The rhythm changed.** Only six breaths were kept. They were reshuffled across the bookings, and each was cut off early. The hook
  triplet was three separate one-shots instead of the clip's own 0.5 s of breathing, and the CTA had no huss at all. The accent
  under booking 1's row pass was dropped too.

**What changed (v5):**
- **The huss is v3's audio, raw.** It is cut from trend.mp3 at v3's exact positions (`config.js huss.segs`, read by `tools/build.mjs`).
  - Each segment runs from about 20 ms before the breath's onset to the end of its tail, where the 10 ms level is back at the
    clip's bed.
  - It sits at exactly the film time v3's arrangement played that audio: film = beat − source second + a.
  - The triplets v3 played whole stay whole, with their natural spacing: the hook (0.572–1.12) and the CTA's T3 and T4.
  - Between segments there's no trend audio: no bed, no loops.
- **Nothing processes the huss.** It gets one global gain (−2 dB) and an 8 ms raised-cosine fade at each cut edge. The edges fall
  in the clip's bed, before the onset and after the tail.
  - One exception, the same as v3: the two CTA triplets sit 6 dB lower under the voice. That is v3's own duck, measured on
    v3-final: they were −5.9 / −5.4 dB against the booking huss.
- **Deleted:** `tools/huss.mjs` and `assets/sfx/huss/`. The `config.js huss` block no longer has `shots`, `place`, `fx` or `rate`.
- **The music is the same as v4:** `source/music.mp3`, one continuous read from track 2.193 s, ducked −8 dB under the voice, with
  a 1.3 s fade at the end.
  - v4's fixed −5 dB dip on every huss is gone.
  - The raw huss alone sits only +0…+7 dB over a −14 LUFS song at the hit. So the music now gives way only where a breath is
    actually sounding (`music.hussDuck`).
  - The duck works like this: wherever the huss's 20 ms level is above −18 dBFS and less than 10 dB over the music, the music
    drops by the difference. The drop is capped at 8 dB, with a 4 ms attack and an 80 ms release.
  - The huss itself is never touched.
  - Without this, the only way to get the huss on top was to push it into the master limiter: 3–6 dB off each breath's front edge
    (tried at music −3/−5/−7 dB). That shaves exactly the "click".
- **Picture:** unchanged from v4, so it is v3's timeline plus the two v4 fixes you didn't object to: the chip rises on "i dobij",
  and the wrist turns mid-orbit. `timing.js` is byte-identical to v4's.

**Huss placement (source seconds → film seconds):**

| segment | trend.mp3 | film | beats inside (film) | gain |
|---|---|---|---|---|
| hook triplet (whole) | 0.572–1.120 | 0.572–1.120 | 0.61 · 0.825 · 1.01 | −2 |
| b1 Zakaži (+ second puff) | 2.2425–2.400 | 2.6525–2.810 | 2.675 | −2 |
| b1 Haris | 2.4925–2.580 | 3.4825–3.570 | 3.505 | −2 |
| b1 Dalje | 2.685–2.780 | 4.115–4.210 | 4.14 | −2 |
| accent (b1 row pass) | 3.190–3.270 | 4.620–4.700 | 4.64 | −2 |
| b2 Zakaži | 3.6525–3.830 | 5.0825–5.260 | 5.12 | −2 |
| b2 Emir | 3.885–4.020 | 5.695–5.830 | 5.745 | −2 |
| b2 Dalje | 4.045–4.190 | 6.115–6.260 | 6.145 | −2 |
| b3 Zakaži (double peak) | 4.735–4.880 | 7.005–7.150 | 7.085 | −2 |
| b3 Mirza | 4.935–5.070 | 7.445–7.580 | 7.475 | −2 |
| b3 Dalje | 5.085–5.250 | 7.800–7.965 | 7.825 | −2 |
| dark hit | 5.585–5.680 | 8.660–8.755 | 8.685 | −2 |
| CTA T3 (whole) | 3.6525–4.190 | 9.2175–9.755 | 9.255 · 9.50 · 9.64 | −8 |
| CTA T4 (whole) | 4.735–5.250 | 10.955–11.470 | 11.035 · 11.185 · 11.33 | −8 |
| logo hit | 5.585–5.700 | 12.514–12.629 | 12.539 | −2 |

The tails are 60–150 ms after each peak, not 200–350 ms. The clip's bed is only ~12 dB under the breaths (−16…−19 dB against
−4…−7 dB), so every breath is back at the bed within that time. Going longer would bring the bed back.

**Measured:**
- `npm run check`: **0 errors**. Warnings are the same as v3/v4: FRIZER's layered 3D shadow contrast, and the typed "FR" on screen
  0.33 s.
- **Huss timing vs. v3:** each segment was cross-correlated against v3-final and v5-final, searching ±60 ms.
  - Every segment's best lag is **0.98 ms in both films**: the master limiter's 1 ms look-ahead, the same in both. So the
    difference is **0.0 ms** on all 15 segments, well inside 1 frame (33 ms).
  - The quiet dark-hit thump correlates only 0.45 in v5-final, because the music now masks it. Its placement is exact in the
    stem and in the residual below.
- **Waveform vs. the source clip:**
  - In the huss stem: correlation **1.000** on all 15 segments, at a constant −2.0 dB (CTA −8.0 dB).
  - In the delivered film, taking v5-final minus the music and voice stems × the master gain as the residual:
    **0.9997–1.0000** on 14 segments, and **0.9971** on CTA T3. On that one the limiter touched "sent" (9.50) under the voice by
    0.7 dB.
- **Limiter on the breaths:** 0.0 dB on 18 of 21 hits, 0.5 dB on hook huss 3, and 0.7 dB on CTA "sent". v4's was 3 dB before its
  compressor.
- **Huss over music** after the master, 20 ms at each peak:

  | hit | dB | hit | dB | hit | dB |
  |---|---|---|---|---|---|
  | hook 1 | +11.2 | hook 2 | +11.9 | hook 3 | +9.5 |
  | b1 Zakaži | +9.1 | b1 Haris | +12.0 | b1 Dalje | +13.8 |
  | accent | +7.7 | b2 Zakaži | +13.6 | b2 Emir | +13.6 |
  | b2 Dalje | +12.8 | b3 Zakaži | +9.3 | b3 Mirza | +12.4 |
  | b3 Dalje | +9.7 | dark hit | +0.7 | logo hit | +4.5 |
  | CTA T3 | +5.3 / +12.3 / +4.6 | CTA T4 | +6.9 / +9.3 / +8.2 | | |

  - Every booking and hook breath is between **+9.1 and +13.8**.
  - The 80 ms numbers (v4's measure) are lower, +2.7…+12.9, because the breaths are shorter than the window.
  - The dark and logo hits are the clip's soft low thumps, −10 dB in the clip itself, and they sit in the music.
- **Music duck under the huss:** −6…−8 dB at the breath, back above −1 dB after 0.19–0.32 s. The hook triplet's is 0.6 s
  (three breaths). There is none under the voice, where the huss is already 6 dB down.
- **The music is one continuous read:** each 0.5 s window of v5-final was cross-correlated with the track, searching ±0.5 s. Every
  window's best lag is −1 ms, so there are no cuts or loops.
- **Voice:** +6.4 dB over the bed during its words (v4 +8.0, v3 +7.7). This is lower because the CTA huss is back under it, as in v3.
- **Picture:** v5 vs. v4 over all 470 frames, min PSNR 55.8 dB (encoder noise). v5 vs. v3 differs only at 1.1–2.2 (the orbit
  turn) and 10.17–11.57 (the chip). Elsewhere it's ≈ 45 dB encoder noise up to the 4.23 keyframe, then identical.
- Final −14.0 LUFS, −1.8 dBTP (Telegram −14.1 / −1.9).

**Not verified (measured, not heard):**
- Whether the music duck under each breath pumps. It's −8 dB for ~0.2 s on every booking tap, 0.4–0.8 s apart.
  - It's one number: `music.hussDuck.max`. Set it to 0 and the music doesn't move at all, but then most breaths are only +1…+7 dB
    over the song at the hit.
- Whether the dry clip breaths sit naturally on the reverbed song (the same question as v4, now with the clip's own sound).
- Whether the bed snippet in each segment can be heard starting and stopping. It's the 20 ms before each onset and the end of
  each tail, at the bed's −16…−19 dB, with 8 ms fades, under the music.
- The CTA huss is back under the voice, as in v3. "Frizer" starts on T3's first breath, and the voice now leads the bed by only
  +6.4 dB.
- Vesna's Bosnian (as v3/v4).

**Weakest point:** the duck. It's the only thing in v5 that isn't v3 or v4, and it's the trade that lets the raw huss sit +9…+14 dB
on top of a −14 LUFS song without a limiter. If it pumps, the fix is lower `max` (or 0) and accept a quieter huss. The huss level
itself shouldn't go up: its peaks are already at the master's ceiling.

**Edit points:**
- **Huss:** `config.js huss`.
  - `segs` holds the source ranges, placed by beat.
  - `gain` is one dB for all.
  - `vo` is the CTA triplets under the voice.
  - `fade` is the cut edges.
- **Music:** `config.js music`.
  - `hussDuck` (`margin`, `max`, `above`, `att`, `rel`).
  - `gain`, `vo`.

**Rebuild:** `node tools/build.mjs && npm run check && npm run render -- -o renders/vN.mp4 && node tools/final.mjs renders/vN.mp4`
(add `node tools/capture-screens.mjs` only when the screen cues change), then the Telegram re-encode.

## Round 4 · 2026-12-02 · renders/v4.mp4

**Your notes on v3** (verbatim):
"why is the mp3 in background still this one i left u the mp3 file u need to use, this one you put is repeating constantly sounds bad,
use the new one, and apply the huss huss sound where needed"

**Your notes on v4:** see round 5.

**Built:** `renders/v4.mp4` → `renders/v4-final.mp4` (−14.1 LUFS, −1.8 dBTP) + `renders/v4-telegram.mp4` (1080 × 1920, SAR 1, yuv420p,
faststart, AAC 192k; −14.1 LUFS, −1.5 dBTP). 15.65 s, same as v3. v1–v3 renders untouched.

**What changed:**
- **The background is only `source/music.mp3`.** v3 still played trend.mp3 re-edited into 33 pieces, with its bed looped between
  the huss, and the music 10 dB under it. All of that is gone. The music is one continuous read of the track, no cuts and no loops,
  at its own level. It ducks −8 dB under the CTA voice and −5 dB for ~0.12 s on each huss, and fades over the last 1.3 s.
  `config.js arr` still exists, but only as the map that puts the picture on the beats. No audio comes from it.
- **Music start moved from track 0.27 s to 2.193 s** (2 beats later). At 0.27 the track's own fade-in kept the hook 20–35 dB under
  the song, so the first second was effectively silent. At 2.193 the music is ≈ −3 dB at frame 0 and full by 0.5 s. The beat grid
  is unchanged: music beats still land on the dark hit (8.69) and the logo hit (12.54). The song's 1 s break falls at 4.6–5.6, and
  its drop lands at 5.81, on booking 2's Emir tap.
- **Huss as one-shots.** `tools/huss.mjs` cuts six breaths out of trend.mp3 into `assets/sfx/huss/huss-1…6.wav`:
  - clip seconds 0.61 / 0.825 / 1.01 (the hook triplet), 2.265, 3.69 and 4.965;
  - each runs from onset to end of decay (60–160 ms), high-passed at 110 Hz;
  - each is gated on its own envelope against the clip's bed level, then gets a 4 ms fade-in and 25 ms fade-out;
  - between hits there is digital silence.

  In the mix, each shot runs through a fast compressor, then gets its own dB offset and a 0.96–1.03 rate (a slight pitch shift),
  so repeats don't sound cloned. Each sits on the same beat it was on in v1–v3, so the picture didn't move. Placement:
  - hook 0.61 / 0.825 / 1.01 (#1 #2 #3, the clip's own triplet)
  - booking 1: Zakaži 2.675 (#4) · Haris 3.505 (#5) · Dalje 4.14 (#6)
  - booking 2: Zakaži 5.12 (#2) · Emir 5.745 (#4) · Dalje 6.145 (#1)
  - booking 3: Zakaži 7.085 (#5) · Mirza 7.475 (#3) · Dalje 7.825 (#6)
  - dark + comment pill 8.685 (#1), in the gap before "Napiši"
  - logo hit 12.539 (#5), after the voice

  None sit on the CTA punches under the voice (FRIZER typed 9.26, sent 9.50, big FRIZER 9.64, pulse 11.05 …). Each falls inside a
  word ("frizer", "u komentar", "besplatno"), and a breath there would mask it. The v3 accent (4.64, booking 1's row pass) and the
  clip's bass thump on the dark hit are dropped.
- **CTA voice:** the same edge-tts stand-in (Vesna +18 %), now set against the music (music LUFS + 1 dB).
- **Chip on "i dobij"** (cheap fix): the yellow chip now rises at 10.17 on "i dobij", where it used to rise at 11.04 on
  "besplatno". It pulses on "besplatno" (11.05), and the stream stays at 11.19. The 1.3 s after the big FRIZER is no longer static.
- **Mid-orbit phone** (cheap fix): his wrist now starts turning the phone to the lens at the orbit's start instead of 0.3 s in. It
  turns further while the camera is beside him (`rig.orbitTurn` 0.3, easing back to v3's 0.35 by the POV), so the screen never
  goes edge-on (~1.4 s). It still reads sideways at 1.3–1.5 and is upright by 1.6. Nothing before 1.0 s uses it, so the hook pose
  is v3's (v1's).

**Measured:**
- `npm run check`: **0 errors**. 1 warning: the typed "FR" is on screen 0.33 s (as v3; the fast typing is the point).
- **Music is one continuous read:** each 0.5 s window of v4-final was cross-correlated with the track, searching ±0.5 s of lag.
  Every window's best lag is −1 ms (the AAC offset), so there are no jumps, cuts or loops. Correlation is 0.82–1.00 where the
  music is alone, and 0.33–0.65 under the voice and huss.
- **No repeats:** the film's own self-similarity (any 0.5 s window vs. any other ≥ 0.6 s away) peaks at 0.52, against 0.54 for
  the track itself over the same span. v3's loops would score near 1.
- **No clip bed:** the huss stem is digital silence outside its one-shots, and no other trend.mp3 audio is in the build. (A
  correlation search for the trend bed gives 0.52, but the music stem alone also gives 0.54, so that number is chance-level and
  proves nothing.)
- **Music RMS has no gap:** the quietest 100 ms of the music stem is −28.7 dB at 5.15 s. That's the song's own break, not a
  drop-out. The quietest 100 ms of the whole mix is −26.6 dB at 5.20.
- **Huss over music:** measured after the master and limiter, over 80 ms around each peak (huss = mix − music energy):

  | hit | dB | hit | dB | hit | dB | hit | dB |
  |---|---|---|---|---|---|---|---|
  | t1 | +9.1 | t2 | +6.7 | t3 | +6.5 | b1 Zakaži | +6.4 |
  | b1 Haris | +8.7 | b1 Dalje | +9.0 | b2 Zakaži | +11.8 | b2 Emir | +9.1 |
  | b2 Dalje | +10.2 | b3 Zakaži | +7.9 | b3 Mirza | +7.6 | b3 Dalje | +7.2 |
  | dark | +6.7 | logo | +6.6 | | | | |

  **Min +6.4 dB, every hit ≥ 6.** Without the compressor, the master limiter took ~3 dB off each huss: a mastered song at
  −14 LUFS leaves no headroom for raw transients.
- **Voice:** +8.0 dB over the bed during its words (8.86–11.52; v3 +7.7). No huss under it.
- **Frame diff v3 → v4 (all 470 frames):** content changes only at 1.10–2.20 (the orbit) and 10.17–11.57 (the chip). 0.03–4.23
  shows a uniform 0.4/255 difference: encoder noise up to the next keyframe (checked at 0.5 s, ×20 amplified: noise with no
  edges; the pose is identical). v4: **no A-B-A one-frame flashes**. The orbit's frame steps rise and fall smoothly (peak at
  1.57, as in v3).
- Final −14.1 LUFS, −1.8 dBTP (Telegram −14.1 / −1.5).

**Not verified (measured, not heard):**
- Whether the huss one-shots sound natural on top of a slowed, reverbed song, or like pasted samples. They're 60–160 ms dry
  breaths on a wet track.
- Whether the 0.96–1.03 rate changes are audible as pitch.
- Whether the compressed huss loses its bite.
- Whether the −5 dB music dip on each huss pumps audibly in the bookings, where hits are 0.4 s apart.
- Whether the 2.193 start feels right musically. The song starts mid-phrase, the break at 4.6–5.6 makes the music thin out
  between booking 1 and booking 2, and the drop lands on Emir.
- Vesna's Bosnian (as v3).
- The CTA has no huss: whether you want breaths on the punches even under the voice.

**Weakest points:**
1. The huss are short, dry, gated breaths over a reverbed song. They may read as "added SFX" rather than his breathing. A touch of
   the song's room (a short reverb send) could glue them in.
2. The song's break (film 4.6–5.6) thins the music right after booking 1 lands.
3. The orbit at 1.2–1.5: the phone now faces us (good), but the screen is sideways and the forearm is long in the foreground at
   ~1.5 (the camera path itself is unchanged).
4. The POV hand, as in v3.

**Edit points:**
- music → `config.js music` (`start`: keep 0.27 + n × 0.9615 to keep the beat grid; `gain`, `huss` dip, `vo` duck)
- huss → `config.js huss` (`shots` to re-cut and then `node tools/huss.mjs`; `place` = [beat, index, shot, dB, rate]; `gain`, `fx`)
- chip / pulse → `config.js cues` (`ctaChip`, `ctaPulse` from `Z.voFilm`)
- orbit turn → `config.js rig.orbitTurn` (default 0.3)

**Rebuild:** `node tools/huss.mjs` (only when `huss.shots` change) `&& node tools/build.mjs && node tools/capture-screens.mjs && npm run check && npm run render -- -o renders/vN.mp4 && node tools/final.mjs renders/vN.mp4`, then the Telegram re-encode.

## Round 3 · 2026-12-02 · renders/v3.mp4

**Your notes on v2** (verbatim):
"[`source/music.mp3`] this is the background music, the huss you got nicely, starts from 0 and then you can do whatever until the end.
Fix the hand on first frame in this version, in the v1 video it was perfect. U can do 2."

**Your notes on v3:**
-

**Built:** `renders/v3.mp4` → `renders/v3-final.mp4` (−14.0 LUFS, −1.1 dBTP) + `renders/v3-telegram.mp4` (1080 × 1920, SAR 1, yuv420p,
faststart, AAC 192k; −14.0 LUFS, −1.2 dBTP). **15.65 s** (v2 14.69). Stills: `snaps/v3/` (contact.jpg = 37 beats in time order).
v1 / v2 renders untouched; the stale `snaps/v2/` is deleted (`snaps/v2-final/` kept).

**What changed:**
- **Music bed** (note 1): `source/music.mp3` under the whole film, one continuous read from **track 0.27 s** (≈ your "from 0": the
  track's first ~2.5 s are its own fade-in from silence, so the huss carries the hook and the music swells in under the orbit) to the
  end, faded with the clip over the last 1.3 s. The track is **62.4 BPM** (beat 0.9615 s, first beat at 0.31 s; the slowed kick,
  124.8 double-time). The 0.27 s start puts a music beat on the dark hit (8.69) and the logo hit is moved to land 4 beats later
  (12.54). Bookings stay on the huss. Mix: music −10 dB vs. the clip, −3 dB dips on every huss/hit, −9 dB under the voice.
- **Hook hand = v1** (note 2): v2's change was the wrist turning the phone a third toward the lens (`hookTurn 0.32`); it's back to 0, so
  the phone faces his eyes as in v1. The wide shot also gets v1's finger thickness (r 8.4 mm), thumb (Ø 22/20/18 mm) and skin tone
  (0xa8714c; v2's paler 0x9e7560 read lavender-white in the phone light). All three ease to the v2 hand over the orbit (same capsules
  thickened across their axis, no geometry swap → no pop). Frame 0 and 0.82 vs. `snaps/v1/` match by eye (crop compared side by side).
- **CTA voice** (note 3, "U can do 2"): "Napiši frizer u komentar, i dobij aplikaciju besplatno!" **— an edge-tts stand-in
  (bs-BA-VesnaNeural), not Katie.** The repo key is refused for TTS: ElevenLabs answers HTTP 401 `missing_permissions:
  text_to_speech` (Scribe still works). Three stand-in takes in `snimak/tts/` (rate +0 / +10 / +18 %: 3.20 / 2.91 / 2.72 s of speech).
  Used **+18 %**: the only one inside the 2.6–2.9 s window and the only one Scribe hears as "frizer **u** komentar" (the slower two
  run it together as "frizeru", which reads as "to the barber"). The CTA is re-timed on it: T3 and T4 are pulled apart so "frizer"
  starts on T3's first huss (FRIZER typed, 9.24), the big FRIZER slams in on "komentar" (9.64), the chip lands on "besplatno" (11.04).
  The ElevenLabs path is ready: `TTS-PROMPTS.md` + `tools/tts-eleven.mjs` (`[excited] Napiši frizer u komentar... [joyful] i dobij
  aplikaciju besplatno!`, Katie `m4hBEimiy2ffkQ0hHMVD`, `eleven_v3`); then `node tools/transcribe.mjs`, point `config.js vo` at it, rebuild.
- **POV hand** (v2 leftover): the camera ends further out to his right (`rig.pov.sh [-0.56, 0.46, -0.36]`) on a tighter lens (fov 11°,
  was 13.5°), aimed near the phone's centre: the phone is ~55 % of the frame width and more upright; the forearm no longer comes at the
  lens. The palm is 12 % narrower, the right forearm Ø 8 → 6.6 cm, the thumb Ø 14.8/14.2/13.6 mm (was 16.6/16/15.4), and the hand +
  forearm skin is 36 % darker in the POV (the screen lights his face, not the back of his hand), so the phone is the brightest thing.
- **Pass over Mirza** (v2 leftover): booking 3's sheet rises in 0.16 s (was 0.195) and a 0.18 s white pass runs over Mirza 7.26–7.44,
  before the 7.47 tap.
- **Over-the-shoulder read:** not improved. Every placement that shows his shoulder or cheek puts his head over the phone (2 tried);
  the tighter lens is for readability, so the shoulder is now only a dark soft edge.

**Measured:**
- `npm run check`: **0 errors**. Warnings (as v2): FRIZER's layered 3D shadow contrast (house CTA look), the typed "FR" on screen 0.33 s
  (the fast typing is the point).
- Mix (`tools/build.mjs`, RMS): music vs. clip over the film −8.3 dB; **huss over music at every huss/hit: min +8.5 dB, median +15.3 dB**
  (120 ms windows). **Voice vs. bed over its words (8.86–11.52): +7.7 dB** (voice −16.1, clip −24.2, music −35.0 dB). Music stem: no
  drop-out (quietest 100 ms window between 1.0 s and the end fade is the −9 dB voice duck at 9.25).
- Beats vs. measured 5 ms peaks of the clip: every beat 0–35 ms before its peak (on the onset). Voice words: "frizer" 9.26 vs. T3 huss
  9.255; "besplatno" 11.05 vs. T4 huss 11.035. Music beat vs. the dark hit −8 ms, vs. the logo hit −1 ms.
- Frame diff over all 470 frames: **no A-B-A one-frame flashes**; the largest steps are the orbit (1.47–1.73), checked frame by frame
  at 0.1 s: continuous, no pop from the hand/skin blend.
- Final −14.0 LUFS, TP −1.1 dBTP (Telegram −14.0 / −1.2). Tail −41 dB mean over the last 0.1 s.

**Not verified (measured, not heard):** whether the music's key/tempo sits well against the huss (it's a slowed song under a breathing
clip); whether −10 dB is too quiet or too loud for your taste (one number: `config.js music.gain`); Vesna's Bosnian stress on
"aplikaciju" / "besplatno" (Scribe transcribes every word right, that's all I know); whether the 1.3 s between the big FRIZER and the
chip feels empty while she says "i dobij aplikaciju"; the CTA's T3/T4 now sit further apart (bed 0.995 s between them) under the voice.

**Copyright:** `source/music.mp3` is a commercial song baked into the mix (your choice, as the Daytona clip in ovako-zaradjujes).
Platforms can mute the audio or claim the video; the huss clip has the same risk. A clean alternative is to post without baked music
and add the song from the platform's own library.

**Weakest shot:** the POV hand is smaller and darker but still a low-poly hand at 1 m on a long lens: the four fingertip pads on the
left edge read as a stack of balls. Second: during the orbit (1.4–1.5) his face goes pale in the phone light and the camera passes
close over his head (as in v1/v2). Third: the thumb arrives over Mirza's row while its pass runs (booking 3 is fast).

**Edit points:** music → `config.js music` (`start`, `gain`, `huss`, `vo`) · voice → `config.js vo` (`file`, `words`, `anchor`, `lead`,
`clipDuck`) · CTA gaps → `config.js arr.pieces` (the three beds after the hit) · hook pose → `config.js rig` (`hookTurn`, `hookFinger`,
`hookThumb`, `hookSkin`) · POV → `rig.pov` (`sh`, `fov`, `look`), `rig.povShrink`, `rig.povDark`, `rig.thumbR`.

**Rebuild:** `node tools/build.mjs && node tools/capture-screens.mjs && npm run check && npm run render -- -o renders/vN.mp4 && node tools/final.mjs renders/vN.mp4`
(capture only when the screen cues or `lib/phones.js` change), then the Telegram re-encode.

## Round 2 · 2026-12-02 · renders/v2.mp4

**Your notes on v1** (verbatim):
1. "I would like it a bit stretched out so the booking is understandable a bit more, like what and for who is it doing, if possible with the sound we have."
2. "At 0:07, after the video, just put again in this fast tempo a 'pošalji frizer u komentar, dobij aplikaciju besplatno', something like this, just so we have some CTA for everything."

**Your notes on v2:** see round 3.

**Built:** `renders/v2.mp4` → `renders/v2-final.mp4` (−14.2 LUFS, −1.1 dBTP) + `renders/v2-telegram.mp4` (1080 × 1920, SAR 1, yuv420p,
faststart, AAC 192k). **14.69 s** (was 8.0). Stills: `snaps/v2-final/` (contact.jpg = 32 beats in time order). v1 files untouched.

**What changed:**
- **Bookings stretched, only with trend.mp3** (note 1): the clip is re-edited from its own pieces (`config.js arr`, `arrange()`):
  each triplet is split between its huss with stretches of the clip's own no-huss bed in between (bed A 4.20–4.72 / B 3.26–3.64),
  equal-power 40 ms crossfades at all 32 seams. Booking 1 ≈ 2.45 s (Zakaži 2.67 → Haris 3.50 → Dalje 4.14 → row 4.25 → pass 4.55),
  booking 2 ≈ 1.95 s, booking 3 ≈ 1.6 s, so it still speeds up. Taps stay on the huss onsets. A 0.45 s bed before booking 1 lets the
  POV settle on Raspored.
- **What / for whom / result:** a white pass over the 16:00 "Slobodno · 30 min" row (2.32), a visible cream press state on "Zakaži",
  the sheet rises slower (0.26 s on booking 1), a white pass over **Haris** (and Emir) in "Nedavni klijenti" *before* the tap (on the
  dark row; on the selected cream row a white pass would be invisible), then he is selected (cream row + check), "Dalje", the booked
  row staggers in, the count changes, a white pass over the row. The thumb now waits at rest between taps and comes in ~0.26 s before
  each one, so it doesn't hang over the sheet while you read.
- **Fast FRIZER CTA** (note 2), house comment look (`lib/cta.js` gained `fast: true` + `kicker: false`): on the 5.61 hit the dark
  comes down and the comment pill pops up → FRIZER typed in one burst (huss 1) → sent (huss 2) → big 3D FRIZER with "Napiši" /
  "u komentar" (huss 3) → yellow chip **"i dobij aplikaciju besplatno"** (huss 4) → sender pills (huss 5) → chip pulse (huss 6) →
  the hit again → logo draw. Under it: T3 + its bed + T4 reused, then the hit, then the looped bed fading out.
  Copy: "Napiši" (house wording) instead of "Pošalji"; the owner's "dobij aplikaciju besplatno" is the chip (a separate "besplatno za
  tvoj salon" chip would say "besplatno" twice).
- **POV hand:** fingers Ø ≈ 12 mm (was 17), an even taper (no rings), the pads end at the frame instead of 4.5 mm over the glass (the
  time column is clear now); thumb Ø 16.6 / 16 / 15.4 mm (was 22 / 20 / 18), smoother, an oval nail instead of a box.
- **Over his shoulder:** the camera now ends behind and above his right shoulder on a long lens (≈ 1.15 m from the phone, fov 13.5°,
  stronger depth of field): his head is a soft shape at top left, his shoulder/tee at bottom left, his forearm from the right. Beyond the
  phone: the shop's second barber chair (empty) on a rug + a shop-front wall (window, door, two lamps) behind the hook camera.
- **Skin / gold:** skin base less saturated (0x9e7560), the gold phone/key/fill lights near-white-warm, the gold goes to the room
  (sconce 4.4, the front lamps + their light). The flood's gold ring (a 2-frame halo round the phone at each light step, also in v1)
  is removed, and the flood eases in.
- **Hook phone:** his wrist turns the phone a third of the way toward the lens in the wide shot (screen glowing to us), easing back
  to him as the orbit starts.

**Measured:**
- `npm run check`: **0 errors**. Warnings kept: TikTok's stricter top band vs the caption (as v1), FRIZER's layered 3D shadow contrast
  (house CTA look), "Dodaj komentar…" up 0.30 s and the typed "F" 0.37 s (the fast-tempo typing is the point). Chip and chairo.app
  read-time warnings fixed by lengthening the beds (chip 1.35 s, chairo.app 2.07 s).
- Beats vs. measured 5 ms peaks of the arranged mix: every listed beat 0–40 ms before its peak (= on the onset; ≤ 1 frame).
- Seams (dip = crossfade window vs. the quieter neighbour, 40 ms windows; worst **−1.9 dB** at 8.94, into the CTA piece; largest sample
  step at a seam **0.86×** the mix's own 99.9th-percentile step → no clicks): 2.16 (-0.2 dB) · 2.61 (0.0 dB) · 2.81 (0.0 dB) · 3.12 (0.0 dB) · 3.43 (0.0 dB) · 3.57 (0.0 dB) · 3.81 (0.0 dB) · 4.05 (0.0 dB) · 5.23 (-0.6 dB) · 5.65 (0.0 dB) · 5.80 (0.0 dB) · 6.10 (0.0 dB) · 6.75 (0.0 dB) · 6.97 (0.0 dB) · 7.13 (0.0 dB) · 7.41 (0.0 dB) · 7.56 (0.0 dB) · 7.78 (0.0 dB) · 8.18 (0.0 dB) · 8.58 (-0.4 dB) · 8.76 (-0.3 dB) · 8.94 (-1.9 dB) · 10.62 (-0.4 dB) · 11.04 (0.0 dB) · 11.47 (0.0 dB) · 11.70 (0.0 dB) · 12.12 (-0.5 dB) · 12.54 (-0.5 dB) · 12.96 (-0.4 dB) · 13.38 (-0.4 dB) · 13.80 (-1.2 dB) · 14.22 (-1.2 dB)
- Frame diff over all 441 frames: **no A-B-A one-frame flashes**. Largest steps are the orbit (1.57–1.73; looked at frame by frame:
  continuous, the camera stays clear of his head). The light-step halo (4.20) was found by this scan and removed.
- Tail: −52 dB mean in the last 35 ms (silence at the end). Final −14.2 LUFS, TP −1.1 dBTP (Telegram copy the same).

**Not verified (measured, not heard):** whether the split triplets (huss · bed · huss) *feel* natural or like a stutter — the levels are
flat across every seam, but the clip's rhythm is broken on purpose; whether the bed gaps (0.22–0.62 s, cut from the same 4.20 s spot)
sound repetitive; the 0.46 s bed loop under the logo (7 repeats); whether 1.9 dB at 8.94 is audible as a dip before the CTA triplet.

**CTA voice:** `assets/vo/cta/cta-comment.mp3` was **not used**: 4.05 s, says "…i dobij **je** besplatno" (not "aplikaciju"), and its
"frizer" lands at +0.72 s, off the huss grid; the CTA window is ~2.9 s. Option: a new ElevenLabs take "Napiši frizer u komentar i
dobij aplikaciju besplatno" at ~2.6 s, ducking the clip ~6 dB under it.

**Weakest shot:** the POV hand's **left-edge fingers**. They no longer cover the screen and are in proportion, but at 0.9 m on a long
lens they still read as a stack of four faceted pads rather than fingers. Next: fewer, flatter wrap segments and a nail or a crease on
each pad, or let the index finger sit on the back and show only three pads. Second: the over-the-shoulder read is subtle (a soft head
shape top-left, a navy shoulder bottom-left); a stronger read needs a wider lens, which makes the screen too small to read at 720p.
Also: booking 3 has no white pass over Mirza (the sheet is still rising; it's the fast one).

**Edit points:** the arrangement → `config.js arr.pieces` (bed gaps = seconds; `m` = which beats a piece carries) · cues → `config.js
cues()` · CTA copy/look → `config.js cta` (`lines`, `chip`) · CTA motion → `lib/cta.js` (`F` branches) · POV → `config.js rig.pov`
(`sh` offset from his right shoulder, `look`, `fov`, `ap`) · hand → `rig.hand` (`fingerR`, `tipIn`, `seg`) · hook turn → `rig.hookTurn` ·
light → `config.js light.gold` (`front`, `goldC`) · skin → `rig.skin`.

**Rebuild:** `node tools/build.mjs && node tools/capture-screens.mjs && npm run check && npm run render -- -o renders/vN.mp4 && node tools/final.mjs renders/vN.mp4`
(capture only when the screen cues or `lib/phones.js` change).

## Round 1 · 2026-12-02 · renders/v1.mp4 (animatic)

**Your notes** (timestamp + what you felt, in your own words; "feels slow at 0:07" is perfect):
-

**Built:**
- Files: `renders/v1.mp4` (render) · `renders/v1-final.mp4` (render + `assets/audio/mix.wav`, the delivery) ·
  `renders/v1-telegram.mp4` (re-encode: scale 1080:1920, setsar 1, yuv420p, faststart, AAC 192k). QA stills from the render: `snaps/v1/`.
- 8.00 s, 1080 × 1920, 30 fps (240 frames). One continuous camera until the dark fade, every beat on the clip's measured beats.
- **Pipeline (new for this film):** `config.js` holds the beats + `cues(B)` (no voice, so no `L.w`): every picture time comes from
  them. `tools/build.mjs` (rewritten: no voice/music) → `timing.js`, `assets/audio/mix.wav`, index duration.
  `tools/capture-screens.mjs` (from ovako-zaradjujes-b) → `assets/screens/R/` (114 frames, 2.00–5.77 s).
  `lib/phones.js`: the board's dark Raspored + "Kome zakazuješ?" sheet from `lib/dz.js` (verbatim dizajn.html markup, copied from poziv),
  Friday before-state edits done in DOM; `lib/world.js` + `lib/kit.js` (direction A's set + the ovako rig); `lib/film.js` caption + close.
- **3D:** A's set and Kenan. Left arm fixed: the armrests are raised (top 0.72 → 0.79 m) and his forearm lies along the armrest,
  elbow bent behind, hand relaxed over its front end (`config.js rig` can override `leftHand / leftPole / armrestY`).
- **Camera:** A's hook cam with a 0.5 % drift and a ≤ 1.2 % push on each triplet-1 huss (with a chest heave); 1.00–1.97 one eased
  orbit round his right side (azimuth decreasing, no roll, `camera.up` = world up throughout); push 1.00 → 1.10× (1.80–2.20) and a
  linear creep to 1.15× by 5.61. POV = 0.42 m back along his eye line + 0.17 m to his right, 0.06 m up (≥ 0.2 m from his head).
- **Phone upright without camera roll:** seen over his right shoulder the phone read ~38° rolled, so his wrist turns it upright in the lens
  (rotation about the screen normal through the wrist, ≤ 0.45 rad, eased in with the orbit) and turns the screen 35 % toward the lens.
- **Thumb:** a built thumb (metacarpal + 2-bone IK, the knuckle bends out of the glass) in the phone's space; the tip touches the target
  on each huss onset (peak − 15 ms) and lifts off to the right of the phone between bookings, so no landed row or stripe is under it.
  Targets are measured from the real screen DOM (`Phones.targets()`).
- **Screen:** row "Zakaži" press → sheet up 0.18 s → the name row takes the selection (from the board's Dino) → "Dalje" press → sheet
  down 0.16 s → free row fades under the sheet → booked row staggers in (card + time → avatar → name → service · do → price, 0.04 s apart,
  0 → 100 %) → count crossfades → thin white pass over the row (3.12 / 4.30 / 5.28). No "Slobodno" left after 5.30.
- **Light:** cold → gold in three eased 0.4 s steps on the landings (hemi, key, sconce + its shade, window, gold fill, phone light);
  the grade of each step spreads out of the phone (the ovako flood). Bloom off.
- **Close:** `lib/cta.js` gained `mode: "brand"` (vo → [], cues from `start` only, mount = ground + brand, no `.cc-line` when
  `closeLines: []`, animate = ground fade + the existing stroke draw). Dark 5.61–6.04, chair from 5.99, "Chairo" 6.39, chairo.app 6.99,
  held to 8.00. Not yet ported to `_template/lib/cta.js` (SPEC: only if the owner likes it).

**Measured:**
- `npm run check`: 0 errors. 3 warnings: caption top edge vs TikTok's stricter band (SPEC box y 215–390 is inside the house 192 px rule,
  marked `data-layout-allow-safe-zone`); "Chairo" 1.54 s and chairo.app 0.93 s are under the CLI's 2 s closing-line hold (the owner's
  8 s length; a longer hold = loop the bed longer).
- Frame diff over all 240 frames: no A-B-A one-frame flashes (frame vs. both neighbours vs. the frame two apart). Largest steps are the
  orbit (1.57–1.77) and the sheet slides (2.80, 4.17, 5.20): motion, checked by eye frame by frame for booking 1 (staggered landing,
  no full-opacity row first) and the dark dissolve (5.53–6.13: clean, no leftover frame).
- Beats: config beats vs. the build's own 5 ms RMS peaks agree within 25 ms (≤ 1 frame). Taps touch at peak − 15 ms.
- Mix: clip −15.9 LUFS integrated over 8 s → **−14.1 LUFS, true peak −1.1 dBTP** (v1-final and the Telegram copy measured the same).
  The clip's huss peaks needed ~2.4 dB gain → a soft limiter (alimiter, ~−1.6 dBFS ceiling) holds the peaks.
- Logo bed loop (4.20–4.72 × 6 from 5.70, 40 ms equal-power seams at 6.18 / 6.66 / 7.14 / 7.62): level at each seam within 0.5 dB of
  its neighbours (40 ms windows; linear crossfades gave a −2 dB dip, reverted); no click (largest sample step at a seam is below the
  bed's own). Last 20 ms −56 dB (silence at 8.00).

**Not verified (measured, not heard):** the loop under the logo may still sound like a stutter (a 0.48 s repeat of a breathy bed);
the limiter on the huss peaks (−2 dB on the loudest) may soften the hits; whether the clip's onsets *feel* on the taps.

**Weakest shot:** the POV (2.2–5.6). It reads as "a hand holding a phone over a checkered floor": his shoulder is not in frame
(SPEC wants its edge), so the over-the-shoulder idea is lost, and the four fingertips on the left edge are large round blobs that
cover the time column (13:00 / 16:00 / 17:00 labels half hidden). Next: lower the POV and pull it ~5 cm further right so his
shoulder and cheek edge enter frame left/bottom, shrink and flatten the fingertip capsules and set them lower on the edge (below the rows).
Also: the gold skin is still saturated orange (5.45); "6 termina · 100 KM" finishes ~0.18 s after QA's 2.95; the thumb's nail is a plain box.

**Edit points:** beats → `config.js beats` (taps follow) · tap lead → `tapLead` · every cue → `config.js cues` · copy/rows →
`config.js raspored` · light levels → `config.js light` · POV / armrest / left arm → `config.js rig` (`pov: { D, lat, fov }`,
`armrestY`, `leftHand`, `leftPole`) · loop → `config.js loop` (`curve` for the seams) · screens → `lib/phones.js`, then
`node tools/capture-screens.mjs` · thumb rest → `lib/world.js REST`.

**Rebuild:** `node tools/build.mjs && node tools/capture-screens.mjs && npm run check && npm run render -- -o renders/vN.mp4 && node tools/final.mjs renders/vN.mp4`
