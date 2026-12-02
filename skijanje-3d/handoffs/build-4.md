# Skijanje Roblox: handoff build-4 (2026-11-30) — v4 NOT STARTED (the previous agent ran out of context)

## State
- Delivered: `video/Skijanje Roblox.mp4` (v1 50.23 s), `… v2.mp4` (44.50 s, short meme), `… v3.mp4` (36.43 s: short hook, call,
  fast turn). All logged in REVIEW.md ("Roblox-like round 1/2/3"). KEEP v1–v3. Don't touch the voice provider (the user will
  record the real voice/sounds later).
- Current source = v3. Key v3 cues: v01 0.30–2.02 · ting1 2.07 / ting2 2.97 / ting3 3.82 · call 4.62 · cross (swipe) 6.88 ·
  meme0 7.00 · m_r1 7.10 · m_l1 8.90 · m_straight 9.80 · crash 12.22 · still 13.17 · v05 13.25–16.37 (+24 %) · freeze 13.45 ·
  brandIn 15.37 · wordIn 15.79 · color (app) 16.39 · s8 21.05 · replay 25.98 · brake 28.28 · endIn 29.33 · end 36.43.
- Files: `config.js` (vo, cues(L), sfx, meme, cards, app), `lib/film.js` (DOM: banners ~l.94–120, the call `#callb` block right
  before "5b", the turn, scenes 7/8 app phones, the end card), `lib/slope3d.js` (3D: KX path ~l.80, the jump JA/JB/jumpY ~l.94 and
  its blocks ("the jump: a block wedge"), `shot(t)` (pov / drop / fest / blur / replay), `renderAt`, the post `grade` ShaderPass),
  `index.html` (CSS for `.msgb`, `#callb`, end card), `tools/build.mjs` (mix; `config.meme.plays` → voice stem; `config.sfx`
  [cue, file, offset, vol, peak] → fx stem), `tools/final.mjs`.
- QA: `bash tools/qa-snap.sh "<t,t,…>" snaps/<dir>` (or run `node tools/qa-snap.cjs` with PP/DIR/OUT/AT env as in REVIEW) +
  `bash tools/qa-sheet.sh snaps/<dir> <out.jpg> <cols> <t…>` (names must match: "20" not "20.0"); from the render:
  `ffmpeg -ss <t> -i renders/vN.mp4 -frames:v 1 -q:v 3 snaps/rN/s-<t>.jpg`; blackdetect for black frames.
- Delivery peak gotcha (v3): the mix starts at full level on sample 0 → `final.mjs` ends at +0.2 dBTP. Re-encode by hand:
  `ffmpeg -y -i renders/vN.mp4 -i assets/audio/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -af "afade=t=in:d=0.012,aresample=192000,alimiter=limit=0.7499:attack=0.5:release=40:level=false,aresample=48000" -c:a aac -b:a 256k -shortest -movflags +faststart renders/vN-final.mp4`
  (with the v4 cold open the start is the meme tail, so check the peak again).

## v4 spec (user-approved, via coordinator) — target ≈ 32–34 s
1. **COLD OPEN:** 0–~0.7 s = the cracked phone in the snow (the same 3D drop shot as after the crash) + the "medooo" tail of
   meme-short.wav (≈5.0–5.6 s of the clip) as a SEPARATE cue → a quick REWIND (~0.4–0.5 s: the crash/tumble frames played fast in
   reverse and/or a VHS rewind look: scanlines + RGB jitter + horizontal tear) + a soft rewind sound at the halved SFX level →
   straight into the run + v01 "Ti si frizer na skijanju.". Tighten the tings so the meme starts by ~8 s at the latest (~7.5 ideal).
2. **LOOK DOWN AT THE CALL:** the call = a COMPACT iOS incoming-call pill/bar at the top (avatar "M", "Mirza", "mobitel",
   decline/accept), not the big card; the slope stays visible. On the ring the camera PITCHES DOWN (he looks at his phone: the
   horizon leaves the frame, snow rushing under the skis), holds ~1 s, then SNAPS UP: a forest is suddenly dead ahead → the meme
   starts. Cause → effect obvious.
3. **MIRZA CLOSES THE LOOP:** Mirza (the caller who caused the crash) is the client in the Chairo part: the booking that lands is
   Mirza's (Kenan · Fade + brada · Petak 4. decembar 17:30). In Raspored, Mirza's NEW 17:30 slot fills in highlighted (rename the
   existing 13:00 Mirza row so Mirza appears only as the new booking). In the REPLAY: one quiet notification banner with the REAL
   Chairo push copy for a new booking (from `C:\Users\Korisnik\Desktop\bsaas-app\supabase\functions\send-push\copy.ts`, the bs
   strings, filled with Mirza / petak 17:30 in its format), no ting storm, the phone stays calm, and he lands the SAME jump
   cleanly (same wedge + block as in the meme part) and rides on. Same person, same jump, opposite result.
4. **LOOP + SHORTER END CARD:** the end card ~4 s total (start it later vs v09 or tighten the beats); every CTA line must still
   appear and stay (logo, Chairo, "Pošalji mi u DM:", ODMOR typed + sent, "Šaljem ti besplatan link.", chairo.app). The last ~0.3 s
   flows into frame 0 (the end card dissolves into exactly the frame-0 cold-open image) so the video loops on TikTok/Reels.
Then: build → check (0 errors) → render `renders/v4.mp4` → final (watch the peak) → `video/Skijanje Roblox v4.mp4` → qa-sheet
FROM THE RENDER (dense 0–14 s: cold open, rewind, tings, call pill, look-down, snap-up, meme, crash; then Mirza booking, Raspored,
the replay banner + clean jump, the end card, and the last frame vs frame 0 side by side) → REVIEW.md entry (round 4).

## Implementation notes (how I would do it)
- **Run offset:** add `c.run0` (≈ 1.2 s: 0.7 cold open + 0.5 rewind). v01 gap = run0 + 0.2. `c.recStart = c.run0` (check how
  film.js draws the REC timer: it must read 00:00 at run0; the REC dot loop runs `k*0.5 < c.still`). In slope3d `drawScreen`,
  `stopAt = Math.floor(c.crash - c.recStart)`. The 3D run can keep absolute times (spdV is 12.5 from t = 0; only the camera mode
  differs before run0). ting1 = e(v01) + 0.05, ting2 +0.75, ting3 +0.7, call = ting3 + 0.6, look-down hold ~1 s,
  `c.cross` (snap-up + swipe) = call + ~1.4, meme0 = cross + 0.1 (→ ≈ 7.3–7.6).
- **Cold open in 3D:** in `shot(t)`: `if (t < c.open1)` return the drop-shot pose of the post-crash phone (reuse the drop branch
  with u = 1, push = 0, off = 0); DROP.visible must include t < c.rw1; the screen banner state like after lastTing. **Rewind**
  `c.rw0 … c.rw1` (≈0.7 → 1.2): at the top of `renderAt` map t → a reversed time (e.g. lerp(c.still − 0.05, c.crash − 0.35, u))
  so the tumble/burst plays backwards fast, and add a `uRewind` uniform to the `grade` shader (scanline bands, RGB split, a
  horizontal jitter/tear, slight desaturation). film.js: hide `#sc-pov`/`#recui`/`#msgs` until run0 (gsap.set at 0 + show at run0;
  note `hide("#sc-pov", c.still)` etc. already exist), the white veil not used in the cold open.
- **Audio:** cut a tail file `assets/sfx/meme-medo-tail.wav` (ffmpeg `-ss 4.95 -t 0.75`, 20 ms fade-in, 120 ms fade-out) and add
  it to `config.sfx` at cue `open0` (= 0) at ~1.0 (the meme plays at gain 1.0 in the voice stem; the fx stem isn't ducked); a
  rewind sound: `whoosh-rev.wav` at ~0.1 on `rw0` (or synthesize a pitch-falling tape whir). Keep all other SFX levels.
- **Call pill:** restyle `#callb` in index.html (≈ 880 × 118, radius 59, top ~48, avatar 78, name 40 px, "mobitel" 28 px,
  buttons 84) and reduce the `#msgs` slide in film.js (250 → ~140). Look-down in `shot()`: `pitch -= 0.8 * k` with k ramping in
  over 0.25 s from call + 0.2, holding, then snapping back in ~0.12 s at `c.cross` (−0.46 − 0.8 ≈ −1.26 rad: the top edge of an 80°
  vfov is then at −0.56 rad: no horizon). Re-key KX: during the look-down drift to x ≈ 20 so at the snap-up the trees are dead
  ahead; start the rush row earlier (`distAt(c.cross + 0.9)` → `distAt(c.cross - 0.4)`); keep right / LEFT / jump / pine.
- **Mirza in the app:** grep "Mirza", "Dino", "17:30", "Kenan" in `config.js`, `lib/film.js`, `lib/dzapp.js`, `lib/dz.js`
  (the app screens come from dizajn.html via lib/dz.js → lib/dzapp.js). Make the 17:30 Raspored row Mirza (Fade + brada, do 18:15,
  20 KM) and highlight it when it lands; rename the 13:00 Mirza row (e.g. "Nedim"). The client booking (scene 7) is made BY the
  client; the Zakazano screen shows Kenan (the barber), so "Mirza's booking" shows mainly in Raspored (+ the replay push).
- **Replay push:** read copy.ts, use its bs title/body for a new booking (fill Mirza, Fade + brada?, petak 17:30 per its
  template); one `.msgb` banner with the Chairo icon (the `#e-logo` paths) dropped in once at ~replay + 0.6, no ting (or one soft
  ting at the halved level), stays ~1.5 s, slides up.
- **Replay jump:** the replay line is x = −2.5 from s = 26 (`repS`). Build a second copy of the wedge + block on that line at
  `repS(tR)` (tR ≈ replay + 1.4: wedge tR−0.2…tR, air tR…tR+0.9, apex block like JT), and add the same `jumpY`-shaped arc to the
  replay camera (a `jumpY2(t)`), landing cleanly before `c.brake`. The replay is ~3.35 s (replay → endIn), so it must fit before
  the hockey stop; the masts/arch on the piste must not collide (arch at s 60, masts at x ±16.9).
- **End card ~4 s + loop:** `c.endIn` later (e.g. L.s("v09") + 0.2), keys/send/ctaL1/endUrl tightened, `Z.endSeconds` so the film
  ends ≈ e(v09) + 0.5. Last 0.3 s: fade `#sc-end` (z 60) to 0 while `shot(t)` for t > filmEnd − 0.35 returns the frame-0 cold-open
  pose (and the white/grey filters are off); verify the last rendered frame ≈ frame 0 (side-by-side in the sheet, PSNR).
