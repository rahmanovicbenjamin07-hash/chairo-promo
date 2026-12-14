# fix-1 · orchestrator review round fixed + v1 rendered (2026-12-14)

State: the 8 orchestrator notes (time continuity, empty frames, phone at the edge, phone dominance, Kemo's spot, seated chair,
push banner, minor) are built. `npm run build` OK (40.31 s), `npm run check` 0 errors (1 deliberate `.sweep` warning).
Rendered `renders/v1.mp4` with `--no-browser-gpu` → `renders/v1-final.mp4` (mix put back) → `renders/v1-final-tg.mp4`
(Telegram copy). Measured numbers are in REVIEW.md Round 1.

## What changed, where
- `config.js`: v12 gap 0.85 → 1.75 (the push banner reads ~1.2 s); new cues `faceN` (v03 "nijednu"), `jump0/jump1` (the clock
  spin on Tarik's whip), `faceK` (v06 "Keminom"), `face10` (v10 after "tekst"), `phoneBack` (tapLink − 0.3), `leoMove`
  (s(v12) − 0.28); `push` = shop + 0.06; back taps now on oktobra / preskačeš / tekst; `phoneTonight` status-bar times.
- `lib/world.js`: room clock 02:47 → 03:12 → one quad in-out spin to 9:40 (= 21:40) over 1.35 s from the door whip, then creeps
  to 21:47 by the booking. New room cameras (`faceN`, `faceC`, `clock2` = clock + Emir hood-up, no empty wall; `door` wider so
  the spinning clock, Emir, Tarik and the door are all in; `two` = Tarik + Emir two-shot). POV windows = 7 phone windows with
  face cuts between. Tarik stays in the room after the door. Moods: shocked on Kemo, "shock" (not a smile) before "Od kad to
  stoji?", sheepish in the two-shot. Shop: lock screen on from the cut, push 0.06 s after it, push-in from the whole phone to the
  banner (z 1130 → 1250), the move to Leo at s(v12) − 0.28, the bubble on the word. Morning: station phone dark, then gone
  (opacity 0) when Leo holds it. Chair: `SIT` = 50 (upper body drops), the cape re-drawn from the lowered neck to the seat
  front, shins + shoes below. Spot rebuilt: painted KEMO backdrop + red line, tape strips, softbox + LED panel on stands, cinema
  camera on a tripod with REC + monitor (front left), Kemo front, Emir in the SAME navy hoodie with the fade (s 1.22) behind
  right; Kemo turns head + eyes + lean back to Emir on "opet" and back again.
- `lib/film.js`: phone scale 1.36–1.85 → 1.18–1.5 (reading beats at ×1.45–1.5), room blur 3.5 → 2.2 px and brightness 0.78 →
  0.86 behind the phone. Rig windows match the POV list. The DM "Seen" push now starts at the 7th message. Tarik → Emir hand
  swap happens off-screen in the two-shot (no dip). Leo's inbox: the whole phone centred at ×1.5 for the 412 punch. Status bar
  spans 02:47 / 03:12 / 21:41 / 21:43 / 21:46 / 21:47 / 08:31; chat list times 21:41–21:42, Leo row "7.12.".
- `lib/people2d.js`: `L.phoneScr: "story"` draws Leo's storiju in miniature on the lap phone.

## Snapshots
- `snaps/sheet06/A.jpg`, `B.jpg`, `C.jpg` (every 0.5 s, cells in `snaps/sheet06/cells/`).
- `snaps/final-v1/` stills every 0.5 s from the final MP4.

## Open
See REVIEW.md Round 1 (weakest shot, not verified).

## Measured (final)
40.33 s · −14.1 LUFS · −1.9 dBTP (final and Telegram copy) · freeze only in the CTA hold 36.27–40.1 · no silence ≥ 0.4 s at
−45 dB · no one-frame outliers (all 1210 frames scanned). No preview server was started.
Scratch scripts (contact sheets: `sheet.py`, `sheets.sh`) are in the session scratchpad, not in the repo.
