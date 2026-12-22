# Chairo promo film (made from _template)

Read `README.md` first. It holds the workflow, the SPEC format, the revision process, the voiceover modes and the house rules.
For HyperFrames itself, use the `/hyperframes` skill (then `/hyperframes-core`, `/hyperframes-animation`) before writing composition code;
the stock HyperFrames project notes are in `HYPERFRAMES.md`.

Working rules for this project:
- Follow README §1 step by step and **stop at every ⏸**: offer 2–3 directions built to equal depth before building,
  get the script approved before animating.
- `config.js` is the source of truth. Never type seconds into `lib/film.js`: add a named cue in `config.cues` from the
  voice (`L.w(id, "word")`) and use `c.<name>`.
- After any change: `npm run build` → `npm run check` (0 errors) → snapshot the changed moments and look at them.
- Renders are numbered (`npm run render -- -o renders/vN.mp4`), never overwritten; deliver with `npm run final`.
- Log every round in `REVIEW.md`: what changed, what was measured, what was NOT heard/verified, the weakest shot.
- Feedback that applies to every film goes into README §5 (and `_template/README.md` at the repo root).
- Stop any preview server you started (`npx hyperframes preview --stop`) when done.
- Keep the CLI pin (`hyperframes@0.9.94`) unless asked to upgrade.
