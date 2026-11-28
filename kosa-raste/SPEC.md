# Chairo — "Kosa raste"

GOAL:    The viewer laughs at the bird, recognises the problem (you always book too late), and leaves knowing a re-book is one tap in Chairo.
OUTPUT:  HyperFrames, 1080 x 1920, 30 fps
TIME:    34 beats x 0.6 s = 20.4 s = 612 frames. 100 BPM, 18 frames per beat, bar = 4 beats = 72 frames. All times in config.js as beats.

LOOK:    Medium = the app's flat portrait illustrations (Dizajn.dc.html, viewBox 100x120), blown up to 10 px per unit.
         Ground: cream #F2EFE6, flat, no grain. Ink #141414 for every word.
         The client: the "short" look (skin #E8C4A8, shirt #1F2A3A), hair #5A3D26. Face = two dot eyes r 1.3u, one-line mouth 0.9u stroke, short brows, same ink.
         Hair = filled silhouette around the head + loose strands (round caps, 0.9u). Its outline "boils" at 12 fps (seeded by floor(t*12)), jitter grows with the days.
         Type: Plus Jakarta Sans. Counter "Dan" 132 px / 600, number 300 px / 800, tracking -4%. Journal line 46 px / 600. Bubble 60 px / 800.
         Phone + push + Zakazano: the real app screens (lib/screens.js, rebuilt from the design), dark #141414.
         End card: #141414 ground, logo strokes in cream, 72 px / 700 lines.
OBJECTS: tear-off wall calendar (dark header strip with month, cream page, big date, weekday, nail + string, pages flip up and fall);
         blackbird (kos: black body, orange beak + eye ring, wedge tail); nest of woven twigs with three grey chicks, beaks open orange;
         speech bubble from off-screen left (mama); iOS banner; iPhone with Zakazano.
MOTION:  Day counter rolls into each key and lands on the beat. Hair grows continuously with the day number.
         Head nods on every beat (1.2u, power2.out) until the nest; stops dead under the nest.
         Mood changes are takes: 0.25 s ease between face states, with a blink on the change.
         Bird: flaps at 12 fps, lands with a squash (scaleY .8 → 1.05 → 1), head snaps on 8ths.
         Snap: anticipation 0.3 s (hair inflates 6%, shakes), then 4 frames to the fade, head squash .94 → 1.03 → 1, pop lines.
         Tear to the end card: frame rotates up around its top edge (rotateX 0 → -95°) in 0.35 s, power3.in.

SHOTS (beats):
  b0      Dan 1, fresh fade, smile, "Svjež fade." Hook frame = finished poster.            sound: groove from beat 1
  b3-b6   Calendar tears a page per beat: 4, 7, 11, 14. Hair creeps.                         sound: page flips
  b6      Dan 14 "Prve pobune." Strands stick up; he looks up at them.
  b8      Dan 21 mullet. "Faza: mullet."  b9 bubble "Ošišaj se već jednom!" — mama; he side-eyes left.  sound: record scratch on b8, pop on bubble
  b11-12  Bird flies in, lands on b12 on the hair. Dan 30. b12.5 "Kos (Turdus merula) · podstanar". His eyes go up.   sound: wings, chirp
  b16     Dan 40 nest, chicks pop on b16.5/16.75/17. "Bez dozvole za gradnju." Head stops nodding. sound: chicks
  b18     iOS push slides in: "Vrijeme je za fade?" / "Opet isto: Fade · Kenan · pet 17:30". Music goes muffled.  sound: notification
  b21     Tap. Phone rises with Zakazano, tick draws.                                        sound: click, music stops, bell chord, haptic
  b24     Phone drops away. b24.5 anticipation.                                               sound: whoosh, riser
  b25     SNAP to the fade, pop. Counter back to Dan 1. Bird grabs the nest, glares, flies off right with the family. "Svjež fade. Opet."   sound: pop + bass, groove back, angry chirp, wings
  b28     Frame tears off → end card: logo draws, "Kosa raste." b29, "Termin je jedan dodir." b30, chairo.app b31. Hold to b34.  sound: paper tear, bells

BANNED:  dark void; glow; gradients as decoration; pill chips; everything fading up together; text moving while read; logo in a corner; emoji; fake HUD.
QA:      0.0 (thumbnail reads), 3.7 (Dan 14), 5.6 (mullet + bubble), 7.9 (bird + caption), 10.4 (nest), 11.6 (push), 13.6 (Zakazano), 15.2 (snap), 16.0 (bird leaving), 17.0 (tear), 19.5 (end card).
