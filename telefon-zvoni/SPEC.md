# Chairo — "Telefon zvoni" · SPEC (ulica style)

GOAL:
Take the barber through the booking problem he really has: calls interrupt the cut → he stops answering and loses clients →
messages eat ten minutes per booking → a story with free times gets double-booked → he lets the client see the free times and
book on his own (= Chairo). Viewer leaves with: "Čestitam, upravo si napravio Chairo."

AUDIENCE:
Barbers / shop owners in BiH, TikTok/Reels, sound on (one-word captions carry it with sound off too).

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, 29.2 s (speech ends 25.3 s, then the end card). Every time comes from the voice (config.js → cues). Lines run end to end (squeeze).

ONE SELLING POINT:
The client sees the barber's free times and books himself; the barber just gets "Novi termin" (app truth: booking flow +
the barber's "Novi termin" push).

THE CHAIN (one icon per idea):
  v01  Otvorio si frizerski salon. · the shop builds itself · shop gold
  v02  Klijenti te zovu da zakažu. · cutting; the counter phone rings · phone gold
  v03  Javljaš se usred šišanja, a mušterija čeka. · phone at the ear, client waits / looks at the clock, Senad sighs
  v04  Pa više nisi javljao. · it rings, he ignores it · phone red
  v05  Propušteni pozivi. Izgubljene mušterije. · missed calls stack on the phone; a caller outside hangs up and leaves
  v06  Pa si prešao na poruke. · he texts between cuts · chat gold
  v07  Za jedan termin dopisuješ se deset minuta. · bubbles over him, the clock runs 10 min, client boils · chat red
  v08  Pa si slobodne termine stavio na story. · his story: "Slobodno danas: 14:00 · 15:30 · 17:00" · story gold
  v09  Dvojica uzmu isti termin. · two clients at once, bump, both "17:00!", Kenan shrugs · story red
  v10  Pa si napravio da klijent sam vidi slobodne termine. · Mirza at home, real booking flow (barber → time drums) · booking grn ✓
  v11  I sam zakaže. · Zakaži → Zakazano
  v12  Tebi samo stigne: Novi termin. · Kenan's lock screen, lib/notif.js push · all earlier icons turn grn ✓
  v13  A ti mirno šišaš dalje. · calm cutting, phone quiet
  v14  Čestitam, upravo si napravio Chairo. · pull back, sign flips · —

NEW PIECES:
Counter phone on a stand (lib/world.js, `config.counterPhone`: glow, ring waves, buzz, lit push), the phone-at-ear arm (`earP`
in World.person), the couch + Senad popping in the opening, message bubbles + "17:00!" speech bubbles (index.html CSS),
phone screens: missed calls (notif.js card look, green phone icon), a generic story, the real booking flow + Zakazano
(lib/screens.js), lock screen + push. Shots T3 R4 S5 T7 B9 A13 (film.js `S`).

SOUND:
Stand-in edge-tts Goran +15 % (the kit's base rate, no per-line rate) → the owner's ElevenLabs v3 one-take (snimak/tts/PROMPTS.md).
One sfx per beat; end tone. Music: the kit default (112 BPM synth at 0.32), still an open question.

END:
Sign flips to the Chairo logo on "Chairo" → white end card (logo draws, Chairo, chairo.app) → "Napiši FRIZER u komentar" + yellow chip.

QA (cue names to snapshot):
ring2 answer clock3 ring4 miss hangup5 msg red7 times8 bump9 say9 shrug9 swipe10 tap10 flick10 done11 ban go sign card
