# SPEC · Samo sekunda

GOAL: a barber sees his own day in second 1 (phone rings mid-cut), laughs at how far it goes, then sees clients book the free times themselves. Leads: link in bio (chairo.app; owner, round 5).
AUDIENCE: Bosnian barbers and shop owners. 9:16, sound on.
OUTPUT: HyperFrames 1080x1920, 30 fps, 54.4 s. Every time comes from the voice (cues). Bubbles for in-scene dialogue only; no captions.
ONE SELLING POINT: clients see the free times and book themselves, so the phone stops ringing.
LOOK: platio-na-maturi flat 2.5D engine (engine2d, people2d, cast, HandPhone). People BIG in frame. Glass outro "Klikni / LINK / u bio".
THE WORLD IS ONE TALL COLUMN: shop -> ceiling -> Haris's flat -> roof -> evening city -> clouds with the others. One steel pole through all of it.
  The camera rides with the chair; the floor, slab, roof and cloud edges are the seams. Every height brings something new. Not space.
  The same column is used for the drop. THE QUAKE (round 6): the thud shakes the shop, runs up the poles and throws Adnan and Dino out of their chairs; they scream "Aaaaa!" from the tip-out to the splat, face-plant in the shop, groan "Ajjj..." (round 7) and stay down to the end. Light stays steady; evening is warm and readable, never dark.
OBJECTS: barber chair with foot pump, release lever and telescopic pole; wall clock; phone per person (never two); scissors/clipper in ONE hand of Kenan,
  phone in the other; Haris's sofa and lamp; round holes with broken edges; rooftops, antennas, minaret and church tower skyline; clouds; Adnan's and Dino's chairs; shop door; bench.
MOTION: Kenan steps on the pump all the time, 0.4 s to "Gore." (~0.48 s per step); every step lifts Tarik a little and the climb never pauses or goes back.
  Big pumps (~0.25 s, deeper press, bigger jump, louder) stand out on top of it. After "Gore." no stepping. Something new every ~0.7-1 s. Eased camera, no roll, no whip. Rise and drop short;
  a still anchor (Tarik) holds the frame. Shots >= 1 s. Held shots and bubbles dead still.
SHOTS + LINES: NARACIJA.md (approved, wording fixed).
SOUND: ElevenLabs v4 voices since round 8 (one call per character, tools/eleven-v4.mjs + tools/v4-cut.py). NO MUSIC anywhere, outro included (owner, 2026-12-23: "dont use music only effects"). Voices, real effects and room tone only.
  The pump *psst-klak* is the pulse of the film and gets a little bigger with every height. Each place has its own bed so it never sounds muted: shop, Haris's flat,
  wind + city, high wind. "Gore." = every sound stops (<= ~1 s), then the phone rings. Also: plaster crack, muffled phone voice, release hiss, falling air, thud,
  clipper, two screams and two groans in the men's own ElevenLabs voices (round 7's CC0 recordings are no longer used). One real sound per event, close and clear. No risers, booms or hums that work like music.
BANNED: music, ElevenLabs, moving mouths, captions, running labels, floating phone, invented UI copy, "jos N mjesta", logo on the outro, WhatsApp/Viber look, space.
APP: Haris's client booking, one complete action: the time step -> petak 17:00 -> "Zakazi" (with price) -> "Zakazano". Then the real "Novi termin" card (lib/notif.js) falls
  through the hole into the shop and settles beside Kenan; no full-screen lock screen.
QA: stills at every line start; every seam frame by frame (up x4, down x1); whole film every 0.5 s; final 3 s.
