# Vrati reket: handoff for episode 2 (written 2026-12-16)

Read this first, then `SERIES.md` (bible; some lines are stale, see "Stale docs" below), `REVIEW.md` (14 rounds of owner notes on ep1, the best record of what the owner wants), `NARACIJA.md`, `.claude/video/memory.md` ("Never do" overrides everything) and `.claude/video/elevenlabs-notes.md` (read before ANY ElevenLabs call, append after).

Follow the video-playbook as orchestrator: the owner approves the ep2 SCRIPT before anything is built; builds run in subagents; one render per round (`renders/ep2-vN.mp4` + `-tg.mp4`); after each render, build ONLY the owner's notes (creative fixes are recommended, never built unasked).

## Where ep1 ended
- Final: `renders/ep1-v14.mp4` (48.0 s, 1080×1920, 30 fps) + `ep1-v14-tg.mp4`. Owner approved through v14; not committed yet (the whole `vrati-reket/` folder is untracked; ask before committing).
- Ep1 story: bad guys hold Tarik in the air and shake him ("Četrnaest dana, pet hiljada maraka!" shouted like a drill sergeant) → throw him onto the sofa, which BREAKS → 2nd-person narrator: borrowed money to impress Amra, she left with the sushi driver → "Sad moraš vratit te pare, a jedino što malo znaš je da šišaš" → "A zadnji put si šišao sebe, u osmom razredu" (photo tilts, glass CRACKS) → "Imaš dobar trimer" (split screen: back view, blurred pants trim) → "Dobro, možda malo korišten" (rinse) → Mama: "Tarik, ko su ovi ljudi pred kućom?" / "Klijenti, mama." → "Pozvo si raju, prvo šišanje džaba" / "Došao samo jedan lik" → Haris: "Samo malo sa strane" → stripe through the middle → "Je l' to bilo sa strane?" / "Sad se tako nosi." / Haris: "Ma nosi se u tri pi—" CUT by the glass vote card → narrator "Ahh, nećemo to." "Moraš vratiti dug." "Šta ćeš uraditi? Pozajmi još za mašinice ili šišaj sve iz zgrade za pet maraka. Pišite u komentar."
- **Ep1 vote:** A = "Pozajmi još za mašinice" (dug +500 KM) · B = "Šišaj sve iz zgrade za 5 maraka" (trimerom). Rule: 1 comment = 1 KM off the debt (else computed per episode).

## What ep2 needs from the owner before scripting
1. **Which option won** (A or B) and the % for the recap ("Pobijedilo B · 63%").
2. **Real comment count** → new debt (5.000 − comments, +500 if A won). Also good comment ideas to use ("možda se pojaviš u partu 2" was promised: put 1–2 real commenters' names/ideas into ep2 if the owner provides them).
3. Then pitch the ep2 script (table: who · line · picture) for approval.

## Ep2 shape (proposed, not approved)
- 0–2 s recap: `HUD.recap` "Prošli put…" flash + "Pobijedilo X · NN%" + the counter updating with the comment money (DUG drops). Someone speaks in the first second.
- Branch A (borrowed for clippers): bad guys hand over real clippers, debt +500 → cuts get better → word spreads, the phone/stairs start filling → chaos builds.
- Branch B (whole building for 5 KM): queue of neighbours down the basement stairs, everyone with the trimmer, Mama in the kitchen feeding the queue → more clients than he can handle.
- Both branches end in booking chaos (calls, DMs, people at the wrong time) so **ep3 = the Chairo turn** ("sami se zakazuju"). Chairo is NOT in ep2. Series finale idea: the bad guys book haircuts through Chairo.
- End: same glass vote card with two new options + spoken CTA by the narrator, ~0.6 s after the last word.
- Day counter advances (e.g. DAN 3/14), ZARADIO shows money.

## Project mechanics
- One HyperFrames project for the whole series. `config.js → episode: "ep1"` picks `episodes/<ep>.js` (voice lines, cues, sfx, picture). For ep2: copy `episodes/ep1.js` → `episodes/ep2.js`, set `episode: "ep2"`. Renders are named by episode.
- Engine: `lib/engine2d.js` (camera, whips, motion blur, bubbles, `drawArm` with a reach limit), `lib/people2d.js` (figures, moods incl. terrified/nervous/disappointed/hopeful/cool/angry, `noLegs`, clean `solidBack()` back hair, `HAIR.botched`), `lib/cast/cast.js` (Tarik, bad guys `CAST.BG`, Mama, Haris, Amra, sushi driver), `lib/set/basement.js` (sofa states `ok|broken|breaks` → ep2 uses `sofa: "broken"`; photo state `posePhoto(t,{tilt,crack})` → keep it crooked + cracked; `shop: [...]` upgrade slot), `lib/set/house.js` (bathroom, exterior, kitchen, street), `lib/set/props.js`, `lib/hud/hud.js` (`HUD.bar`, `HUD.count`, `HUD.vote` with `litA/litB` and `hard` cut-in, `HUD.recap` stub), `lib/film.js` (plain group-chat screen).
- Build: `npm run build` (tools/build.mjs: voice → cues → music dead stops → mix; supports `line.at`, `line.fadeUnder`, per-line squeeze; saved master gains), `npm run check` (0 errors required), `npm run render` (`--no-browser-gpu`). Telegram copy: `ffmpeg -i in.mp4 -vf scale=1080:1920,setsar=1 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 192k out-tg.mp4`. `maxLength` in config.js (49) blocks longer builds: raise it only when needed.
- Stop any preview/check processes (and their headless Chrome) you start.

## Voices: edge-tts stand-ins until the owner says "generate" (owner rule, ep2 r2, 2026-12-16; replaces "ElevenLabs v4 is ON")
NO ElevenLabs call unless the owner says so for that episode / round. New or changed lines get a free edge-tts stand-in (tools/tts.py → `assets/vo-takes/edge/<id>.mp3`, bs-BA-GoranNeural / hr-HR-SreckoNeural, never sr-RS), pointed at by `voice.map` in the episode file; existing ElevenLabs takes stay on disk and keep playing for unchanged lines. When the owner says generate: make the EL take as `assets/vo-takes/<id>.mp3` and delete that line's `voice.map` entry. The table below is the ElevenLabs cast for when that happens.
| Role | Voice | ID | tempo |
|---|---|---|---|
| Tarik (in scene) | Ivan | `jJ1MUnCKtrOI23TlUUHc` | 1.12 |
| Narrator (2nd person, all narration + CTA) | Dominik | `5yVJCbHWDunWzfyT4PLW` | 1.18 |
| Bad guy 1 | Davor | `kpx2bGcCm6NK1UJ5jxMH` | 1.0 (drill-sergeant shout on the intro) |
| Haris | Slobodan | `adxhr4Ei7ASJ3Cz7fxwX` | 1.12 |
| Mama | Sara | `4vkn1E85GfXGoH86xgU7` | 1.12 |
| 3rd bad guy (ep2, from r9) | Jusuf | `mP6GNwIkel9neaN9zZIg` | 1.0 (calm, deep, mocking; Martin `CgDf4YS1Sotf0h6n2vtV` until r8) |
| Client 3 (ep2) | Marko (Conversational, Detached) | `peXmQaCErbfrWCM5FqjH` | 1.12 (r11; Adnan `FXFcxnjikw0naYO1PPrU` until r10: echoey, avoid) |
- Tools: `tools/eleven-v7.mjs` (calls), `tools/v7-pick.mjs` (picks takes → `assets/vo-takes/`, keeps hand-fixed `words.json` entries that have a `note`), prompts in `assets/vo-takes/raw/prompts.json`. Owner's voiceEq in config.js. Key in repo-root `.env` (never print/commit).
- Credit rules: ONE take per line, check with free local Whisper (`transcribe.mjs --free`, large-v3 for doubtful lines), max ONE retry only if clearly wrong, log every call. Whisper often mis-splits words (digits, "u raditi") → fix word times by hand, keep the raw whisper json.
- Ep1 used ~1,330 characters total.
- Open listening check from ep1: the CTA's "Pišite" might sound like "Tišite".

## Owner preferences learned on ep1 (apply to ep2)
- Stakes must look dangerous (bad guys physical: lifting, shaking, breaking furniture), not casual.
- Narrator speaks TO Tarik in 2nd person ("posudio si…"), different voice from Tarik. Lines connect logically ("Sad moraš vratit te pare…").
- Tarik's face follows each beat: smirk ONLY when things go his way or he's cool; otherwise terrified/disappointed/nervous/scared.
- Reaction gags get time: pause the music, visible head + eye moves (~0.5 s down, hold, ~0.4 s to camera).
- Crude jokes are implied, not shown/said: blur patches, cut-off swears ("u tri pi—"), bubbles censored with ***.
- 4th-wall narrator asides work ("Ahh, nećemo to.").
- Options/CTA wording must sound like natural street talk (owner rejected "šišaj zgradu" and "za petaka" → "šišaj sve iz zgrade za pet maraka"). English "part" instead of "dio" on the card.
- Glitches the owner spots: extra legs, specks in hair, arms too long/crossing, camera idle-roll making edges twitch, spaced "5.000". All fixed at the source; don't regress.
- Keep framing tight (svadba lesson), something new every ~0.7–1 s, no dead air > ~0.3 s.

## Stale docs to fix when starting ep2
- `SERIES.md`: vote copy still says "DIO 2 / dijelu 2" (now "PART 2 / partu 2"); "free edge-tts only" (now ElevenLabs v4); add the cracked photo state; episode log should point to `ep1-v14.mp4`.
- `SPEC.md`: still describes the ep1-v1 shot list (burek message, old CTA). Write a fresh `SPEC` section or `episodes/ep2` spec instead of trusting it.
- Only `ep1-v14*` remain in `renders/`; earlier versions are gone.
