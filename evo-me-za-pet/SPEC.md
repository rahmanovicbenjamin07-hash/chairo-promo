# Chairo — "Evo me za pet" · SPEC

GOAL: The barber laughs at the truth first: "evo me za pet" from a guy still in bed, three lies vs three truth shots, then he walks in at 10:26 and asks for a beard too, and the whole Saturday falls like dominoes. Then the same guy next Saturday: the reminder comes 2 h before, he moves the booking himself, and the 10:00 slot is already taken again. Viewer leaves with: "Tvojih pet minuta je moja subota."

AUDIENCE: Barbers in BiH (Bosnian), TikTok/Reels/Shorts, sound on mostly. Comment ask for reach (r4: "Koliko si ti najviše kasnio kod frizera?" · "Napiši u komentar ↓"), pill "Frizeri: Chairo je besplatan · link u biu".

OUTPUT: HyperFrames, 1080 × 1920, 30 fps, ~36.4 s (r6: D4 cut, −1.667 s; r4 was 38.0 s; target was 38–42; lines run nearly end to end, no padding added). Every time comes from the voice (`episodes/evo.js` cues from `L.w/L.s/L.e`).

ONE SELLING POINT: Client reminder "Termin uskoro" 2 h before + the client moves the booking himself (Termini → Pomjeri → Kenan → time → Pomjeri → Pomjereno); the freed slot is booked (barber pushes "Termin pomjeren" / "Novi termin").

LOOK: kod-njenih / vrati-reket 2.5D drawn world (lib/engine2d.js + lib/people2d.js): flat matte layers, one camera, whips with motion blur between places, pans inside the shop. Speech bubbles for dialogue only, DMs as blue messenger bubbles out of Adnan's phone, narration has no bubble/captions. Modern clean shop "Brko Barber" (cream wall, oak slats, black leather chair, oak floor). Time sticker per scene (dark tag, top-left, inside the safe zone). End = frizer-me-ostavio-b glass quick CTA over the still-playing 19:00 scene (no logo, no counter).

OBJECTS:
- Kenan (jesi-budan 2D Kenan: yellow tee, quiff), Adnan (green hoodie, side hair; boxers + one white sock at home), bench: guy in red puffer, Edin (blue tee, fade, beard), guy in purple sweater. Chair clients: 09:30 (teal cape), lunch (orange), 19:00-at-20:45 (purple), Tarik next Saturday (blue). Lejla only as "Lejla ❤ / ?" on Kenan's lock screen.
- Shop: front window (the street, Adnan's blue car ×3), bench, door (opens for Adnan), gym bag by the door, side window (day / afternoon / night), analog clock, mirror, chair, counter with Kenan's phone in a stand (real DOM iPhone, lock screen + true-scale banners), r4: the "SUBOTA · TERMINI" booking board over the bench (D1 only: 9 big cards 10:00 Adnan … 16:40 Pauza, each with the client's face).
- Home: bed + headboard + pillow, blanket, bedside table + headphones, TV with a game + console + controller, sofa (cushion), window. Kiosk: coffee machine pouring into a to-go cup, "KAFA" sign, street behind. Front 19:00: facade, sign, glass door, window.
- Adnan's held phone (proven vrati-reket hand rig, hands from below with sleeves): lock 8:00 + "Termin uskoro", then the real client screens from kako-radi DZ (Termini, Kod koga ćeš? 1/2, time 2/2, Pomjereno).

MOTION: whip (motion blur) between places; pans within the shop (bench → door → chair; chair → bench → clock → Edin); slow pushes inside each shot; one beat per word where possible. Taps = dot + soft click, answered at once; screens reveal row by row (pre-hidden, never a full frame first).

SHOTS (by voice line):
  a1  split: top Adnan in bed typing, DM "evo me za 5 min brate"; bottom Kenan mid-cut, phone lights with the DM banner · sticker SUBOTA 10:02
  k1  split slides away, Kenan never looks up, small nod · bubble
  a2  sofa: boxers + one sock, lifting the cushion, no keys · DM "krenuo sam" · 10:09
  a3  kiosk: waiting for coffee to go · DM "skrećem" · 10:17
  a4  shop window: car passes, again, the 3rd time the bench follows it · DM "parkiram" · 10:24
  a5  door opens, he walks in with the coffee, drops into the chair · bubble · clock 10:26
  a6  two-shot, Kenan's small flat look · bubble · ★ DEAD STOP: the bench turns heads + eyes to the clock, pan up to it (10:27)
  e1  Edin (quieter): "Ja sam bio u pola jedanaest" · bubble
  n1  (r4) D1 the board over the bench: big cards fall, each bench guy's face drops with his card (truck right) → ONE steady shot: 16:40 the bite + the client taps his watch → one clock tick: window dark, 20:45, the 19:00 client dozing → whip: Kenan's phone "Lejla ❤ ?" (21:10) (r6: the pan to the door + the mate knocking cut)
  n2  next Saturday 08:00: Adnan asleep, phone buzzes on the pillow
  n3  he sits up, phone in his hands, "Termin uskoro · Fade + brada · Kenan, danas u 10:00" (sweep on "podsjetnik")
  a7  Termini → Pomjeri → Kenan · Nastavi → drum to 11:30 → Pomjeri → Pomjereno
  n4  Kenan's phone on the counter wakes: "Termin pomjeren · Adnan: Fade + brada, sub u 11:30", "Novi termin · Tarik: Fade, sub u 10:00" → pull out: clock 10:00, Tarik in the chair, Kenan keeps cutting
  k2  19:00, outside: Kenan locks the door (back), r6: the gym bag in his LEFT hand by its handles, arm down, no shadow while carried · bubble
  cta glass outro (r4): big "Koliko si ti najviše kasnio kod frizera?" · gold "Napiši u komentar ↓" · pill; Kenan says "Koliko si ti najviše kasnio? Napiši u komentar." · ends 0.6 s after the word

SOUND: edge-tts stand-ins only (never ElevenLabs, never sr-RS): Kenan bs-BA-GoranNeural +6 %; Adnan hr-HR-SreckoNeural +14 % / +4 Hz; Edin bs-BA-GoranNeural +10 % / +16 Hz, −5 dB; narrator bs-BA-VesnaNeural +8 %. Music: kod-njenih music-funk.wav at a fixed level, one dead stop (a6 end → domino). SFX one per beat, soft real files (notification, pops, door bell, car swooshes, clock tick, card ticks, haptic, clicks, lock click, whooshes).

BANNED: everything in .claude/video/memory.md "Never do" + README house rules; plus here: no logo on the end, no counter, no burek, no religious markers/flags, no invented UI copy (all app strings from bsaas-app / DZ), no character using the app lying down.

QA (seconds in v1): 0.1 split · 2.5 k1 · 4.0 sofa · 5.5 kiosk · 7.9 car 3 · 9.6 door/walk · 11.4 flat look · 12.6 bench → clock · 13.9 Edin · 15.6 domino · 17.0 lunch · 18.0 20:45 · 20.3 "?" (r6: ≈ 18.1) · 22.0 bed buzz · 24.8 reminder · 26.6 Termini · 27.4 Kod koga · 28.3 11:30 · 29.0 Pomjereno · 29.9 Kenan's lock screen · 30.9 10:00 · 32.6 k2 · 34.9 outro.
