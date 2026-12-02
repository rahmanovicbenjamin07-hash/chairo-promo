# Chairo — "Ovako zarađuješ · B low-poly" · SPEC (full film, v6)

GOAL:
A deadpan answer to "the best way to earn more as a barber?" that a barber laughs at ("Digni im cijene." → +5 KM empties the bench;
"Šalim se."), then the real answer: an app that makes booking easy, so clients come more often and show up on time, while he just cuts.
Viewer leaves with: "Ne kucaš poruke, nego šišaš." → comments FRIZER.

AUDIENCE:
Barbers / shop owners in BiH, Instagram/TikTok, Bosnian, sound often on (the owner's rap clip on the price joke) but the big type carries the words.

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, 30.3 s (v9 final, the owner's ElevenLabs v3 voice).
Every time comes from the voice or the owner's clip (config.js → `clip.hits` → cues).

ONE SELLING POINT:
Easy client booking (barber → day → time → "Zakazano") that lands as "Novi termin" pushes, plus the "Sutra imaš termin" reminder.

LOOK:    Low-poly night (lib/world.js, Three.js, flat shading, the approved sample): shop with checker floor, mirror, warm sconces (the
         shade itself is the warm light: unlit material, no halo, no bloom: the bloom threshold is 1.8), cool window, price board +
         waiting bench; Mirza's living room with a coffee table. Post: DOF, (near-off) bloom, ACES, grade, vignette, grain.
         Gold flood out of the narrator's held-out phone = the app taking over (in the music's silence).
         Type Plus Jakarta Sans 800 cream (gold on the key word), each block on a soft dark backing, beside a face on a calm area.
         PHONES (v4): one rounded iPhone 16 Pro body for every phone (lib/world.js makePhone: lib/iphone.js proportions, r 66 pt body,
         r 62 bezel, r 55 screen, titanium bevel). The screens are the REAL app screens: lib/phones.js builds them in the DOM
         (lib/screens.js + lib/iphone.js), tools/capture-screens.mjs renders them to assets/screens/<S|K|M>/NNN.jpg, world.js maps the
         frame for film time t onto the 3D screen. No DOM phone on top of the 3D picture anywhere. v5: her phone is in her right
         hand: a grip built in the phone's space (palm on the back, thumb over the camera-right edge, four fingertips over the
         other edge), the rig's forearm ends behind its wrist.
         Notifications = the sletis-s-mora look (translucent rounded cards, 8 pt gaps, dark Chairo icon with the cream chair, Inter);
         the enlarged reminder card at Mirza's = the sletis .ff card. CTA = lib/cta.js (comment mode, noClose).

v6 FIXES: hair caps double-sided (no see-through hair); Kenan's apron is a curved bib (the flat box read as a plate); Kenan stands
         15 cm further from the client, scissors held in his right fist (rings + shanks in the curled fingers), blades aimed at the
         side of the client's hair (X in the client's head space), eased open/close; a comb in his left fist in front of his left
         chest (no arm through the torso); Mirza's phone held by the built right-hand grip; his thumbs-up = one eased 0.5 s arc,
         elbow out, longer thumb clear of the fist, held ≈ 0.8 s; the narrator's phone bigger / higher / a touch right (she turns
         her chest 0.28 rad so the arm reaches without stretching); booking screens change by fade-out → staggered fade-in.
OBJECTS: narrator (host, her phone in her right hand from "Šalim se."), Kenan (fade, beard, apron), client in the chair (cape),
         Edin + Tarik (waiting on the bench), Mirza (curly, teal), price board (CIJENE: Fade 15 KM / Brada 8 KM / Klasično 12 KM,
         "+5 KM"), scissors, comb (v6), three rounded iPhones (hers, Kenan's on the trolley, Mirza's in his hand), big type, booking flow +
         Zakazano, Kenan's lock screen with one "Novi termin" push (background),
         "Sutra imaš termin" reminder, Mirza's thumbs-up fist, FRIZER CTA + comment stream (v7: no urgency type).

MOTION:  everything a pure function of t. ONE ROOM: inside the shop the camera only moves (eased); the only dips (0.45 s) are to
         Mirza's home and back. The camera never enters a body (checked per frame: window.__AUDIT_CAM paints a red flag if the
         camera is < 0.17 m from a head, < 0.22 m from a chest, < 0.12 m from a limb; v5 render: 0 frames). No roll.
         Words slam in with the voice, then hold still.

SHOTS (by voice line), framing waist-up to almost full body, faces in the upper third, room above/at the sides:
  v01  her medium-wide (mid-thigh up); NAJBOLJI NAČIN / DA ZARADIŠ VIŠE / KAO FRIZER? under her face; brows up on the question
  v03  the camera eases (1.25 s) straight to a wide on HER (price board + Kenan behind); Kenan walks from the chair to the board
       during the move; she side-steps to her right; DIGNI IM / CIJENE. beside her face (right of it) on the calm wall
  clip the owner's clip: the bed cuts out, her line ends over the clip's quiet intro, then 6 hits: block punch → DIGNI → IM →
       CIJENE. → shake → the biggest punch (each settles in ≤ 0.24 s, still between hits; the words are still for 0.9 s before
       hit 1); a small camera punch-in + light pulse on each hit; the client nods on the hits; Kenan chalks "+5 KM" over the last
       three, the last hit pops it on the board and the bench walks out
  v04  push in (0.8 s) to her medium shot: deadpan, one eyebrow up; her right hand goes behind her back; behind her Kenan wipes
       the +5 and walks back to the chair · the bed is back
  v05  silence (voice + room tone): she swings her phone out from behind her back and stretches her right arm toward the camera
       (a 1.0 s push in on her, no other character); the screen faces the camera (the app: "Kod koga ćeš?", Kenan), the gold
       floods out of it; v6: the phone ≈ 16 % bigger, inside the safe area (x ≈ 120–525, bottom above 1500);
       v7: the camera a touch lower/right, the phone centred in front of her chest (x ≈ 411–786 of 1080, same size, top under
       her lips); APLIKACIJA / ZA SALON. LEFT of the phone at the height just under her lips (top 640, left 56, 56 px, soft dark
       backing): right of it there is no room inside the safe area
  v06  the bed back hard: her phone runs the booking: sweep on Kenan → Nastavi → the drums roll to Petak / 17:00 (sweep) →
       Zakaži → Zakazano (sweep) · clicks, haptic. v6: every screen change = the old content fades out first, then the new
       elements fade 0 → 1 one after another with a 10–14 px eased rise (title lines, band + drums, chip, note, button label;
       Zakazano: check, title, card, its rows, buttons); the title/note swap on "Petak 17:00" is a crossfade
  v07  an eased move (1.4 s, it eases back first, its look turns early) from her to Kenan cutting, his face visible (v7: he stands
       behind-right of the client facing the head, upright, feet under the hips; left palm resting on the crown, scissors at
       the temple, no comb; the shot aims between them); his phone on
       the trolley lights with "Novi termin" · the biggest drop
  v08  dip home: Mirza lies back on his couch, phone in his right hand; the reminder lands on his screen + the enlarged card
       under him (v7: elbow on his side, the phone continues the forearm, screen to his eyes); "oh right", a thumbs-up (v7: one
       eased rise of the whole arm, an L: upper arm out, forearm vertical, a left fist side-on, finger-sized thumb); dip back to the shop: he walks in, Kenan double-takes
  8–9  lib/cta.js comment mode: Besplatno / za tvoj salon → comment pill FRIZER typed → big 3D FRIZER, "Napiši / u komentar", chip, stream
  end  v7: no urgency line; the film ends 1.35 s after "besplatno!" on FRIZER + the stream; no logo close
  CTA  v7: the owner's full track plays under the CTA (config.js clipCta); the stream and the big FRIZER pulse on its measured onsets

SOUND:
Voice (v9, final): the owner's ElevenLabs v3 takes, one narrator voice for everything, one file per line (`snimak/tts/<id>.mp3`,
CTA `snimak/tts/cta-ask.mp3` + `cta-comment.mp3`), Scribe word times, levelled per line to one speech RMS (v04 +4 dB). Music synthesized in tools/build.mjs: 140 BPM half-time trap/drill in F minor
(808, clap+snare on 3, 8th → 16th hats with rolls, a dark pluck hook): tense from frame 0, OUT for the owner's clip (config.js `clip`:
source/daytona.mp3 at cue clipIn, gain 0.72, its short-term loudness ≈ 2.4 dB over the bed's loudest, 0.3 s fade-in over her line,
0.25 s fade-out), back on "Šalim se." (one kick + 808), SILENT under "Aplikacija za salon." (no riser: the silence is the hit), back
hard on v06 (crash, kick, 808, bells), biggest on v07. Ducked −11 dB under the voice. v7: from 23.23 s ("Hoćeš li je za svoj
salon?" − 0.05) to the end the bed is OUT and the owner's FULL track plays (config.js `clipCta`: source/daytona-full.mp3 from 26.0 s
into the mp3, straight through, no loop, 0.9 s fade into the film's end; it ends at ≈ 32.95 s of the mp3). gain 0.42 (the file is
≈ −5.4 LUFS, +2.8 dBFS peaks); under every CTA line ducked −14 dB with its highs pulled to 35 % (900 Hz low-pass blend), back up in
the gaps (attack 50 ms, release 180 ms).
SFX one per beat (config.js sfx / sfxLists).

BANNED:
WhatsApp/Viber/iMessage marks · logo in a corner · titles above the phone during the app part · text that moves while read · running labels ·
stacked sound effects · invented app features · the chair-logo close (this film only) · banners while the app is open.

QA (seconds; stills in snaps/v6-<t>.png):
0 · 1.9 · 3.4 · 4.6 · 5.0 · 6.2 · 7.1 · 7.9 · 8.4 · 9.2 · 9.9 · 11.1 · 12.3 · 13.3 · 14.3 · 15.6 · 17.0 · 18.6 · 19.9 · 21.5 · 23.0 · 26.5 · 29.3 · 31.3
