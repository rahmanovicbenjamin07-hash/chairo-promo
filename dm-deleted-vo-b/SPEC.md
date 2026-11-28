# Chairo — "What if every DM got deleted tonight?"

GOAL:    Borrow the viral "What if the sun exploded?" format: one calm, continuous 3D shot of a little town while a
         counter climbs. Couples and families lose memories; barbers lose their whole week. One barber doesn't,
         because his bookings never lived in DMs. The viewer leaves knowing that barber uses Chairo.
AUDIENCE: barbers and shop owners first, everyone who scrolls second. English copy (the brief's), the app screen is the real (Bosnian) app.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps, 64 s = 1920 frames. Every time in config.js, in SECONDS.

LOOK:    One low-poly 3D diorama (Three.js, lib/world.js), flat-shaded, seen from a balcony railing (foreground, out of focus).
         Left: salmon apartments, couple in a lit 3rd-floor window. Centre back: cream family house, big living-room window
         (sofa, family, four photos on the wall). Right corner: blue barbershop (red/white awning, striped pole, checker floor).
         Across the street: a cream barbershop with a green awning and a tiny chair mark on the glass (the Chairo barber).
         Light: midnight → blue hour → dawn → sunrise → bright morning (config.light), stars and moon fade, lamps go out.
         Depth of field on every shot: focus = the shot's look point; one thing sharp at a time.
         Type: captions + title + HUD number in Instrument Serif (italic for captions), white with a soft shadow;
         HUD label/subline Plus Jakarta Sans 800/700 uppercase, letter-spaced. The CHAIRO slam is the only loud sans word.
OBJECTS: glowing chat bubbles (dots / lines / heart) above people and at windows; a heart that cracks; a voice-message
         waveform that flattens; photos that go blank; a flower sticker that shatters; an empty "Chats" list;
         "same time?" bubbles; three clients at one door; the phone (lib/iphone.js) with Raspored; four feature cards.
MOTION:  No cuts. The camera eases between shots (config.camera), drifts slowly, pushes in while holding.
         Whip-pan with a shutter smear into the Chairo barber. Freeze: world + camera stop dead, desaturate, slow zoom.
         Phone flies up, spins once, lands; world blurs behind it; features pop out one at a time, the previous one recedes out of focus.

SHOTS (seconds):
  0–8     wide → midnight. Title (top) to 4.4. HUD "ALL DMS ERASED IN" 0:08 → 0:00. At 8.0 every bubble pops.     sound: pad, piano, ticks, the wipe
  8–20    push into the couple's window. Phones at 12.4, look at each other 14.6, heart cracks 17.2. HUD climbs to ~347 bn.
  20–31   drift to the family window. Voice message flattens 21.6–23.2, photos blank 24.2–26.0, flower shatters 28.0.
  31–35   pull back to the bright square, no HUD.                                                             sound: almost nothing
  35–49   push into the barbershop. Empty chat list 37–41.6. Three clients arrive 42.6, look at each other 43.2.
          "same time?" bubbles 44.6–46.9 dissolve on the way. Clients leave 47.15 / 47.9 / 48.5; the square empties.  sound: pulse, clipper, street
  49–51   whip-pan (48.95 → 49.45) to the Chairo barber. Caption cut off mid-line.
  51      FREEZE. Total silence. 51.75 HUD snaps to "BOOKINGS LOST 0 · WITH CHAIRO", CHAIRO slams.
  52.5    whoosh, phone flies up, spins once; 53.0 lands — colour + sound back, bass hit.
  54–60   features: 54 profile + lock · 55.5 calendar + rings · 57 no-show stamp · 58.5 bars rise out of the screen.
  60–64   black. Title, footnote, the chair draws itself, Chairo, chairo.app.
SOUND:   all synthesized/mixed by tools/build.mjs into two stems: music.wav and fx.wav (ambiences, pops, whooshes, hits).
BANNED:  cuts; brand colours or marks of WhatsApp/Viber/iMessage; emoji; bold TikTok captions; pill chips;
         logo in a corner; text moving while being read.
QA:      1.2 (title+countdown), 6.2 (bubbles), 8.4 (pop), 13.4 (couple), 17.6 (heart), 22.6 (family), 25.6 (photos), 28.3 (flower),
         33 (bridge), 38.5 (empty list), 43.6 (three clients), 45.8 (same time?), 47.8 (leaving), 49.25 (whip), 50.6 (Chairo barber),
         51.95 (slam), 52.75 (phone flying), 53.5 (landed), 54.7 / 56.3 / 57.9 / 59.5 (features), 61.6 / 63.8 (end card).
