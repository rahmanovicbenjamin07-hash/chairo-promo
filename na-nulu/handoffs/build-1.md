# Na nulu · build 1 (stage 1: voices, cast, set, poses, key stills)

No full render yet. Nothing committed. No ElevenLabs used (edge-tts only).

## Done
- 25 voice entries (22 lines, 2 choir doubles, CTA), all cues, stage-1 sound with files already in `assets/sfx/dl/`.
- Cast with Dino's three heads (pompadour, lane, zero), set, every shot posed, 38 key stills.
- `npm run check`: 0 errors, 1 warning (`dead_stretch`, false alarm: the picture is drawn by a function of t, the checker sees no tweens).
- Length 32.3 s, speech 25.2 s. Target was about 31 / 24.8.

## Where things are
- `config.js` voices · `episodes/na-nulu.js` lines, gaps, cues, sfx · `episodes/na-nulu-picture.js` set, people, `SHOTS`, bubbles
- `lib/cast/cast.js` looks and hair, `CAST.lane / lanePt` · `lib/chair.js` logo for the notification
- `tools/key.sh [prefix…]` stills into `snaps/key/` · `tools/seq.sh out.jpg cols w t0 t1 step` motion strips · `tools/hear-lines.sh wav ids…` Whisper
- `snaps/key-sheet.jpg` labelled sheet

## Decisions
- Local edits to copied engine files: `lib/people2d.js` passes the look to HAIR functions; `lib/engine2d.js` has `B.tails: [names]` for several bubble tails.
- Frontal figures: Dino offers the hand on screen right. Kenan's clipper is always in the screen-right hand, the other one shakes hands and brushes.
- The street clock is a second clock drawn inside the shop window, so 16:59 can be read from outside.
- 16:59 to 17:00 is only 6 degrees, so the clock gives a small bounce on the landing (`c.land`).
- In the doorway shot the street trees and the chair are switched off (they stuck out behind necks and hands).
- `say` differs from the script in two places for pronunciation only: "Jesil" (l10), "Čeiro" (l22). Bubbles keep the script text.
- `lib/app-screens.js` removed (unused, identical copy in `../sjedi/lib/`).

## Open
- l1 "u pet" is transcribed as "pejet" with every Srecko variant tried. Needs a human ear.
- 1.3 s over the target; all of it is in wordless beats. First candidates: gap before l10 (1.42), l18 (1.4), l16 (0.8), end hold (0.95).
- Clock is not in frame in the last shot (Kenan to camera). SPEC allows three close-ups without it; this is a fourth.
- Choir: the Edin and phone tails end near Dino's hair; who speaks is carried mostly by the open mouths.
- "Uuu": only Edin reads, Tarik is behind him. The sound has to carry it.
- Haris's phone touches Dino's ear at the window (`11`, `12`); could be read as Dino's phone.
- Full sound mix is stage 2: see `source/sounds.md`. True peak is above -1 dBTP in this rough mix. Unused files in `assets/sfx/dl/` are still there on purpose.
- Nobody has listened to anything; Whisper and measurements only. Only four stretches were looked at in motion.

## Traps
- `xcues` are not in `timing.js`: a cue the picture needs must be in `cues`, otherwise NaN.
- Do not run `tools/build.mjs` while Whisper or stills are running: it rewrites `timing.js` and the wavs.
- `npm run check` starts a `warmCheck.js` helper that exits by itself after a short while.
