# Prompt: "Ja sam prvi" — a new drawn 2D Chairo film built to perform on every metric

Build one video for the Chairo promo project in
`C:\Users\Korisnik\Downloads\chairo-promo-20261104T123530Z-1-001\chairo-promo\` end to end, and render it.
Do not ask questions: the owner wants build-first and will review the render. Do not post anything, do not git commit, and do not
download new music.

## Why this film exists (read this first)
The previous film, "Dijaspora stiže" v9, got ~25k Instagram views but **0 comments, ~20 shares, few clicks**. Viewers left at four points:
- **−25% by 2 s.** The first frame was a car's rear, and the twist came late and small.
- **A bleed to 50% by 20 s.** There were 1–1.5 s silences between lines and a frozen 3.5 s close-up.
- **A drop when the app opened.** The app ran 8 s in one block and read as an ad.
- **45% → 27% in a voiceless 4 s outro.**

The owner asked for:
- the hook format **"Ovo nije X, ovo je Y"**;
- better attention all the way through;
- a **comment CTA**, more **shares** and more **clicks**;
- the **drawn 2D style** of the "earn more" film (zaradi-vise).

Note that "cartoon" here means flat drawn 2D with parallax, NOT cel-shaded 3D; the owner rejected the cel-shaded 3D version.

This new film fixes every point by design. Each rule below exists for a measured reason, so keep them all.

## Style and engine
- **Drawn 2D, 2.5D camera.** Use the flat ulica illustration language of `zaradi-vise/` (watch `zaradi-vise/video/Zaradi više v7.mp4`): matte solid fills, one soft shade, no outlines, chunky round-headed figures with dot eyes, bright happy winter colours.
- **Depth:** every scene is a multiplane of 4–6 layers with real parallax on every move, foreground pieces passing the lens, and snow in 2–3 depth layers.
- **Base project:** copy `dijaspora-nova-2d/` into a new folder **`ja-sam-prvi/`**, leaving out renders/, snaps/, video/ and .hyperframes/. That project already has the drawn world (`lib/world2d.js`, `lib/people2d.js`):
  - the snowy street, cars with foreign plates, the queue, LEO'S BARBERSHOP, the door with the OTVORENO/ZATVORENO sign, the chair and mirror;
  - Emir, Leo, the queue people, the dinner set, the Munich flat;
  - the phone overlays: `lib/iphone.js`, plus `lib/screens.js` = the real Chairo app booking flow (Leo → Muško šišanje → time → Zakazano), the hook headline (`.hk`), the end card (`#endcta`) and `tools/build.mjs` (voice → timing.js → mix).
  - Its `config.js` cues show how every beat is tied to a word: `L.w(id, "word")`.
  - Reuse the pieces, but **build new shots**: the owner's rule is that follow-ups don't reuse part-1 shots.
- **Lock screens + push banners:** port the pattern from `dijaspora-leo/lib/film.js` (`lockScreen`, `banner`, `popIn`). Lock-screen realism rule: full battery, flashlight + camera circles at the bottom, the owner's wallpaper `C:\Users\Korisnik\Downloads\download.jpg` (copy it into assets), and the Chairo chair icon on Chairo pushes.
  - Push style: fast stacked pops plus a scrolling list, no shake, each push readable for ≥ 1 s.
  - App truth: the barber push title is "Novi termin" with the body "Ime: usluga, dan dd.mm. u hh:mm". The client reminder reads "Termin sutra u 09:00 · Leo's Barbershop".
- **Do NOT touch** any other folder: `dijaspora*`, `zaradi-vise/`, etc.

## Read first
0. `chairo-promo/CLAUDE.md` and `.claude/video/memory.md`. Load the `chairo-promo:video-playbook` skill if available, but its approval stops do NOT apply (owner: build first, no approval gates).
1. `dijaspora-nova-2d/`: config.js, lib/film.js, lib/world2d.js, lib/people2d.js, index.html, tools/build.mjs.
2. `zaradi-vise/STYLE.md`: palette, figures, camera, pacing (§7: no gaps, no holds over ~0.3 s), sound.
3. The owner's rules, in the memory folder `C:\Users\Korisnik\.claude\projects\c--Users-Korisnik-Downloads-chairo-promo-20261104T123530Z-1-001\memory\`. Read `MEMORY.md`, then at least:
   `cartoon-means-drawn-2d`, `chairo-dijaspora-nova-video`, `illustrate-every-line`, `explain-why-not-just-show-app`,
   `no-captions-show-with-pictures`, `turn-text-at-once`, `camera-flow-not-cuts`, `no-idle-pause-after-tap`, `short-ending-3s`,
   `phone-centred-x540`, `social-ui-safe-zones`, `lock-screen-realism`, `notification-storm-style`, `use-real-app-not-web`,
   `no-narrator-lips`, `bright-happy-colors`, `plain-cartoon-matte`, `no-synth-music`, `no-religious-sounds`, `sfx-quieter`,
   `chairo-zaradi-vise-video` (money only as a difference computed from numbers visible on screen), `render-output-location`.

## The script (Bosnian, ijekavica; commas inside lines, no "." or "?" mid-line: edge-tts adds dead air after them)
Voice: **stand-ins** until the owner likes the film (edge-tts, as in tools/build.mjs `provider: "edge"`):
- Emir (narrator) = `bs-BA-GoranNeural` at about +15%.
- The shouting guy = a different male voice, e.g. `hr-HR-SreckoNeural`. The sr-RS voice needs Cyrillic text.

Set every `gap` to 0.05–0.15 s: **no silence over ~0.3 s anywhere**. Target length about 28–32 s.

| id | voice | line | picture (every line gets its own picture; the camera flows between them) |
|---|---|---|---|
| v01 | Emir | Ovo nije Black Friday, ovo je frizer dvadeset trećeg decembra. | **Frame 0 = the thumbnail**: a big crowd of men with suitcases pressed against a shop door in the snow, 07:59 on a clock or sign, someone's face squashed on the glass. Headline from frame 0: **"OVO NIJE BLACK FRIDAY."** It changes all at once to **"OVO JE FRIZER 23. DECEMBRA."** when the reveal lands (~1.5 s): the camera cranes back and up, and the store is LEO'S BARBERSHOP (big sign, barber pole). The door opens and the crowd floods in; Leo is pressed flat against the wall. The headline goes off at the end of v01. |
| v02 | Emir | Svi su došli iz Njemačke, i svi su bili prvi. | Inside the packed shop: a quick pan across a dozen guys, each pointing at himself; German / Austrian / Swiss flags or plates on the suitcases. |
| v03 | shout guy | Ja sam bio prvi, brate! | Punch-in on the loudest guy (beanie, moustache, red-faced; steam puffs are OK as in K.boil). He becomes the running gag. |
| v04 | Emir | Leo je tog dana ošišao dvadeset ljudi, a pedeset ih je otišlo kući neošišano. | Time-lapse: Leo cutting fast, a tally on the mirror counting to 20 while the window light goes to dusk. Then a long line of sad guys with wild hair walks out of the door into the snow. |
| v05 | Emir | To je sedamsto pedeset maraka, koje su otišle niz ulicu. | The price board shows "Muško šišanje 15 KM". The register reads **−750,00 KM** (50 × 15). Banknotes blow out of the door and down the snowy street after the leaving guys. Funny, readable. |
| v06 | Emir | Ove godine Leo ima Chairo, besplatnu aplikaciju za zakazivanje. | The turn: a fly-through to the next year (calendar flip or snow whip). Leo, calm, holds his phone. A matte Chairo logo with a "Besplatno" pill appears **all at once**, small and in the world (on his phone, or a window sticker), not a big text card. "Besplatno" is said here, mid-film. |
| v07 | Emir | Ja iz Minhena izaberem Lea, šišanje, i slobodan termin. | Emir in his Munich flat (a German roofline in the window, a suitcase), then his phone in **the real app** (screens.js flow): Leo → Muško šišanje → "Samo slobodna vremena" → 09:00 → Zakazano. **One tap per spoken phrase, no hold after a tap.** The phone is centred at x 540. ~3 s total. |
| v08 | Emir | Leo ništa ne kuca, termin mu sam stigne. | Leo's lock screen while he cuts someone: "Novi termin" pushes from Chairo stack fast ("Emir: Muško šišanje, sri 23.12. u 09:00", then Haris, Amar, Tarik…). |
| v09 | Emir | Dan prije, aplikacija me podsjeti. | Emir's lock screen: the reminder push "Termin sutra u 09:00 · Leo's Barbershop". |
| v10 | Emir | Pedeset ljudi, pedeset termina, i niko ne stoji na snijegu. | 23 December again: the street is calm, with no queue. Guys arrive one at a time and check their phones; the clock and the chair turn over. Leo's week calendar fills, 23–30 December, with ✓ marks. The register shows **+750,00 KM** (the same 50 × 15, now earned). |
| v11 | Emir | Samo on, i dalje viče, | The empty snowy street, and the moustache guy alone in front of the door. |
| v12 | shout guy | Ja sam prvi! | He shouts it to nobody; one snowflake lands on his nose. A comic beat that loops back to the hook. |
| v13 | Emir | Pošalji ovo svom frizeru, a ti napiši iz kojeg si grada. | **The end, ≤ 3 s:** over the same shot, the end card appears **all at once and stays**: the Chairo logo, "Iz kojeg si grada? Napiši u komentar 👇", and the pill "Frizeri: Chairo je besplatan · link u biu". There is NO voiceless outro: the film ends ~0.6 s after the last word. |

Emir is the narrator, so his mouth stays closed whenever he is on screen while the narrator speaks. The shouting guy's mouth moves on his own lines.
No captions. The only on-screen text: the hook headline, the world's own text (signs, plates, price board, register, calendar, phones) and the end card.

## Sound
- Music: a **real recorded track**, never synth: `dijaspora/assets/sfx/es/music-funk.mp3` (Epidemic, "Jazz, Fast, Funky, Trumpet, Rhodes").
  - Cut it to the film: a dead stop on the −750 KM beat (comic), back in on the turn (v06), a fade under the end card.
  - Keep it ducked 20+ dB under the voice (`music.floorDb` about −36, `volume` about 0.27).
- SFX: short one-shots only, quiet (−6 dB from v1-style levels): a door bell and a crowd stampede whoosh on the door, a register "ka-ching" in reverse on −750, paper flutter for the notes, a notification ping per push, soft taps on the phone, a whoosh per camera move.
- No ambience beds, no religious sounds. Mix −14 LUFS, true peak ≤ −1 dBTP.

## Quality control before you report
- `npm run build` then `npm run check`, with 0 errors.
- Render `renders/v1.mp4` (`--player-ready-timeout=180000` if needed), then `node tools/final.mjs renders/v1.mp4`.
  - If a render stalls (no progress), look at `renders/*.log`. Calibration was ~0.13 s/frame on this engine, so a stall means something hung: retry.
- Deliver `ja-sam-prvi/video/Ja sam prvi v1.mp4` plus a `(TikTok)` copy: x264 high, 14M/16M/28M, 30 fps, aac 192k, +faststart.
- Sweep frames of the real MP4: 1 per second, plus the first 3 s every 0.25 s. Check that:
  - frame 0 reads as a hook with the sound off;
  - the twist is readable by ~1.5 s;
  - there is no hold over 0.3 s (`ffmpeg freezedetect` must find nothing);
  - nothing clips or floats, and the plates, signs and register are readable;
  - everything respects the safe zones;
  - the end card is ≤ 3 s and nothing is left with no voice.
  Fix what you find and render again.
- Write `ja-sam-prvi/REVIEW.md` round 1: what was built, measured, not verified, and the weakest shot.
- Write `ja-sam-prvi/POST.md`:
  - the caption: the hook line, the city question, "Pošalji ovo svom frizeru 💈", "Frizeri: Chairo je besplatan, link u biu", hashtags;
  - a pinned comment that seeds the first answer, e.g. "Minhen. Ja sam prvi 😅";
  - the reply templates for city comments and for barbers.
- Write `ja-sam-prvi/SCRIPT.md` with the lines and voices.

## Report back
The video folder path, the length, the LUFS figure, the weakest shot, and, stated plainly, anything not done or not verified.
Do not claim checks you did not run.
