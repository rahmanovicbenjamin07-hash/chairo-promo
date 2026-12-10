# Chairo promo film, "ulica" style (made from _template-ulica)

Read `STYLE.md` first (the style bible), then `README.md`. The general workflow, SPEC format and app truth are in
`_template/README.md` at the repo root; where they disagree with STYLE.md, STYLE.md wins.
For HyperFrames itself, use the `/hyperframes` skill (then `/hyperframes-core`, `/hyperframes-animation`) before writing composition code.

Working rules for this project:
- Stop at every ⏸: get the script approved before animating.
- `config.js` is the source of truth. Never type seconds into `lib/film.js`: add a named cue in `config.cues` from the
  voice (`L.w(id, "word")`) and use `c.<name>`. Don't change cue block 1 (the measured opening) or `squeeze`.
- The story goes in `lib/film.js` → BEATS. `lib/kit.js` is the style: don't change it for one film.
- After any change: `npm run build` → `npm run check` (0 errors) → snapshot the changed moments and look at them.
- Renders are numbered (`npm run render -- -o renders/vN.mp4`), never overwritten, every internal re-render too; deliver with `npm run final`.
- Log every round in `REVIEW.md`: notes verbatim, what changed, what was measured, what was NOT heard/verified, the weakest shot.
- Feedback that applies to every ulica film goes into `_template-ulica/STYLE.md` §12 (and `.claude/video/memory.md`).
- Stop any preview server / headless Chrome you started (`npx hyperframes preview --stop`) when done.
- Keep the CLI pin (`hyperframes@0.9.94`) unless asked to upgrade.
