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
| **C. recording** | **You** read the script; optionally ElevenLabs *Voice Changer* swaps your voice for another, keeping your pronunciation and rhythm | none (own voice) or ElevenLabs (voice change) | best: real Bosnian, real emotion | the final film |

Previous films ended on **C**: the user's own take, voice-changed into ElevenLabs "Will" (soft, friendly male), with "Brian" and "Sarah" also tried. TTS (B) got Bosnian stress wrong too often; your own reading fixes that because the voice changer keeps *how* you said it.

### A. Stand-in (default)
```
pip3 install edge-tts         # once
npm run build                 # speaks only new/changed lines (cached in assets/vo/)
```
`voice: { provider: "edge", id: "bs-BA-VesnaNeural", rate: "+10%" }`. Use `rate` to speed up or slow down, and `gap` on each line for pauses.

### Setting up ElevenLabs (for B, and for voice change / transcription in C)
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

### C. Your own recording (the plan for now)
**You:**
1. Record the whole script in one take (tips in `NARACIJA.md`).
2. Swap the voice yourself on elevenlabs.io → Voice Changer (Will, Brian, Sarah…), or keep your own voice.
3. Drop the file you want in the film into `snimak/` (e.g. `snimak/naracija-will.mp3`). If you're comparing voices, drop several.

**Claude:**
```
node tools/transcribe.mjs snimak/naracija-will.mp3 --free   # word timings, local Whisper, no account
```
then `voice: { provider: "recording", file: "snimak/naracija-will.mp3", words: "snimak/naracija-will.json" }`
in `config.js`, fixes each `vo[].say` to match what you actually said, and runs `npm run build`. The film runs
on *your* rhythm; the `gap` values are ignored, since your pauses are kept.

**Several speakers, one file each** (each person reads only their own lines, in script order, ~1 s between lines):
`voice: { provider: "recording", files: { nar: { file: "snimak/narator.m4a", words: "snimak/narator.json" }, kenan: {…}, … } }`
(keys = the lines' `who`). Each file is transcribed on its own; the build matches that speaker's lines letter by letter,
cuts each line out at the silences around it (the audio decides the cut, not Whisper), keeps 0.06 s before / 0.2 s after
with short fades, and lays the lines out with each line's `gap` (the takes are separate, so the film's pauses come from
config; each line keeps its own inner rhythm). A line said twice: delete the earlier take's words from that `.json`.

**One file per line** (e.g. ElevenLabs v3 takes generated by hand, saved as `snimak/tts/v01.mp3`, `v02.mp3`…):
`voice: { provider: "recording", lines: "snimak/tts/{id}.mp3", tempo: { nar: 1.12 } }`. Transcribe each file
(`node tools/transcribe.mjs snimak/tts/v01.mp3`: ElevenLabs Scribe; `--free` = Whisper), which writes `v01.json` next to it.
The build trims each file to its first/last sample over −50 dBFS (+ `line.head` 0.015 s / `line.tail` 0.06 s, short fades),
`line.from` / `line.to` (file seconds) skip a breath at either end, `tempo` (number, `{ who: n }`, or `line.tempo`) speeds a
file up with atempo (pitch kept), and the lines are laid out with `gap`. `say` must match what the take actually says.

The build matches the script to the transcript **letter by letter**, so the transcriber splitting or mishearing
a word ("Zam si" for "Zamisli") doesn't break anything. If a line was said differently from the script, the build
stops and shows what it heard there.

`--free` now splits the file at its pauses and transcribes each chunk on its own (Whisper drifted up to 1.4 s
around long pauses when given the whole file; `--whole` = old behaviour).

**Timing accuracy:** free Whisper's Bosnian word times can be **0.3–0.5 s off** (measured on the stalni recording against ElevenLabs
Scribe). That's fine for scene changes; a tap or a word landing exactly on a spoken word may need a nudge in `cues`.
If that gets annoying, an ElevenLabs API key in `.env` lets `node tools/transcribe.mjs <file>` (no `--free`) use
Scribe, which was spot on. It costs a few cents a run.
(`tools/voice-change.mjs` does the swap from the command line too, with the same key, if you'd rather not click through the website.)

---

## 5. House rules (learned from earlier films; add to these)

**Story**
- The viewer must always know what's going on and why. No abstract devices that need explaining.
- One idea per shot, held long enough to read. One app selling point per film.
- Open on a first-frame hook: full light, something already on screen (frame 0 is the thumbnail), a line about the viewer.
- Sell the emotion first, the feature second.

**Text**
- Put text where the eye already is (on or right next to the action), never parked at the top of the frame.
- During an app demo **the app does the talking**: no titles or subtitles above the phone. Steer the eye *on the screen*:
  the header shows first (so you know which screen it is), then a **white stripe** passes over the key text
  (the text keeps its colour). No red circles.
- No running labels and no closing slogans on top of the action. Text never moves while it's being read.
- Subtitles: solid dark box just below the centre, in the safe zone, only on the problem/story part.

**Motion**
- One continuous smooth move. Stepped or "wait, then jump" motion reads as lag.
- Shorten a scene by cutting actions, not by speeding them up.
- Effects dissolve, they never vanish in one frame. Never two copies of a character on screen.

**Sound**
- Every tap and every thing that lands gets its own sound, but **one sound per story beat**: never stacked.
- Real, soft, physical sounds (click, paper, haptic) over synthetic hits, sub-drops or cartoon boings.
- Music never drops out at a cut; payoff moments sound big and energetic.

**Brand**
- Ink `#141414`, deep `#0b0b0b`, cream `#F2EFE6`, accent `#515151`. Plus Jakarta Sans 600–800, tight tracking.
- End card: dark, the chair logo draws itself stroke by stroke, "Chairo", two short lines, `chairo.app`.
- Generic messenger only (no WhatsApp/Viber/iMessage look). No logo in a corner. No emoji in titles.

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
tools/build.mjs  voice → timing.js → mix.wav (+ stems) → index.html
tools/final.mjs  newest render + the exact mix.wav → …-final.mp4, prints loudness (older CLIs rendered audio ~4 dB quiet)
tools/tts.py, voice-change.mjs, transcribe.mjs, env.mjs   voice helpers (§4)
assets/fonts     Plus Jakarta Sans + Inter (latin + latin-ext for č ć š ž đ)
assets/sfx       the shared sound library (clicks, haptic, pops, whoosh, buzz, chime, page flip, ambiences…)
assets/vo        GENERATED voice cache · assets/audio  GENERATED mix + stems · snimak/  your recordings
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
