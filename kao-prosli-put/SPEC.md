# SPEC · Kao prošli put?
- Script: `NARACIJA.md` (approved 2026-12-22). Engine: ported from `platio-na-maturi` (2.5D drawn). 1080×1920, 30 fps, 50.3 s (v8, `config.speed` 1.05).
- Source of truth: `config.js` (voices, end card) + `episodes/kps.js` (lines, cues, sounds) → `npm run build` → `timing.js` + `assets/audio/mix.wav`.
- Picture: `episodes/kps-picture.js` (shop, poses, camera, bubbles) · `lib/arhiva.js` (the drawer + the archive) · `lib/app-biljeska.js` (app screens) · `lib/film.js` (phone, cape, end) · `lib/cast/cast.js` (Kenan, Emir).
- Sound: NO MUSIC (owner). Voices are edge-tts stand-ins: Kenan bs-BA-GoranNeural, Emir hr-HR-SreckoNeural.
- Look at it: `tools/look.sh <name> <cols> <from> <to> <step>` (stills), `tools/film-sheet.sh renders/vN.mp4` (whole file).
