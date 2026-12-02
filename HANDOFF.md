# Handoff: Chairo promo videos

> **Update 2026-11-28 (branch `different-path`):** new films start from **`_template/`**: run `./new-video.sh <slug> "Name"`, then follow `_template/README.md` (workflow, SPEC format, revision rounds, voiceover modes, house rules). The folder IS a git repo now (Git LFS for audio/video: `brew install git-lfs && git lfs pull`). The rest of this file describes the older projects.

Paste this into a new Claude Code session opened at `/Users/admin/dev/personal/chairo-promo`, or tell it to "read HANDOFF.md".

---

You're picking up a folder of short promo videos for **Chairo**, a barber booking app (Bosnian market, all copy is in Bosnian). Every video is a separate **HyperFrames** project: HTML + GSAP rendered to MP4, 1080×1920 portrait, 30 fps, roughly 20–30 s. The folder is **not a git repo**, so make a copy before any big change (`cp -R kosa-raste kosa-raste-d` is how variants have been made so far).

## 1. Before you write anything

- Read the `/hyperframes` skill first, then `/hyperframes-core` and `/hyperframes-animation` as needed. The skills are installed locally in `.claude/skills/` (and mirrored in `.agents/skills/`, locked in `skills-lock.json`). Each project's `CLAUDE.md` (same as its `AGENTS.md`) is the stock HyperFrames one and lists the commands and the key rules.
- The CLI is pinned per project in `package.json`: `npx --yes hyperframes@0.8.185 …` (`npm run check | render | dev | publish`). Keep the pin unless asked to upgrade.
- Tools on the machine: node v24, ffmpeg/ffprobe (Homebrew). **No HeyGen account**, so `media-use resolve --type bgm` and TTS won't work. Music is synthesized in code (see §4).
- **How the user works:** before building a new video, offer **2–3 directions** (a visual style plus a music mood for each) and let them pick. They build variants side by side (`-b`, `-c` folders) instead of overwriting.

## 2. What's in the folder

| Path | What it is |
|---|---|
| `Dizajn.dc.html`, `dizajn.html` | The app's design files (~390 KB each, a single HTML page with every app screen). They're the source for app screens, colours, the logo and the **portrait illustrations** (SVG tiles with viewBox `0 0 100 120`, faceless; the user is fine with adding dot eyes, a mouth and brows). `dizajn.html` also has the **salon/barber side** (Danas, Raspored). The demo salon in them is "Brko Barber". |
| `chairo-307.html` | An earlier standalone motion prototype ("Chairo 3:07 Motion"). |
| `chairo-307/` | The first video. Uses real footage (`assets/footage/`) plus a lock screen at 03:07 and the booking flow. Has separate tools `build-music.mjs`, `build-sfx.mjs`, `build-angry-audio.mjs`, `prep-footage.mjs` (ffmpeg retime with minterpolate). Time is in **seconds**, not beats. Two renders: the main 1080×1920 sequence and a bare 1170×2532 lock screen that gets composited into footage. |
| `video2/` | "Ne mogu sad". A footage cut (irritated/angry/leaving.mp4 in the project root), then chairo-307's main sequence. `config.js` holds a `clips[]` list (trimStart / duration / rate / scale / origin). |
| `kosa-raste/` | "Kosa raste" (hair grows), direction A: a tear-off calendar, a lo-fi boom-bap bed at 100 BPM, a blackbird nesting in the hair. Has `SPEC.md` and `REVIEW.md`. **The cleanest reference to copy from.** |
| `kosa-raste-c/` | The same story as direction C: a hard cut on every beat, ground inverting on each day jump, UK garage at 128 BPM, a typewriter end card. |
| `poruke-vs-chairo/` | "Poruke vs Chairo", two phones side by side for the barber's point of view: a generic messenger (left) vs Chairo's Raspored tab (right), "ticking thriller" at 120 BPM. Three audio stems: music, fx-left, fx-right. |
| `poruke-vs-chairo-b/` | A slower variant (96 BPM, 51 beats): one phone has focus at a time and key lines are lifted out as callouts. |

Each project has `renders/*.mp4` (finished outputs), and some have `snaps/` (QA frames and contact sheets).

## 3. Project template (the beat-grid pattern used by kosa-raste and poruke-vs-chairo)

```
<project>/
  SPEC.md          creative brief, fixed format (below)
  REVIEW.md        what was built, measured, left unheard, the weakest shot, and edit points
  config.js        THE source of truth: every text, colour and time, as BEATS
  index.html       root composition; the timed clips between <!-- BEGIN:timeline --> / <!-- END:timeline --> are GENERATED
  compositions/    one sub-composition per scene (<template> + its own paused timeline) + endcard.html
  lib/iphone.js    reusable iPhone 16 Pro frame
  lib/screens.js   reusable Chairo app screens (lock, booking flow, Zakazano)
  tools/build.mjs  generator: config.js → the timeline in index.html + synthesized assets/audio/*.wav
  assets/fonts/    Plus Jakarta Sans (400–800, latin + latin-ext) and Inter, as woff2
  assets/sfx/      sound effects (CC0 / Pixabay / Kenney / synthesized)
  assets/audio/    generated music.wav (and stems)
  package.json, hyperframes.json, meta.json   (meta.json id: "chairo-<slug>")
```

**The loop:** edit `config.js`, run `node tools/build.mjs`, run `npm run check`, run `npx hyperframes snapshot --at <s>` on the QA times from SPEC.md and look at the frames, then `npm run render`.

### config.js
- Sets a global: `window.KOSA = {...}` or `window.DUEL = {...}`. Name it after the film.
- `bpm`, `beats` (film length). Every moment (`push.at`, `tap`, `snap`, `end`, …) is a **beat number**; `at(beat) = beat * 60/bpm`. Pick the BPM so a beat is a whole (or near-whole) number of frames, e.g. 100 BPM = 18 frames per beat.
- Also holds `colors`, every on-screen string, `booking` (data for `screens.js`) and `endCard` (`word`, `lines`, `url: "chairo.app"`, draw timing).
- At the end it **must** define `window.CHAIRO = { colors: {bg, bgDeep, cream, accent, black}, booking: … }`, because `lib/screens.js` reads `window.CHAIRO` when it loads.
- The browser loads it with `<script src="config.js">`; the build loads it with `vm.runInNewContext` (so plain JS, no imports).

### tools/build.mjs (copy `kosa-raste/tools/build.mjs` and adapt it)
1. **Timeline:** writes the scene `<div class="clip" data-composition-src=…>` tags, the music `<audio>` and every SFX `<audio>` into index.html between the BEGIN/END markers, and updates the root `data-duration`. SFX are a list of `[beat, file, peakSeconds, volume]`, and the peak is placed one frame after its picture. Lengths come from `ffprobe`, and clips are packed into free `data-track-index` lanes starting at 5.
2. **Music:** a small additive synth written in plain JS (kick, snare, hats, FM keys/Rhodes, bass, detuned pads, FM bells, noise sweeps, reverb send, a seeded `rnd()` so output is deterministic). It writes a 48 kHz WAV. The arrangement is driven by the same beats as the picture (drop-outs, muffling under a push, a hard stop on the tap, a riser into the payoff, a resolve on the end card). REVIEW.md reports LUFS and peak levels.
3. Some versions also synthesize SFX with ffmpeg `aevalsrc` (phone buzz, haptic, tick); see `chairo-307/tools/build-sfx.mjs`.

### Scene compositions
- The big procedural scenes (`growth.html`, `duel.html`, `cuts.html`) are **one pure `draw(t)` function** driven by a single paused timeline:
  ```js
  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);
  tl.eventCallback("onUpdate", () => draw(tl.time()));
  draw(0);
  window.__timelines["<id>"] = tl;
  ```
  Everything is computed from `t` with helpers like `seg(t, a, b)` (0→1 clamp) and easing functions. Keep it seek-safe: no `Math.random`/`Date.now`, and use seeded jitter (e.g. `floor(t*12)` for a 12 fps "boil").
- The smaller scenes (`endcard.html`, `booking.html`) use ordinary GSAP tweens on the scene's paused timeline. Each scene reads its local time as `(beat - sceneStartBeat) * B`.
- `check` warnings like "composition is long" (one procedural rig) and `line_unread` on typewriter partial states are expected and have been kept on purpose.

### lib/iphone.js and lib/screens.js (identical copies in each project; copy them, don't rewrite)
- `IPhone.create(host, { id, time, battery, carrier, homeColor, glare, bare })` returns `{ root, screen, content, status, home }`. The screen is 390×844 pt. **Scale and move `root` with GSAP, never with a CSS transform.** `bare: true` gives the screen alone (for compositing onto footage).
- `Screens.injectCss()`, `Screens.lock()`, `Screens.flow()` (barber carousel → day → time drums), `Screens.done()` ("Zakazano" confirmation), `Screens.drum`, `Screens.titleHTML`, `Screens.GEO`. Portraits: `kenan`, `long`, `curly`, `short`.
- The messenger and the barber-side Raspored/lock screens live inline in `poruke-vs-chairo*/compositions/duel.html`. Lift them out from there if you need them again.

## 4. Style system (the house rules so far)

- **Brand:** ink `#141414`, deep `#0b0b0b`, cream `#F2EFE6`, accent grey `#515151`. The app UI is dark. The illustrated films use a cream ground with ink type.
- **Type:** Plus Jakarta Sans (600/700/800, tight tracking of about −2 to −4%, tabular numbers for counters). Load it from local woff2 files with a latin-ext `unicode-range` (U+0100-02AF) so č/ć/š/ž/đ render.
- **End card:** dark ground; the Chairo chair logo (5 SVG stroke paths, viewBox `232 262 560 500`, stroke-width 45, round caps) **draws itself stroke by stroke**; the word "Chairo"; two short lines; `chairo.app`. Copy `compositions/endcard.html`.
- **Things SPEC files have banned before:** a dark empty void, glow, decorative gradients, pill chips, everything fading up at once, text moving while it's being read, a logo in the corner, emoji in titles, a fake HUD, and brand colours or marks of WhatsApp/Viber/iMessage (use a generic "Poruke" messenger).
- **Motion:** everything lands on the beat; reactions are cuts between face states (a 0.25 s ease with a blink); anticipation before the payoff; the end transition is physical (a page tears off, a hard cut).

## 5. App truth (don't invent features)

- A client's booking flow is: pick barber, pick day, pick time, then **"Zakazano"** (service, price in KM, Dan / Vrijeme / Plaćanje "U salonu", Gdje, "Dodaj u kalendar", "Gotovo").
- The barber's push for a new booking is **"Novi termin"** with a body like `Mirza: Fade, pet 23.10. u 17:00`; a rebooking is "Termin pomjeren" (from bsaas-app `supabase/functions/send-push/copy.ts`). **While the app is open there is no banner**, only a buzz and the bell badge (`src/lib/push.ts`). "Nova rezervacija" exists only in the design file, so don't use it.
- Recurring names: barber Kenan; clients Mirza, Senad, Adnan, Edin, Tarik, Dino, Faruk, Haris, Emir. Address "Ferhadija 12". Prices are in KM.

## 6. Media

- SFX: CC0 from Freesound via the Openverse API, the HyperFrames bundled set (Pixabay licence), Kenney Impact Sounds (CC0), or synthesized with ffmpeg. Record each one in the project's `.media/` ledger when it goes through `media-use`.
- Reuse what's already there: `kosa-raste/assets/sfx` (page flips, birds, chicks, wings, tear, scratch, pop, notification, click, haptic, whoosh, bass impact) and `chairo-307/assets/sfx` (buzzes, chime, key-press, riser, sparkle, tick, room tone).
- Be honest in REVIEW.md: the sound has been *measured*, not *heard*. Say so, and point to the file to swap if a sound doesn't land.

## 7. Starting a new video (checklist)

1. Ask for or confirm the idea, then propose 2–3 directions (look + music mood + BPM/length). Wait for a pick.
2. `cp -R kosa-raste <slug>` (or `poruke-vs-chairo` for a phone-led film). Delete `renders/`, `.hyperframes/`, `.waveform-cache/` and `snaps/`. Update `meta.json` (id/name), `<title>`, and the config global's name.
3. Write `SPEC.md` in the house format: `GOAL / AUDIENCE / OUTPUT / TIME / LOOK / OBJECTS / MOTION / SHOTS (beats) / SOUND / BANNED / QA (timestamps)`.
4. Rewrite `config.js`, the scene compositions and the SFX list and arrangement in `tools/build.mjs`.
5. Run `node tools/build.mjs`, then `npm run check` (0 errors), then snapshots at every QA time, then fix what you see, then `npm run render`.
6. Write `REVIEW.md` (creative calls, measured, not heard, weakest shot, edit points).
