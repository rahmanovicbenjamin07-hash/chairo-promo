# Senad, jesi budan? — review log

## v1 → v2 (2026-12-14): deliver `renders/v2.mp4`

v1 was rendered and swept. v2 is the same film with two fixes. (1) The music came back only at the CTA, leaving 0.34 s of dead air (25.40–25.74).
It now comes back on Kenan's face (25.22). (2) The bedroom stood still behind the glass CTA (frozen 26.2–29.8). The camera now pulls back slowly
under it. Nothing else changed.

29.87 s, 1080×1920, 30 fps. Built straight to v1 with no gates (the owner handed over a concrete idea). Stand-in voices are free edge-tts only.
Engine: the kod-njenih family. The world is `lib/budan2d.js` (frizer-me-ostavio-b's world2d: multiplane camera, people2d, centred bubbles).
`lib/film.js` holds frizer-me-ostavio-b's held-phone rig with forearms, the real client booking flow and the glass CTA. `tools/` comes from tri-levata-b
(edge voices, `music.edit.stops`). Note: tri-levata-b, frizer-me-ostavio(-b) and jaran-bez-reda were deleted from the working tree during this build
(commits 03c57cd, cdf3a69). The missing film.js parts were taken from git history (`git show 03c57cd^:frizer-me-ostavio-b/lib/film.js`).

### Lines as built (s)
a1 0.08–1.17 · a2 1.47–2.63 · a3 2.93–4.30 · a4 4.60–7.17 · a5 7.47–8.30 · k1 8.45–9.82 · s1 10.97–12.85 · k2 12.97–14.89 ·
a6 18.89–21.02 · a7 23.92–25.17 · cta 25.77–29.24 (end 29.84)

Voices: Amra = hr-HR-GabrijelaNeural, five delivery presets (read / teeth / shout / flat / ★). Kenan = bs-BA-GoranNeural (asleep: −10 Hz; awake: +14 %).
Senad = hr-HR-SreckoNeural, +16 Hz. Local Whisper on vo.wav found every line in order. Its quirks: "ko je" → "kejo", "Čeiru" → "čeru",
"Senad utorak" → "se na dutoraku".

### 70 / 90 map (real times)
| t (s) | What lands | Level |
|---|---|---|
| 0.0–1.2 | Frame 0 is already lit. The phone light is on her face, the wall clock reads 02:47, Kenan is asleep. The lock-screen banner "Senad · Jesi budan?" is read aloud | **70** (pain in second 1) |
| 1.2–2.6 | The chat history (generic messenger) scrolls up. "Fali mi tvoja ruka." is stripe-highlighted. Punch 1: a smirk-brow | 75 |
| 3.0–4.3 | Cut to Kenan drooling. "Niko me ne dira ko ti." Punch 2: her eye twitches | 80 |
| 4.7–7.2 | Kenan snores ("Z z") and smiles in his sleep. "Sutra u sedam. Al' nemoj nikom reć." Punch 3: an angry face with steam | 85 |
| 7.33 | The lamp flips on in one frame. Room goes warm, the phone goes into his face. "KO JE SENAD?" bubble. Music dead-stops (7.41) | **90** |
| 8.45–9.8 | Eyes shut: "…fade. Kratko sa strane." Punch on her face at "strane" | **90** (the joke) |
| 10.0 | Whip to the shop at 07:00 (analog clock). Senad in shirt and tie under the cape, Kenan with the trimmer, Amra on the bench | 75 |
| 11.0–12.9 | "Brate, razgovor za posao u osam." Senad glances at her and sweats. Punch on Amra (12.27): she never blinks | 85 |
| 13.0–16.6 | "Od danas se zakazuješ u Chairu." Senad's phone: Kenan → Fade 15 KM → only free times → 07:00 → Zakazano (15.68) | 75 |
| 16.7–18.0 | Whip, then a lapse: the wall calendar flips 14 → 29, the window goes night/day, the clock spins | re-hook |
| 18.3–21.0 | Same framing as frame 0. One quiet buzz on the nightstand. Kenan's phone shows "Novi termin · Senad: Fade, uto 29.12. u 07:00". Read flat | 80 |
| 21.1–23.8 | Kenan sits up. Stalni termin: Stalni → Senad → Nastavi → every 2 weeks → Pošalji Senadu → "Svake 2 sedmice, utorkom u 07:00." Amra leans over his shoulder | 75 |
| 23.8–25.2 | Music dead-stops (23.80). ★ "Znači ozbiljno je." | **90** |
| 25.2 | Kenan's smirk to the camera | peak |
| 25.7–29.8 | Glass CTA over the still-playing bedroom, spoken by Kenan; ends 0.6 s after the last word | CTA |

### Measured
- `npm run check`: 0 errors. One warning: `dead_stretch`, which can't see the drawn world.
- Build mix: −14 LUFS, true peak −1.5 dBTP. The voice sits at least 21 dB over the music on every line.
- Final v2 file: −14.1 LUFS integrated, peak −1.5 dBFS. No silence ≥0.3 s (−45 dB).
- freezedetect (n 0.001, ≥0.3 s) still flags a few spots. 19.6–20.9: the camera drifts slowly while she reads the banner, and the push is too small to count.
  24.1–24.8: Kenan's face hold. 28.5–29.87: the CTA pull-back easing out.
- 0.5 s contact sheet: no clipping, no floating hands, nothing poking through the blanket or cape. Two short black phone screens (about 0.1 s each, at 15.7 and 23.2)
  appear where `Screens.reveal` brings in the next page (Zakazano, Poslano). They read as page changes, not glitches.

### NOT heard / NOT verified
- Nobody has listened to it. The stand-in delivery, the shout on "Ko je Senad" and the mumble on k1 are measured only, not heard.
- Not watched in real time, not checked on a phone.

### Judgment calls
- The film is 29.8 s; the SPEC asked for ~32–38 s. All lines run end to end, and nothing was padded.
- The chat history order is Sutra → Niko → Fali → Jesi budan, so scrolling UP reads a2 → a3 → a4 in script order. All four messages are from
  "Danas", plus one older message from Sat.
- The phones in the bedroom are held LOW (top edge at about y 760–820, hands at the edge) so her face and Kenan stay readable above them.
  Senad's app uses the family's big held phone over a blurred shop (the frizer-me-ostavio-b framing).
- Kenan uses jaran-bez-reda's 2D look (mustard tee, quiff). In the shop he adds an apron. The app portrait is the same 2D Kenan.
- Amra is a new character: pink sleep tee at home, a teal puffer in the shop.
- No-voice stretches: 15.0–18.9 (the app, whip, lapse, buzz) and 21.0–23.9 (the Stalni flow). Taps, the whip and music fill them.

### Weakest moments
1. **18.6–21.0, the Novi termin read.** The frame is nearly static, the a6 stand-in voice is slurred ("Senad utorak u sedam"), and the push is small.
   Recommend a bigger push, or respelling a6 / slowing it down.
2. **The shove at 7.3–9.8.** Her arm and the phone in his face read, but the "Ko je Senad?" wide shot is small, and her pose is the same as in the hook.
3. **Shop 10.0–11.0.** The establishing wide is busy, and Amra on the bench is small until the stare punch.
4. **Pace.** The film is shorter than the SPEC (29.9 s against 32–38 s). It runs line to line with no breath after "Kratko sa strane", before the whip.

## v3 (owner notes) (2026-12-14): `renders/v3.mp4`

Owner notes on v2, quoted:
1. "FRAME 0: Amra sees the 'Senad · Jesi budan?' banner and reacts straight away: 'ŠTA? Ko je Senad?!' … This replaces a1 as the opening line."
2. "Then she reads the chat FROM 'Sutra u sedam…' DOWNWARDS, in chronological order … ending at 'Jesi budan?'. Keep one punch-in on her face per line, each harder."
3. "Keep the lamp-on 'KO JE SENAD?' shout after that. The owner says the repeat adds to the humour."
4. "After Kenan's sleep-talk '…fade. Kratko sa strane.', Amra, angry: 'ŠTA?!' (new line, bubble, punch-in on her face)."
5. "Shop scene: Kenan first: 'Brate, šta mi radiš?' → Senad: 'Brate, razgovor za posao u osam.' → Kenan: 'Brate, od danas se zakazuješ u Chairu.'"
6. "Two weeks later, at the quiet buzz: Amra first: 'Evo ga opet.' Then she reads 'Novi termin. Senad. Utorak u sedam.' Kenan wakes up, sits up: 'Daj to vamo.' … Use the respelling/rate fix on the slurred a6 stand-in."
7. "After Amra's ★ 'Znači ozbiljno je.', Kenan answers: 'Itekako.' (bubble, his face to camera on that line). Then the CTA as now."
8. "The black bars behind text on the phone … Nedavni klijenti rows … Remove them everywhere this happens."
9. "At ~0:26 the 'Znači ozbiljno je.' bubble glitches: it stays pinned at the top-left edge, half cut off … Bubbles must leave cleanly at the end of their line and must never sit at the frame edge."

What was built (only these notes):
- **Script.** NARACIJA.md and config `vo[]` updated. New lines: a1 (shocked), aw "Šta", k0, a8, k3, k4. a2–a4 now run in chronological order.
  a6 is now spoken as "Novi termin. Senad. Utorak, u sedam." with a slower Gabrijela preset (`amraF2`, +4 %, −6 Hz). The whole film is retimed from the new voice.
- **Chat.** It opens on "Sutra u sedam…" and scrolls DOWN, one message per line: Sutra → Niko → Fali → "Jesi budan?". A stripe on each message as it's read.
  Punch-ins p1/p2/p3 get harder each time. Fixed the p2 cue: it had matched the "ko" inside "Niko" and fired before the cutaway.
- **Note 8.** The row subtitles used the class `.sv`, which collides with a story-viewer class that has `background:#000`. Renamed to `.rs`.
  No other screen uses `.sv` (the grep only found the story CSS).
- **Note 9.** The off-screen-speaker "up" bubbles are removed. Every bubble is centred at x 540, sits ≥ 206 px from the top, and its tail turns to the speaker.
  Each bubble ends 0.08–0.2 s after its line ends. a7 ends at 28.40 and "Itekako." starts at 28.47, so they never overlap.
- Amra wakes on the buzz for "Evo ga opet" and lifts the phone after it. Kenan wakes and sits up on "Daj to vamo". The face-to-camera push is on "Itekako".

Lines (s): a1 0.05–1.33 · a2 1.68–4.15 · a3 4.45–5.82 · a4 6.12–7.32 · a5 7.62–8.45 · k1 8.60–9.97 · aw 10.09–10.45 · k0 11.30–12.47 ·
s1 12.59–14.47 · k2 14.59–16.51 · a8 20.11–20.89 · a6 21.14–23.96 · k3 24.16–25.07 · a7 27.07–28.32 · k4 28.52–29.17 · cta 29.67–33.14 (end 33.77)

Measured:
- `npm run check`: 0 errors. 33.77 s, −14.1 LUFS, peak −1.8 dBFS. No silence ≥0.3 s.
- 0.5 s sweep of the final file: no bubble at an edge, no black boxes behind phone text, no empty frames.
- freezedetect (n 0.001) flags 22.1–23.6: the camera holds still on the banner while she reads a6. The longest still stretch is 1.4 s.

NOT heard / verified:
- Nobody has listened. Whisper was not re-run on the new lines; in particular I haven't checked whether "Šta? Ko je Senad?" reads as one shocked run.

Weakest shot: **22.1–23.6, the a6 banner read.** a6 is slower now (2.8 s) and the picture holds still.

Recommendations (not built):
- A slow push or a stripe across the banner while she reads a6.
- s1's tail points off-frame right during the stare punch on Amra. A small cut back to Senad would read better.

## v4 (owner notes) (2026-12-14): `renders/v4.mp4`

Owner notes on v3, quoted:
1. "k2 (~0:16): change 'Brate, od danas se zakazuješ u Chairu.' to 'Vala, od danas se zakazuješ u Chairu.'"
2. "~0:20: replace BOTH a8 'Evo ga opet.' and a6 'Novi termin. Senad. Utorak u sedam.' with ONE simple line from Amra: 'Evo ga opet. Senad, u sedam.' … flat and sleepy while she looks at the banner."
3. "~0:14, during Senad's 'Brate, razgovor za posao u osam.': Amra on the bench ROLLS HER EYES (a clear eye-roll, pupils up and around) and then makes an angry face … punch in on her for it."
4. "Replace the ★ line 'Znači ozbiljno je.' with Amra: 'I dalje ti ne vjerujem.' On it she crosses her arms and turns her back to him, angry: animate the turn (~0.4 s, not a pop) and keep her angry after it."
5. "Then Kenan's reply is a silent shrug … both arms come up, palms up, elbows bent, shoulders up, eyebrows raised … The shrug replaces 'Itekako.', so remove that line. Hold the shrug briefly (keep it breathing …), then go straight into the CTA as now. Keep the dead music stop before her line."

What was built (only these notes):
- **k2:** now "Vala…", both the TTS and the bubble.
- **a8 + a6:** merged into one a8, "Evo ga opet. Senad, u sedam." It uses the `amraF` flat preset, and the TTS gets the line with punctuation. The banner push and stripe now key off a8.
- **Eye-roll:** the punch on Amra now starts at the beginning of s1 (`c.stare`). The eye-roll (`c.eroll`, 0.75 s) moves the pupils right → up → left with the head tipping back, then settles into half lids. After that she glares angry with steam until k2.
- **a7:** new line "I dalje ti ne vjerujem." (`amraT`). She crosses her arms over 0.25 s from line start (`c.cross`). From "ne" (`c.turn`) she turns over 0.4 s: the front view squashes to 0 and the back view opens from 0, and she moves a little away from him.
  After the turn: her back, a small head shake, and a pulsing red anger mark. The music dead stop before her line is kept.
- **Shrug:** k4 "Itekako." is removed. At `c.shrug` (a7 end + 0.12) Kenan does a silent shrug: his own arms and phone are hidden, and two drawn arms come up from his shoulders.
  Tee sleeve over skin, elbows bent down, open palms up. Shoulders and head rise 7 px, brows raised (`innocent`). He breathes in the hold (shoulders, head and hands, 4.2 rad/s).
  The camera is a two-shot on him (k 2.6). The hold lasts 1.44 s, then the CTA pulls back as before. The arms stay above the blanket, and his viewer-left hand stays clear of Amra's back.

Lines (s): a1 0.05–1.33 · a2 1.68–4.15 · a3 4.45–5.82 · a4 6.12–7.32 · a5 7.62–8.45 · k1 8.60–9.97 · aw 10.09–10.45 · k0 11.30–12.47 ·
s1 12.59–14.47 (eye-roll 12.94–13.69) · k2 14.59–16.46 · a8 20.46–22.49 · k3 22.74–23.65 · a7 25.65–26.96 (cross 25.63, turn 26.04–26.44) ·
shrug 27.08 · cta 28.56–32.03 (end 32.63)

Measured:
- `npm run check`: 0 errors. 32.63 s, −14.1 LUFS, peak −2.0 dBFS. No silence ≥0.3 s.
- 0.5 s sweep of the final file: bubbles centred and never at an edge, no black boxes, no empty frames.
- freezedetect (n 0.001) flags only short holds, 0.3–0.6 s. The longest is 26.43–27.03: her back is turned and the a7 tail is still playing.
- A leftover `warmCheck.js` (pid 63616, cwd jesi-budan, started by my own `npm run check`) and its headless Chrome were killed. No hyperframes process from this folder is still running.

NOT heard / verified:
- Nobody has listened. The new a8, a7 and k2 delivery are not checked by ear, and Whisper was not re-run.

Weakest shot: **the turn-away.** The back view is mostly her dark hair against the dark night overlay, so at phone size it can read as a dark blob.
The anger mark sits near the left edge of the shrug shot.

Recommendations (not built):
- Lift the night overlay slightly around Amra's back, or give her back a rim light, so the turn reads.
- Frame the shrug shot a little wider left so her back and the anger mark stay in frame next to the shrug.

## v5 (owner notes) (2026-12-14): `renders/v5.mp4`

Owner notes on v4, quoted:
1. "00:11 she says STA but has a smile remove it"
2. "00:13 it focuses on her, it should be like it was in previous iteration, just she should be a bit more annoyed the roll eyes lasts too long and looks and feels too extra here so just make her angrier a bit and nothing else we overcooked here"
3. "00:19 dont change lightning in room, just change it outside through window so they see time passing, right now ill get epilepsy"
4. "at 00:27 why the hell we doing a 180, just cross her arms, tilt her a bit, move her towards left, make her angry that should show enough"
5. "at the end when the barber puts his hand that way make him say 'ma i ti prividjas' then like a gepard she insta buzzes and turns round aanrgy with hands upwards we should try this and you go on outro, in bg behind blur she is hitting him he runs away"

What was built (only these notes):
- **ŠTA (aw):** a new `yell` face: angry brows, open mouth. The smiling mouth (`surprised`) is gone. Nothing else in that shot changed.
- **s1:** v3's staging is back. `c.stare = L.w("s1","osam") − 0.1` (13.89, the same frame as v3), and the same shots and camera. The eye-roll, steam and flush are removed. The only difference from v3 is a new `menaceX` face: steeper, heavier brows (`browF`) and a tight, slightly down-turned mouth (`mP`) in place of the flat line.
  The v3 sources were not in git (the folder is untracked), so I rebuilt v3 from REVIEW.md, the code, and frame-matching against `renders/v3.mp4`.
- **Time-lapse:** the room's night layer stays at a constant 0.66 throughout the lapse (v4 switched it between 0.05 and 0.6 with every "day").
  Only the window changes. A new `winLap` group shows a sky that blends smoothly night → dusk → day, with the sun and the moon on one arc, stars fading out and the hill tinting. It runs two full cycles and ends exactly on the static night window (moon in the same place). The window is cut out of the night mask for the lapse only, fading in and out with it.
  The clock and calendar move as before. The lapse camera was widened slightly (cam(150,150,1.12) → cam(170,150,1.0)) so the whole window is in frame. In v4 its right side was cut off by the frame edge.
- **a7:** the turn-away, back view and anger mark are removed. She crosses her arms at line start (as before). From "ne" she moves left, away from Kenan (x 70 → −15), tilts away (lean 8° → −6°, head −8°) over 0.4 s, and holds an angry face glaring at him. No steam. The bubble tail follows her.
- **k5 + snap + chase:** new line k5 "Ma i ti priviđaš." (Kenan, bs-BA-GoranNeural, said into the shrug, bubble from him).
  At `c.snap` (k5 end + 0.06) Amra whips to him in 0.18 s (ease-out) with a horizontal smear (SVG blur on her and her arms) and four speed lines trailing left. Her face is `furious`, both fists come up by her head, and the camera makes a small whip left so both are in frame. Kenan flinches (fear face) and brings his hands up to guard.
  CTA at k5 end + 0.56. Behind the glass the camera tilts up within 0.6 s (inside the glass fade) so the action sits in the free bottom third under the text. Then: three slaps (alternating arms, his head jolts; 29.15 / 29.47 / 29.79), he scrambles out of bed off the right (30.09), she throws her pillow after him (30.49), she climbs out after him (31.04).
  Then both run back across in front of the bed, right → left: him first, her slower with a pillow raised (31.54 / 31.94). She is still crossing when the film ends.
- **SFX:** whoosh-short on the snap (0.09), flap-short on each slap (0.06), flap-light on the throw (0.05), all below the voice.

Lines (s): a1 0.05–1.33 · a2 1.68–4.15 · a3 4.45–5.82 · a4 6.12–7.32 · a5 7.62–8.45 · k1 8.60–9.97 · aw 10.09–10.45 · k0 11.30–12.47 · s1 12.59–14.47 (stare 13.89) · k2 14.59–16.46 ·
a8 20.46–22.49 · k3 22.74–23.65 · a7 25.65–26.96 (cross 25.63, move 26.04–26.44) · shrug 27.08 · k5 27.38–28.51 · snap 28.57 · cta 29.07–32.54 (end 33.14)

Measured:
- `npm run check`: 0 errors (the usual `dead_stretch` warning). 33.17 s, 1080×1920, 30 fps. −14.1 LUFS, peak −2.0 dBFS. No silence ≥0.3 s (−45 dB). Voice over music ≥ 20.3 dB on every line.
- Frame diffs (mean abs luma diff per frame, 270×480):
  - v4→v5 over 0–10.0 s: max 0.06 (identical).
  - v4→v5 over 20.2–25.6 s: max 0.18 (identical).
  - v3→v5 over the shop, 10.5–14.5 s: max 0.58, mean 0.16 (only the face).
  - The ŠTA frames differ only in the face.
- Time-lapse room luma (crop x 0–700, y 600–1500, 18.45–19.65 s): v4 min/max 61.5/146.6, frame-to-frame jump up to 70.6. v5 steady at 68.1 the whole lapse, max jump 2.9 (only from the camera push at the lapse end, 61.5).
  The window region swings 61–182 by design. Its max frame-to-frame jump is 37, about 1.5 cycles/s (below the 3 flashes/s photosensitivity line).
- freezedetect (n 0.001, ≥0.3 s): only short holds of 0.3–0.5 s, the same spots as v4 (chat, a8 phone, a7 tail 26.53–27.03, the shrug before k5 28.03–28.43). My first v5 render left the last 0.43 s still (32.73 to the end: an empty bed after both had run out). I slowed her run-back and widened the lapse sky's day/night blend, then rendered once more and replaced my own first v5. No older render was touched. In the final file she is still running at the last frame.
- 0.5 s sweep of the final file: bubbles centred and never at an edge, no black boxes, no empty frames, CTA text clean over the fight.
  At the snap her raised right fist stops just short of his head. His hands are pulled into a guard, so his palm no longer lies over her chest (it did in the first snapshot pass).

NOT heard / verified:
- Nobody has listened. Not checked: how k5 sounds (edge-tts "priviđaš", the stress) or whether the slap SFX read as playful. Whisper not re-run.
- Not watched in real time or on a phone. The 0.18 s snap was checked frame by frame on stills only.

Judgment calls:
- No steam on a7 either (the owner called the s1 steam "too extra"; note 4 says "just … make her angry").
- The chase: she throws the pillow, then both run back across. He outruns her, she trails with a pillow. Nobody is hurt; the slaps are quick swats.
- I widened the lapse camera so the window is fully visible (it is now the only thing that shows time passing).

Weakest shot: **the fight behind the glass.** Night overlay + glass + 22 px blur: the slaps read as pink and mustard shapes moving, not as hits. The run-back reads better (bigger silhouettes, clear left motion).

Recommendations (not built):
- If the fight must read more clearly, either lighten the glass for this film only (rgba .5 → .35) or let the lamp come on softly (0.3 s) at the snap. Both change the look, so the owner should choose.
- The lapse is 1.35 s for two day/night cycles. If it still feels fast, a 2.0 s lapse (one more second of film) would slow the window to about 1 cycle/s.

## v6 (owner note) (2026-12-14): `renders/v6.mp4`

Owner note on v5, quoted:
"outro lets say like 'jel imas ti senada koji te pozelio' 'posalji ovo frizeru kojem treba aplikacija'"

What changed (only the outro copy, and the action behind the glass so it fills the longer CTA):
- **CTA voice:** Kenan (bs-BA-GoranNeural, +14 %, +2 Hz, same as the old CTA line), in two edge-tts chunks: `cta` "Jel imaš ti Senada koji te poželio" and `cta2` "Pošalji ovo frizeru kojem treba aplikacija" (gap 0.12 s).
  In one run, edge put only 38 ms between "poželio" and "pošalji". The question ran straight into the ask, so I split it.
- **Glass CTA** (same design, all at once, centred): big "Jel imaš ti Senada / koji te poželio?" · gold "Napiši u komentar ↓" · "Pošalji ovo frizeru / kojem treba aplikacija." (old secondary size, 58 px) · the white pill (unchanged).
  The block runs y 540–1196. The widest line is x ≈ 145–935. Nothing is in the bottom 20 %, and no line ends on a single word.
- **Behind the glass:** the CTA is 0.82 s longer (29.03 → 33.96 vs 33.14). The slaps keep v5's rhythm. The gap hit3 → run is unchanged. The run → throw gap is ×1.2. The throw → climb-out gap went from 0.55 to 0.4 s, so the picture doesn't hold after the throw.
  The run-back is slower: Kenan 1.5 → 1.8 s, Amra 1.9 → 2.76 s, starting 0.8 s after him. She is still crossing at the left edge with the pillow up on the last frame. `c.chaseK` in config.js, `K` in lib/budan2d.js.
- config.js (`vo` cta/cta2, `filmEnd` from cta2, the chase cues, `endCta.lines`), lib/film.js (the line split), index.html (the #endq line order/tops), NARACIJA.md (cta/cta2 rows).

Lines (s): unchanged up to k5 27.38–28.51 · snap 28.57 · cta 29.07–30.98 · cta2 31.10–33.36 (end 33.96)
Behind the glass: hits 29.15 / 29.47 / 29.79 · run 30.09 · throw 30.57 · climb-out 30.97 · run-back 31.47 (her 32.27)

Measured:
- `npm run check`: 0 errors (the usual `dead_stretch` warning). 33.97 s, 1080×1920, 30 fps. −14.1 LUFS, peak −2.0 dBFS. No silence ≥ 0.3 s (−45 dB).
- **Frame diff before the CTA** (mean abs luma per frame, 270×480, 0–29.03 s, 871 frames):
  - v5 vs my first v6 render: max 0.000 (pixel-identical).
  - That render vs the final v6: max 0.058 (render noise at 7.47 s).
  - The final v6 vs v5 could not be diffed directly because `renders/v1–v5.mp4` were gone from the folder mid-round (see below).
- Audio before the CTA: the voice, music and fx stems are bit-identical to v5. The full-mix normalisation moved the whole mix −0.09 dB because the film is longer.
- Audible pause between the two CTA chunks: 0.20 s (the 0.12 s gap plus the TTS tail/head).
- freezedetect (n 0.001, ≥0.3 s) in the CTA part: 29.77–30.10 (0.33 s, the v5 slap timing, faint motion under the glass) and 30.67–30.97 (0.30 s, after the throw). Both are at the detector's threshold. Before the CTA, the same short holds as v5.
- 0.5 s sweep 29.0–33.93: text clean and centred, the fight/run visible under the glass in the bottom third, never an empty room for more than ~0.15 s, no black boxes.

NOT heard / verified:
- Nobody has listened. Not checked: the new CTA delivery, the question intonation (edge gets no "?"), and whether the 0.20 s break between the chunks sounds natural. Whisper not re-run.
- Not watched in real time or on a phone.

Renders: I rendered v6 three times (after each fix for a held picture behind the glass) and replaced only my own v6. The first two are in the session scratchpad, not in the repo.
**Note:** `renders/v1.mp4`–`v5.mp4` were removed from `jesi-budan/renders/` during this round, between my 2nd and 3rd render (the folder's .DS_Store changed at 22:52). None of my commands touched them. They are not in git (the folder is untracked).

## v7 (ElevenLabs v4 + CTA order) (2026-12-14): PLANNED CALLS (written before any ElevenLabs call)

Model `eleven_v4`, language `bs`, `mp3_44100_128`, similarity 0.75, stability 0.3, speed 1.1 (k1, a8: 1.0). ONE take per line,
no candidates. Voices: Kenan = Ivan `jJ1MUnCKtrOI23TlUUHc`, Amra = Sara `4vkn1E85GfXGoH86xgU7`, Senad = Dominik
`5yVJCbHWDunWzfyT4PLW` (the voice list says "Dominik - Casual: young, calm and friendly", fits an innocent young guy; Davor is
"middle_aged", so Dominik stays). The CTA is two calls (cta, cta2): in v6 one run left no room between the question and the
ask, and splitting costs no extra characters. aw is untagged on purpose: elevenlabs-notes.md says tagged one-word lines drag;
the caps + "?!" carry the anger.

| line | voice | text sent | chars |
|---|---|---|---|
| a1 | Sara | `[shocked] Šta? Ko je Senad?!` | 28 |
| a2 | Sara | `[suspicious] Sutra u sedam al nemoj nikom reć.` | 46 |
| a3 | Sara | `[suspicious, annoyed] Niko me ne dira ko ti.` | 44 |
| a4 | Sara | `[through gritted teeth] Fali mi tvoja ruka.` | 43 |
| a5 | Sara | `[shouting] Ko je Senad?!` | 24 |
| k1 | Ivan | `[sleepy, mumbling] Fejd kratko sa strane.` | 41 |
| aw | Sara | `ŠTA?!` | 5 |
| k0 | Ivan | `[exasperated] Brate šta mi radiš?` | 33 |
| s1 | Dominik | `[innocent] Brate razgovor za posao u osam.` | 42 |
| k2 | Ivan | `[firm] Vala od danas se zakazuješ u Čeiru.` | 42 |
| a8 | Sara | `[flat, sleepy] Evo ga opet. Senad u sedam.` | 42 |
| k3 | Ivan | `[waking up] Daj to vamo.` | 24 |
| a7 | Sara | `[cold, angry] I dalje ti ne vjerujem.` | 37 |
| k5 | Ivan | `[casual, dismissive] Ma i ti priviđaš.` | 38 |
| cta | Ivan | `[energetic, cheeky] Jel imaš ti Senada koji te poželio?` | 55 |
| cta2 | Ivan | `[energetic] Pošalji ovo frizeru kojem treba aplikacija!` | 55 |

**Total: 599 characters** (16 calls). Retries (max one per line, only if clearly wrong) are logged in the v7 round below.

## v7 (ElevenLabs v4 + CTA order) (2026-12-14): `renders/v7.mp4`

The owner approved v6 and asked for two things (relayed by the orchestrator): put the gold "Napiši u komentar ↓" ABOVE
"Jel imaš ti Senada koji te poželio?", and move all voices to ElevenLabs eleven_v4. Credits are scarce: ONE take per line.

What changed (only these two):
- **CTA order** (index.html #endq): gold "Napiši u komentar ↓" (top 540) → big "Jel imaš ti Senada / koji te poželio?" (640 / 748) →
  "Pošalji ovo frizeru / kojem treba aplikacija." (920 / 988) → the pill (1120). Same design, sizes, block (y 540–1196), all at once, centred. Nothing in the bottom 20 %.
- **Voices: every role on ElevenLabs eleven_v4** (`eleven_v4`, language bs, mp3_44100_128, stability 0.3, similarity 0.75, speed 1.1; k1/a8 1.0).
  Kenan = Ivan, Amra = Sara, Senad = Dominik (the voice list says "young, casual, calm and friendly", so he fits; Davor is "middle_aged").
  `tools/eleven-v7.mjs` (tri-levata-b's call, minus Scribe and candidates) → `assets/vo-takes/raw/<id>.mp3` (texts in `raw/prompts.json`, characters in `raw/chars.log`);
  free local Whisper (`tools/transcribe.mjs --free`) → `raw/<id>.json`; `tools/v7-pick.mjs` → `assets/vo-takes/<id>.mp3` + `words.json`
  (Whisper words mapped onto the script letter by letter, phrase starts from the signal). config: `voice: { provider: "files", tempo: 1.1, lufs: -19 }`,
  the owner's `voiceEq` on every line, squeeze (maxPause 0.12 → keep 0.10), as tri-levata-b. The edge `voices{}` block is gone.
- **Retime:** everything follows from the new voice through the cues. One cue change: `c.stIn` = min(k3 end + 0.1, sit + 1.11), because the v4 "Daj … to vamo"
  is 1.38 s (v6: 0.91 s) and the picture held 0.63 s after the sit-up. Stalni now comes in on "vamo", as in v6. a7's gap went 2.0 → 1.55, so sent → a7 stays v6's 0.29 s.

Lines sent (first takes, exactly as listed above before any call): 16 calls, **599 characters**.
Retries (one each, the cause fixed first): **a4** `[angry] Fali mi tvoja ruka.` (27), **a8** `[flat, tired] Evo ga opet. Senad u sedam.` (41) = **68 characters**.
**Total 667 characters.** No other retries. Why:
- a4 first take (`[through gritted teeth]`): "Fali" was heard as Fare / Vari / Pari by Whisper medium, Whisper large-v3 AND parakeet. The retry is heard as "Fali" by both Whispers.
- a8 first take (`[flat, sleepy]`): "ga" was heard as byo / be / be by the same three. The retry is heard as "Evo ga opet" by both Whispers.
- Not retried, because the doubt came only from Whisper medium and large-v3 heard the words right: k5 ("No i ti" → "Ma i ti priviđaš"), cta ("Je li … ti i" → exact), cta2 ("Pošaj … frizer u" → exact), k1 ("Fate … se" → "Fejt kratko sa strane"), a3 (all letters present).
- Pronunciation notes for next time are in `.claude/video/elevenlabs-notes.md` (Known problems + call log).

Lines (s): a1 0.05–1.74 · a2 2.09–4.52 · a3 4.82–6.51 · a4 6.81–8.10 · a5 8.39–9.58 · k1 9.73–11.55 · aw 11.67–12.30 · k0 13.15–14.83 · s1 14.95–17.19 (stare 16.72) ·
k2 17.31–19.75 · a8 23.75–25.94 · k3 26.19–27.57 (stIn 27.20) · a7 29.12–30.34 · k5 30.76–32.15 · snap 32.21 · cta 32.71–34.83 · cta2 34.95–37.25 (end 37.85)

Measured:
- `npm run check`: 0 errors (the usual `dead_stretch` warning). 37.87 s (v6 34.0: the v4 takes are longer than the +12–14 % edge voices, even at ×1.1), 1080×1920, 30 fps.
  −14.1 LUFS, peak −1.9 dBFS. No silence ≥ 0.3 s (−45 dB). Every line at −19 LUFS. Voice over music ≥ 21.2 dB. Music is −70 (dead) under a5 and a7, so both dead stops hold.
- Raw takes before levelling (a delivery proxy, not a listen): a5 is the loudest Amra take (−16.8 LUFS raw, f0 p90 391 Hz), aw and a1 are high (f0 ~250–310 Hz),
  a2 is quiet (−27.5), k1 and a8 are quiet and low (−27.9 / −26.6). Because the build levels every line to −19 LUFS, the shout is no louder than the mumble in the mix.
- freezedetect (n 0.001, ≥ 0.3 s): only 0.30–0.37 s holds (chat 2.73 / 3.07, k3 26.77 (0.37, was 0.63 before the stIn fix), a7 tail, shrug, two in the CTA). Same places as v6.
- 0.5 s sweep of the final file: bubbles centred, never at an edge; no black boxes, no empty frames; the CTA in the new order is clean over the fight; the snap smear lands right after "priviđaš".

NOT heard / verified:
- **Nobody has listened to any v4 take.** Words were checked by three free transcribers. Emotion was checked only by loudness and pitch. Not checked by ear: whether
  "[suspicious]" / "[cold, angry]" / "[innocent]" / "[casual, dismissive]" / "[energetic, cheeky]" actually sound that way, accent, odd stress, breaths.
- Not watched in real time or on a phone. No Scribe was used (credits).

Renders: I rendered v7 twice and replaced only my own v7 (the first one, with the 0.63 s k3 hold, is in the session scratchpad). v6 is untouched.

Weakest point: **the levelling.** Every line is normalised to −19 LUFS, so a5's shout and k1's mumble play at the same loudness.

Recommendation (not built): let the shout lines (a5, aw) sit about +2 dB and the mumbles (k1, a8) about −2 dB if the owner hears them as flat. build.mjs has no per-line gain yet, so this needs a small `line.gain` added to the levelling step.

## v8 (owner notes) (2026-12-14): `renders/v8.mp4` (1.15×, 32.64 s) · `renders/v8-1x.mp4` (as built, 37.53 s)

Owner note on v7, quoted:
"from the sleeping scene it is so blank everywhere, we should probably make video 1.15x at least, then i dont know can we fix this blank feeling like nothings happening its a bit boring after that part"

He picked four fixes for the second night (about 20–32 s in v7) plus the speed-up. Only these were built. No ElevenLabs call, no voice line changed (same takes). The one timing change: a8 gap 4.0 → 3.65, because the lapse is 0.35 s shorter, so everything from a8 on comes 0.35 s earlier.

1. **Tight time-lapse** (1.35 s → 1.0 s, `c.lapseEnd = c.lapse + 1.0`). Was `cam(170,150,1.0)`, the wide dark room. Now `lapse8 → lapse8b` = `cam(162,245,1.33) → cam(160,250,1.37)`, a slow push onto the bed with Amra, Kenan, the clock, the calendar and the window.
   To get the window next to the calendar, `#winG` slides 50 units left on the second night only. The window is never visible after the lapse: every second-night camera stops at x ≤ 345.
   The lit cut-out in the night layer (Z 995) is now projected onto the window glass on the wall (Z 1060) at the current camera, so it lines up at this closer framing.
   The room light stays steady. Only the sky cycle (still 2 cycles) and the calendar change. Flip sfx at 0.15 / 0.45 / 0.75 s.
   Limit: the bed (−340…340) and the window (x ≥ 370) are too far apart for a portrait frame. 1.37 is as close as it goes with Amra fully in frame, the whole calendar, and the left pane of the window plus its mullion. The right pane is cut. There is still some wall above and floor below.
2. **a8 in three shots** (no lock-screen hold):
   - `c.read → c.ban` (1.0 s): a punch-in (0.16 s, sharp) on Amra's annoyed half-open eyes ("menace" mood: half lids, angry brows), lit by the phone, with a slow push 2.9 → 3.25.
   - `c.ban → c.kz` (1.11 s): the true-size iPhone comes up with the Novi termin banner centred at screen y 1120, pushing in from scale 2.25 to 2.5. The world behind is soft and dark like Senad's app shot. The banner slides in at c.ban + 0.1, and the stripe runs at c.ban + 0.4.
   - `c.kz → c.sit`: Kenan close on his pillow (face(110,410,3.0 → 3.35, sy 900)), snoring zz and the drool growing (the hook callback). He wakes into k3 in the same shot.
3. **The snatch on "Daj to vamo":** the camera goes from Kenan to a tight two-shot (`grabC` cam(0,330,2.3), kept sharp).
   At `c.grab = sit + 0.22`, his own viewer-left arm (the figure's arm is hidden meanwhile) shoots out to her phone in 0.1 s and comes back with it in 0.1 s. The arm has a horizontal blur (`#ksmear`, up to 14 px) and speed lines behind the hand.
   From `c.got` the phone is in his figure's hands, and she is in "stern" mood, glaring at him. The arm stays above the blanket the whole way (shoulder y ≈ 374 → her phone y ≈ 422; the blanket edge is 476).
   Through the Stalni taps, the world camera pushes `two → two2` (1.9 → 2.15) and the phone rig pushes LOW(1.8,760) → LOW(1.92,748). Neither is locked.
4. **The shrug is a two-shot:** `shrug8 = cam(20,350,1.72)` (was cam(110,358,2.6), Kenan alone). Amra is fully in frame on the left.
   From `c.tw = k5 start + 0.1` she keeps her arms crossed and turns her head back to him over 0.9 s (head −8 → 3, eyes on him, "menace").
   On "priviđaš" her eye twitches: two lid flicks plus a 0.3 s head jitter. Then the cheetah snap as before, now starting from the turned head so nothing jumps.
5. **1.15× on the rendered file:** `setpts=PTS/1.15, fps=30` and `atempo=1.15` (pitch kept). The result came out at −14.3 LUFS, so I added +0.3 dB → −14.0 LUFS, true peak −1.7 dBFS, AAC 256k. `v8-1x.mp4` is kept.

Files: config.js (a8 gap, cues lapseEnd / ban / kz / grab / got / tw / twitch, the flip offsets, a `grab` whoosh at 0.07), lib/budan2d.js (#winG + the projected cut-out, the snatch arm `snatchG`, Kenan drool/zz in kz, Amra's menace / grip / turn-back / twitch, the cameras lapse8 / eye / banW / kz / grabC / two2 / shrug8, SHARP), lib/film.js (rig A banner shot, the soft world behind it, the rig K push).

Lines (s, 1×): a1–k2 unchanged · a8 23.40–25.59 · k3 25.84–27.22 · a7 28.77–29.99 · k5 30.41–31.80 · snap 31.86 · cta 32.36–34.48 · cta2 34.60–36.90 (end 37.50). At 1.15×, divide by 1.15.
Shots in v8.mp4 (1.15×): eye 0.87 s · banner 0.96 s · Kenan with drool to the snatch two-shot ≈ 0.86 s (the snatch itself 0.17 s). They were built at ≥ ~1 s at 1×, so the speed-up puts each just under 1 s.

Measured:
- `npm run check`: 0 errors (the usual `dead_stretch` warning). v8-1x is 37.53 s, −14.1 LUFS. v8 is 32.64 s, 1080×1920, 30 fps, −14.0 LUFS, peak −1.7 dBFS.
- **Frame diff against v7** (mean abs luma per frame, 270×480):
  - 0–21.18 s (everything before the lapse whip, 635 frames): max 0.153, mean 0.029. That is render noise, so it is identical.
  - The a7 shot body (v7 29.40–30.40 against v8-1x −0.35 s): mean 0.88, max 1.72.
  - The CTA (v7 32.67–37.82 against v8-1x −0.35 s): 0.5–5.15 s mean 0.18–0.39, max 0.46. Only the first 0.5 s (the glass fade over the slaps) reaches a mean of 3.1 / max 7.9.
  - Why the shifted parts are not exact: the 0.35 s shift is 10.5 frames, so frames are sampled half a frame apart, and the drift/blink use absolute t. For scale, v7 against itself one frame later gives a mean of 5.0 in that same first 0.5 s, so the difference is sampling, not a change.
- No silence ≥ 0.3 s (−45 dB) in v8.mp4. freezedetect (n 0.001, ≥ 0.3 s): 2.33–2.93 (the chat, as in v7) and 29.53–29.83 (CTA, as in v7). None in the second night.
- 0.5 s sweep of v8.mp4: bubbles centred, never at an edge; no black boxes; no empty frames (the last sampled tile is past the end). The a8 bubble stays up over the Kenan close-up with its tail toward Amra, who is off frame left.

NOT heard / verified:
- Nobody has listened to the 1.15× audio (atempo on ElevenLabs takes: speed, sibilance, whether the CTA still reads). Whisper was not re-run.
- Not watched in real time or on a phone. At 1.15× the snatch is 0.17 s and the eye twitch flicks are about 0.04 s, so both may be too fast to read.
- The CTA timing behind the glass and the music are untouched apart from the shift and the speed-up.

Weakest shot: **the lapse.** It is much closer than v7, but in portrait the bed and the window can't both be big, so there is still wall above and floor below, and the window's right pane is cut.
Recommendation (not built): drop the window to a narrow single-pane one for the second night, or let the lapse pan bed → window over its 1 s, if the owner still finds it empty.
