# Ne javljaj se: review log

## v2: the owner's voices + the drawer (2026-12-13)

- Takes (Downloads, 12:55-12:56 → assets/vo-takes/raw): b1 Sini = Kenan, b2 Dominik = Mirza, b3 = Senad's lines, ALSO made with Dominik (the sheet asked for Karlo).
  Senad is lowered ~3 semitones (rubberband 0.84, formants shifted; PITCH in tools/split-takes.mjs) so he and Mirza are two men. A Karlo take would be cleaner.
- Tempo 1.22; Senad 1.1 and "Nisam htio smetat." 1.12 (deadpan). Word times of s01 and m01 fixed by hand (words.json → fix).
- The drawer (v1's weakest shot): the right hand alone carries the call into the drawer, the left drops down his own side; nothing crosses his face. Stuff + slam 0.12 s longer.
- 24.04 s, -14.0 LUFS, -2.1 dBTP. Check: 0 errors. Looked at: the grab at 16 steps, 30 frames of the final file.
- NOT listened to: Senad's lowered voice, the phone-to-room change on Mirza's real take.
- v1 sources in src-v1/.

## v1 (2026-12-12)

File: `video/Ne javljaj se v1.mp4` (24.57 s, 1080×1920, 30 fps, 14 MB).

### Measured
- `npm run check`: 0 errors, 2 warnings. `negative_z_index` is the inherited `.sweep` rule. `dead_stretch` reports no change from
  0 to 21.55 s because the drawn world moves through one proxy tween the checker cannot see; ffmpeg `freezedetect` (0.5 s) finds no frozen stretch.
- Final file: −14.2 LUFS, true peak −1.9 dBTP. Silences under −45 dB: 0.53 s before „Pa sjediš tu!", 0.43 s before „Nisam htio smetat.", 0.34 s before „Evo ti…".
- From the build: lines at about −19 LUFS, music at least 18 dB under them, the ring ducked under every word.
- Safe zones (`tools/safezone.mjs`, 18 stills): banners, bubbles, push, app and end card are clear of the top, right and bottom zones.
  That sheet was made on the first render; the phone was then made 3 % smaller and moved up 32 px, so its button row sits higher.
- App and push agree: Friday 18.12. 17:30, 10 €.

### Looked at
Four rounds of stills, a 2 fps sweep of the first render, close frame steps of the hook, grab, slam, reveal and duck, 24 frames of the final file.
Fixed on the way: figures too small, hand over the green button, arm across the face in the grab, Senad not deadpan, an empty strip at
the frame edge when the camera tilts, phone too small to read, a flicker on „Zakazano".

### Not verified
- **Nobody has heard it.** The mix is measured only: pronunciation of the stand-ins, the phone-to-room change and the ring's character need ears.
- The joke timing around „Nisam htio smetat." and the duck is judged from stills, not from playback.
- Not tested on a phone or inside the TikTok / Instagram apps.

### Weakest shot
7.3–7.7 s, the banner going into the drawer: for 3–4 frames his left arm crosses his face, and the two arms overlap while he stuffs it in.
It is quick and reads as a struggle, but it is the least clean drawing. Second: in the duck Senad only sinks into the cape, so Kenan carries it.
