# Prompt: "Dijaspora stiže" as a drawn 2.5D film

You are building one video for the Chairo promo project in
`C:\Users\Korisnik\Downloads\chairo-promo-20261104T123530Z-1-001\chairo-promo\`.
Build it end to end and render it. Do not stop to ask questions: the owner said "build, don't ask" and will review the render.
Do not post anything anywhere, do not git commit, and do not download new music or voices.

## The goal

Remake **Dijaspora stiže v9** (`dijaspora/video/Dijaspora stize v9.mp4`, 38.6 s) in the owner's **drawn style**. This is the flat,
illustrated "ulica" world of `zaradi-vise/` (watch `zaradi-vise/video/Zaradi više v7.mp4`). The story, the 11 spoken lines and the
real voice takes stay exactly the same. Only the look changes, so the owner can compare how the drawn style feels against the 3D one.

The owner's exact wish: "it's 2D, but make it feel and work like it's 3D." That means **drawn 2.5D**:
- Everything is hand-drawn in the flat SVG language of `zaradi-vise/lib/world.js`: solid fills, one soft shade, no outlines,
  matte, no glow.
- The camera behaves like a 3D camera. Every scene is a **multiplane** of at least 4–6 depth layers: far sky and towers, the
  far side of the street, the cars and the queue, the near pavement, and foreground pieces such as a lamp post, snow, a car
  roof or a shoulder.
- Each layer has its own depth factor, so pans, dollies and crane moves create real parallax.
- Push-ins scale near layers faster than far ones.
- Foreground pieces sweep past the lens on camera moves.
- The ground plane may use a CSS `perspective` + `rotateX` floor so the street recedes.
- Turns into a new space can be a fly-through: the camera moves through a near layer, such as a window, the shop door or the
  phone screen, into the next scene, instead of a flat cut.
- Use soft contact shadows under people and cars. Light snow falls in 2–3 depth layers at different speeds and sizes.
- Something is always moving. No frame is still for more than about 0.3 s.

## Read first (in this order)

0. `chairo-promo/CLAUDE.md` and `.claude/video/memory.md`. Load the `video-playbook:video-playbook` skill if you have it.
   Its approval stops (⏸, direction choice, script approval) **do not apply** here: the owner explicitly asked for build-first
   with no confirmation, and the script is already fixed.

1. `dijaspora/SCRIPT.md`: the 11 lines, who speaks each one, and the delivery.
2. `dijaspora/config.js`: the `cues` function is the scene-by-scene shot list with every beat tied to a word, and the comments
   describe each shot. `dijaspora/timing.js` has the real word times of the takes (total 38.595 s).
3. `dijaspora/REVIEW.md`: what the owner already asked for on this film, such as the clean audio, the music level and the clipping list.
4. `zaradi-vise/STYLE.md`: the drawn style bible covering palette, figures, camera, phone, pacing and sound. Then read
   `zaradi-vise/lib/world.js`, `lib/kit.js`, `lib/film.js`, `lib/screens.js`, `lib/iphone.js`, `lib/notif.js` and `config.js`.
   Reuse that engine and its figure kit.
5. The owner's standing rules live in the memory folder
   `C:\Users\Korisnik\.claude\projects\c--Users-Korisnik-Downloads-chairo-promo-20261104T123530Z-1-001\memory\`.
   Read `MEMORY.md`, then at least: `no-captions-show-with-pictures`, `bright-happy-colors`, `plain-cartoon-matte`,
   `phone-centred-x540`, `social-ui-safe-zones`, `use-real-app-not-web`, `lock-screen-realism`, `no-narrator-lips`,
   `no-synth-music`, `no-religious-sounds`, `sfx-quieter`, `camera-flow-not-cuts`, `no-idle-pause-after-tap`, `turn-text-at-once`,
   `render-output-location`, `chairo-dijaspora-video`.

## Where to build

Create a new folder `dijaspora-crtano/` by copying `zaradi-vise/`. Leave out its `renders/`, `snaps/`, `video/`, `.hyperframes/`,
its voice files and its `timing.js`.

Do not use `new-ulica.sh`: it uses macOS `sed -i ''` and `rsync`, which fail in this Windows Git Bash. Copy by hand, then rename
the project in `meta.json`, `package.json` and the `<title>`.

**Do not touch `dijaspora/` or `zaradi-vise/`**: they are shipped films.

## Voice and sound

- Use the **real ElevenLabs takes**: `dijaspora/assets/vo-takes/<line id>.mp3` (v01 v02 v03 v05 v06f v06 v07 v09 v10 v11 v13),
  with `words.json` beside them.
  - The speakers: Emir = narrator (Ivan), Mama = Sara, the queue guy = Slobodan, Leo = Luka.
  - Keep `tempo 1.12`, as in `dijaspora/config.js`, and the same gaps, so the film lands at about the same 38.6 s and the word
    times match `dijaspora/timing.js`. Copy the takes into the new folder.
  - The drawn engine's `config.speed` must stay 1 (off), so the voice is not sped up twice.
- Music: the same real track, already cut, `dijaspora/assets/audio/music-dijaspora.wav`, at volume 0.27 with a −36 dB floor. It
  stops dead on the lock beat and fades under the brand. If cues move, re-cut it the way `dijaspora/REVIEW.md` v8 describes. No
  synth music, no ambience beds, no religious sounds.
- SFX: only the short one-shots of v9 (horn, lock, doorbell, clipper, shutter, tings, taps, soft whooshes), kept quiet.
- Mix −14 LUFS, true peak ≤ −1 dBTP.

## The shots (same story, drawn)

Keep v9's beat order and timing. Each beat starts on its word.

| # | Time | Voice | Drawn 2.5D shot |
|---|---|---|---|
| 1 | 0–3 s | "Ovo nije red na granici, ovo je red kod frizera." | A low dolly along the rears of cars with **big readable foreign plates** (D, A, CH, a ZH plate, HH-DB 1971), exhaust puffs and snow, past people with suitcases: it reads as a border crossing. On "ovo je red kod frizera" the camera cranes up through the layers and turns. The queue runs all the way to **LEO'S BARBERSHOP**, which must be big and readable with a barber pole. Make the twist readable by about 1.5 s: the first frame must already show a person in the queue, not just a car. |
| 2 | 3–6 s | "Prošle zime sam u njemu čekao sat i po." | Emir in the queue (red scarf, navy puffer). Time-lapse: snow piles on him, the light goes from day to dusk, the men ahead step in one by one. |
| 3 | 6–8 s | "Dođem na red, a on zaključa." | He reaches the glass door. Leo (young, dark buzz) flips the sign to ZATVORENO with a squash-flip and turns the key in his face. The music stops dead. |
| 4 | 8–12.7 s | Mama: "Sine, jesi ti došao iz Njemačke, ili iz pećine?" | New Year's dinner: his hair is a wild caveman mess. Mama (headscarf) teases him. **Never a still shot**: keep a slow push, her gesture, a head tilt. This exact shot was frozen for 3.5 s in v9 and viewers left there. |
| 5 | 12.7–14 s | — | Everyone turns to camera and the flash fires. The frame freezes into a polaroid print. |
| 6 | 14–17 s | "Mama je tu sliku poslala u sve familijarne grupe." | Fly into the phone: the family group chat ("Familija") gets the print, then laughing replies pop in. |
| 7 | 17–23 s | "Ove godine Leo stavi link za zakazivanje na profil. Iz Minhena uzmem subotu u deset, dvije minute posla." | Munich, October: his flat (a window with a German roofline, a calendar). He opens Leo's profile (leos.barbershop) and taps the booking link. Per the owner's real-app rule, the booking itself is shown in the **real Chairo app screens** (`lib/screens.js`): Muško šišanje → Subota 26 → 10:00 → booked ✓. Use the light, consistent look, not the dark web page. Phone centred at x 540. Keep the phone block short and lively: one tap per spoken phrase, no idle hold after a tap. |
| 8 | 23–26.5 s | Queue guy: "Ej brate, gdje ćeš, ima red!" | The same street on the morning of the 26th (a date tag is allowed: "Subota, 26. decembar · 09:58"). Emir walks past the queue with a profile walk cycle, not a slide. A man in a beanie turns and points as he shouts. |
| 9 | 26.5–29 s | Leo: "Emire, deset sati, izvoli." | Leo opens the door and waves him in. Behind them, the queue's faces press to the glass. |
| 10 | 29–31.8 s | "Ušao sam za minut, izašao za dvadeset." | The mirror two-shot in the chair: the clipper cuts, a flash, then the fresh fade and his grin. |
| 11 | 31.8–34.4 s | Mama: "E, sad ličiš na čovjeka!" | The same dinner with fireworks in the window. She pinches his cheek, lets go, then they huddle for the photo with her hand on his shoulder. Shutter: the new print lands on last year's caveman print. |
| 12 | 34.4–38.6 s | — | The night street: fireworks over LEO'S BARBERSHOP, and the queue is still standing in the snow, readable and not tiny. Then the Chairo logo. |

Mouths: Emir is the narrator, so his mouth stays closed whenever the narrator speaks. Mama, Leo and the queue guy may move their
mouths on their own lines.

No captions and no icon bar at the top, as in v9. The only on-screen text is what lives in the world: signs, plates, the date tag,
the phone screens and the logo.

## Look

- The snowy winter version of the ulica palette: off-white snow, matte red main colour with green accents, as in
  Zaradi više v6–v7. Happy, bright, matte. No glow or bloom, no red flood.
- Characters come from the drawn figure kit (`World.person`, `lib/kit.js LOOK`), with new looks:
  - Emir: curly hair, a wild version for the caveman dinner, a fresh fade at the end, the red scarf.
  - Leo: young, dark buzz, white shirt, apron with the Chairo logo.
  - Mama: headscarf, purple cardigan.
  - Tata, the queue people in winter jackets and beanies, and some people with suitcases.
- Characters need 3/4 or profile turns where they walk or turn, so they don't slide front-on.
- Sets need rich detail in the same flat language: string lights, the shop window, the price board, a doormat, the dinner table
  with food and candles, the Munich flat.
- Respect the TikTok/IG safe zones: keep important things out of the top 200 px, the right edge from x 900 between y 650 and
  1600, and the bottom from y 1520.

## Quality control before you report

- `npm run check` must give 0 errors.
- Render to `dijaspora-crtano/video/Dijaspora crtano v1.mp4` (1080×1920, 30 fps), plus a `(TikTok)` delivery copy as described
  in the `render-output-location` memory.
- Do a frame sweep of the real MP4: at least one frame per second, plus the hook at 0.25 s steps. Look for:
  - clipping (hands through bodies, people through the queue, the sign through the glass) and floating objects;
  - unreadable plates or signs;
  - any still stretch (run ffmpeg `freezedetect`; there must be none);
  - parallax you can actually see on every move.
  Fix what you find, then render again.
- Write `dijaspora-crtano/REVIEW.md` round 1 in the same format as `zaradi-vise/REVIEW.md`: what was built, what was measured,
  what is not verified, and the weakest shot.

## What to report back

The output folder path, the length, the LUFS figure, and the weakest shot in one line each. Then anything you could not do or
did not verify, stated plainly.
