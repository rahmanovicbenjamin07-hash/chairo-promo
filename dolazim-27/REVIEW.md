# REVIEW · Dolazim 27.

## Round 1 (build subagent, 2026-12-16) → renders/v1.mp4, renders/v1-tg.mp4

### Built / measured
- Length 35.50 s (last word cta ends 34.88, endHold 0.6). 1080×1920 h264 + AAC.
- Loudness −14.1 LUFS integrated, true peak −1.6 dBTP.
- `npm run check`: 0 errors (2 warnings). Fixed on the way: missing Geist fonts copied from vrati-reket.
- Voice: STAND-IN, free edge-tts only (bs-BA-Goran / hr-HR-Srecko with rate/pitch per role, narrator bs-BA-Vesna). No ElevenLabs.
- Whisper (local, --free, medium; large-v3 where medium was unsure): every line matches the script (homophones: "U koliko" → "Ukoliko", "I ja" → "IA", "Pa kad" → "Pakat"; "Čeiro" heard as "čejiro"/"čeiro").
- k2 "Kad slećeš?": Goran TTS added a trailing "i" blip; trimmed assets/vo/k2.mp3 to 1.0 s with a fade (rebuild keeps it: json hash unchanged; regenerating k2 brings the blip back).
- Snapshots: QA times + whole film every 0.5 s (snaps/scan/A.jpg, B.jpg). Fixed: shop relayout (door/calendar/clock), Kenan at the counter for the DM part, arm in front of counter, chorus bubbles 2-line and readable, calendar flips 20 → 27, door montage reframed so people are big.

### CC0 sounds (Freesound, licence checked: creativecommons.org/publicdomain/zero/1.0/)
- Vinyl rewind (used): https://freesound.org/people/TasmanianPower/sounds/162493/ → assets/sfx/dl/rewind-b.mp3
- Turntable rewind (alt, unused): https://freesound.org/people/hydroxian/sounds/753665/ → assets/sfx/dl/rewind-a.mp3
- Rolling suitcase: https://freesound.org/people/Aurelon/sounds/423702/ → assets/sfx/dl/suitcase.mp3

### Not verified
- Not listened to by ear (only Whisper + LUFS). Mix balance of the 8-voice chorus, dead stop feel, rewind spin-back timing unheard.
- Render watched only as still frames (4 frames from the mp4 + snapshot scan), not in motion.
- 27 Dec 2026 is a Sunday: booking shows "Nedjelja, 27. decembar" — owner should confirm barbers open Sunday or move to the 28th.

### Weakest shot
- Day montage 26.3–30.4: door shots show one person at ~37 % height, little happens besides the door; the arrivals-to-shop handoff is the slowest stretch.
- Booking flow 21.9–22.1: step change shows an almost empty dark screen for ~0.15 s.
- Crowd 13.8–16.4: 8 small guys, faces under 40 % frame height; reads as a crowd, not people.

### Edit points
- Cues all from voice (config/episodes/dolazim.js `cues`). Camera presets `SH` in episodes/dolazim.js; shop layout consts at the top of the shop set.

## Round 2 (fix subagent, internal, 2026-12-16) → renders/v2.mp4, renders/v2-tg.mp4 (from handoffs/fix-1-list.md)

### Changed
- n1 → "Ovaj put Faruk ne piše. Otvori Čeiro." (edge-tts Vesna, same voice). Whisper medium: "Ovajput Faruk ne piše. Otvori čejro." = match.
- Hook: DM card big (2-line, ~620 px) in the bottom half from frame 0; phone fully in frame + lit; pen cup moved beside the phone.
- DM pile: cards screen-anchored on the clear wall (calendar moved by the chair, sign over the door), sized to text, max 3, no ghosts; Kenan head+torso in every DM shot; face flat → disappointed → dead as entries pile up. Blur whips removed everywhere (soft 0.32 s pushes).
- Calendar shot: Kenan by the chair at ~47 % height, 27 held ~0.75 s. Door opens (bell), the 8 guys walk in from the door in two staggered rows; chorus bubbles in screen space (one scale, clamped ≥120 px, no overlap). Window shot 1.05 s: mum in the car, S DZ 1927 plate big, exhaust, window frame overlay.
- Dead stop: pen still + hand lifted, head+eyes down, push-in 2.2→2.55× on the sveska, deadpan to camera ~0.55 s, room tone + clock ticks under it.
- Munich after ◀◀: Faruk seated on a drawn chair, shins under the table, phone already in hand (his DM thread); lowers it + head shake on "ne piše"; up on "Otvori"; iOS home screen, Chairo icon tapped (~0.5 s), then the app.
- Phones: the OWNER-APPROVED hand copied verbatim from ne-dodje-b 518a687 hand() (sleeve/forearm/palm back layer, thumb + 4 fingertips front layer). Booking phone 1.15× (≈450 px), one steady framing, taps ≤ y 1520; steps swap on the tap frame (no blank). Arrivals phone 1.55× in hand, banner at y ≈1010.
- Cut leftovers: both phone rigs hidden exactly on their cut. The 0.67 s arrivals shot is gone (one arrivals shot).
- Montage: chair 11→12 / door (bell) / chair 13 / door Faruk (bell) / 14:00 two-shot (clock + full 27), ~1.0 s each; sign reads whole in the door shots; suitcases pile up; M plate car moved off the door.
- k3: bubble at the top (never over clock/calendar), punch-in on "komšiluka", Faruk content (smile), no blink at shot starts. CTA: drift + Kenan keeps cutting under the glass. Bubble/CTA punctuation set tight.
- Mix: music floorDb −36 → −27, volume 0.30; SFX +10–12 dB; ONE sound for Zakazano (chime); notification on the banner frame; chorus lead + others −6…−9 dB with pan ±0.15–0.35; DM voices overlap 0.17 s, "Kad slećeš?" over "sletim", k1 earlier.

### Measured
- Length 35.22 s. Mix −14.1 LUFS, true peak −1.8 dBTP (WAV). Voice over music per line: min 10.8, max 27.2 dB (the max is the CTA under the end fade).
- `npm run check`: 0 errors. Snapshot scan every 0.25 s (141 frames, contact sheets only).

### NOT verified
- Nobody listened. Room-tone level under the dead stop not measured (~−50 dB target unconfirmed). Frames checked as contact sheets, not every frame at 100 %.

### Weakest shot
- Munich table 18.3–23.7: the table edge sits at his chest and the phone covers the rest; torso not ≥40 % readable. Arrivals phone (1.55×) covers his torso; banner text still small.

### Edit points
- episodes/dolazim.js: `cues` (all timing), `SH` (framings), GUYS (crowd slots), dm* (cards). lib/film.js: rig S / rig A blocks (framings HOLD/LOWR/DOWN, BAN), provenHand().

## Round 3 (fix subagent, internal, 2026-12-16) → renders/v3.mp4, renders/v3-tg.mp4 (4 items only)

### Changed
- **Arrivals 23.68–25.97** (config.js `Z.held.air`, episodes/dolazim.js `airC`/`poseArr`, lib/film.js rig A): camera k 3.0, Faruk head to feet with face, neck pillow, puffer and the DOLASCI/ARRIVALS sign; the phone at his chest in his LEFT hand (the proven hand, mirrored, unchanged), s 1.0 = 404 px, beside his torso; his other hand on the cabin-case handle (screen left). Banner lands 24.51 (smirk 24.63). Then one camera push ×1.65 about the screen point (530, 860), 24.53→24.83 (sine): world camera and phone rig scale together, the pose stays. Banner ends at y ≈1145 (< 1536), phone 1.65× (banner text ≈16 px at 720p), his face at the top (left ear cropped ~40 px, the sign cropped by the push). Readable (≥1.5×) from ≈24.73 → cut 25.97 = 1.24 s.
- **Munich 18.30–23.68** (`Z.held.mun`, rig S): table top 480 → 560 (his waist), one still camera k 3.6. He sits with his left elbow ON the table, forearm up, the phone beside his head (s 1.0 = 404 px): head, shoulders, chest and the whole arm read. The approved hand is untouched; only its sleeve now ends at an elbow (`provenHand(..., len)`, default unchanged) and a screen-space upper arm (#armS) runs from the elbow to his shoulder. "ne piše": the phone tips 10° away about the elbow (head shake), back up on "Otvori". Taps max y ≈1105. App steps/timing unchanged. His look moved to the phone (screen right).
- **Chorus 12.98–15.58**: bubbles rebuilt to the dialogue-bubble spec (60 px Plus Jakarta 800, 70 px lines, r 32, 6 px stroke, #FBF8F0; 340×178). Each picks its slot once when it first shows (over its own head, or the nearest free spot above) and keeps it; x follows the head; ≥120 px inside the frame; no overlap. Max 3 on screen (13.45–13.60), else 1–2. The c6 sliver (one frame after the window shot) is dropped. #cbub is only visible door→look (no stale bubbles on a non-linear seek).
- **TG true peak**: `node tools/final.mjs <mp4> --tg` writes `<name>-tg.mp4` (1080×1920 crf 18) with the audio through a 4× oversampled limiter (−2.0, then −2.5/−3.0 dBFS until ≤ −1.0 dBTP). Never overwrites.

### Measured
- v3.mp4: 35.233 s, −14.1 LUFS, −1.6 dBTP. v3-tg.mp4: 35.233 s, −14.1 LUFS, −2.0 dBTP.
- `npm run build` → mix.wav byte-identical to v2's. `npm run check` 0 errors.
- Frame diff v2 vs v3 (PSNR per frame): differences only in 13.03–13.63, 14.73–15.60, 18.33–26.00; everything else MSE 0, except encoder noise MSE ≤ 0.43 in the 0.4 s before 12.9 and 18.3 (x264 lookahead, invisible).
- Snapshots every 0.25 s over 12.5–15.75, 18.3–23.55, 23.7–25.95 + the cut frames 13.6/13.633, 14.667/14.7, 18.267/18.3, 23.667/23.7, 25.967/26.0 from the rendered MP4: no leftover frames.

### NOT verified
- Nobody listened. Hands/edges checked on stills, not every frame at 100 %.

### Weakest shot
- Munich: the drawn upper arm + round elbow is fat next to his body (it matches the approved sleeve width); the 10° tip clips the phone's top-right corner at the frame edge for ~0.6 s. Arrivals: the cabin case is mostly cropped at the left edge (the handle + his hand read); the push crops the sign.

## Round 4 · owner notes on v3 (fix subagent, 2026-12-16) → renders/v4.mp4, renders/v4-tg.mp4

> "whats the random ass cut on 00:13 to the car, with the real low quality woman inside the hell"
> "00:32 the text bubble is so far up nobody reading ts"
> "outro needs changing its not converting much, i think we need to keep it simpler, like posalji frizeru kod kojeg ne mozes uhvatiti termin and then we have label like uzmi chairo besplatno, link u bio — something simple for barbers and normal people"

### Changed (only these 3)
- **Window/car insert removed** (13.62–14.67 in v3). episodes/dolazim.js: cues `win`/`winE`, the `SH.win` framings and the shot branch are gone; the crowd shot (one glide door→look) runs straight through. lib/film.js: the `#winF` show/hide is gone; index.html: the `#winF` div is gone. The insert sat inside the crowd glide, so no time moved: chorus voices, dead stop (15.051) and look-down (15.58/15.70) unchanged. The chorus bubbles lost their "hidden during the window" rule, so c4/c5 now show from their own line start (still max 3 on screen, slots chosen as in v3). The street (mum's car) stays in the world, not seen in the crowd framing.
- **k3 bubble** ("Iz Minhena se zakazuje / isto ko iz komšiluka."): `top: 24` → placed by the engine over Kenan's head (`at: c.smk + 0.35`, after the punch-in), tail down onto his hair. Same dialogue bubble (60 px, 2 lines, centred x 540, ≈180 px side padding). Bubble y ≈ 525–700 (was 24–200).
- **Outro**: config.js `endCta` = one line + one pill. index.html `#endq`: three big lines (same `.big` 100 px type) "Pošalji frizeru / kod kojeg ne možeš / uhvatiti termin." (−0.1 em on the "n" before "."), then the white `.chip` "Uzmi Chairo besplatno · link u bio". Question line, gold "Napiši u komentar ↓" and the old pill removed. Same glass over the still-playing 14:00 shot, all at once (cta / cta+0.3 as before).
- **Spoken CTA**: line `cta` = "Pošalji frizeru kod kojeg ne možeš uhvatiti termin" (edge-tts bs-BA-GoranNeural +6 %, Kenan's config voice, via build.mjs → tools/tts.py). No ElevenLabs.

### Built / measured
- v4.mp4: 36.40 s (last word 35.77, film end 36.37 = +0.6 s), −14.1 LUFS, −1.7 dBTP. v4-tg.mp4: 36.40 s, −14.1 LUFS, −1.9 dBTP.
- Whisper on assets/vo/cta.mp3: large-v3 "Pošalji frizeru kod kojeg ne možeš uhvatiti termin." = exact; medium "Posalji frizeru kod kojeg ne možeš uhvatiti termin." (š dropped).
- Stems vs v3: music.wav and fx.wav sample-identical over the old length (end fade still starts at `cta`, down to 0.3); vo.wav identical up to 33.11 (CTA). mix.wav is the same content but 0.19 dB quieter overall (the −14 LUFS normalisation over the longer CTA).
- `npm run build` → `npm run check`: 0 errors (2 dead_stretch warnings, as before).
- Frame diff v3 vs v4 (PSNR per frame): changes only in 13.63–15.53 (insert gone + chorus bubbles), 30.27–33.03 (k3 bubble), 33.37–end (new CTA); everything else MSE 0 or encoder noise ≤ 0.93 (12.43–13.60, 29.73–30.23, 33.07–33.33, scattered pixels).
- Stills at 100 %: 13.3–15.0, 30.4–32.95, 33.5–36.3; cut frames from the MP4: 408–410, 440–442, 467/468, 899/900, 991/992, last frame 1091: no leftover window frames, no stale bubble.

### Not verified
- Nobody listened (new CTA take only Whisper + LUFS). Not watched in motion.

### Weakest shot
- k3: the bubble over Kenan's head covers the calendar's "27" and the lower half of the clock for ~2.8 s (the bubble is ~720 px wide and his head sits under the calendar/clock; there is no room beside his head inside 120 px padding).
- CTA middle line "kod kojeg ne možeš" runs to ≈90 px from each edge (100 px type).

### Edit points
- episodes/dolazim.js `bubbles` (k3 `at`), `vo` cta; config.js `endCta`; index.html `#endq` (eq0–eq2 tops 640/748/856, pill 1036); lib/film.js END block (line split).

## Round 5 · owner notes on v4 (fix subagent, 2026-12-16) → renders/v5.mp4, renders/v5-tg.mp4

> "we have now 'otvori chairo' then we need slight pause 'zakaze se sam' slight pause 'a kad sleti...' then before 'iz minhena...' to fill the gap 'svi u svoje vrijeme' 'iz minhena...' then just a slight lil pause and then outro 'posalji ovo frizeru...' and he starts talking first then like .1s after outro screen appears"

### Changed (only these)
- **n1b "Zakaže se sam."** (narrator, bs-BA-VesnaNeural +8 %, edge-tts via build.mjs → tools/tts.py; no ElevenLabs), gap 0.3 after n1; n2 gap 3.25 → 0.27. TTS text is "Zakaže se, sam." (comma = TTS only): without it both Whisper models heard an imperative ("Zakaži"/"Zakazaj").
- **Booking flow retimed to the voice** (episodes/dolazim.js cues): tapZ = "sam" + 0.25 (22.01), done +0.04 (22.05, Zakazano on the end of "sam"); laid back from it: roll −0.54, tapS −0.12, svc −0.40, tapB −0.20 (20.75; app in 20.22 unchanged). Each scroll settles before the next tap. phOut/air = n2 "sleti" − 0.1 (22.60): "A kad" plays over Zakazano, the cut to the airport on "sleti". Arrivals shot otherwise unchanged (ban/push follow "stigne").
- **n3 "Svi u svoje vrijeme."** (narrator) in the day montage, gap 1.9 after n2; k3 gap 4.45 → 0.2. The montage (4 shots m1→k3sh) stays one beat per shot, now 0.71 s each (was 1.0); n3 plays over the 13:00 chair → the last door (Faruk walks in); k3 over the 14:00 two-shot as before.
- **CTA**: "Pošalji ovo frizeru kod kojeg ne možeš uhvatiti termin." (Kenan, bs-BA-GoranNeural +6 %, regenerated), gap 0.25 after k3. `c.cta` = "Pošalji" + 0.1 (was line start − 0.05): glass AND text now start after his voice (text at c.cta + 0.1, was + 0.3). On screen: "Pošalji ovo frizeru / kod kojeg ne možeš / uhvatiti termin." at 92 px (was 100; measured widest line 833 px = 124 px side padding), tops 648/744/840, −0.1 em before the full stop kept. Pill unchanged. config.js `endCta`, lib/film.js END block, index.html `#endq`.
- NARACIJA.md: lines 10b (n1b), 13b (n3), 15 (cta) updated.

### Built / measured
- v5.mp4: 34.03 s (last word ends 33.43 → +0.6 s), −14.1 LUFS, −1.7 dBTP. v5-tg.mp4: 34.03 s, −14.1 LUFS, −2.0 dBTP.
- Voice gaps measured on assets/audio/vo.wav (silencedetect −45 dB): n1 end 20.60 → n1b 20.91 (0.32 s) → n1b end 22.18 → n2 22.48 (0.30 s); n2 end 24.41 → n3 26.37 (1.97 s, montage with door/clipper sfx) → n3 end 27.47 → k3 27.73 (0.26 s); k3 end 30.29 → CTA voice 30.59 (0.30 s) → glass/outro 30.66 (0.065 s after the audible onset; 0.1 s after the TTS word time).
- Whisper (--free medium / large-v3): n1b medium "Zakaži se sam." / large-v3 "Zakaze se sam." (the word itself is fine mid-sentence: test "Termin se zakaže sam." = exact on large-v3); n3 medium "Svi u svoje vrijeme." = exact; cta large-v3 "Pošalji ovo frizeru kod kojeg ne možeš uhvatiti termin." = exact (medium: "Posalji … termine.").
- `npm run build` → `npm run check`: 0 errors (the same 2 dead_stretch warnings as v4).
- Stills at 100 %: 20.2–22.3 (every tap), 22.58/22.62 cut, arrivals, montage 24.6–27.45, k3 28–30.6, outro 30.66–34.0; from the MP4: 22.56/22.60/22.633 (cut), 24.533/24.567, 27.367/27.4, 30.633–30.8, 33.99. No leftover frames.
- Whole film every 0.5 s from the MP4 (mean frame diff + contrast): no frozen or empty sample.

### Not verified
- Nobody listened (new takes only Whisper + LUFS). "Zakaže se, sam." delivery with the comma (a slight beat before "sam") unheard. Not watched in motion.

### Weakest shot
- Booking 20.75–22.05 is fast now (the 14:00 settles 0.06 s before the Zakaži tap); Zakazano holds only 0.55 s before the cut; arrivals shows 0.5 s before the banner. Montage shots 0.71 s, the walk-ins are cut mid-step.

### Edit points
- episodes/dolazim.js `vo` (n1b, n2, n3, k3, cta gaps), `cues` tapZ…tapB, phOut, cta; index.html `#endq` (.big 92 px, eq0–eq2 tops); lib/film.js END block (line split, text at c.cta + 0.1).

## Round 6 · internal (orchestrator follow-up on v5, 2026-12-16) → renders/v7.mp4, renders/v7-tg.mp4 (v6 superseded: it has a 1-frame dark phone screen at 21.50)

### Changed (only these)
- **No shot under ~1 s** (memory.md Never do 2026-12-09). Montage: n3 gap 1.9 → 3.08, so the 4 shots are 1.005 s each (24.43 / 25.435 / 26.44 / 27.445 → 14:00 two-shot 28.45). Arrivals: ban = "stigne" + 0.05 (was −0.12), phOut = ban − 0.82 → 0.82 s before the banner (2.11 s in all). Zakazano: done = min("sam" + 0.25, phOut − 0.82) = 21.50 (on the start of "sam") → held 0.82 s. Steps laid back from it (roll −0.5, tapS −0.12, svc −0.38, tapB −0.2 = 20.26). To fit: n2 gap 0.27 → 0.37; appIn = max(appHome + 0.3, "Čeiro" − 0.15) = 19.97 (the icon tap as he says "Čeiro"). A build-time guard throws if the flow ever stops fitting.
- **Outro** c.cta = L.s("cta") + 0.12.
- **n1b no comma**: spoken "Zakaže se sam." Three no-comma respellings tested with large-v3 (all bs-BA-VesnaNeural +8 %): "Zakaže se sam." → "Zakazaj se sam."; "Zakažee se sam." → "Zakazaj se sam."; "Zakaže se sâm." → "Zakaže se sin." None passed, so the plain take is used (built take: large-v3 "Zakazaj se sam.", medium "Zakaži se sam."; no internal gap, one speech block 0.23–1.20 s).
- Fixed on the way: episodes/dolazim.js had `c.filmEnd` commented out by a v5 edit (no effect: the length came from last word + endHold), and lib/film.js showed the Zakazano layer with a 0.01 s fade, so the exact done frame was empty (dark screen for 1 frame; also in v4 at 22.70). It is now instant.

### Built / measured
- v7.mp4: 35.10 s, −14.1 LUFS, −1.6 dBTP. v7-tg.mp4: 35.10 s, −14.1 LUFS, −2.0 dBTP. `npm run check` 0 errors (2 dead_stretch warnings as before).
- Voice gaps (vo.wav, −45 dB): n1 → n1b 0.32 s; n1b → n2 0.41 s; n2 → n3 3.14 s (montage, door/clipper sounds); n3 → k3 0.26 s; k3 → CTA 0.30 s; audible CTA onset 31.634 → outro 31.73 = 0.096 s.
- Phone-screen brightness per frame 21.33–21.73 in v7: no dark frame (v6: 16 at 21.50).
- Stills at 100 %: every tap 19.8–22.3, the cuts 22.30/22.33, 24.40/24.43, every montage shot, 31.70/31.76/31.9, 34.9. 0.5 s scan of v7: one low-motion pair, 21.75 → 22.25 (Zakazano held, only the snow and the end of the tick moving).

### Not verified
- Nobody listened. The 3.1 s voiceless montage and the n1b "Zakaže" (Whisper hears an imperative) need an ear.

### Weakest shot
- The Zakazano hold 21.94–22.32 is nearly still (the tick done, only snow). The montage before "Svi u svoje vrijeme" is 3.1 s without a voice (against the ~2 s rule, sounds on every event).

### Edit points
- episodes/dolazim.js `vo` (n2 0.37, n3 3.08), cues ban/phOut/done/…/appIn, cta; lib/film.js bookingFlow (`done` instant).

## Round 7 · owner notes on v7 (fix subagent, 2026-12-16) → renders/v8.mp4, renders/v8-tg.mp4

> "'svi u svoje vrijeme' should start earlier"
> "00:26 woman in the car looks hella creepy, car looks crap i mean it doesnt need to look that good but cmon, also the license plates i dont know how important those are here bcs they are shown so bad"

### Changed (only these)
- **n3 "Svi u svoje vrijeme." earlier** (episodes/dolazim.js `vo`): n3 gap 3.08 → 0.6, so it starts 0.50 s into the first montage shot (was 3.1 s after n2). k3 gap 0.2 → 1.45 and the 14:00 two-shot now opens 0.08 s before k3 (`k3sh = L.s("k3") − 0.08`, was −0.3), so the voice gap in the montage stays ≈1.5 s. To keep every shot ≥ 1 s, the montage is **3 shots** (was 4): door (a client walks in, bell) / chair (the same client being cut, clock 12 → 13:00, clipper) / door (Faruk walks in, bell) → 14:00 two-shot. The old first chair shot (11 → 12) is dropped. A build-time guard throws if a montage shot gets under 1.0 s. Clock, suitcase count, the client in the chair and the door/clipper sfx follow the new cues. k3 → CTA (0.25) and the outro (c.cta = CTA + 0.12) unchanged.
- **The street car** (episodes/dolazim.js `car()`/`street()`): the woman in the car, the exhaust puffs and all three licence plates are gone (no `plate()` left in the film). The car is redrawn from vrati-reket's sedan (lib/set/props.js P.car, adapted, not shared): a sedan body, two windows with one flat reflection each, a door seam, flat lights, dark wheel arches, wheels sitting on a ground shadow; scale 0.66 (~430 wide). Three cars, matte navy / warm cream / dark red. Moved up the road (y 545–560) so the cream one shows whole, with its wheels, through the shop window and the open door.

### Built / measured
- v8.mp4: 33.87 s, −14.1 LUFS, −1.6 dBTP. v8-tg.mp4: 33.87 s, −14.1 LUFS, −1.9 dBTP.
- `npm run build` → `npm run check`: 0 errors (2 warnings as before).
- Voice gaps on assets/audio/vo.wav (silencedetect −45 dB): n2 end 24.27 → n3 24.93 (0.66 s; montage starts 24.43, so +0.50) → n3 end 26.03 → k3 27.54 (1.51 s) → k3 end 30.10 → CTA 30.40 (0.30 s) → outro 30.50 (0.10 s after the audible onset).
- Montage shots: 24.43–25.43 (1.003 s) · 25.43–26.44 (1.003 s) · 26.44–27.44 (1.003 s) · 14:00 two-shot from 27.44.
- Stills at 100 %: the car through the window and the door at 24.75 / 26.8, the crowd shot 12.6 / 13.5 (the car shows there too, now clean). Cut frames from the MP4: 24.40/24.433, 25.40/25.433/25.467, 26.40/26.433/26.467, 27.40/27.433/27.467, 30.467/30.533: no leftover frames, the k3 bubble opens on the two-shot. Whole film every 0.5 s from the MP4: no empty or frozen sample.

### Not verified
- Nobody listened. The new n3 placement (right after the arrivals cut) and the 1.5 s pause before k3 are unheard. Not watched in motion.

### Weakest shot
- The montage is 3 shots now, so "one by one" reads a little thinner (one client + Faruk). The 25.43 cut goes from the client standing in the door straight to him in the chair (a jump in time, by design). The car is only ever seen small through the window/door (background, ≈200 px wide).

### Edit points
- episodes/dolazim.js `vo` (n3 0.6, k3 1.45), cues k3sh/m/mdoor/mcut, shot() section 6, poseShop (clock, nS, who); `car()` / `street()` (car y 545/560/545).

## Round 8 · ElevenLabs v4 voices (voice subagent, 2026-12-16) → renders/v9.mp4, renders/v9-tg.mp4

> Owner: "build elevenlabs v4 voices for this"

### Changed (only these)
- **Every line re-voiced on ElevenLabs eleven_v4** (the edge stand-ins are no longer used; `assets/vo/` left in place, unused). Tools copied from vrati-reket (read only there): `tools/eleven-v4.mjs` (one call per prompt, never re-requests an existing file, logs to `assets/vo-takes/raw/chars.log`), `tools/v4-pick.mjs` (takes + Whisper words → `assets/vo-takes/<line>.mp3` + `words.json`), new `tools/fix-words.mjs` (hand word starts for the "27." lines). Prompts: `assets/vo-takes/raw/prompts.json`. config.js `voice` = `provider: "files"`, atempo narrator 1.12 / Kenan 1.06 / Faruk 1.08 / Haris·Emir·Dino 1.1 / chorus 1.06 (API speed 1.1), the owner's `voiceEq` on every line, same squeeze.
- **Cast**: Kenan = Ivan · Faruk = Slobodan · Haris = Davor · Emir = Martin · Dino = Marko "Conversational, Detached" · narrator = Dominik. Chorus: 5 real takes (c1 Slobodan lead, c2 Davor, c3 Martin, c4 Marko, c8 Jusuf = the dead-stop "termin") + 3 copies pitch-shifted with ffmpeg (c5 Davor +2 st, c6 Marko −1.5 st, c7 Martin +1.5 st), each at its own level / pan / stagger as before.
- **Tags**: f1 `[relaxed, casual]`, h1 `[casual]`, e1 `[casual, hopeful]`, d1 `[casual]`, k1 `[dry, cool]`, f2 `[relaxed, shrugging] Pa, kad sletim.` (comma keeps "Pa", squeezed), k2 `[flat, deadpan]`, f3 `[casual, unbothered]`, chorus `[hopeful, casual]`, n1/n2 `[light, storytelling]`, n1b `[light] Zakaže se sam.`, n3 `[light, satisfied]`, k3 `[dry, slightly smug]`, cta `[warm, direct]`. No comma before "brate"; numbers as words; "Čeiro".
- **Timing kept to the approved rhythm**: DM voices overlap 0.15 s (gap −0.15, was −0.17); n1b gap 0.3, n2 gap 0.37; k3 gap 1.45 → 1.27 (the v4 n3 is longer, so the 3 montage shots stay ≥ 1.0 s with no extra dead air); to fit the booking flow before Zakazano (the v4 "Otvori Čeiro" is quicker), the phone comes up 0.2 s before "Otvori" (was 0.12) and the icon tap is "Čeiro" − 0.18 (was − 0.15).
- **Build**: in files mode tools/build.mjs now matches a take against `speak` (the spoken words, "dvadeset sedmog") instead of `say` ("27."), so cue words stay spoken words.
- **Glitch fix**: the chorus bubble pop started at scale 0.2 at its tail point, so for 2–3 frames a tiny "Čuvaš mi termin?" sat over the BRKO BARBER sign (v8 13.5 s). Now each bubble shows at 0.85 → 1.0 scale with a 0.05 s fade (episodes/dolazim.js chorus pose). Nothing else in the picture changed.

### Calls
- 19 calls, 774 characters, **0 retries** (log in `.claude/video/elevenlabs-notes.md` and `assets/vo-takes/raw/chars.log`).

### Whisper per line (medium `--free`; large-v3 where doubtful)
| line | heard | verdict |
|---|---|---|
| f1 | large-v3 "Brate, dolazim 27. Čuvaj mi termin." (medium "termine") | ok |
| h1 | "Dolazim 27. brate..." | ok ("brate" trails off quietly) |
| e1 | "Brate, 27. čuvaj!" | ok |
| d1 | "i ja 27." | ok |
| k1 | medium AND large-v3 "Ukoliko." | ok words; **flat, no question lift: ear** |
| f2 | "Pa kad sletim." | ok ("Pa" kept) |
| k2 | "kad slećeš." | ok (flat deadpan as asked) |
| f3 | large-v3 "Zavisi od avio." | ok |
| chorus ×8 | all "Čuvaš mi termin" (Davor take: medium "Čuvajš", large-v3 exact) | ok |
| n1 | "Ovaj put faruk ne piše. Otvori čeiro." | ok |
| n1b | large-v3 **"Zakaže se sam."** (medium "Zakarže") | ok: indicative, not the imperative |
| n2 | medium "stignemo pocjetnik", large-v3 "stigne mu pocijetnik" | **"podsjetnik" doubtful: ear** (likely natural d→t assimilation) |
| n3 | "Svi u svoje vrijeme." | ok |
| k3 | large-v3 "Iz Minhena se zakazuje isto ko iz Komšiluka." | ok |
| cta | large-v3 "Pošalji ovo frizeru kod kojeg ne možeš uhvatiti termin." | ok |

### Built / measured
- v9.mp4: 36.03 s (v8 33.87), −14.0 LUFS, −1.3 dBTP. v9-tg.mp4: 36.03 s, −14.1 LUFS, −1.9 dBTP.
- `npm run build` → `npm run check`: 0 errors (the same 2 dead_stretch warnings).
- Voice gaps on assets/audio/vo.wav (silencedetect −45 dB): f1 → h1 overlap 0.15 s (h1/e1/d1 the same); n1 end 22.65 → n1b 22.99 (0.34 s) → n1b end 23.95 → n2 24.36 (0.40 s); n2 end 26.38 → n3 27.00 (0.62 s; the montage starts 26.51, so n3 is +0.49 s into shot 1) → n3 end 28.33 → k3 29.63 (1.31 s) → k3 end 32.38 → CTA 32.66 (0.28 s) → outro 32.76 (0.10 s after the audible onset); last word ends 35.42 → film end 36.03 (+0.61 s). Dead stop on c8 "termin" (17.47 cue).
- Montage shots 26.514 / 27.521 / 28.527 → 14:00 two-shot 29.534 (1.007 s each).
- Stills at 100 % (snaps/r8, r8b, r8pop): every line start, every booking tap 21.4–24.45, the chorus pops frame by frame (15.535–17.076, no tiny bubble), the montage, k3, outro, end. Cut frames from the MP4 (20.15/20.2, 24.47/24.5, 26.5/26.533, 27.5/27.533, 28.5/28.533, 29.5/29.567, 32.733/32.8): no leftover frames. Whole film every 0.5 s from the MP4: no empty or frozen sample.

### Not verified
- **Nobody listened.** Whisper + LUFS only. To check by ear: k1 "U koliko?" (flat, maybe reads as a statement), n2 "podsjetnik", whether the pitch-shifted chorus copies sound natural, Faruk (Slobodan) vs the chorus lead being the same voice (by design), and the overall Kenan/Faruk energy. Not watched in motion.

### Weakest shot
- The opening split holds ~2.7 s on f1 now (the v4 line is longer than the edge one): Faruk typing, the DM already up. The chorus bubbles still crowd the top near the sign (slots unchanged).

### Edit points
- `assets/vo-takes/raw/prompts.json` (texts/tags; a retry = `node tools/eleven-v4.mjs --retry <id> "<text>"` → `<id>-r.mp3`, then add it to PICK in tools/v4-pick.mjs), `node tools/v4-pick.mjs && node tools/fix-words.mjs`; config.js `voice.tempo`; episodes/dolazim.js `vo` gaps (h1/e1/d1 −0.15, n1b 0.3, n2 0.37, k3 1.27), cues phIn / appIn, the chorus pop (sc / setO in the chorus pose).
