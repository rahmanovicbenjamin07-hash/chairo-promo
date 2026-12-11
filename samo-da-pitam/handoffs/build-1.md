# samo-da-pitam · build handoff 1 (2026-12-11)

State: v1 rendered (`renders/v1.mp4`, 32.47 s; `renders/v1-tg.mp4`). Check reports 0 errors. REVIEW.md round 1 is written. Nothing is committed.

Where things are:
- Script and timing: `config.js` (vo[], voices, cues, sfx, music.two). Never type seconds in film.js.
- Story: `lib/film.js`. The epic layer is `epicIn`/`epicOut`, the re-hook is cues `loose`/`fall`/`thud`, and the split is `SPS`, using `World.house` with the `sp_` prefix.
- Look: `index.html` CSS (`#warm`, `#vig`, `.shaft`, `#grain`, `.lbar`, `#lt`, `.sub`); the grade is `GRADED` in film.js.
- Music: `tools/build.mjs` `M.two` branch (two beds, tape-stop by `cues.epicSegs`/`grooveSegs`).
- Voice options added: `pitch`, `af`, `cut`, `over`, `cutOn`, `under`, per-line `squeeze`.

Commands: `npm run build`, `npm run check`, `npx --yes hyperframes@0.9.94 snapshot --at <real s> --no-browser-gpu -o snaps/x`,
`npm run render -- -o renders/vN.mp4 --no-browser-gpu`. Real time = story / 1.025.

Next: wait for owner notes (see REVIEW.md owner decisions). The weakest shot is break 4 (VM) with the half-in bars.
