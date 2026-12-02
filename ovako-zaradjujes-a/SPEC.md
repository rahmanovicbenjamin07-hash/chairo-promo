# Chairo — "Ovako zarađuješ · A toon" · SPEC

<!--
  This is the creative brief. Write it BEFORE anything is animated; every later decision is checked against it.
  Each field has a short explanation in a comment (comments don't show up anywhere, delete them when you like).
  Keep it short: if a field needs more than ~5 lines, the idea isn't clear yet.
-->

GOAL:
<!-- One or two sentences: what the viewer FEELS, then what they LEARN, then the line they leave with.
     Sell the emotion first, the feature second. Example (stalni):
     "A barber writes the same 'Friday 17:30 as usual?' to twenty clients; Chairo makes it a regular appointment
      once and it repeats by itself. Viewer leaves with: Manje dopisivanja, više vremena za tebe." -->

AUDIENCE:
<!-- Who watches, where, and in which language. Barbers/owners or clients? Bosnian copy? Sound on or off?
     Example: "Barbers in BiH, scrolling Instagram/TikTok, sound often off → subtitles on the problem part." -->

OUTPUT:
<!-- Format and hard limits. The default below is the house standard; change only with a reason. -->
HyperFrames, 1080 × 1920 portrait, 30 fps, ≤ 30 s. Every time comes from the voice (config.js → cues), none typed by hand.

ONE SELLING POINT:
<!-- The single app feature this film proves, in app-truth words (what the app really does and calls it).
     One per film. If you have two, make two films. Check README → "App truth" before writing it. -->

LOOK:
<!-- Visual world in 3–6 lines: ground colour(s), illustration style, type, camera feel, end card.
     Name a reference film from this repo if one is close (e.g. "the stalni look: flat illustrated shop, warm sage").
     Things to decide: light or dark? illustrated, 3D, or footage? where does the phone sit? -->
Direction A sample: toon / cel-shaded 3D (Three.js, lib/toon.js). Cream world, 3-band cel shading, halftone dots in the darkest band, screen-space ink outlines (inverted hull, 4–6 px). Big-head characters. Comic type: Plus Jakarta Sans 800, cream fill, thick ink stroke, hard ink shadow; gold #E8C46A is the one warm accent. Notifications = the Chairo dark card. End: the chair logo draws (lib/cta.js paths), "Chairo", chairo.app.

OBJECTS:
<!-- Everything that appears on screen, as a list: characters (and how they look), props, UI screens, chips, labels.
     Anything not on this list should not show up. Short names here become the names in config.js. -->
narrator (woman, host: brown bob, gold earrings, grey top) · Kenan (barber, quiff, brko, cream shirt, ink apron) · client in the chair (grey cape) · Mirza (curly hair, grey hoodie, on a couch) · barber chair, mirror, shelf, counter with a phone dock · Kenan's phone (grey, generic) · Mirza's phone · scissors · DM bubbles (generic messenger: "Ima li termin sutra?", "Brate, jesi tu?") · push "Novi termin / Mirza: Fade, pet 23.10. u 17:00" · reminder "Sutra imaš termin / Fade · Kenan, sutra u 17:00" · comic panel wipe bar · brand close.

MOTION:
<!-- How things move, as rules not shots: e.g. "hard cuts between scenes, slow push-in inside a scene;
     words land as they are spoken; taps = finger dot + click + haptic; one continuous move, never stepped". -->
Everything is a pure function of time (hf-seek). Mouth from the voice's letter timings; blinks and brow lifts on cues. Hook words slam in on their spoken word and then never move. Calm transitions only: one eased camera pan with a pull-back (hook → shop, 1.3 s), comic panel wipes (0.55 s, same framing) for before → after and shop → home, a 0.4 s ink dissolve into the brand close. Cards pop under their phone (tail points at it) and hold still while read; a white pass sweeps them once.

SHOTS (by voice line):
  v01  hook: frame 0 = narrator close-up, mid-word, looking at us; FRIZERU, / OVAKO / ZARAĐUJEŠ / VIŠE. slam in word by word under her face ("VIŠE." gold, brows lift) · she points at the shop
  v02  camera eases over to the shop. BEFORE: Kenan stopped, thumbs on his phone (buzz), two DM bubbles, client glaring · wipe on "klijenti" → AFTER (same framing): Kenan cuts, smiling; the docked phone lights up, "Novi termin" card on "zakazuju"
  v03  wipe → Mirza on his couch, phone buzzes on "podsjeti", "Sutra imaš termin" card; "oh" face, then a smile and thumbs up on "zaborave"
  end  ink comes down, the chair draws itself, Chairo, chairo.app (no FRIZER CTA in this sample)

SOUND:
<!-- Voice (stand-in or which real voice), music (none / synth bed and its mood + bpm / a track), and the
     few sounds that matter. One sound per story beat, real and soft over synthetic and loud. -->

BANNED:
<!-- What must NOT appear. Start from the house list in README → "House rules" and add film-specific ones. -->
WhatsApp/Viber/iMessage marks (generic messenger only) · logo in a corner · titles above the phone during the app demo ·
text that moves while it is being read · running labels · stacked sound effects · invented app features

QA (check these moments in snapshots):
<!-- 6–12 cue names or seconds where something important happens; `npx hyperframes snapshot --at <s>` on each.
     After the first build, replace them with real seconds from the build output ("cues: …"). -->
