# Chairo — "Ne dođe" · review log

<!-- One section per round (STYLE.md §11): the owner's notes verbatim, what changed, what was measured, what was NOT
     heard/verified, the weakest shot. Every internal re-render gets its own number. -->

## Round 1 · 2026-12-06 · renders/v1.mp4 → internal v2 (deliver: renders/v2-final.mp4 · Telegram copy: renders/v2-tg.mp4)

**Your notes:**
- (none yet: first build from the approved script, NARACIJA.md, via the orchestrator)

**Built:**
- 14 lines word for word from NARACIJA.md (config.js vo[]; the ★ hook marker is not spoken). Stand-in edge-tts Goran +15 %,
  one rate, no per-line rate/tempo; squeeze and gaps as the template; `speed` 1. 29.1 s (speech 0.04–25.17 s, then the end card).
- The chain, every beat cued from its word (SPEC.md): empty chair at 17:00 → calls the evening before (notebook, ticks, two
  pages, clock spins to 23:00) → messages (chat list, two read, two stay on one grey tick) → "Javi ako ne možeš." / "Važi." →
  16:55 "Brate ne mogu danas", the cape drops → Mirza's lock screen "Sutra imaš termin" → "Termin uskoro" → he moves it in the
  app (home → Pomjeri → time wheel 18:30 → Pomjeri) → Kenan's lock "Termin pomjeren" + "Novi termin" (Adnan, 17:00) → Adnan
  walks in and sits → pull back, sign flips, end card.
- Bar: shop gold · phone gold→red · chat gold→red · javi gold→red · bell ✓ (re-pops at the 2 h push) · move ✓; at "Novi termin"
  phone, chat and javi turn green ✓.
- v1 → v2 (internal): the two v02 stills (2.40–2.77 s and 3.57–3.87 s) filled: he glances up at the clock on "termine", and a
  small shrug + head tilt while the "?" hangs.

**Fixed before render (from snapshots):**
- The notebook overlapped the price board (check error content_overlap ×4) → moved up so it covers the board fully, overlap marked intended.
- The 1.3× chat phone peeked in at the bottom from frame 0 (its off-frame y was the 0.92 one) → off-frame y grows with scale.
- Caption "1700": the kit strips ":" → this one caption shows "17:00" (fixed in film.js, kit untouched).
- v06: Kenan cut by the right edge next to the big phone → reframed (S6 wx 470).
- A head-tween tail (gsap_tween_tail) in v05 → retimed.

**Measured:**
- `npm run check`: 0 errors (warnings = one-word caption floor, safe-zone on phone/end-card text, world overflow, price-board contrast: the style).
- Loudness (v2-final): −14.1 LUFS, true peak −1.4 dBTP. Telegram copy: 1080×1920, yuv420p, AAC 192k, faststart.
- Longest silence between words inside the speech (vo.wav, −30 dB): **0.173 s** (23.84 s, inside v14); all others 0.15–0.17 s.
- Scan every 0.5 s (v1, 58 frames): no empty frames, no flashes, every line has its picture.
- Holds (freezedetect 0.3 s) in v2: none during speech except 24.87–25.43 (the sign resting on "Chairo", 0.3 s before the voice
  ends), then the end card.
- Captions vs voice: local Whisper on the mix heard all words in order (spelling-only differences: stovica, sad bače, veće, čeiro;
  "17:00" heard as "1-7-0-0").

**Not verified:**
- Not listened to by ear. In particular how the edge-tts stand-in reads "17:00" (Whisper hears digits; it takes 1.25 s): the owner's
  take should say "sedamnaest" (the script text stays "17:00"); snimak/tts/PROMPTS.md is not filled yet.
- The move flow has no exact design in dizajn.html: it reuses the client home (Pomjeri) and the booking flow's time step; the
  confirm button reads "Pomjeri" (copy from the home card's action), there is no confirmation screen after it.
- The chat list is a generic messenger I drew (title "Poruke", grey ✓ / white ✓✓); per-client times (17:00/17:30/18:00/18:30)
  instead of one 17:00 for all four, so it doesn't read as a double booking.
- Music still the kit default (open question STYLE.md §13).

**Weakest shot:**
- v13 "A slobodnih 17:00 odmah…": ≈ 1.7 s on Kenan's lock screen with only "Termin pomjeren" resting while Adnan walks in at the
  left; the stand-in's slow "17:00" stretches it. Adnan booking is implied (phone glowing in his hand + the push), not shown.
- Runner-up: v10–v11, the pushes are kit size (0.92) over Mirza: true scale and readable at 1080, small at 720p.

## Round 2 · 2026-12-06 · renders/v3.mp4 (deliver: renders/v3-final.mp4 · Telegram copy: renders/v3-tg.mp4)

**Your notes (on v2):**
> ok we need to change the 17 to say "a slobodno u 5 odmah uzme neko drugi" or whatever it is but instead of 17 we say 5 and we personalize a bit this part
> after "javi ako ne mozes" we need to say "a on javi 5 minuta prije" so they know its about client right now is confusing

**Changed:**
- v09 → "A on javi pet minuta prije." ("on" = the client; ★ hook mark kept in NARACIJA). Cues re-timed from the words:
  punch-in on "A" (12.62), the counter phone rings on "javi" (12.90), "Brate ne mogu danas" on "pet" (13.23), confused on
  "minuta" (13.50), angry + the cape drops on "prije" (13.88).
- v13 → "A termin u pet odmah uzme Adnan." (spoken "pet", personalised with the client we see taking it). "Termin pomjeren"
  lands on "termin" (20.32), "Novi termin / Adnan … u 17:00" on "odmah" (20.96), Adnan walks to the chair and sits on "Adnan"
  (sit 21.98, word 21.66–22.13). Adnan now stands at the left on his phone from the moment the lock screen lands (cue
  `adnan13 = lock13`): cued on "pet" he would have had to cross the shop in 0.2 s. App pushes keep the real time (17:00/18:30).
- The film.js caption override that forced "1700" → "17:00" is removed (no clock time is spoken any more).
- NARACIJA.md and config.js vo[] identical; SPEC.md chain + length updated. Only v09 and v13 re-voiced (same edge-tts Goran +15 %,
  one rate). Film 29.1 → **28.1 s** (speech 0.04–24.18 s); v13 is 1.99 s (was 3.15 s).

**Measured / verified:**
- `npm run check`: 0 errors (46 warnings: one-word caption floor etc., as round 1).
- Snapshots of v09 and v13 every 0.2–0.35 s (snaps/r3): each picture sits on its new word (16:55 clock, phone buzz, bubble,
  cape drop; lock → "Termin pomjeren" → Adnan walking with phone → "Novi termin" → he sits under the "Adnan" caption).
- Holds (freezedetect 0.3 s, v3-final): none in v09–v13; the only ones are the same as v2, shifted −1.0 s (23.87 s sign
  resting before the voice ends, then the end card). The old 1.7 s lock-screen rest in v13 is gone.
- Longest silence between words (vo.wav, −30 dB): 0.173 s (inside v14, unchanged); no new gaps.
- Local Whisper (medium) on the new lines: "a on javi 5 minuta prije." / "a termin upet odmah uzme Adnan."
- v3-final: −14.1 LUFS, true peak −1.3 dBTP. Telegram copy: 1080×1920, yuv420p, AAC 192k, faststart.

**Not verified:**
- Not listened to by ear (stand-in voice). "u pet" runs together in the stand-in (Whisper hears "upet").
- Not re-scanned frame by frame outside v09–v13; everything else is unchanged code, shifted by the longer v09 (+0.17 s) and
  shorter v13 (−1.16 s).
- The push body reads "pet 23.10." (petak) while the voice says "u pet" (five o'clock): fine in context, but the same word.

**Weakest shot:**
- v13 now moves throughout but Adnan booking is still implied (phone in hand + push), not shown on his screen.
- Runner-up unchanged: v10–v11 pushes at kit size over Mirza.

## Round 3 · 2026-12-06 · renders/v4.mp4 → internal v5 (deliver: renders/v5-final.mp4 · Telegram copy: renders/v5-tg.mp4)

**Your notes (on v3):**
> "pa si svakog zvao dan prije" should be "pa si svakog zvao dan ranije"
> instead of "pola dana na telefonu" say "citav dan na telefonu"
> then "pa si napravio da mu telefon sam javi vece prije" is using the prije again and its sounding so off, even if it wasnt off

**Changed:**
- v04 → "Pa si svakog zvao dan ranije." · v05 → "Čitav dan na telefonu." · v10 → "Pa si napravio da mu telefon sam javi dan
  pred termin." · v11 → "I dva sata pred termin." (parallel with v10, and no third "prije" right after v09 "…pet minuta prije").
  NARACIJA.md, config.js vo[] and SPEC.md identical. Pictures unchanged.
- Cues re-anchored to the new words: the third notebook tick on "ranije" (6.80); the second page's ticks on "dan" / "na" /
  "telefonu" (7.65 / 7.88 / 8.02), phone red on "telefonu"; "Sutra imaš termin" still on "javi" (15.79), "Termin uskoro" on
  "sata" (17.22).
- Only v04, v05, v10, v11 re-voiced (same edge-tts Goran +15 %, one rate; the cache kept the other ten). Film 28.1 → **28.24 s**
  (speech 0.04–24.32 s).
- v4 → v5 (internal): v4 had a 0.30 s still at 10.5–10.8 s (end of v07, before the cut to v08; it was 0.27 s in v3 and grew with the
  new timing) → Kenan's bored head tilt on "pročita" now runs on until v08 starts (lib/film.js, from cues, no typed seconds).

**Measured / verified:**
- `npm run check`: 0 errors.
- Snapshots of v04–v05 and v10–v11 (snaps/r4): ticks on "zvao/dan/ranije", page turn on "Čitav", push on "javi", lock 15:00 +
  "Termin uskoro" on "sata"; captions show the new words.
- Longest silence between words (vo.wav, −30 dB): 0.173 s (inside v14, unchanged); no new gaps.
- Holds (freezedetect 0.25 s, v5-final): none during speech; only the sign resting on "Chairo" (24.0 s, 0.57 s, as before) and the end card.
- Local Whisper (medium) on the new lines: "pa si svakog zvao dan ranije, čitav dan na telefonu." / "Pa si napravio da mu telefon
  sam javi dan pred termin i 2 sata pred termin."
- v5-final: −14.0 LUFS, true peak −1.4 dBTP. Telegram copy: 1080×1920, yuv420p, AAC 192k, faststart, 28.27 s.

**Not verified:**
- Not listened to by ear (stand-in voice).
- No full frame-by-frame rescan outside v04–v05, v07 end and v10–v11; the rest is unchanged code, shifted by the line lengths.
- v10: the lock screen sits empty from 14.5 s until the push on "javi" (15.79 s); Mirza sways and the camera pushes in, so it is
  not a still, but it is the same quiet stretch as v3.
- snimak/tts/PROMPTS.md (owner's take) not updated for the new lines.

**Weakest shot:**
- Unchanged from round 2: v13 Adnan booking implied, not shown; runner-up v10–v11 pushes at kit size over Mirza.

## Round 4 · 2026-12-06 · renders/v6.mp4 → internal v7 (deliver: renders/v7-final.mp4 · Telegram copy: renders/v7-tg.mp4)

**Your notes (on v5):**
> "pa si napravio da mu telefon sam javi dan pred termin, i 2 sata prije termina, a ako ne moze on ga samo pomjeri"
>
> lets move the botom progress bar a bit upwards it is killed down there, never seen bcs its behind the description of videos
> also i dunno if this video is using the 1.025x speedup on everything if not apply so

**Changed:**
- v10–v12 = your sentence, still three lines so the pictures keep their beats: v10 "Pa si napravio da mu telefon sam javi dan
  pred termin," · v11 "i dva sata prije termina," · v12 "a ako ne može, on ga samo pomjeri." (NARACIJA.md, config.js vo[],
  SPEC.md identical). Only these three re-voiced (edge-tts Goran +15 %, one rate). v13 unchanged.
- Cues: "Sutra imaš termin" still on "javi", "Termin uskoro" on "sata"; v12 re-anchored: Mirza taps Pomjeri on "može", the time
  wheel rolls to 18:30 on "on", he presses Pomjeri on "pomjeri" (was "sam" / "pomjeri" / "termin").
- The bar: top 1702 → **1390** (bottom 1838 → 1526), out of the TikTok/Reels caption zone. Changed in lib/kit.js (BAR.top now
  also sets the CSS top; the off-frame "below" position follows it) + index.html, the same in `_template-ulica/` (kit.js,
  index.html, STYLE.md §6 + §12; memory.md Never do).
- v10: the bar now leaves for the top with the whip (`barUp10 = whip10 − 0.05`). At phone10 − 0.45 it had landed on top of the
  BRKO BARBER sign for 0.3 s in the v09 shot (npm run check: text_occluded error, also in v5, just not sampled before).
- `config.speed` 1 → **1.025** (as telefon-zvoni; the kit/build already supported it). `_template-ulica/config.js` default 1.025.
- v6 → v7 (internal): v6 had a 0.30 s still at 9.27 s real (end of v06, the four rows sent, waiting for "Pola") → a slow push-in
  on the chat shot from the landed S6 to S6b until the v08 cut (lib/film.js, from cues).

**Measured / verified:**
- `npm run check`: 0 errors (49 warnings: one-word caption floor, safe zone on phone/price board, as before).
- Length: story 28.47 s → **27.80 s** real (÷ 1.025 = 27.78; v5 was 28.27 s at speed 1 with the old, shorter v10–v12).
  mix.wav and vo.wav are 27.83 s (stretched); speech ends 23.88 s real = 24.48 story ✓.
- Snapshots (snaps/r5, r5b, r5c) at the real times (story ÷ 1.025): bar at 1390 in the opening, A, the close, notebook, door,
  v09 punch: always on the road under the floor line, clear of feet and props; at the top while each phone is up; the v09 → v10
  whip move; v12 tap → wheel 18:30 → Pomjeri; v13. Contact sheet every 0.5 s of v7-final: no empty frames or flashes.
- Captions on the new words (snapshot words "da/javi/sata/ne/može/ga/samo/pomjeri" match the voice under them).
- Longest silence between words (vo.wav, −30 dB): 0.176 s (the comma in v12 "može, on"); the v10→v11 and v11→v12 joins are
  0.12 s, same as every other line join → the three lines run as one sentence.
- Holds (freezedetect 0.25 s, v7-final): 2.43 s (0.27 s, v02, under 0.3), 23.73 s (0.47 s, the sign resting on "Chairo", as
  before), then the end card. The v6 0.30 s still is gone.
- Local Whisper (medium) on v7-final: "…pa si napravio da mu telefon sam javi dan pred termin i 2 sata prije termina, a ako ne
  može, on ga samo pomjeri, a termin u 5 odmah uzme Adnan." (heard as one sentence; line 13 follows on).
- v7-final −14.1 LUFS, true peak −1.3 dBTP. Telegram copy: 1080×1920, yuv420p, H.264 CRF 23, AAC 192k, faststart, 27.8 s.

**Not verified:**
- Not listened to by ear (stand-in voice). The comma intonation is three separate edge-tts takes glued at 0.12 s: Whisper hears
  one sentence, but whether v10/v11 end with a rising "comma" tone or a falling one is not heard. The owner's one-take
  (PROMPTS.md updated with the full current script) will do this properly.
- The bar position not checked inside the real TikTok/Reels apps; 1526 is above the bottom 20 % (1536), but long descriptions
  can climb higher.
- "a ako ne može … a termin u pet …": two "a" openings close together; reads fine in Whisper, not judged by ear.

**Weakest shot:**
- Unchanged: v13 Adnan booking implied (phone in hand + push), not shown; runner-up v10 lock screen empty until "javi".
