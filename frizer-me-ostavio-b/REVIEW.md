# Chairo — "Frizer me ostavio B" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 6 · 2026-12-14 · renders/v7.mp4 (deliver: renders/v7-final.mp4, Telegram v7-final-tg.mp4)

**Owner's note on v6-final.mp4 (verbatim):** "dude it's 'koriscenja' not 'koristenja'"

**Built (only this).**
- t3 now says "korišćenja".
- The bubble reads "Ti preskačeš tekst / ko uslove korišćenja." The "Od oktobra." bubble before it is unchanged. Changed in `lib/world2d.js` BUBS and the hand comment.
- `config.js` t3 `say` and NARACIJA.md row 10 changed the same way. SPEC.md never had the line.
- Nothing else changed.

**Take.** I first tried the Round 5 candidates that already said "korišćenja":

| take | Scribe | Whisper (raw) | Whisper at ×1.15 / final mix | verdict |
|---|---|---|---|---|
| t3-1 (laugh lead-in, trimmed with takeFrom 0.86) | exact ("k`o") | exact | **"korištenja"** (vo.wav and the final mix) | out |
| t3-2 | exact | "**kao** uslove" | "kao … korišćenja" | out |
| t3x-1 | exact (with [laughs]) | "korištenja" | "korištenja" | out |

None was clean after ×1.15, so I made 3 new takes with the t3 pick's voice, settings and tags (Slobodan, eleven_v4, bs, `[deadpan] [teasing] Od oktobra ti preskačeš tekst ko uslove korišćenja.`, st .5, sp 1.05). The prompts are in `snimak/r5/prompts-r6.json` and the takes in `snimak/r5/cand/t3r6-*`. All 3 were word-exact on both STTs, raw and at ×1.15.

**Pick: t3r6-1.**
- Speech 3.37 s (t3x-3 was 4.00 s with a 0.27 s pause). No pause ≥ 0.10 s.
- F0 131 Hz (t3x-3 134). hf −14.3 dB, crisper than t3x-3 (−15.6). Tail 0.27 s, floor −87 dB.
- t3r6-2 had a 0.11 s pause at the end and is 0.17 s longer. t3r6-3 sits at F0 145 Hz.
- `tools/r5-pick.py` PICKS t3 → t3r6-1. Scribe's "k`o" is written "ko" in `snimak/r5/t3.json`.
- e5.json was restored after the pick script ran, keeping the hand-set "deset".
- About 225 ElevenLabs characters (3 × 75), plus Scribe checks.

**Timing.** t3 20.79–**23.75** (was 24.18, −0.43 s). Everything after it moves −0.43 s:
- e8 23.85, tapLink 24.28, Zakazano 26.12, push 27.21 → Leo 28.28
- l1 28.34, l2 30.94, e10 35.32, CTA 38.20, end **42.54** (was 42.97)

No gaps changed.

**Measured (v7-final.mp4).**
- 42.57 s · 1277 frames · 1080×1920 · −14.1 LUFS · −1.9 dBTP · LRA 2.7. The Telegram copy is −14.1 LUFS / −1.9 dBTP, SAR 1:1, yuv420p, faststart, AAC 192k.
- check: 0 errors, 0 warnings.
- silencedetect (−45 dB / 0.4 s): none.
- freezedetect: 8.27–8.87 and 38.67–39.83 under the CTA, both as in v6.
- One-frame outliers: 0 of 1277.
- t3 cut from the final mix:
  - Whisper "Od oktobra ti preskačeš tekst ko uslove korišćenja."
  - Scribe "Od oktobra ti preskačeš tekst ko uslove korišćenja."
- t3 head −44.8 dB, tail −48.2 dB.
- Stills are in `snaps/r6-moments/` (sheet.jpg; the bubble is `s-22.2.jpg`). They show the bubble, the whip to the link at 23.65–24.05 and the booking at 24.35–27.55.
- Render: the first v7 was made with t3-1. It was discarded after Whisper heard "korištenja" in its mix, never delivered, and moved out of `renders/`. The delivered v7 is the second render.

**Not heard.** Nothing was listened to. Whether t3r6-1 sounds as deadpan and teasing as t3x-3 is judged only from tags, F0 and the transcripts.
**Weakest:** the same as v6 (length 42.5 s). It is unchanged apart from −0.43 s.

## Round 5 · 2026-12-14 · renders/v6.mp4 (deliver: renders/v6-final.mp4, Telegram v6-final-tg.mp4)

**Owner's notes (verbatim):** "'kliknem link i zakazem sutra u pola 9' just put this instead of 'pola 9, ima me' and thats it. generate
elevenlabsv4 voice make sure to keep it going, dont slow down too much, sometimes commas slow down and separate sentence too much so u
should sometimes skip it". ElevenLabs explicitly OK'd for this film.

**Built (only these two; picture code in lib/ and index.html untouched).** The v5 sources are in `src-v5/` (config.js, timing.js,
index.html, build.mjs, mix.wav).
1. **Line:** e8 + e8b ("Kliknem link, sutra u pola devet" / "ima me") became one e8 "Kliknem link i zakažem sutra u pola devet".
   Neither line had a bubble. Cues: `done = max(stripeT + 0.42, w(e8,"devet") + 0.2)` (was s(e8b) − 0.06),
   `phOut = max(done + 0.85, e(e8) + 0.3)` (was e(e8b) + 0.3). tapLink is still on "link". l1 gap 1.6 → 2.1 so the push banner
   reads 1.07 s (push 27.64 → leo 28.71).
2. **Voices:** every role on ElevenLabs `eleven_v4`, `language_code bs`, similarity 0.75, `mp3_44100_128`, one request per take,
   with a Scribe (`scribe_v1`) check on every take. Tools were ported from jaran-bez-reda: `tools/eleven-r5.mjs`,
   `tools/r5-pick.py` (picks → `snimak/r5/<id>.mp3 + .json`, Scribe kept as `.scribe.json`), `tools/r5-measure.py`, `r5-pauses.py`.
   New: `tools/wh.sh` (whisper-cli large-v3, bs) and `tools/r5-ends.py` (the level at each line's cut). `build.mjs` now has
   `line.take` with `voiceChain` (atempo, then `config.voiceEq`). The edge stand-ins moved to `assets/vo-standin/`. No edge anywhere.

**Cast.**
| role | voice | why |
|---|---|---|
| Emir (narrator, scene lines, CTA) | Ivan `jJ1MUnCKtrOI23TlUUHc` | kod-njenih precedent (the young hero) |
| Leo | Davor `kpx2bGcCm6NK1UJ5jxMH` | kod-njenih precedent (the older barber) |
| Tarik | Slobodan `adxhr4Ei7ASJ3Cz7fxwX` | Audition (`snimak/r5/audition/`, t1 + t2, 1 take each) against Boris `ORj2QX1ZOw3xbwFO9F41`. Both were word-exact at the same pace (2.30 vs 2.27 s). Slobodan is crisper (>4 kHz −11.6 vs −16.3 dB) and Boris is labelled middle-aged. F0 ~107 Hz, distinct from Ivan's 140–260 Hz. |

Marko `ocaele7kOTNS1wQzhbSM` was never used.

**Settings.** `voice.tempo 1.15` (atempo, pitch kept; see "Pace" below). `voiceEq` = `highpass=f=90,equalizer=f=380:t=q:w=1.2:g=-4,
equalizer=f=3800:t=q:w=1:g=3,equalizer=f=9000:t=h:w=1:g=2`. Each line is levelled to −19 LUFS on its own (measured −19.0 for every
line in the mix). Squeeze: `thr −36, maxPause 0.08, keep 0.06, head 0.02, tail 0.02` plus a new `edgeThr −48 / edgeMax 0.12`.
At thr −36 the quieter ElevenLabs takes had their last word cut at −29…−40 dB (chopped). The line ends are now found at −48 dB
(at most 0.12 s further) and the take lines get a 0.05 s fade-out. Measured cut levels in vo.wav: tails −46.8 (t1) to −57 dB,
heads −32 to −78 dB. e10's head reads −8.5 dB, but that is its "K" plosive 0.02 s after true silence.
`takeFrom` (new) drops a take's lead-in: e10 from 0.80 s (a [laughs] 0.02–0.76).

**Texts sent** (3 takes per line, stability 0.3–0.5, API speed 1.0 / 1.05 / 1.08; commas dropped where they made a pause; words
unchanged). All prompts are in `snimak/r5/prompts.json`, `prompts-x.json` and `prompts-x2.json`. Candidates, Scribe output and
measurements are in `snimak/r5/cand/` (`report.txt`, `measure.txt`).
| line | pick (of) | sent | Scribe (take) | Whisper (final mix) |
|---|---|---|---|---|
| e1 | e1-3 (3) | `[hurt] [bitter] Frizer me ostavio, i sad ga gledam na storiju kako šiša drugog.` st .5 sp 1.05 | "Frizzer … storyju …" (spelling) | exact |
| e2 | e2-1 (3) | `[jealous] [hurt] Smije se s njim meni se nikad nije tako smijao.` st .4 | exact | exact |
| e3 | e3-3 (3) | `[frustrated] [hurt] Devet poruka sve pročit'o nijednu odgovorio.` st .5 sp 1.05 | exact ("pročito") | "9 … ni jednu" (same sounds) |
| e4 | e4-2 (3) | `[on the verge of tears] Leo šta sam ti uradio?` st .3 sp 1.05 | exact | exact |
| t1 | t1-2 (3) | `[deadpan] [unimpressed] Brate to je frizer nije Amina.` st .3 sp 1.08 | exact | "… to je **Freezer** …" |
| e5 | e5x-2 (6) | `[worried] [panicked] A sutra u deset sam u Keminom spotu.` st .3 sp 1.05 | exact ("10") | exact ("10") |
| e6 | e6-3 (3) | `[frustrated] [panicked] Svi ostali puni do ponedjeljka.` st .5 sp 1.05 | exact | exact |
| t2 | t2-3 (3) | `[firm] [impatient] Daj to čitaj ovo!` st .5 sp 1.05 | exact | exact |
| e7 | e7-1 (3) | `[shocked] Otkad to stoji?` st .4 | exact | exact |
| t3 | t3x-3 (6) | `[deadpan] [teasing] Od oktobra ti preskačeš tekst ko uslove koriš-tenja.` st .5 sp 1.05 | exact | exact |
| e8 | e8-1 (3) | `[relieved] [cool] Kliknem link i zakažem sutra u pola devet.` st .4 | exact | exact |
| l1 | l1-1 (3) | `[warm] [cocky] Eto ga.` st .4 | exact | exact |
| e9 | e9-1 (3) | `[reproachful] [hurt] Tri sedmice Leo.` st .4 | exact | exact |
| l2 | l2-3 (3) | `[warm] [laid-back] Nisam te ja ostavio brate imaš još četiristo ljudi ispred sebe u inboksu.` st .5 sp 1.08 | exact ("četiristo"; -1/-2 "četristo") | exact ("400") |
| e10 | e10x-1 (6) | `[smug] [casual] Kemo me pito gdje se šišam poslao sam mu link.` st .6 sp 1.05 | exact ("pito") | exact ("pito") |
| e11 | e11-1 (3) | `[friendly] [confident] Pošalji ovo svom frizeru a ti napiši koliko te dugo držao na sin.` st .4 | exact ("sin") | "**Pošalje** ovo …" |

Respellings and why:
- t3 "koriš-tenja": on 4 of 5 takes Scribe or Whisper heard the Serbian "korišćenja"; this spelling was the only take both heard as "korištenja".
- e3 "pročit'o": the plain "pročito" takes were heard right too.
- e10: "pito" was normalised to "pitao" on 5 of 6 takes ("pit'o", "pitto" and "pitô" were tried). The pick is the only take both STTs hear as "pito".
- e11 "sin": the take sent with "seen" was heard as "scene".

Rejected:
- e5-1 and e5x-1/-3 dropped the "A"; e5-3 said "Kevinom".
- e7-2 said "Od kad".
- t3-3 split at "oktobra." (0.17 s).
- Takes with a laugh lead-in: l1-3, t3x-1/-2, e10-1/-3.

**Pace.** At tempo 1.1 (jaran's value) the film came to 43.58 s; v5 was 38.73 s with edge +26–30 %. The v4 takes are 0.2–1.0 s longer per line.
To keep it going (the note), the tempo is **1.15** (≈ the brief's "~1.1"; the API speed stays ≤ 1.08): 42.04 s before the edge fix,
**42.97 s** after it (the word decays that were chopped before are back, +0.9 s). Gaps are as in v5 except l1 (2.1, for the banner).
`maxLength` stays 44.

**Timing (v6 vs v5):**
| line | v6 | v5 |
|---|---|---|
| e1 | 0.04–3.70 | 0.04–2.82 |
| e2 | 3.76–6.32 | 2.90–5.07 |
| e3 | 6.40–9.07 | 5.17–7.57 |
| e4 | 9.17–10.98 | 7.69–9.08 |
| t1 | 11.40–13.39 | 9.50–11.24 |
| e5 | 13.47–15.64 | 11.34–13.08 |
| e6 | 15.72–17.63 | 13.18–14.72 |
| t2 | 18.25–19.51 | 15.34–16.46 |
| e7 | 19.61–20.73 | 16.58–17.53 |
| t3 | 20.79–24.18 | 17.61–20.47 |
| e8 (+e8b) | 24.28–26.67 | 20.59–22.40 + 22.90–23.43 |
| taps link · Leo · Fade · 08:30 · Zakazano | 24.71 · 25.21 · 25.81 · 26.47 · 26.55 | 20.91 · 21.41 · 22.01 · 22.74 · 22.82 |
| phOut · push · Leo | 27.40 · 27.64 · 28.71 | 23.71 · 23.95 · 25.01 |
| l1 | 28.77–29.54 | 25.03–25.52 |
| e9 | 30.04–31.29 | 26.02–27.12 |
| l2 · 412 · 413 | 31.37–35.13 · 32.42 · 33.72 | 27.22–31.63 · 29.41 · 30.80 |
| e10 | 35.75–38.17 | 32.25–34.50 |
| e11 · CTA | 38.67–42.37 · 38.63 | 35.00–38.13 · 34.96 |
| end | 42.97 | 38.73 |

**ElevenLabs characters: 3,416** (audition 158 + takes 3,258, i.e. 57 takes), plus Scribe on 61 takes. Logs are in `snimak/r5/cand/chars.log` and `snimak/r5/audition/chars.log`.

**Measured (v6-final.mp4).**
- Format: 43.00 s · 1290 frames · 1080×1920 · 30 fps · −14.0 LUFS · true peak −2.0 dBTP · LRA 2.8 LU. The Telegram copy is −14.0 LUFS / −1.9 dBTP.
- `npm run check`: 0 errors, 1 warning (`dead_stretch`, as before). Render `--no-browser-gpu`, 31 s.
- freezedetect (n 0.003, d 0.5):
  - 8.27–8.87: Emir's angry face before the 03:12 cut, a 0.6 s hold that is new because e3 is longer;
  - 39.10–40.30: under the glass CTA, as in v5.
- silencedetect (−45 dB, 0.4 s): none.
- One-frame outliers (54×96 luma): 0 of 1290.
- Stills every 0.5 s are in `snaps/final-v6/`.
- Moments are in `snaps/r5-moments/sheet1.jpg` and `sheet2.jpg`:
  - every bubble is on its own line (t1, t2 "Daj to," → "čitaj ovo.", e7, t3, l1, e9, l2 ×2, Kemo's "Gdje se šišaš?");
  - the booking runs Leo → Fade → 08:30 → Zakazano under the one line;
  - the push banner is readable 27.6–28.7;
  - the CTA appears all at once at 38.63, and the film ends 0.6 s after the last word.

**Not heard.** Nothing was listened to. Emotion, casting fit and the "well" sound were judged only from tags, measurements (tail 0.10–0.43 s,
>4 kHz share) and the two transcripts. Unverified by ear:
- whether ×1.15 sounds rushed;
- whether Ivan's e4 actually "cracks";
- whether Davor reads warm/cocky;
- whether Slobodan reads as a young friend;
- whether t1's "frizer" (Whisper: "Freezer") and e11's "Pošalji" (Whisper: "Pošalje") sound off.

**Weakest:** the length. It is 43.0 s vs 38.7 s in v5, because the v4 reads are longer than edge's even at ×1.15. If the owner wants it shorter, the options are:
- ×1.2;
- tighter picture gaps (t2 0.62, e10 0.62, e9/e11 0.5, about −0.6 s), which would move the whips.

## Round 4 · 2026-12-14 · renders/v5.mp4 (three owner notes on v4-final.mp4)

Owner's notes (verbatim):
1. "at 00:05 youre focusing fone, while hands cover most of the messages and is not readable"
2. "at 00:19 the hands of the guy talking bout app are non existent, somewhere hidden looks weird we only see shoulders"
3. On Kemo's scene (~32 s): the narrator line e10 "Leo i ja smo opet zajedno" doesn't fit; the owner's replacement:
   "Kemo me pito gdje se šišam, poslao sam mu link".

Built only these:
1. **DM thread (5.07–6.86):** same rig A hands, 180 px lower in the rig for this shot only (`#rigA .hands` y set while the rig is
   hidden, at c.dm − 0.02, back at faceN + 0.22): they grip the phone's bottom corners, the thumbs sit on the input bar. All 9
   bubbles + "Seen" are clear: `snaps/final-v5/checks/dm-6.5-full.png`, `s-5.3/5.8/6.3/6.6.jpg`.
   Other held phones checked (v4 stills, unchanged): storiju, Kemo's text, Tarik's sticker push, the booking app, Leo's inbox:
   no key text under a thumb. Minor only: in Leo's inbox (28.8–31.7) the left thumb covers the avatar letters of the last two rows
   and the right thumb some row times/dots; "412/413" and the bubble are clear. Not changed.
2. **Tarik in the two-shot (17.55–20.45):** his people2d arms (which were rotated inward behind the puffer) are hidden (noL/noR)
   and kod-njenih arms drawn (zArm, as Leo's, olive sleeves from the shoulders, round hands): viewer-left hand holds up the phone
   he took, screen toward Emir, small shake on "preskačeš"; the free hand hangs by his side and flicks out palm-up on
   "preskačeš…". 0.6 s before the cut to the link he tosses the phone back in a short arc into Emir's hands (Emir's lap phone shows
   from povL − 0.35 as before, so the phone never doubles). `checks/tarik-19.0-crop.png`, `checks/tarik-toss-strip.jpg`.
   Also: people2d `noR` now restores the arm when unset (seek-safe; only figures that always pass noR used it before).
3. **e10 + Kemo's set (31.83–35.0):** e10 re-voiced (emirN, edge Goran +30 %, +4 Hz) "Kemo me pito gdje se šišam, poslao sam mu
   link"; TTS spelling "šišamm," (a plain "šišam," lost its m: Whisper heard "gdje se šiša" = where HE gets cut). Picture: Kemo
   stops waving and turns to Emir on "pito" with a bubble "Gdje se šišaš?"; Emir (same raised-brow smirk) lifts his phone on
   "poslao" (glances down to tap); a ting on "mu" (c.ting), Kemo's hands go to his phone, he looks down and a small messenger
   link-preview bubble pops over him: "Leo · Zakaži termin" / "chairo.app/book/leo" (Leo's green "L" avatar). Because the card would
   otherwise read for only ~0.4 s, the end push now stays on both men (`SH.spotEnd`) instead of the close-up on Emir; Emir still
   turns to us at lookA. CTA block, copy, voice and glass unchanged (starts 0.86 s later). `checks/kemo-32.5-35.0-strip.jpg`,
   `checks/card-34.1-crop.png`, final stills `f-066` … `f-071`.

### Proof nothing else moved
Frame-exact diff of `renders/v5-final.mp4` vs `renders/v4-final.mp4` (every frame, 108×192 grey): changed only 5.10–6.83 (DM
hands), 17.70–20.43 (Tarik), 31.93 → end (Kemo's set + the later CTA); everywhere else max mean diff 0.35 (encode noise).
**Timing:** every cue up to spot 31.83 unchanged (e1–l2 the same takes). e10 32.25–34.50 (was 1.4 s long, now 2.25 s); glance
32.48, send 33.42, ting 34.00, lookA 34.56; e11 35.00–38.13; cta 34.10 → 34.96 (+0.86); film 37.87 → 38.73 s.

### Measured
- `npm run check`: 0 errors, 1 warning (`dead_stretch`, as before).
- `renders/v5-final.mp4`: 38.73 s, 1162 frames, 1080×1920, 30 fps, −14.2 LUFS, true peak −1.8 dBTP. Telegram
  `renders/v5-final-tg.mp4` (scale 1080:1920, setsar 1, yuv420p, faststart, AAC 192k): −14.2 LUFS, −1.7 dBTP. Render
  `--no-browser-gpu`, 26 s. (The first v5 render had the "šiša" take; it was never delivered, deleted and re-rendered as v5.)
- freezedetect (n 0.003, d 0.5): 35.43–36.77 only (under the glass CTA; v4 had 35.43–36.00 there). silencedetect (−45 dB, 0.4 s): none.
- One-frame outlier scan over all 1162 frames: none. Stills every 0.5 s: `snaps/final-v5/` (f-001 = 0.0 s); checks in `snaps/final-v5/checks/`.
- e10 transcription (whisper-cli large-v3, bs): the take alone and from the final mix: "Kemo me pito gdje se šišam, poslao sam mu link."

### Not verified
Nothing heard by a person: the new e10 take (only Whisper). Not watched in real time / on a phone. Weakest shot: the link card sits
over the KEMO backdrop above Kemo rather than coming out of his phone (no tail); it reads as his message only through the ting + his
look down.


## Round 3 · 2026-12-14 · renders/v4.mp4 (eight owner notes on v3-final.mp4)

Owner's notes (verbatim):
1. "throughout whole video especially around phone we have overlay dark block rectangle in black moving weirdly easily noticeable"
2. "at 00:20 the phone is so zoomed in or whatever you cant see the label and link on the story"
3. "'imas jos cetiristo' lets just put 400 there"
4. "use the cta from 'frizer-me-ostavio' that cta is pretty good a bit custom and spoken out loud"
5. "on 00:05 the head of the guy on bed bugs out weirdly goes left and right behind phone"
6. "00:15 guy has 2 pickles it looks like somewhere on his face, pretty weird, does not look in place at all"
7. "scene with kemo, maybe can be a tad bit darker with spotlights going round them"
8. "00:08 when putting on then later taking off hoodie, smoothen it up a bit, now its too instant and sudden"

Built only these:
1. **Dark block around the phones:** `lib/iphone.js` `.iph-rim` carried `0 60px 140px rgba(0,0,0,.7), 0 18px 40px rgba(0,0,0,.5)`;
   inside the 3D rig (preserve-3d) Chrome clipped that huge blur to a box that travelled with the phone. Now one tight shadow
   `0 6px 14px rgba(0,0,0,.28)`. The unused `.hshadow` (a 360×800 blurred rect in every rig) is removed too (index.html).
   Check: `snaps/final-v4/checks/phone-entries-strip.jpg` (rig entries 5.07 / 11.2 / 15.26 / 28.81, every 2nd frame), `s-12.jpg`.
2. **20.45–21.0, the storiju before the link tap:** the 1.5× zoom inside the story (around 120,330) pushed both stickers off the
   screen's right/bottom edge. Now no zoom inside the story; the sticker sits 40 px left / 150 px up in this view (clear of his right
   thumb); the phone comes in bigger (`frameAt(195, 470, 540, 960, 1.7)`); the tap lands on the moved link. Both stickers whole and
   readable at 720p: `checks/sticker-20.8-crop.png`, `checks/s-20.8.jpg`, `s-20.9.jpg`, final `f-042.jpg`, `f-043.jpg`.
3. **Leo's 2nd bubble** = "Imaš još 400 ljudi / ispred sebe u inboxu." (lib/world2d.js); spoken "četiristo" unchanged.
   `checks/bubble-30.0-crop.png`.
4. **The end:** v1's glass quick CTA (frizer-me-ostavio index.html/film.js copied: `#endg` blur 22 px + rgba(11,11,11,.5) over the
   still-playing Kemo set, `#endq` block all at once, centred x 540, y 560–1226): "Pošalji ovo svom frizeru." / "Koliko te dugo frizer
   držao na seen?" / "Napiši u komentar ↓" / pill "Frizeri: Chairo je besplatan · link u biu". Spoken line e11 (emirN preset, edge
   Goran +30 %, +4 Hz), say "Pošalji ovo svom frizeru, a ti napiši, koliko te dugo držao na seen", TTS "… na sin" (v1's respelling,
   commas per this film's rule), gap 0.5 s after e10. Cues: `cta = L.s("e11") − 0.04` (34.10), `filmEnd = L.e("e11") + 0.6`.
   Removed: the brand mark, FRIZER / besplatno card, scrim, comment bubble + arrow, the logo pop sfx. Music end fade now starts
   at the CTA. Final stills `f-070.jpg` … `f-076.jpg`.
5. **Emir's head 5.07–6.66:** `poseRoom` used `3·sin((t−faceN)·9)·exp(−(t−faceN)·3)` for the whole DM window; before faceN the
   exponent is positive (×100+ at 5.1 s) → the head swung hundreds of degrees. Now the normal breathing sway until faceN, the small
   angry shake only after it. `checks/head-5.1-6.6-strip.jpg` (every 0.1 s), `s-5.3/5.6/6.jpg`.
6. **Barber Dino (14.16–15.26):** the cucumber slices are gone (markup + pose). There was no separate green mask. Same sofa, same
   reply. `checks/dino-14.6-crop.png`.
7. **Kemo's set (31.83–34.1):** a flat matte dim over the wall + backdrop (rgba(22,14,34,.36)) and the floor (.32); three soft stage
   beams from above the frame on the wall layer (behind both men, never over a face) sweeping ±14–20° at 0.7–0.95 rad/s, light pools
   on the floor following them. Emir's raised-brow smirk, Kemo's glance, camera + lights unchanged. `checks/kemo-set-strip.jpg`.
8. **Hood:** `st.hood` is now 0…1 (lib/people2d.js): the hood body rises from behind the shoulders (clipped at the neckline, behind
   the head), then the rim comes over the top as an arch sliding down (clip path), the curls are hidden below the same arch, the ears
   fade; a 5 px shoulder lift. Up over 0.5 s from 7.32, down the same way from 9.27 (both centred on the old pops). At 1 → exactly
   the Round 2 hood. `checks/hood-transition-crops.jpg` (consecutive frames), all frames in `checks/hood/`.

### Proof nothing else moved
New source (qa-snap every 0.5 s) vs frames of `renders/v3-final.mp4` at the same frame numbers: mean abs diff ≈ 2 (JPEG/encode
noise) everywhere except 5.5 (head), 7.5 + 9.5 (hood), 14.5–15.0 (Dino), 20.5–21.0 (storiju), 29.0–31.5 (bubble), 32.0+ (set
+ CTA). Phone shots show only the removed shadow (below the phone). **Timing:** every cue up to 34.10 is unchanged (e1–e10 the
same takes); `logoUp`/`endCard` (34.70/34.88) → `cta` 34.10; film 37.87 s (was 37.18 = +0.69 s).

### Measured
- `npm run check`: 0 errors, 1 warning (`dead_stretch`, as before).
- `renders/v4-final.mp4`: 37.90 s, 1137 frames, 1080×1920, 30 fps, −14.2 LUFS, true peak −1.8 dBTP. Telegram
  `renders/v4-final-tg.mp4` (scale 1080:1920, setsar 1, yuv420p, faststart, AAC 192k): −14.2 LUFS, −1.7 dBTP. Render `--no-browser-gpu`, 26 s.
- freezedetect (n 0.003, d 0.5): 35.43–36.00 only (under the glass the blurred set barely changes). silencedetect (−45 dB, 0.4 s): none.
- One-frame outlier scan over all 1137 frames: none. Stills every 0.5 s: `snaps/final-v4/` (f-001 = 0.0 s); checks in `snaps/final-v4/checks/`.
- e11 transcription (whisper-cli large-v3, the line alone and from the final mix): "Pošalje ovo svom friziru, a ti napiši koliko te
  je dugo držao na sin." (Whisper's Bosnian: "Pošalje"/"friziru"/"te je"; "sin" = the "seen" respelling).

### Not changed (flag for the owner)
- 20.45–20.59: Tarik's bubble "Ti preskačeš tekst…" still sits over the phone as it comes in for ~4 frames (it did in v3 too).

### Not verified
Nothing heard by a person: the new e11 take (only Whisper). Not watched in real time / on a phone.


## Round 2 · 2026-12-14 · renders/v3.mp4 (four owner notes on v2-final.mp4)

Owner's notes (verbatim):
1. "at 00:09 the hoodie cap looks a bit weird, a block on him, not connected to hoodie"
2. "isnt it grammar correct to write 'otkad to stoji?' instead of 'od kad to stoji?'"
3. "from 00:30 when barber talking, also the client is talking, shut the mouth of the client while not talking"
4. "on the outro with kemo, make the client have the raised eyebrow cool look on that screen"

Built only these:
1. **Hood (7.57–9.52, the only time it is up):** `lib/people2d.js`. The old hood was a slab in the head group (it tilted with the head
   and the curly hair stuck out around it). Now: the hood BODY sits in the torso group and grows out of the neckline/shoulders (same
   navy, a shade on the viewer-right side), the hood RIM in the head group frames the face (evenodd opening, its bottom buried in
   the body so the head's small tilt never opens a gap), a soft inner shadow around the opening, a dark inside under the chin, a
   centre seam, a few curls peeking at the front; the curly mop, the ears and the hoodie's folded collar are hidden while it is up;
   the drawstrings hang from under it. Check at 100%: `snaps/final-v3/checks/hood-8.0-crop.png`, `hood-9.0-crop.png`.
2. **e7 = "Otkad to stoji"**: config.js vo say (no speak respelling), the bubble "Otkad to stoji?" (lib/world2d.js), NARACIJA.md
   (SPEC.md never quoted the line). Re-voiced with the same edge preset (emir: Goran +26 %, +14 Hz). Whisper large-v3 on the new
   line: "Otkad to stoji?". e7 is 16.58–17.53 (was 17.51): every cue after it moves +0.02 s; film 37.18 s (was 37.16).
   Bubble: `checks/t-17.0.jpg`.
3. **Emir's mouth during Leo's line:** the open "shock" mouth after the 412 push (29.43–31.77) → new mood `stunned` (wide eyes,
   brows up, mouth shut, same pupils/shake). Before it: sad / surprised, both closed. Whole-film check: no one else has an open
   mouth during another person's line. `checks/mouth-30.2-crop.png`.
4. **Kemo's set (31.83–end card):** Emir holds the smirk the whole set (one brow raised, heavy relaxed lids, closed half-smile);
   he still looks at Kemo first, then to camera at 33.70, the blink at lookB kept. `checks/brow-32.6-crop.png`, `brow-34.5-crop.png`.

### Proof nothing else moved
New code on the OLD timing.js vs the v2 source, qa-snap every 0.5 s (75 frames): pixel-identical everywhere except 8.0–9.5 (hood),
17.0–17.5 (bubble text), 29.5–31.5 (Emir's mouth), 32.0–33.5 (Emir's face in the set). With the real new timing the frames after
17.53 also carry the +0.02 s shift.

### Measured
- `npm run check`: 0 errors, 1 warning (`dead_stretch`, same as v1/v2).
- `renders/v3-final.mp4`: 37.20 s, 1116 frames, 1080×1920, 30 fps, −14.0 LUFS, peak −2.0 dBTP. Telegram `renders/v3-final-tg.mp4`
  (scale 1080:1920, setsar 1, yuv420p, faststart, AAC 192k): −14.0 LUFS, −2.0 dBTP. Render `--no-browser-gpu`, 26 s.
- freezedetect (n 0.003, d 0.5): only the end card from 35.2 s. silencedetect (−45 dB, 0.4 s): none.
- One-frame outlier scan over all 1116 frames: none. Stills every 0.5 s: `snaps/final-v3/`; checks in `snaps/final-v3/checks/`.

### Not changed (flag for the owner)
- Emir's open "shock" mouth at 11.2–15.26 (Kemo's text) sits under his OWN narration (e5/e6), so left as is.
- Kemo's open-teeth grin in his set while Emir narrates e10 (he is performing his spot); left as is.

### Not verified
Nothing heard by a person: the new e7 take (only Whisper). Not watched in real time / on a phone.


## Round 1 · 2026-12-14 · renders/v1.mp4 (first build in the kod-njenih style)

Owner's ask: "make this video in the kod-njenih style, copy the style fully". Story/script = frizer-me-ostavio (words kept; "!" "?" "."
inside lines turned into commas, kod-njenih's rule; v16's spoken CTA dropped for kod-njenih's silent card).

**Built:** `lib/world2d.js` (new, on the njenih2d engine): ROOM / BARB / SHOP / SPOT sets, multiplane camera, whips with blur,
kod-njenih bubbles. `lib/film.js` = kod-njenih's film.js (filter, bookingFlow, push banner, end card verbatim) + v1's story
screens (storiju + stickers, DM thread, Kemo chat) + a new inbox screen; four held rigs (Emir / Tarik / Leo hands, station phone).
`lib/people2d.js` = kod-njenih's + hood, cap, shades, chain, lap-phone screens. `tools/build.mjs`: `line.speak` = TTS spelling.
Music = kod-njenih's `music-funk.wav`, stops `mstop`/`mres` and `mstop2`/`mres2`. Removed unused lib/njenih2d.js, cta.js, notif.js, people.js.

### The 70 / 90 map, real times (from timing.js cues, checked on 0.5 s stills of the final file)
| t (s) | What lands | Level |
|---|---|---|
| 0.0–1.5 | Emir in bed, clock 02:47, the lap phone with Leo's storiju; "Frizer me ostavio" at 0.04 | **70** |
| 1.51 | POV: the storiju (Leo laughing with a client), a punch-in on Leo at 2.86 | 75 |
| 3.58–5.07 | "meni se nikad…" → Emir's wounded face, MUSIC DEAD STOP 3.62 | **90** |
| 5.07–6.66 | the DM thread scrolls through three weeks, "Seen" 6.24 | 75 |
| 6.66–9.2 | Emir angry, the clock turns to 03:12 (7.45), hood up, the voice-message pill (7.61) "Leo, šta sam ti uradio" | 80 |
| 9.22–11.2 | clock spins to 21:40, the door opens 9.30, Tarik + döner bag, "…nije Amina" | **90** (laugh) |
| 11.2–13.08 | Kemo's text lands 11.56: "Spot sutra u 10. Dođi uredan." | 75 |
| 13.08–15.26 | Studio Fade, a bench of sleeping clients, "Puno do ponedjeljka." 13.50 · Barber Dino, cucumber mask, "Javi se sutra." 14.52 | 70, a gag ~1 s each |
| 15.26–16.46 | Tarik snatches the phone (pause), push into the sticker on "čitaj" 15.81 | **90** (the turn) |
| 16.46–17.53 | "Od kad to stoji?" Emir's face | 80 |
| 17.53–20.43 | two-shot "Od oktobra, ti preskačeš tekst ko uslove korištenja", Emir goes sheepish 18.29 | 80 |
| 20.43–23.71 | taps: link 20.91, Leo 21.41, Fade 22.01, 08:30 22.74, Zakazano 22.82, "ima me" 22.88 | 75 |
| 23.79–25.66 | Leo's shop 21:47, push "Novi termin · Emir · uto 15.12. · 08:30" 23.95, "Eto ga." 25.01 | 75 |
| 25.66–28.79 | 08:30, Emir in the chair "Tri sedmice, Leo."; Leo "Nisam te ja ostavio, brate." | 80 |
| 28.79–31.75 | Leo turns his phone, push into 412 at 29.41 (MUSIC DEAD STOP), 413 at 30.80 | **90** |
| 31.81–34.86 | Kemo's set (music back), Kemo glances at the fade 32.80, Emir looks at us 33.68 | the laugh |
| 34.86–37.17 | silent end card (FRIZER) | – |

### Measured
- `npm run check`: 0 errors, 1 warning (`dead_stretch`: the drawn world moves through one proxy tween; same as kod-njenih).
- `renders/v1-final.mp4`: 37.17 s, 1115 frames, 1080×1920, 30 fps, −14.0 LUFS, true peak −2.0 dBTP.
  Telegram copy `renders/v1-final-tg.mp4` (scale 1080:1920, setsar 1, yuv420p, faststart, AAC 192k): −14.1 LUFS, −1.9 dBTP.
- freezedetect (n 0.003, d 0.5): only the end card from 35.57 s. silencedetect (−45 dB, 0.4 s): none.
- One-frame outlier scan over all 1115 frames: none. Stills every 0.5 s: `snaps/final-v1/`.
- Voice over music 21–24 dB at the line level (build). Render: `--no-browser-gpu`, 43 s.

### Transcription check (local whisper-cli large-v3, every line)
OK: e1, e2, e4, e5, e6, t2, e7, e8, e10, l2 (after the "inboksu." spelling), e9 ("3 sedmice"), l1 ("Etoga").
Ear checks: e3 "… **nijedno** odgovorio" (same as v1; probably Whisper) · t1 "nija mina" (merged "nije Amina") ·
t3 "tekst **KEO** uslove" (Srecko says "ko" oddly; three spellings tried) · e8b "Imamet" ("ima me", a 2-word line).

### Fixed in the source AFTER the render (not in v1.mp4; the brief allowed one render)
- 24.0–24.9: the push banner sat over Leo's face → banner moved up to y 640, Leo framed left of the phone.
- 11.2–11.4: Tarik's bubble stayed 0.2 s over the Kemo phone; 25.66–25.8: "Eto ga." over the whip → bubbles clipped to the shot.
- 9.7: the spinning clock touched the left frame edge → the wide camera moved 20 px.
Verified on snapshots (`npm run check` 0 errors). A v2 render picks them up.

### Not verified
Nothing heard by anyone: pronunciation, joke timing, how the two music stops feel. Not watched in real time or on a phone.

### Weakest
1. 17.53–20.43: the two-shot holds 2.9 s (bubble swap at 18.0, Emir sheepish at 18.29; the camera only drifts).
2. 13.08–15.26: the two barbers read at ~1.1 s each: the floor. Clients on the bench stand in front of it rather than sit.
3. 0–1.5: the lap phone is small at frame 0 (picture readable, the story text is not until 1.51).

## Round 1b · 2026-12-14 · renders/v2.mp4 (three fixes on top of the post-v1 source fixes)

Brief: change only these three; voices, script and other shots untouched.

1. **412/413 inbox (28.79–31.75):** the push now stops with the whole phone in frame: `lib/film.js` rig L `BZ = frameAt(195, 422, 540, 1133, 1.6)`
   (outer phone ≈ 659×1386, y ≈ 440–1826, under the "up" bubble at 230–408, centred x 540), drift 1.04 → 1.012. 412 → 413 tick kept (30.80).
2. **Dim booking screens (~21.5–22.5):** no overlay/blur on the app layer (the `#glwrap` filter only touches the world). The dim look was the
   whole step view caught mid cross-fade (0.14 s out + 0.24 s in, the screens only ~0.6 s apart). `stepChange()` now: the old step out in 0.1 s,
   then the new step comes in element by element (title, then each block, 0 → 100 in 0.14 s, 0.035 s apart, all hidden at once first so nothing
   flashes). Every step is at full brightness ≥ 0.3 s before the next tap (service 21.87, time 22.5).
3. **Kemo's set (31.81–34.86):** `lib/world2d.js` `lights()` / `cineCam()` existed but sat outside every spot framing. Re-placed: a softbox on a
   stand right of Emir (Z 1100, behind both men, clear of the KEMO lettering), an LED panel on a stand at the left edge (Z 1100), and a cinema
   camera on a tripod front right (Z 950, lens toward Kemo, small red REC light), right of Emir's legs in the wide and below his feet in the
   close-up. Kemo's glance (32.80) and Emir's look (33.68) unchanged and clear.

### Measured
- `npm run check`: 0 errors, 1 warning (`dead_stretch`, same as v1).
- `renders/v2-final.mp4`: 37.17 s, 1115 frames, 1080×1920, 30 fps, −14.0 LUFS, true peak −2.0 dBTP.
  Telegram `renders/v2-final-tg.mp4`: −14.1 LUFS, −1.9 dBTP. Render `--no-browser-gpu`, 4 m 47 s.
- freezedetect (n 0.003, d 0.5): only the end card from 35.37 s. silencedetect (−45 dB, 0.4 s): none.
- One-frame outlier scan over all 1115 frames: none. Stills every 0.5 s: `snaps/final-v2/` (f-001 = 0.0 s); spot checks `snaps/final-v2/checks/`.
- Earlier fixes confirmed in the final: push banner above Leo's face (`checks/t-24.3.jpg`, `t-24.7.jpg`); no bubble over the Kemo phone
  (`t-11.3.jpg`) or the whip (`t-25.7.jpg`, `t-25.75.jpg`); clock clear of the left edge (`t-9.7.jpg`).

### Not verified
Still nothing heard or watched in real time / on a phone. The mid-reveal frames (first ~0.2 s after each step change) are partly faded by design.
