# Prompt: "Dijaspora nova" as a drawn 2D film (2.5D)

Build one video for the Chairo promo project in
`C:\Users\Korisnik\Downloads\chairo-promo-20261104T123530Z-1-001\chairo-promo\` end to end, and render it.
Do not ask questions: the owner wants build-first and will review the render. Do not post anything, do not git commit, and do not
download new music or voices.

## What the owner wants
Owner, about `dijaspora-nova` (a 3D film): "You don't get it. I want it to be 2D style." Earlier: "the same style of rendering as the
earn-more video… draw style, not the type we are doing with the 3D… It's like 2D, but make it feel and work like it's 3D."

So: **the exact same film as `dijaspora-nova/video/Dijaspora nova v1.mp4`**, with the same script, voice, timing, phone flow, hook
headline and end card. **Every 3D picture is replaced by drawn 2D** in the flat illustrated "ulica" style of `zaradi-vise/` (watch
`zaradi-vise/video/Zaradi više v7.mp4`): solid matte fills, one soft shade, no outlines, chunky front-facing figures with big round
heads and dot eyes, bright happy colours, snow.

It must not look like shaded 3D. The owner rejected `Dijaspora nova v2 (crtani 3D).mp4`, which was cel-shaded 3D.

"Feels like 3D" means the camera is a **2.5D multiplane**:
- Each scene has 4–6 drawn depth layers, for example: sky and far buildings; the far side of the street; cars and the queue; the near pavement; foreground pieces such as a lamp post, a car roof, a shoulder or falling snow.
- Each layer has its own depth factor, so pans, dollies and crane moves show real parallax.
- Push-ins scale near layers faster than far ones, and foreground pieces sweep past the lens.
- Moves between places are fly-throughs or whips, as in the ulica style. Snow falls in 2–3 depth layers.
- Something moves in every frame: no hold longer than about 0.3 s.

## Read first
0. `chairo-promo/CLAUDE.md` and `.claude/video/memory.md`. Load the `video-playbook:video-playbook` skill if you have it, but its
   approval stops do NOT apply: the script is fixed and the owner asked for build-first.
1. **The film you are remaking:** `dijaspora-nova/`.
   - `config.js`: the 12 lines, every cue tied to a word, the end card and hook copy, and the booking data. The header comment explains why each change exists.
   - `timing.js`: the real word times. Total 34.983 s.
   - `REVIEW.md`, the "dijaspora-nova" sections at the bottom.
   - `lib/film.js`: the DOM overlays, which you can reuse almost as is: the hook headline, the phone with the family chat, Leo's profile and the real Chairo app flow (`lib/screens.js`), the date tag, the polaroids, the end card.
   - Watch `video/Dijaspora nova v1.mp4` frame by frame. That is the shot list.
2. **The style:** `zaradi-vise/STYLE.md`, `zaradi-vise/lib/world.js` (the world pieces and `World.person`), `lib/kit.js`
   (`LOOK`, the camera `K.cam`, `K.whip`, `K.stride`, sitting, the cape) and `zaradi-vise/config.js`.
3. **The owner's rules:** the memory folder
   `C:\Users\Korisnik\.claude\projects\c--Users-Korisnik-Downloads-chairo-promo-20261104T123530Z-1-001\memory\`. Read `MEMORY.md`, then at least:
   `chairo-dijaspora-nova-video`, `no-captions-show-with-pictures`, `bright-happy-colors`, `plain-cartoon-matte`, `phone-centred-x540`,
   `social-ui-safe-zones`, `use-real-app-not-web`, `no-narrator-lips`, `no-synth-music`, `no-religious-sounds`, `sfx-quieter`,
   `camera-flow-not-cuts`, `no-idle-pause-after-tap`, `turn-text-at-once`, `short-ending-3s`, `render-output-location`.

## Where to build
- Create `dijaspora-nova-2d/` as a copy of `dijaspora-nova/`, leaving out renders/, snaps/, video/ and .hyperframes/. That keeps the voice build (`tools/build.mjs`, `config.voice` "files", `assets/vo-takes/` including the v14 stand-in, tempo 1.12), the cues, the music (`assets/audio/music-dijaspora.wav`, already re-faded for 34.98 s) and the overlays.
- Then replace the 3D layer (`lib/world3d.js`, `lib/people3d.js`, the `#gl` canvas, the three.js importmap) with a **drawn 2D world module**. It renders the same stages from the same cues: the `stageAt(t)` and `shot(t)` logic in world3d.js is your map of what is on screen when.
- Port the drawn figure kit and the world-drawing language from zaradi-vise. Keep everything seek-safe: no Math.random, Date.now or setTimeout; GSAP on the one paused "main" timeline, or per-frame baked values.
- The polaroids were grabbed from the 3D canvas. In 2D, build each print from a frozen copy of the drawn dinner layer at the flash moment, for example by cloning the DOM into the print.
- **Do NOT touch** `dijaspora/`, `dijaspora-nova/`, `dijaspora-crtano/` (another agent's work) or `zaradi-vise/`.

## The shots (nova timing; every beat on its word; see `dijaspora-nova/config.js` cues)

| Time | Voice | Drawn 2.5D picture |
|---|---|---|
| 0–2.9 | Emir: "Ovo nije red na granici, ovo je red kod frizera." | Headline "OVO NIJE GRANICA." from frame 0. A low dolly along the rears of snowy cars with **big readable foreign plates** (ZH 52 918, HH · DB 1971, KAF 387…) and exhaust puffs, the queue's heads behind them. On "ovo je" (1.42) the camera cranes up through the layers; at 1.57 the headline turns into "OVO JE RED KOD **FRIZERA**." (gold). **LEO'S BARBERSHOP** with a barber pole, big, and a long queue (people with suitcases) along the facade by 2.4 s. |
| 2.9–6.1 | "Prošle zime sam u njemu čekao sat i po." | Emir in the queue: curly hair, red scarf, navy puffer. A time-lapse: snow piles on him, day turns to dusk, the men ahead go in one by one. |
| 6.1–8.1 | "Dođem na red, a on zaključa." | The glass door: Leo (young, dark buzz, beard, white shirt, apron) squash-flips the sign to ZATVORENO and turns the key in Emir's face. The music stops dead (already in the mix). |
| 8.1–11.9 | Mama: "Sine, jesi ti došao iz Njemačke, ili iz pećine?" | New Year's dinner (doček): Emir with wild caveman hair, Mama in a headscarf and purple cardigan, Tata, candles, food. Mama's close-up **keeps moving**: a push-in plus a gesture. |
| 11.9–13.2 | (Emir starts "Mama je tu sliku…") | Everyone faces the camera; a flash; the frame freezes into the polaroid (the existing #pol1 overlay). |
| 13.2–15.4 | "…poslala u sve familijarne grupe." | Fly into the phone: the family chat (the existing overlay). Behind it, Emir's Munich flat, drawn (October calendar, German roofline in the window). |
| 15.4–21.7 | "Ove godine Leo stavi link… Iz Minhena uzmem subotu u deset, dvije minute posla." | The existing phone overlays: Leo's profile → link → the real Chairo app: Leo → Muško šišanje → 10:00 → Zakazano. Phone centred at x 540. |
| 21.7–24.2 | Queue guy: "Ej brate, gdje ćeš, ima red!" | The same street, morning (date tag "Subota, 26. decembar · 09:58"). Emir walks past the queue in a profile walk cycle. A man in a beanie turns and points. |
| 24.2–26.6 | Leo: "Emire, deset sati, izvoli." | Leo opens the door and waves him in; the queue's faces are pressed to the glass. |
| 26.6–29.4 | "Ušao sam za minut, izašao za dvadeset." | In the chair, the clipper, a flash, then a fresh fade and his grin. The queue is at the window behind. |
| 29.4–31.8 | Mama: "E, sad ličiš na čovjeka!" | The dinner again, fireworks in the window; she pinches his cheek, lets go, and they huddle for the photo. The flash: the new print lands on last year's (#pol2 + pair). |
| 31.8–35.0 | Emir: "Pošalji ovo frizeru, koji ti je zaključao vrata." | The night street: the snowed-in queue still standing under LEO'S BARBERSHOP (faces readable, the sign under the end-card text), fireworks. At 32.6 the end card appears all at once and stays: the Chairo logo, "Iz kojeg grada dolaziš?", "Napiši u komentar 👇", and the "Frizeri: Chairo je besplatan · link u biu" pill. |

Emir narrates, so **his mouth stays closed** on narrator lines. Mama, Leo and the queue guy may move their mouths on their own lines.
No captions; the only on-screen text is the hook headline, the world's own text (signs, plates, tag, phone) and the end card.

## Look
The ulica palette in winter, matte, bright and happy:
- light blue sky; cream, red and green shop fronts with gold trim; off-white snow; warm interiors.
- Reuse the zaradi-vise colour tokens (STYLE.md §2) where they fit.
- Figures come from `World.person` with new looks: Emir (curly, wild version, then a fresh fade), Leo, Mama, Tata, and queue people in winter jackets and beanies.
- Rich set detail in the same flat language: string lights, cars with plates, suitcases, the price board, the dinner table, the Munich flat.
- Safe zones: nothing important in the top 200 px, in x 900+ between y 650 and 1600, or below y 1520.

## Quality control before you report
- `npm run build` then `npm run check`, with 0 errors.
- Render `renders/v1.mp4` with `--player-ready-timeout=180000` if the build is slow, then `node tools/final.mjs renders/v1.mp4`.
- Deliver `dijaspora-nova-2d/video/Dijaspora nova 2D v1.mp4` plus a `(TikTok)` copy: x264 high, 14M/16M/28M, 30 fps, aac 192k, +faststart.
- Sweep frames of the real MP4: 1 per second, plus the hook every 0.25 s. Look for:
  - clipping, floating objects, unreadable plates or signs;
  - still stretches (`ffmpeg freezedetect` must find none);
  - anything that looks like 3D shading instead of flat drawing;
  - parallax that is visible on every move.
  Fix what you find and render again.
- Write `dijaspora-nova-2d/REVIEW.md` round 1: what was built, what was measured, what is not verified, the weakest shot.

## Report back
The video folder path, the length, the LUFS figure, and the weakest shot. Then, stated plainly, anything not done or not verified.
Do not claim checks you did not run.
