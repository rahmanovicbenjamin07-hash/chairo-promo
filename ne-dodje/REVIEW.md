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

## Round 5 · 2026-12-06 · renders/v8.mp4 → internal v9 → v10 (deliver: renders/v10-final.mp4 · Telegram copy: renders/v10-tg.mp4)

(v8 = the take dropped in, kept with its Telegram copy v8-tg: it had two 0.33 s stills. v9 = first fill attempt, too subtle,
no tg copy. v10 = the slow push-ins below. Same audio in v8–v10 apart from nothing: the voice/mix did not change after v8.)

**Your notes:**
> here is the sound use it

(The owner's ElevenLabs v3 one-take of PROMPTS.md Option A. Original file: `/Users/admin/Downloads/chhchc.mp3`, copied
byte-identical to `snimak/tts/full.mp3`, 28.11 s.)

**Listen-check (transcription, before any change):**
- Scribe (`node tools/transcribe.mjs snimak/tts/full.mp3` → `full.json`): **80 words, all 14 lines word for word, in order,
  none missing.** Only punctuation differs ("rekao, javi…" with no quote marks; "Čestitam! Upravo…" with an exclamation).
- Local Whisper medium (`--free`, second ear): same words; its own slips "sad bačen" (sat), "dan pre termin" (pred; Scribe
  hears "pred"), "terminu pet" (termin u pet).
- **"Chairo" is pronounced with a diphthong: Scribe writes "Čairo", Whisper "čeiro", i.e. CHAI-ro / CHEI-ro, not a flat
  "Čero".** Captions show "Chairo" either way. Not heard by ear: if the owner wants a clean "Čero", only line 14 needs a
  new take (PROMPTS.md: write `Čeiro`/`Čero` for that take).
- Lines 10–12 flow as one sentence: "…dan pred termin i dva sata prije termina, a ako ne može, on ga samo pomjeri." Gaps
  "termin"→"i" 0.06 s and "termina,"→"a" 0.26 s (comma); there is no real silence at the v10|v11 or v11|v12 cuts.

**Changed:**
- `tools/split-take.mjs`: ported telefon-zvoni's r3 fix (each line's .json carries the script spelling as `text`, Scribe's
  own word as `heard`), so "Čairo." aligns to the green "Chairo" caption. Then `node tools/split-take.mjs snimak/tts/full.mp3`
  → v01–v14 (+ .json). All 13 cuts fall between the right words, at the quietest 20 ms point (−60…−92 dB; v10|v11 −39 dB and
  v11|v12 −48 dB because the take runs on there, correct for the one sentence). Breaths stay with the line they open.
- `config.voice` → `{ provider: "recording", lines: "snimak/tts/{id}.mp3", oneLevel: true }` (edge line kept as a comment); no
  rate/tempo. **`config.speed` stays 1.025**: STYLE §7 says the global speed works unchanged for a recording (record at natural
  pace, don't speed the take; the whole film is stretched once). So the take plays 1.025× like everything else, pitch kept.
  Squeeze unchanged (it cut nothing: no inside-line pause in the take is silent below −40 dB for > 0.15 s).
- Line joins: the take opens five lines on a soft breath (≈ −46 dB, above squeeze's −40) after the previous line's decay,
  leaving 0.20–0.35 s quiet joins at −30 dB. `gap` on v02 −0.05, v03 0.02, v04 −0.03, v06 −0.03, v08 −0.13 (was 0.05) overlaps
  that quiet tail and head (lines are mixed additively; the take itself is untouched).
- Stills: the take is slower than the stand-in (story 28.47 → 30.08 s). v8 had two 0.33 s stills during speech: v02, the
  comma after "termine" (2.50 s), and v08, "Pa si rekao" before "Javi" (11.57 s). v9's small head/arm moves were too subtle to
  register. v10: slow sine push-ins `T2 → T2b` (cam2 + 0.45 → cam3) and `S8 → S8b` (cam8 + 0.45 → cam9), plus a new cue
  `turn8` = "rekao" (Kenan turns to the client, hand starts up) and a slow head settle after the clock glance (all from cues).
- `#prices` marked `data-layout-allow-overlap`: with the new timing, `npm run check` sampled the caption over the dimmed price
  board in the v06–v07 chat shot (4 content_overlap errors). It is the same picture as v7 (checked v7.mp4 frames). Reframing would
  put Kenan behind the phone or the sign under the top bar, so the board is marked as background.

**Measured / verified:**
- `npm run check`: 0 errors (warnings: one-word caption floor, price-board type size, end-card URL safe zone: the style).
- Length **29.35 s** real (story 30.08 s ÷ 1.025; v7 was 27.80 s). Speech 0.04–25.53 s real, then the end card.
- Every cue is on its word: all 80 word starts in timing.js equal Scribe's word starts mapped into the film (max diff 0.000 s),
  and every cue is `L.w`/`L.s`-anchored. The `max()` guards behave as in v7: whip13 lands on v13's "A"; Adnan sits 0.33 s
  after "Adnan" (the end of his 0.9 s walk); the sign flips 0.05 s before "Chairo".
- Snapshots of 22 key cues (snaps/r6) + the overlap moments (snaps/r6a): "?" on dođe, ticks on zvao/telefonu, rows on
  slao/poruke, grey ticks on pročita, bubble on Javi / "Važi." on možeš, "Brate ne mogu danas" on pet, pushes on javi / sata,
  Pomjeri on može, 18:30 on pomjeri, "Termin pomjeren" on termin, "Novi termin" on odmah, Adnan seated, Chairo sign + card.
- Longest silence between words (vo.wav): **0.12 s at −40 dB**. At −30 dB: joins ≤ 0.19 s; inside v14, the take's own comma
  breath "Čestitam, … upravo" is **0.30 s** (a breath at −45 dB, not cut: squeeze is fixed and it is inside the line).
- Holds (freezedetect 0.25 s, v10-final): **none during speech**. 25.30–25.77 the sign resting on "Chairo" (overlaps the last
  0.23 s of the word, as in v7), then the end card.
- Contact sheet every 0.5 s of v10-final: no empty frames or flashes, every line has its picture.
- Local Whisper (medium) on v10-final: every word in order ("…javi dan pre termin i dva sata prije termina. A ako ne može, on ga
  samo pomjeri, a terminu pet odmah uzme Adnan. Čestitam, upravo si napravio čeiro.").
- v10-final and v10-tg: **−14.0 LUFS, true peak −1.5 dBTP**. Telegram copy as v7-tg: 1080×1920, yuv420p, H.264 High CRF 23,
  AAC 192k 48 kHz, faststart, 29.37 s. (v8-final / v8-tg exist too, same audio, with the two stills.)

**Not verified:**
- Not listened to by ear. "Chairo" pronunciation judged from two transcribers only (both hear a diphthong, "Čairo"/"čeiro").
- Whether the five tightened joins (gap < 0.05) sound natural: they overlap only quiet decay/breath, but not heard.
- The comma intonation of v10/v11 comes from the one take (Scribe/Whisper hear one sentence); not judged by ear.
- The 0.30 s "Čestitam, … upravo" breath is left as the narrator's beat (the camera is pulling back through it).

**Weakest shot:**
- v10: Mirza's lock screen sits empty ≈ 1.5 s from "napravio" to the push on "javi" (Mirza sways, camera pushes; unchanged).
- Runner-up: v13, Adnan booking implied (phone in hand + push), not shown.

## Round 6 · 2026-12-06 · renders/v11.mp4 → v12 → v13 (deliver: renders/v13-final.mp4 · Telegram copy: renders/v13-tg.mp4)

(v11 = the lock-screen fix alone, r5 audio, with v11-final/v11-tg. v12 = + the v07/v14 retakes, internal (it had a 0.63 s still
on the sign, see below; v12-tg was made before that was found). v13 = v12 + a slow push on the sign: the delivery.)

**Your note (on v10):**
> when he says "2 sata prije termina" the time and info on phone is not centered, but is shifted to left

**Script change (requested with this round):** line 7 is now "Pola ih ne pročita." in NARACIJA.md, SPEC.md and
snimak/tts/PROMPTS.md (one-take text, the per-line table, and a new "r6 pickup: line 7 only" section saying how to drop in
the new take). The v07 audio is untouched (still the r5 take, "Pola ne pročita.", no TTS).

**Cause:** Mirza's lock screen changes in place from Thursday 20:00 (v10) to Friday 15:00 (v11). The date and the clock are
each a `.stk` stack (index.html): the stack box took the width of its FIRST value and put each later value
`position: absolute; left: 0` inside it. So the later value was left-aligned in the box of the wider earlier one:
"Petak, 23. oktobar" inside the "Četvrtak, 22. oktobar" box, and "15:00" inside the "20:00" box. That's why only line 11 was off.
Kenan's lock (v13, 15:01) is a single value, not a stack, so it was never affected; the push cards are absolutely centred.

**Fix (root):** `.stk` is now `display: inline-grid; justify-items: center`, with every child in the same grid cell
(`grid-area: 1 / 1`). The box is as wide as the widest value and each value is centred in it. Same change in
`_template-ulica/index.html`: there the stack only drives the status-bar time and the "još N min" pill, which had the same
latent left drift by a few px, now fixed. telefon-zvoni has the same CSS but no changing lock-screen stack (its status is
one value), so it's not visibly affected; left untouched (another session works there). STYLE.md §12 + memory.md noted.

**Line 7 in the build (v11 only):** v11 kept `say: "Pola ne pročita."` because its audio was still the r5 take (with "ih" in
`say`, the aligner gives "ih" no sound and a caption "ih" would flash 0.1 s over a word nobody says). Superseded in v12/v13 by
the retake below.

**Measured / verified:**
- `npm run check`: 0 errors.
- Lock screens snapshotted (zoomed on the phone screen) at real 15.6, 16.9, 17.62 (v10 empty + "Sutra imaš termin"),
  18.15, 18.75 (v11 15:00 + "Termin uskoro"), 21.46, 22.44 (v13 "Termin pomjeren" / "Novi termin"). Ink-bbox centre of the
  date and the clock against the screen centre (px at 2×, screen ≈ 812 px):
  before: v11 date **−26**, clock **−13**; v10 date 0 / clock +1; v13 date +1 / clock −4.
  after: v11 date **+1…+2**, clock **+2**; v10 0 / +1; v13 +1 / −4…−5 (that −4 on "15:01" is the "1" glyph's ink, not
  layout: the line is a single value, `left: 0; right: 0; text-align: center`, and it's the same before/after).
- In the rendered video (1080 wide, 18.5 s): v10-final clock centre 528.5 px against the push card's 539.5 → v11-final 540.5.
  Side-by-side crop checked by eye: date and clock centred over the card.
- Status-bar time stack (19:42 chat, 15:00 home) still in place (snapshots).
- v11-final and v11-tg: −14.0 LUFS, true peak −1.5 dBTP. Telegram copy as v10-tg: 1080×1920, yuv420p, H.264 High CRF 23,
  AAC 192k 48 kHz, faststart, 29.37 s.

**Not verified:**
- Not listened to by ear (audio identical to v10).
- `_template-ulica`: the "još N min" pill inside the template film not snapshotted at its step moments (the CSS change only
  centres each value in the widest one's box); status bar checked.
- Line 7's new wording not in picture/captions yet (waits for the take).

**Weakest shot:**
- Unchanged: v10, Mirza's lock screen empty ≈ 1.5 s from "napravio" to the push on "javi". Runner-up v13, Adnan booking implied.

### Round 6b · the owner's retakes for lines 7 and 14 (v12 → v13)

**Note (via the coordinator):** retakes for line 7 ("Pola ih ne pročita.", /Users/admin/Downloads/polane.mp3) and line 14
("Čestitam, upravo si napravio Čero.", fixes the "Čairo" pronunciation, /Users/admin/Downloads/cestita.mp3); script and
captions stay "…napravio Chairo."

**Changed:**
- snimak/tts: r5 lines kept as `v07-r5.mp3/.json`, `v14-r5.mp3/.json`; the retakes (byte-identical to the Downloads files) copied
  to `v07.mp3`, `v14.mp3`; `node tools/transcribe.mjs` (Scribe) on each → `v07.json`, `v14.json`, then the split-take mapping:
  script spelling in `text`, Scribe's word in `heard` (`Chairo` ← heard `čejro.`).
- config.js vo[]: v07 `say: "Pola ih ne pročita."`, `gain: 2.3`; v14 `gain: -1.6`, `gap: -0.01` (was 0.05). `say` for v14 unchanged.
- tools/build.mjs: new per-line `gain` (dB), applied to a line's file before trimming/squeeze/oneLevel (for pickups recorded at
  another level). ne-dodje only; `_template-ulica/tools/build.mjs` doesn't have it yet.
- Level: speech RMS (samples > 0.02, as build measures) retake v07 −17.5 dB vs r5 v07 −15.2 → +2.3; retake v14 −15.5 vs r5 v14
  −17.1 → −1.6. In the mixed vo.wav: v06 −15.4, **v07 −15.9**, v08 −15.7, v13 −15.8, **v14 −17.1** (= r5 v14, which was quieter
  than the rest in the one-take too; kept, as oneLevel keeps the take's dynamics).
- Trim: the build trims each file to its signal (squeeze −40 dB, 0.02 s head, 0.05 s tail): v07 file 0.05–1.28 s of 1.41, v14
  0.06–3.17 s of 3.32. Squeeze cut nothing inside either line (the v14 comma is breath at −42…−48 dB RMS with peaks over −40).
- Cues: all v07/v14 cues are word-anchored and moved with the audio: read7 on "Pola" (10.40 story), stripe7 on "ne" (10.86),
  red7 on "pročita" (11.00); sign = "Chairo" − 0.05 (26.29 story, 25.65 real; the flip lands by 25.9 s, on the word). The
  caption "ih" now pops on its own word (10.68). Everything after v07 sits 0.30 s later (the retake is slower: 1.23 s vs 0.93).
- Length 29.35 → **30.06 s** real (story 30.81).
- v12 had a **0.63 s still** (25.87–26.50) on the flipped sign: the retake's "Čero" is drawn out (0.46 s) and the card follows the
  line's end. v13: new cue `rest14 = sign + 0.36` (flip landed) and a slow sine push `wide → W14b` (s 0.418 → 0.44, toward the
  sign) until card + 0.6 (lib/film.js `S.W14b`).

**Heard (transcription; not by ear):**
- **v14: no, not a clean "Čero" by the transcribers.** Scribe writes the retake's last word as **"čejro."** (r5: "Čairo."), local
  Whisper as **"čeiro!"** (r5: "čeiro."). So Scribe hears it moved from "ai" toward "ei", but both still hear a diphthong (CHEI-ro),
  not a flat "Čero". Captions/sign show "Chairo" either way. Worth a listen; if it should be flatter, try spelling `Čeero`/`Čero.`
  with a stop before it, or a tag like [clearly].
- v07: Scribe "Pola ih ne pročita." and Whisper the same, word for word.
- Whole film (Whisper medium on v13-final): all 80 words in order ("…pa si slao poruke, pola ih ne pročita. … Čestitam, upravo
  si napravio čeiro."; its usual slips "sad bačen", "dan pre termin", "terminu pet").
- **Tone (measured, not heard):** the v07 retake is darker and lower than the take around it: median F0 ≈ 132 Hz vs 213 (r5 v07),
  205 (v08), 171 (v06); spectral centroid 1314 Hz vs ≈ 1640–1790. Level now matches, but it may sound calmer/flatter than the
  energetic lines around it. Retake v14: F0 150 vs 163 Hz (r5), brighter (centroid 2161 vs 1881): close to the r5 line.

**Measured / verified (v13):**
- `npm run check`: 0 errors.
- Joins (vo.wav, −30 dB): all ≤ 0.20 s (v13→v14 0.20 after the gap change; was 0.24). Longest pause inside a line: the v14
  "Čestitam! … Upravo" breath, **0.28 s** (r5 0.30). At −40 dB: nothing over 0.13 s before the end.
- Holds (freezedetect 0.25 s, default noise, v13-final): **none during speech**; only 27.13 s (0.57 s) on the end card, after the
  last word (speech ends 26.23 s real). v12 had 25.87 (0.63 s) on the sign: gone. (A stricter n=0.003 run also flags the slow
  sine pushes at 4.27/4.87 s and the v10 lock push at 16.13 s; they're there in v11 too, motion under that threshold, not stills.)
- Snapshots: v07 "Pola" / "ih" / "ne" / "pročita" over the rows (reads ✓✓ on Pola, grey stripe on ne, chat red); the v14
  pull-back, sign flip on "Chairo", the push and the card; all lock screens again (date/clock ±2 px of centre).
- v13-final −14.0 LUFS, true peak −1.4 dBTP; v13-tg −14.1 LUFS, −1.5 dBTP, 1080×1920, yuv420p, H.264 High CRF 23, AAC 192k
  48 kHz, faststart, 30.07 s.

**Not verified:**
- Not listened to by ear: neither the retakes' tone next to the one-take (see the F0 note) nor the "Čero" vowel.
- The +2.3 / −1.6 dB match is by speech RMS, not by ear.

**Note:** renders/v1–v10 (and their -final/-tg copies) are no longer in renders/ (gone between 19:25 and 19:28; renders/.DS_Store
changed at 19:28, so probably moved in Finder). Not deleted by this session; v11–v13 are there.

**Weakest shot:** unchanged: v10, the empty lock screen ≈ 1.5 s before "javi". Runner-up: v13, Adnan booking implied.

