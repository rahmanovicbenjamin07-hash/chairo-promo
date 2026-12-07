# Chairo — "Napravio si Chairo" · SPEC

GOAL:
A beat-for-beat Bosnian remake of the owner's reference (`source/reference.mp4`, "…congrats, you just built Ehleqli"):
the barber's day grows from one client to a full shop, a couch, a notebook with four clients on the same 17:00 — until every client gets his own
time on his phone and walks straight into the chair. Viewer leaves with: "Čestitam, upravo si napravio Chairo."

AUDIENCE:
Barbers / shop owners in BiH, TikTok/Reels, sound on (one-word captions carry it with sound off too).

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, ~40 s (reference 38.6 s + the FRIZER line on the end card). Every time comes from
the voice (config.js → cues); each line starts at its reference slot (`vo[].at`).

ONE SELLING POINT:
Every client has his own booked time (Chairo booking + "Termin uskoro" reminder), so nobody queues in the shop.

LOOK:
Exact copy of the reference: flat/soft-shaded vector street (sky, clouds, pale towers, palms, road with dashes),
green barbershop with gold-trimmed sign "BRKO BARBER", cream diamond wall, analog clock, "CIJENE" board (KM),
gold oval mirror with bulbs, green barber chair, pole, plant, checker strip, green couch; house with red roof,
blue sofa, lamp. Chunky front-facing cartoon people, each a different shirt/hair. Bottom pill bar collecting one icon
per idea (gold = tried, red = failed, green ✓ = Chairo). One-word white captions with dark outline, upper third,
pop-in; the brand word "Chairo" in green. Chairo phone = dark app (client home "Početna", Kenan card, countdown).

VOICE:
Stand-in edge-tts `bs-BA-GoranNeural`, one file per line, per-line rate (+12…+38 %) and tempo to fit the slots.

MUSIC / SOUND:
Reference measured: no continuous bed (gap floors −28…−59 dB), edit rhythm ≈ 112 BPM, −14.1 LUFS. Light synth
groove at 112 BPM kept low; SFX one per beat (pops, whooshes on the camera moves, door bell, couch thud, pencil,
notification); the reference's own end-card tone cut raw from its silent tail.

END:
Sign flips to the Chairo logo on "Chairo" → white end card (logo draws, Chairo, chairo.app) → "Napiši FRIZER u
komentar" + yellow "besplatno za tvoj salon" chip (house rule: FRIZER CTA in every film, written, card style).
