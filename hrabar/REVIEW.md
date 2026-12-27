# Hrabar · review log

## Round 1 (2026-12-27) · renders/v2-final.mp4 · 42.20 s
v1-final = the same film before two voice fixes, not shown. Contact sheet 2 fps: `snaps/v2-contact.jpg` · cuts, 3 frames each side: `snaps/v2-final-cuts.jpg` · size stills: `snaps/size-sheet.jpg`. Free edge-tts voices, no music.

**Lines (s):** l1 0.10-1.29 · l2 1.45-2.71 · l3 3.13-5.30 · l4 7.90-8.76 · l5 8.98-9.61 · l6 12.13-15.24 · l7 15.94-16.55 · l8 21.90-23.10 · l9 24.32-25.86 · l10 26.01-26.73 · l11 26.98-29.00 · l12 29.22-30.93 · l13 33.23-34.42 (same recording as l1) · l14 34.64-35.26 · l15 35.64-38.91 · cta 39.16-41.30

**Built:** everything (stages 1-3, handoffs/build-*.md). Voice fixes between v1 and v2: l1/l13 "U subotu, radiš." and l4 "I u nedjelju." are spoken with falling pitch (before: "radiš" went up and sounded like a question; the bubbles keep the "!"); l8 has a louder first K.

**Measured on v2-final:** -14.4 LUFS, true peak -2.0 dBTP. Voices 11-25 dB over the effects, worst word 9 dB. No hole of 0.4 s under -45 dB, the quiet before "Dolazim." keeps its bed (-32 dB). No clicks. `npm run check` 0 errors, 1 warning (`dead_stretch`, known false alarm). Whisper large-v3 on the final file: every line there and in order; it writes "U subotu radiš?" (an answer follows; the measured pitch falls) and hears the shout as "Ćemane" when it is the last thing in the piece, "Kenanee" when the next line follows.
**Looked at:** v1 at 5 fps whole, 16.6-19.8 s at 30 fps; v2 at 2 fps whole, all 5 straight cuts 3 frames each side. Before the render the page at 10-15 fps for both growths, gust, jump + car, door, phone.
**Not verified:** nobody has listened to it. Most doubtful: the shrinking (breath + voiced sigh, may be comic), second growing (a creak or only noise?), level of the gust (loudest effect), echo on the shout.

**Differs from the script / SPEC**
- Phone: he holds it out towards us, hair and eyes above it (SPEC: beside his face).
- First date "Pon 18.1.", as the app's code writes it. After "Prihvati" the app closes the page; here it stays until the cut.
- Not in the script: a lamp his quiff hits, sparrows before the gust, the boss getting into the chair behind the phone page (sound only).
- [+] lines the owner was told about: "Šefe?!", "Daj klijentu stalni termin i hrabar je svake sedmice."

**Weakest:** 1. first 3 s: one camera, little movement. 2. The car: only its front fits, 0.8 s before the shout. 3. 23.1-23.7 s: door shot nearly still until the handle rattles. 4. Hand on the door handle at 17.8 s close to his belly.

**For the owner:** promaha also has wind through a door: keep some days between the two.
**Sounds:** all CC0, table with links in `source/sounds.md`.

**Owner's note on v2-final (2026-12-27):** "idea can be good but its not clear that he gets stronger and more brave based on quality of his cut, when that is clear somehow in the video then it will make sense and prob be good"
**Why it is not clear (seen on the frames):** 1. after the first stroke the fringe still hangs over his face, so he grows with hair that still looks bad; 2. close-up on the clipper, then a cut to the wide shot, and the growing happens there: cause and effect are never in one picture; 3. right after he has grown he looks worried; 4. two different calls with two different orders, so his answers cannot be compared; 5. "hrabar" is said for the first time at 35 s; 6. tiny Haris looks like a child in a big chair.
**Status:** fix proposed, approved by the owner ("ok go, build it like this") → round 2.

## Round 2 (2026-12-27) · renders/v3-final.mp4 · 45.43 s
Script v3 (`NARACIJA.md`). Free edge-tts voices, no music. Built by `handoffs/round2-*.md`, reports `build-r2-picture.md`, `build-r2-sound.md`.

**Changed (only the owner's note and what was approved with it):**
- 0-17.7 s new: whisper "Ne smijem mu reći da neću.", the rule "Čekaj da te ošišam, bićeš hrabriji.", one call instead of two, answers "Može, šefe" → "Ma... ne mogu, šefe." → "Neću!". Four growths (side, fringe, other side, quiff), each starts under the running clipper / comb, no cut from frame 0 to the low camera.
- Five clearly different haircuts (new state `mid` = decent), short beard at every size, giant with wide shoulders and chest.
- l8 "KENANE, FRIZURA!" (two shouts: `HEAD=2.2 AT=.92 tools/shout.py 315 .2 … 'Kenane!'` + `HEAD=2.2 AT=.88 tools/shout.py 315 .62 … 'Frizura!'`, 0.05 s between), hands in the hair on "frizura".
- By the orchestrator after the review: whisper bubble bigger (.72 → .88), Kenan steps back earlier so that his combing hand is not on his face.
- 45.4 s instead of 42.2: the rule is said, every cut has two steps.

**Measured on v3-final:** h264 1080x1920 30 fps, 1362 frames, -14.4 LUFS, true peak -1.9 dBTP, no hole ≥ 0.4 s under -45 dB. Mix: voices ≥ 11 dB over the effects, worst word 10 dB, no clicks. `npm run check` 0 errors, 1 warning (known false alarm). Whisper large-v3 in two halves: every line, in order.
**Looked at:** v3-final whole at 5 fps, all 5 straight cuts 3 frames each side; cut 1 at 15 fps, combing at 15 fps, shout at 8 fps from the page.
**Not verified:** nobody has listened to it, nobody has seen it in real time. Only ears: four growths = one man or four noises, the last one is dense; is the first one heard; whisper or just duller; the faint open phone line.
**Weakest:** 1. 9.1-11 s "Ma... ne mogu, šefe." nearly a still. 2. The whisper: little movement. 3. While combing, Kenan's forearm still passes over his cheek for about 0.2 s.

**Owner's note on v3-final (2026-12-27):** "we should not break his cut after he leaves shop, make him like real confident, asks for a raise then phonecall from ronaldo comes in he declines, smthn like that, then myb we can somehow connect it with repeated bookings"
**Meaning for the script:** no wind, no shrinking, no tiny boss. The first 16 s got no complaint. New second half (script v4) proposed, waiting for the OK. Nothing built.

## Round 3 (2026-12-27) · renders/v4-final.mp4 · 38.23 s
Script v4, approved: "ok go, build it with ronaldo". Free edge-tts voices, no music. Reports: `handoffs/build-r3-picture.md`, `build-r3-sound.md`. v3 in full: `versions/v3/`.

**Changed:** 0-14.5 s as in v3 (12 stills pixel for pixel the same). New from "I hoću povišicu!" on: the boss gives in ("Može, šefe."), "To te drži sedmicu.", the street without wind, one uncut phone shot ("Ronaldo" → "Opet ovaj." → red; offer → "E, to može." → "Prihvati"), Monday mirrored ("Šefe, mogu li u subotu slobodno?" / "U subotu radiš."). Out: wind, shrinking, car, tiny boss, KENANE. By the orchestrator after the review: the boss's two bubbles bigger (.66 → .92, .8 → .95).
**Measured on v4-final:** h264 1080x1920 30 fps, -14.2 LUFS, true peak -1.8 dBTP, no hole ≥ 0.4 s under -45 dB. Mix: voice ≥ 10 dB over the sounds, worst word 9 dB. `npm run check` 0 errors, 1 warning (known false alarm). Whisper large-v3 in parts: every line in order ("To te drži" is written "Tote, drži"; one long piece came back almost empty, the same seconds in shorter pieces are complete).
**Looked at:** v4-final whole at 5 fps, all 4 straight cuts 3 frames each side; phone shot at full size.
**Not verified:** nobody has listened to it or seen it in real time. Only ears: ring = a mobile?, do "no" and "yes" sound like a pair, "Opet ovaj." over the ring.
**Weakest:** 1. 19.1-19.3 s the hand reaching for the door looks like a fist. 2. 21.2-21.4 s the forearm is short while he lifts the phone. 3. 9.1-11 s still quiet, as in v3.
**For the owner:** "Ronaldo" is one word in `episodes/hrabar-phone.js`, swap to "Selektor" for paid ads. No wind any more, so the gap to promaha is no longer needed.

## Round 4 (2026-12-27) · renders/v5-final.mp4 · 39.1 s
Owner on v4: "ok go, make the elevenlabs voices". Only the voices changed, and the times that hang on them; picture and sounds are v4's (`versions/v4/`).

**Voices:** Haris = Luka, Kenan = Ivan, boss = Davor; 3 calls, 555 characters, no retry; outro line reused from sjedi. Cut by `tools/v4-cut.py`. Haris +2.5 semitones tiny, untouched at normal size, -2 / -2.5 as the giant. Natural speed (only "To te drži sedmicu." 1.05). To go back to the free voices, remove `takes` in config.js.
**Timing:** k7 gap .75 (ends on the cut to the street), r1 gap 2.66, second ring 1.53 s (still ends at his tap).
**Measured on v5-final:** h264 1080x1920 30 fps, -14.2 LUFS, true peak -1.5 dBTP, no hole ≥ 0.4 s under -45 dB. Mix: voice ≥ 11 dB over the sounds. `npm run check` 0 errors, 1 warning (known false alarm). Whisper large-v3: every line in order ("smijem mu" written "smije mu").
**Looked at:** whole film at 5 fps, all cuts 3 frames each side.
**Not verified:** nobody has listened to it: does tiny / giant Haris sound natural, is the boss small enough in "Može, šefe.".
**Weakest:** as round 3 (the fist at the door, now about 20.2 s).

## Round 5 (2026-12-27) · renders/v6-final.mp4 · 39.1 s
Owner on v5: "when ronaldo calling can u put the meme image … as bg of the call while he is calling". No other notes.

**Changed:** the call screen only: the owner's picture (`source/ronaldo-mem.png` → `assets/img/ronaldo-mem.jpg`, not retouched, only scaled and lightly denoised) behind the call, the name moved up over the dark top. `Call.html(id, name, photo)` in lib/call.js, set in episodes/hrabar-phone.js.
**Measured:** only frames 682-748 (22.73-24.93 s) differ from v5, the sound is identical (same md5); all frames of the call looked at; `npm run check` 0 errors.
**Open:** a real person's photo of unknown origin (a meme, no licence): told the owner. For paid ads use `Call.html("fnC", "Selektor")`.
