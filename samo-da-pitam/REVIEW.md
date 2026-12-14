# Chairo — "Samo da pitam" · review log

<!-- One section per round (STYLE.md §11): the owner's notes verbatim, what changed, what was measured, what was NOT
     heard/verified, the weakest shot. Every internal re-render gets its own number. -->

## Round 1 · 2026-12-11 · renders/v1.mp4 (Telegram copy: renders/v1-tg.mp4)

Real length is 32.47 s (story 33.26 s at speed 1.025), 1080×1920, 30 fps. Built by the prototype build subagent. There are no owner notes yet.

**Your notes:**
- (none yet: first cut)

**Built:**
- **Script:** the SPEC/NARACIJA script goes line by line into `config.js vo[]` (15 lines, each with `who`). There are six edge-tts stand-in voices; none are sr-RS, and each voice has one rate:
  - Narrator: Goran −6% / −10 Hz.
  - Kenan: Srećko +6%.
  - Mirza: Goran +8% / +16 Hz, phone EQ.
  - Adnan: Srećko +20 Hz.
  - Senad: Srećko −16 Hz.
  - Edin: Goran +12%, phone EQ.
- **Epic layer:** letterbox bars, warm grade (sepia/saturate filter on the world plus a warm gradient), vignette with a lower dark band, light shafts, 30 dust motes, a few hair clippings, and jittered SVG grain. The lower third is serif "KENAN" with "Brko Barber · Sarajevo" (Instrument Serif), and the subtitles are serif italic at the top. There is a slow push from frame 0, and the subtitle is already up at frame 0.
- **Collapses:**
  - Each one snaps the bars out, drains the grade, cuts the narrator mid-word (15 ms fade), and drops into the bright ulica world with one-word pop captions and the 112 BPM groove.
  - Break 1 is a phone ring that whips to a split frame: Mirza on his sofa on speaker ("Brko Barber · zvučnik" chip) on top, Kenan below with the phone wedged on his shoulder. "U pet."
  - Break 2 is the Adnan DM bubble "Koliko je fade?" with a phone buzz and Kenan glancing. Break 3 is the door bell, Senad leaning in, and Kenan shaking his head. Break 4 is Edin's 4:12 voice message.
  - Each restart re-dresses the epic look on a tighter shot and is cut shorter: "Kenan ima jedan san—" / "s—" / "im—" / "Ken—".
- **Re-hook:** on "Četiri" the top bar swings loose (scrape). On "Ja ovo" it falls to the bottom bar and lands with a thud, a frame jolt and a bounce. The bottom bar slides off, and the KENAN letters, rule and sub drop one by one. v11 plays at −12 dB under v12 and is cut on "snimati".
- **Turn:** Kenan takes a breath with his phone. "u Chairo" whips to Mirza on the sofa, the phone rises, and the full booking flow runs: Kenan, then Fade 15 KM, then 17:00, then Zakaži, then Zakazano 17:00–17:30.
- **Payoff:** a whip to the shop with the clock at 17:00 and Mirza in the chair (pale-blue cape). The epic look comes back over 0.6 s with crash and taiko, then the KENAN lower third, serif "Ovo je Kenan. / Kenan ima jedan san: / da završi rečenicu.", and Kenan smiles.
- **CTA:** the glass quick CTA ("Napiši FRIZER u komentar", chip "i dobij aplikaciju besplatno", chairo.app).
- **Music:** two synthesized beds in a new `music.two` mode in `tools/build.mjs`:
  - EPIC: 70 BPM Dm–B♭–F–C, pad, drone, taiko and strings, getting bigger at the payoff.
  - REAL: 112 BPM F major groove.
  - The beds are switched by `cues.epicSegs` / `grooveSegs`. Each epic segment ends with a tape-stop varispeed, and each comes back with a swell. Shop ambience and clipper play only under the REAL stretches. One SFX per beat (ring, whoosh, notification, door bell, pop, scrape, thud, clicks, sparkle, end tone).
- **Build tooling:** `tts.py` and `build.mjs` gained these voice options: `pitch`, a per-voice `af` filter, `cut [word, frac]`, `over`, `cutOn`, `under`, and a per-line `squeeze`.
- **Grade tuning:** the first grade (soft-light wash) washed the frame out to orange haze. It was replaced by a filter grade plus a light warm overlay, and the shots were tightened (Kenan reads larger).

**Measured:**
- `npm run check`: 0 errors. The 32 warnings are the one-word caption reading floor and "OTVORENO" under 28 px, both style. Bars marked allow-occlusion/overflow.
- Mix −14.1 LUFS integrated, true peak −1.5 dBFS (ebur128 on v1.mp4).
- Whisper large-v3 (bs) on the vo stem:
  - Every line reads as the script.
  - The cut lines come back as "Kenan ima jedan san" / "Kenan ima..." (Whisper completes the word it hears start). The narrator RMS falls to silence within 10 ms of each cut, and the next sound (ring/notification/door/pop) starts under the last syllable.
  - Quirks: "U pete" (stand-in), "čero" for Chairo, "san i da" for "san: da", "Raja" for "raja".
  - Whisper also adds "Hvala što pratite kanal." over the music-only tail. That is a known Whisper hallucination; nothing is spoken there.
- Frame-diff scan of v1: no flat or empty frames. The two "one-frame outliers" at 17.87 s and 17.97 s are the intended thud jolt (checked by eye). The largest diffs are the intended whips (3.97, 8.6, 13.47, 17.7, 21.0, 25.3 s).
- Contact sheet every 0.5 s viewed.

**Not verified:**
- Sound is measured, not heard: tape-stop feel, bed balance, SFX levels, and whether the stand-in voices are distinct enough.
- Whether "Petnaest" reads clean in isolation (Whisper heard "Petnost" alone, "15" in context).

**Weakest shot:**
- Break 4 / re-hook (14.0–18.3 s real). The VM shot keeps the bars half in and the KENAN lower third ghosted over a bright frame, so it reads a little muddy until the bar falls.
- Second weakest: the turn on Mirza's sofa is animatic-level (flow on the kit phone, no hands).

**Deviations from the script / brief:**
- Stand-in respellings via `speak` only (captions keep the script): "fade" is spoken "fejd"/"fejt", "U pet." is spoken "U pèt.", and "Chairo" is spoken "Čero".
- Edin's `speak` text runs past the scripted words so the line can keep rambling under v12; it is ducked to −12 dB and cut on "snimati", and the captions show only the scripted part.
- The split top shows Mirza on speakerphone instead of phone-to-ear, to avoid drawn hands. Kenan's phone is wedged on his shoulder.
- No feature bar (icons empty). In break 4 the bars and lower third stay half in (the "stuck" look) so the top bar can come loose.

**Owner decisions:**
1. Real voices: record or cast the narrator (deep and calm) and the five others. Stand-ins are placeholders.
2. Is the epic grade strong enough now (it was toned down from a heavy orange wash), or should it go warmer?
3. Should break 4 drop the bars fully like the others, with only the top bar left hanging?
4. Payoff length: there are 2.3 s of CTA after "rečenicu". Keep it, or trim it?

**Lessons:**
- A soft-light orange wash over the flat ulica palette kills contrast fast. Grade the world with a CSS filter and keep overlays light (≤ 0.15).
- Never name a class `.clip` in HyperFrames, because it collides with the framework clip class.
- Whisper fills in truncated words. To check a cut, measure RMS around the cut, not the transcript.

## Round 1b · 2026-12-11 · renders/v2.mp4 (Telegram copy: renders/v2-tg.mp4), orchestrator's own review of v1
- Found: the EPIC serif subtitles (cream italic, soft shadow) were cream-on-cream over the golden wall, hard to read at 720p in
  the hook. Fixed: index.html `.sub` brighter (#FFF6E6) with a tight dark halo (3/8/22 px) + drop. Nothing else changed.
- Checked: snapshots 1.5 s and 13.6 s (readable now), `npm run check` 0 errors, v2 32.47 s, −14.1 LUFS, audio present.
- Still weakest (not changed, recommendation for the owner): break 4 (13.8–17.8 s) with half-in bars and a ghosted lower third,
  and the animatic-level sofa booking turn.

## Round 2 · 2026-12-11 · renders/v3.mp4 (Telegram copy: renders/v3-tg.mp4)
Owner notes (verbatim):
> yo whats the big black block going from the ceiling, its a bit weird
> and the closing sentence iget you but "da zavrsi recenicu" is just so geeky and nerdy its coming to me like oof what nerds and
> i get angry somehow, we need to change it to something else. i dunno maybe "da sisa u miru" or something better?

Changed:
- The falling letterbox bar gag (top bar swings loose on "Četiri", falls and thuds; bottom bar slides off; KENAN letters drop) is
  removed with its scrape + thud sounds. Break 4 now collapses fully, like the other breaks (bars snap out, title snaps off). The
  re-hook is now the narrator's line + Kenan's confused look.
- v15 is now "Ovo je Kenan. Kenan ima jedan san: da šiša u miru." (the owner's line); Kenan smiles on "miru".
Measured: Whisper large-v3 on v15 = "Ovo je Kenan. Kenan ima jedan san, da šiša u miru." · check 0 errors · v3 32.37 s, −14.0 LUFS,
peak −1.5 · contact sheet every 0.5 s: no black block, no empty frames. Not heard.
Lesson: an abstract film device (the letterbox bar) turned into a physical prop reads as "a weird black block", not as a joke.

## Round 3 · 2026-12-11 · renders/v4.mp4 (Telegram copy: renders/v4-tg.mp4)
Owner notes (verbatim):
> here the thing i want to change is that narrator stops right before he is interrupted. he should continue for liek .1s so it
> feels natural how he is stopping
> also at 00:24 the confirmation screen fully renders, then it staggers, this is common occurrence on all videos we make why, it
> should not be like this, just stagger normally

Changed:
- Narrator cut-offs: the stand-in now speaks the whole sentence on ("…jedan san da šiša u miru") so there's no full-stop drop
  before the cut, and each interruption sits 0.15 s before his cut (DM ping 0.24 s: its file has a quiet lead-in); "Ken—" keeps
  a bit more of the word (0.8) so the voice message can't start before him. Measured on vo.wav/fx.wav: the narrator is still at
  −6…−14 dB for 0.1–0.15 s after each interruption's onset, then cut (15 ms fade).
- Zakazano stagger: root cause = `fromTo(..., { immediateRender: false })` on items inside a screen that is revealed earlier:
  each item's from-state (opacity 0) only applies when its own tween starts, so the whole screen shows at full opacity first,
  then every item drops to 0 and fades in. Fix: hide all `#done .rise*` items the instant before `#done` shows. Same bug on the
  first barber card (#bc0) when the phone rises: hidden until its pop. Frame-by-frame at 23.6–24.5 s: empty screen → check →
  title → card → buttons, no full frame first.
- Not changed (brief: no `_template*` edits): the same pattern lives in the shared kits/films' screen reveals. Recommended
  fix for every film: set the from-state with a `tl.set` at the reveal (or drop `immediateRender:false` on the item tweens).
Measured: check 0 errors · v4 32.20 s, −14.1 LUFS, peak −1.4 · contact sheet every 0.5 s clean. Not heard.

## Round 4 (v5): narrator on ElevenLabs, interruptions earlier, shared stagger fix

Owner notes (verbatim):
> hey this is good, myb move the interruption like even a bit more lik 0.08s earlier
> dix the bug in the shared brief, you should fix
> then lets create voice, use elevenv4 for narrator use this guy F2kYsMGahtg8auErVXgY

Changed:
- config.js cues: x1/x3/x4 = narrator cut − 0.23 (was − 0.15), x2 (DM ping, slow lead-in) − 0.32 (was − 0.24).
- Narrator `N` → ElevenLabs `eleven_v4`, voice F2kYsMGahtg8auErVXgY, language bs, stability 0.55 / similarity 0.75, no tempo.
  The other five voices stay edge stand-ins.
- Shared (owner OK'd this round, overriding the brief's no-template rule): `Screens.reveal(tl, sel, t, opts)` added to
  `_template/lib/screens.js` and `_template-ulica/lib/screens.js` (pre-hides the items 2 ms before the screen shows, then
  staggers); rule added to `_template-ulica/STYLE.md` §12, `_template/README.md` (render glitches) and `.claude/video/memory.md`
  Never do. Older films and the other sessions' films were NOT touched.

Measured: film 34.23 s (+2 s, the ElevenLabs narrator is slower than the stand-in), −14.1 LUFS, peak −1.5. Whisper large-v3 on
the narrator lines: every word right ("Čero" for Chairo, as respelled). Narrator after each interruption onset (50 ms RMS):
ring ~0.2 s, DM ~0.3 s, door bell ~0.13 s audible (first 0.1 s is a breath), voice message ~0.2 s, then cut. Check 0 errors;
Zakazano snapshots 25.08–25.6 s build from an empty screen; 0.5 s contact sheet clean.
NOT heard: the ElevenLabs narrator's tone (epic calm vs. v12 "losing it" — same settings on all lines).
Weakest: still the sofa booking (animatic-level); app date "Petak, 23. oktobar" vs "danas".

## Round 5 (v6): every voice on ElevenLabs, no logo on the outro (shared)

Owner notes (verbatim):
> dude you need to use elevenlabs for other voices also, so it all feels natural
> remove chairo logo on the outro screen, remove it from the shared component, make it look same laways, so the chairo and logo on top is too big and isnt needed at all

Changed:
- All roles on eleven_v4 (bs, stability 0.5 / similarity 0.75; narrator 0.55): N Dylan F2kYsMGahtg8auErVXgY, K Davor
  kpx2bGcCm6NK1UJ5jxMH, mirza Adnan FXFcxnjikw0naYO1PPrU (+phone EQ), adnan Luka olecVpv03asgm9w2Vs6l, senad Bosanac
  NVQoCdKIRfHxJajHNODB, edin Matijašević Boris ORj2QX1ZOw3xbwFO9F41 (+phone EQ). No tempo. Edge respellings dropped ("U pèt").
- lib/cta.js quick mode: chair icon + typed "Chairo" removed for good, the block moved up (l1 540 … url 1190); vo() returns
  nothing and cues() gives cta/ctaAll/filmEnd in quick mode. Copied to `_template/lib/cta.js` and `_template-ulica/lib/cta.js`.
- Templates' default end = this glass quick CTA: `_template/config.js` cta (+ sfx: pop on ctaAll; endWord chime + ctaKeys
  dropped), `_template-ulica/config.js` (cues cta/ctaAll/filmEnd, Z.cta; `card` config + cardCta pop removed) and
  `_template-ulica/lib/film.js` (ChairoCTA instead of K.endCard). Docs: `_template/README.md` house rule, `_template-ulica/STYLE.md`
  (§ intro, §8, §12), `.claude/video/memory.md` Never do. Other films' own cta.js copies NOT touched.
- Template test: scratch copies of both templates built + check passed; end frames show the same no-logo CTA.

Measured: film 35.83 s (+1.6 s, the ElevenLabs actors speak slower than edge), −14.1 LUFS, peak −1.4. Whisper large-v3 on all
seven character lines: every word right. Narrator under the interruptions: ~0.2 s ring, ~0.3 s DM, ~0.13 s door, ~0.15 s VM.
NOT heard: whether the six voices sit well together / sound like six different men.

## Round 6 (v7): Senad's voice swapped

Owner note (verbatim):
> guy at 00:14 the one at the door is having issues with voice its going higher and lower probs need to change itup

Changed: senad Bosanac (NVQoCdKIRfHxJajHNODB, "rough") → Marko "Deep, Calm" ocaele7kOTNS1wQzhbSM, stability 0.75.
Measured: Whisper "Može za deset minuta"; a crude autocorrelation pitch track can't show the wobble itself, but the new take is
voiced in 80 frames vs 47 (the old one creaky / broken up). Film 35.70 s, −14.1 LUFS, peak −1.4, check passed.
NOT heard: the new Senad. Lesson: "Bosanac" (rough, old) wobbles in pitch on eleven_v4 — don't cast him.
