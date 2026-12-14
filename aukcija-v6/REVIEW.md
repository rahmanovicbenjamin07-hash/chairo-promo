# Aukcija: review log

(v6 is a separate film in `aukcija-v6/`; its entry is first. v1–v5 below are the history it was copied from.)

Built from the caller's brief (2026-12-12): meme-shape auction film, Kviz/VAR drawn 2.5D world, edge-tts voices, real
funk track. Base copied from `var-provjera/` (tools, people, phone screens); audience rows and stage idea from kviz.

## v6.1: all real voices (2026-12-12)

- n02 = Sara (raw/b10, tempo 1.32), a13k = Davor (raw/b11), Senad's two crowd voices = Karlo (raw/b9; gains 0.13 / 0.35). No edge stand-in is left in the mix.
- A second Sara file (16:00) also says "Kum ima prednost!": a duplicate of Davor's line, not used.
- Film 29.55 s (v6 29.01): the hook line is 1.87 s (was 1.67), so the slam is at 2.04 s and the 90 at 11.07 s; Braco's gag is 0.35 s longer.
- -14.0 LUFS, -2.1 dBTP. Check: 0 errors. Stills looked at: the hook, the race tap, "Ma, Haris?!", all gags.
- Sources of v6 in src-v6/. NOT listened to (levels set by measurement).

## v6 (2026-12-12): a SEPARATE film: v5 re-cut to the modern short-form arc

The brief: start at 70, spike to 90 within 5–10 s, then stack small peaks to the end, with no stretch over ~1.5 s without a new
joke, question or reveal. v6 lives in `aukcija-v6/`, copied from `aukcija/` v5 without renders, snaps, src-v* or handoffs.
`aukcija/` is untouched. I built it alone; no approval steps.

What changed against v5:
- **Opening:** the phone-chat hook (n01, Haris typing) is cut, and so is `rigC` (`gsap.set display:none`; its code was removed from film.js).
  - Frame 0 is the stage, wider than v5's a01 framing (`cam(0,352,500)`).
  - Both rows of audience backs now hold **paddles**, raised and waving and bouncing from frame 0. They are new: one paddle in each back's right hand, shown only while the arm is up.
  - Kenan's gavel is raised and shaking at frame 0. It comes down on the narrator's word „termin" (`c.gavel0`, 0.89 s), then slams again on „Subota" (1.85 s).
  - The headline „KAD FRIZER IMA / JOŠ 1 TERMIN / ZA SUBOTU:" is on screen from frame 0 and leaves on the second slam.
- **New narrator line n02** „Kad frizer ima još jedan termin za subotu…" over the action, 0.05–1.73 s. The bubble is off, because the headline says it.
- **a02/a03 are cut.** The bribes come back to back, with gaps of 0.08–0.18 s. The whips go straight to Braco.
- **The race** (new cues `kIns`, `back2`, `buzzCut`):
  - the hall laughs; after 0.45 s, the focus shot on Haris;
  - the phone comes up (12.37 s) and he taps Kenan, then Muško šišanje, then Nastavi;
  - HARD CUT to Kenan raising the gavel on „Pita jednom…" (13.63 s);
  - HARD CUT back to the thumb (14.24 s): the drum rolls to 17:00, and **Zakazano is tapped on „dvaput" at 14.72 s**. The buzz sound plays on that tap;
  - HARD CUT to the lectern phone, buzzing and lit, with Kenan's eyes dropping to it (15.06 s).
  - The world blur, `#focusDim` and the phone switch hard on these cuts.
  - Kenan's second chunk „pita dvaput…" shows as a fixed bubble above Haris's phone, with no tail because Kenan is off-screen.
  - Only two far-off bids remain, both before a09 starts. bg3 is cut.
- **a10, the push and a11–a13** are as in v5, with the gaps tightened: a11 1.25 → 0.95, a13 0.45 → 0.3. The push still holds about 1.25 s after its fly-in.
  - Fixed on the way: since v2, Kenan's mood line after the buzz sat inside a comment. His eyes now drop to the phone (`surprised`, lookY 6).
- **Micro-gags instead of v5's silent stack and emptying** (new cues `g1–g4`, `pN pB pE pM pT`):
  - Nana taps, her banner lands, and she pops up swinging the handbag out beside her head.
  - Braco taps, his banner lands, then the proud fist: **new line a13k** „Kum ima prednost!". His bid paddle is hidden here; paddles now show only before `c.har`.
  - Edina stands up holding the steaming pie, and her banner lands. The pie moves with her when she runs out.
  - The dash: wide shot, Mirza's and Tarik's banners land, the hall empties, Haris walks past the camera.
  - Each gag is 0.52–0.97 s. The hall is empty by about 25.4 s.
  - The banners (`#gagp`, film.js) are Kenan's lock-screen "Novi termin" push drawn big: 860 px wide, 29 px type, centred, x 110–970, y 1010–1474.
  - The newest banner lands on top and the older ones slide down. At most three show; the oldest fades in place, so none ever enters the bottom UI zone.
  - The lock screen now shows only Haris's push.
- **a14 + the end card** are unchanged from v5.

Measured:
- Film **29.007 s** (v5: 33.904). Build: 14 lines, mix −14.1 LUFS, −2.1 dBTP.
- Voice over music: at least 20.8 dB. The music is at −70 dB from a10 to a12 (the dead stop at 15.27 s, back at 21.04 s).
- `npm run check`: 0 errors, 0 warnings.
- Delivery: `renders/v6.mp4` → `renders/v6-final.mp4` (−14.1 LUFS, −2.1 dBTP, 29.03 s container) → `video/Aukcija v6.mp4`.
- The 70/90/flat map is in SCRIPT.md:
  - 70 at 0.0 s and the 90 at 10.75–11.7 s;
  - peaks at 14.72 (Zakazano on „dvaput"), 16.76 (the push), 18.0 („Ma, Haris?!"), then gags at 22.3, 23.0, 24.0 and 24.6, and „Prodano. Svima." at 25.7;
  - longest gap without a new beat before the card: 1.43 s (2.88 → 4.31).
- Stills: `snaps/r1a.jpg` + `r1b.jpg` (every beat), `r2`/`r3`/`r3b`/`r4`/`r5` (gag and hook fixes), `z-gags.jpg` (zoomed crops).
- 2 fps sweep 0–28.5 s: `snaps/sw0–sw4.jpg`. No body is cut by a seat or furniture, and every paddle, bag, pie and phone hangs from a visible arm.
- Safe zones on the final file: `snaps/safezone-v6.jpg`, 22 beats.
  - Headline, bubbles, app, push, banner names and the end card are inside the x 108–972 / y 192–1728 box and outside TikTok's zones.
  - The banners' right corners ("sada") touch TikTok's right column (x > 900). The text with the names stays clear.
  - The booking's bottom button row touches y 1500, as in v5.

Fixed during QA:
- Braco's gag showed a bid paddle.
- Edina's pie was hidden behind the banners. Her shot and Braco's are now framed higher.
- Nana's handbag covered her face. Her arm now goes out and up (118°), so the bag swings beside her head.
- The 4th banner dipped into the bottom zone.
- Two `//` comments swallowed code after a replace. Both were caught by the page error.
- The frame-0 slam moved from 0.12 s onto „termin". Without that, the hook had a 1.7 s stretch with no new beat.

Deviations from the brief:
- **The 90 lands at 10.75 s, not 9–10.** a01 (2.52 s) and a06 (2.11 s) are recorded takes and every gap is already 0.08–0.18 s. Getting under 10 s would mean cutting a bribe.
- **The order is unchanged.** Every beat is in the brief's order, with small shifts: Kenan's insert covers „Pita jednom…" (0.6 s), and the push hold is about 1.25 s.
- **The gag pushes are big floating banners**, not Kenan's lock screen. That way they don't cover the gag, and the names can be read at 29 px.
- n02 is played ×1.3 (1.67 s) to fit ≤ 1.8 s. At the old stand-in's rate/pitch it ran 2.1 s.
- a13k is ×1.08.
- The edge words for the two stand-ins come from the TTS itself, written straight into `words.json` by the new `tools/edge-words.mjs` instead of parakeet.

NOT verified:
- Nothing was listened to.
- Whether the two edge stand-ins sit right beside the ElevenLabs takes. They are levelled to −19 LUFS like the takes, but not matched by ear.
- Whether the cross-cut reads as one race or as choppy (cuts at 13.63, 14.24 and 15.06 s).
- Whether the gag banners at 29 px are readable at phone size in 0.6 s.

Weakest shot: Edina's gag (23.97–24.6 s). Its 0.64 s is the shortest gag, and the pie at her chest sits just above the
banner stack, so the frame is crowded. The "Ma, Haris?!" wide (v2–v5's weakest) is unchanged.

## v5 (2026-12-12): no spoken ending; the end card asks for the comment

One change, at the end. The owner's note: cut the narrator's a15 „Frizeri, napišite FRIZER." and let the end card itself ask
viewers to comment. v4 sources are in `src-v4/`. v1–v4 renders are untouched.

What changed:
- **a15 is gone**: removed from `config.vo`. Its bubble was already off (`NOBUB`, now only n01), its cues (`endCard`/`filmEnd`
  were built from a15) and its audio in the mix are gone too. The voice stem is silent from 31.6 s to the end (measured).
  `assets/vo-takes/a15.mp3` is still on disk and `tools/split-takes.mjs` still cuts it from b1, but nothing uses it.
- **End-card timing**: `c.endCard = e(a14) + 0.15` = 31.704 s. That is the same frame as v4, right after "Prodano. Svima." and
  the gavel tink on the cup (31.018). `c.filmEnd = endCard + 2.2` = 33.904 s. The card holds **2.2 s** on music only (v4 held 2.07 s
  under a15). The film is 33.904 s (v4: 33.769). It is 0.135 s *longer*, not shorter, because a15 used to play over the card and
  the card now holds 2.2 s instead of 2.07 s.
- The "Prodano. Svima." bubble used to end at a15's start. It now ends at `endCard − 0.02` (`BEND.a14` in `lib/auk2d.js`), the same
  31.684 s as v4. Without that, it showed over the card for 0.15 s (seen in the first stills, fixed).
- **Sound on the card**: music only, plus one soft pop as the card lands (`sfx` "endCard", pop.mp3 at 0.035, quieter than the
  0.05 send pop). Music end fade: from endCard down to 0.3 over 1.9 s (was 1.2 s), then the master fade over the last 0.35 s (was
  0.25 s). With no voice to duck under, the music now fades smoothly to silence across the card. Mix RMS per 0.5 s from 31.5 s:
  −32.7, −32.4, −37.6, −39.9, −53 dB.
- **The card** (`index.html` #endcta/#brand, `lib/film.js`). Everything is shown at once with the same single scale pop as v4,
  centred at x 540:
  - the chair mark on the black circle (230 px, y 420–650);
  - „**Napiši u komentare**" (`config.endCta.ask`, 70 px, cream);
  - **FRIZER** (196 px, cream, unchanged);
  - the pill „besplatno" (unchanged);
  - NEW: a matte comment bubble. It is filled cream with an ink outline, three ink dots and a hard ink drop shadow, the same
    matte style as the hook tape, 184 px wide. Under it is a gold down arrow (#E7C266, ink shadow) that bobs ±9 px, the one
    living thing on the card.
  - The stack runs y 690–≈1400, inside x 220–860: inside the safe box, above the bottom UI at 1520.
  - The scrim is darker (.68 → .80), so the lectern plate behind the bubble recedes.
  - No link, no question, no glow.

Measured:
- `npm run build`: film 33.904 s, 15 lines, mix −14 LUFS, −2.1 dBTP. `npm run check`: 0 errors. The one warning is the old
  `.sweep` z-index note from the stripe helper, also present in v4.
- Stills of the last 5 s before render: `snaps/v5a.jpg` (first layout, with the bubble overlap and the small outline icon) and
  `snaps/v5b.jpg` (final).
- Safe zones on the final file: `snaps/safezone-v5.jpg` (28.9 → 33.85 s, 10 frames). Nothing important is inside a red zone.
- 720p check: `snaps/v5-720p-card.png` (32.6 s scaled to 720×1280). All four elements read clearly. „Napiši u komentare" is
  about 47 px tall at that size.
- Delivery: `renders/v5.mp4` → `renders/v5-final.mp4` (−14.1 LUFS, −2.1 dBTP, 33.93 s container) → `video/Aukcija v5.mp4`.

NOT verified:
- Nothing was listened to. The audio was measured only: the voice stem is empty after 31.6 s, and the music fades smoothly.
- Whether the bubble + arrow say "comment" clearly enough to the owner. The arrow points straight down at the bottom comment
  area, not at the right-hand comment button, to stay centred.

Weakest shot: the same as v4, the "Ma, Haris?!" reveal wide (23.8–24.8 s). On the card, the "KENAN BARBER" plate still shows
faintly behind the comment bubble.

## v4 (2026-12-12): the pie character is a woman, Edina

One change. The owner recorded a07 „Mama ti šalje pitu!" with a woman's voice (ElevenLabs Sara), so the character who says it
is now drawn as a woman and renamed **Edina**. Before, it was "Edin", a bald man with a beard. Her code id stays `edin`, so the
voice and timing mapping is untouched. v3 sources are in `src-v3/`. v1–v3 renders are untouched.

Her new look (`lib/auk2d.js` LOOK.edin, new optional parts in `lib/people2d.js`):
- A woman around 30–40.
- A warm brown shoulder-length bob (#6B3F24) with a side part and a fringe swept to the right. The hair is tucked behind
  her ears, so small matte gold earrings (stud + drop) show.
- Matte rose lips on the smile and grin lines, lashes at the outer eye corners, thinner brows.
- A muted teal wool coat over a dusty-rose blouse. No beard, no headscarf, nothing religious.
- She reads as a different person from Nana (grey bun, glasses, plum cardigan): younger, different hair, clothes and skin.
- New `people2d.js` parts, used only when a look asks for them: `hair: "shoulder"` (front cap + `HAIRBK` back top +
  `HAIRLO` locks), `lipC`, `lashes`, `earrings`, `browW`. Nobody else's drawing changes: the default values give the same
  output as before.
- The pie, the tea towel lifted on "pitu", the steam, the "uuuuu", her seat, her stand-up and her exit are all unchanged.
- The lock-screen push now reads "**Edina:** Brada, sub 19.12. u 11:00" (was "Edin:"). The service is still "Brada", like
  Nana's "Šišanje + brada": she is booking for someone else.

Found and fixed during QA:
- In the first try the back hair sat in the head group, which is drawn over the arms. When she lifted the towel, the hair
  hid her raised teal arm, so the towel looked like it was floating (13.35–13.9 s).
- The hair is now split in two. The top turns with the head. The two locks below the ears are drawn before the arms, so a
  raised arm stays in front of the hair. Re-checked at 13.0, 13.35, 13.5 and 13.9 s: the arm is continuous from her
  shoulder to the towel.

Measured:
- `npm run build`: `timing.js` is byte-identical to v3. Film 33.769 s, mix −14 LUFS, −2.1 dBTP. `npm run check`: 0 errors.
- Delivery: `renders/v4.mp4` → `renders/v4-final.mp4` (−14.0 LUFS, −2.1 dBTP, 33.80 s) → `video/Aukcija v4.mp4`.
- Stills of every moment she's in, with v3 next to them: `snaps/v4-before.jpg` (v3) and `snaps/v4a.jpg` (v4). Times:
  11.5, 12.9, 13.5, 13.9 (her close-up), 15.5 (laugh wide), 23.5, 24 ("Haris?!" turn), 26.8, 27.5 (phones), 29.75,
  29.9, 30.1 (exit). Zoomed crops are in `snaps/v4a/` and `snaps/z-*.jpg`, `cmp-*.jpg`.
- 2 fps sweep over 5.5–18.5 s and 23–30.5 s (`snaps/v4s/`, sheets `snaps/v4s-0..2.jpg`). Frames from the final file are
  in `snaps/v4r.jpg`.
- Checked in the sweep:
  - she is seated with her laps (shins) in front of the seat front, exactly as in v3;
  - standing, both coat sleeves end in hands at the pie;
  - she leaves the hall with the staggered walk-out (29.9 s) and is gone by 30.1 s;
  - her hair stays inside her own seat width, so it doesn't overlap a neighbour.

Bubbles: two bubbles cover part of her head, and both did the same in v3 because the bubble positions are unchanged:
- "Čekaj… može to sam?" (26.6–27.8 s, Braco speaking) covers the left part of her head in the wide shot. In v3 it covered
  the bald head's left half the same way. Her hair adds only a few pixels.
- "Čuvam ti parking" (9 s) covers her face behind Tarik.
I left the centred bubbles where they are (the house rule, and "change nothing else").

NOT verified:
- Nothing was listened to. The audio is unchanged (the same mix.wav as v3).
- Whether the owner finds her "clearly a woman" at the small size of the wide shots. In the wides she is about 40 px wide;
  the hair and earrings carry it, the lashes and lips don't show at that size.

Weakest shot: the same as v3, the "Ma, Haris?!" reveal wide (23.8–24.8 s).

## v3 (2026-12-12): the owner's ElevenLabs voices

v2 picture approved; v3 swaps the edge-tts stand-ins for the owner's ElevenLabs takes (website, v4, made 10:12–10:19, one
block per voice). v2 sources kept in `src-v2/`; v1/v2 renders untouched.

Take → character (mapped by the parakeet transcript of each file, not by its name):

| raw | download | heard | goes to |
|---|---|---|---|
| b1 | Sara 09_13_51 (6.2 s) | "Kad frizeru napišeš za subotu, a on ima još samo jedan termin. Frizeri. Napišite frizer." | narrator n01 + a15 |
| b2 | Sini 09_13_12 (9.1 s) | "Subota, pet sati, počinjemo od deset eura! Pita jednom, pita dva put. Čekaj, netko je zakazao, da vidimo ko. Prodano svima." | Kenan a01, a09, a10, a14 |
| b3 | Davor 09_12_28 (5.0 s) | "Ja sam ti kum! Sto eura! Ma Haris! Čekaj, može to sam." | Braco a04, bid "Sto eura!", a11, a13 |
| b4 | Dominik 09_14_37 (2.9 s) | "Dvadeset! Četrdeset! Haris?" (heard in Cyrillic) | Mirza a02, bid "Četrdeset!", layered "Haris?!" |
| b5 | Zlata 09_15_57 (3.6 s) | "Ja sam te šišala kad si imao pet godina. Haris?" | Nana a06, layered "Haris?!" |
| b6 | Slobodan 09_16_40 (3.2 s) | "Pet euro? … Pa pisao je slobodno u Čeiru." | Haris a08, a12 |
| b7 | Dylan 09_17_45 (2.0 s) | "Čuvam ti parking do nove godine." | Tarik a05 |
| b8 | Sara 09_19_02 (1.7 s) | "Mama ti šalje pitu!" | Edina a07 |

- The second Sara file is **not** a narrator retake: it holds only Edina's line, so there was no choice between two takes
  of the same lines.
- Edina (in v3 still "Edin", drawn as a bald, bearded man) has her line said by a woman (Sara). The owner picked that voice on purpose
  (he switched from Dylan to Sara for it), so it is in. If it looks wrong, there are two fixes: re-make the line with a male
  voice (e.g. Ivan), or redraw the character as a woman ("Edina"). Either is a small change. v4 does the second.
- **No take for Senad** (no Vuk file). "Trideset!" (a03) is his edge stand-in, copied into `assets/vo-takes/a03.mp3`. It is
  levelled to −19 LUFS like every take and not sped up (`tempo: 1`). That keeps it at 0.70 s, beside Mirza's 0.71 s
  "Dvadeset!". His far-off "Pedeset!" and layered "Haris?!" are still the `assets/vo-extra` stand-ins.
- No line was misread badly enough to drop. Parakeet's small differences are listed under NOT verified.

How they went in (the var-provjera v7 pipeline):
- The downloads are untouched in `assets/vo-takes/raw/b1–b8.mp3`. `tools/split-takes.mjs` cuts each block in the
  middle of the pause between lines into `assets/vo-takes/<id>.mp3`. The extra crowd voices are cut too: `x-bid-mirza`,
  `x-bid-braco`, `x-har-mirza`, `x-har-nana`.
- `config.voice = { provider: "files", dir: "assets/vo-takes", tempo: 1.22, lufs: -19 }`, with the existing squeeze.
  `config.clips` points at the x-files. The far-off bids keep `lowpass=f=2600`; the two real "Haris?!" get `atempo=1.22`
  like the lines.
- Word times come from parakeet (`tools/sara-words.mjs` → `assets/vo-takes/words.json`). Two hand fixes, measured from each
  take's loudness:
  - a07: parakeet merged "šalje pitu", so "pitu" was put at 1.17 s. The p closure ends at 0.96 s, so it is now 0.96 s.
    This matters because the tea towel comes off on "pitu".
  - a09: parakeet heard "dva put", which put the second "pita" 0.09 s early. It is now 1.13 s (the p release), so the
    second bubble chunk lands on it.
- Timing fallout:
  - a11 gap 0.95 → 1.25 s. The real a10 ends sooner after "Da", so without this the big push held 0.36 s less than in
    v2. It now holds 1.51 s (v2: 1.57 s).
  - New cue `c.koTurn` = the word "Haris" in a11 (it was ko + 0.18, which landed on "Ma,"). Every head now snaps to the
    last row on the name.
  - Every other gap is unchanged.

Measured:
- Film 33.8 s (v2: 34.2 s) at tempo 1.22. Real takes after ×1.22 run about as long as the stand-ins did.
- Cues on their words (timing.js):
  - gavel1 3.39 s on "Subota" (word at 3.37 s);
  - music dead stop 20.34 s, a10 starts 20.42 s, music back at a13 (26.59 s);
  - koTurn 23.72 s on "Haris" (word at 23.78 s);
  - pie 13.31 s on "pitu" (word at 13.43 s);
  - buzz 19.86 s on "dvaput";
  - end card 31.70 → 33.77 s = 2.07 s.
- Bubbles: still capped at line end + 0.3 s or the next line. The chunks are built from the real word times. Stills show
  "Pita jednom…" (19.3 s), then "pita dvaput…" (19.62 s), "Čekaj… neko je zakazao." (20.5 s), "Ma, Haris?!",
  "Pa pisalo je" (24.7 s).
- Voice levels: each line is gained to −19 LUFS integrated, by file. Raw takes measured −14.0 (Tarik) to −26.5 (Braco's
  a13) LUFS. After levelling, max momentary loudness per line is −15.5 to −18.5 LUFS, so nobody jumps out. Voice line
  peaks are −4.7 to −9.6 dBFS (stem), except a13 at −0.5. That is Braco's loud "Čekaj" before a quiet "…može to sam?";
  its momentary loudness is normal (−17.2) and the master limiter takes the peak.
- SFX unchanged from v2: fx stem peak −19.2 dBFS against voice ≈ −5 to −7. Voice over music ≥ 20.4 dB (the dead stop
  a10–a12: music −70).
- Mix −14.0 LUFS, true peak −2.1 dBTP. `npm run check` 0 errors.
- Delivery: `renders/v3.mp4` → `renders/v3-final.mp4` (−14.0 LUFS, −2.1 dBTP, 33.80 s) → `video/Aukcija v3.mp4`. Frames pulled
  from the final file at 3.4, 13.4, 19.62, 23.85 and 31.8 s (`snaps/v3r.jpg`) match the stills.
- Stills of the changed moments: `snaps/v3a.jpg` (0.6, 1.6, 3.4, 13.4, 19.3, 19.62, 20.5, 22.6, 23.3, 23.5, 23.85, 24.7,
  29.3, 31.8, 33.6 s).

NOT verified (nothing was listened to; I can't hear):
- Whether the takes sound good, playful and fast, and whether Edina's Sara line (on the v3 bald man) reads as a joke or as a mistake.
- What parakeet heard differs from the script in four places. These may be mishearings (parakeet hears Bosnian as
  Croatian/Polish) or real misreads:
  - Kenan "netko" for "neko": no t-closure gap shows in the loudness, so probably "neko";
  - Kenan "dva put" for "dvaput";
  - Haris "pisao"/"pisał" for "pisalo": three syllable nuclei show, so probably "pisalo";
  - "Čeiru" heard as "cheru".
  The bubbles show the script words.
- Senad's three stand-ins next to the real voices: levelled and tempo-matched by measurement, not by ear.
- Whether the real "Haris?!" layers (Mirza, Nana) plus Senad's stand-in read as the whole hall, and whether the far-off
  bids at gain 0.3 sit right.

## v2 (2026-12-12): the owner's notes on v1

v1 sources kept in `src-v1/`; `renders/v1*.mp4` and `video/Aukcija v1.mp4` untouched.

What changed:
1. **Hook narration.** New off-screen narrator n01 (edge-tts hr-HR-GabrijelaNeural, +24 %): "Kad frizeru napišeš za
   subotu… a on ima još samo jedan termin:" from 0.05 s. Lejla's chat is gone; Kenan's chat is on screen from frame 0. The
   typing starts on "napišeš", the message is sent on "a on…", "kuca…" on "ima još…". The headline now says the same thing
   ("KAD FRIZERU NAPIŠEŠ ZA SUBOTU… / A IMA JOŠ 1 TERMIN:"), all at once, gone at the smash.
2. **Floating hands.**
   - Crowd: a raised arm is now drawn in front of its row (the front copy). Before, the right-hand neighbour was drawn over
     it, so a paddle could float above a head with no arm. The 2 fps sweep and zoomed crops at 10.5 and 14 s show every
     paddle on a visible arm.
   - Held phones: the sleeves now run down to y 1500 inside the hands rig, so at every phone size they leave through the
     bottom edge. Kenan's lock-screen hands have his black shirt sleeves (v1 had bare skin forearms).
3. **Wall sign + lectern plate.** Both texts are fitted inside their boards with `textLength`: the sign is 880 px inside a
   1080 px panel, the plate 260 px inside a 320 px plate (the plate was widened).
4. **Who booked it.**
   - After "Pet eura…?" + the laugh, a FOCUS shot (16.2–19.0 s): cut in and push on Haris. Everything outside an ellipse
     around him is dimmed and softened (`#focusDim`: backdrop blur + brightness, matte).
   - He hunches over his phone with a quick sneaky glance up. Then his held phone runs the real app booking, fast. Far-off
     bids play under it ("Četrdeset!", "Pedeset!", "Sto eura!" as quiet low-passed clips).
   - a09 "Pita jednom… pita dvaput…" and the lectern phone buzzes. a10 is now "Čekaj… neko je zakazao. Da vidimo ko.", with
     the music dead stop on it.
   - Kenan's lock screen, then the camera flies into the push until it is the hero of the frame: bigger type, the name in
     bold, a thin gold rim. The first v2 render zoomed to 2.25 and the card's right edge entered the right UI column. It is
     now 1.9 with bigger type, and the card ends at x ≈ 900 (`snaps/safezone-v2g.jpg`).
   - a11 "Ma, Haris?!" (+3 layered "Haris?!"): all eyes go to the last row. a12 "Pa pisalo je slobodno u Čeiru." over Haris's
     shrug. No second app flow.
   - The stack is closer (scale 1.9 vs 1.36), the names are bold, and it holds 0.7 s after the last push.
5. **End card.** The question is gone (voice + text). Now: big FRIZER + a "besplatno" pill. a15 = narrator "Frizeri, napišite
   FRIZER." No "link u biu" anywhere. CTA + close = 2.0 s (32.17 → 34.2).
6. **Logo.** Only the chair mark (the app icon, copied from the landing project's `public/favicon.svg` to
   `assets/img/chairo-icon.svg`) on a solid black circle, 230 px, centred at x 540. No wordmark.

Also:
- The seat in front of Haris is empty all film, so no cropped head shows under his phone in the focus.
- The bids no longer raise paddles during the focus (sound only).
- Kenan's gavel now comes down onto the lectern on a10 (in v1 it hung off the front).
- The first Mirza whip is shorter, so it no longer flashes the empty seats at the end of the row.

Measured:
- Film 34.2 s.
- `npm run check` 0 errors.
- Mix −14.1 LUFS, true peak −2.2 dBTP; voice over music ≥ 20.7 dB. The delivery file measured −14.2 LUFS, −2.1 dBTP.
- Safe zones on the render (`snaps/safezone-v2.jpg`): the hook text field, focus, app, "Ma, Haris?!", stack and end card are
  clear. Haris's walk past the camera crosses the bottom zone, as intended.
- Full 2 fps sweep (`snaps/s2/`, sheets `snaps/s2-0..2.jpg`) + focused rounds `snaps/v2a`–`v2f`.

NOT verified:
- No voice was listened to. In particular: whether the narrator sounds playful, and whether "Ma, Haris?!" plus the layered
  shouts read as the whole hall.
- The far-off bids under the focus (gain 0.3, low-passed) may be too quiet or too loud.
- "Heads turn to the last row" is done with the eyes and a head tilt. In the wide shot at 24 s the people are small, so the
  turn is subtle.

Weakest shot: the reveal wide at 23.8–24.8 s ("Ma, Haris?!"). The hall is small in frame and the turn to the last row is
only eyes, so the hall's reaction reads as general shock more than "everyone looks at Haris". The empty-hall beat
(30.8–31.0 s) is still quick.

## v1 (2026-12-12)

What was built:
- New world `lib/auk2d.js`: auction hall (warm wood panels, windows, clock, IZLAZ door), raised stage with velvet drapes,
  sign "AUKCIJA · SUBOTA 17:00", lectern with a "KENAN BARBER" plate, water glass, phone (buzzes and lights up on a09) and a
  coffee cup for the final tink. Four raked rows of red seats, 10 per row; seated people have laps (knees and shins) drawn in
  front of the seat fronts, standers get front copies.
- Props: number paddles, Tarik's car keys, Nana's handbag, Edina's pie (v1–v3: "Edin") under a tea towel, Kenan's gavel (in his hand, slams on
  a01, wobbles on the waver, taps the cup on a14).
- People: new Haris look (overgrown "shag" hair + hoodie) added to `lib/people2d.js`.
- `lib/film.js`: hook phone (Lejla's chat → Kenan's chat, typed message, sent, "kuca…"), the headline tape all at once
  from frame 0 and gone at the smash, the real booking flow (from var-provjera) on Haris's phone, the lock screen with the
  first push and later the stack of five, the end card + brand at once.
- Centred speech bubbles (Kviz v9 system): box at x 540, tail to the speaker, no mouths. During Haris's phone the bubble
  sits above the phone with the tail down.
- Audio: music dead stop at a10, back on a13; SFX one-shots from Epidemic Sound in `assets/sfx/a/` (gavel, audience ooh
  ×2, small-group laugh, keys) plus the house clicks/pops/tings.

Measured:
- Film 30.66 s (end card 27.68 → 30.66 = 3.0 s). 15 lines, 0 subtitles.
- `npm run check`: 0 errors, 0 warnings, layout 0 issues.
- Mix −14.0 LUFS, true peak −2.2 dBTP (build). Voice over music ≥ 19.7 dB everywhere (lowest on a14); music −70 dB from a10
  to a12 (dead stop works).
- Full 2 fps sweep (`snaps/sw/`, sheets `snaps/sw0-2.jpg`) + three snapshot rounds: found and fixed the hanging upside-down
  paddles under seats, the dangling gavel during the waver, cropped heads beside the phone, the empty maroon bottom of the
  hall shots, the walker's height, the thumb over the typed text in the hook.

NOT verified:
- The voices were not listened to. They are edge-tts stand-ins; Kenan's a10 ("Ne mogu prodat. Zauzeto je.") should sound
  deflated and may not.
- The SFX levels were set by number (gavel 0.16, oohs 0.18/0.28, laugh 0.32, keys 0.3), not by ear.
- The lock-screen wallpaper is the black/white wave from var-provjera (the brief asked for that one). An older note says
  that wallpaper was meant for other films; swap `assets/img/lock-wall.jpg` if the owner wants a different one.

- Safe zones (`tools/safezone.mjs` on the render, `snaps/safezone-v1.jpg`): the first render had the hook's typed message
  inside the bottom UI zone. The hook phone was shrunk (1.24 → 1.08, centre y 1150 → 1060, still x 540); the field now sits
  at y ≈ 1464. Everything else that matters is clear (bubbles, lock pushes, end card + pill). The booking flow's bottom
  button row ("Nastavi") still touches y 1520+, as in var-provjera.
- In the first render the hall emptied by people shooting straight up out of their seats (read as floating). Changed to:
  they stand and hurry out along their rows to the nearer aisle, staggered over 0.35 s.

Weakest shot: the empty-hall beat (25.6–26.3 s). The lock-screen stack covers most of it and the walk-out lasts under a
second, so it reads as "everyone is gone" rather than a crafted exit; Haris's walk past the camera is about half a second.

Deviation from the brief: a11 is "Ko, brate?!" (single "KO?!" from edge-tts was too short to measure and clipped after
loudness normalisation). Three extra "Ko?!" voices are layered under it.
