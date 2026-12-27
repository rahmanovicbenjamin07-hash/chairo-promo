# Stage 3: three jobs at the same time (A first half, B inside + phone, C sound)
Voices, line times and cues are locked (`handoffs/build-2.md`: line times, cue list, shot layouts worked out but untested). The picture is now in two files; I split it and checked that the stills are unchanged.

| Who | Owns (writes) | Times |
|---|---|---|
| A | `episodes/hrabar-picture.js` (sets `shop`, `out`), `lib/cast/cast.js`, `lib/people2d.js`, new `lib/suv.js` | 0 → `c.ins`, and `c.next` → end (Monday, Kenan, outro) |
| B | `episodes/hrabar-inside.js` (set `low`, a new set for the phone), new `lib/offer.js` | `c.ins` → `c.next` |
| C | new `episodes/hrabar-sound.js`, `tools/build.mjs`, `tools/audio.py`, `assets/sfx/`, `assets/audio/`, `source/sounds.md` | the whole sound |

Rules for working next to each other
- Write only the files you own. Need something in another file: tell me in your report, or solve it in your own file (B can wrap or copy a helper; a new mood goes to A only if really needed, first look at the ones that exist in `lib/cast/cast.js`).
- `episodes/hrabar.js` (lines, cues): nobody changes a line time. A new cue is one new line at the end of its block, built from existing cues; then `npm run build`. If a build or a still fails with a half-written file, wait a few seconds and run it again: somebody else was saving.
- `index.html`: only add your own `<script>` line.
- Other sessions use this machine (`drzi-ovo/` is rendering). Stop only processes you started, by process id. At most 3 still-takers at once.
- **Context:** the engine files are long. Don't read them whole: grep the function you need. Read: this file, your job below/next to it, `NARACIJA.md`, `SPEC.md`, `handoffs/stage-2.md` part B (your beats), `handoffs/build-1.md`, `handoffs/build-2.md`, your own source file. From `../.claude/video/memory.md` only `grep -n -i` for the words you are working on. Look at pictures as sheets of small frames first (`tools/tile.sh`, `tools/film-sheet.sh`), at full size only for the key moments.
- No commits, no ElevenLabs, no music, scratch in `/private/tmp/claude-501/s/710435337358/scratchpad/<a|b|c>`.
- Build all beats of your part in a simple form FIRST, look at the whole part as a 5 fps sheet, then polish from the weakest to the best. A part that is complete and plain is worth more than one perfect shot.
- Report: what you built, paths of your sheets, what you looked at and at which frame rate, what you did not look at, the three weakest moments, everything that differs from the script. Write `handoffs/build-3<a|b|c>.md` (short). Never say something looks right without having opened the picture.
