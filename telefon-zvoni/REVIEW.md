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
