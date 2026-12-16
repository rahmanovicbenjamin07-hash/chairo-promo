# Fix pass 1 handoff (context ran out at a clean point)
Done: all 17 list items built to a first pass (see REVIEW.md round 2). Build 0 errors, scan every 0.25 s as contact sheets. v2.mp4 + v2-tg.mp4 rendered. TG re-encode command for later:
`ffmpeg -i renders/v2.mp4 -vf scale=1080:1920,setsar=1 -pix_fmt yuv420p -c:v libx264 -crf 18 -c:a aac -b:a 192k -movflags +faststart renders/v2-tg.mp4`
Files touched: episodes/dolazim.js, lib/film.js, lib/engine2d.js (bubSet punctuation), index.html (#cbub, #winF, .phand), config.js (music floor/volume), tools/build.mjs (line.pan), REVIEW.md.
Left / weak: Munich table framing (table edge at chest, torso not readable above phone); arrivals phone big over his torso; neck pillow U not changed; per-frame 100 % checks of hands/edges not done; room-tone level unmeasured; the rendered MP4 not scanned for one-frame outliers.
Decisions: DM cards screen-anchored; calendar moved to x −50 by the chair, clock to (160, 30) r 70, sign over the door; Kenan steps out to the chair for the calendar shot; montage = chair/door/chair/door/k3.
