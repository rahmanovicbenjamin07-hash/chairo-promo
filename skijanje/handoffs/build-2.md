# Skijanje — handoff build-2 (v1 done, v2 NOT started)

Written by the build-1 agent at the end of its context budget, right after the user's v2 notes arrived. Nothing for v2 has been
changed yet: the folder is exactly v1 (`renders/v1.mp4`, `renders/v1-final.mp4`, `video/Skijanje.mp4`). Keep the v1 files.

## State of v1 (done)
- 38.6 s, check 0 errors, mix −14.1 LUFS / −1.7 dBTP. REVIEW.md round 1 has measurements + gotchas. Stills of the render: `snaps/v1/`.
- Files: `config.js` (vo, cues, sfx, buzzGain, snowSfx, web copy), `lib/pov.js` (canvas POV renderer + `POV.state(t, c)` camera model),
  `lib/drop.js` (snow bed, crack SVG, café bokeh, falling flakes), `lib/film.js` (timeline), `index.html` (fresh class names),
  `tools/build.mjs` (synth music block "music (skijanje)", wind = sea synth driven by `cues.windV`, ducked under voice
  `sea.voDuckDb`, snow sfx synth, per-ting `config.buzzGain`).
- QA tools (fast, use these instead of `hyperframes snapshot`, which is slow/flaky here):
  `tools/qa-snap.sh "0,5,12.4" <dir>` then `tools/qa-sheet.sh <dir> <sheet.jpg> 8 0 5 12.4` (ffmpeg contact sheet; ignore
  the Fontconfig noise). Render: `npm run render -- -o renders/v2.mp4` (~2 min) → `node tools/final.mjs renders/v2.mp4`.
  `npm run check` takes ~5 min: run it in the background, write output to a file.

## Gotchas (all bit us in v1)
- NEVER use `ctx.filter = "blur()"` per draw in the per-frame canvas path: seeks took minutes. Use ghost copies (`ghosts()` in pov.js).
- `pr()` barrel bend is clamped (`Math.min(2.56, …)`); keep it, or off-screen points fold back across the frame.
- Fence nets are clipped at the near plane (not clamped). Anything new drawn from world points near the camera needs the same.
- Zero-length `fromTo` tweens do NOT revert on backwards seeks → scene visibility must use `tl.set` (the `show/hide` helpers do).
- In puppeteer `evaluate`, never return the GSAP timeline (`seek()` returns it → hang); return a number.
- build.mjs keeps only numbers / number arrays in cues. impact-bass-1 ≤ 0.15. Digit reels: whole-second `tl.set`s only.
- Leftover headless Chromes slow everything: kill only processes whose command line has `--headless` (PowerShell CIM filter).

## v2 brief (the user's notes, via the coordinator) and how to do each
1. **Colours — cleaner, richer night grade, no flashy gradients / milky haze.**
   pov.js: `makeBG` (sky gradient → near-flat deep navy/ink `#070C1C`→`#0E1A36`, drop the moon-glow size, mountains: flat
   fills + one crisp rim, no haze band), `drawGround` (crisp white-blue snow with real contrast: near `#DCE6F5`, far `#6F82AA`,
   no 4-stop gradient), remove/lighten the full-frame haze; masts' cones subtler; skis: flatter fills (drop the sheen gradient);
   `#lensvig` lighter. drop.js snow bed: less blobby gradients. Café bokeh → festive bokeh (see 5). App screens untouched.
2. **The run: STRAIGHT, no carving; crash into a TREE.**
   config.js cues: delete windows W1/W2 (keep `cvT0…` lists but only the replay window, or none) → `pov.js pathX` = straight
   with a gentle drift (e.g. 0.6 m sine over 6 s) + bob/shake; `c.turns` empty for the run (no carve sfx). Three single tings
   (cards[0..2], one at a time: ting1/ting2/ting3 from v03 words), then the storm. Crash: replace the fence veer
   (`pathX` `13.0 * u^2.1`, `s.crashPine`) with a big pine placed dead ahead at `[camX(crash), zAt(crash)+~2]` (it is already
   drawn via `s.crashPine` → `drawPine(…, 9, 999)`); make it fill the frame just before impact (larger h ~12, ghosts off), keep
   the camera straight (small veer only, yaw ≈ 0). At impact: branch/snow burst (white blobs + dark needle shards) then the
   existing tumble/white-out. Snapshot for the cracked phone (`POV.snapshot(c.cross + 0.14…)`) should then show the pine.
   Also update the frozen phone (drop.js) to keep working. Replay stays a clean straight run + hockey-stop spray.
3. **Line:** v05 say "Ne dozvoli da ti se ovo desi. Koristi Čero." cap "… Koristi Chairo." `Z.headline = ["Ne dozvoli da ti", "se ovo desi."]`
   (or ["Ne dozvoli", "da ti se ovo desi."]; check width ≤ 1000 px at 92 px/800). Cues: `cap2` word, `brandIn = L.w("v05","Koristi")`,
   `wordIn = L.w("v05","Čero")`.
4. **App part → the Chairo MOBILE APP booking** (not the web page): client's phone: pick barber → day → time → Zakaži →
   "Zakazano". Sources: `_template/lib/screens.js` (Screens.flow / Screens.done, reads window.CHAIRO), the zakazivanje/ film,
   kako-radi/lib/film.js + kako-radi/lib/dz.js (it has the in-app flow "Kod koga ćeš?", drums, Zakazano with DZ ids) and
   `dizajn.html`. App truth (README §6): Zakazano shows service, price KM, Dan / Vrijeme / Plaćanje "U salonu", Gdje,
   "Dodaj u kalendar", "Gotovo". v06 → e.g. "Klijenti sami zakažu termin u aplikaciji." Remove the `.wpage` web code +
   `Z.web` + `c.w*` cues; new cues `aBarber/aDay/aTime/aZakazi/aDone` from v06 words, taps sfx on them, chime on done.
   Scene 8 Raspored: its date strip/header comes from `lib/dz.js` (njujork's extract: "Ponedjeljak, 5. oktobar", Pon 5…Sub 10)
   → change the visible strings in film.js after insertion (like kako-radi does `e.textContent = …`) to December, matching
   the booked day (e.g. Petak, 4. decembar; strip Pon 30 … or Uto 1…Sub 5).
5. **Christmas everywhere:** string lights (small warm/coloured dots that twinkle, seeded) on pines and masts, a big decorated
   lit Christmas tree by the piste (one world object: tall pine + ornaments + star glow, placed ~60 m ahead on the left so it is
   seen in the hook and passed), fairy lights/garland on the fence top rope, chalets with wreaths in the valley bg, optional
   banner arch over the piste (world object across X, text-free or a simple light garland — NO text labels: no-captions rule),
   sparkles. Music: add sleigh bells (16th jingle: band-passed noise bursts ~6–9 kHz with fast decay, shaken pattern) + a
   bell-like melody (sine + 2.76/5.4 partials, quick decay) over the chords in build.mjs's music block. App-scene backgrounds:
   festive bokeh (red/green/gold). End card: subtle sparkle (a few twinkling dots), keep it clean.
6. **SFX −6 dB overall:** in config.js halve every `sfx`/`sfxLists` volume (×0.5), `buzzSfx` 0.34→0.17 (keep buzzGain shape),
   `snowSfx` carve/crunch/brake ×0.5, wind `sea.volume` 0.26→0.13; in build.mjs the replay riser + accent are music (leave).
   Crash: thud 0.9→0.45, impact-bass ≤ 0.08, keep the crunch for weight. Re-measure `levels.json` (voice over FX ≥ +8 dB target).

Then: update `storyboard.md` (straight run, 3 tings + storm, tree crash, new line, in-app booking, Christmas) and REVIEW.md
round 2; build → check (0 errors) → qa-snap ~30 frames of the RENDER (ffmpeg -ss from renders/v2-final.mp4) → render
`renders/v2.mp4` → `node tools/final.mjs renders/v2.mp4` → copy to `video/Skijanje v2.mp4`.
