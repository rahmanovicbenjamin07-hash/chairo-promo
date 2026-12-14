# Build handoff 2: voice, timing and SFX done; picture NOT started (context limit)

Read `handoffs/build-1.md` first. It holds the engine line references, the shop layout and the plan for each file. This note covers only what changed since.
No render was made. No preview server was started. Nothing was committed.

## Done since handoff 1
- **Orchestrator decisions applied:**
  - The booking runs under v07–v08 (the v08 gap is 0.08).
  - The QR stays on the door sticker.
- **config.js is rewritten for this film.**
  - `vo[]` is NARACIJA word for word, with TTS-only `speak` respellings:
    - v03: no quote marks spoken
    - ann3: "Savršen fejd!"
    - v12: "frizer" lower case
  - `who` per line.
  - The announcer has a per-line `af` (pitch ×0.9 + a short echo).
  - Full cue list from words (hook, capeOff, toWin, doorBang, point, leoFace, chairDrop, honk1, twitch, flick, fight, hit1–3, honkF, finish, fadeMid, land, snap, sticker, scan, webIn, tapLeo/Svc/Time, done, outrage, jacket, dark, ext, lock, car, morning, cape, cta, ctaAll, filmEnd).
  - Copy: `hookText`, `sticker`, `cta` (quick + glass + chip, no logo), `web` (book.ts copy; days pon 14 = full/greyed, uto 15 picked; 09:00).
  - `sfx` is still EMPTY (only the taps list).
  - `music.style: "fight"` does not exist in build.mjs yet, so the mix has NO music.
- **tools/build.mjs:**
  - New `edgeMix` provider: the unison v10 = 3 edge takes amixed 0/25/50 ms apart, word times from part 1.
  - The ElevenLabs branch is removed.
- **Voice casting (edge only):**
  - Leo: bs-BA-GoranNeural +8%
  - Levat 1: hr-HR-SreckoNeural +12% +8Hz
  - Levat 2: bs-BA-GoranNeural +6% −16Hz. sr-RS-NicholasNeural came back as gibberish in Whisper, so it was dropped.
  - Levat 3: hr-HR-SreckoNeural −2% −22Hz
  - Announcer: Goran −6% −6Hz, then asetrate ×0.9 / atempo 1.111 / aecho
  - v10: Srecko +8Hz + Goran −16Hz + Srecko −22Hz
  - Weakness: only 2 base voices exist (Goran and Srecko), so the levati are told apart by pitch only.
- **`npm run build` works:** film **35.9 s**, mix −14.1 LUFS, true peak −1.6 dBTP (voice + taps only, no music yet).
  - Line times (s): v01 0–3.49 · v02 3.55–6.25 · v03 6.31–8.70 · v04 8.65–10.78 · v05 10.84–13.61 · ann1 13.71–14.67 · ann2 16.97–17.90 · ann3 18.80–20.05 · v06 20.65–22.11 · v07 22.17–24.44 · v08 24.52–25.41 · v09 25.47–26.55 · v10 29.45–31.07 · v11 31.13–33.14 · v12 33.22–35.30
  - Sound-only stretches (script-designed): the fantasy hits (14.67–16.97), the snap (20.05–20.65), the 20:00 exterior + the whip to the morning (26.55–29.45).
- **Transcription check** (`transcribe.mjs --free`, run on scratch copies; it overwrites `<file>.json`, so NEVER run it on assets/vo directly):
  - OK: v01, v02 ("nastrojicu" = run together), v04 (after the voice swap), v05, v08, v09, v11, ann1, ann2.
  - Probably Whisper mishearings, ear check: v03 "Niselam, niradiš li", v06 "jesti" for "jesi", v07 "Limk", v10 "maestroje" for "majstore", v12 "Frizero".
  - ann3: the raw take reads "Savršen fejt". With the pitch effect, Whisper heard "Savoštven fiet". The effect was softened (×0.9, a lighter echo) but not re-checked. Ear check, or drop the pitch on ann3 only.
- **CC0 SFX downloaded to assets/sfx/dl** (Freesound HQ previews, CC0 1.0 checked on each page):

  | file | Freesound | title | user |
  |---|---|---|---|
  | whip-crack.mp3 | 529925 | Whip Crack | SciFiSounds |
  | spray.mp3 (8 s, slice it) | 636526 | BarberSprayBottle | AlamCR |
  | birds.mp3 (7 s) | 851731 | Little Bird Tweeting | IENBA |
  | dizzy-whistle.mp3 | 403002 | classic dizzy take slide whistle | martian |
  | switch.mp3 | 440499 | Light Switch Turn Off Sound | ChrisTutorials |
  | rec-stop.mp3 (4.4 s) | 454719 | RECORD_STOP_001 | G_M_D_THREE |
  | rec-scratch.mp3 (0.7 s) | 668909 | Vinyl Scratch | ChuckChuckGoof |

  Earlier copies:
  - punch-u*/k*: Freesound 259714 unfa, 503277 Kinoton (CC0)
  - bell-ding.wav: from jaran-bez-reda
  - boing-*.wav: telefon-otkaz
  - spill/tumble: Freesound 319418 / 666249 (CC0)
  - Repo sounds: assets/sfx/es/horn-cut.wav (honk), doorbell-cut.wav, lock-cut.wav, clipper-cut.wav; x/door-kick.mp3, x/bang-wall.mp3.

## Next steps
1. **build.mjs music style "fight"**, modelled on frizer's "seen" block (≈ line 900):
   - trap/drill at 140 BPM until `cues.fight`
   - an arcade track (square-wave lead, fast drums, ~170 BPM) from `fight` to `snap`, with a kick + crash on hit1/hit2/hit3/land
   - a dead cut at `snap` (≤ 0.4 s; rec-scratch + room tone fill it)
   - back at `pointDoor`, a lift at `dark`, up through the CTA
2. **config.sfx:**
   - doorBang: door-kick + doorbell
   - honk1 / honkF: horn-cut
   - fight: bell-ding
   - hit1: punch-k2 + clipper-cut
   - hit2: whip-crack
   - hit3: spray, then a tumble/thud
   - land: birds
   - snap: rec-scratch
   - dark: switch
   - lock: lock-cut
   - car: a car door (find CC0, or use x/door-kick quietly)
   - morning / whips: whoosh-short
   - cta: whoosh + pop
   - Ambience: shop-ambience under the shop scenes (it keeps sound going at the snap).
3. **lib/world.js** per build-1.md. Add `st.rot` to people2d pose for spins.
4. **index.html:** port ja-sam-prvi's head/CSS (.hk, #bub, .wb from kako-radi), mount the HUD + phone + `ChairoCTA.mount` / `animate`.
5. **lib/film.js:**
   - the headline + the HUD
   - Levat 1's held phone (iPhone in a world layer + round hands like armsPhone)
   - the web flow on c.webIn / tapLeo / tapSvc / tapTime / done (Screens.reveal or the kako-radi `next()` pattern; taps ≤ 0.05 s)
6. **Check, render, review:**
   - build → check → `tools/qa-snap.sh "<times>" snaps/` at the SPEC QA moments → fix what the snapshots show
   - `npm run render -- -o renders/v1.mp4 --no-browser-gpu` (if 0.9.94 supports it) → `npm run final`
   - freezedetect / silencedetect / a 0.5 s frame sweep
   - REVIEW Round 1 with the licences above
