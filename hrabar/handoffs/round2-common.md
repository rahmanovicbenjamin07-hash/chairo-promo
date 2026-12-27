# Round 2: two jobs at the same time (P picture, S sound)
The owner on v2: "idea can be good but its not clear that he gets stronger and more brave based on quality of his cut, when that is clear somehow in the video then it will make sense and prob be good". The fix below was shown to the owner and approved ("ok go, build it like this"). **One goal: with the sound off, somebody who knows nothing sees that the haircut makes him big and brave.**

| Who | Owns (writes) |
|---|---|
| P | `episodes/hrabar-picture.js`, `lib/cast/cast.js`, `lib/people2d.js`, `tools/key.sh`, `tools/size.sh`, `tools/grow.sh`, `tools/cuts*.sh`; in `episodes/hrabar-inside.js` only what the beard needs |
| S | `episodes/hrabar-sound.js`, `assets/sfx/`, `source/sounds.md`, `tools/measure.py`, `tools/gaps.py` |

- `episodes/hrabar.js` (lines, times, cues) is finished and locked: read it first, every new cue is explained there. Need one more cue? One new line at the end of its block, built from existing cues, no existing value changed, and say so in the report. `npm run build` after it; if a build fails on a half-written file, wait a few seconds and run it again.
- Script: `NARACIJA.md` v3 (lines 1-6 are new). `SPEC.md`: the ROUND 2 block at the top wins over the rest.
- **Everything from `c.quiet` on is accepted as it was in v2** (times moved by +2.48 s up to the shout, +3.2 s after it), except what your job names. Don't polish it. The v2 files to compare with: `/private/tmp/claude-501/s/710435337358/scratchpad/{hrabar,hrabar-picture,hrabar-sound,cast}-v2.js`, the v2 film `renders/v2-final.mp4`.
- Other films in this repo belong to other sessions: read only. Stop only processes you started, by id. No commits, no ElevenLabs, no music, no render (the orchestrator renders). Nothing goes to an outside service except Freesound searches/downloads (CC0 only, licence read on the page).
- The engine files are long: grep what you need. Look at pictures as sheets first (`tools/tile.sh`), at full size for the key moments.
- **Speed:** put independent slow commands (stills of different time ranges, checks) into ONE call and run them side by side with `&` + `wait`, at most 3 browsers at once. Still make every check named in your job.
- Build all beats plainly first, look at the whole part, then polish from the weakest up.
- Report honestly: what you built, sheets (paths), what you looked at and at which frame rate, what not, the three weakest moments, every difference from the script.
