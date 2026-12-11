# Chairo — "31. decembar" · SPEC (ulica style)

Prototype from the 2026-12-11 shared brief (`ideas/2026-12-11/prototype-brief.md`). Built for LEADS (poziv shape inside
preko-puta's look). Timely: must post before 31.12.

GOAL:
The barber's real New Year's Eve: the whole town wants a fade by six. His real fixes fail, each funnier: "dođi rano" (everyone
comes at 8, seen as a CCTV Black-Friday storm, so he opens at 8 anyway), cutting until midnight (he rings in the
New Year with the clipper in his hand). This year, a week before, clients see his free times and book them; when it's full,
it's full. On the 31st Mirza sits at 17:30 on his time, Kenan locks up at 18:00 and rings in the New Year with his family.
Viewer leaves with: "Čestitam, upravo si napravio Chairo."

AUDIENCE:
Barbers / shop owners in BiH, TikTok/Reels, sound on (one-word captions carry it with sound off too).

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, target ~30–35 s real incl. the ~2.8 s glass CTA. `config.speed` 1.025. Every time comes
from the voice (config.js → cues). Lines run end to end (squeeze). Renders with `--no-browser-gpu`.

ONE SELLING POINT:
Clients see your free times and book them themselves, days ahead; the drum only lists free times, so once the day is full
nobody can book over it. Real flow: Kenan → Fade (15 KM, 30 min) → Četvrtak, 31. decembar → 17:30 → Zakaži · 15 KM → Zakazano
(Dan Četvrtak, 31. decembar · Vrijeme 17:30 – 18:00 · Plaćanje U salonu · Gdje Brko Barber).

THE CHAIN (picture · bar): see NARACIJA.md. Bar icons (story order): clock (dođi rano) · scissors (do ponoći) · phone ✓ ·
calendar ✓ · home ✓ (Round 4: the sun/door "u šest" icon is gone with its beat). Gold as each try starts, red as it fails; green ✓ for what the app does.

THE STYLE BREAK (v03, the thing the owner is judging; most polish here and in 0–6 s):
A real, fully dressed CCTV set, not a filter on the story shot. A fixed security camera across the street looks at Kenan's door.
- Look: black-and-white (grayscale + slight contrast crush), animated film grain, faint rolling scanlines + one slow roll bar,
  vignette + slight barrel feel, a little lens bloom on the shop lights, snow falling in grey.
- Type (monospace, white with a dark shadow, CCTV style): `CAM 02 · ULAZ` top-left, `● REC` top-right (dot blinking 1 Hz),
  timestamp `31.12.2026 07:59:58` → ticks each real second → `08:00:00` exactly as the crowd starts. All inside the safe area
  (nothing in the bottom ~20 %, nothing under the caption band at y 447–587).
- Action: empty snowy street, the door shut, the clock ticks… at 08:00:00 a crowd (8–12 figures from the cast + crowd looks)
  sprints in from both edges, one slips on the snow, they pile into the door; three jammed shoulder to shoulder in the door
  frame; Mirza (orange, curly) squeezed against the glass; a beanie flies up. Motion stays smooth (no stepped / low-fps motion).
- In: a whip from v02 that "lands" as the CCTV frame (a quick white flash-noise frame band is fine but ≥ 2 frames, never 1).
  Out: the picture glitches/whips back to colour on v05's "I", straight into the night shop (23:55; the shop is set
  to night under the feed, so no day frame shows). Shot ≥ 1 s everywhere; no hard cut.
- Sound: CCTV hum (low 50 Hz-ish hum + hiss), the crowd roar band-passed as if heard through a camera mic, a door bang,
  a short electronic beep on 08:00:00; the music bed continues muffled (low-pass) underneath, never drops out.

NEW PIECES (lib/world.js, film.js):
Winter dressing for the street and shop (snow on cornice/roofs/sidewalk, falling snow layer, warm string lights on the facade,
small fir with baubles by the door), a night grade (lamps on; the dusk tint at 17:30), the CCTV overlay set (B/W filter
on the world group + grain/scanlines/type layer), fireworks (flat bursts in the sky, flashes on the window), the shop's "closed" sign + key, Kenan's family at home (wife/kids
in the flat figure language, tea glasses + baklava tray, no alcohol). Cast kept identical (Kenan, Mirza, Senad, Adnan, Edin, …).

SOUND:
Stand-in edge-tts Goran +15 %, v12 `speak` "Čero". Synth music bed, energetic: a stressed, driving groove through the problem
(busier with each try), muffled under the CCTV, a hit on the re-hook (fireworks), a lift into a bright festive major groove
(sleigh-bell shaker) on the turn, biggest on the payoff + CTA. One real sfx per beat from `assets/sfx/` (whoosh on whips, pop,
door-bell, flap-light, clipper, haptic/notification, sparkle on ✓, key/lock = click-soft or thud, end tone on the glass).

BANNED:
Alcohol (no champagne / rakija: tea, juice, baklava), pork, real people or brands, invented Chairo features (no "Popunjeno"
screen, no live queue, no auto-booking), labels above the phone, anything important in the bottom ~20 %, shots < 1 s, hard cuts.

END:
On "Chairo" the shop sign flips to the Chairo logo → glass quick CTA over the still-playing wide (lib/cta.js from recepcija:
`quick, glass, noBrand`): Napiši / FRIZER / u komentar / chip "i dobij aplikaciju besplatno" / chairo.app.

QA TIMES: listed by cue name in REVIEW.md after the build (frame 0 · v02 whip · CCTV 07:59 · CCTV 08:00 storm · CCTV → colour on "I" ·
23:55 on "ponoći" · 00:00 fireworks · flow steps · Zakazano · 17:30 sit · 18:00 lock · home · sign flip · CTA · end).
