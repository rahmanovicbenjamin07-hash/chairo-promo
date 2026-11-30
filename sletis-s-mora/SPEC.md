# Chairo — "Sletiš s mora" · SPEC

GOAL:
Feel: you are on holiday and still glued to the phone, answering "ima li šta u petak?" until half your leave is gone. Relief: with Chairo the bookings
arrive by themselves, you rest, and you come back to a full week.
Learn: clients book themselves in the app and the barber just gets a "Novi termin" push; nobody needs to be called back.
Viewer leaves with: "Termini idu i kad ti odmaraš." then "Hoćeš li je za svoj salon? Napiši FRIZER u komentar i dobij je besplatno!"

AUDIENCE:
Barbers and salon owners in BiH on Instagram/TikTok. Bosnian (ijekavica, casual). Sound often off: hook box + subtitles on the story part; the app part speaks for itself.

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, ≤ 40 s (config maxLength 40; v1 = 30.67 s, v2 = 31.78 s, v8 = 32.34 s, v9 = 33.45 s, v10 = 31.78 s, v11 = 33.45 s (real narrator); owner wants ~31–34 s, fast). All times from the voice (config.js → cues).

ONE SELLING POINT:
Automatic bookings while you're away: clients book in the app, the barber's phone shows the lock-screen push "Novi termin" (`Mirza: Fade, pet 23.10. u 17:00`),
and Raspored fills for the whole week without a single call.

LOOK:
Flat illustrated people (poziv/ people.js style). Beach: sky gradient, sea, red/cream umbrella, turquoise lounger, sand; day for the relaxed side, sunset for the stressed one.
Kenan: dark quiff, beard, tan skin, coral swim shorts; sunglasses when relaxed. Shop: sage wall, arch mirror, shelf (poziv). Dark ground `#141414` for app/CTA/brand.
Type: Plus Jakarta Sans 700–800; hook = big cream-on-ink slabs (96 px) in the sky, the spoken words only; subtitles in a solid dark box just below the centre (y 1080), none during the hook type or the app. Brand close: chair draws stroke by stroke, "Chairo", two lines, chairo.app.

OBJECTS:
- `kr` relaxed Kenan on the lounger (arms behind head, sunglasses, smile); hat over his face when he sleeps; zzz.
- `ks` stressed Kenan: sitting on the lounger, phone at right ear, left hand on forehead, frown + talking mouth, sweat. Head, phone and hand rotate together.
- `rtowel` (v4) the striped towel spread on the sand UNDER the lounger (the lounger + umbrella stand on it). `rphone` the FLAT ILLUSTRATED phone (one dark body, lighter rim, highlight strip, flat contact shadow, soft glow on the towel when lit) LYING on the towel by the lounger's foot end (v5: a plain flat 2D phone, correct proportions, never skewed, ~125 px long, across the towel at −78°; only the towel + glow are in the CSS 3D tilt; v8: the close-up is the v4 crane without a roll: the camera pushes down over the towel while the towel plane flattens to top-down, the phone straightens on the towel (−78° → 0, done in the first 2/3 while still small) and ends upright at 1.9× with the towel stripes around it; never lifts off the towel, no blur/dim. v8 device: ONE dark bezel #1E1E21 + a 2 px subtle edge, no inner rim or highlight strip; the Raspored phone uses the same single-bezel body): screen off on frame 0, lights up with a generic incoming call on punch 2, then lock screen with stacking "Novi termin" pushes; `ff0/ff1` big readable copies floating above it in the split frame; the top-down phone on the towel for the push stack.
- `bb0..bb4` generic call cards (name only) and generic messenger bubbles around ks (not WhatsApp/Viber).
- `m0..m2` (v4, owner mockup `source/photo-143.jpg`): a VERTICAL 3-PANEL SPLIT, three 1080×640 scenes stacked: Mirza at the café table (window, cup), Adnan standing on the bus (left hand on the yellow pole), Dino on the couch. Each holds his phone in his RIGHT hand, back of the phone to us (heel of the palm on our-left edge, four fingers across the back). Panels slide into their slots top → middle → bottom; a dark "Zakazano" card (check circle + booking line, same as the pushes) pops next to each; subtitle "Klijenti zakažu sami." in the dark box on the middle panel; v10: one panel per word while she says the line, then straight into the wipe to the beach (no hold).
- `kn` Kenan in the shop (poziv-level shop: arch mirror + counter, barber chair, open door with "BRKO BARBER" sign, barber pole, shelf, poster, plant, pendant lamps, plank floor), tanned, shades on his head; walks in toward the camera with a front walk cycle. `RP` Raspored (dizajn.html markup): week strip Pon 19–Sub 24, 8 booked rows, "8 termina · 129 KM".
- Hook type (two punches), subtitle box, FRIZER CTA (pill, big 3D FRIZER, chip, comment stream), brand close.

MOTION:
- Cuts on voice beats, never before a beat has finished; wipes (clip-path) between worlds. Hook → pile-up (v6) = no cut, no roll: the type lifts, one slow push toward Kenan (1 → 1.1, 2.2 s, sine.inOut, shared by R and S), he lifts his head and pushes his sunglasses up, then (v7) only the character layer swaps over a solid, identical beach: relaxed Kenan + lounger + towel fade out with a tiny sink (0.18 s), then stressed Kenan with the phone at his ear fades/pops in from 0.96 (0.25 s), never both at once; the push eases back to 1 inside the split move. Split frame = R slides in from above, S compresses below in one 0.55 s move. Top half grows to full frame while the camera cranes down over the towel to top-down (v8, 1.0 s, power2.inOut: #Rs push to 1.9× on the phone, towel tilt 63° → 0, phone straightens on the towel, lounger slides out left). Pushes → a 0.4 s fade to black during the end of the last "I opet." (the camera drifts 5 % closer) → the 3-panel clients (v10: the whole beat plays out WHILE she says "Klijenti zakažu sami.": 0.32 s power4.out slides, Mirza lands on "Klijenti", Adnan on "zakažu", Dino on "sami", each "Zakazano" pops as its panel lands; no hold; the 0.4 s sine.inOut wipe up to the sleep shot starts 0.12 s after the line ends; slow 1 → 1.035 drift + head tilts keep it alive). No camera rolls, whips or zoom-throughs anywhere; the v04 crane is the owner-approved exception to the ≤1.2× push (v4/v8: "i liked the zoom into phone … towel in bg").
- Everything eased (no linear/stepped), nothing static: waves, clouds, umbrella, breathing, phone buzz, bobbing clients.
- Pushes land one per cue ("Novi termin." "I opet." "I opet."); older cards slide down; the device bumps (frame, not content). Client scenes (v3) push in from the right one over the other (0.44 s, power3.inOut, ~0.65 s apart; the previous drifts 320 px left under it); tap ripple on "Zakaži" right after each lands, "Zakazano" covers the screen at once (no crossfade), the last holds ~0.6 s before the wipe to the beach.
- Raspored: header first, rows land, white stripe cascades down the rows, week chips flip.

SHOTS (by voice line):
  v01a  frame 0 full light: beach, Kenan relaxed, phone flat + dark on the towel, "FRIZER NA MORU." up  ·  NAR
  v01b  "A KLIJENTI" / "OPET ZOVU." slam in on their words, the phone lights up with the call and buzzes (arcs)  ·  NAR + haptic
  move  gentle push toward Kenan, he looks up + shades off, relaxed figure fades out → stressed figure pops in (beach stays solid)  ·  no whoosh
  q1–q5  each client voice pops a bubble/call; mouth talks, head jitters, sweat  ·  overlapping voices
  v02  sunset fades in, still on the phone  ·  NAR
  v03  the SPLIT (no labels): top relaxed + two pushes float big, bottom stressed  ·  whoosh
  v04a-c  top grows, the camera cranes down to top-down on the phone lying on the towel (stripes around it), one push per "Novi termin." / "I opet." / "I opet."  ·  notification
  v05a  soft fade to black → the 3-panel split fills top → middle → bottom, a "Zakazano" card pops next to each client, one panel per word, no hold (v10), wipe as soon as the line ends  ·  pop per booking
  v05b  Kenan asleep under a hat, phone lights up unanswered
  v06a  Kenan walks in through the shop door toward us, tanned  ·  door bell
  v06b  Raspored full, stripe over the rows, days flip Pon→Sub  ·  chime, clicks
  v07/v08  CTA (FRIZER pill → big FRIZER → comment stream) → brand close

SOUND:
Voice (v11: narrator = ElevenLabs v3 Katie, one file per line in `snimak/tts/`, ×1.08, v01/v04/v06 one take each cut at its own pauses; the 5 overlapping clients are still edge stand-ins, `standIn: true`, starting 0.38–2.26 s after the hook line ends). v6 client mix (config `vo[]`): q1 lead vol 1.0 pan −0.1; q2 0.7 / +0.4 (starts 3.78 so q1's first words are clear); q3 0.62 / −0.45; q4 0.45 / +0.8 + low-pass 2.8 kHz; q5 0.5 / −0.75 + low-pass 3.2 kHz. Music synthesized 108 BPM from frame 0, lift at the split, big at the Raspored and CTA, ducked under voice, never drops at a cut.
One soft real SFX per beat: haptic (buzz), pop (bubbles/ticks), notification (pushes), whoosh (split, grow, CTA), chime (Raspored, logo), click-soft (day flips), key-press (typing). Sea ambience on the beach shots: CC0 `assets/sfx/sea-waves.mp3` (freesound.org/people/blukotek/sounds/276535). Door bell `door-bell.mp3` (repo, video2/) on the shop.

BANNED:
House list (memory.md): titles over the phone in the app part, WhatsApp/Viber look, synthesized swipes, chill music, stacked SFX, 1-frame leftovers, anatomically wrong hands, phone cropped by the frame, linear/stepped motion, emoji in titles.
Film-specific (owner): a phone standing upright on the towel; the phone lifting/"popping out" of the towel over a blurred beach (v7); phone frames with stacked rims/borders (v7); hook type that differs from the voice; a cut before the current beat finishes; "Novi termin" said 3×; labels on the split frame; a front-facing figure sliding without a walk.

QA:
(v11) 0 hook frame · 1.46 "A KLIJENTI" / 2.41 "OPET ZOVU." · 3.42–5.6 push + figure swap · 4.0–5.6 pile-up bubbles · 6.5 sunset · 9.17 split · 11.08 / 11.63 floats · 12.13–13.13 crane to top-down · 12.47 / 13.68 / 14.73 pushes · 15.24–15.64 fade to black · 15.96 / 16.38 / 16.81 client panels land (pops 15.98 / 16.40 / 16.83) · 17.38–17.78 wipe · 17.8 asleep · 19.57 shop / walk · 21.3 Raspored · 23.33 CTA · 25.55 FRIZER · 30.00 brand · end 33.45.
Check every cut for 1-frame leftovers; hands (phone at ear, forehead hand, client scenes: two thumbs on the front bezel).
