# Chairo — "Poruke vs Chairo" · variation B

B = the slower cut: 96 BPM, 51 beats (31.9 s). One phone has the floor at a time (config focus: the other dims and steps back);
key lines are lifted out as enlarged callouts over the clock (config callouts); bookings land big and lit, the TERMINI counter pops.
Left chaos cut to 5 banners and 3 sends. Beats below are from variation A; config.js is the source of truth.

GOAL:    A barber watches his own afternoon on two phones: on the left, poruke eat the day and book nothing;
         on the right, Chairo fills Friday by itself. He laughs at the left, wants the right.
AUDIENCE: barbers and shop owners. Barber's point of view.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    42 beats x 0.5 s = 21.0 s = 630 frames. 120 BPM, 15 frames per beat. All times in config.js as beats.

DIRECTION: B · "Ticking thriller".
LOOK:    Ground #0b0b0b. The left half carries a low red heat (radial, #5a0f0f) that grows every act; the right half stays neutral.
         One shared clock on top: Plus Jakarta Sans 800, 250 px, tabular, cream. Weekday label above it.
         On each jump: digits scramble for half a beat (16ths), slam on the beat (scale 1.1 → 1), the clock flashes red,
         the frame shakes, the left heat flickers up.
         Two iPhones (lib/iphone.js) at scale 1.25, centred on x 270 / 810. Labels "Bez Chairo" (red) / "Sa Chairo" (cream) above them.
         Two counters under them: PORUKE / TERMINI.
LEFT:    a generic messenger, "Poruke" (no brand): light screen, white incoming bubbles, coral (#FF5A36) outgoing bubbles,
         a generic keyboard. Client: Mirza. Other people drop in as in-app banners and the unread badge on the back arrow grows.
         Battery drains 64% → 9% (red).
RIGHT:   Chairo, Raspored tab (dizajn.html, salon screens): Petak, 23. oktobar, slots 09:00–18:00, dashed "Slobodno" cards
         filled one by one by real bookings. As in the app: while it is open a new booking only buzzes and adds to the bell badge
         (src/lib/push.ts: no banner in the foreground); while the phone is locked, the real push shows on the lock screen:
         "Novi termin" · "Dino: Fade + brada, pet 23.10. u 17:00" and "Termin pomjeren" (client moved his own booking).
         Same people as on the left (Mirza, Senad, Adnan, Edin, Tarik) — on the right they booked themselves.
STORY (beats):
  b0   14:02  L: "Imaš li sutra u 5?" → barber types "Imam. Vidimo se sutra 👍".  R: Mirza drops into 17:00.
  b5.5 lock.  L push: Mirza "Izvini, može u 6?"   R push: Termin pomjeren · Mirza 18:00.
  b8   16:47  L: "Može u 6." + Senad banner.  R: Mirza slides 17 → 18, Haris 09:00, Emir 10:00.
  b13.5 lock. L push: "A ustvari prekosutra?"     R push: Novi termin · Faruk 11:00.
  b16  19:30  L: types a long answer, deletes it, "Može. U koliko?" Banners pile up.  R: Faruk, Senad, Adnan.
  b21.5 lock. L: Tarik "svadba", Mama "Jesi jeo?"  R push: Novi termin · Dino 17:00.
  b24  21:15  L: chaos — banners every half beat, badge to 48, barber sends "Može" "Ne može" "Sutra?" "Ko je ovo".
             R: Dino, Tarik, Edin → the day is full (9 termina · 138 KM).
  b32  23:58  Hit, then silence and real-second ticks. L: Mirza "Ok onda u 5? 🙏" and his typing dots. Badge 99+.  R: full day.
  b36  cut to end card: logo draws, "Ti šišaj." "Chairo zakazuje." chairo.app. Hold to b42.
SOUND:   all synthesized from config.js by tools/build.mjs, three stems on the beat grid:
         music.wav — tick-tock clock + D-minor pulse that thickens every act (quarters → 8ths → 16ths → heartbeat),
         a riser + impact on every jump, silence at 23:58, D-major warmth on the end card.
         fx-left.wav (panned left): pings, vibration, keystrokes, sends, lock clicks.
         fx-right.wav (panned right): one bell per booking, climbing a scale until the day is full; soft haptic.
BANNED:  WhatsApp/Viber/iMessage colours or marks; app features that don't exist; banners in the open Chairo app;
         text moving while it must be read; logo in a corner.
QA:      0.0 (hook reads), 1.9 (typing), 3.5 (first booking), 3.4 (lock push), 4.2 (16:47), 9.0 (delete joke), 12.3 (chaos),
         14.0 (day full), 16.6 (23:58), 18.5 (end card).
