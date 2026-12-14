# Chairo — "Mama slijeće u dva" · SPEC

GOAL: Haris has 6 hours before his mum lands from Malmö and hasn't had a haircut since her last visit. Every barber is full or
silent; then Kenan has him booked for 12:00, booked at 3 a.m. by someone. At arrivals Mama scans the fade, and shows how SHE
booked: Chairo on her phone, from Malmö. Viewer leaves with: if your mum can book from Sweden, so can you. Comment-bait CTA.

AUDIENCE: young men in BiH + diaspora, TikTok/Instagram, sound on (dialogue comedy). Bosnian copy.

OUTPUT: HyperFrames, 1080 × 1920, 30 fps, ~41.6 s (owner note allowed ~38–40; 1.6 s over, see REVIEW). All times from the voice (config.js → cues).

ONE SELLING POINT: a client books a barber in the Chairo app in seconds, from anywhere (Brko Barber → Kenan → Fade → sri 16.12. 12:00 → "Zakazano"),
and the barber gets a "Novi termin" push.

LOOK: exactly ja-sam-prvi: flat 2D drawn world (lib/world2d.js + lib/people2d.js), multiplane camera, punch-ins, whips with
motion blur, speech bubbles, ≥ 1 s shots. Sets: Haris's flat (video call) → 3-panel call montage → Brko Barber (Ferhadija 12,
analog clock 11:59→12:00) → Sarajevo airport arrivals (board, window, plane) → front-camera selfie → glass quick CTA.

OBJECTS: Haris (wild hair+beard → fade, mustard tee), Mama (burgundy coat, purple dotted headscarf, suitcase with Swedish flag),
Kenan (buzz, beard, black apron, cordless trimmer), barber 1 + barber 2 (each cutting a client), a ringing phone on an empty counter,
Kenan's iPhone lock screen with the true-scale Chairo "Novi termin" push (03:12), Mama's iPhone (home screen → Chairo icon → real
client flow from lib/screens.js → Zakazano), thought bubbles (empty heart frame, angry neighbour, cat vs phone, Mama on forehead-call),
red tape hook "MAMA SLIJEĆE / U DVA." + flight card MALMÖ → SARAJEVO 14:10.

MOTION: something changes every 1–2 s; camera drifts inside a shot, whips between places (no hard cuts between places);
mouths move only on their own lines (narration = closed mouth); taps = finger dot + click; text never moves while read.

SHOTS (by voice line):
  v01      hook: Haris holding the video call in his flat, tape + flight card (off ~3 s)
  v02      punch into the call: Mama's forehead fills the screen, "Okreni se" → Haris turns the phone, she gasps at the hair
  v03      Haris to camera (narration), hair wobbling
  v04–v06  call montage: b1 "Pun sam do petka." (bubble) · b2 "Sutra javi." · empty counter, phone rings out (ringback) · Haris drops
  v07–v09  whip to Brko Barber: clock 11:59, Kenan with duster "Haris? Sjedi…" · Haris confused · Kenan lifts his phone: push 03:12
  v10–v12  Haris in the chair, cape, trimmer; four thought bubbles crossed out (girlfriend / neighbour / cat) and Mama waved off
  v13      whip to arrivals: board MALMÖ SLETIO, Mama scans the fade, green tick + brass stab
  v14–v14c Haris "Otkud ti znaš…", Mama "A što se ti nisi zakazao?", Haris defensive "Zvao sam sve…"
  v15      Mama raises her phone: home screen → Chairo → Kenan → Fade → 12:00 → Zakazano (owner note: the Chairo moment)
  v15b ★   punch in on Mama with the confirmation still in her hand, then the forehead-selfie tag (shutter + flash)
  v16      glass quick CTA over the blurred, still-moving selfie

SOUND: edge-tts stand-ins (Goran/Vesna/Srećko, no ElevenLabs); synth "malmo" bed 125 BPM A minor (kick, claps, pumping bass,
brass off-beats, accordion hook), riser into shop + arrivals, brass stab on the green beep and on the punch, ducked under voice;
SFX: chirp on the call, pops on bubbles, ringback, haptic on Kenan's phone, door bell, cordless trimmer loop, taps, shutter.

BANNED: WhatsApp/Viber marks · counters ("još N mjesta") · logo end card · rakija/pork jokes · barbers needy · hard cuts between places.

QA moments (s): 0 · 4.3 · 7.4 · 10.4 · 13 · 15 · 18.6 · 20.4 · 22.5 · 25.6 · 26.9 · 29.5 · 32.5 · 34.4 · 35.6 · 37.5 · 38.2 · 41.5
