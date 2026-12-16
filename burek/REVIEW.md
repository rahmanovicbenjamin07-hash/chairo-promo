# Chairo — "Burek od 9" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 5 · 2026-12-15 · renders/v5.mp4 (+ v5-final.mp4)

**Your notes (on v4, verbatim):**
"stomach growl should be louder its barely noticable, and u can generate voices its ok now"

**Built (only these):**
1. **Growl louder.** New `assets/sfx/dl/growl-loud.wav` = growl.wav driven into tanh saturation + a 300/600 Hz boost (the original was
   almost all < 150 Hz, which a phone speaker barely plays), at vol 1.3 (was 0.5), cut with a 0.12 s fade at mama's lean, and the music
   now ducks under it as under a voice line (new 7th sfx item `duck` in tools/build.mjs).
   Measured on the final (growl window = the 0.84 s between "Jesam, mama." and "Šta to reži?"):

   | | v4 | v5 |
   |---|---|---|
   | growl window, full band | −23.2 LUFS | −13.1 LUFS |
   | voice either side ("Jesam, mama." / "Šta to reži?") | −12.5 / −13.1 | −13.6 / −13.7 |
   | growl above 250 Hz (phone-speaker estimate) | ≈ −30.6 (v5 mix w/ old file) | −20.9 (voice −14.9 / −15.0) |
   | growl sample peak | −10.9 dBFS | −3.3 dBFS (no clipping) |
2. **ElevenLabs on every role** (eleven_v4, bs, mp3_44100_128, stability 0.3, similarity 0.75, API speed 1.1; ONE take per line;
   `tools/eleven-r5.mjs`, texts in `assets/vo-takes/raw/prompts.json`, pick + words `tools/pick-r5.mjs`). Edge-tts is gone from the
   film. Build: voice.provider "files", voice.tempo 1.1 (atempo), the owner's voiceEq on every line (ported into the files path of
   build.mjs), squeeze thr −40 (k07 whisper −50; k11 keeps its 0.24 s beat). k01 is cut inside "taman" (line.to 3.13 s in the take)
   under the door bell + Mirza (−0.12 s overlap kept). The CTA is two calls: k13 + k13b.

   | role | voice | lines |
   |---|---|---|
   | Kenan (narration + CTA) | Ivan `jJ1MUnCKtrOI23TlUUHc` | k01–k06, k07, k7b, k08, k09, k9b, k10–k13b |
   | Mirza | Martin `CgDf4YS1Sotf0h6n2vtV` | m01 |
   | Dino | Slobodan `adxhr4Ei7ASJ3Cz7fxwX` | b01 |
   | Senad | Dominik `5yVJCbHWDunWzfyT4PLW` | s01 |
   | Mama | Sara `4vkn1E85GfXGoH86xgU7` | ma1, ma2 |

   Text sent (tags + spoken text): k01 `[cheerful] Devet sati topao burek prvi zalogaj i taman` · m01 `[casual] Brate jesi slobodan?` ·
   k02 `[matter-of-fact] Burek ide na policu. Pet minuta.` · k03 `[deadpan] U jedanaest se ohladio.` · b01 `[cheeky] Eh ja sam sljedeći!` ·
   k04 `[deadpan] U jedan sletila muha.` · k05 `[deadpan] U tri muha dovela jarana.` · k06 `[dramatic] U pet uđe golub.` ·
   k07 `[whispering, pleading] Nemoj brate.` · k7b `[annoyed] Pa sad i mama!` (retry) · ma1 `[warm, curious] Sine, jesi jeo?` (retry) ·
   k08 `[quick, casual] Jesam mama.` · ma2 `[suspicious] Šta to reži?` · k09 `[indignant] A Senad mi u salon došo sa sendvičem.` ·
   k9b `[mischievous, guilty] Vaj šta bih mu sad radio.` · s01 `[nervous] Brate što me tako gledaš?` ·
   k10 `[firm] Od sutra se zakazuju sami u Čeiru.` (retry) · k11 `[happy] Prije telefon. Sad burek.` · k12 `[dismissive] Zakaži se.` ·
   k13 `[energetic, cheeky] Pošalji ovo svom frizeru.` · k13b `[energetic] A ti napiši kad je tvoj frizer zadnji put jeo?`

   **Characters:** 754 (21 first takes) + 96 (3 retries: k7b, ma1, k10) = **850**. Checked with free Whisper medium; the 7 doubtful
   lines re-checked with Whisper large-v3 + parakeet; retried only where all three misheard the same word. All calls logged in
   `.claude/video/elevenlabs-notes.md`.

**New times (from the takes; every cue re-derived, pictures follow):** k01 0.00–2.67 · m01 2.55 · k02 3.78 · k03 5.79 · b01 7.41 ·
k04 8.97 · k05 10.69 · k06 12.48 · k07 14.46 · k7b 17.08 · ma1 18.42 · k08 19.91 · growl 20.82 · ma2 21.73 · k09 22.98 · k9b 25.37 ·
s01 (snap) 27.68 · k10 29.59 (push 30.59) · k11 31.84 · k12 33.99 · CTA 35.00 · k13b 36.80–39.31. **Length 39.93 s** (v4 34.20: the
v4 takes are slower than edge +12 %, even at speed 1.1 × atempo 1.1).

**Measured:** `npm run check` 0 errors · final −14.1 LUFS, true peak −1.6 dBTP · silencedetect (−45 dB, 0.5 s): none · freezedetect:
only inside the glass CTA (35.5–39.9, the blurred last shot, as designed) · sweep every 0.5 s `snaps/sweep-v5/sheet1–4.jpg`, key
moments `snaps/v5-check/` (bench stand-up on b01, growl squiggles, fantasy over k9b, snap on s01, push on k10, point on k12: all on
their words) · Whisper medium on the final, line by line: every line word-correct (modulo spacing: "Ujedan", "Ne moj") EXCEPT k7b
(heard "… mama", no "Pa sad") and k13 ("Pošal je").

**NOT heard / not verified by ear:** nothing was listened to. Emotion of the tags (pleading whisper on k07, guilty daydream on k9b,
suspicious mama on ma2) is unverified; whether the saturated growl reads as a stomach (not a buzz) on a phone; the k01 cut inside
"taman" (should sound like "…i ta-").

**Weak spots:**
- **k7b "Pa sad i mama."**: both takes lose "Pa" (breathy onset); it probably sounds like "(p)sss-ad i mama". The one retry is used;
  recommend one more paid call with `E pa sad i mama.` or untagged `Pa sad i mama.` if the owner hears it too.
- Length 39.9 s (+5.7 s); the CTA hold is now ~4.9 s of static glass.
- k13 "Pošalji" ambiguous to transcribers (3 different mishears).

**Weakest moment:** 17.1–18.4, k7b without its "Pa".

## Round 4 · 2026-12-14 · renders/v4.mp4 (+ v4-final.mp4)

**Your notes (on v3, verbatim):**
"00:12 when bird gets in, he doesnt get in through door but just appears from right even though door had opened
00:29 his mouth looks weird when he chews i dont know i dont like the line for teeth you left on his upper lip"

**Built (only these; all in `lib/burek2d.js`, no config / voice / timing change):**
1. 10.90–12.05, the pigeon comes in THROUGH the door. In v3 it popped in at 11.20 at x 470 (right of the opening, the leaf hinged
   there) while the door wobbled open/shut (|sin|). Now the door opens once (10.90 → 11.20, to 95 %, no bounce) and the pigeon is
   revealed by the opening leaf, standing in the doorway (feet on the threshold); its layer is clipped to the open part of the door
   (same method as Mirza in v3, clip edge matched to the leaf's rounded scale) until it is out in front of the door plane. It walks
   out from 11.10 diagonally (doorway [432, 550] → [340, 600]) and from there everything is v3: same end point, take-off at 11.70,
   shelf at 12.25, grab at 13.60. The door closes once behind it (11.70 → 12.05, mostly inside the whip). The flies got their own
   layer (same depth, same order) so the doorway clip does not touch them. Size unchanged.
2. 28.04–29.29, Kenan's chew: the white "teeth line" was his grin mouth (mood happy, mG with teeth) showing through the gap between
   the two puffed cheeks. The cheek group now has a skin bridge between the cheeks (covers the gap), and on the real bite the open
   brown oval is replaced by a plain closed lip line that shifts sideways / squashes with the chew. Same element in the fantasy
   chomp (22.10–23.13): the same teeth sliver showed there between the huge cheeks; the bridge removes it too; the fantasy keeps
   its stuffed open mouth + paper corner. The opening (0:00–2:00) grin is not the cheek element and is untouched.

**Measured:** length 34.20 s (same as v3) · −14.0 LUFS · true peak −1.5 dBTP · `npm run check` 0 errors. Frame diff v4-final vs
v3-final, every frame at 30 fps (pixels > 24/255 at 270×480): changes only in 10.93–12.03 (door + pigeon), 22.10–23.13 (fantasy
mouth gap, ≤ 49 px of 129 600), 28.07–29.27 (the chew). Everywhere else ≤ 0.24 mean luma difference (encoder noise). Frame-by-frame
sheets from the render: `snaps/v4-final/pigeon-30fps.jpg` (10.90–12.07), `snaps/v4-final/chew-30fps.jpg` (28.0–29.3), 100 % crops
`door-100.png`, `chew-100.png`; stills `snaps/v4-pigeon/`, `snaps/v4-check/` (chew-sheet, fan-sheet).

**Not verified:** nothing listened to (audio untouched; the flap at 11.20 now lands when the pigeon is already visible in the doorway).

**Known weak spots:**
- The pigeon is still small in the wide door shot (~120 px) and its walk ends half behind the bench end (v3 end point kept).
- One or two frames at 27.99–28.04 still show the open grin with teeth as the burek touches his mouth (the bite itself, before the
  cheeks puff); not the chew line, left as is.

**Weakest shot:** 10.9–11.7, the pigeon's entrance: correct now (through the door), but a small bird in a wide shot.

## Round 3 · 2026-12-14 · renders/v3.mp4 (+ v3-final.mp4)

**Your notes (on v2, verbatim):**
"at 00:03 door is glitching while this dude pops out
00:12 the bird aint even noticeable its under the floor, it should be on top of floor
at 00:22 we have moving thats a bit off at 00:21 when we go on our barber just change scene in bg, make him jump on the guys sandwhich with the voiceover like we have, just scene transform instead of the zooming and panning here then you can transition out as is right now
00:29 again bird behind laminate floor"

**Built (only these; all in `lib/burek2d.js`, no config / voice / timing change):**
1. 0:02–0:03, Mirza: in v2 his layer switched on at 1.89 s, already standing in front of the closed door, and the door leaf
   bounced open/shut three times (|sin| swing). Now nothing of him exists before the bell (1.99); the door opens once (0.3 s,
   no bounce, to 85 %), he is revealed in the doorway behind the leaf (his layer is clipped to the open part of the door while
   he is in the door plane), walks forward out of it (depth 1495 → 1000, legs swinging, feet on the floor, 2.11 → 2.94) and the
   door closes once behind him (2.99 → 3.34). The bubble sits where it was in v2 (placed from his final spot); its tail follows him.
2. 0:11–0:12 and 0:28.6–end, the pigeon: its layer was drawn before the floor planks, so the floor covered it. The layer now
   sits right after the floor (before the bench), so it walks on the floor in front of it. Size and path unchanged.
3. 0:21–0:23, the fantasy: no whip and no push any more. At 21.06 the shot lands (same 0.28 s move as v2) on a held two-shot,
   Kenan + Senad with the sandwich, and holds still to the snap. At 21.63 the background transforms in place: the warm sun-ray
   wash opens as a circle out of Kenan's head (0.34 s, bright rim), and he jumps onto Senad's sandwich (same dive, one bite,
   cheeks + paper corner, crunch) under "Vaj šta bih mu sad radio." Kept: the 2-frame flash at 21.63, the impact shake on the
   bite. The held framing equals v2's fantasy camera at the snap, so the snap out (23.14) and everything after it is v2.

**Measured:** length 34.20 s (same as v2; timing.js identical) · −14.0 LUFS · true peak −1.5 dBTP · `npm run check` passed, 0 errors.
Frame diff v3-final vs v2-final, every frame at 30 fps (pixels changed by > 24/255 at 270×480): changes only in 1.90–3.23
(Mirza / door), 11.23–11.80 (pigeon walking in), 21.10–23.07 (fantasy), 28.80–29.77 (pigeon in the doorway; after 29.8 the CTA
blur hides it). Everywhere else ≤ 0.13 mean luma difference (encoder noise, 0.00 at keyframes). Sweep every 0.5 s:
`snaps/sweep-v3/sheet1–4.jpg`; frame-by-frame sheets `snaps/v3-final-door.jpg` (1.85–3.35 @ 30 fps), `snaps/v3-final-fan.jpg`
(21.0–23.25 @ 20 fps); stills `snaps/v3-door/`, `snaps/v3-pigeon/`, `snaps/v3-fantasy/`.

**Not verified:** nothing was listened to (audio is the v2 mix, untouched). Whether the 0.28 s move at 21.06 (now from Senad's
close-up out to the two-shot, instead of in to Kenan's face) still reads as "we go on our barber".

**Known weak spots:**
- 21.06: Kenan's narrowing eyes are now seen in the two-shot (medium), not a close-up: less punch on "sendvičem".
- The pigeon is on the floor now, but still small at 11.2–11.8 (~100 px) and it ends its walk behind the bench end (bench is
  nearer, so this is correct depth, but it hides part of it at 11.65).
- Mirza's walk out of the door is 0.83 s; he is still walking when the bubble pops (2.16).

**Weakest shot:** 11.2–11.8, the pigeon walking in: visible on the floor now, but small in a wide shot. Next fix (not built):
the round-1 idea, move it to a nearer layer (Z ≈ 1150) and push the camera towards the door.

## Round 2 · 2026-12-14 · renders/v2.mp4 (+ v2-final.mp4)

**Your notes (on v1, verbatim):**
"like we have a lot of not connected stuff here
'u 11 se ohladio' then he gets phone out noone there to stop him from eating, it should be like 2 new guys at the bench ready for a haircut, like as this one goes from chair next one stands up and goes 'eh ja sam sljedeci'
then before mum cuts in 'pa sad i mama'
at 00:18 senad appears on bench before his scene
'a senad mi u salon doso sa sendvicem' then the exaggerated scene you made but voice on it 'vaj sta bih mu sad radio'"

**Built (only these):**
1. 11:00: the phone + DM bubbles are gone. From the 11:00 shot on, the bench has a queue: Dino (blue tee, curly) + Tarik (green tee,
   beard) at 11, Tarik + Haris at 13, Haris + Jasmin (new: orange tee, bald, beard) at 15, Jasmin at 17; empty from 18:00. The red-cape
   client gets up and walks out (6.13), Kenan reaches for the burek (6.55), Dino is already up (6.75), punch-in + bubble, new line
   b01 "Eh, ja sam sljedeći." (6.97–7.90, edge Srecko +20 % −14 Hz), hand up, Kenan's hand sinks, Dino steps towards the chair; 13:00
   he is in it, teal cape. Flies / pigeon beats unchanged.
2. 18:00 (14.35): the clock spins, the phone rings in Kenan's hands under the empty shelf (plain iOS incoming call "Mama · mobitel",
   ringtone ring.wav ducked under the voice), he looks down, then to camera: k7b "Pa sad i mama." (14.67–15.61, no bubble); the split
   frame opens at 15.54, ma1 15.66.
3. Senad bug: in v1 his layer switched on at bench − 0.3 s (18.0 s, under the call). Now he exists only from 19.58 (when he walks in);
   the queue and the call show an empty bench. Sweep 0–19.5 s every 0.5 s + 19.45 / 19.55 / 19.62: `snaps/sweep-pre-senad/sheet.jpg`.
4. k09 "A Senad mi u salon došo sa sendvičem." (19.56–21.65): whip to the bench, the door swings (door bell), Senad walks in from the
   door with the sandwich, sits (20.24), unwraps, takes a big bite (20.76), eyes-narrow push on Kenan (21.06). k9b "Vaj šta bih mu sad
   radio." (21.71–23.14) runs over the fantasy (21.63 → snap 23.14, 1.5 s, same gag); s01 23.26 as before.
5. NARACIJA.md updated. (SPEC.md shot list not touched.)

**Measured:** length 34.20 s (v1 32.63) · −14.0 LUFS · true peak −1.5 dBTP · `npm run check` 0 errors (1 stock warning) · voice over
music ≥ 20 dB on every line (b01 +22.3, k7b +47 (music is dead there), k09 +23, k9b +21) · silencedetect (−45 dB, 0.35 s): no gaps ·
freezedetect: only under the CTA (30.57 → end) · scene-change spikes only at planned whips / flashes (9.17, 10.70, 12.30, 19.40,
21.63, 23.17, 25.10, 26.70) · sweep every 0.5 s: `snaps/sweep-v2/sheet1–4.jpg`, no empty or broken frames. Whisper (--free) read back
the new lines: "Eh, ja sam sljedeći." ✓ · "Pasad i mama." · "A senad mi u salon došao sa sandvičem." · "Vajšta bih musat radio."

**Not verified (measured, not heard):** none of the new lines was listened to (Whisper heard "došao" for "došo" and "musat" for "mu
sad": may be Whisper, check by ear). Whether Dino's edge voice sounds distinct enough from Mirza (both Srecko, pitch/rate only) and has
attitude. The ringtone (ring.wav, 0.14) and the second door bell level.

**Known weak spots:**
- 6.55–6.8: Kenan's reach for the burek reads more as a raised hand: the shelf is above the bench guys' heads, so the hand stops at
  shoulder height to stay off Dino's face.
- 6.25–6.8: the red-cape client crosses the frame fast (behind Kenan, in front of the bench) in ~0.7 s.
- Senad is already in front of the door when the whip lands (19.58); you see him walking from it, not opening it.
- The held phone at 18:00 is big against his torso (same rig scale as v1's DM phone).

**Weakest shot:** 6.1–6.8, the hand-over at the chair (client out, reach, Dino up all within ~0.7 s in the wide). Next fix: hold the
wide ~0.3 s longer or push in on the reach before the punch on Dino.

## Round 1 · 2026-12-14 · renders/v1.mp4 (+ v1-final.mp4)

**Your notes:**
-

**Built (v1, straight through, no gates; one full render):**
- Engine: jaran-bez-reda's kod-njenih engine (copied before the jaran-bez-reda folder was removed from the work tree by commit
  03c57cd; `tools/sara-words.mjs` restored from git c29f602). World = `lib/burek2d.js` (new shop layout: clock above the burek
  shelf, the window, door, bench; a TOP set looking straight down on the shelf; mama's split-frame panel). `lib/film.js` = flash,
  Kenan's held phone (no .hshadow), DM bubbles, the shelf phone with `lib/notif.js` (shared banner, true iOS scale), the glass CTA.
- Voices: edge-tts stand-ins only (Goran / Srecko −4 Hz / Srecko +12 Hz / Vesna). k01 trimmed inside "taman" (af atrim 2.47 s),
  Mirza overlaps by 0.12 s with the door bell under the cut. k11 keeps a 0.24 s pause ("Prije telefon. · Sad burek.").

**Measured:**
- length 32.63 s · −14.0 LUFS · true peak −1.4 dBTP · `npm run check` 0 errors (1 warning, the stock one)
- voice over music ≥ 20 dB on every line; music dead at the grab (13.29 → 14.16) and the snap (21.58 → 23.03)
- silencedetect (−45 dB, 0.35 s): no gaps. freezedetect: only under the CTA (29.7 → end, the blurred world moves very little)
- scene-change scan: every spike is a planned whip / punch / flash (8.87, 10.40, 12.00, 14.17, 18.20, 20.20, 21.60, 23.53, 25.13); no one-frame outliers
- sweep every 0.5 s: `snaps/sweep-v1/sheet.jpg`; no empty frames, the burek + clock visible in every time-lapse shot

**70/90 map (real times):**
| s | beat |
|---|---|
| 0.0 | frame 0: Kenan, burek at his mouth, steam, clock 9:00 (no headline) |
| 1.99 / 2.17 | door bell cuts "i ta…" · whip to Mirza + bubble |
| 3.40–5.55 | burek onto the shelf · navy cape snaps on (4.69) |
| 5.55 | time-lapse 11:00 red cape, steam stops (6.25) · reach (6.62) · phone buzz (6.94) · DMs 7.06 / 7.28 / 7.50 |
| 7.61 / 7.92 | 13:00 teal · push to the shelf, fly lands |
| 8.87 / 9.81 | 15:00 purple · second fly, fist bump |
| 10.42 / 10.89 / 11.94 | door: the pigeon walks in · flies to the shelf · 17:00 green cape |
| 11.98 / 12.86 / 13.29 | Kenan frozen "Nemoj, brate." · punch on the pigeon · GRAB (music stops) · out by the door 13.49 |
| 14.16 | 18:00 split frame: mama + tepsija / Kenan under the empty shelf (feather) |
| 16.57 / 17.42 | GROWL + belly push · "Šta to reži?" |
| 18.30 / 19.47 | Senad + sandwich · Kenan's eyes narrow |
| 20.20 / 20.70 | FANTASY (sun-ray wash, dive) · one bite, crunch, cheeks + paper corner |
| 21.58 | HARD SNAP (music stops): Senad hugging the sandwich, bubble |
| 23.03 / 23.53 / 24.07 | Tuesday 9:00 cutting (mustard cape) · straight down on the shelf phone · "Novi termin" lands |
| 25.12 / 26.43 | ★ fresh burek · the bite + punch on his happy face ("Prije: telefon. Sad: burek.") |
| 27.03 / 27.26 | the pigeon back in the door · "Zakaži se." + point, pigeon puffs up |
| 28.19 → 32.63 | glass quick CTA (k13 spoken), ends 0.6 s after "jeo" |

**Sound sources (new, CC0, Freesound HQ previews, in assets/sfx/dl/):**
- growl.wav ← 447911 "Growling stomach / Stomach rumbles" by Breviceps, https://freesound.org/people/Breviceps/sounds/447911/ (CC0)
- fly.wav ← 395593 "Fly.wav" by BeeProductive, https://freesound.org/people/BeeProductive/sounds/395593/ (CC0), 1.8 s cut from 3.0 s
- crunch.wav ← 275015 "Bite (Apple)" by wadaltmon, https://freesound.org/people/wadaltmon/sounds/275015/ (CC0), first 0.68 s
- downloaded, unused: 615774 (oldrascal), 46938 (galeku), 235905 (squashy555), all CC0
- pigeon flaps = kod-njenih flap-light.wav; door bell, clipper, haptic, pop, whoosh, whoosh-rev from the repo sfx.

**Not verified (measured, not heard):**
- No line was listened to. Local Whisper read the lines back close to the script, with these misses: k03 "Ujedanes", k04
  "slajtila", ma1 "Sini je si jeop", k08 "Jesem", k12 "Zakazi", k13 "…zadnji put je ovdje" (the edge alignment puts "jeo"
  at 4.48–4.70 s). These may be Whisper errors on Bosnian, but they are not verified. Check Vesna's "Sine, jesi jeo?" and the
  end of k13 by ear.
- Whether the k01 cut ("i ta…") sounds like an interruption or like a glitch. The bell sits 0.18 s before Mirza.
- SFX levels (growl 0.5, crunch 0.32, fly 0.07) were set by numbers, not by ear. Same for how loud the music's dead stops feel.

**Known weak spots:**
- The pigeon is small in the k06 door shot (it walks in at the floor line at Z 1480; about 130 px) and in the k12 doorway (about 120–190 px).
- k02: as Kenan lifts the burek onto the shelf, the bag covers half his face for about 0.3 s.
- The fantasy cheeks are two big skin circles plus a paper corner. They read as "stuffed" in the snapshots, but this is a new
  gag prop on a face.
- The "Novi termin" banner is at true iOS scale. At 1080 px the body text is about 22 px, small on a phone.
- 12.00 s: the punch on Kenan's frozen face is a jump cut (a punch-in on the speaker), not a whip.

**Weakest shot:** the k06 door shot (10.4–11.9 s). The pigeon walking in is the story's turn but reads small. Next fix: move it
onto a nearer layer (Z ≈ 1150, as at the end) and push the camera in on the door.

## Variant burek-b (2026-12-14/15): dropped
Tried the pigeon as a person: b-1 = a human who looks like a pigeon (owner: "not actual human with bird features"), b-2 = a full mascot pigeon on two legs with wings as arms. Owner: "nah ts bad, we go with normale version". burek-b/ deleted on the owner's word. burek v4 (real pigeon) is the version.
