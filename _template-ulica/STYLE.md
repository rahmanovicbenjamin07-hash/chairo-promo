# Ulica: the style bible

The "ulica" style is the flat illustrated street of **`napravio-si-chairo/`**, a Bosnian remake of the owner's reference
(`napravio-si-chairo/source/reference.mp4`, "…congrats, you just built Ehleqli"). The owner shaped it over seven rounds;
every round, with his notes word for word, is in `napravio-si-chairo/REVIEW.md`. **Read this file before you touch anything.**
Everything below is either measured or something the owner asked for. Don't "improve" it.

Precedence: `.claude/video/memory.md` > this file > `_template/README.md` (workflow, SPEC, review rounds) > the skill's references.
**Where they disagree, this style wins over `_template/README.md` §5:** whip-pans are allowed here (the owner asked for the
reference's moves), the captions are one word at a time in the upper third (not a box), and the end is the glass quick CTA (lib/cta.js, no logo).

Start a film: `./new-ulica.sh <slug> "Name"` → `cd <slug> && npm run build && npm run check`.
Watch the source film first: `napravio-si-chairo/renders/v7.mp4`.

---

## 1. The format

One narrator tells the barber's story as an escalation, in second person ("ti"):

> You opened a barbershop → a problem → you add X → a new problem → you add Y → … → the app fixes it → **"Čestitam, upravo si napravio Chairo."**

- Every step is **one idea with one icon in the bar**. The barber's own tries light **gold**, turn **red** when they fail; whatever
  Chairo does lights **green with a ✓**. The source film's bar: shop → couch (gold → red) → notebook (gold → red) → phone ✓ →
  time ✓ → timer ✓ → bell ✓.
- The first line is always the shop building itself ("Otvorio si frizerski salon."). The last line always ends on the word
  "Chairo": the shop sign flips to the Chairo logo on that word, and the glass CTA follows.
- Each problem is a visible, funny scene in the world (the couch drops in and fills up; one client boils over and they all
  storm out; four "?" bubbles over four men booked for the same 17:00). The app beat comes out of the story, never a demo.
- Audience = **barbers / shop owners** (TikTok/Reels, sound on, the captions carry it with sound off).
- Length: the source film runs 39 s with the real narrator (14 lines). Aim for 10–14 short lines.

## 2. The look

**Palette** (all in `lib/world.js` / `index.html`; brand tokens in `config.js colors`):

| piece | values |
|---|---|
| sky | gradient `#3F9FD6` → `#4FA8DA` 15 % → `#8CCBEA` 51 % → `#D3ECF2` 82 % → `#DCEFF3`; page bg `#BFDDE8` |
| towers | `#C4DAE5`, side shade `#B3CDDA`, windows `#EEF5F8` |
| ground | sidewalk `#EDEFF0` / `#E7EAEC`, curb `#F6F7F7` / `#C2C8CC`, road `#3F4549` → `#33383B`, dashes `#EDE5C6`, low asphalt `#2F3437` |
| shop | wall `#F6F4EA` → `#EEEBDD` with `#DCE3D6` diamonds, gold trim `#D9B45E`, wainscot green `#22764F` → `#1A6142`, checker strip, cream pillars `#F3E8CC` |
| sign | box `#135E3E` / `#0B4A30` / `#1E7A52`, gold border `#D9B45E`, gold gradient letters `#F3D98E` → `#B98A34`, bulbs `#FFF8DC` with a `#FFE7A0` glow |
| greens | chair `#1E5A3C`, couch `#36A06A` → `#26805A`, plants `#2E9147` / `#3DAA55` |
| house | wall `#F7E8C8`, roof `#D25A4B` scales `#B6463B`, sofa `#4C7BD0` → `#3A64B4`, rug `#E58A4E` |
| skins | `#F2C6A0` `#E4AE84` `#C98B62` `#A86E4A` |
| UI | ink `#141414`, deep `#0b0b0b`, cream `#F2EFE6`, accent `#515151`, brand green `#7CE3A4` (caption brand word), bar `rgba(24,48,40,.88)`; bar states gold `#E7C266`, red `#E86870`, green `#74E3A8` |

**World pieces** (one world, world px; floor line y 1200, feet y 1228): sky + clouds, pale towers, palms, street lamp, bushes, sidewalk
and road; the **shop** x 0…1364 (facade, separate cornice, the "BRKO BARBER" sign with marquee bulbs, the CIJENE price board in KM, an analog
clock with hands, two pendant lamps with light cones, the gold arched mirror with bulbs + counter, barber pole, plant, the green
chair as back + front halves so a client sits between them, the green couch); the **house** x −1430…−395 (red scale roof + chimney,
window with curtains, picture, floor lamp, blue tufted sofa, rug); the optional handwritten **notebook** (`config.notebook`).
New props go in `lib/world.js` in the same flat language: solid fills, one soft shade, no outlines, nothing random.

**Figures** (`World.person`, `lib/kit.js LOOK`): chunky, front-facing, 160 × 440 box, big round head, dot eyes with a highlight,
simple brows, mouth sets per mood (`smile happy bored angry confused laugh`), one-colour shirt, navy trousers, belt. Each person has
a different shirt + hair (`curly short side fade buzz bald`). **Kenan** is always the barber: beard, white shirt, green apron, cordless
clipper. The cast: `c1` teal, `sage`, `mirza` orange/curly, `senad` purple, `adnan` blue, `edin` yellow/bald, `red` red/buzz.
Faces move with the head; the face can flush red with three cartoon steam puffs (`K.boil`).

**Sitting** (owner v2/v3: "goes a bit too much through the chair, should sit taller"): `K.sit(id, t, d, "chair" | "couch")` drops
the body only until the belt meets the seat: **chair 6 px, couch/sofa 24 px**, legs scaleY 0.9 / 0.76. Never deeper.

**The cape** (owner v3 → v4 → v5: "should not be like a shirt", "remove the black lines… they look dirty"): one clean off-white drape
`#F7F7F3` from the base of the neck (y 184), flaring 40 → 140 wide to just under the seat, a soft `#E8E8E0` neck band and two soft
`#ECECE5` folds. **No outline, no hair bits, no collar, no shoulders.** It drops on 0.05 s after he sits (0.18 s, from 18 px above).
One cape per chair client (`config.capes`).

## 3. Camera

One nested transform: `screen = (540, 960) + s · (world − focus)`. A shot is a place `{ s, wx, wy }` (`lib/kit.js SH`), never a time.

| shot | s | use |
|---|---|---|
| `wide0` | 0.43 | frame 0, the street while the shop builds |
| `A` | 1.05 | barber + chair (the opening push lands here) |
| `B` | 0.73 | the shop wide (crowd, couch, chair) |
| `C` / `D` | 1.0 / 0.88 | couch / waiting room with the clock |
| `E` / `F` | 1.0 / 1.38 | the notebook over the seated clients / notebook close |
| `H` / `Hd` | 1.0 / 1.07 | home, Mirza on the sofa / its slow push-in end |
| `G` / `H2` | 1.0 | shop / home **with the phone up** (heads just under the caption, his hands behind the big phone) |
| `M`, `I` | 0.62, 0.94 | the street between / he sits in the chair |
| `wide` | 0.418 | the end: the whole street, the sign readable |

- **Moves:** `K.cam(shot, t, d, ease = power2.inOut)`. Line changes inside the shop are 0.45–0.5 s eased pulls/pushes. A held line
  gets a slow push (`H → Hd`, sine.inOut, over the whole line) so nothing freezes.
- **Whips** between house and shop: `K.whip(shot, t)` = 0.34 s, power2.inOut, 7 px blur peaking mid-move. Cue them at
  `L.s(line) − 0.16` so they land on the line's first word, with `whoosh-short.mp3`.
- **The long walk** house → shop: one eased x move (power2.inOut) + `K.stride` (profile steps) + `K.cam(SH.I, …, blur 6)` tracking
  him. Never a front-facing slide (owner v1).
- **The punch-in ease:** `K.pushEase` is the measured reference push (fast in, long settle, 14 frames). Use it for any punch.
- **The end:** one pull from the moment he sits (+0.35–0.5 s) to `wide`, arriving as the sign turns on "Chairo".

## 4. Captions

- **One word at a time**, built from the spoken script text (`config vo[].say`); punctuation and quotes stripped.
- Plus Jakarta Sans **800, 130 px**, letter-spacing −2.5 px, white, an **8 px dark `#1a1a1a` outline** (16-direction text-shadow)
  + a 10 px drop `rgba(0,0,0,.38)`. Box top **y 447**, 140 px tall, centred (the reference's 345/1280).
- Each word shows from its first spoken letter − 0.03 s to the next word; **pop 0.55 → 1, back.out(2.6), 0.2 s**.
- The film's **last word ("Chairo") is green `#7CE3A4`**. Word 1 is on screen at frame 0 (the thumbnail).
- Captions show the script spelling ("Chairo"), never the transcript's ("Čero"). Check: every caption word lands on its spoken word.
- `npm run check` warns that one-word captions are under the reading floor: that is the style, ignore those warnings.

## 5. The opening build (measured, frame by frame)

Owner v5: "see how the elements appear with bounce, elastic easing… go frame by frame". `lib/kit.js opening()` plays these
values frame-exact (one linear segment per 1/30 s). Cues in `config.js` block 1 (`F(n)` = reference frame n). **Never swap in stock eases.**

| element | from frame | values per frame (px = reference px × 2.8 world px) |
|---|---|---|
| facade | f0 | scaleY from the floor: 0 · .36 · .77 · 1.00 · 1.11 · 1.11 · 1.07 · 1.02 · .99 · 1 |
| cornice | hangs at −210 from f0; drops f6 | −210 · −155 · −46 · −38 · −49 · −2 · −10 · 2 · 2 · 2 · 1 · 0 |
| sign | appears mid-air f11 | −294 · −230 · −110 · −22 · −71 · −66 · −6 · −18 · −1 · 1 · 0 (bounce.out shape: lands f14, bounces, lands f17, settles f20) |
| lamps | f11, scale from the top | Y 0 · .5 · .82 · 1.04 · 1.17 · 1.10 · 1.02 · .95 · .94 · 1 (X peaks 1.06); light cones fade in over 2 frames |
| prices | f13 | 0 · .3 · .845 · 1.065 · 1.115 · 1.06 · 1.005 · .99 · 1 |
| clock | f14 | 0 · .15 · .81 · 1.055 · 1.11 · 1.065 · 1.005 · 1 |
| mirror + counter | f15 | 0 · .25 · .73 · 1.02 · 1.10 · 1.05 · 1 |
| chair | f16, from its foot | 0 · .05 · .66 · .93 · 1.02 · 1 |
| pole | f17 | 0 · .65 · 1.0 · 1.04 · 1 |
| plant | f18, from its pot | 0 · .67 · .97 · .99 · 1 |
| barber | appears mid-air f20 | −244 · −198 · −100 · −21 · −60 · −46 · −8 · −9 · −1 · 0 (no squash) |
| bar | f16 | y (×1.5 px) 60 · 55 · 47 · 37 · 25 · 13 · 10 · 0 · −7 · −8 · −8 · −4 · −3 · −1 · 0, fading in over 4 frames; first icon lights f21 |
| camera, build | f5 → f25 | slow zoom ×1.222 about the shop floor line (screen 546, 1152): 1 · 1.003 · 1.005 · 1.011 · 1.016 · 1.024 · 1.034 · 1.048 · 1.064 · 1.082 · 1.103 · 1.124 · 1.143 · 1.159 · 1.175 · 1.185 · 1.196 · 1.206 · 1.212 · 1.217 · 1.222 |
| camera, push | f31 (1.03 s), 14 frames | progress 0 · .01 · .035 · .083 · .167 · .313 · .521 · .667 · .764 · .844 · .903 · .948 · .976 · .993 · 1 |

The **sign's bulbs** chase the whole film: 3 phases, one in three dark, a step every `c.chase` = 0.16 s, on both sign faces.

## 6. The phone

- **Size and place (owner v3/v4: "smaller… move it up… you made everything inside insanely big"):** the `lib/iphone.js` iPhone at
  scale **0.92** (≈ 379 px wide incl. the rim), centred, top ≈ y 857, bottom ≈ 1653 (≈ 270 px of ground under it). It rises from
  below (0.45 s power3.out), stays put in screen space through the whips, and leaves fully out of frame (0.35 s power2.in).
  While it is up, frame the scene with `SH.G` / `SH.H2` so the figures act **above** it; the bar moves to the top first.
- **The bar's place** (`lib/kit.js BAR.top`, ne-dodje r4): **top y 1390, bottom 1526**, out of the bottom ~20 % where TikTok/Reels
  draw the caption, description and buttons (at 1702 it was "never seen bcs its behind the description"). It sits on the road
  under the floor line in every shop/home shot; under the phone in z (54 < 55); at the top (y 220) while the phone is up.
  Cue `barUp` so the bar is gone from the top before a whip/cut lands elsewhere, never resting over the sign text.
- **Screens = the real Chairo client home at real proportions** (`K.phone()`, copy in `config.app`): dark `#141414 → #0b0b0b`,
  shop header with the chair logo + bell, "Ćao Mirza", Kenan's portrait card with the day pill, the "još N min" pill, the 17:00
  time, "Kenan · fade · 15 KM", Pomjeri / Upute / Otkaži; the "Vrijeme 17:00 – 17:30 · 30 min" row. The screen staggers in
  (0.07 s apart). The eye is steered by the **white stripe** sweeping across the key text, never by bigger type or red circles.
- **Notifications = `lib/notif.js` only** (owner v4: "make that a component so I don't need to mention it anymore"): the real iOS card at
  true scale, frosted dark, chair icon, bold title, body, "sada". **Lock screen only** (`P.lock(t)` first; app truth: no banner while
  the app is open). `P.notify(c.ban, c.bell)`: slides down, soft overshoot, the phone buzzes ±5 px; `haptic.wav` on `bell`,
  `notification.mp3` on `ban`. The push stays readable **≥ 1.0 s** before the phone drops.
- Small clients' phones in hand: `K.phonePose(id, t, on)` (screen glows).

## 7. Pacing: fully dynamic, no stopping

- **No gaps between lines** (owner v5): `config.squeeze = { thr −40, maxPause 0.15, keep 0.13, head 0.02, tail 0.05 }` and
  `gap: 0.05` on every line. Each line is trimmed to its signal, pauses inside a line over 0.15 s are cut to 0.13 s (silence only).
  Never a reference slot (`at:`). Target: longest silence between words ≤ 0.18 s at −30 dBFS.
- **Every beat starts on its word**: each cue is `L.w(id, "word")` (± a few hundredths), never a typed second.
- **No holds over ~0.3 s** while the voice runs (owner v6). If a line has nothing new, fill it: start the next beat earlier
  (the notebook pops on "rekao" as the push lands), spread actions across the clause (`fillStep`), a slow push-in, the barber
  cutting, a head sway. Re-check after every voice change: the real take is slower than the stand-in (v7 needed re-spreading).
- Shorten by cutting words, never by speeding up a line.
- **SPEED: the one global tempo** (owner, telefon-zvoni r2: "the whole video and speech 1.05x, a bit faster"). `config.speed`
  (**default 1.025**, owner ne-dodje r4: "the 1.025x speedup on everything"; telefon-zvoni ships 1.025; 1 = off). Everything is built on the *story clock* (the voice at its natural rate, every
  cue and tween as written); then `tools/build.mjs` time-stretches the finished mix once (ffmpeg `atempo`, pitch kept) and writes
  the real length (story ÷ speed) into index.html, and `lib/kit.js` `K.publish("main")` (the last line of film.js) nests the
  story timeline in the registered one at `timeScale = speed`. So the opening build, walks, whips, captions, sfx, music and the
  end card all run faster together, still rendered frame by frame at 30 fps (never `setpts` on the MP4: that judders).
  Works unchanged for a recording (split-take lines → `provider: "recording"`): record at the natural pace, don't speed the take.
  It is NOT a way to cram a line (that rule stands); it is the whole film's tempo. Snapshot / render times are real time
  (story ÷ speed); `timing.js` stays on the story clock (+ `speed`, `real`).

## 8. Sound

- **One sound per beat** (`config.sfx`), real and soft: `pop` (sign landing, "?" bubbles, crowd arrivals, CTA), `click-soft`
  (bar icons, phone up), `whoosh-short` (every push, pull, whip, exit), `door-bell` (first client), `flap-light` (sitting),
  `clipper` (the cut, max 0.9 s), `thud` (a big prop lands), `flip-b` (notebook), `pencil-draw` (writing), `haptic` (phones, the
  buzz), `sparkle` (a green Chairo icon, the sign flip), `tick` (countdown steps), `notification` (the push).
- **The end tone:** `assets/sfx/ref/end-tone.wav` (cut raw from the reference's tail) on the CTA (cue `card`). Always.
- Mix: −14 LUFS, true peak ≤ −1 dBTP (the build does it). `npm run final` puts the exact mix on the render.
- **Music: an open question.** The reference has no bed (measured). The source film shipped a light 112 BPM synth groove at volume
  0.32 (`config.music`) and the owner never commented on it. Ask him (see §13).

## 9. Voice

1. **Stand-in first:** edge-tts `bs-BA-GoranNeural` at `+15%` for every line (`config.voice`), no per-line rate or tempo.
2. **The final narrator is the owner's ElevenLabs v3 one-take.** Write `snimak/tts/PROMPTS.md` for the new script (the template
   has the format) and hand it to the owner. He generates **one take of the whole script** and drops it in as
   `snimak/tts/full.mp3` (+ `full.json`, Scribe words; if missing: `node tools/transcribe.mjs snimak/tts/full.mp3`).
   - Model **Eleven v3**, voice **Matijasević Boris** (alternatives Mihael, Marko "Energetic and lively"), stability **Natural**
     (Creative if flat), language auto, mp3 44.1 kHz. Tone: one guy telling a mate a quick story, fast, energetic, a bit cheeky.
   - Tags in square brackets before a sentence group: `[energetic]`, `[excited]`, `[frustrated]`, `[confident]`, `[sarcastic]`,
     `[amused]`. **No tag on short lines** (a tag on a short line makes it drag). Quotes as „…".
   - "Chairo" is said **"Čero"**; if a take gets it wrong, write `Čeiro` in the prompt for that take only. č ć š ž đ clear.
3. **Split it:** `node tools/split-take.mjs snimak/tts/full.mp3` → `snimak/tts/v01.mp3 … + .json`, each cut at the quietest
   20 ms point between two lines (breaths stay with the line they open), 5 ms fades, 320 kbps. The take must have the same number
   of words as the script (the tool lists the mismatch).
4. Swap `config.voice` to `{ provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true }` and **remove any `rate`/`tempo`**
   (the build would speed the recording up). `oneLevel` = one gain for the whole take, so it keeps its dynamics. Squeeze still runs.
5. Rebuild, then re-check every "no hold" fix: the take is slower and more spread than the stand-in.

## 10. Script rules

- **Short lines at natural speed.** Too long for the beat? Rephrase it shorter (owner v4: "less words instead of making it weirdly fast").
- **Real Bosnian words** (owner v3: "šiš" is "not an existing word"): šišanje, frizura, termin, klijent, salon, kauč, sveska.
- **App truth only** (`_template/README.md` §6): booking with a time per client, "Termin uskoro" reminder (time-based, body
  `Fade · Kenan, danas u 17:00`), "Novi termin" for the barber. **No live queue, nothing that "moves up"**, no banner inside the open app.
- Names: barber Kenan, clients Mirza, Senad, Adnan, Edin (Tarik, Dino, Faruk, Haris, Emir); shop Brko Barber; prices in KM.
- Second person, past tense for the barber's tries ("Pa si dodao kauč"), present for the app ("Sad čekaju kod kuće").
- Last line: "Čestitam, upravo si napravio Chairo." The FRIZER CTA is written on the end card, not spoken (open question §13).

## 11. QA before any render goes to the owner

1. `npm run build` → `npm run check`: **0 errors** (the one-word caption, sky contrast and world-overflow warnings are the style).
2. **Snapshots** of every changed moment (`npx --yes hyperframes@0.9.94 snapshot --at …`) and look at them: sitting height, cape,
   caption vs props, the phone vs the bar, the push readable.
3. Render, then **scan the whole file every 0.5 s** (contact sheet) + a frame-diff for empty frames and one-frame flashes.
4. **Speech gaps:** on `assets/audio/vo.wav`, the longest silence between words inside the speech (e.g. ffmpeg `silencedetect=n=-30dB:d=0.15`):
   ≤ ~0.18 s. **Holds:** list stretches ≥ 0.3 s with no picture change during speech and fix the clear ones.
5. **Captions vs voice:** every caption word starts on its spoken word (compare against the line's words; Whisper `--free` on the mix
   must hear every word in order).
6. **Numbered renders, never overwritten:** `npm run render -- -o renders/vN.mp4`, then a Telegram copy `vN-tg.mp4`. **Every internal
   re-render gets its own number** (v8, v9…), so the owner can compare.
7. Log the round in `REVIEW.md`: notes verbatim, what changed, what was measured, what was NOT heard, the weakest shot.
8. Stop the preview server and any headless Chrome you started.

## 12. Owner corrections: never repeat

- A phone that fills the frame (≈ 800 px wide) → small and low (0.92 scale), figures visible above it.
- Oversized type inside the app → real app proportions; the phone stays small.
- A one-off notification design → `lib/notif.js`, true scale, lock screen only.
- The bar drawn over the phone or sliding through the caption band → bar under the phone (z 54 < 55), up/down via off-frame.
- Captions over a prop (the notebook) → frame the prop lower; the caption stays at y 447.
- A client sinking into the chair → sit tall (chair 6 px, couch 24 px).
- A cape like a shirt (collar, shoulders) → the v1 drape. Dark outlines or hair bits on the cape → none.
- A walk that slides → profile stride + tracking blur pan.
- A stock-eased build-in → the measured per-frame curves (§5).
- A stand-in sped up to fit a slot → shorter line, one normal rate.
- "šiš" → šišanje / frizura.
- Any gap between lines, or a beat waiting for its word, or a 0.5 s dead hold → squeeze, cue on the word, fill the line.
- A push that disappears too fast → the banner stays ≥ 1.0 s before the phone drops.
- Full-screen push-ins on the phone → gone; the phone stays put.
- (telefon-zvoni r2) A phone that reads off-centre: the phone is at x 540, but the scene's centrepiece behind it (chair +
  mirror arch) sat 60 px right → frame the shot so that centrepiece is on the phone's axis (`G8`: wx = chair x 977).
- (r2) An app flow that skips a step (counter 1/3 → 3/3) → show every step the counter counts (barber → service → time), quick,
  with the real `Screens` flow; never inconsistent step numbers.
- (r2) A collision that reads as two men stopping close → shoulders actually touch, both knocked back with a hop, thud + burst +
  a short shake; speech bubbles big (72 px world type) and held ~1 s.
- (r2) Small iOS rows unreadable at 720p → keep them true scale but bring that phone up bigger for that beat only (1.4); a
  caller who hangs up needs a clear action: phone off the ear, red "call ended" badge, head shake, walks out of frame.
- 2026-12-06 ne-dodje: don't repeat the same time word (prije) in neighbouring lines; it sounds off — vary (ranije / pred termin).

- 2026-12-06 ne-dodje: bar was hidden behind the TikTok/Reels description, moved up out of the bottom UI zone (top 1702 → 1390).
- (ne-dodje r4) A film without the global speed-up → every ulica film ships `config.speed` 1.025 (the template default).
- (ne-dodje r6) Lock-screen time/date off-centre after it changes (20:00 → 15:00) → a value that changes in place is a `.stk`
  stack, now an inline-grid with every child in one centred cell (index.html). Never position a later value `absolute; left: 0`
  inside the first one's box; snapshot every lock screen and measure the clock's centre against the phone's.
- (dijaspora-crtano r3, 2026-12-10) A queue shown as loose groups or a near-empty place → ONE clear row in front of the
  barbershop, long, the camera travelling along/through it to the door. A flashback line ("prošle zime") → show time going
  back, not just a cut — r4: a VHS REWIND (picture plays backwards, ◀◀ + the year rolling back), not a clock. A window → a real shop front (frames, transom, door, lettering),
  the people outside in FULL, the room filled (floor, chairs, props). The ending never shows the problem Chairo just solved
  (no queue after the fix).
- (dijaspora-crtano r4, 2026-12-10) Text on a door card must FIT its door (widen the door, not shrink the font). Snow/caps on
  a character are drawn INTO the character's SVG, never as floating patches. In a depth-layered crowd every layer carries its
  own piece of ground, or the floor looks stuck while people slide. Interiors: low eye height (sofa level), a foreground
  object cut by the frame, a room corner + window + shelf; never a top-down view of the whole rug/table. Speech bubbles are OK
  for a shouted line in one scene. "Unhappy" photos: every face set before the flash. End cards may carry a short offer
  ("Još samo 25 slobodnih mjesta" + FRIZER comment CTA) on a dark backing.
- (dijaspora-crtano r5, 2026-12-10) A FLOOR in a multiplane interior is never painted on the back wall: build it as one board
  row per depth layer (planks parallel to the wall, seams = layer seams), put hair/props/people on the row where their feet
  are, else the floor stands still on a push-in and people float. Sign text gets a fixed textLength inside its frame. A
  talk() helper resets the mood at the line end: set a mood change AFTER the line ends, or it is silently undone.
- (preko-puta v7) Held plates/cups swinging behind the holder's body (or the next person's), a barber partly behind his own
  barber chair, a person overlapping a standing sign board ("looks like he's on top of the sign") → a held prop is drawn in
  FRONT of the holder (arm + prop above the torso) and of whoever stands next to him, visible through the whole eating swing;
  nobody is ever behind (or partly hidden by) a barber chair or overlaps a sign board, in any shot, wide or close.
- (samo-da-pitam r5) The Chairo chair logo + "Chairo" on top of the outro ("too big and isnt needed at all") → the end is
  always the glass quick CTA with no logo (lib/cta.js `quick`, config `cta`); the white end card (`K.endCard`) is retired.
- (samo-da-pitam r3) A screen that "fully renders, then staggers" (Zakazano at 00:24, "on all videos") → the items' fade-ins use
  `immediateRender:false`, so their hidden from-state only lands when each tween starts. Reveal screens with
  `Screens.reveal(tl, "#done", t)` (lib/screens.js: hides the items 2 ms before the screen shows, then staggers), or pre-hide the
  same way for any card/screen whose children fade in after it appears. Snapshot the first 2 frames after every screen reveal.

## 13. Open questions (ask the owner, don't decide)

- **Music bed: yes or no?** The reference has none; the source film has a quiet 112 BPM synth groove. Never asked directly.
- **Spoken CTA?** The FRIZER CTA is written on the end card only (the shared spoken CTA voice in `_template/assets/vo/cta/` was not used).

## 14. Where things are

| file | what |
|---|---|
| `config.js` | voice, script `vo[]`, squeeze, music, cues (block 1 = the measured opening, don't touch), sfx, bar, cast, copy |
| `lib/film.js` | the story: the **BEATS** section is yours |
| `lib/kit.js` | the style verbs (`Ulica.make(tl)`): `SH cam whip pushEase · addP addCape sit stand walk stride toChair leaveChair cutting mood boil sway qBubble phonePose · opening marquee · barState barToTop barToBottom barOut · phone() → rise stripeTime duration ticks lock notify drop · signFlip captions endCard` |
| `lib/world.js` | the world and the figure/cape drawings |
| `lib/notif.js`, `lib/iphone.js`, `lib/screens.js`, `lib/cta.js` | the shared notification, phone, portraits, chair logo |
| `index.html` | CSS for captions, bar, phone screens, end card |
| `tools/build.mjs` | voice (edge / elevenlabs / recording, `squeeze`, `oneLevel`) → timing.js → mix → index.html |
| `tools/split-take.mjs` | the one-take → lines splitter |
| `snimak/tts/PROMPTS.md` | the ElevenLabs prompt sheet to fill for the owner |

**Per story you write code only in `lib/film.js` BEATS** (and new props in `lib/world.js`, new shots next to `SH`). Look at
`napravio-si-chairo/lib/film.js` for the full 14-line film: the crowd, couch, angry exit, notebook, double-booking, flying rows.
