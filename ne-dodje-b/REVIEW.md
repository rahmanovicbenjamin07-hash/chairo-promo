# Ne dođe B · REVIEW

## Round 0 (build, no owner notes yet)
Built from `poziv/` (look, split call, music) with `ne-dodje/` app copy and client screens. Deliverable: `renders/v3.mp4`
(+ `renders/v3-tg.mp4`), 36.1 s. Internal renders: v1 (first), v2 (v07 peek added, v05 caption fix), v3 (Mirza's arm, wider shop art).

What changed during the internal audit:
- v0 snaps: phone peeked at frame bottom (OFF 1420 → 1720); held cape read as an apron (now held open at chest height toward the chair);
  orange bench guy overlapped the chair (bench moved left, armrests narrower); worn cape hid the chair (narrowed, ends at the knees);
  clipper hand sat on Adnan's face (now at the temple, rotated −45°, elbow down); Mirza's phone hidden in his hand (bigger phone).
- v1: v07 had nothing to look at (static lock screen) → phone slides aside, Mirza squints at it and talks, then back up.
  "Pola sata bačeno." caption lingered over the wipe → cut at the wipe.
- v2: Mirza's arm crossed his face reaching to the ear → arm now comes up behind the head; shop art ended at x 930 during the split
  camera move → wall/floor widened.

Measured: `npm run check` 0 errors; mix −14.1 LUFS integrated, −1.1 dBTP; one-frame flash scan over all 1084 frames of v3: none.
NOT heard: the stand-in voices and the mix were measured, not listened to. Lip/arm timing checked on stills only.

Weakest shot: Mirza's phone-to-ear in the split (the arm wraps over the top of his head; reads, but stiff). Second: Kenan's phone is
shown floating over the blurred shop, not in his hand.

Deviations / app-truth gaps:
- v08 is spoken as two lines (v08a/v08b, same words) so "pomjeri" lands on the Pomjeri press and "Adnan" on the second push.
- "Termin pomjeren" body (`Mirza: Fade, sub 12.12. u 17:00`) uses ne-dodje's format; not otherwise defined in the repo.
- No client confirmation screen after Pomjeri (none defined in the repo).
- End-card lines "Stolica puna. / Bez ijednog poziva." are new copy.

Open questions for the owner:
1. End-card lines OK?  2. v06 (the "Chairo" line) without a subtitle OK?  3. 17:00 as the moved time?
4. Stand-in voices (Mirza is Croatian Srećko) — record your own voice for v01–v09?

## Round 1 (owner notes on v3, 2026-12-09)
Owner: "this is shit".
1. Gaps between voice lines must be really minimal: lines nearly end to end.
2. The phone is "so focused… in your face, pushy, not immersive". In poziv the phone is held and simply there. Keep every phone in a character's hand inside the scene (Mirza's hand in the bedroom, Kenan's hand in the shop), the scene sharp and readable around it. No floating phone over a blurred background, no full-frame phone.
3. Moving the booking looks weird because Mirza is lying down. He must be upright when he reads the push and moves it.
Not built (orchestrator recommendations from v3, open): Mirza's stiff phone-to-ear arm in the split; empty floor in the shop framing; no confirmation on Mirza's phone after Pomjeri.

## Round 1 built (2026-12-09) → `renders/v5.mp4` (+ `renders/v5-tg.mp4`), 29.5 s (was 36.1 s)
Internal renders: v4 (all three notes), v5 (Adnan's walk shortened so he sits by "puna").
1. Gaps: each edge-tts file keeps ~0.2–0.3 s of quiet head/tail, so the config gaps are now negative, set from the silence
   measured in assets/audio/vo.wav (−45 dB). Between lines now: one speaker 0.07–0.11 s, speaker change 0.17–0.18 s, CTA 0.11–0.14 s.
   v09 split into v09a "Stolica puna." / v09b "A ti nikoga nisi zvao." (same words; the single TTS line held a 0.93 s pause).
   Mirza's taps no longer wait: the chain runs under v07 ("deset"/"ne mogu") and lands Pomjeri on "pomjeri" (the 0.85 s silent
   tap gap is gone). Every cue still comes from the voice. CTA starts 0.05 s before v09b ends (no beat-snap wait).
   Checked: every line's trim point in its file is ≤ −61 dB (no chopped word); subtitles come from the same word times.
2. Phones held in the scene (poziv's hand rig): Mirza's phone over his shoulder in his right hand (mirrored poziv hand: thumb on
   the right edge, fingers round the left, pyjama sleeve from bottom right), his bedroom sharp in front of him (window, wardrobe,
   chair with his jacket, rug, his knees); a gentle push closer for the app screens (phone ≈ 546 px wide, room around it).
   Kenan's phone over his shoulder in the shop in his left hand (poziv's mustard sleeve), the shop sharp: 08:02 clock, the empty
   chair to the right of the phone. No blur anywhere, no phone floating alone, no rise/drop of a bare phone. Kenan's body is
   hidden while we are his POV; he lowers the phone and we cut to the wide.
3. Mirza upright: lying only for the buzz + reach (0.6 s), then a cut to him sitting on the edge of the bed (feet on the floor,
   messy hair, the phone's back and the back of his right hand at his chest, left hand on his thigh), a gentle push in, then the
   over-the-shoulder phone. No arm over the head in this part.

Measured: `npm run check` 0 errors (1 warning: "a Mirza u deset ne dođe." on screen 1.5 s, its spoken length); mix −14.1 LUFS,
−1.4 dBFS peak; one-frame flash scan over all 884 frames of v5: none. Snapshots in snaps/r1a–r1d.
NOT heard: the mix and the tighter line spacing were measured, not listened to.
Weakest shot: the 0.75 s sitting shot (it reads, but is short; one blink, a slow push). Second: the "Stolica puna." subtitle
appears ~0.3 s after the voice (held until the cut so it never sits on Kenan's phone).

Not built (seen, recommended):
- Mirza's phone-to-ear arm in the night split still wraps over the top of his head (v3 recommendation, still open).
- The two waiting guys are already on the bench at 08:02 in Kenan's POV shot (now visible because the shop is sharp).
- The Kenan portrait on Mirza's booking card renders as a blank face with a dark band (same in v3; screens.js portrait).
- During the Mirza POV the voice of v07 has no face on screen (POV); if wanted, a cut back to him sitting for "Uh, u deset ne mogu…".
- No confirmation on Mirza's phone after Pomjeri; empty floor in the wide shop framing (v3 recommendations, still open).

## Round 2 (owner notes on v5, 2026-12-09)
Owner: "it's better".
1. "Pola sata bačeno." doesn't make sense visually (two clients are waiting, so the time isn't wasted). New v05 line (owner picked): **"Dok se on javi, cijeli dan ti se pomjeri."** Picture: the bench guys look at their watches and get annoyed, the wall clock runs on.
2. Fix Mirza's phone-to-ear arm in the call split (owner: "fix the hand yes").
3. Owner OK'd fixing the open issues: bench guys already there at 08:02 in Kenan's shot; blank Kenan portrait on Mirza's booking card; the ~0.75 s sitting shot; cut back to Mirza's face for "Uh, u deset ne mogu…"; a confirmation on Mirza's phone after Pomjeri (only if the app really has one, otherwise skip and say so).

## Round 2 built (2026-12-09) → `renders/v6.mp4` (+ `renders/v6-tg.mp4`), 30.6 s (was 29.5 s; the new v05 is 1.1 s longer)
No internal re-renders (v6 is the first and only render of this round).
1. v05 is now "Dok se on javi, | cijeli dan ti se pomjeri." (NAR, edge-tts bs-BA-VesnaNeural +5 %, as the other NAR lines). Whisper
   medium (bs) on the file, padded with 1 s of silence, hears it word for word. Two subtitle chunks from its own word times. Picture:
   the split closes and Kenan hangs up; on "on" the curly guy lifts his right wrist (new wristwatch) across his chest and looks down at
   it, brows down; on "javi" the guy in orange takes his phone up to his chest and looks down at it; on "cijeli dan ti se pomjeri" the
   wall clock runs 10:15 → 10:50; on "dan" the curly guy drops his wrist and sighs (shoulders up and down, eyes shut, a small head
   shake); on "ti se" the orange guy lowers the phone and slumps back against the wall, eyes and brows up. The old head-shake is gone.
   Gaps re-measured in vo.wav (−45 dB): v04→v05 0.17 s (speaker change), v05→v06 0.09 s (v06 gap −0.19 → −0.16), v06→v07 0.17 s,
   v07→v08a 0.17 s; the rest unchanged. v05's trim end sits at −91 dB (no chopped word); the wipe starts as "pomjeri" ends
   (e(v05) − 0.3) and the subtitle leaves with it.
2. Night call arm: he lies on his LEFT side facing us (right ear up), so the hand is his RIGHT hand, drawn the same in every frame.
   His arm now rests on the duvet from the start with the phone lying on the duvet by his hand (moved off the nightstand behind his
   head, which forced the over-the-head reach). On "brate" the hand gropes onto the phone, picks it up and swings it up to his up
   ear: shoulder hidden under the duvet (a fold covers where the sleeve goes in), elbow up-left, forearm from the duvet edge, hand
   along the forearm (back of the hand, thumb on the top edge, three fingers curled over the phone's back), the phone lying along the
   side of his head in front of the ear. Nothing crosses his face; no arm over the top of the head. The morning reach (nightstand)
   is unchanged.
3. Kenan's 08:02 over-the-shoulder shot: the bench guys are hidden from next Saturday until the cut to 10:00, where they sit again.
4. Kenan's portrait on the booking card: the render already matched dizajn.html/screens.js exactly; the board's portrait is
   faceless, and at 354 px the beard path read as a dark band. Kept the same portrait (this film's lib/screens.js only) and added
   the dot eyes, brows, nose line and mouth the board allows (memory: "faceless; dot eyes/mouth/brows OK"), beard at 55 % so it
   reads as a short beard.
5. Sitting shot is 1.30 s now (10.97–12.27), the room arriving earlier (wipe 0.3 s before v05's end, buzz/wake on "Čero").
6. New order for v06 tail / v07: sitting wide (1.3 s, push in, head tilts to the phone) → over his shoulder, the push "Termin uskoro"
   with its band (12.27–12.89, during "prije" / "Uh") → his face, sitting on the bed edge, squinting (lids at 38 %, brows down),
   mouth on his own voice, a small press of the hand as he taps the push (12.89–13.62, "u deset ne mo-") → over his shoulder as his
   booking opens. Pomjeri still lands on "pomjeri" (15.03). To fit the face shot without gaps, the tap chain is tighter: booking
   0.50 s before he taps Pomjeri (was 0.55), wheel 0.38 s after (was 0.42), Pomjeri 0.50 s after the flick (was 0.60); the "10:00"
   band on the booking card is shorter (0.32 s).
7. Confirmation after Pomjeri: SKIPPED, the app has none. Checked dizajn.html, Dizajn.dc.html, _template/lib/screens.js, ne-dodje/
   and README §6: the client side only has "Zakazano" (new booking); "Pomjereno 09:12 Adnan · 15:30 → 16:00" exists only in the
   salon-side activity feed. The barber's "Termin pomjeren" push (already in the film) is the move's confirmation.

Measured: `npm run check` 0 errors (3 subtitle-length warnings, each line on screen its spoken length: "a Mirza u deset ne dođe.",
"Dok se on javi,", "cijeli dan ti se pomjeri."); mix −14.1 LUFS, −1.4 dBFS peak; one-frame flash scan over all 918 frames: none;
the four new cuts checked frame by frame (no leftover frames); whole film checked at 0.5 s steps. Snapshots: snaps/r2a, snaps/r2b.
NOT heard: the new line in the mix and the tighter v05→v06 seam were measured, not listened to. Lip/arm timing checked on stills.
Weakest shot: the push read over his shoulder is now 0.62 s (was 1.4 s) to make room for the face shot; second, the orange guy's
"lean back" is a 4° tip + eyes up (flat front view), it reads more as a slump than a lean.

Not built (seen, recommended):
- The push POV could get more time only by giving up the separate face shot or by tapping faster; an option is to show the push
  arriving while he sits (the phone back lights + buzzes in the sitting shot) and keep the POV only for the taps.
- The wide shop framing still has a large empty floor (v3 recommendation, still open).
- The home-card fade-in leaves the phone screen black for ~2 frames at the cut back over his shoulder (13.62; same in v5).

## Round 3 (owner notes on v6, 2026-12-09)
1. The wristwatch on the curly bench guy's arm is vertical; it must sit across the wrist like a real watch (strap round the wrist, face on top).
2. ~00:18: when Adnan appears the door opens but he doesn't come from it. He must walk in through the door normally (from the doorway into the shop, then to the chair).
3. The lying-in-bed shot (morning wake, ~0.3 s) flickers ("causing me epilepsy"). Make it longer on screen (or remove the flicker), no shot that short.
4. Line change v06: "Sad mu Chairo sam javi, dva sata prije." → **"Sad mu Chairo sam piše, dva sata prije."**

## Round 3 built (2026-12-09) → `renders/v7.mp4` (+ `renders/v7-tg.mp4`), 30.6 s (unchanged)
No internal re-renders (v7 is the only render of this round; the walk, the watch and the clipper path were iterated on snapshots
snaps/r3a–r3e).
1. Wristwatch: the strap now wraps ACROSS the wrist (a band as wide as the sleeve, darker where it turns under), the group aligned
   with the forearm in every frame of the check-the-watch move (and on his lap); the face (steel bezel, crown, hands) slides to the
   top edge of the wrist and is foreshortened while he raises it to read it.
2. Adnan comes in through the door: the door is wider (frame x 0–250, opening 10–236) and hinged on the right (the open leaf folds
   behind the bench); the curly guy sits 23 px further right (G1X 285) so the doorway left of him is clear. As we cut to the wide
   (17.41) the leaf swings open; Adnan is in the doorway walking toward us (a doorway copy clipped to the opening and drawn under
   the leaf and the bench guys: the frame, the leaf and the curly guy are in front of him), steps through at 18.01 (the shop copy
   takes over at the identical pose while he is fully inside the opening and clear of the curly guy: no pop), then walks across to
   the chair with planted feet (4 steps, legs swing from the hip middle as a stride, the hips dip on the stance leg, arms swing a
   little), grows 0.58 → 0.9 as he comes forward, and sits at 19.11. To make room, Kenan lowers the phone 0.24 s earlier (out =
   max(e(v08b) − 0.35, stripeN + 0.45)). He can NOT be seated by "puna" (17.98) without sliding or adding time: he sits on
   "nisi zvao" (the door → chair walk alone needs ~1.1 s at a walking pace); cape 19.26, clippers 19.71 (before the CTA 20.08).
3. Morning: the lying shot is now 1.02 s after the wipe lands (1.47 s with the wipe): buzz/light on the nightstand, he wakes,
   reaches, picks the phone up and his head comes off the pillow (starting to get up), cut on that action over his shoulder.
   Whole film checked for short shots (ffmpeg scene cuts): the round-2 sitting wide (1.3 s) + push POV (0.62 s) + face (0.73 s)
   were two shots under 1 s; now: lying 1.02 → over the shoulder, the push 1.13 → sitting on the bed edge, medium shot with his
   face (v07, taps the push) 1.03 → over the shoulder, the booking + Pomjeri 1.63 → Kenan POV 2.13 → wide 2.65 → CTA. No shot
   under ~1 s remains. The sitting wide before the push is gone; the medium sitting shot after it shows him upright on the bed
   edge AND his face for "Uh, u deset ne mogu…". The push now reads 1.1 s (was 0.62 s).
4. v06 is "Sad mu Chairo sam piše, dva sata prije." (Vesna +5 %, "Čero"); Whisper medium (bs) hears every word ("Čerosam" run
   together). Seams (vo.wav, −45 dB): v05→v06 0.09 s, v06→v07 0.15 s; the later lines shift +0.04 s; all line edges sit in silence
   (no chopped word). The "Termin uskoro" push still lands at 10.47 with the line's start. v06 has no subtitle (app talks);
   v09a/v09b subtitles re-derived from the word times (v09a appears 0.06 s after the voice, at the cut).
Glitch fixed on the way (same in v6): Kenan's clippers passed across Adnan's mouth/nose on their way to the temple (~0.2 s); the
arm now goes round under his chin.

Measured: `npm run check` 0 errors (warnings: GSAP "#…-mo not found" for faces without mouths, the 2 v05 subtitle-length lines,
negative z-index of the stripe, pivot/overflow notes on hidden layers — all pre-existing); mix −14.3 LUFS integrated, −1.4 dBTP;
one-frame flash scan over all 918 frames: none; frames around every cut checked (no leftovers); whole film at 0.5 s steps.
NOT heard: the new v06 take in the mix was transcribed and measured, not listened to. Walk/watch checked on stills only.
Weakest shot: Adnan's walk — a front-facing figure crossing the shop sideways reads as a stride but is still a flat-rig walk; he
is small in the doorway (0.46–0.58 vs 0.82 for the bench guys) because the door is overlapped by the bench.

Not built (seen, recommended):
- Adnan seated by "puna": only possible by adding ~1 s before v09b or cutting to the wide earlier (Kenan's POV is 2.1 s now).
- The home-card fade-in leaves the phone screen dark for ~2 frames at the cut back over his shoulder (13.66; same since v5).
- Wide shop framing still has a large empty floor; the morning bed rig's arm comes from behind the pillow (both pre-existing).

## Round 4 (owner notes on v7, 2026-12-09)
1. v04 Mirza's answer → **"Joj, bruda… zaboravio."** (v03 "Mirza, gdje si, brate?" stays).
2. Adnan's entrance: don't scale him small in the doorway. He keeps his normal size and walks in from the left, appearing from behind the wall/door frame, then to the chair.
3. Owner wants the ElevenLabs lines (prompts per line) to make the real voice takes: `ne-dodje-b/TTS-PROMPTS.md`.

## Round 4 built (2026-12-09) → `renders/v8.mp4` (+ `renders/v8-tg.mp4`), 31.1 s (was 30.6 s; v04 is 0.46 s longer)
No internal re-renders (v8 is the only render of this round; the walk was set on snapshots snaps/r4a–r4c). Note 3 (TTS-PROMPTS.md)
is the orchestrator's, not built here.
1. v04 is "Joj, bruda… zaboravio." (MIRZA stand-in, edge-tts hr-HR-SreckoNeural +4 %, as before), subtitle "Joj, bruda, zaboravio."
   (6.16–8.12). Whisper medium (bs, line padded with 1 s) hears "Joj, bruda, zaboravio." word for word. Gaps in config.js
   unchanged; seams in vo.wav (−45 dB): v03→v04 0.18 s, v04→v05 0.16 s (speaker changes), the rest as in v7; inside the line the
   "Joj," pause is 0.15 s and the "bruda…" pause 0.12 s (the TTS barely pauses on the "…"). Both v04 edges sit in silence (no
   chopped word). Everything after v04 moves +0.46 s (all cues come from the voice); shot lengths unchanged.
2. Adnan's entrance: no doorway copy and no scale ramp any more. He is ONE figure at his shop size (0.9) the whole time, drawn in
   front of the shop and clipped at the left door jamb (now 34 px wide, x 0–34, drawn over the leaf so it reads as the wall edge;
   clip #ad-enter = x > 34). As we cut to the wide (17.87) the leaf swings open; he is already walking, hidden behind the jamb,
   and steps out from behind it from ~18.04 (fully out ~18.4), in front of the open doorway, so he reads as coming in through the
   door from the left; the leaf swings shut behind him (18.82). He walks across to the chair in 5 steps at a constant pace that
   slows to a stop over the last 40 % (feet planted: the stance foot is fixed, legs are solved from it; max leg angle 18°, no
   clamping, so no sliding), sits at 19.57 (was 19.11), cape 19.72, clippers 20.17 (CTA 20.54). The round-3 door/bench changes
   are kept (wider door, curly guy at 285): reverting would not look clearly better, and the open door behind him sells the entrance.

Measured: `npm run check` 0 errors (warnings all pre-existing: GSAP "#…-mo not found", 3 v02/v05 subtitle-length lines, safe-zone
notes, negative z-index, pivot notes); mix −14.1 LUFS integrated; one-frame flash scan over all 934 frames: none; scene cuts at
11.97 / 13.10 / 14.13 / 15.73 / 17.87 / 20.6 (no shot under 1 s); the entrance checked frame by frame from the render (frames
535–550: hidden on the cut frame, clean edge at the jamb, one copy only).
NOT heard: the new v04 take in the mix was transcribed and measured, not listened to. The walk was checked on stills only.
Weakest shot: the walk is still a front-facing flat rig moving sideways (brisk: 0.34 s a step); second, Adnan walks into
Kenan's held-open cape for the last steps (he is partly behind it before he sits; same as v7).

Not built (seen, recommended):
- The "…" in "Joj, bruda… zaboravio." is only a 0.12 s pause in the stand-in; the real take can hold it longer (the line then grows).
- The home-card fade-in leaves the phone screen dark for ~2 frames at the cut back over his shoulder (14.11; same since v5); in the
  14.3 s still the booking card below Kenan's portrait is still empty (fading in).
- Wide shop framing still has a large empty floor; the morning bed rig's arm comes from behind the pillow (both pre-existing).

## Round 5: real voice (2026-12-09) → `renders/v9.mp4` (+ `renders/v9-tg.mp4`), 36.7 s (was 31.1 s)
Scope: voice swap + the re-timing it forces only. No picture edits: every cue already comes from the voice, so the shots
re-time themselves (no rule in config.cues changed; only the vo gaps, the v01/v02 split and cta.askGap).
- Voice: the owner's ElevenLabs v3 takes, one file per line (`snimak/tts/`), no tempo. v01 + v02 = one take split at its silence
  (file 1.62 s, −120 dB); the hook voice starts on frame 0 (0.005 s). Per-line lengths in NARACIJA.md. The real takes are slower
  than the stand-ins: +5.6 s in all, mostly v04 (3.78 s vs 2.01: a drawn-out "Joooj, bruuuda…"), v02 (+0.76, drawn "gužva…") and
  v07 (+0.55). The split screen now runs 5.95 s (was 3.97).
- Words: no ElevenLabs key in this checkout (no .env), so no Scribe. Whisper medium (`--free`) word times were off by up to 0.5 s
  (e.g. "Subota" 1.97 vs 1.78 in the file, "pomjeri" in v05 1.98 vs 2.32); large-v3 on padded files was worse after its first word.
  Every `snimak/tts/<id>.json` is hand-set from a spectrogram (`showspectrumpic`) + 10 ms RMS segments; originals kept as
  `.whisper.json` / `.whisper-large.json`.
- Cues checked against the voice: Pomjeri tap 20.21 = "pomjeri" (v08a); "Termin uskoro" buzz 14.26, v06 starts 14.13 (the wipe lands
  14.26); "Novi termin" on "odmah" 21.54; Adnan's entrance is still tied to the cut to the wide (0.05 s before "Stolica"), sits
  24.58 = just after "puna." ends (in v8 he sat 0.5 s after it, near "nisi"; the walk is a fixed 1.7 s and v09a→v09b is now tight).
- Subtitle sync (caption in vs voice onset in assets/audio/vo.wav): Subota −0.13, a Mirza −0.06, v03 −0.14, v04 −0.12, Dok −0.12,
  cijeli −0.02/−0.06, Stolica −0.13, A ti −0.13 s (caption leads, never late).
- Chopped words: every line edge is trimmed at −50 dBFS (+ head/tail); the v01|v02 split sits in −120 dB silence. None.

Measured: `npm run check` 0 errors (warnings all pre-existing kinds; the v02 subtitle-length warning is gone, the two v05 ones stay);
mix −14.1 LUFS, −1.4 dBFS peak; one-frame flash scan over all 1101 frames: none; scene cuts 15.30 / 17.10 / 18.83 / 20.43 / 22.90 /
26.33, shortest shot 1.02 s (the lying shot, as in v8); snapshots snaps/r5a at every moved beat.
NOT heard: nothing was listened to. Takes were transcribed (two Whisper models) and measured; delivery (drag, emotion, stress) not judged by ear.

Takes to listen to / maybe regenerate:
- v09a: both Whisper models hear **"Štolica"** (also on the word alone), and its hiss is lower (3–6.5 kHz) than the other takes' "s":
  likely a š-like "S". Regenerate if it sounds wrong.
- v04 (3.78 s after trimming): "Joj" 0.7 s + "bruda…" 1.6 s + "zaboravio" 1.0 s; the trims cannot shorten it (pauses inside are only
  0.14 / 0.19 s). It probably drags; a faster take (or `tempo` on that line) would give back ~1.5 s.
- v07: "Uh" runs straight into "u deset" (heard "Udeset").

Not built (recommendations):
- Length 36.7 s: poziv ran its v3 takes ×1.1–1.12 (`voice.tempo`); ×1.1 on nar/mirza would bring this to ~33.5 s.
- Pre-existing: booking screen still dark at the cut back over his shoulder (18.83), wide shop empty floor, bed rig arm.

## Round 6 (owner notes on v9, 2026-12-09)
1. Speed every voice up ×1.1 (narrator, Mirza AND Kenan).
2. New v09a take ("Stolica puna.", the old "Štolica" take kept as `snimak/tts/v09a.old.mp3`).
3. End CTA: the glass-blur CTA over the continuing scene, as in preko-puta / out-partying (`lib/cta.js` `quick` + `glass`), instead of the dark full-screen CTA.
4. Add a scarcity label to the CTA: "27 mjesta" ticking down (stagger) to 24.

## Round 6 built (2026-12-09) → `renders/v10.mp4` (+ `renders/v10-tg.mp4`), 29.9 s (was 36.7 s)
One internal render of the first cut (seams too wide after the tempo change) was set aside and never delivered; v10 is the only kept render.
1. **Voice ×1.1**, every line (narrator, Mirza, Kenan) and the shared CTA takes (`voice.tempo: 1.1` in config.js; this build.mjs
   already had poziv's tempo code, nothing to port). Pitch kept (atempo). The hand-set `snimak/tts/<id>.json` stay on each take's clock;
   build.mjs divides them by the tempo, so the cues and subtitles follow (no double scaling). Gaps re-set so the seams stay minimal
   (vo.wav, −45 dB): one speaker 0.08–0.10 s, speaker change 0.16 s (v03→v04 had grown to 0.34 s, v02→v03 0.23 s before the re-set).
   Story part 23.6 s (was 26.3 s).
2. **v09a new take** verified: Whisper medium and large-v3 (padded 1 s) both hear "Stolica puna."; the first fricative's energy sits
   at 8–11 kHz (spectral centroid 8.0–10.5 kHz), the old take's at 3.3–5.5 kHz (š-like). Words hand-set from the spectrogram
   (Stolica 0.045–0.74, puna. 0.93–1.36). The old take and its jsons were renamed `v09a.old.*`. The new take's Whisper outputs are
   `v09a.whisper*.json`.
3. **Glass CTA over the continuing scene** (lib/cta.js: ported preko-puta's `quick` + `glass`, plus an ask line and the count label).
   At 23.36 (0.25 s before "zvao." ends) the glass comes down over 0.3 s (dark 0.5, blur 14 px) and the camera eases from the push-in
   back to the opening wide (0.9 s). Behind it Kenan keeps cutting Adnan (clipper jitter + clipper and shop sound to the end), the bench
   guys breathe (2.6 px, 3.1 s / 3.6 s, out of phase) and blink. The chair and "Chairo" are typed from 23.44. At 23.66 one block appears
   with no stagger: "Hoćeš li je za svoj salon?" / Napiši / FRIZER / u komentar / "i dobij aplikaciju besplatno" chip / count label /
   chairo.app. It holds to the end (29.84). The CTA voice: ask 23.66, line 25.16–28.64, then a 1.2 s hold. There is no logo close
   (preko-puta has none). The old dark CTA, the typing keys, the pop and the chime are gone. The v09b subtitle is gone as the glass
   starts, so no blurred caption shows behind it.
4. **"Još 27 mjesta"** is a pill with a gold outline and the number in gold, at y 1282 under the chip. It uses Plus Jakarta Sans 44/800,
   matching the chip, and is centred. The units digit is a strip (7 6 5 4) inside a fixed-width cell (0.64 em, plus tabular-nums), so
   the label never changes width. It rolls up one cell per step (0.3 s, power3.inOut) at 24.41, 24.83 and 25.25 (0.42 s apart), then
   holds on 24. The gold dot pulses once per step. Each step has one soft tick (tick.wav at 0.3).
Glitch fixed on the way: the v03 subtitle on the split seam came 0.19 s after Kenan's voice (capV03 waits for the split). The split
now starts 0.5 s before v03 (was 0.3 s; the dial starts at the same moment). The v09a subtitle now comes in on the cut (voice 0.02 s
before it; was 0.05 s after).

Measured: `npm run check` 0 errors. The warnings are the known kinds, plus two new benign ones: contrast and "escaped_container" on
the hidden cells of the digit strip. Mix −14.1 LUFS, −1.4 dBTP (tg copy −14.1 LUFS, −1.5 dBFS peak). The one-frame flash scan over
all 896 frames found none.
Scene cuts: 13.73 / 15.23 / 16.67 / 18.30 / 20.60. The shortest shot is the lying shot, 1.02 s after the wipe lands, as before.
Subtitle in vs voice onset in vo.wav (the shown time, after film.js clamps): Subota +0.04, a Mirza +0.03, v03 +0.01, v04 +0.16,
Dok +0.14, cijeli +0.09, Stolica −0.02 (under one frame), A ti +0.15. Positive means the caption leads.
Chopped words: every line is trimmed at −50 dBFS plus head and tail; overlaps from negative gaps are only quiet edges; the v01|v02
split is in −120 dB silence. None.
The whole render was checked at 0.5 s steps, plus snapshots snaps/r6a–r6c of the CTA and its count label (zoomed). The CTA is
readable at 720p.
NOT heard: nothing was listened to, including the ×1.1 delivery, the new v09a in the mix and the tick level under the CTA voice.
Weakest part: the CTA holds about 6 s on one still block, with only the blurred shop moving behind it. A viewer who doesn't read
FRIZER in the first 2 s gets nothing new.

Not built (seen, recommended):
- The booking screen still shows dark at the cut back over his shoulder (16.67; pre-existing). The wide shop floor is still empty and
  large under the CTA (bottom third of the frame).
- The subtitle-length warnings ("a Mirza…", "Dok se on javi,", "cijeli dan…") come from the faster voice and are tied to the voice.
- The ask is both spoken and written above "Napiši". If the block reads crowded, the written ask could go, as in preko-puta.

## Round 7 (owner notes on v10, 2026-12-09)
Owner on the CTA: "you see now how much shit is here, it's too much".
1. CTA too busy: Chairo logo on top + chairo.app at the bottom + 2 pills + big texts competing. Make it ONE simple instruction so the decision is easy: tell them what to do (Napiši FRIZER u komentar), the offer in plain words, simple website link at the bottom OK. No logo on top, no pills.
2. Countdown: the rounded pill with a bullet dot reads as an "AI buzzword pill" → change it (plain, nicer). The number flickers; it must start ticking towards the end, as the woman finishes talking; when it lands on 24 it jumps (layout/position jump) → fix.
3. Ghost frame near 00:17: one frame shows the phone in its full position, then it animates in from 0. Remove.
4. 00:19 scene change is too fast/hard: make it a smooth slide/transition like earlier ones. Same at 00:21.

## Round 7 built (2026-12-09) → `renders/v11.mp4` (+ `renders/v11-tg.mp4`), 29.87 s (same length as v10)
Interim renders of v11 were replaced during the round (never delivered); v11 is the only kept render.
1. **CTA simplified** (lib/cta.js quick mode, config.js `cta`): one centred column, no stagger (0.3 s fade + 24 px rise at 23.66),
   three levels: "Napiši" (80/700) / **FRIZER** (232/800, the same brown 3D shadow) / "u komentar" (80/700) · "i dobij aplikaciju
   besplatno" and under it "još 27 mjesta" (56/600 cream, the number 800 in gold) · "chairo.app" (38/600, 72 % cream). Block top 530
   (FRIZER centre ~740, the whole block 530–1245). Removed: the chair + typed "Chairo", the written ask (the voice says it), the yellow
   chip, the outlined pill with its dot. Glass, the shop behind it and the CTA voice/timing unchanged. Readable at 720p (checked on a
   405×720 scale).
2. **Counter**: holds 27 while she talks; steps at 27.84 / 28.22 / 28.60 (from "besplatno" in the CTA line, 0.38 s apart; her line ends
   28.64), one soft tick per step (tick.wav 0.3), then holds 24 for 1.0 s to the end.
   - Flicker cause (v10): the units digit was a strip rolled inside a clipped 1.2 em window in 0.3 s power3.inOut, so the fast middle of
     each roll showed half-cut glyphs for 1–2 frames (and the steps started at 24.4 s, under the ask). Now each digit is its own span in one
     fixed 36 px cell; per step the old one goes off and the new one comes on in the same frame (never two digits, never a faint or empty
     cell, no clipping) and settles 12 px down into place over 0.22 s.
   - 24 "jump" cause: the strip rested at fractional pixel offsets (−75 % of 4 × 52.8 px) and GSAP's force3D "auto" promoted it to a GPU
     layer during each roll and dropped it at the end, so the digits re-rasterised and shifted when a roll stopped (visible as 26/25/24
     sitting at slightly different heights). Now: whole-pixel rest (y 0), force3D off, every line box a fixed px height + line-height
     (no baseline drift), tabular numerals.
   - Also fixed on the way: the label first took a 1080-wide grey box from notif.js's global `.cn` class (renamed to `.ccn*`).
   Measured from the render, frame by frame 820–895: exactly one units digit in every frame at full saturation; at rest it sits at the same
   rows (y 24–63/64 of the crop) for 7, 6, 5, 4; "još" and "mjesta" bounding boxes identical in every frame (no shift).
3. **Ghost frame 16.67**: the cut frame back over Mirza's shoulder (mPov2) still showed his lock screen + push for one frame, because the
   lock slid out and the booking faded in only from c.home (16.70), with ~3 dark frames after it. Now the lock screen is hidden while we
   are on his face (mPov2 − 0.1) and the booking's rise starts 0.08 s before the cut, so the first frame over his shoulder is already part
   of the same rise (header partly in, card coming): checked frames 497–506.
4. **Hard cuts 18.28 / 20.57 → wipes**: a full-frame panel (sage into Kenan's shop, a warm light band into the wide) sweeps right → left
   in one power2.inOut move of 0.5 s centred on each cut; the shot changes under it (`c.slideD`, film.js "r7: wipes"); a soft whoosh on
   each (peak on the cut). Voice and all cues unchanged except "Termin pomjeren" (banA) now lands as the wipe clears (+0.3 s after the
   switch, was +0.12) and "Novi termin" 19.36 (was 19.32). Shots stay ≥ 1 s (Mirza POV 1.6 s, Kenan 2.3 s).
   - Tried first and dropped: a true push slide (outgoing shot frozen as a DOM copy, pushed out while the live shot pushed in). It needs
     a build-time seek of the timeline, and the HyperFrames render then lost Mirza's morning room 12.3–13.7 s (shop showed instead),
     though every Puppeteer test with the HF runtime showed it correctly. Cause not found.

Measured: `npm run check` 0 errors (warnings: the known kinds, plus line_unread on the single counter digits, which is by design);
mix −14.1 LUFS, −1.5 dBFS peak (tg copy); one-frame flash scan over all 896 frames: none; remaining hard cuts 13.73 / 15.23 / 16.67
(Mirza's shots, not in this round); wipes checked frame by frame (540–557, 609–626): at most 2 frames fully covered by the panel;
the morning wipe (12.26–12.71) checked after the dropped push-slide attempt (frames 370–385, room present). Snapshots: snaps/r7 (ghost
frames, both switch frames, CTA in, ticks, end), snaps/r7-count (counter zoom).
NOT heard: the new whooshes at the two wipes and the ticks under the end of her line were placed, not listened to.
Weakest part: the wipes are a solid colour band, not the shot itself sliding (the morning wipe slides the room); 2 frames are fully
panel. Second: the CTA still holds 6 s on one block; the only late change is the counter.

Not built (seen, recommended):
- A real push slide for 18.28 / 20.57 needs a second phone rig (Kenan's own #rig copy with his lock screen + pushes) instead of a DOM
  freeze; then both shots can be live during the slide.
- The three cuts inside Mirza's morning (13.73, 15.23, 16.67) are still hard cuts; same treatment if the owner wants it there.
- Large empty floor under the CTA block (bottom third), as before.

## Round 8 (owner note on v11, 2026-12-09)
1. "još 27 mjesta" is too big: make the whole label smaller, a subtext that does not compete (number included).

### Round 8 built (orchestrator)
Counter label shrunk in lib/cta.js: 56→36 px, height 72→46, digit cell 36→23 px, settle 12→8 px, words at 62 % cream, number gold 700, 14 px gap under the offer. Checked frame by frame 27.7–28.9 s: one full digit per frame, no shift. Render v12.mp4 + v12-tg.mp4. Not listened to.
