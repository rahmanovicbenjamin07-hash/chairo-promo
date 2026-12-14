# Chairo — "Dvoboj u 17h" · review log

## Round 7 · 2026-12-11 · renders/v9.mp4 → renders/v9-final.mp4 (Telegram: renders/v9-tg.mp4) · 36.4 s
**Your note (verbatim):** "at 00:18 the guys appear, then go to left and right and animate towards center, same issue, they appear on the finishign position before animation, fix that"

**Changed:** the re-hook entrance. Before: both were set in the chair when the shot started and their slide-in only began later
(same cause as the hand-panel flash). First fix (run in from the frame edges) made Mirza run through Kenan, so instead: from the shot's
first frame both are jammed in the doorway again (a callback to the hook), then burst in together and rush to the one chair by "obojica".
Kenan is not in their path.
**Measured:** check 0 errors; the entrance snapshotted frame by frame; render scanned, no one-frame outliers.
**Lesson (for this film):** any element whose tween starts after its shot appears must be parked at its START pose from the shot's first frame.

## Round 6 · 2026-12-11 · renders/v8.mp4 → renders/v8-final.mp4 (Telegram: renders/v8-tg.mp4) · 36.4 s (v7 = internal)
**Your note (verbatim):** "use elevenv4 this narrator can be jJ1MUnCKtrOI23TlUUHc"

**Changed:** narrator = ElevenLabs `eleven_v4` (the key can't list models; the id was probed: `eleven_v4` works, `_alpha`/`_preview` don't),
voice jJ1MUnCKtrOI23TlUUHc "Ivan – Clear Croatian Narrator", language_code bs. Three one-take generations: v4a (with the v3 mood tags),
v4b (no tags), v4c (tags again). v4 does NOT speak the tags aloud. Used take-v4a (`snimak/tts/full.mp3`); others kept in snimak/tts/.
Split with split-take → v01–v12; all cues re-timed; the film is 36.4 s.

**Measured:** check 0 errors; 18 QA snapshots looked at; render scanned, no one-frame outliers.
"Frizeru": Whisper large-v3 hears "Frizeru" clearly on all three v4 takes; Scribe writes "Frizera"/"Frizerski salon" (Scribe's own error,
corrected in full.json so the timing lands). All other words match.
**v7 → v8 (internal fixes):** v7's scan caught a one-frame flash at 6.37 s: Senad's hand panel (and his eye strip) sat on screen at
rest before its slide-in began (the slide starts 0.04–0.06 s after the shot appears). Both are now parked off screen from the start.
The leftover "nula" caption showed for ~2 frames before "Ko"; captions now return on the first v02 word (`c.capOn`). v7's true peak was
+0.7 dBTP (gunshot) → shot trimmed 0.75 → 0.55; v8 −14.1 LUFS, TP −1.4 dBTP, scan clean.
**Not verified:** not listened to by a human.
**Noticed (not changed):** on the final pull-back the last caption "vrijeme" sits over the BRKO BARBER sign for ~0.5 s before the CTA.

## Round 5 · 2026-12-11 · renders/v6.mp4 → renders/v6-final.mp4 (Telegram: renders/v6-tg.mp4) · 35.9 s
**Your note (verbatim):** "u should have everything go generate" (the ElevenLabs key is now in the repo-root .env).

**Changed:** the stand-in voice is replaced by ElevenLabs Eleven v3, voice Boris (ORj2QX1ZOw3xbwFO9F41, the preko-puta narrator),
language bs, stability 0.5, ONE take of the whole script with tags ([energetic] [dramatic] [amused] [frustrated] [confident]),
"Chairo" written "Čero", "story" written "stori". Two takes made; take 2 used (`snimak/tts/full.mp3`, take1 kept for comparison).
Scribe words → full.json ("17:00" split into "Sedamnaest nula nula"), `tools/split-take.mjs` → v01–v12, config `voice.provider: "recording"`.
Every cue re-timed itself from the new words; the film is 35.9 s (was 34.7 s with the faster stand-in).

**Measured:** check 0 errors; 18 QA snapshots looked at (hook, break, draw, aim, fixes, app, payoff, CTA); render scanned, no
one-frame outliers; −14.0 LUFS, TP −1.2 dBTP. Scribe hears all 92 script words in order.
**Not verified / check by ear:** the FIRST word. Scribe hears "Frizera" in both takes and in two separate pickups of line 1; Whisper
(large-v3) hears "Prizeru" on take 2. If it really sounds like "Frizera", recommend a pickup or your own recording of line 1.
Paid tier note: the key's plan allows mp3 128 kbps, not 192.

## Round 4 · 2026-12-11 · renders/v5.mp4 → renders/v5-final.mp4 (Telegram: renders/v5-tg.mp4)
**Your notes (verbatim):**
- "at 00:27 the confirmation screen clicks, then staggers, it should only stagger should not appear for a split second before"
- "at 00:11 as long as phone in scene, the caret is not centered with text"

**Changed:** the Zakazano rows are hidden from the confirmation's first frame (they only stagger in now); Kenan's notes caret sits on the
"17:00 Mirza" line, steps along with the typing and blinks right after the last letter (end = the row's measured width).
**Measured:** check 0 errors; frame-by-frame snapshots of the confirmation and the typing looked at; render scanned, no one-frame outliers.

## Round 3 · 2026-12-11 · renders/v4.mp4 → renders/v4-final.mp4 (Telegram: renders/v4-tg.mp4) · 34.7 s
**Your notes (verbatim):**
- "phone battery is not centered in it"
- "/Users/admin/Downloads/staza.mp3 lets use this song while in the shootout scene, from start to end, also l" (message cut off after "also l")
- "gunshot should be louder more like a gun"

**Changed:**
- The empty-battery icon on Kenan's dead phone is centred on the screen.
- `staza.mp3` (copied to assets/music/) plays from its first second at the break (`c.brk`) through the eyes, the hands, the draw and
  the aim, to the cut back to the shop (`c.back`, 0.25 s fade out). The synth western score for that stretch is off
  (`music.shootout` in config.js; tools/build.mjs skips section 2 when it is set). Song gain 0.5 under the music volume; it ducks under v02.
- Gunshot rebuilt: the pistol crack at full level, low end boosted, a bass impact underneath, a short street echo; it now fires on the cut
  (`c.shot = c.back + 0.02`) and v03 starts a beat later (gap 1.2 → 1.45) so the bang doesn't cover "Pa si".
- v3 was an internal render: its true peak was +1.5 dBTP (the gunshot); the shot is trimmed to 0.75 in v4 → −1.3 dBTP.

**Measured:** check 0 errors; dead-phone frame looked at; v3 scanned (no one-frame outliers); v4 −14.1 LUFS, TP −1.3 dBTP.
**Not verified:** the song and the gunshot not heard by me; the song's licence/rights are the owner's (owner-supplied file).
**Open:** the note ending "also l" was cut off.

## Round 2 · 2026-12-11 · renders/v2.mp4 → renders/v2-final.mp4 (Telegram: renders/v2-tg.mp4) · 34.4 s
**Your notes (verbatim):**
- "at 00:07 i would just instead of this scene they reaching ffor pockets show a scene of them pulling out the pistols, but cutting just before shooting, and you continue the normal narrator talk and gunshot in the background goes"
- "also a lot of stuff here is so compressed, text leaving labels, leaving phone, leaving tags,"

**Changed:**
- Holsters now hold pearl-grip revolvers (in the wide too). The hands twitch, slap onto the grips (`c.grab`) and yank them out (`c.draw`).
  New AIM shot (`c.aim`, ~1 s): both arms swing up from the frame edges, the revolvers point at each other across the street with
  the town clock on 17:00 between them, the hammers click back (`c.cock`), the fingers tighten (`c.trig`), and the film cuts back to the
  shop before anyone fires (`c.back`). A gunshot with a western echo plays 0.12 s after the cut (`c.shot`), lower than the voice,
  as the narrator carries on with v03 (v03 gap 0.75 → 1.2 so the aim fits). The music holds a tremolo chord + heartbeat over the aim.
  The leftover "šiša" caption is hidden over the silent aim.
- Text that did not fit: Kenan's phone is wider ("17:00 Mirza" was clipped by the screen edge); the story card is smaller and lower
  (it touched the caption); the DM cards have more room on the right; the "17:00" and "Rekao si u pet!" / "I meni!" bubbles no longer
  touch each other; the western signs (ŠERIF, BRKO BARBER) sit fully inside the frame with lettering that fits its sign.

**Measured:** `npm run check` 0 errors; snapshots of the draw, aim and every fixed text looked at; whole render scanned (no one-frame outliers); −14.1 LUFS.
**Not verified:** the gunshot level and echo, the cock click, and the new aim music not heard by a human.
**Sources (CC0):** Freesound 392229 "Single Pistol Gunshot 3.3" (morganpurkis), 111676 "revolvercock1" (Dredile).
**Weakest shot:** the aim close-up is flat (arms + revolvers over a soft street); if it reads too plain, recommend adding the two hat brims at the frame edges.

## Round 1 · 2026-12-11 · renders/v1.mp4 → renders/v1-final.mp4 (Telegram: renders/v1-tg.mp4) · 34.0 s
Prototype for the five-prototype round (`ideas/2026-12-11/prototype-brief.md`). Script not yet approved; the owner reviews it with v1.

**Your notes:**
-

**Built:**
- Base: `./new-ulica.sh`, plus recepcija's proven pieces copied as is: the over-the-shoulder phone rig (ne-dodje-b hand, here with
  Senad's purple sleeve), the door, the glass quick CTA (`lib/cta.js`), `tools/build.mjs` (with `speak` + squeeze fix).
- Hook (0–3.6 s): frame 0 = both men already jammed in the doorway, shoving; they burst in on "dva"; "17:00" × 2 on "jedan termin";
  the push into the clock on "Sedamnaest", the minute hand clicks onto 12 on "nula", the shop goes sepia as we push.
- THE BREAK (3.6–7.1 s, the most polish): the shop clock face dissolves into the town clock (matched size and place), the camera
  pulls back to a high-noon western main street (clock tower, false-front buildings ŠERIF / POŠTA / BRKO BARBER / HOTEL, sun, mesas),
  wide letterbox bars slide in, a real church-bell toll, wind + tumbleweed rolling across, film scratches, "DVOBOJ U 17h" slams into
  the lower bar in a western typeface (Rye). Both men in hats with phones in holsters. Then two stacked eye strips (Mirza / Senad)
  slide in from opposite sides and squint; then their hands twitching over the holstered phones; the draw yanks both phones up and
  the western slides off left while the shop slides in (the bars open, colour back). Music: the groove stops dead on the toll;
  a whistled phrase over a twangy guitar, clip-clop speeding up over the hands, a strum + hit on the draw. No voice for the first
  ~1.4 s of the break, then "Ko prvi sjedne, taj se šiša." over the eyes and hands. The leftover caption is hidden over the silence.
- Fixes (7.1–20 s): "Rekao si u pet!" / "I meni!" → sveska (coffee floods Mirza's row, Senad written at 17:00) → Kenan's phone
  (types "17:00 Mirza", 1 %, dies) → story card SLOBODNO DANAS 17:00 → two DMs at once → RE-HOOK: both sit in the one chair.
- Turn (20–26.5 s): slide into Senad's room (a western poster on his wall), real booking flow: Kenan → Fade → Danas: 17:00 in the band;
  on "nestane" 17:00 disappears and 17:30 rolls up (title + note update) → Zakaži · 15 KM → Zakazano.
- Payoff (26.5–31.2 s): 17:00, only Mirza walks in and sits (cape); the clock spins to 17:30, Senad strolls in with the cowboy hat and
  tips it, Mirza nods; the music falls away to one soft whistle note. Pull back, glass CTA.

**Measured:** `npm run check` 0 errors. 34.0 s, −14.1 LUFS, TP −1.4 dBTP. Snapshots at the QA times in SPEC.md looked at.
Whole render: 2 fps sheet (no empty frames) + per-frame luma scan (no one-frame outliers). Rendered with `--no-browser-gpu`.
Stand-in voice transcribed back with local Whisper: every word in order.

**Not verified:** nothing listened to by a human (whistle, twang, toll level, the silence in the break). Stand-in voice only.

**Sources (CC0, Freesound HQ previews in assets/sfx/dl/):** 73678 TollBell (daytripper), 666249 tumbleweed wind (felix.blume),
400593 Authentic Spurs (TheAcidRomance), 319418 Small Water Spill (Braleven). Font: Rye (SIL OFL, Google Fonts).

**Weakest shots / open points (recommendations, not built):**
- The holster hands are agent-drawn (memory warns about drawn hands); they read as hands at full size, but check them at 100 %.
  Fallback: keep the holster shot without hands (only the phones rattling in the holsters).
- The break runs ~3.5 s (owner asked ~2–4 s); the wide shot is on ~1.4 s before the eyes.
- The shop shots still show a lot of road at the bottom (kept out of the bottom 20 % on purpose).
- The time "17:00 vanishes" is shown in the live booking flow while Senad watches; app truth: the client sees only free times (correct), the live vanish is a dramatisation of that.
- Hook line is longer than 2.5 s (3.6 s): it is the owner's exact line at the stand-in rate.
