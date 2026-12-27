# Kod zubara · SPEC

Every line, picture and sound: `NARACIJA.md` (v1, approved by the owner 2026-12-27, "ok go build it"). **Not one word changes, no joke is added.** This file says how to build it.

**GOAL:** laugh → "that's exactly how it is" → send it to your barber, or to the friend who is afraid of the dentist.
**THE POINT:** a barber can't even sit at the dentist's without somebody wanting a slot.
**APP TEST:** everybody asks him for a slot, even with his mouth full. In Chairo they see what is free and book it themselves, so nobody has to ask him any more.
**OUTPUT:** 1080x1920, 30 fps, about 39 s with the outro. No music. Free edge-tts voices.
**CLARITY RULE:** frame 0 without sound: this is a dentist's AND the man in the chair is a barber. By 8 s: the dentist asks for a slot with his fingers in the man's mouth. By 16 s: that drill is why he shouts "IMA!". By 25 s: Chairo = they book it themselves.

## BASE (in place, runs with `npm run build`)
- `episodes/kod-zubara.js` lines + gaps · `kod-zubara-cues.js` named moments · `timing.js` generated. **Both are LOCKED.** Picture and sound hang on `c.*`, never on typed seconds. A new cue = one new line at the end of the cue file, made from existing cues.
- `lib/engine2d.js` (world, camera, bubbles), `people2d.js` (figures), `kit2d.js` (helpers, hands), `handphone.js` (the proven phone hand: never redraw it), `iphone.js`, `film.js` (outro, done), `lib/cast/cast.js` (still kolika-je-plata's cast: adapt), `lib/app-screens.js` (still Edin's booking), `tools/`.
- Best model, READ ONLY: `../kolika-je-plata/episodes/plata-picture.js` (same engine, people stacked round a chair, faces, arms `limb` / `armP`, phone beside the head), `../kolika-je-plata/snaps/key-sheet.jpg` (the look to hit), `../hrabar/episodes/hrabar-picture.js` (a man getting out of a chair, phone held to us), `../sjedi/`, `../platio-na-maturi/`.

## WHO TALKS TO WHOM
- Kenan talks to US only in l1: face straight to the camera, no bubble. From `c.open` on he talks with eyes, hands and body.
- The nurse talks to US only in cta, no bubble. Everything else has a bubble beside the speaker's head.
- The bubbles show the numb spelling: "Fami fakažite!", "FAIRO!"; the last line is clear since v6: "Napokon… mir." Then "Aaa, Chairo! / Sami zakažemo!".

## THE SET: a small, clean, friendly dental practice, daytime, full light
Front view, like the barber chair in our other films, but unmistakably a dentist's:
- **The chair** in the middle: high padded back with a separate **headrest**, colour strong mint/teal, reclined towards us: he half lies in it, legs stretched out to us on the leg part, shoe soles at the bottom of the picture. It must be tall enough to climb.
- **The lamp:** a big round/oval dentist's lamp on a jointed arm from the upper right, above his head. It is ON (warm glow, no glare over faces). It can swing (`c.lamp`).
- **The unit:** a small round tray on an arm beside the chair with three or four instruments standing in it and a cup of water; the hose and handpiece of the drill hang there. The tray can rattle (`c.tray`).
- Wall: light tiles up to shoulder height, plain pale colour above, one poster with a big smiling tooth (no lettering), a shelf with plaster teeth or a jaw model, a small window or cabinet. A **door** (half glass) back left to the waiting room, closed until `c.door`. No logos, no real brand, no clock.
- Not cold, not scary: mint, cream, pale blue, wood. Colours far away from our barber shops (striped wallpaper, plank floor), so nobody thinks it is the shop.

## CAST (no two people share hair + clothes colour)
- **Kenan**, identical face, hair and yellow T-shirt as in kolika-je-plata / sjedi. He has come straight from work: over it his **black barber's apron** with "BRKO BARBER" on the chest and a pocket with a **comb and scissors handles** sticking out. A small pale blue **paper bib** on a chain, worn so that lettering or pocket stay visible in frame 0 (the bib may sit a little lower or smaller than in real life). If it doesn't all read at 300 px width: comb + scissors big beats lettering.
- **Zubar**, about 40, a kind round face, warm eyes, light mint or white tunic, thin blue gloves on both hands, paper mask pulled down under his chin. His hair is **months overgrown**: over the ears, over the collar, sticking out at the sides, a fringe he blows out of his eyes. One look and we know why he asks. Not a mad professor, not old, not grey.
- **Sestra**, about 35, dark hair in a neat bun or ponytail, coral/pink tunic, quick eyebrows, the clever one of the room.
- **Čovjek**, about 45, stocky, short beard, dark green jacket, one hand on his swollen cheek the whole time (a slightly thicker cheek is enough). Film quality like the others.
- New faces needed for Kenan: **mouth wide open** ("aaa", with tongue and upper teeth, clean and friendly), the same with mirror and gloved fingertips in the corner of the mouth; **numb**: one half of the face hangs (corner of the mouth down, cheek slack, that eyelid half shut), both closed and talking; **numb and happy** for l18.

## SHOTS
People big: the speaker's head + torso fill the frame; bubble beside the head, top at y ≥ 420; nothing important in the bottom 20 %. Straight cuts, gentle pushes, no whips, no rolls, no fades. Something new every ~0.7-1 s. Everybody has a clear place: **zubar left of the chair, sestra right of it, čovjek at the door, from `c.enter` on behind zubar on the left.**
| Cue | Framing and acting |
|---|---|
| 0 → `c.in2` (l1) | Frame 0 = thumbnail, full light, he is already talking: Kenan big in the chair, lamp above him, tray at the side, comb and scissors in the pocket. Hands folded on his belly; on "Kad si frizer" one thumb at himself or his apron. On "Evo, gledaj" (`c.evo`) his eyes go to the left: somebody is coming. |
| `c.in2` → `c.k3` (l2) | Zubar leans in from the left with the small round mirror in his gloved hand, friendly; sestra is in the picture on the right, busy with the tray. On "Zini" (`c.zini`) he opens his own mouth a little, as dentists do. `c.open`: Kenan opens wide. `c.tool` → `c.toolIn`: mirror and two fingertips go in. |
| `c.k3` → `c.k4` (l3) | ★ Closer, two heads. The hand STAYS in the mouth while he asks, chatty, looking at Kenan's hair rather than at his teeth. `c.hair`: his free hand goes to his own overgrown hair. Kenan's eyes: to him, then to us. |
| l4 | ★ Close on Kenan, mouth full. `c.wag`: a clear wagging index finger in front of him, twice, side to side = no. Small head shake. Eyes to the dentist. The free voice's "A-a" is weak: the finger must say it alone. |
| l5 | Zubar leans even closer, ear first, honestly didn't get it. The mirror is still in. |
| l6 | `c.k6`, `c.no2`: whole head and both flat hands, crossing in front of his chest: NO. Wider frame. |
| l7 | Sestra leans in from the right over the tray, delighted, two instruments in her hand. Kenan's eyes snap to her. |
| l8 | `c.door`: the door opens, čovjek leans in, hand on his cheek, big in frame. `c.enter`: he walks in. |
| l9 | ★ Zubar, close: truly sad, like a boy whose ice cream fell down. The mirror is out by now (Kenan's mouth stays open). In his right hand the drill, held up without thinking. `c.drill`: on "nema" it starts. He doesn't notice. |
| `c.tip` → `c.climb` | ★ Kenan's face big, the drill comes in from the left, blurred tip, a good hand's width away from his face; his eyes go cross-eyed on it (`c.near`). |
| l10 | ★ THE BIG MOMENT, a tall frame: `c.climb` he pushes himself up the chair BACKWARDS, heels kicking, feet in the air, over the headrest, arms round the lamp's arm. `c.lamp` the lamp swings, `c.tray` the tray jumps and the instruments rattle, all three jump back with their hands up. `c.top`: he sits on top of the headrest, knees at his ears, holding on to the lamp. |
| `c.stop` → `c.k11` | `c.stop`: the drill runs down. `c.quiet`: nothing moves but the lamp, once, a little. Three faces look up at him. |
| l11 | ★ Closer on him up there, proud that he has found the solution, half his face hangs. |
| l12 | Zubar (without looking away from him) to sestra. She frowns: she is working it out. |
| l13 | ★ `c.pocket` hand into the apron pocket, `c.phone` phone up beside his face, screen to us: the real page "Podijeli salon" with the QR code of Brko Barber. Big enough that the QR and "Podijeli salon" read. |
| l14 | ★ Sestra: it dawns on her, finger up. Then she tells the others. `c.scan`, `c.scan2`, `c.scan3`: three phones come up towards his phone, one per person. |
| l15 | Zubar big, his phone beside his head (about 700 px wide), one complete action: Friday "sve zauzeto" (`c.full`), rolls on to Saturday (`c.roll` → `c.sat`), 10:00 (`c.ten`), `c.tap` "Zakaži · 20 KM", `c.ok` "Zakazano". His face lights up. |
| l16 | `c.k16`: straight cut, sestra and her phone: "Vidimo se u ponedjeljak u 17:00." |
| l17 | `c.k17`: straight cut, čovjek and his: "Vidimo se u utorak u 12:30." His hand is off his cheek for the first time. |
| `c.quiet2` → l18 | ★ The room again: three people, three heads bent over three phones, nobody looks at Kenan on his headrest. He looks at them, one after another. `c.slide`: he slides down the back of the chair into the seat (`c.seat`). |
| l18 `c.k18` | ★ Closer: hands on his belly, legs stretched out, half a face happy. "Napokon…" On "mir" (`c.mir`) his eyes close. |
| cta `c.kcta` | Same room: sestra leans in from the right, to us, Kenan blissful beside her. Sharp first, from `c.cta` the outro of `lib/film.js` (blur over 0.8 s). |

## PHONES (app truth: NARACIJA.md; source read only: `~/dev/personal/bsaas-app`)
One phone per person, four in all, each with its own frame colour or case. Real proportions, never enlarged type: size comes from the camera. Status bar 10:40, story day Wednesday, 13 January 2027.
1. **Kenan:** `share-shop-modal.tsx` as staff of his own shop: "Podijeli salon", intro, "Kod salona" + code BRKO, the QR card. The page may be scrolled so that title and QR are both visible, as a real phone would show it. The QR is a real, scannable code for `https://chairo.app` (never an invented shop link).
2. **Zubar:** time step of `booking-flow-modal.tsx`: "Kenan mi radi / fade, / u petak", the day wheel on Petak / 15. januar, the line "Petak, 15. januar · sve zauzeto" and what the app really shows on a full day → Subota / 16. januar, 10:00 → "Zakaži · 20 KM" → "Zakazano / Vidimo se / u subotu u 10:00."
3. **Sestra, čovjek:** the confirmed screen only: "u ponedjeljak u 17:00.", "u utorak u 12:30."

## MOTION
Mouth moves only on the speaker's own line. Hands steady, no jitter, no idle loops. Bubbles stand still. Elbows slightly outward, never change side; arms never cross a face (except the fingers in the mouth); no arm longer than its reach; no drawing swaps mid-move. The wagging finger must never read as a middle finger (`pointH`). Every handed object has one visible path.

## NO GORE
No needle anywhere, no blood, no tooth damage, no pain, no scary low light. The drill never touches him. The dentist is never angry, never evil.

## SOUND (own file: `episodes/kod-zubara-sound.js`)
- The practice is always audible: suction and running water far away, a soft compressor hum, a radio murmur or people in the waiting room, a small room. While Kenan talks to us (l1) and the nurse (cta) it steps back about 6 dB and gets duller, and is back at once.
- Every action has its own real sound with its tail: glove, mirror against steel, the chair's leather, door, steps, cloth.
- **The drill** (`c.drill`): starts small and high, comes nearer until `c.climb`, clearly recognisable, never painful: no more than a voice's loudness, softened above about 6 kHz.
- **The climb** is the loudest moment: leather, heels, chair frame, the lamp's joint, the tray with steel instruments jumping (`c.tray`), a cup. One rich scramble with body, not a cartoon.
- `c.stop` the drill runs down; then the room falls almost silent (bed stays barely audible), only the lamp squeaks once or twice.
- `c.scan` ×3 small scan ticks/haptics, `c.roll` wheel ticks, `c.tap` tap + haptic + one soft confirmation for each of the three bookings (`c.ok`, `c.k16`, `c.k17`), never a loud chime.
- `c.quiet2` on: calm, softer than at the start; the chair sighs when he slides into it; nothing on "mir".
- −14 LUFS, true peak ≤ −1 dBTP, voices ≥ 8 dB over effects while they sound.
- Freesound CC0 only, licence read on each sound's page, listed in `source/sounds.md` (id, title, author, link, what for). Reuse from `assets/sfx/dl/` (copied from kolika-je-plata, all CC0 there) and the other films first.

## BANNED
Music. A needle. Old men, boomer jokes. Crude background people. Wide shots with small figures. App type enlarged. Two phones on one person. Anything from the source videos. Leftover frames after a cut. Everything in `../.claude/video/memory.md` "Never do".
