# jaran-bez-reda: build handoff 1 (2026-12-14, paused on the owner's word)

Paused during setup, before the SPEC, the voices or any picture code. No TTS was run. No render or preview server was started.
Nothing is committed.

## Done
- Read NARACIJA.md, all of `.claude/video/memory.md`, idea card 2 (`ideas/2026-12-14-3/ideas.md`), and the memory files
  no-boomer-sitcoms, proven-hand-rig and app-as-the-turn.
- Studied the ja-sam-prvi engine:
  - `lib/world2d.js` has a multiplane camera (`makeSet` / `applySet` / `shot`), `whipIn` / `whipOut` / `jolt` / `drift`,
    motion blur, talk envelopes from word times, and bubbles (`bubbleBuild` / `bubbleAt` / `projP`).
  - `lib/people2d.js` has `P2.el` / `P2.pose`, moods, `talk`, `blink` and the `armsPhone` pose.
  - `lib/film.js` has one paused timeline plus the `.hk .tape` / `.lab` headline. The CSS for the headline is in ja-sam-prvi's
    index.html.
  - `tools/build.mjs`: a negative `gap` makes lines overlap; `cues(L)` uses `L.s` / `L.e` / `L.w`; synth music lives in
    `if (M.synth && M.style === "...")` blocks; the duck goes to `floorDb`.
- Copied into `jaran-bez-reda/`:
  - `lib/`: film.js, fit.js, iphone.js, people2d.js, screens.js, world2d.js from ja-sam-prvi. The template's cta.js and notif.js
    stay (notif.js is identical to frizer-me-ostavio's). Template people.js was deleted.
  - `tools/build.mjs`: frizer-me-ostavio's copy (ja-sam-prvi + `line.speak` TTS respelling + `line.af` per-line filter + the
    "seen" music style).
  - `tools/`: env, final, safezone, sara-words, transcribe, tts.py and the qa-snap scripts from ja-sam-prvi. Template
    voice-change.mjs was deleted.
  - `assets/sfx/`: all of ja-sam-prvi's sfx (incl. `es/`, `x/`).
  - `assets/img/lock-wall.jpg` and ja-sam-prvi's fonts (adds Geist).
  - `assets/sfx/dl/`: punch-u1/u2/u6/u9, punch-k2, bell-ding, crowd.wav, copied from klupa. klupa's REVIEW.md says the punches
    are CC0 (Freesound 259714 unfa, 503277 Kinoton) and crowd/bell were synthesized by klupa/tools/sfx-klupa.py.
  - New CC0 downloads (Freesound HQ previews; put the licences in REVIEW.md):

    | file | Freesound sound | length |
    |---|---|---|
    | glass-unfa.mp3 | 221528 "Glass Break" by unfa | 1.9 s |
    | glass-ego.mp3 | 536763 "Glass.ogg" by egomassive | 3.0 s |
    | spray-barber.mp3 | 636526 "BarberSprayBottle" by AlamCR | 8 s, cut one squirt |
    | spray-b.mp3 | 271461 "Spray bottle" by bdunis4 | 11.5 s |
    | cloth-whip.mp3 | 403655 "Cloth_Whipping_Various" by LamaMakesMusic | 70 s, cut one whip |

  - A crowd-cheer download was stopped at the pause and its file deleted.

## Still template / not yet touched
SPEC.md, REVIEW.md, config.js, index.html, package.json (render script) and timing.js (missing).

## Next steps
1. Edit package.json: `"render": "npx --yes hyperframes@0.9.94 render --no-browser-gpu"`.
2. config.js, in ja-sam-prvi / frizer-me-ostavio form:
   - `voice` + `voices`:
     - kenan: bs-BA-GoranNeural;
     - jaran: hr-HR-SreckoNeural with a different rate / pitch;
     - mirza: hr-HR-SreckoNeural pitched down, or audition another hr voice;
     - announcer: a deep en-US voice, e.g. en-US-GuyNeural or ChristopherNeural, pitched down.
   - `squeeze` as in ja-sam-prvi; `vo[]` = NARACIJA word for word, with `speak` for "Chairu" → "Čeiru".
   - v03 `gap: -0.15`; every other gap 0.0–0.1.
   - The fx1 / fx2 announcer lines are their own vo ids.
   - `cta: { mode:"comment", quick:true, glass:true, glassDark:0.5, glassBlur:14, ask:false, kicker:false,
     lines:{l1:"Napiši",l2:"u komentar"}, url:"chairo.app", chip:"i dobij aplikaciju besplatno" }`.
   - The quick CTA cues inline (build.mjs here does NOT load cta.js): cta = start, ctaAll = start + 0.3,
     filmEnd = brand = start + 2.7 (end card ≤ 3 s).
   - In the browser: `ChairoCTA.mount($("#root"), Z.cta); ChairoCTA.animate(tl, c, Z.cta)`.
3. Run `npm run build` (TTS), then transcribe every line back with `node tools/transcribe.mjs <line> --free` and check it word
   for word.
4. New `lib/world2d.js` for this film, keeping the engine parts listed above. Sets:
   - SHOP (Kenan's shop on the Miljacka): a big back window with the river and a stone bridge, sky day → dusk → evening; the door;
     the bench with Mirza, Senad and Adnan; the barber chair (client IN it, cape in front, nobody behind it); a mirror; an
     ANALOG wall clock (`.ch-h` / `.ch-m` as in ja-sam-prvi); a price board.
   - FIGHT: the same shop recoloured (genre break), the window shatters into cartoon shards, the bench as a crowd.
   - SKY: outside over the Miljacka and the bridge, the jaran shrinking to a twinkle star.
   - The fight HUD is DOM: KENAN / JARAN bars, ROUND 1, a 99 timer, a combo counter, "FIGHT!", "K.O.". It is gone in one frame
     at the snap. The bench holds up 10/10/10 cards.
   - The jaran's and Mirza's lines get speech bubbles; Kenan's lines to camera get none.
   - The frame-0 headline is red tape "UBACI ME," + gold label "JARANI SMO."
5. The phone (group chat "Ekipa" in a generic messenger look, and the lock-screen push via ChairoNotif "Novi termin" /
   "Jaran 🐐: Fade, sri 16.12. u 10:00", lock date Ponedjeljak 14.12.) goes in Kenan's LEFT hand:
   - Use the PROVEN rig, copied as is from `ne-dodje-b/lib/film.js` `hand()` (lines ~631–720) plus the `#rig` / `#rigS` /
     `.hand` CSS and markup in `ne-dodje-b/index.html` (lines 49–54, 99–103).
   - Framing like KP0 `{x:-150, y:560, scale:1.25, rotation:-3}`, with the drawn shop sharp above it.
6. Kenan's look: not in ja-sam-prvi. Match the other flat films' Kenan (ne-dodje-b KEN): quiff hair #4A3428, skin #E3BE9E,
   mustard top #B98A2E. people2d.js needs a `quiff` hair added. Give the jaran, Mirza, Senad and Adnan distinct 20-something
   looks, and each a different cape colour in the time-lapse.
7. Music: add a new `M.style` block in build.mjs:
   - an energetic shop groove;
   - fight-game energy from `cues.fight`;
   - a dead stop on `cues.snap`;
   - back to the groove right after;
   - no dropouts at normal cuts.
8. QA:
   - `npm run check` must show 0 errors;
   - snapshot every shot and look at each;
   - run safezone.mjs;
   - render `renders/v1.mp4` then `npm run final`;
   - on the final file: freezedetect, silencedetect, a frame sweep, and a one-frame outlier scan;
   - fill SPEC.md and REVIEW.md.

## Open issues / notes
- tools/qa-snap.sh and qa-snap.cjs have Windows paths (Chrome exe, the puppeteer npx cache, `pwd -W`). Fix them for macOS
  (`/Applications/Google Chrome.app/...`, find puppeteer-core under ~/.npm/_npx) or use `npx hyperframes snapshot`.
- Local Whisper: `transcribe.mjs --free` calls `hyperframes transcribe --engine whisper --model medium`. The first run
  downloads the model.
- Openverse is blocked by Cloudflare from here. Freesound search pages and the cdn HQ previews work without an account.
- Memory has "fake HUD" on the old banned list, but the owner asked for the fight HUD in this film, so it is in scope.
- frizer-me-ostavio, tri-levata and mama-iz-malmoa are live sessions: read only.
