# Chairo — "Sletiš s mora" · SPEC

GOAL:
Feel: you are on holiday and still glued to the phone, answering "ima li šta u petak?" until half your leave is gone. Relief: with Chairo the bookings
arrive by themselves, you rest, and you come back to a full week.
Learn: clients book themselves in the app and the barber just gets a "Novi termin" push; nobody needs to be called back.
Viewer leaves with: "Termini idu i kad ti odmaraš." then "Hoćeš li je za svoj salon? Napiši FRIZER u komentar i dobij je besplatno!"

AUDIENCE:
Barbers and salon owners in BiH on Instagram/TikTok. Bosnian (ijekavica, casual). Sound often off: hook box + subtitles on the story part; the app part speaks for itself.

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, ≤ 40 s (config maxLength 40; animatic v1 = 30.67 s). All times from the voice (config.js → cues).

ONE SELLING POINT:
Automatic bookings while you're away: clients book in the app, the barber's phone shows the lock-screen push "Novi termin" (`Mirza: Fade, pet 23.10. u 17:00`),
and Raspored fills for the whole week without a single call.

LOOK:
Flat illustrated people (poziv/ people.js style). Beach: sky gradient, sea, red/cream umbrella, turquoise lounger, sand; day for the relaxed side, sunset for the stressed one.
Kenan: dark quiff, beard, tan skin, coral swim shorts; sunglasses when relaxed. Shop: sage wall, arch mirror, shelf (poziv). Dark ground `#141414` for app/CTA/brand.
Type: Plus Jakarta Sans 700–800, subtitles in a solid dark box. Brand close: chair draws stroke by stroke, "Chairo", two lines, chairo.app.

OBJECTS:
- `kr` relaxed Kenan on the lounger (arms behind head, sunglasses, smile); hat over his face when he sleeps; zzz.
- `ks` stressed Kenan: sitting on the lounger, phone at right ear, left hand on forehead, frown + talking mouth, sweat. Head, phone and hand rotate together.
- `rphone` the phone on the striped towel (IPhone): generic incoming-call screen, then lock screen with stacking "Novi termin" pushes; `ff0/ff1` enlarged copies floating above it in the split frame.
- `bb0..bb4` generic call cards (name only) and generic messenger bubbles around ks (not WhatsApp/Viber).
- `m0..m2` strips: Mirza at a café, Adnan on a bus, Dino on a sofa; each phone seen from the back, "Zakazano" card pops (app word).
- `kn` Kenan standing in the shop, tanned. `RP` Raspored (dizajn.html markup): week strip Pon 19–Sub 24, 8 booked rows, "8 termina · 129 KM".
- Hook box, subtitle box, FRIZER CTA (pill, big 3D FRIZER, chip, comment stream), brand close.

MOTION:
- Cuts on voice beats; wipes (clip-path) between worlds; split frame = R slides in from above, S compresses below in one 0.55 s move. Top half grows to full frame and pushes into the phone in 1.0 s.
- Everything eased (no linear/stepped), nothing static: waves, clouds, umbrella, breathing, phone buzz, bobbing clients.
- Pushes land one per "Novi termin."; older cards slide down. Montage strips slide in 0.45 s apart, tick card pops after.
- Raspored: header first, rows land, white stripe cascades down the rows, week chips flip.

SHOTS (by voice line):
  v01  frame 0 full light, Kenan relaxed, phone buzzing on the towel (arcs), hook box lands word by word  ·  NAR
  q1–q5  cut to stressed Kenan; each client voice pops a bubble/call; mouth talks, head jitters, sweat  ·  overlapping voices
  v02  sunset fades in, still on the phone, subtitle in the sky  ·  NAR
  v03  whip to the SPLIT: top relaxed + two pushes stack, bottom stressed  ·  whoosh
  v04a-c  top grows to full, push into the phone, one push per "Novi termin."  ·  notification
  v05a  three client strips book on their own phones  ·  pop per "Zakazano"
  v05b  Kenan asleep under a hat, phone buzzes unanswered
  v06a  Kenan walks into the shop, tanned
  v06b  Raspored full, stripe over the rows, days flip Pon→Sub  ·  chime, clicks
  v07/v08  CTA (FRIZER pill → big FRIZER → comment stream) → brand close

SOUND:
Voice (edge stand-ins; narrator + 5 overlapping clients, panned). Music synthesized 108 BPM from frame 0, lift at the split, big at the Raspored and CTA, ducked under voice, never drops at a cut.
One soft real SFX per beat: haptic (buzz), pop (bubbles/ticks), notification (pushes), whoosh (split, grow, CTA), chime (Raspored, logo), click-soft (day flips), key-press (typing). No sea ambience yet (no clean file in repo).

BANNED:
House list (memory.md): titles over the phone in the app part, WhatsApp/Viber look, synthesized swipes, chill music, stacked SFX, 1-frame leftovers, anatomically wrong hands, phone cropped by the frame, linear/stepped motion, emoji in titles.

QA:
0.1 hook frame · 3.2 pile-up · 7.5 sunset · 9.9 split · 11.0 pushes · 12.6 phone zoom · 14.7–15.5 strips · 16.8 asleep · 18.9 shop · 19.6/20.4 Raspored · 24 FRIZER · 29 brand.
Check every cut for 1-frame leftovers; hands (phone at ear, forehead hand, phone backs in strips).
