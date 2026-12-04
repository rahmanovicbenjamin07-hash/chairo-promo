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

## Round 3 (v3, 2026-11-30) — new story: "Zamisli…" at the top of Jahorina, the meme echo, the forest crash

**Changed:**
1. **Script** (edge-tts Goran stand-in): v01 "Zamisli: skijaš na vrhu Jahorine." · v02 "Snimaš svoj spust…" · v03 "I odjednom: poruka. Pa još
   jedna. I još jedna." · v04 "Izgubiš kontrolu…" · v05–v09 unchanged. `maxLength` 44 → 50.
2. **The meme = the user's REAL clip** (`assets/sfx/meme-basamake.wav`, −18 LUFS, speech 0.25–3.05 s, "…ne u basamake, medo je tamo, medooo!";
   no TTS). New `vo` line type in `build.mjs`: `clip` + `from/to` + `echo: [[offset, dB, pan, ffmpeg af], …]` + `duckPrev`. Three overlapping
   plays at +0 / +0.85 / +1.7 s: (1) −6.5 dB, pan L, highpass 320 + lowpass 2.6 k + a 4-tap `aecho` (distant, reverberant); (2) −3.5 dB,
   pan R, a lighter echo; (3) +1 dB, centre, dry. Each earlier play drops 9 dB as the next one enters, so the last one is clear. The line
   is levelled like any voice line (−19 LUFS) and counts as voice for the music ducking + the wind's voice duck. No subtitles.
3. **Summit** (`pov.js makeSummit / drawSummit`): a separate panorama bitmap (low far ranges, the valley's town-light carpet with coloured
   Christmas lights, roads of sodium lights, our forested slopes falling away, a lit piste winding down) + a world-space plateau with a crisp
   lip 2.8 m ahead, the lift's top station (gable, warm windows, wreath, eave lights, floodlight, the bullwheel canopy), towers + empty chairs
   gliding down over the lip. Pan from the station (yaw −0.4) to the valley, then on "spust" the summit dissolves (0.36 s) into the piste
   under the push dip. No text anywhere.
4. **Losing control → the forest**: new cues `lookUp` (the banner stack swipes off, was `cross`), `exit`, `forestIn`; `pathX` drifts to
   x 4.5 m from ting 1, then veers hard right (yaw 0.65 × heading, a lean) out through the end of the right net (the net stops at
   `FOREST.zGap`) to x 20 m and runs straight down a corridor (small weave). A dense slim-pine forest right of the piste (`drawForestPine`:
   bare trunks at eye level, branch skirts from 2.2 m, moonlit snow on the tiers, no lights), cleared along the skier's own path
   (`corrX`) so trunks rush past both sides; the forest floor darkens, a dark vignette, bumps around the skier, shake ×(2.2…4) + jolts as
   the echo builds; speed 15 → 22 m/s. Crash = last play + 2.84 s (the tail of the dry "medooo"); the pine/burst/tumble/white-out/cracked
   phone are v2's. No bear.
5. **Sound**: the music closes down from `lookUp` (low-pass 9 k → 350 Hz, −6 dB: muffled, "in his head"), cut at the crash as before.
   A low heartbeat (`snowSfx.heart` 0.28, `cues.thumps`, 0.62 → 0.3 s apart) under the echo; one soft whoosh at the exit (0.09). All other
   SFX at the halved v2 levels.

**Measured (build):** film **44.0 s**; mix −14.0 LUFS, −1.9 dBTP (WAV); final AAC −14.1 LUFS, −1.3 dBTP. Voice over music +15.0 … +20.4
(v05 +51). Voice over FX: v01 +30, v02 +23, v03 +12.8, v04 +8.8, **meme +8.8**, v05 +14.4, v06 +16.6, v07 +21.7, v08 +18.3, v09 +30.
Meme per play (stems, LUFS): play 1 vo −25.1 / music −35.1 / fx −31.6; play 2 vo −22.9 / −35.1 / −31.7; play 3 vo −17.7 / −34.3 / −27.1:
the echo builds −25 → −23 → −18 and each play is 6–9 dB over the FX and ≥ 10 dB over the music. (First try had play 1 at −13 dB:
−31.6 vs FX −30.3, buried under the wind: raised.)
`npm run check`: **0 errors** (same warning classes as v2: phone-UI text near the bottom safe zone, drum rows mid-roll, the lying phone).

**Render:** `renders/v3.mp4` → `renders/v3-final.mp4` → `video/Skijanje v3 (Jahorina).mp4`. Stills from the final render: `snaps/v3/`
(`sheet-run.jpg`: summit ×3, the dissolve, the piste, the 3 tings, the storm, the swipe-off + veer, the forest ×6, the pine, the hit, the
tumble, the cracked phone, the freeze; `sheet-app.jpg`: headline, logo, every app step, Zakazano, Raspored Petak 4. decembar, the replay,
the end card). Work stills: `snaps/v3a`, `v3b`, `v3c`.

**Gotchas (v3):** a summit = a lip close to the camera (2.8 m: the valley shows between the horizon and the lip line; a far lip leaves a
thin strip); anything placed beyond the lip floats over the valley; a small tree/gate near the camera hid the lift (removed). Forest
pines in a grid read as an orchard from the corridor (jitter X ±0.9, Z ±0.8 helps; trunks under high branch skirts read as "forest
POV"). The banner swipe moved from `cross` to `lookUp`: the stack must leave before the off-piste rush. Bash heredocs with backticks +
`${}` choked once: put long edit scripts in a file.

**Not verified:** the sound was measured, not heard (the echo's overlap/intelligibility, the heartbeat, the muffled music). The meme clip's
word times are estimated from its envelope (pauses at 0.78, 1.18, 1.75, 2.0, 2.75 s; "medooo" ≈ 2.05–3.05), not transcribed (local
Whisper failed here). Stand-in voice is still edge-tts Goran.
**Weakest shot:** the summit → piste dissolve (4.0–4.4 s) is a visible double exposure for ~10 frames; the forest is stylised flat
vector (dark, moody, but simple); the tumble is still abstract.
