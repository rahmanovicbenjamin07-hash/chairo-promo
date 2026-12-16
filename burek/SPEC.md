# Chairo — "Burek od 9" · SPEC

GOAL:
A barber never gets to eat: his 9:00 burek waits on the shelf all day (it cools, flies move in, a pigeon walks off with it),
his mum asks if he ate, his stomach answers, and he mentally eats a client's sandwich. From the next day clients book
themselves in Chairo, and he finally takes the bite. The viewer (a barber) sees his own day and laughs at the pigeon. Leaves
with: "Prije: telefon. Sad: burek."

AUDIENCE:
Young barbers in BiH, scrolling TikTok / Instagram with sound on. Bosnian street talk.

OUTPUT:
HyperFrames, 1080 × 1920 portrait, 30 fps, 32.6 s. Every time comes from the voice (config.js → cues), none typed by hand.

ONE SELLING POINT:
Clients book themselves in Chairo; the barber gets the push "Novi termin" ("Mirza: Fade, uto 15.12. u 09:30") and keeps cutting.

LOOK (owner: copy kod-njenih fully; jaran-bez-reda's later fixes):
kod-njenih exactly: lib/people2d.js figures (arms = forearm + sleeve + body), a multiplane shop world (lib/burek2d.js, built from
jaran-bez-reda/lib/jaran2d.js) with a camera that pans, pushes and whips (motion blur on the whips). Flat matte colours, bright,
warm wood plank floor, striped cream wall, teal wainscot, the window on the river + bridge. Dialogue = speech bubbles centred at
x 540, tail to the speaker; Kenan's narration has no bubble and no captions, mouths never move. No frame-0 headline. Held phone =
jaran-bez-reda's rig without the .hshadow box. The call = poziv's split frame (mama's kitchen on top, the shop below). The push =
the shared ChairoNotif banner at true iOS scale on a lib/iphone.js iPhone lying on the shelf (straight-down shot). End =
frizer-me-ostavio's spoken glass quick CTA.

OBJECTS:
- Kenan: barber, quiff, mustard tee (flat Kenan from ne-dodje-b); clipper, phone, burek in white paper.
- Mirza (black tee, beard): 9:00 client, navy cape. Clients in the time-lapse: red (11), teal (13), purple (15), green (17),
  mustard (Tuesday).
- Senad (purple coat, glasses) on the bench with a big sandwich in white paper.
- Mama: cardigan, bun, phone at her ear, a full tepsija steaming.
- Two cartoon flies, kod-njenih's pigeon, one feather.
- Shop: analog wall clock above the burek shelf, window, door ("OTVORENO"), price board "BRKO" (KM), bench, chair.

SHOTS (by voice line):
  k01  frame 0: Kenan, burek at his mouth, steam, clock 9:00 · cut off mid-word by the bell
  m01  whip to the door: Mirza, door swinging, bubble
  k02  Kenan puts the burek on the shelf; Mirza in the chair, navy cape snaps on
  k03  time-lapse wide (clock → 11, red cape), steam stops; between clients he reaches for the burek → phone in hand, 3 DMs pop
  k04  13:00 teal cape → push to the shelf: a fly lands, rubs its hands
  k05  15:00 purple → push: the fly brings a mate, fist bump
  k06  door shot: the door swings, the pigeon walks in, flies up to the shelf (pan to the wide, 17:00 green cape)
  k07  Kenan frozen, clipper on the neck · "Nemoj, brate." → punch on the pigeon: stares, grabs the burek (MUSIC DEAD STOP), flies out
  ma1  18:00 split frame: mama + tepsija on top; Kenan on the phone under the empty shelf (feather)
  k08  "Jesam, mama." → growl, push on his belly
  ma2  mama leans in, suspicious
  k09  whip to the bench: Senad unwraps a sandwich → Kenan's eyes narrow
  fx   1.5 s fantasy: warm sun-ray wash, he dives, one bite, cheeks huge, paper corner hanging out, crunch
  s01  HARD SNAP (MUSIC DEAD STOP): Senad hugging his sandwich, Kenan still at the chair, staring
  k10  Tuesday 9:00, Kenan cutting → straight down on the shelf: the phone, "Novi termin" lands (quiet buzz)
  k11  ★ Kenan with a fresh burek, the bite → punch on his happy face
  k12  the pigeon is back in the door; Kenan points at the phone on the shelf without looking; the pigeon puffs up, offended
  k13  glass quick CTA over the still-playing last shot; film ends 0.6 s after the last word

SOUND:
edge-tts stand-ins (no ElevenLabs): Kenan bs-BA-GoranNeural +12 %; Mirza hr-HR-SreckoNeural +12 % −4 Hz; Senad Srecko +14 % +12 Hz;
Mama bs-BA-VesnaNeural +8 %. Music: the recorded funk track (assets/audio/music-funk.wav, from kod-njenih) at 0.27, dead stop on
the grab until the call, dead stop on the snap until Tuesday, fade under the CTA. One soft sfx per beat (bell, cape flap,
clipper, haptic, DM pops, fly, flaps, growl, crunch, reverse whoosh at the snap, haptic on the push, whooshes on the whips).

BANNED:
WhatsApp/Viber/iMessage marks · logo in a corner · titles above the phone · captions on narration · invented app features ·
prices in € · pork/alcohol · floating full-frame phone · the .hshadow box.

QA (snapshot times):
0.5 · 2.6 · 3.9 · 6.0 · 7.4 · 8.3 · 9.9 · 11.2 · 12.6 · 13.2 · 13.6 · 15.0 · 16.7 · 18.5 · 19.5 · 20.9 · 21.9 · 23.0 · 24.2 · 25.4 · 26.7 · 27.9 · 29.5
