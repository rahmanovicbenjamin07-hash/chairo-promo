# Build handoff 1: voice, timing, music done; picture NOT started

The build agent stopped at a clean point because its context was nearly full. Most of the context went on reading
ja-sam-prvi's 1125-line `lib/world2d.js`. **No composition code has been written yet.** `index.html`, `lib/film.js` and
`lib/world2d.js` still hold ja-sam-prvi's story. They reference old cues (`c.inShop`, `c.flip`, `c.lapse0` …), so the
page throws in the browser and `npm run check` will fail until they are replaced. No snapshots exist. No REVIEW round has been written.

## Done
- **config.js:** rewritten for this film (the old one is in the scratchpad only; ja-sam-prvi/config.js is the original).
  - `vo[]` is NARACIJA word for word, with one deliberate split: line 11 is now `v11` "Kliknem link, sutra u pola devet." plus `v11b` "Ima me!" (gap 1.2 s). The real web flow runs in that pause and "Ima me!" lands on "Termin je zakazan". Same words; update NARACIJA's note if the orchestrator keeps it.
  - Voices: per speaker, edge only.
    - emir: bs-BA-GoranNeural +10 %
    - tarik: hr-HR-SreckoNeural +12 %
    - leo: hr-HR-SreckoNeural +4 % at −10 Hz
  - v04 has `af` (a phone band-pass EQ).
  - Cues are all computed from words (see the list below), plus the sfx lists.
  - The copy blocks the film needs: `story`, `dm` (9 msgs + Seen), `kemo`, `others`, `inbox` (412), `push`, `endCta`.
  - `web`: the real book.ts bs copy for every step: barber → service → day+time → Tvoji podaci (browser autofill; Emir never used the link, so NOT the "remembered" path) → Upiši kod iz emaila → Termin je zakazan.
- **tools/build.mjs:**
  - `line.af`: a per-line ffmpeg filter.
  - `line.speak`: a TTS-only respelling. Cue words must stay in it.
  - New synth music style `"seen"`: lo-fi Rhodes R&B at 92 BPM until `cues.drop`, then boom-bap, with a riser into the drop.
  - The ja-sam-prvi file/music wiring is gone from config, and `assets/audio/music-dijaspora.wav` is deleted.
- **`npm run build` works:**
  - Film **39.41 s**, mix −14.1 LUFS, true peak −1.9 dBTP.
  - Voice is 8–12.5 dB over the music on every line.
  - The audio was measured, not heard.

### Line timing (film s)
v01 0.00–3.28 · v02 3.34–6.04 · v03 6.10–8.92 · v04 9.00–10.55 · v05 10.61–12.44 · v06 12.50–14.55 · v07 14.60–16.40 ·
v08 16.32–17.48 (overlaps v07 by 0.08) · v09 17.54–18.59 · v10 18.64–21.50 · v11 21.58–23.69 · v11b 24.89–25.44 ·
v12 26.29–26.81 · v13 27.26–28.48 · v14 28.54–33.14 · v15 33.22–34.86 · v16 34.92–38.81 · end 39.41

### Cues (s)
hook 0 · storyIn 1.775 · hookOff 2.473 · punchStory 3.26 · wounded 4.248 · dm 6 · dmMsgs 6.12…7.18 (9) · seen 7.352 ·
clock312 8.86 · micDown 8.96 · micUp 10.57 · door 10.39 · bub5 10.57–12.49 · kemo 12.447 · others 14.52 · reply1 15.133 ·
reply2 15.726 · grab 16.215 · pause 16.515 · zoom 16.8 · bub8 16.28–17.53 · face9 17.44 · bub9 17.5–18.64 · back 18.58 ·
backTaps (oktobra / preskačeš / uslove) · bub10 18.6–21.55 · tapLink 21.565 · web0 21.605 · tapBarber 22.105 ·
tapService 22.561 · tapDay 23.017 · tapTime 23.29 · tapDetails 23.746 · codeType 24.111 · tapConfirm 24.567 ·
done = drop 24.84 · shop 25.48 · push 25.78 · bub12 26.25–26.86 · chair 27.1 · bub13 27.22–28.53 · turnPhone 28.59 ·
bub14 28.5 → (part 2 at bub14m 30.29) → 33.19 · badge 30.753 · spot 33.08 · glance 33.953 · cta 34.88 · filmEnd 39.41

### Transcription check (local Whisper medium, `transcribe.mjs --free`, run on each line's mp3)
| line | heard | verdict |
|---|---|---|
| v01 | Frizer me ostavio i sad ga gledam na storiju kako šiša drugog. | OK |
| v02 | Smije se s njim. Meni se nikad nije tako smijao. | OK |
| v03 | 9. Poruka, sve pročito, **nijedno** odgovorio. | "nijednu" heard as "nijedno". A respelling "ni jednu" changed nothing, so it is probably a Whisper mishearing of the unstressed -u. Ear check. |
| v04 | Leo, šta sam ti u radio? | OK (Whisper split "uradio") |
| v05 | Brate, to je frizer, nije amina! | OK |
| v06 | a sutra u deset sam u keminom spotu. | OK |
| v07 | Svi ostali puni do ponedijeljka. | OK (Whisper's ikavian-ish spelling) |
| v08 | Daj to! **Čite jovo!** | Srecko runs "Čitaj ovo" together. speak "Daj to! Čitaj ovo!" is kept. Splitting it ("Čitaj. Ovo!") made it slow and stilted, so that was reverted. Ear check. |
| v09 | Od kad **tu** stoji. | "to" heard as "tu". Ear check. |
| v10 | Od **oktober**. Ti preskačeš tekst **ka** uslove korištenja. | "ko" was first read as letters ("kejo"). speak "kó" now gives "ka". "oktobra" is heard as "oktober". **Needs an ear check: the weakest line.** |
| v11 / v11b | Kliknem link sutra u pola devet. / Ima me. | OK |
| v12 | Eto ga. | OK |
| v13 | Tri **sedmce**, Leo | Swallowed i (Goran). Minor. |
| v14 | … još 400 ljudi ispred sebe u **inboksu**. | OK. The speak respelling "inboksu" fixed "imbu". |
| v15 | Leo i ja smo opet zajedno. | OK |
| v16 | **Posrali** ovo svom **frizero**. A ti napiši koliko te dugo držao na **sinj**. | speak uses "sin" for "seen" (the first take gave "sen"). "Pošalji"/"frizeru" are likely Whisper errors. Ear check. |

## Next steps (picture)
1. **Strategy (recommended).** Write a NEW compact `lib/world.js` for this film and do not adapt world2d.js. world2d's sets, pose functions and `stageAt()` are tied to the old story.
   - Copy these engine pieces from world2d.js:
     - helpers (lines 17–66)
     - `makeSet` (167–181)
     - `applySet` / `hideSet` / `renderAt` with motion blur (1001–1050)
     - camera `cam/mixC/drift/whipIn/whipOut/jolt` (916–922)
     - talk/blink from words (694–702)
     - bubbles `bubbleBuild/projP/bubbleAt` (1052–1092): make BUBS per line (v05, v08, v09, v10, v12, v13, v14 with 2 parts) with a per-bubble speaker anchor
     - `stationPhone()` (1101–1112): the iOS banner look; change the lock date/time + banner to `Z.push`
     - `finish()` (1113–1121)
   - Copy Leo's shop back wall from `shopSet()` (432–566): keep the wall, mirror, clock, price board, station phone stand + `#spHost`, chairBack/chairFront/cape, `LOOK.leo` / `leoClip`. Drop the crowd, register, calendar, invitation, Ldark and the street layers.
   - New sets:
     - **room:** Emir's bedroom. Dark blue (#1b2540-ish walls), bed against the wall, Emir SITTING UP (memory: never lying flat while using a phone), a hoodie (`top:"sweater"`-like or add a hoodie top to people2d with a hood that sits on the scalp), shaggy hair (`hair:"long"`, not "wild"). Lit by the phone: a warm-cool face light, i.e. a soft cream ellipse on the face, no glow sprite. Analog wall clock 02:47 → 03:12 on `clock312`. The door he can be seen through (Tarik enters through the door he opens; memory). A desk with a lamp off.
     - **shop:** closing time (v12) → morning 08:30 (v13–v14). Window light changes; the clock reads 08:30 in the chair shot.
     - **spot:** Kemo's music-video set. Light stand + softbox, camera on a tripod, Kemo (sunglasses, chain, tee) performing, Emir in the background with `hair:"fade"`. Kemo glances at the fade on `glance`.
2. **Emir's phone** (always held IN HIS HAND in the scene):
   - Reuse ja-sam-prvi's proven held-phone shapes. `people2d` `armsPhone` is the small in-body phone. For readable screens, use the over-the-shoulder framing with the real `lib/iphone.js` frame placed in the world at the hand, scaled like ja-sam-prvi's `#spHost` station phone (a DOM iPhone inside a world layer). Check every hand at 100 %.
   - Screens:
     - generic story UI (progress bars ×6, avatar, "leo.barber · 2 h"; a drawn mini scene of Leo laughing with a client; the corner text sticker + the "ZAKAŽI TERMIN" link sticker, small in the corner until `zoom`)
     - DM thread (9 right-side bubbles, "Seen")
     - voice-message recording bar
     - Kemo chat
     - the two other barbers' replies
     - the web flow: port the `.wb`/`.brw` CSS already in index.html (kako-radi round 13). The kako-radi film code that builds the steps is in `kako-radi/lib/film.js`; grep `web` / `.wb`.
3. **Leo's phone:**
   - The push banner on the station phone at `push` (the real banner at true scale).
   - v14: Leo holds his phone up to Emir in the chair, showing a generic inbox ("Poruke", badge "412"). Punch-in on `badge`.
4. **index.html:**
   - Headline: `#hookA` with `.tape` "TRI SEDMICE" + `.lab` "NA SEEN." (the same CSS; film.js line ~200 builds it from `Z.hookText[0]` / `[1]`).
   - Replace `#endscrim`/`#endcta`/`#brand` with the glass quick CTA from `_template/lib/cta.js` `quick` + glass (backdrop blur + dark over the still-playing spot). All lines at once on `cta`, centred at x 540, above the bottom 20 %. Remove the brand/logo.
5. **Check:** `npm run build` → `npm run check` → snapshots per SPEC QA plus a 0.5 s sheet (`tools/qa-sheet.sh`) → `tools/safezone.mjs` → REVIEW.md "Round 1".

## Open issues / decisions
- **v12 gap:** v11b ends at 25.44, the push is at 25.78, Leo speaks at 26.29. That leaves ~0.85 s without voice while the drop beat plays and the push lands. Tighten if it reads slow.
- **Web flow pace:** 7 taps between 22.1 and 24.6 s (~0.45 s per step). That is the fastest the real flow can go inside v11 plus the pause. If it reads rushed, raise the `v11b` gap (each +0.3 s adds ~0.05 s per step).
- **DM thread:** `dmMsgs` gives 9 times in ~1 s for the bubbles climbing. Memory says the past must be shown as history (the thread scrolls up, "Seen" under the last message), never as fresh notifications.
- **Spot length:** the spot shot (33.08 → CTA 34.88) is 1.8 s, then the CTA sits over it for 4.5 s (v16 is a long line, 3.9 s).
- **Delivery to check by ear:** v10 is the weakest stand-in read ("ko", "oktobra"). The question for the owner is whether to rephrase "ko uslove korištenja" if the TTS keeps garbling "ko".
