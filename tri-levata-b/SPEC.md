# STYLE OVERRIDE (owner, 2026-12-14): build this film in the kod-njenih/ style, copied FULLY.
This variant (tri-levata-b) replaces every ja-sam-prvi look/sound choice below with kod-njenih's. Where this block and the rest of
the SPEC disagree, THIS BLOCK WINS. Story, script and selling point are unchanged (same as tri-levata/ v2).
- Look/engine: kod-njenih (lib/njenih2d.js world, people2d.js, film.js, fit.js, iphone.js, screens.js; its drawn 2.5D cartoon, matte
  bright colours, warm wood floor, its camera flow: pans, pushes, whips, no slideshow cuts). Leo/levati/cura drawn in that style.
- Dialogue = speech bubbles in kod-njenih's style (centred, large, in the safe zone); NO moving mouths. Narration (if any) no bubble.
- Frame 0: someone speaks in the first second, open mid-story; the headline FRIZER, 19:55 / CURA ČEKA U AUTU. only if kod-njenih's
  look has an equivalent; otherwise designed in kod-njenih's type style.
- Fantasy genre break, snap back, booking, 20:00, 09:00 bench: same beats, drawn in kod-njenih's style; the HUD gets kod-njenih's fonts.
- Sound: kod-njenih rules: a REAL recorded track already in the repo (kod-njenih assets/audio/music-funk.wav, with stops on the big
  beats like kod-njenih's music.edit.stops), no synth music, no ambience beds; SFX always below the voice.
- Voices: edge-tts stand-ins as in kod-njenih (bs-BA-GoranNeural, hr-HR-SreckoNeural; never sr-RS); no "!" "?" "." inside a TTS line.
- End: kod-njenih's end card (chair mark, "Napiši u komentare", big FRIZER, "besplatno" pill), no spoken line, as in kod-njenih.

# Chairo — "Tri levata u 19:55" · SPEC

Source: idea 1 in `ideas/2026-12-14-3/ideas.md`, the OWNER'S OWN idea, in his words: "imao sam zakazano sa curom u 8, ali 3 levata
ulaze i salon ni ne pitaju, morao sam da ih prebijem da bih bio slobodan". Picked directly 2026-12-14; no directions round.
Shape (round 2026-12-14-3): real shop moment → the barber's fantasy (what he WANTS to do) → hard snap back to common sense →
the real move that works (Chairo link) → payoff. Barber POV, so it speaks to barbers (leads).

GOAL:
Every barber has lived it: 19:55, you're done, she's waiting in the car, and three guys walk in without even asking if you work.
The viewer feels the rage, gets the cartoon revenge (a full fight-game genre break), then the snap: Leo just points at the booking
link on the door. They book sutra 09:00, he's out at 20:00 sharp, and next morning they're sitting on the bench like angels.
Viewer (barber) leaves with: a link on the door sends them to tomorrow, and you go home on time without losing three clients.

AUDIENCE:
Barbers/shop owners in BiH + diaspora (they see themselves at once) and young guys (20s) who will recognise the levati.
TikTok/Reels/Shorts, sound on, Bosnian ijekavica, Sarajevo street talk. Young and raw, NOT boomer, NOT sitcom.

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, ~32–38 s (ja-sam-prvi length). Every time comes from the voice (config.js → cues).

ONE SELLING POINT:
The shop's booking link (`chairo.app/book/<code>`, here printed as a sticker on the shop's glass door): client picks barber →
service → day & time → "Termin je zakazan". Today is full, the first free slot is sutra 09:00. Leo leaves on time and still keeps
the three clients. Real web-booking copy only (same screens as kako-radi / dijaspora-leo `lib/film.js`).

LOOK:
EXACTLY ja-sam-prvi (flat drawn 2D: `ja-sam-prvi/lib/world2d.js`, `people2d.js`, matte colours, no glow, its shop with the warm
wooden floor). Fast: punch-ins on whoever talks, whips between places, speech bubbles for every in-scene line, something changes
every 1–2 s, every shot ≥ ~1 s. Frame 0 headline designed into the world (ja-sam-prvi `.hk .tape` style): red tape "FRIZER, 19:55"
+ gold label "CURA ČEKA U AUTU."
Fantasy = a full GENRE BREAK done properly: lights flicker, the frame tints, a fight-game HUD (two health bars "LEO" vs
"LEVATI ×3", round timer, combo counter, a third small bar "CURA" = her patience draining with every honk), big slanted
fight-game type, hit-flash frames, speed lines, screen shake. Original design: no logos, fonts, characters or announcer phrases
from any real game (no "FINISH HIM", no "FATALITY", no "K.O." font copies; our own Bosnian announcer words).
Cartoon slapstick: stars and birds circling heads, squash and stretch, nobody bleeds, nobody is really hurt.
Snap back: one hard cut, normal light, HUD gone, the three exactly where they stood. Night exterior: dark street, the cura's car
with headlights at the kerb. Morning: the same shop, daylight, wall clock 09:00.
End: glass quick CTA over the still-playing last scene (template `cta: { quick, glass }`; no logo, no counter).

OBJECTS:
- Leo (barber, POV, ~27): the ja-sam-prvi Leo, IDENTICAL look (recurring 2D barber). Cordless trimmer, black cape, spray bottle,
  jacket + car keys at the end. Mouth moves only on his own lines.
- Levat 1 "Glavni" (front, loudest): tracksuit, cap backwards, chewing gum, phone always in hand.
- Levat 2: puffer jacket, chain, hands in pockets, leans on the counter like he owns it.
- Levat 3: the quiet one, hood up, picks his nose in the snap-back.
  All three: overgrown hair (they need a cut), 20s, real street look, not clowns.
- Cura: only in the car (silhouette + hair, lit by the dashboard), honks; seen once properly at 20:00 when he gets in.
- Shop (ja-sam-prvi shop): wall clock analog (19:55 → 20:00; 09:00 next morning), barber chair, mirror, glass door with a sticker
  "ZAKAŽI ONLINE" + QR + "chairo.app/book/LEO" (shop's own print), OTVORENO/ZATVORENO sign, light switch, bench by the window.
- Levat 1's phone (lib/iphone.js, HELD in his hand, never floating): web booking: Leo → service → today greyed/full →
  Sutra · 09:00 → "Termin je zakazan".
- HUD (fantasy only): health bars, names, round timer "19:56", combo counter, CURA patience bar, announcer words as big type.

MOTION:
ja-sam-prvi rules: one paused GSAP timeline, cues from words; punch-ins on the talker; whips with whoosh between places; bubbles pop
on the line and leave at its end; phone always HELD in a hand inside the scene; taps = finger dot + click, next screen ≤ 0.05 s
after the press; every shot ≥ ~1 s; no linear motion; screens via Screens.reveal(). Fantasy: snappier (hit-stop freezes of 2–3
frames on impacts, shake, speed lines), still every shot ≥ ~1 s. Snap back: hard cut, a beat of dead-pan stillness ONLY in the
picture (the sound keeps going: the record scratch / ambience), then the next line starts at once.

SHOTS (by voice line):
  v01  0 s: Leo mid-move, brushing off the last client's neck / unclipping the cape, clock 19:55 behind him, the car's headlights
       through the window. Headline FRIZER, 19:55 / CURA ČEKA U AUTU. complete on frame 0 · Leo to camera, fast.
  v02  the door bangs open (bell), the three walk straight in, no greeting, Levat 1 already pointing at the chair · bubble.
  v03  punch-in on Leo's face, to camera, flat rage · bubble.
  v04  Levat 2 drops into the barber chair himself · bubble. Outside: HONK (car flashes its lights).
  v05  close on Leo, eye twitch, the light starts flickering · bubble (the card's ★ line).
  FANTASY (no dialogue except the announcer, ~5–6 s): ANN1 "RUNDA PRVA!" → HUD slams in, Leo vs LEVATI ×3 · Levat 1: trimmer
       uppercut, he spins up and lands with a clean stripe shaved in, stars · Levat 2: the cape as a whip, he's rolled up like a
       burek-free burrito and spins out the door · HONK in the fantasy too: CURA bar drops, Leo goes faster · Levat 3: spray bottle
       to the face, he slips on the wet floor and flies up · ANN2 "ZAVRŠI GA!" · mid-air, Leo gives him a perfect fade in a blur
       of speed lines, he lands on the bench sitting, perfect hair, dizzy birds · ANN3 "SAVRŠEN FADE!" · combo "3 HIT".
  SNAP  record scratch, hard cut: normal light, all three exactly where they were, Levat 3 picking his nose.
  v06  Levat 3 (finger still in the nose) · bubble.
  v07  Leo points over their heads at the sticker on the glass, punch-in on the sticker · bubble.
  v08  Levat 1 scans it, his phone (held): web booking, today full → Sutra 09:00 → "Termin je zakazan" · then his bubble, outraged.
  v09  Leo already in his jacket, keys swinging, flicks the light switch: the shop goes dark on the line · bubble (the best line).
  20:00  outside: he locks the door (ZATVORENO), the clock through the glass at 20:00, he jumps into the car, the cura smiles.
  whip → next morning, daylight, the wall clock 09:00: the three on the bench in a row, sitting up straight, hands on knees.
  v10  the three in unison, polite · one bubble with three tails.
  v11  Leo at the chair, cape snapped open, to camera · bubble (the payoff).
  v12  glass quick CTA over the morning scene (Levat 1 in the chair getting his nula) · Leo's CTA line.

SOUND:
Voice: edge-tts stand-ins only (memory 2026-12-13: no ElevenLabs until the owner asks), every line transcribed back with
`tools/transcribe.mjs --free` and matched word for word. Distinct voices: Leo, Levat 1 (loud), Levat 2, Levat 3 (slow, dumb),
announcer (deep, pitched down, big reverb tail). NO GAPS between lines (gap ≤ 0.1 s, replies overlap where someone cuts in); fast,
attitude, never slow/sighing.
Music (synthesized in tools/build.mjs): shop part = a driving trap/drill beat (~140 BPM half-time feel, 808, hats) with tension;
FANTASY = a hard switch to an arcade fight track (fast chiptune lead + big drums, ~170 BPM) with hits on every impact;
SNAP = record scratch + the music cuts dead for the deadpan picture (≤ 0.4 s, the ambience/scratch keeps sound going), then the
beat comes back on v07; lifts on "Jer je danas cura", stays up through the morning payoff and the CTA.
SFX (repo sets first: _template/assets/sfx, ja-sam-prvi/assets/sfx, kosa-raste, chairo-307; else CC0): door bell + bang, car honk,
clipper buzz, punch/impact hits, cape whip crack, spray squirts, slip + thud, cartoon boing/birds, light-switch clack, door lock,
car door, ting/tap on the phone, whooshes on whips. One sound per beat; announcer words land on the big type.

BANNED:
House list + memory.md "Never do". Specific: no boomer/sitcom staging (no laugh track, no "pa šta je ovo" uncle lines, no bosses,
cops, old men); no slow or sighing delivery, no silent beat before a line; no blood, no real injury, no weapons other than the
shop tools played as cartoon; no copied game assets/fonts/phrases ("FINISH HIM", "FATALITY", Mortal Kombat/Street Fighter look);
no rakija/alcohol (halal); no WhatsApp/IG marks; no logo on the end; no "još N mjesta"; no "aplikacija za frizere" pitch; don't
say "besplatno" outside the CTA chip; Leo never looks rude to paying clients in the real world (he's firm, they're the levati);
no floating phone; no barber-side "Novi termin" insert while the levat books (memory 2026-12-10).

QA (check these moments in snapshots):
frame 0 (headline readable, sound off) · v02 the three in the door · v03 punch-in · v05 flicker · fantasy: HUD slam, each hit,
"ZAVRŠI GA!", mid-air fade, "SAVRŠEN FADE!" · snap (nose) · v07 sticker readable · v08 each booking screen + "Termin je zakazan" ·
v09 lights off · 20:00 car · 09:00 bench · v11 payoff · CTA.
