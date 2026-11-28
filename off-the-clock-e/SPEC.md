# Chairo — "Barber, off the clock" · C (B + opening question, polite explanation, black-and-white STOP)

GOAL:    A barber finally sits down at night; every attempt to relax (movie, game, coffee) is wrecked by booking DMs
         until a STOP sign slams in. The room flips to gold and Chairo shows the fix: clients join his shop by name,
         book on their own, and he just sees his day. Viewer leaves with "Cut hair. Not DMs."
AUDIENCE: barbers and shop owners. English copy and English app mock-up (the brief's), no prices on screen.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps, 27.2 s = 816 frames. Every time in config.js, in SECONDS.

LOOK:    Low-poly 3D living room (Three.js, lib/room.js), flat-shaded, the dm-deleted family of films.
         Night: navy wall, moonlit window, TV glow as the second light, the phone lights his face.
         Barber cues: wall-mounted rotating barber pole, poster with crossed scissors + comb, shelf with clippers,
         a straight razor, the blue comb jar, a spray bottle. Gold: sunset window, floor lamp, warm grade.
         Post: depth of field, soft bloom, ACES, grade, vignette, grain, freeze desaturation, blur behind the phone.
         Type: headline + captions Instrument Serif (italic captions), chips/labels Plus Jakarta Sans 800.
         End card: the usual dark one (the chair draws itself, Chairo, chairo.app).
OBJECTS: the barber (one rig in every shot: fade + beard, mustard tee, navy jeans), his phone, popcorn, remote,
         white DM bubbles (avatar, name, typed text, unread dot) pinned above his phone;
         the "DMS TONIGHT" counter chip; the STOP sign; the iPhone (lib/iphone.js) with four app screens;
         a finger; confetti; chips "1 CLIENT → 1 BARBERSHOP" and "6 APPOINTMENTS TODAY".
MOTION:  Cuts between scenes, slow push-ins within them. Buzz = phone wobble + a small screen shake (lib/fx.js).
         Bubbles spring in, type, stack, drift up. STOP: everything freezes, the sign slams with a big shake,
         bubbles are knocked off screen. White flash → gold. Phone floats up, screens slide in from the right.

SHOTS (seconds):
  0–3      hook: he drops onto the couch, bounces, exhales. She asks "Do you ever get interrupted when you're trying to relax?" (0.4), also the headline.
  3–8.9    movie: over-the-shoulder, "Movie time.", remote → play 3.45 · popcorn 4.3 · buzz 4.9 (1) · phone up 5.25 ·
           5.7 / 6.1 (2, 3) · pause 6.4 (cut to the TV) · flood 7.0: jolt, popcorn flies, six bubbles, counter → 17.
  8.9–10.8 STOP (all grey + darker, the red sign the only colour): freeze 8.9 (silence), one hard hit 9.02 (no voice), knock 9.08, silence, swell.
  10.8–13.8 intro: white flash, gold room, phone floats in, the chair draws itself. "Meet Chairo."
  13.8–17.2 join: "Fade Factory" typed, Join → green check, one-shop note, chip "1 CLIENT → 1 BARBERSHOP".
  17.2–20.4 book: Tomorrow, 2:30 PM, Book → Booked + confetti.
  20.4–23.4 today: Today list, Sam 4:00 PM slides in, chip 5→6; he lounges below.
  23.4–27.2 the usual end card: black, the chair draws itself, Chairo, chairo.app.
SOUND:   all in tools/build.mjs → music.wav (lo-fi 84 BPM night, warm 112 BPM gold) + fx.wav + vo.wav → mix.wav.
         Temporary voiceover (5 short lines): Kokoro af_heart (local), until the real narration is supplied.
BANNED:  WhatsApp/Viber/iMessage marks (generic white bubbles only); prices/currency; logo in a corner.
         (Kept on purpose from the brief despite the house list: pill chips, the 👋 emoji in one DM, bloom/glow, navy.)
QA:      1.6 · 3.6 · 5.3 · 6.2 · 6.6 · 7.3 · 8.3 · 9.15 · 9.9 · 11.6 · 15.9 · 21.6 · 25.5
