# Round 3: two jobs at the same time (P picture, S sound)
Owner on v3: "we should not break his cut after he leaves shop, make him like real confident, asks for a raise then phonecall from ronaldo comes in he declines, smthn like that, then myb we can somehow connect it with repeated bookings". The new second half was shown and approved: "ok go, build it with ronaldo". Script: the first part of `NARACIJA.md` (v4).
**One goal: he is big and sure of himself from the raise to the end. He says no to the boss and to Ronaldo, and yes only to his next haircut.**

| Who | Owns (writes) |
|---|---|
| P | `episodes/hrabar-picture.js`, `episodes/hrabar-inside.js` → replace by `episodes/hrabar-phone.js`, `lib/offer.js` (only to show / hide / slide it), a new small `lib/call.js`, `lib/cast/cast.js`, `index.html` (script lines), `tools/key.sh`, `size.sh`, `cuts*.sh` |
| S | `episodes/hrabar-sound.js`, `assets/sfx/`, `source/sounds.md`, `tools/measure.py`, `tools/gaps.py` |

- `episodes/hrabar.js` (lines, times, cues) is finished and locked. Read it first: every cue is explained there. One more cue if really needed: one new line at the end of its block, built from existing cues, no existing value changed; say so in the report. After it `npm run build`; if it fails on a half-written file, wait a few seconds and run it again.
- **0 → `c.six` (14.5 s) is accepted exactly as it is in v3. Don't touch it.** Same for the outro (`c.cta` → end) and Kenan's last line.
- v3 in full, to compare or to take from: `versions/v3/` and `renders/v3-final.mp4`. Read only.
- Other films in this repo and other sessions on this machine: read only, never stop their processes. No commits, no ElevenLabs, no music, no render (the orchestrator renders). Nothing to outside services except Freesound (CC0, licence read on the page).
- Whisper: only `tools/hear-many.sh <files>` (one process for all files) and never two at once. Stills: at most 3 browsers at once, different time ranges side by side with `&` + `wait` in one call.
- Remove what the film no longer uses from the code you own (gust, shrinking, handle, car, boss figure, low scene): no dead scenes left. Don't delete files outside your list; name them in the report.
- Everything plain first, look at the whole part, then polish from the weakest up. Never say a picture looks right without having opened it.
