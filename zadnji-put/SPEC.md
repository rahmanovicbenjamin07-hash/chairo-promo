# Chairo — "Zadnji put me šišaš" · SPEC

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

OBJECTS:
<!-- Everything that appears on screen, as a list: characters (and how they look), props, UI screens, chips, labels.
     Anything not on this list should not show up. Short names here become the names in config.js. -->

MOTION:
<!-- How things move, as rules not shots: e.g. "hard cuts between scenes, slow push-in inside a scene;
     words land as they are spoken; taps = finger dot + click + haptic; one continuous move, never stepped". -->

SHOTS (by voice line):
<!-- The film, beat by beat, tied to the script lines (v01, v02…) instead of seconds.
     One idea per shot, held long enough to read. Format:  vXX  what we SEE  ·  what we HEAR (voice/sfx)  -->
  v01  hook:
  v02
  v03  turn:
  v04  app:
  end  the usual end card: dark, the chair draws itself, Chairo, two lines, chairo.app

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
