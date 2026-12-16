# Chairo — "Ne zvoni" · SPEC

GOAL:
First date. Lejla describes her barber ex ("nikad nije imao vremena", "telefon mu non stop zvoni", "sve poruke: jesi slobodan") and
every trait is Kenan, whose phone buzzes under the table (match → punch-in, three times). "A čime se ti baviš?" → the phone RINGS
out loud (a clipper ringtone), the whole café turns, caller ID "Senad fade" → "...IT." Turn: from the next day his clients book
themselves in Chairo. Second date: the phone lies face up and silent while the lock screen fills with 9 × "Novi termin".
"Ti si jedini kojem telefon ne zvoni." / "Ne zvoni. Samo zarađuje." The barber sees his own pain (the phone that never stops) in
second 1 and comments FRIZER.

AUDIENCE:
Young barbers in BiH (lead-gen, the poziv shape), scrolling TikTok / Instagram with sound on. Bosnian street talk.

OUTPUT:
HyperFrames, 1080 × 1920 portrait, 30 fps, 23.7 s (v1). Every time comes from the voice (config.js → cues), none typed by hand.

ONE SELLING POINT:
Clients book themselves in Chairo (Kenan → Fade → only free times → 17:00 → Zakazano); the barber's phone stays quiet and fills with
"Novi termin" pushes ("Mirza: Fade, sub 19.12. u 09:00").

LOOK (owner: start from kod-njenih/; engine copied from burek/):
kod-njenih exactly: lib/people2d.js figures (arms = forearm + sleeve + body), a multiplane world (lib/zvoni2d.js, built from
burek/lib/burek2d.js) with a camera that pans, pushes and whips (motion blur on the whips). Flat matte colours, bright. A modern
café: cream wall, oak slat panels, a big black-steel window on the street, plants, linen table for two, warm plank floor; evening =
the same café, the window dark, a candle, lemonades. Dialogue = speech bubbles centred at x 540, tail to the speaker; Kenan's
narration has no bubble and no captions; mouths never move. No frame-0 headline. Held phones = jesi-budan's low-held rig (forearms
+ thumbs, no .hshadow box); lap + table phones = lib/iphone.js lying in the world, straight-down shots; notifications = the shared
ChairoNotif card at true iOS scale. End = burek's spoken glass quick CTA.

OBJECTS:
- Kenan: burek's flat Kenan (quiff, same face), date clothes: sage overshirt over a cream tee. His phone.
- Lejla: 20s, long dark hair, coral top, gold earrings; coffee + tufahija (day), lemonade (evening).
- Senad (the caller, client): purple hoodie, glasses, side hair; on his sofa (TV with a football game, controller, headphones).
- Café patrons (Adnan, Amra, Tarik) at two side tables, the waiter with a džezva (freezes mid-pour; the cup overflows).
- Halal: coffee, tea, lemonade, tufahija. No alcohol, no pork, no religious markers, no flags.

SHOTS (by voice line):
  l1  frame 0: two-shot at the table, Lejla talking · push onto Lejla on "Nikad" · "vremena": BUZZ (cloth + cups jiggle, buzz
      lines at his knee) → punch on Kenan: frozen, tiny smile
  l2  whip down to his lap (under the table, from above): the phone face down, BUZZ, his palm presses it, BUZZ (muffled)
      → whip up: punch on Kenan, eyes down to his lap and back
  l3  whip down: BUZZ, he flips it face up: "Mirza · jesi slobodan sutra?", then "Edin · brate jesi slobodan danas?" stacks on top
      → whip up: punch on Kenan, the sweat drop runs, he looks to us
  l4  pull back to the two-shot, Lejla leans in, smiling
  ring  the clipper ringtone, MUSIC DEAD STOP, pull out wide: the café turns, the waiter freezes, the cup overflows; he lifts the
      phone: "Senad fade" (held 0.9 s before "...IT.")
  k1  push on Kenan: dead straight face, the phone low; declined (the ring stops) → two-shot: Lejla nods, impressed
  n1  TURN (music back): whip to Senad on his sofa, the phone in his hands: Kenan → Fade → 17:00 → Zakazano (Senad happy)
  n2  whip to the evening table, straight down: the phone face up between the lemonades + the candle; cards 1–2 land
  l5  two-shot, evening: she smiles at him (cards 3–6 light the phone on the table)
  k2  ★ push on Kenan: the smirk, a glance down → whip down to the phone: the 9th card lands on "zarađuje"
  cta glass quick CTA over the still-playing table shot; the film ends 0.6 s after the last word

SOUND:
edge-tts stand-ins only (no ElevenLabs): Lejla bs-BA-VesnaNeural +14 % +6 Hz; Kenan in the scene bs-BA-GoranNeural +8 %; Kenan's
narration + CTA hr-HR-SreckoNeural +12 % −2 Hz (a different voice from in-scene Kenan). Music: the recorded funk track
(assets/audio/music-funk.wav, kod-njenih) at 0.27, dead stop on the ring until the turn whip, fade under the CTA. One soft sfx per
beat: wood buzzes (buzz-wood-s), the clipper ringtone (assets/sfx/clipper-ring.wav, cut from the repo clipper.mp3, 1.5 s loop:
buzz-buzz-pause), a cup ting at the café turn, whooshes on the whips, soft clicks on the taps, a chime on Zakazano, a near-silent
tick per stacked card.

BANNED:
WhatsApp/Viber/iMessage marks · logo in a corner · titles above the phone · captions on narration · invented app features ·
floating full-frame phone · the .hshadow box · alcohol/pork · "link u biu" · counters on the CTA.

QA (snapshot times):
0.5 · 1.9 · 2.5 · 3.7 · 5.0 · 6.2 · 7.2 · 8.0 · 8.8 · 9.6 · 10.4 · 11.2 · 12.6 · 13.3 · 14.0 · 14.6 · 15.4 · 16.4 · 17.4 · 18.2 · 19.0 · 19.6 · 21.0 · 23.3
