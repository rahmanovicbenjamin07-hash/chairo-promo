# Build handoff 1 (paused by the owner): setup and research done, no film code written yet

The owner asked for a pause. No render was started, no preview server was started, and nothing is still running.

## Done
- **Read:** SPEC, NARACIJA, memory.md, ja-sam-prvi config/index/REVIEW (rounds 5–6), and the parts of world2d.js / people2d.js that matter:
  - helpers: lines 17–66
  - makeSet: 167–181
  - shopSet: 432–566
  - talk/blink: 905–913
  - camera: cam / mixC / drift / whipIn / whipOut / jolt (≈916–922)
  - applySet / renderAt with motion blur: ≈1001–1050
  - bubbles: ≈1052–1092
  - stationPhone / finish: ≈1101–1125
  - also read: frizer-me-ostavio's handoff and the kako-radi web-booking code (`kako-radi/lib/film.js` 882–1000, `kako-radi/config.js` `web:` at line 388, `.wb` CSS in `kako-radi/index.html` ≈131–160).
- **Copied into tri-levata/:**
  - lib: people2d.js, fit.js, iphone.js. The template's people.js and notif.js were removed. Kept: cta.js (glass quick CTA), screens.js, film.js (template, to be replaced).
  - tools:
    - build.mjs comes from frizer-me-ostavio. It is ja-sam-prvi's builder plus per-speaker `who`, `line.speak`, `line.af` (ffmpeg filter per line) and voice `pitch`.
    - qa-snap.sh and qa-snap.cjs are the macOS ports from mama-iz-malmoa.
    - qa-sheet.sh, safezone.mjs, sara-words.mjs (build.mjs imports it) and final.mjs come from ja-sam-prvi.
  - assets: fonts (incl. Geist); ja-sam-prvi sfx (incl. x/ and es/: horn-cut.wav = honk, doorbell-cut.wav, lock-cut.wav, clipper-cut.wav, door-kick, bang-wall).
  - assets/sfx/dl:
    - punch-u*/k* (pljacka, CC0: Freesound 259714 unfa, 503277 Kinoton)
    - bell-ding.wav (jaran-bez-reda)
    - boing-*.wav (telefon-otkaz)
    - spill.mp3 / tumble.mp3 (dvoboj, CC0: Freesound 319418, 666249)
- **Untouched so far:** config.js, index.html, lib/film.js are still the template's. `npm run build` / `npm run check` have NOT been run.

## Next steps
1. **config.js:**
   - voices (edge only):
     - Leo: bs-BA-GoranNeural +8%
     - L1: hr-HR-SreckoNeural +12% +6Hz
     - L2: sr-RS-NicholasNeural +6% (TEST: memory says sr-RS once came out as gibberish; if it does, use Srecko −8Hz)
     - L3: Srecko about −20Hz at ~0%
     - announcer: one voice with `af` "asetrate=24000*0.8,aresample=48000,atempo=1.25,aecho=0.8:0.7:90|160:0.35|0.22"
   - v10 unison: add an `edgeMix` provider to build.mjs (3 tts.py takes, amix with 0/25/50 ms delays, the alignment from part 1).
   - Remove the ElevenLabs branch.
   - CTA: `cta.quick + glass + chip`, start = L.s("v12") − 0.1; filmEnd = max(start + 2.7, L.e("v12") + 0.6).
2. **Planned gaps** (seconds; script-designed sound-only stretches, music and sfx cover them):
   - before ann2: ≈2.3 (uppercut 0.25 after ann1, cape whip +0.75, honk +0.55, spray/slip +0.4)
   - before ann3: ≈0.9
   - before v06: ≈0.6 (scratch + deadpan picture)
   - before v08: ≈1.3 (the web flow: scan, Leo, service, today greyed / Sutra preselected, 09:00, Termin je zakazan)
   - before v10: ≈2.9 (lights out, 20:00 exterior lock + car + cura smile, whip to the 09:00 morning)
   - every other line: ≤ 0.1, and v04 at −0.05 (it cuts in)
3. **lib/world.js** (new and compact; do NOT adapt the whole world2d.js):
   - Use the engine pieces listed above.
   - Shop layout (wall at Z 1400, GY 600):
     - window left, x −1300..−950, with the night street + the cura's car and headlights
     - chair + mirror at about x −700, next to the window, so the v04 honk is in frame
     - analog clock at about x 150, y −200
     - glass door x 450–650: sticker "ZAKAŽI ONLINE" + QR + "chairo.app/book/LEO", OTVORENO/ZATVORENO sign, bell
     - light switch at about x 700
     - bench under the window
     - price board at about x 1000
     - herringbone floor
   - Two palettes: night (19:55) and day (09:00).
   - Sets: shop (night), shopD (morning), street (night exterior: shop front, the car at the kerb, cura in the window).
   - Fantasy = the shop set with a tint plus a DOM HUD (LEO vs LEVATI ×3 bars, timer 19:56, combo, CURA bar, our own announcer type). Add `st.rot` to people2d pose for spins.
   - Leo uses LOOK.leo / leoClip from world2d line 71, unchanged; give him a jacket look for v09.
4. **lib/film.js:**
   - the headline `.hk .tape` "FRIZER, 19:55" + `.lab` "CURA ČEKA U AUTU."
   - the HUD
   - L1's phone held in his hands: back view, the iPhone DOM inside a world layer, round hands like `armsPhone`
   - the web booking markup ported from kako-radi (days: pon 14 greyed, uto 15 picked; 09:00)
   - `ChairoCTA.mount` / `animate`
5. **Check, render, review:** build → check → qa-snap at the SPEC QA times → render with `--no-browser-gpu` → final.mjs → freezedetect / silencedetect / 0.5 s sweep → REVIEW Round 1.

## Open issues / decisions
- **Still needed: Freesound CC0 sounds** for the cape whip crack, spray squirt, cartoon birds and the record scratch. `_template/assets/sfx/scratch.wav` is probably a pencil scratch, not a record scratch.
- **The voice gap before v08 (~1.3 s) breaks the gap ≤ 0.1 rule** because of the SPEC order: book first, then "A što ne danas?!". The alternative is to run the flow under v07–v08. The orchestrator should confirm.
- **The 20:00 sequence plus the morning whip is ~2.9 s with no voice** (the script intends it).
- **The QR code on the door sticker:** the SPEC asks for it, but memory says "No QR in client-facing films". It is kept as the shop's own print, per the brief.
