# Chairo — "Telefon zvoni" · review log

## Round 1 · 2026-12-05 · renders/v1.mp4 (exact mix: renders/v1-final.mp4 · Telegram copy: renders/v1-tg.mp4)

**Your notes:**
- (none yet: first build. The brief and script came from the orchestrator, built with no approval gate as asked)

**Built:**
- 14-line script exactly as briefed (config.js vo[], NARACIJA.md). Stand-in edge-tts Goran at the kit's base +15 %, one rate,
  no per-line rate or tempo. 29.2 s total (speech 0.04–25.32 s, then the end card).
- The chain: calls (counter phone rings → answers mid-cut → stops answering → missed calls stack, a caller walks off) →
  messages (bubbles over Kenan, the clock runs 10 min) → story (free times) → double booking ("17:00!" × 2) → the real booking
  flow at Mirza's (Kenan → time wheel → Zakazano) → "Novi termin" on Kenan's lock screen → calm cutting → Chairo sign + end card.
- Bar: shop gold · phone gold→red · chat gold→red · story gold→red · booking green ✓; at the push the earlier four turn green ✓.
- Same client in the chair the whole film (one haircut that never ends while the phone runs the day); he gets angrier until
  the app beat, then relaxes.
- New pieces: counter phone on a stand (lib/world.js, `config.counterPhone`), phone-at-ear arm (`earP` in World.person),
  couch + Senad popping in with the opening props (kit curve values), message / "17:00!" bubbles and phone screens (index.html CSS),
  this film's phone with its own screens (lib/film.js: same 0.92 scale / place / rise / drop as the kit).

**Fixed before render (from snapshots):**
- "17:00!" bubble over the price board (check error content_overlap) → bubbles moved off the board.
- The B9 wide put the BRKO BARBER sign inside the caption band → framed lower (sign above the caption).
- The oldest message bubble slid into the caption band while fading → it fades out in place instead of moving up.
- Adnan stood in front of Senad on the couch → Senad on the left seat, the two clients meet further right.

**Measured:**
- `npm run check`: 0 errors (warnings = one-word caption floor, safe-zone on phone/end-card text, world overflow: the style).
- Loudness (v1-final): −14.1 LUFS, true peak −1.5 dBTP.
- Longest silence between words inside the speech (vo.wav, silencedetect −30 dB): **0.173 s** (13.00 s, v07→v08); all others 0.13–0.17 s.
- Scan every 0.5 s (60-frame contact sheet): no empty frames, no flashes, every beat on screen while its words play.
- Holds during speech (freezedetect 0.3 s): one, 21.57–21.87 s (the push resting on the lock screen before the phone drops).
- Captions vs voice: local Whisper (`tools/transcribe.mjs --free`) heard all 74 words in order; caption starts within 0.25 s of the
  heard words (spelling-only differences: klienti, store, čeiro).

**Not verified:**
- Not listened to by ear (stand-in only; checked by transcript and levels).
- The owner's ElevenLabs take is not in yet: after it, re-check holds and re-spread beats (the real take is slower).
- Music bed still the kit default (open question STYLE.md §13).

**Weakest shot:**
- v09 "Dvojica uzmu isti termin": the bump reads as two men stopping close rather than a clear collision, and Kenan stepping
  between them is quick. Next: a real shoulder bump (both knocked back with a small hop + thud), the two "17:00!" a beat longer.
- Runner-up: v05: the missed-call rows are true scale on the small phone, readable but small; the caller outside is small.

## Round 2 · 2026-12-06 · renders/v2.mp4 (exact mix: renders/v2-final.mp4 · Telegram copy: renders/v2-tg.mp4)

**Your notes (verbatim, via the orchestrator):**
1. Script changes (edge-tts stand-in, same voice and base rate):
   - v04 "Pa više nisi javljao." → **"Pa si prestao da se javljaš."**
   - v05 "Propušteni pozivi. Izgubljene mušterije." → **"Propuštaš pozive, gubiš mušterije."** (spoken to him: what happens to him)
   - v12 "Tebi samo stigne: Novi termin." → **"Tebi samo stigne notifikacija."** The picture stays the same: the real "Novi termin" banner via `lib/notif.js` lands on "notifikacija".
   - Update `NARACIJA.md` and the captions. In `snimak/tts/PROMPTS.md`, update both the Option A one-take text and the Option B rows to the new wording (keep the tags).
2. **The whole video and speech 1.05× faster:** "we should probably make the whole video and speech 1.05x, a bit faster."
3. Fix these from my review of v1 too:
   - **(a)** During "story" (~14.5 s) the phone sits LEFT of centre. Every phone must be centred (memory rule).
   - **(b)** v09 "Dvojica uzmu isti termin" is weak. Make it a real shoulder bump: both knocked back with a small hop, plus a thud. Make the "17:00!" bubbles bigger and readable, held long enough to read. Kenan steps between them clearly.
   - **(c)** The booking flow skips the service step (step counter 1/3 → 3/3). Show barber → service (Fade) → time drums → Zakaži, quickly, using the real `Screens` flow. Or, if time is too tight, make the counter consistent with the steps you show. No inconsistent step numbers.
   - **(d)** Keep the missed-call rows at true scale (memory: notifications at true scale on the phone), but make sure they're readable at 720p full screen and the caller outside reads as hanging up and leaving.

**Built:**
- **Script:** v04 / v05 / v12 re-spoken (edge-tts Goran +15 %, same as all lines); config.js vo[], NARACIJA.md, captions (from `say`),
  PROMPTS.md Option A + B updated. Cues moved to the new words (ring4 "prestao", red4 "javljaš", miss rows on "pozive" / "gubiš" /
  "mušterije", the push `ban` on "notifikacija").
- **Speed 1.05 = one setting, `config.speed`.** Built on the story clock (voice at its natural rate); `tools/build.mjs` time-stretches
  the finished mix once (ffmpeg `atempo=1.05`, pitch kept; stems too) and writes the real length into index.html; `lib/kit.js`
  `K.publish("main")` nests the story timeline in the registered one at `timeScale 1.05`, so every cue, tween, the opening build,
  walks, whips, captions and the end card run 5 % faster, rendered frame by frame at 30 fps (828 frames, no setpts). Recording mode
  goes through the same path (split-take → recording lines → same speed). Ported to `_template-ulica/` (config `speed: 1` = off by
  default, build, kit, film.js), documented in STYLE.md §7 (+ §12 r2 lines) and memory.md.
- **(a)** The phone was already at x 540 (measured v1: 354–725 px, centre 539.5), but the chair + mirror arch behind it sat ~60 px
  right of its axis, so it read left. New shot `G8` (wx = chair 977) for the story (v08) and the lock screen (v12): chair, arch and
  client sit straight above the phone.
- **(b)** v09: closer shot (`B9` s 0.9); they rush in from both frame edges, shoulders touch, both knocked back 90–115 px with a
  38 px hop and a lean, yellow impact burst, 0.2 s camera shake, thud at 0.8. "17:00!" bubbles 72 px type (was 44), pushed outwards
  over each man, under the caption band, up ~1.0 s (s 15.34–16.36 story). Kenan walks in front (z 25) into the gap and shrugs.
- **(c)** The real three steps, quick: 1/3 swipe to Kenan → Nastavi → 2/3 chips (Šišanje) + service drum Makaze → Fade → Nastavi
  → 3/3 day + time drum to 17:00 → Zakaži · 15 KM → Zakazano. Counter 1/3 → 2/3 → 3/3, bars fill one per step, title builds
  "Kenan mi radi" → "fade," → "danas u 17:00". A second touch dot for drags (taps and drags overlap in this tempo).
- **(d)** Rows stay iOS true scale on the phone; the phone comes up at 1.4 for this beat only (≈ 550 px wide, title ≈ 24 px at
  1080 → ≈ 16 px at 720p), back to the kit 0.92 before v08. The caller stands right of the phone, bigger (`S5` s 0.95): on
  "pozive" he takes the phone off his ear (arm swings down), a red "call ended" badge pops (+ pop), he shakes his head, then looks
  right and walks out of the frame on "gubiš".

**Measured:**
- Length **27.6 s** (story 28.95 s ÷ 1.05; v1 was 29.2 s). Speech 0.04–23.84 s, then the end card.
- `npm run check`: 0 errors (same warning set as r1: one-word caption floor, safe-zone, world overflow).
- Loudness (v2-final): −14.1 LUFS, true peak −1.3 dBTP. Telegram copy: 1080×1920, yuv420p, AAC 192k, faststart.
- Longest silence between words inside the speech (vo.wav, −30 dB): **0.162 s** (22.57 s, inside v14).
- Scan every 0.5 s (56-frame sheet): no empty frames or flashes, every beat on screen with its words.
- Holds (freezedetect 0.3 s): 3.93–4.33 and 4.60–4.90 (v03, Kenan on the phone: same as v1's 4.13 / 4.83, now scaled), then only
  after the speech (end card). v1's 18.7 s booking hold is gone.
- Captions vs voice: local Whisper heard all 75 words in order; caption starts within 0.22 s ("dalje"; spelling-only: stor, čeiro).

**Not verified:**
- Not listened to by ear (atempo on the full mix incl. sfx transients and the synth bed; checked by transcript and levels).
- The owner's ElevenLabs take still to come: it will be laid out at its own pace and sped by the same 1.05.
- (a) is my reading of "left": the phone itself was pixel-centred; if he meant something else, it's still open.

**Weakest shot:**
- v10–v11, the booking flow: three steps + Zakaži in ≈ 2.4 s real; the service step is up ≈ 0.5 s and the title turns to
  "danas u 17:00" only ≈ 0.03 s before the Zakaži tap. It reads as a quick real flow, not a readable one.
- Runner-up: v09 is still only 1.5 s of voice: the hit itself lasts ≈ 0.3 s; the bubbles hold ≈ 1 s.

## Round 3 · 2026-12-06 · renders/v4.mp4 (exact mix: renders/v4-final.mp4 · Telegram copy: renders/v4-tg.mp4)

(v3 = the first pass of this round, kept: it still had the two 0.33 s holds in v03. v4 adds one slow push-in there. Same audio.)

**Your notes (via the orchestrator):**
- The final narrator: one ElevenLabs v3 take, `snimak/tts/full.mp3` (28.45 s) + Scribe words `full.json`. All words correct
  (Scribe writes "10" for "deset" and "Čero" for "Chairo").
- `config.speed` 1.05 → **1.025** (set by the owner).
- Split into v01–v14, switch to the recording with `oneLevel`, keep squeeze; captions from `say` on Scribe times by order;
  every cue on the new words, no holds over ~0.3 s; more room for the booking flow (service step ≥ ~0.8 s, the title
  updates before the tap); −14 LUFS, TP ≤ −1 dBTP.

**Built:**
- `node tools/split-take.mjs snimak/tts/full.mp3` → `snimak/tts/v01–v14.mp3 + .json`. All 13 cuts sit in silence at the
  quietest 20 ms point just before the next line's first sound (−63…−90 dB). Breaths stay with the line they open (e.g. v13's
  intake before "A"). v10 | v11: the real silence between "termine" and "i" is ≈ 0.12 s (Scribe: 0.2 s; not 0.5 s), and
  the cut sits in it at 21.267 s (−64 dB).
- `tools/split-take.mjs`: each line's .json now carries the **script spelling** (the `say` token, by order) as `text` and
  Scribe's own word as `heard` ("10" → deset, "Čero" → Chairo), so build.mjs's letter alignment matches exactly and the
  captions read "deset" and the green "Chairo".
- `config.voice` → `{ provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true }`; the edge line stays commented.
  Squeeze unchanged (no inside-line pause in this take crossed 0.15 s at −40 dB, so nothing was cut).
- Cues on the new words (story clock; real = ÷ 1.025):
  - v04: the phone goes down on "prestao" (`hangup4` = prestao − 0.12), rings again 0.22 s into it, red on "javljaš".
  - v09: "17:00!" × 2 on "isti" (`say9`); the bump stays between "Dvojica" and "isti" (uzmu − 0.12).
  - **Booking flow** (v10–v11), each step readable (real seconds):
    1/3 barber: phone up 16.81, swipe to Kenan 17.19–17.68, Nastavi 17.72 → 1.10 s on screen;
    2/3 service: in 17.91, drum to Fade 18.03–18.42, **"fade," lands 18.42** (0.22 s before the tap), Nastavi 18.64 → **0.93 s**;
    3/3 time: in 18.84, drum to 17:00 18.94–19.44, **"danas u 17:00" 19.44** (0.24 s before Zakaži), Zakaži 19.69 → 0.85 s;
    **Zakazano 19.84** = "zakaže" (19.84). Before (v2): ≈ 2.4 s for all three, service ≈ 0.5 s, title 0.03 s before the tap.
  - v03: a slow push-in (`T3b`, 0.82 → 0.87) from the answer to the hang-up, so the v03 lines no longer hold (v4).
  - Everything else follows the words as written: ring on "zovu", answer on "Javljaš", missed calls from "Propuštaš", the caller
    walks on "gubiš", bubbles on poruke / jedan / dopisuješ / deset / minuta, story on "slobodne"/"termine"/"story", the push on
    "notifikacija", calm cutting from 22.25 (mirno 22.62), the sign flip on "Chairo".

**Measured:**
- Length **29.83 s** (story 30.55 s ÷ 1.025; v2 was 27.6 s). Speech 0.04–25.98 s, then the end card.
- `npm run check`: 0 errors (warnings: one-word caption floor, safe-zone, world overflow, price-board type: the style).
- Loudness (v4-final and v4-tg): **−14.0 LUFS, true peak −1.5 dBTP**. Telegram copy: 1080×1920, yuv420p, AAC 192k, faststart.
- Longest silence between words in the speech (vo.wav): **0.129 s at −40 dB** (24.38 s, v13 → v14). At −30 dB the longest is
  0.265 s (7.03 s, v04 → v05): the soft "š" decay of "javljaš" falls under −30 dB; nothing is silent there. Next: 0.227 s
  (v11 → v12), 0.207 s (v09 → v10).
- Scan every 0.5 s (60-frame sheet, v3 and v4): no empty frames or flashes, every beat on screen with its words.
- Holds (freezedetect 0.3 s, v4): **none during the speech**. After it: 25.77–26.23 (the Chairo-sign wide settles; overlaps
  the last 0.2 s of "Chairo"), then the end card. v3 still had 4.37–4.70 and 4.97–5.30 (v03).
- Captions vs voice: local Whisper (`--free`) heard every script word in order ("klienti", "ustred", "prestavao", "10", "Čero",
  "da bi" for "Tebi"). Its word times run 0.15–0.36 s early all through (Whisper drift); checked against the vo.wav onsets
  instead (Propuštaš, Pa (v10), A (v13), isti, termin): captions land within ≈ 0.1 s of the spoken onset.

**Not verified:**
- Not listened to by ear (the take, the cuts, the squeeze seams, atempo 1.025 on the mix): checked by levels, energy profiles
  and transcript only.
- The v03 push-in is subtle (5 %): it removes the freeze, but it's a camera drift, not a new action.

**Weakest shot:**
- v09 is still the shortest idea for its weight: bump → "17:00!" × 2 → Kenan's shrug in ≈ 1.8 s real; the bubbles hold ≈ 0.9 s.
- Runner-up: the booking flow is readable now but still fast at 3/3 (0.85 s, the time drum + Zakaži); the barber step leans long.
