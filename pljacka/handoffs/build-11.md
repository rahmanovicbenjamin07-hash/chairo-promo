# Build 11 · Pljačka path A · 2026-12-03 · owner's Round 11 (items 2–4; item 1 music = separate researcher)

**Built:** renders/v11.mp4 → renders/v11-final.mp4 → renders/v11-telegram.mp4 (1080×1920, crf 20). **34.76 s · −14.2 LUFS · TP −1.8 dBTP.**
`npm run check`: 0 errors / 0 warnings. Music untouched (Goat, config `music`). Full notes: REVIEW.md Round 11.

## Done
1. **Notifications** (9.97–13.13): Kenan's lock screen at night, 6 iOS banners at true scale drop in one by one (pop each), „Dolazimo." on the hit 12.19 (ding) + stripe. Thread view removed.
2. **Closer** (22.24–34.76): ctaL1 „Znaš frizera koji te drži na seenu?" big → ctaL2 „Pošalji mu ovo." with a DOM iPhone: share sheet → „Moj frizer 💈" → chat → video bubble (hook frame) → push in → „Seen" 27.20 (tick) → ctaL3 „Frizeru, klijenti se mogu zakazati sami." big under the phone → logo close 31.41. FRIZER keyword gone.
3. **+ 4. Senad's beat:** v06 „Ja… ja sam se zakazao…" → guns 15.52 (all four dryers on his face, hands up, click + gasp) with v07 Haris angry „Šta si se zakazao?!" → v08 „Pa… pa aplikacija…" (left hand lifts his phone, the four lean in) → his POV booking flow (thumb rig moved to Senad) → Zakazano 20:00 20.94 → cut to the wide = CTA glass 22.24. Senad's own Zakazano 19:30 shot and the huddle are cut.

## Files touched
- config.js: vo (v06 text, new v07/v08, new ctaL1–3), `voices.harisAngry`, maxLength 35, cues (senad/guns/flow/CTA block rewritten), sfx/sfxLists, `dm.msgs` relative times, `ctaLines`, new `share`.
- lib/phones.js: D = lock screen + banners; segments D + F only (no Z).
- lib/world.js: robberAt (no huddle/phone for Haris, aimG guns, lookIn, angry face, cords hidden), senadAt (upG, surrR, left-hand phone + SEN_READ), thumb on SEN_HOLD (`senThumb`, skin, slimmer), kenanAt `back` at backCut, camAt (guns / „aplikacija" / Senad POV; Zakazano + huddle shots gone), renderAt (SEN_PH shows F, `senPOV`), light.
- lib/film.js: the CTA (share phone + two big lines). index.html: loads lib/screens.js + lib/iphone.js, Inter @font-face, title.
- assets/cta-thumb.jpg (new, from v10-final 2.25 s); assets/screens/* recaptured; assets/vo/* (new stand-ins); timing.js, mix.
- NARACIJA.md (table, stand-in notes, ElevenLabs prompts for v06/v07/v08/ctaL1–3), REVIEW.md Round 11.

## Cue changes
- New: `gunsUp` = s(v07) − 0.08 · `senad2` = s(v08) − 0.1 · `shareIn` = s(ctaL2) − 0.25 · `shareTap` = w(ctaL2,"mu") + 0.12 · `chatIn` · `sent` · `seen` = sent + 0.85.
- Changed: `dmMsgs` spacing 0.29 · `phonesOut`/`crowd`/`flowIn` from senad2 · `flowCam` = max(e(v08) − 0.05, flowIn + 0.5) · `backCut` = done + 1.3 · `cta` = backCut · `ctaLines` = [ctaL1, ctaL3] · `brand` from ctaL3 end + 0.7.
- Kept only to keep old code well-formed: `zak`, `zakIn`, `zakStripe`, `zakCam`, `button` (= senad2, the warm light), lib/cta.js's ctaFree/ctaIn/ctaKeys/ctaFinal/ctaChip/ctaPost.

## Open issues
- „Aplikacija" shot (17.05–18.59): the phone is mostly behind Haris's arm/dryer; the sleeve exits the cape through a jagged grey rim. A clearer framing on the phone or a cleaner cape exit is the next 3D fix.
- Guns shot shows 2 of the 4 barrels clearly.
- Not heard: the guns click (`key-press.mp3`) may sound like a key, not a cocking click; banner pops; gasp level.
- Stand-in quirks: v06 „zakazal" on the mix; ctaL2 spelled „Pošalji mu, ovo." for Whisper.
- HUDDLE/HUD/HUDPH/HUDCAM and Haris's phone/hold objects are unused now (left in place).
- No preview server started. Nothing committed.
