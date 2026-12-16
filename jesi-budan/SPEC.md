# Chairo — "Senad, jesi budan?" · SPEC

Source: idea 1 in `ideas/2026-12-14-4/ideas.md`, picked by the owner 2026-12-14 (ideas/log.md). Concrete idea → no directions round, no gates; build to v1.
Shape (round 4): PAIN in second 1 → REWARD (a clear joke) → RE-HOOK → REWARD → Chairo TURN → PAYOFF ★ → FRIZER CTA.

## STYLE = kod-njenih/, copied (owner's order)
Look, pacing, characters, structure of `kod-njenih/` (BRIEF.md, config.js, index.html, lib/). Engine base = `tri-levata-b/` (kod-njenih's
engine already restyled: `lib/levati2d.js` world + multiplane camera + centred speech bubbles, `people2d.js`, `film.js`, `fit.js`,
`iphone.js`, `screens.js` with `reveal()`, `tools/build.mjs` with edge mix + `line.speak` + music stops, frizer-me-ostavio glass CTA).
- Flat drawn 2.5D cartoon, MATTE bright colours, no glow/bloom/sheen. Fast: punch-ins on whoever speaks, camera ALWAYS moving
  (drift, push, pan, whip with motion blur); no slideshow cuts; every shot ≥ ~1 s; something new every ≤ 1.5 s.
- Dialogue = kod-njenih speech bubbles (centred, large, in the safe zone). NO moving mouths. Text read off a phone = the phone itself
  is the text (big readable chat/notification), plus a bubble only if it reads better.
- People breathe, blink, react all the time. No floating hands (forearm + sleeve + body), nothing clips through blankets, pillows, chair, cape.
- Real recorded track `music-funk.wav` (kod-njenih), with DEAD STOPS on the big beats (`music.edit.stops`); no synth music, no beds.
- Safe zones: readable stuff in x 108–972, y 192–1728; nothing key at x > 900, y 650–1600 (app buttons) or in the bottom ~20 %.

## GOAL
Every barber knows the 3 a.m. client DM. Here it's read by his girlfriend, out of context, and every message sounds like an affair.
Viewer laughs (everyone), barber sees himself (leads), and leaves with: clients book themselves in Chairo, the phone lights once, quietly.

## AUDIENCE
Barbers/shop owners in BiH + diaspora; young couples. TikTok/Reels/Shorts, sound on. Bosnian ijekavica, raw young tone, not sitcom.

## OUTPUT
HyperFrames, 1080 × 1920, 30 fps, ~32–38 s. Every time comes from the voice (config.js → cues).

## ONE SELLING POINT
The client books himself in Chairo (sees only free times + price, taps one → "Zakazano"); the barber gets one quiet push
"Novi termin · Senad: Fade, uto 29.12. u 07:00". Payoff: the barber makes Senad a Stalni termin (every 2 weeks) — the barber makes it, app truth.

## CAST (recurring look from the kod-njenih family people2d.js — keep Kenan identical to the latest 2D Kenan if one exists)
- **Kenan** (barber, ~27): asleep face-down/side, drooling, a snore. Mouth closed except the drool. In the shop: apron, cordless trimmer.
- **Amra** (his cura, ~25): reads his phone in bed, propped up on an elbow / sitting against the headboard (NOT flat), lit only by the
  phone. Face goes calm → suspicious → betrayed → murderous. In the shop: sits on the bench, arms crossed, staring at Senad the whole cut.
- **Senad** (client, ~24): innocent, a bit nervous; shirt + tie under the cape (job interview). Messy overgrown hair before.

## OBJECTS
- Bedroom at night (base on `frizer-me-ostavio-b/lib/world2d.js` bed/blanket): bed, two pillows, nightstand with Kenan's phone, an
  ANALOG clock on the wall (02:47; hands readable), window with night sky. Light: dark blue room, phone light warm-white on Amra's face.
  "Lights on" (re-hook) = bedside lamp on, the room flips to warm bright.
- Kenan's phone (lib/iphone.js, HELD in Amra's hand, at true scale, punch the CAMERA in to read): lock screen banner, then a generic
  messenger chat (not WhatsApp/Viber/iMessage look) with Senad, history already there, she scrolls up. No emoji glyphs (draw 🥺 as a
  small drawn face or drop it).
- Shop (kod-njenih shop: warm wood floor, matte walls, mirror, chair, bench, analog clock 07:00).
- Senad's phone (held by Senad in the chair): real Chairo client screens from lib/screens.js: Kenan → Fade (price in KM) → only free
  times → "Zakazano".
- Kenan's phone, 2 weeks later 02:47: one quiet "Novi termin" banner (real iOS banner at true scale, established look).
- Kenan's phone, payoff: Stalni termin flow lifted from `stalni/lib/scenes.js` (Senad → Svake 2 sedmice → utorkom u 07:00 → Pošalji).

## SHOTS (by voice line — see NARACIJA.md for the exact lines)
- a1 (0.0 s, frame 0 already lit): dark bedroom, push in; phone lights up Amra's face, banner "Senad · jesi budan?" big on the phone.
  Clock 02:47 visible. Kenan asleep next to her. **PAIN in second 1.**
- a2/a3/a4: she opens the chat, scrolls UP through old messages; ONE punch-in on her face after each line, each harder (eyebrow,
  eye twitch, nostrils). Cutaways to Kenan drooling, snoring, a happy sleep smile. Gag every ~1.5 s.
- a5 RE-HOOK: lamp ON (hard light flip), she shoves the phone into his face: "Ko je Senad?" (bubble, big). Dead music stop.
- k1: Kenan, eyes still closed, sleep-talking: "Fade. Kratko sa strane." (bubble). Amra's face: confusion. Music back.
- WHIP to the shop, 07:00 next morning (clock). Senad in the chair in shirt + tie, Kenan cutting, Amra on the bench staring, unblinking.
- s1: Senad, innocent: "Brate, razgovor za posao u osam." Punch-in on Amra: she does not blink. Senad glances at her, swallows.
- k2 TURN: Kenan: "Brate, od danas se zakazuješ u Chairu." Senad's phone (held): Kenan → Fade → free times only → taps 07:00 → Zakazano.
  App sequence with ONE person (Senad). Tap answered ≤ 0.05 s. No holds.
- WHIP: time-lapse 2 weeks (calendar/clock read), night bedroom again, SAME framing as frame 0 (callback). 02:47. Kenan's phone on the
  nightstand lights up ONCE, quietly (soft single buzz, no ping storm). Amra, half asleep, reads it.
- a6: Amra reads, flat: "Novi termin. Senad. Utorak u sedam." Banner big enough to read.
- Kenan wakes, SITS UP, takes the phone, makes Senad a Stalni termin (every 2 weeks, utorkom 07:00) — Amra looking over his shoulder.
- a7 ★ PAYOFF: Amra: "Znači ozbiljno je." Kenan's face to camera.
- CTA (spoken by Kenan, frizer-me-ostavio glass CTA over the still-playing bedroom): see NARACIJA.md. Film ends ~0.6 s after the last word.

## SOUND
music-funk.wav at a fixed level, ≥ 20 dB under the voice; dead stops on "Ko je Senad?" and on the ★ line's beat before it.
SFX (one per beat, real, soft, full tails, always below voice): phone buzz, snore, drool drip, lamp click, whoosh on whips, clipper hum,
taps, one quiet buzz for the 2-weeks-later push. Voice lines run nearly end to end (gaps ≤ 0.15 s), replies cut in.

## VOICES (edge-tts stand-ins ONLY — no ElevenLabs until the owner asks)
Kenan bs-BA-GoranNeural · Amra hr-HR-GabrijelaNeural · Senad hr-HR-SreckoNeural raised (+Hz, younger). Never sr-RS.
Spoken text: no "!" "?" "." inside a line, no comma before a trailing "brate"; write "Čeiru" for TTS only. Bubbles keep punctuation.

## BANNED (memory.md Never do — highlights for this film)
App used lying flat in bed (Kenan and Amra sit up/prop up before touching the phone) · notifications arriving retroactively (the old
messages are chat HISTORY she scrolls) · blown-up notifications drawn inside the phone (true scale, camera pushes in instead) · the
.hshadow dark box with held phones · phone floating alone filling the frame · titles/labels above the app flow · moaning slow delivery,
silent beats before a line · digital clocks · glow · checker floors · shots < 1 s · invented app copy · religious/flag markers, alcohol.

## QA (snapshots)
0.0, 0.5, each a-line punch-in, the lamp flip, k1, the shop arrival, s1, each tap on Senad's phone, Zakazano, the 2-weeks push,
the Stalni termin screen, ★ line, CTA mid + last frame. Full-file sweep every 0.5 s before delivering.
