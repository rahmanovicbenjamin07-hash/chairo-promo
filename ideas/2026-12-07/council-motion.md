# Council: MOTION review (pace, 1-2 day build in flat/low-poly code style, feature honesty)

Note: dynamic data in UI strings (names, dates, KM amounts) following the given templates is treated as fine. Where a pitch changes template wording or adds an unlisted screen element, it is flagged. No pitch invents a feature outright.

## A-raja-na-kaucu
- Pace: no gap over 2 s. Line 12 phone section is 6 s but changes every tap (zoom per tap). Good.
- Build risk: low-medium. Flat couch, three clients, papir, sign are cheap. Weak spots: "kauč nosi kroz vrata" and the doorway squeeze (collision/clipping) and 14 lines / 14 shots in 36 s.
- VETO: n. Strings used (Kenan, Fade, "Zakazano", U salonu) are all real.
- Score: 7

## A-slovo-a
- Pace: fine (1.5-3 s shots). The 17.5-19.5 "two phones slide apart" beat is thin but moves.
- Build risk: medium. Notebook with live handwriting (K / A / A,17:00), ruler line drawing, car windshield for Edin, Amar's coloured column. About 14 distinct mini-scenes. Handwriting reveals are doable as SVG strokes.
- VETO: n. Pushes use the given "Novi termin" format. "Fade · 30 min" is real.
- Overlaps C-slovo-s (letter-in-notebook confusion). Pick one.
- Score: 7

## A-s-ulice
- Pace: good. 12-16 clock timelapse is 4 s but the clock, door and Senad keep changing.
- Build risk: low-medium. Door, clock, paper sign, long-hair walk-by, Raspored grey gap, fill animation. All flat.
- VETO: n. "Slobodno · 30 min" -> "Zakaži klijentu" -> "Senad · Klasično · gost · 12 KM" is verbatim from context. Raspored/Danas real.
- Overlaps B-s-ulice (same walk-in problem); this one has the stronger "sticks on wall" fix scene.
- Score: 7

## A-sveska-u-salonu
- Pace: 9.5-12 macro on the coffee ring (2.5 s, slow dolly) borderline OK. 17-19.5 double profile at the window is a near static 2.5 s; add steam/breath animation.
- Build risk: medium-high. Dinner table, punica, night car drive, shop at night, window with breath fog, second location (Senad kitchen), plus lip/line-heavy dialogue between two men through glass. Many locations for 31 s.
- VETO: n. "Sutra imaš termin" real; Raspored real.
- Score: 6

## A-cetvrtak-u-devet
- Pace: good. 8-11 close-up on a hand on a chest and 1.5-3 dolly on a face are held-face shots of 2-3 s; keep micro motion (ogrtač, fen).
- Build risk: medium. Two shops on opposite sides of the street with two window views, calendar flip, characters in capes. Flat street world suits it.
- VETO: n. Stalni termin (1-12 weeks) and Obavijesti accept are real. Soft flag: do not show "svake dvije sedmice" as a label in Raspored (an unlisted display); show only the slot.
- Score: 7

## A-svadba-u-dva
- Pace: good, very fast.
- Build risk: medium-high. Five-plus men in matching ties, 180 deg orbit, money handoff, wedding photo match cut. Crowd of look-alike characters is the cost.
- VETO: n. Soft flag: "Emir · Fade · gost · 15 KM" changes the given line (Klasično, 12 KM); use the exact given line. Selling a slot for 50 KM is a story gag, not a claimed feature. "Termin pomjeren" is real.
- Score: 6

## B-drugi-frizer
- Pace: good. 7.5-10.5 locked timelapse is 3 s but the clock, web and spider all move.
- Build risk: low-medium. Second chair slides in, cobweb growth, hearts to bubbles. Cheap and charming.
- VETO: n. Barber picker, free times, "Zakazano", "Novi termin" real.
- Same premise as C-cekam-tebe (second barber nobody picks). Do not ship both.
- Score: 7

## B-domine
- Pace: good. 12.5-15 frozen tile at 45 deg is a 2.5 s hold, but the camera orbits and the clock spins, so it reads as movement.
- Build risk: medium. Domino tiles with faces, topple physics can be hand-keyframed (no physics engine needed), phone chats split-screen. Very visual and very buildable in 3D or flat.
- VETO: n. "Termin pomjeren" and free-times-only are real. The in-film "Ubuduće, kako je zakazano." is a plain text message, not an app feature.
- Score: 8

## B-s-ulice
- Pace: good. 14-17 orbit on numbers colliding is 3 s but constantly moving.
- Build risk: medium. 40-man duck line crossing the street is an instanced-sprite job (cheap in flat style). Inside-the-head tiny couch is one extra asset.
- VETO: n. Soft flag: the bus guy watching a time vanish from his screen implies live refresh; show it as a simple greyed-out time rather than a "live" update.
- Overlaps A-s-ulice.
- Score: 7

## B-jedanaest-mirzi
- Pace: good. 12.5-15 slow-mo rain on Mirza and 17-21 portrait gallery lateral dolly keep changing.
- Build risk: medium. Contact list scroll, unrolling scroll through the street, single-character rain cloud, a gallery of back-of-head portraits (11 distinct heads). The gallery is the expensive bit.
- VETO: n. Logic hole, not a feature issue: "Novi termin" shows only the name "Mirza", so it does not actually solve "which Mirza". Joke relies on the barber recognising a back of the head.
- Same premise as C-jedanaest-mirzi. Do not ship both.
- Score: 6

## B-kum
- Pace: good. 7-8.5 top angle on couch swallowed by bubbles, 4-7 crane with bubble snow keep changing.
- Build risk: medium-high. Bubble-snow particle system with 23 names, Viber-like chat UI (not Chairo), Raspored with two columns, matičar exterior, suit changes. Heavy for 1-2 days but one particle system carries it.
- VETO: n. Soft flag: Raspored shown with "two columns (Kenan and Amar)" is a layout not listed in context; show a single list with two names if unsure. Link and "Novi termin" real.
- Score: 7

## B-semafor
- Pace: excellent, maximum energy.
- Build risk: HIGH. Car window, bakery, lift, school meeting with tiny chairs, dentist chair with drill, shop doorway jam, traffic cop at the window, blue lights, honking. At least 7 distinct environments plus a Jenga tower of sticky notes. Not realistic in 1-2 days in the style.
- VETO: n. Everything shown is real (link, free times, "Novi termin").
- Score: 5

## C-jedanaest-mirzi
- Pace: good. Beat-locked, record-scratch pause is 0.5 s.
- Build risk: low-medium. Sveska macro, pen writing nicknames, triple split panel, Golf avatars, then ten windows lighting on a street map. Flat world fits perfectly.
- VETO: n. Full "Zakazano" card (Fade, KM, Dan, Vrijeme, Plaćanje "U salonu") matches the context. Instagram DM list is a non-Chairo screen (fine).
- Same premise as B-jedanaest-mirzi; this Track U version is the cleaner chain.
- Score: 7

## C-cekam-tebe
- Pace: good. Clean beat-aligned changes, callback shot at 27-31.
- Build risk: low. Spinning chair, couch, torn sveska, two phones, avatars popping in, calendar flip. Cheapest of the set with a strong loop line.
- VETO: n. Barber picker, free times, "Zakazano", "Novi termin" real. The 0-objava Instagram profile is non-Chairo.
- Same premise as B-drugi-frizer; this version has the stronger payoff.
- Score: 8

## C-tabla-na-izlogu
- Pace: good. 15.5-19 orbit timelapse is 3.5 s but chalk, sun and sleeve all change. 30-33 wide street is 3 s with people walking.
- Build risk: low. Tally counter, bell, heads popping in, chalkboard, sleeve whitening, link replaces board. Everything flat and cheap.
- VETO: n. Web link replacing the board and "Novi termin" are real.
- Score: 8

## C-sedam-glava
- Pace: 15-18 is a 3 s slow push on a finger on a list with a heartbeat. Flag as a gap over 2 s (silence by design); add a list scroll, flicker or a second-hand tick so something visibly changes.
- Build risk: medium. Dark bedroom, kitchen table, split screen of a groomsman at a mirror, night-town fly-over with windows lighting per beat, two parallel chairs, eight men in the doorway.
- VETO: n. Pushes use the given format. Link and picker real.
- Wedding cluster with A-svadba and B-kum; do not ship all three.
- Score: 7

## C-slovo-s
- Pace: good. 7.5-10 Tarik's ping-pong eyes is a static locked shot but with whip-pans and SFX; fine.
- Build risk: low. Sveska macro, door, three-shot, page flip, phone with "Zakazano". Flat and cheap.
- VETO: n. "Sutra imaš termin" flashback is real.
- Overlaps A-slovo-a.
- Score: 7

## C-jesi-budan
- Pace: 25-27 is a deliberate "long flat beat" of a still face (about 2 s): flag. Add a small motion (lamp flicker, screen dim, phone light on her face). Everything else changes every 1.5-2 s.
- Build risk: medium. Dark bedroom with lit-phone lighting, wife and Kenan characters (face acting: eyebrow notches), lock screens. Face acting in flat illustration is doable with swapped eyebrow layers.
- VETO: n. Link in bio and "Novi termin" real.
- Score: 7

## Table

ID | score | veto
--- | --- | ---
A-raja-na-kaucu | 7 | n
A-slovo-a | 7 | n
A-s-ulice | 7 | n
A-sveska-u-salonu | 6 | n
A-cetvrtak-u-devet | 7 | n
A-svadba-u-dva | 6 | n
B-drugi-frizer | 7 | n
B-domine | 8 | n
B-s-ulice | 7 | n
B-jedanaest-mirzi | 6 | n
B-kum | 7 | n
B-semafor | 5 | n
C-jedanaest-mirzi | 7 | n
C-cekam-tebe | 8 | n
C-tabla-na-izlogu | 8 | n
C-sedam-glava | 7 | n
C-slovo-s | 7 | n
C-jesi-budan | 7 | n

Top 5 (score, then buildability): C-tabla-na-izlogu, C-cekam-tebe, B-domine, A-s-ulice, A-cetvrtak-u-devet
