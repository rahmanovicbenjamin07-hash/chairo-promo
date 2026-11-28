# Chairo — "Barber, off the clock"

GOAL:    A barber finally sits down at night; every attempt to relax (movie, game, coffee) is wrecked by booking DMs
         until a STOP sign slams in. The room flips to gold and Chairo shows the fix: clients join his shop by name,
         book on their own, and he just sees his day. Viewer leaves with "Cut hair. Not DMs."
AUDIENCE: barbers and shop owners. English copy and English app mock-up (the brief's), no prices on screen.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps, 32.0 s = 960 frames. Every time in config.js, in SECONDS.

LOOK:    Low-poly 3D living room (Three.js, lib/room.js), flat-shaded, the dm-deleted family of films.
         Night: navy wall, moonlit window, TV glow as the second light, the phone lights his face.
         Barber cues: wall-mounted rotating barber pole, poster with crossed scissors + comb, shelf with clippers,
         a straight razor, the blue comb jar, a spray bottle. Gold: sunset window, floor lamp, warm grade.
         Post: depth of field, soft bloom, ACES, grade, vignette, grain, freeze desaturation, blur behind the phone.
         Type: headline + captions Instrument Serif (italic captions), chips/labels Plus Jakarta Sans 800.
         End card: cream ground, ink chair logo, navy "CUT HAIR.", gold "NOT DMs.", ink CTA pill.
OBJECTS: the barber (one rig in every shot: fade + beard, mustard tee, navy jeans), his phone, popcorn, remote,
         controller, mug; white DM bubbles (avatar, name, typed text, unread dot) pinned above his phone;
         the "DMS TONIGHT" counter chip; the STOP sign; the iPhone (lib/iphone.js) with four app screens;
         a finger; confetti; chips "1 CLIENT → 1 BARBERSHOP" and "6 APPOINTMENTS TODAY".
MOTION:  Cuts between scenes, slow push-ins within them. Buzz = phone wobble + a small screen shake (lib/fx.js).
         Bubbles spring in, type, stack, drift up. STOP: everything freezes, the sign slams with a big shake,
         bubbles are knocked off screen. White flash → gold. Phone floats up, screens slide in from the right.

SHOTS (seconds):
  0–3      hook: he drops onto the couch, bounces, exhales (head back, eyes shut). Headline 0.55–2.8.
  3–7      movie: over-the-shoulder, remote → play 3.45 · front: popcorn 4.3 · buzz 4.9 + bubble · phone up 5.25 ·
           cut to the TV: paused 5.95 · back on him. Counter 1.
  7–10.2   game: controller in hand, glances at 7.7 / 8.5 / 8.85, drops it 9.25. Counter 1→4.
  10.2–13.6 coffee: sip 10.35, buzz storm 11.0, table rattles, splash 11.2, six bubbles, counter 4→17.
  13.6–15.4 STOP: freeze 13.6 (silence), slam 13.72, knock 13.78, "Stop.", silence 14.62–14.95, swell.
  15.4–18.8 intro: white flash, gold room, phone floats in, the chair draws itself on the splash.
  18.8–22.4 join: "Fade Factory" typed 19.05–19.95, result 20.1, Join tapped 20.75 → green check, one-shop note, chip.
  22.4–25.6 book: Tomorrow 22.95, 2:30 PM 23.55, Book 24.2, Booked + confetti 24.35.
  25.6–28.6 today: barber's Today list, 4:00 PM Sam slides in 26.55, chip 5→6; he lounges below, phone face-down.
  28.6–32   end card.
SOUND:   all in tools/build.mjs → music.wav (lo-fi 84 BPM night, warm 112 BPM gold) + fx.wav + vo.wav → mix.wav.
         Temporary voiceover: Kokoro af_heart (local), until the real narration is supplied.
BANNED:  WhatsApp/Viber/iMessage marks (generic white bubbles only); prices/currency; logo in a corner.
         (Kept on purpose from the brief despite the house list: pill chips, the 👋 emoji in one DM, bloom/glow, navy.)
QA:      1.6 (headline) · 3.8 (TV, play) · 5.6 (first bubble) · 6.2 (paused) · 8.9 (game) · 12.0 (burst) · 13.95 (STOP) ·
         16.6 (splash) · 19.7 (typing) · 21.3 (joined + chip) · 23.7 (tap 2:30) · 24.7 (booked) · 27.0 (today) · 30.9 (end).
