# Chairo video template

A clean starting point for a Chairo promo: a 1080 × 1920 HyperFrames film that is **timed by its voiceover**.
You write the script, a voice speaks it, the build measures every word, and the picture and sound hang off those words.
Change a line, rebuild, and everything moves with it.

It is a small working film (hook → turn → one app moment → end card, ~15 s), so you can see every part working
before you replace it.

```
./new-video.sh otkazivanje "Otkazivanje termina"     # from the repo root: copies this folder, renames it
cd otkazivanje && npm run build && npm run dev        # build the voice + timing, open the Studio preview
```

---

## 1. Workflow: from idea to final file

Every film goes through these steps in order. The **⏸** steps are where *you* decide; nothing after one starts until you have answered it.

| # | Step | Who | Output |
|---|------|-----|--------|
| 1 | **Pitch**: one sentence: *who feels what, and which app feature fixes it* | you | a line in chat |
| 2 | **Directions**: Claude proposes 2–3 directions, each built to the **same depth**: look, music mood + BPM, the hook line, length, and one still frame | Claude | 2–3 frames + a paragraph each |
| 3 | ⏸ **Pick** a direction (or mix: "A's look with C's hook") | you | |
| 4 | **SPEC.md**: the brief, filled in from the pick (see §2) | Claude, you approve | `SPEC.md` |
| 5 | **Script**: `NARACIJA.md` + `config.js → vo[]`, read out loud and timed | Claude drafts, you edit | ≤ 30 s of words |
| 6 | ⏸ **Approve the script**: the words are the skeleton; changing them later re-times everything | you | |
| 7 | **Animatic**: stand-in voice (free), every scene blocked in, rough. Proves the timing and the story | Claude | `renders/v1.mp4` |
| 8 | ⏸ **Round 1 review** (see §3) | you | notes in `REVIEW.md` |
| 9 | **Build out**: real scenes, app screens, sound, music | Claude | `v2`, `v3`… |
| 10 | **Real voice**: record (or pick the ElevenLabs voice), rebuild; the picture re-times itself (§4) | you + Claude | |
| 11 | ⏸ **Final review** | you | |
| 12 | **Deliver**: `npm run render` → `node tools/final.mjs` → `renders/…-final.mp4` | Claude | the file you post |

Why this order: the story and the words fail more often than the animation does. A rough animatic with a fake
voice shows "too fast / confusing / the app part rushes" in minutes, before hours go into polish.

### Exploring different directions
- **Same film, two takes**: make a branch per take (`git switch -c otkazivanje-b`), or copy the folder (`cp -R otkazivanje otkazivanje-b`) if you want both open side by side in the preview.
- **Direction frames** (step 2): Claude builds one representative still per direction inside the new folder,
  so you're comparing real frames, not descriptions.

---

## 2. What is in SPEC.md (and how to adjust it)

`SPEC.md` is the brief. Each field has a short "how to fill this" comment inside the file. Here is what each one is *for*:

| Field | What it decides | Tips |
|-------|-----------------|------|
| **GOAL** | The feeling → the lesson → the line the viewer leaves with | If you can't say it in two sentences, the film will be confusing. Emotion first ("a client went elsewhere, you lost money"), feature second. |
| **AUDIENCE** | Who, where, which language, sound on or off | Barbers vs clients changes everything: whose phone, whose problem. |
| **OUTPUT** | Size, fps, max length | Default 1080×1920, 30 fps, ≤ 30 s. `config.js → maxLength` enforces it. |
| **ONE SELLING POINT** | The single app feature the film proves | One per film. Must be true in the real app (§6). |
| **LOOK** | Ground colours, style (illustrated / 3D / footage), type, end card | Name a repo film as a reference: `stalni` (flat illustrated), `off-the-clock-e` (3D room), `kosa-raste` (paper/calendar), `poruke-vs-chairo-b` (two phones). |
| **OBJECTS** | Every thing on screen | If it isn't listed, it shouldn't appear. These names become `config.js` names. |
| **MOTION** | Movement *rules* (cuts vs moves, how taps look, how text arrives) | Rules, not shots: they keep the film consistent. |
| **SHOTS** | The film beat by beat, **per voice line** (v01, v02…) | Not seconds: the voice decides the seconds. One idea per shot. |
| **SOUND** | Voice, music, the few sounds that matter | One sound per story beat. |
| **BANNED** | What must never appear | Starts from the house list (§5); add film-specific ones. |
| **QA** | Moments to snapshot and check | After the first build, use real seconds from the build output. |

**To adjust the format itself**, edit `_template/SPEC.md`: every new film copies it. Add fields that keep coming
up (e.g. `CTA:` if you start ending films on different calls to action); delete ones you never use.

---

## 3. Revision process

1. **Watch** the render (or scrub live with `npm run dev`). Watch it once on your phone at real size, sound on.
2. **Write notes** in `REVIEW.md` → newest round, with timestamps and feelings in your own words:
   "0:04 I don't get what the bubbles are", "the app part is too fast", "the tap sound is weak". Feelings are
   fine; Claude turns them into fixes.
3. **Claude fixes**, rebuilds, checks (`npm run check`, 0 errors), looks at snapshots of the changed moments,
   renders the **next numbered version** (`renders/v3.mp4`, never overwriting), and fills in the round:
   what changed, what was measured, what it couldn't verify (sound is measured, not heard), the weakest shot, edit points.
4. Repeat. A note that applies to *every* film ("highlights must be a white stripe") goes into §5 House rules
   here, so the next film starts with it.

Commit after each round you're happy with (`git commit -m "otkazivanje: round 3"`), so you can always go back.

---

## 4. Voiceover

**Do you need ElevenLabs?** No, not to start. There are three modes and you switch between them with one line in `config.js → voice`.
The film re-times itself every time.

| Mode | What it is | Account? | Quality (Bosnian) | Use it for |
|------|-----------|----------|-------------------|-----------|
| **A. edge** (stand-in) | Microsoft neural voices "Vesna" (f) / "Goran" (m), spoken from the text | none, free | clear but robotic | every draft, animatics, testing script changes |
| **B. elevenlabs** (TTS) | ElevenLabs speaks the text in a chosen voice | ElevenLabs + API key | natural voice, but Bosnian accent/stress is hit-and-miss | when you can't record |
| **C. recording** | Audio files you bring: **your own reading** (one take, or one per speaker), or **ElevenLabs v3 takes** made by hand on the website, one file per line | none, or ElevenLabs (v3 takes / Scribe) | best: real Bosnian, real emotion | the final film |

Earlier films ended on **C** with the user's own take voice-changed into ElevenLabs "Will"; `poziv/` ended on **C** with
ElevenLabs **v3** takes, one file per line. API TTS (B, multilingual v2) got Bosnian stress wrong too often.

### A. Stand-in (default)
```
pip3 install edge-tts         # once
npm run build                 # speaks only new/changed lines (cached in assets/vo/)
```
`voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+10%" }`. Use `rate` to speed up or slow down, and `gap` on each line for pauses.
Several speakers: give each line a `who` and add `voices: { <who>: { id, rate } }` (merged over `voice`; works for B too).

### Setting up ElevenLabs (for B, and for transcription with Scribe in C)
1. Make an account at elevenlabs.io. The **free plan doesn't allow commercial use** (as far as I know; check their current terms). A promo for Chairo is commercial, so the final voice needs at least the cheapest paid plan. Free is fine for trying voices.
2. Profile → **API Keys** → create a key.
3. Put it in a file named `.env` in the **repo root** (it is gitignored, so it never gets committed):
   ```
   ELEVENLABS_API_KEY=sk_...
   ```
4. Pick a voice in the ElevenLabs Voice Library, then **Copy voice ID**.

### B. ElevenLabs text-to-speech
```js
voice: { provider: "elevenlabs", id: "<voice id>", model: "eleven_multilingual_v2", language: "bs",
         settings: { stability: 0.45, similarity_boost: 0.8, style: 0, use_speaker_boost: true } },
```
`npm run build`. Each line costs credits once and is cached. If a word is stressed wrong, respell it in `say` (e.g. "Čero" for Chairo) and use `cap` to keep the subtitle spelled correctly.

### C. Recordings (your voice, or ElevenLabs v3 takes)
Three layouts, all in `config.js → voice` (commented examples there). Every file needs its word times next to it
(`node tools/transcribe.mjs <file>` → `<same name>.json`).

| Layout | `voice` | Film timing |
|---|---|---|
| **one take** (everything, in script order) | `{ provider: "recording", file, words }` | your pauses; `gap` ignored |
| **one take per speaker** (`vo[].who`) | `files: { nar: { file, words }, barber: { file, words } }` | each line cut out at the silences around it (short head/tail, fades), laid out with `gap` |
| **one file per line** | `lines: "snimak/tts/{id}.mp3"`, `tempo: { <who>: 1.1 }` | trimmed to its speech, laid out with `gap` |

Per line (one file per line): `file` (its own take instead of `{id}`), `from` / `to` (seconds in the file: skip a breath),
`head` / `tail` (seconds kept around the speech), `tempo`, and **`join: true`**: the line continues the *previous* line's take
(same `file`, its `to` at the pause, `tail: 0`): it starts sample-exactly where that one ends, no fade at the seam, one
level, `gap` ignored. Use it when one thought spans two lines (two subtitles, two cues, one breath).

**You** (own voice): record the script in one take, or one take per speaker (tips in `NARACIJA.md`), and drop the files
into `snimak/`. **Don't** run it through ElevenLabs *Voice Changer*: it mangles Bosnian.

**ElevenLabs v3 takes** (website, Text to Speech → *Eleven v3*): one file per line, emotion via `[tags]`
(`[playful] Zamisli da si frizer.`), 3–4 takes each, keep the best. A thought that spans two lines is generated as **one**
take and split with `to` + `join`; two separate takes don't join into one sentence. Example prompt sheet: `poziv/TTS-PROMPTS.md`.

**Claude:**
```
node tools/transcribe.mjs snimak/naracija-will.mp3 --free   # word timings, local Whisper, no account
```
then sets `voice` (one of the layouts above) in `config.js`, fixes each `vo[].say` to match what was actually said,
and runs `npm run build`. With one take the film runs on *your* rhythm (`gap` ignored); otherwise `gap` sets the pauses.

`--free` splits the file at its pauses (≥ 0.45 s under −38 dB) and transcribes each piece on its own (pieces under 0.2 s
are skipped: Whisper hallucinates on clicks and breaths), because Whisper's times drift around long pauses. `--whole`
transcribes the file in one pass (the old way).

The build matches the script to the transcript **letter by letter**, so the transcriber splitting or mishearing
a word ("Zam si" for "Zamisli") doesn't break anything. If a line was said differently from the script, the build
stops and shows what it heard there.

**Timing accuracy:** free Whisper's Bosnian word times can be **0.3–0.5 s off** (measured on the stalni recording against ElevenLabs
Scribe). That's fine for scene changes; a tap or a word landing exactly on a spoken word may need a nudge in `cues`.
If that gets annoying, an ElevenLabs API key in `.env` lets `node tools/transcribe.mjs <file>` (no `--free`) use
Scribe, which was spot on. It costs a few cents a run.
(`tools/voice-change.mjs` still does a Voice Changer swap from the command line, but see above: not for Bosnian.)

## 4b. End CTA (lib/cta.js)

Every film ends the same way, so it is one component: dark ground → kicker **"Besplatno / za tvoj salon"** →
FRIZER typed (a comment pill, or a DM thread with "Chairo") → big 3D **FRIZER** with the two lines and the yellow
**"besplatno za tvoj salon"** chip → a stream of people who sent it floating up behind (social proof) → it lifts away →
the chair draws itself stroke by stroke, "Chairo", two lines, `chairo.app`. Every time comes from the CTA voice lines.

**Switch the mode** with one field in `config.js`:
```js
cta: { mode: "comment", ask: true, closeLines: ["Šišaj.", "Ne dopisuj se."] },   // or mode: "dm"
```
| mode | voice line | on screen |
|---|---|---|
| `comment` | "Napiši frizer u komentar… i dobij je besplatno!" (`assets/vo/cta/cta-comment.mp3`) | "Dodaj komentar…" pill → FRIZER → "Napiši / FRIZER / u komentar" |
| `dm` | "Pošalji nam frizer u DM… i dobij je besplatno!" (`assets/vo/cta/cta-dm.mp3`) | DM thread "Chairo", "Poruka…" → sent bubble + "Poslano" → "Pošalji nam / FRIZER / u DM" |

`ask: true` puts "Hoćeš li je za svoj salon?" (`cta-ask.mp3`) first. Other options: `names` / `words` (the stream),
`lines: { l1, l2 }` (above / below FRIZER), `kicker`, `chip`, `bpm` (snap the close to the beat), `hold` (min seconds after the last word),
`word`, `url`, `zIndex`. The defaults are the copy from poziv / sletis-s-mora / koliko-je-fade; don't invent new UI copy.

**The voice is shared**: the owner's final ElevenLabs v3 takes (narrator **Katie**) live in `assets/vo/cta/` with their Scribe
word times (`<name>.json`), and `./new-video.sh` copies them into every new film. The lines carry `file:`, so
`tools/build.mjs` places them from those files in **every** voice mode (edge / ElevenLabs / recordings); the rest of the film
can stay a stand-in. A line whose file doesn't exist yet is spoken by the stand-in voice in TTS modes (the build says so).

**The DM line** is Katie's ElevenLabs v3 take from koliko-je-fade (`koliko-je-fade/snimak/tts/v07.mp3`), prompt:
```
[excited] Pošalji nam frizer u DM... [emphatic] [joyful] i dobij je besplatno!
```
To replace it: save the new take as `_template/assets/vo/cta/cta-dm.mp3`, run `node tools/transcribe.mjs assets/vo/cta/cta-dm.mp3` (Scribe) from `_template/`,
commit both, and copy them into any DM film's `assets/vo/cta/`. If the take says "DM" and the script says "di-em", the build still
matches (letter by letter); the send lands on that word.

**API** (`lib/cta.js`, loaded before `config.js` in `index.html`; `build.mjs` loads it too):
```js
// config.js
window.Z.vo.push(...window.ChairoCTA.vo(window.Z.cta));                          // the CTA lines (ids ctaAsk, ctaLine), last
cues: (L) => { …; Object.assign(c, window.ChairoCTA.cues(L, window.Z.cta, { start: L.e("v04") + 0.15 })); return c; }
//   → cta, ctaFree, ctaIn, ctaKeys[], ctaPost, ctaFinal, ctaChip, brand, endIn, endLogo, endWord, endLines, endLine2, endUrl,
//     filmEnd (build.mjs sets the film length from it, so endHold / endSeconds stay 0). start = when the dark comes down.
// lib/film.js
ChairoCTA.mount($("#root"), Z.cta);   // injects its DOM + CSS (ids/classes prefixed cc-, brand colours from window.CHAIRO)
ChairoCTA.animate(tl, c, Z.cta);      // adds everything to the film's one paused timeline
```
Sounds hang off its cues in `config.js` (`cta` whoosh, `ctaKeys` key presses, `ctaPost` pop, `endWord` chime). The scene before it
can end at `c.ctaFree` (the dark is fully down by then). The CTA runs ~9–10 s after its first line, so `maxLength` is 40.

---

## 5. House rules (learned from earlier films; add to these)

**Never** (owner, 2026-12-29)
- **No rough versions**: never show voices over still pictures or an animatic. After the script is approved the first thing the owner sees is the real animated film, checked by us.
- **No phone floating over a blurred scene**: a person in the sharp scene holds it out to us with a stretched arm (`lib/handphone.js` `grip`).

**Story**
- **Build the story as loops** (owner's framework):
  1. **Stakes:** a hero to root for, something at risk, and urgency.
  2. **A big question** the context makes pop up.
  3. **A head fake:** the viewer assumes A, then the story snaps to B.
  4. **A rehook:** the next loop opens straight away.

  Aim for cascading loops. Write the loop chain before the lines.
  The hero is on screen from frame 0. No stretch of pure explanation.
  Chairo should be the B of a head fake, not a demo segment.
- The viewer must always know what's going on and why. No abstract devices that need explaining.
- One idea per shot, held long enough to read. One app selling point per film.
- Open on a first-frame hook: full light, something already on screen (frame 0 is the thumbnail), a line about the viewer.
- Sell the emotion first, the feature second.

**Text**
- Put text where the eye already is (on or right next to the action), never parked at the top of the frame.
- During an app demo **the app does the talking**: no titles or subtitles above the phone. Steer the eye *on the screen*:
  the header shows first (so you know which screen it is), then a **white stripe** passes over the key text
  (the text keeps its colour). No red circles. The stripe is a bright, soft-edged, slightly skewed white band (~40–60 %)
  that sweeps ACROSS and leaves, drawn behind the text: never a band resting on the row (it reads as a grey selection box).
  The band follows the element's corner radius (clip to it): never a hard rectangle over a rounded button, never a ring
  around a filled button (sweep inside the button, behind its label, a little lighter).
- No running labels and no closing slogans on top of the action. Text never moves while it's being read.
- Subtitles: solid dark box just below the centre, in the safe zone, only on the problem/story part.

**Motion**
- One continuous smooth move. Stepped or "wait, then jump" motion reads as lag.
- Shorten a scene by cutting actions, not by speeding them up.
- Effects dissolve, they never vanish in one frame. Never two copies of a character on screen.
- A tap is answered at once: the next screen starts moving ≤ 0.05 s after the press, the finger dot lands only ≈ 0.1 s before
  it and lifts right after (kako-radi round 17: a dot resting 0.3 s on the button before anything moved read as a pause/lag).
- No leftover frames: after a cut, nothing from the old scene shows for even one frame; no double exposures. Hands hold the phone with fingers OVER the frame. A character's face parts move as one with the head. An object that grows/moves keeps the same render the whole way (no look switch). Check every frame (frame diff) before a render goes to review.

**Transitions** (sletis-s-mora v5: "I get so lost and overwhelmed")
- Calm and easy to follow: a gentle eased push (≤ ~1.2×), the action happening in the same place, or a soft dissolve (≥ 0.4 s). Never a camera roll, a whip, or a zoom through a phone/screen into the next scene. The viewer must always know where they are.

**Sound**
- Every tap and every thing that lands gets its own sound, but **one sound per story beat**: never stacked.
- Real, soft, physical sounds (click, paper, haptic) over synthetic hits, sub-drops or cartoon boings.
- Music never drops out at a cut; payoff moments sound big and energetic.
- Overlapping voices (a pile-up of clients) are mixed at different levels and places: one lead voice loud and near the centre, the rest quieter and wider, the furthest also duller (`vo[].vol / pan / lp`). Never five equal voices (sletis-s-mora v5).
- Music is energetic by default (≈108 BPM, kick + claps, driving bass), never a chill bed. Strike-throughs and similar accents get a soft, pleasant sound, never a harsh scratch.

**Phone notifications** (napravio-si-chairo v3: "this one is hella weird"; pljacka v1: "so dumb")
- Every push on a phone uses `lib/notif.js` (`ChairoNotif`), never a one-off design: the real iOS card at TRUE scale on the
  `lib/iphone.js` phone (frosted dark, Chairo chair icon, bold title, body under it, "sada" on the right). Scale the phone, never the card.
  `ChairoNotif.inject()` once, `ChairoNotif.html({ id, title, body, time, top })` into the screen, `ChairoNotif.arrive(tl, "#id", c.ban, { shake: "#phoneHost" })`
  for the standard arrive (slide down, soft overshoot, phone buzz; put haptic.wav on the same cue in config.js sfx). Copy from app truth (§6):
  "Novi termin" / "Mirza: Fade, pet 23.10. u 17:00" (barber), "Termin uskoro" / "Fade · Kenan, danas u 17:00" (client). On the lock screen, never inside the open app.

**Brand**
- Ink `#141414`, deep `#0b0b0b`, cream `#F2EFE6`, accent `#515151`. Plus Jakarta Sans 600–800, tight tracking.
- End: the glass quick CTA (§4b, `lib/cta.js`, `cta: { quick: true, glass: true, chip }`): over the blurred last scene, "Napiši / FRIZER / u komentar" + the chip + `chairo.app` as one block, then still to the last frame. **No chair logo and no "Chairo" wordmark on top** (owner 2026-12-11: "too big and isnt needed at all"; make it look the same always). The old logo-draw close is retired.
- Generic messenger only (no WhatsApp/Viber/iMessage look). No logo in a corner. No emoji in titles.
- Films a shop posts are made **per shop** (kako-radi round 5): the shop's name + its join CODE from the admin panel live in
  `config.js → shops` and are swapped everywhere (a sign in the shop, app screens, the end card "{shop} × Chairo"); a shop with no
  logo file gets its name as a wordmark. Never invent an address. There is **no web booking and no QR**: clients join with the code.
  Names and codes are auto-fitted (measured glyph widths, `lib/fit.js`), never measured in the page (fonts load after the timeline is built).

**Render glitches (šest klijenata v3)**
- A screen that shows fully and then staggers in (samo-da-pitam r3, "on all videos"): a `fromTo(..., immediateRender:false)`
  stagger only applies its hidden from-state when each item's tween starts. Reveal app screens with `Screens.reveal(tl, sel, t)`
  (`lib/screens.js`), which hides the items 2 ms before the screen appears; do the same pre-hide for any container whose children
  fade in after it shows. Check the first frames after each reveal in a snapshot.
- Never drive a CSS `filter` string (e.g. `brightness() blur()` on the 3D layer) with one GSAP keyframes tween: on seeks it can resolve to
  `brightness(0)` for whole stretches (v3: frames 2–49 black; the "one black frame" of earlier renders was the same bug). Use one
  `tl.set` per frame. If a render shows black frames, snap the same times with `tools/qa-snap.sh`: if the stills are black too, it is the page, not the renderer.

---

## 6. App truth (don't invent features)
- Client booking: pick barber → day → time → **"Zakazano"** (service, price in KM, Dan / Vrijeme / Plaćanje "U salonu", Gdje, "Dodaj u kalendar", "Gotovo").
- Barber push for a new booking: **"Novi termin"**, body like `Mirza: Fade, pet 23.10. u 17:00`; a move is "Termin pomjeren". With the app open there is **no banner**, only a buzz and the bell badge. ("Nova rezervacija" exists only in the design file.)
- Stalni termin repeats every 1–12 **weeks**; the barber makes it, the client accepts it in Obavijesti.
- Names: barber Kenan; clients Mirza, Senad, Adnan, Edin, Tarik, Dino, Faruk, Haris, Emir. Shop "Brko Barber", Ferhadija 12. Prices in KM.
- Sources: the app's own copy (bsaas-app i18n + `supabase/functions/send-push/copy.ts`) and `Dizajn.dc.html` / `dizajn.html` in the repo root.

---

## 7. What's in the folder

```
SPEC.md          the brief (§2)
NARACIJA.md      the script, readable (config.js vo[] is the machine copy)
REVIEW.md        one section per review round (§3)
config.js        THE source of truth: voice, script, cues, sounds, colours, copy
index.html       scenes' HTML + CSS; the audio clip between BEGIN/END:timeline is GENERATED
timing.js        GENERATED by the build: line/word times, subtitles, cue seconds
lib/film.js      the whole film on one paused GSAP timeline, timed from timing.js
lib/iphone.js    iPhone 16 Pro frame: IPhone.create(host, {time, battery}); scale ph.root with GSAP only
lib/screens.js   stock Chairo client screens (lock, booking flow, Zakazano) + portraits
lib/people.js    illustrated faces (People.face) used in stalni/pomjeranje
lib/cta.js       the end CTA + brand close (comment | dm), §4b
lib/notif.js     THE phone notification card + its arrive (ChairoNotif), §5 Phone notifications
tools/build.mjs  voice → timing.js → mix.wav (+ stems) → index.html
tools/final.mjs  newest render + the exact mix.wav → …-final.mp4, prints loudness (older CLIs rendered audio ~4 dB quiet)
tools/tts.py, voice-change.mjs, transcribe.mjs, env.mjs   voice helpers (§4)
assets/fonts     Plus Jakarta Sans + Inter (latin + latin-ext for č ć š ž đ)
assets/sfx       the shared sound library (clicks, haptic, pops, whoosh, buzz, chime, page flip, ambiences…)
assets/vo        GENERATED voice cache (+ assets/vo/cta/: the shared CTA voice, §4b) · assets/audio  GENERATED mix + stems · snimak/  your recordings
```

**Commands**
```
npm run build        voice + timing + audio (run after every config.js change)
npm run dev          Studio preview in the browser (scrub, play)
npm run check        lint + layout + contrast + motion checks (0 errors before any render)
npx hyperframes@0.9.94 snapshot --at 3.2   still frames for QA (snapshots go to .hyperframes/artifacts)
npm run render -- -o renders/v1.mp4         render a numbered version
npm run final        put the exact mix on the newest render + print LUFS / true peak
```

**Where to change what**
- Words / pauses → `config.js vo[]` · when things happen → `config.js cues` · sounds → `config.js sfx / sfxLists / ambience`
- Music → `config.js music` (off / synth bed / your own track); the synth arrangement itself → `tools/build.mjs` "music"
- How a scene looks → CSS in `index.html` · how it moves → `lib/film.js`
- More app screens: lift them from `stalni/lib/scenes.js` (barber agenda, Stalni termin flow, Obavijesti offer, Termini list)
  or `poruke-vs-chairo-b/compositions/duel.html` (messenger + Raspored).
