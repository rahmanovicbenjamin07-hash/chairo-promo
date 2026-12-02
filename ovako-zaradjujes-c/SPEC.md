# Chairo — "Ovako zarađuješ · C blocky" · SPEC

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
(direction-C sample, not the final spec) Bright, clean, slightly plastic 3D toy world in Three.js (lib/world.js): rounded boxes,
soft key + sky light, soft shadows, light ACES grade. Blocky avatars (cube head, box torso, box arms/legs; IK-placed), faces drawn on
the head (canvas texture: eyes, brows, mouth, cheeks). Brand ink/cream/accent + app alt accents (yellow, orange, mint, lime).
Type: Plus Jakarta Sans 800, cream with an ink outline. Cards: Chairo push look (dark #141414, cream text). End: dark, logo draw, Chairo, chairo.app.

OBJECTS:
narrator (woman, yellow jacket, brown bob, host) · Kenan (barber, moustache, flat-top, ink apron) · client in the chair (cape, annoyed → pleased) ·
Mirza (orange hoodie, couch) · shop set (checker floor, mint wainscot, mirror, BRKO BARBER sign, chair, cart with phone) ·
narrator corner (window, barber pole, plant) · living room (mint couch, rug, lamp, window) · 2 phones · clippers ·
2 DM bubbles ("Ima li termin sutra?", "Možeš li u 5?") · cards "Novi termin / Mirza: Fade, pet 23.10. u 17:00" and
"Sutra imaš termin / Fade · Kenan, sutra u 17:00" · yellow ring on the lit phone · logo close.

MOTION:
Everything a pure function of film time (hf-seek). Poses are keyed "takes" eased over 0.25–0.45 s; idle breath/sway always on.
Narrator's mouth from the voice's letter times; blinks on fixed seeded times. Gentle camera push inside each shot (≤ 1.1×);
shots change by a 0.45 s soft dissolve, no whip/roll. Hook words slam in on their spoken word and then hold still.
Cards rise out of the phone (back.out), then a thin white line sweeps the card once.

SHOTS (by voice line):
v01  narrator close-up into the lens, "FRIZERU, OVAKO ZARAĐUJEŠ VIŠE." slams in under her face; brows up on "više"; she turns + points
  v02  dissolve to the shop. BEFORE: Kenan types on a buzzing phone, 2 DMs pop, client annoyed, foot tapping. On "šišaš," he lays the
       phone on the cart and cuts; client smiles; the phone lights up by itself + "Novi termin" card (on "klijenti")
  v03  dissolve to Mirza on the couch: the phone lights, "Sutra imaš termin" card; on "zaborave" "oh right" face → thumbs up
  end  dark, the chair draws stroke by stroke, "Chairo", chairo.app (no FRIZER CTA in this sample)

SOUND:
Voice: edge-tts stand-in bs-BA-VesnaNeural +10%. Music: synthesized bouncy 116 BPM (build.mjs style "bouncy"), duck −11 dB.
SFX (one per beat): whoosh (dissolves, quiet), buzz (phone), pop ×2 (DMs), thud (phone on cart), notification (Novi termin),
chime (reminder), pop (thumbs up); shop ambience + clipper bed, low.

BANNED:
<!-- What must NOT appear. Start from the house list in README → "House rules" and add film-specific ones. -->
WhatsApp/Viber/iMessage marks (generic messenger only) · logo in a corner · titles above the phone during the app demo ·
text that moves while it is being read · running labels · stacked sound effects · invented app features

QA (check these moments in snapshots):
<!-- 6–12 cue names or seconds where something important happens; `npx hyperframes snapshot --at <s>` on each.
     After the first build, replace them with real seconds from the build output ("cues: …"). -->
