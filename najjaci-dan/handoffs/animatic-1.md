# najjaci-dan — animatic 1 (phases 3+4)

Done: SPEC.md, NARACIJA.md, config.js vo[]/cues/sfx, edge-tts stand-in, music (poziv 108 BPM arrangement ported into tools/build.mjs, duck −11 dB, TOTAL from cues.brand), scenes (hook type → phone grow → Analitika stripes → scroll → poziv CTA → logo close). `npm run check`: 0 errors (warnings: safe-zone layout, 3D FRIZER extrusion contrast — same as poziv). Render `renders/v1.mp4` (1080x1920, 30 fps, H.264/AAC, 24.76 s, 5.8 MB); `renders/v1-final.mp4` = same picture with the exact mix (−14.1 LUFS, −1.4 dBTP).

Files: config.js · index.html · lib/film.js · lib/dz.js (generated) · tools/dz-extract.py · tools/build.mjs (music/TOTAL changed vs template) · snaps/s1–s4.png (QA contact sheets).
Removed unused lib/screens.js, lib/people.js.

Decisions: cream ground + phone under the type from frame 0 (app within 3 s trivially); all lines noCap (type/app carry the story); app copy 100 % from dizajn.html §4; Petak = the 5th bar (P U S Č P S N, tallest); "najmirniji" used instead of "najlakši" to match the UI word "Najmirnije".

Next: user approves the script (⏸), then round-1 review; real voice (recording or v3 takes) and re-time; polish (hook type/phone relation, stripe strength on bars, sound audit, frame-by-frame audit); consider a subtitle on v04 for sound-off.
