# SPEC · Kenan nije tu
- Script: `NARACIJA.md` (approved 2026-12-22). Engine: 2.5D drawn, ported from `kao-prosli-put` / `platio-na-maturi`. 1080×1920, 30 fps, 50.4 s.
- One selling point: Neradni dani seen by a client. Days off are simply missing from the day wheel (Subota 9. → Ponedjeljak 18. januar).
- Source of truth: `config.js` (voices, end card) + `episodes/knt.js` (lines, cues, sounds) → `npm run build` → `timing.js` + `assets/audio/mix.wav`.
- Picture: `episodes/knt-picture.js` (street, studio, crossroads, goal, camera, poses, bubbles) · `lib/kosa.js` (the hair) · `lib/app-termin.js` (app screens) · `lib/film.js` (phone, end card) · `lib/cast/cast.js`.
- The hair: one seek-safe level (`level(t)` / `surf`) drives every layer. It rises, runs backwards (19), returns (20) and closes (22).
- Sound: NO MUSIC. Free edge-tts voices per role; real sounds; long beds ridden by envelopes; `duck` lowers the sounds only while somebody speaks.
- Look at it: `tools/look.sh <name> <cols> t1,t2,…` (stills) · `tools/strip.sh <mp4> <from> <dur> <fps> <cols>x<rows> <name>` (frames from a render).
