# Chairo — "Od kupatila" · SPEC (ulica style)

GOAL:
The barber's origin story as an escalation: at 14 he cuts his mates in the family bathroom → word gets out, the queue runs to
the street → the inspection shuts it → he opens a real salon → the waiting clients get bored → he adds speakers and a console →
now the salon is full and nobody gets a haircut ("Ko je sljedeći?": every hand goes up) → each client takes his own free time
on his phone and sits down exactly on it (= Chairo), and FIFA stays. Viewer leaves with: "Čestitam, upravo si napravio Chairo."

AUDIENCE:
Barbers / shop owners in BiH, TikTok/Reels, sound on (one-word captions carry it with sound off too).

OUTPUT:
HyperFrames, 1080 × 1920, 30 fps, 25.4 s real (story 26.07 s at `config.speed` 1.025; speech 0.04–22.15 s story, then the
end card). Every time comes from the voice (config.js → cues). Lines run end to end (squeeze).

APPROVED DEVIATION FROM STYLE.md §1:
Line 1 is NOT "Otvorio si frizerski salon." The hook is the bathroom (owner's idea, "go ahead" on the script). The measured
opening build (cue block 1, lib/kit.js opening(), numbers unchanged) runs from line 4 ("Pa si otvorio pravi salon."):
config.js `open(c.build)` with `c.build = L.s("v04") + 0.02`, after a whip to the street (`wide0`). The bar rises at 0.05 s
(`c.barIn`), so it is up from the hook. The camera starts on the bathroom (film.js sets the kit's start shot, see its comment).

ONE SELLING POINT:
Clients book themselves: each picks a free time on his phone, the barber gets "Novi termin" on his lock screen
(`Mirza: Fade, pet 23.10. u 17:00`, `Senad: … u 17:30`, `Adnan: Klasično, … u 18:00`), and each one sits down on his time.

THE CHAIN (one icon per idea):
  v01  Imaš četrnaest godina i šišaš raju u kupatilu. · HOOK: frame 0 in the bathroom, kid Kenan (no beard, green T-shirt)
       mid-cut, his mate sits in the dry bathtub with a towel as the cape · scissors gold
  v02  Pročulo se. Red ti ide do ulice. · pull back: the queue of schoolkids (backpacks) pops in from the WC door through the
       hallway out to the street; mom bangs on the door ("!"); pan along the queue; two more join on "ulice" · —
  v03  Pa ti je došla inspekcija. · the inspector (cap, tie, moustache, clipboard) walks in; heads turn; on "inspekcija" the red
       ZATVORENO stamp slams on (thud, shake), the kids scatter both ways · scissors red
  v04  Pa si otvorio pravi salon. · whip to the street: the shop builds itself (measured), grown-up Kenan drops in, the couch
       pops in with the props, push in · shop gold
  v05  Ali raji dosadno dok čeka. · the waiting room fills (pop), c1 under the cape in the chair; bored faces; the clock spins
       13:05 → 15:40; Edin falls asleep (Z z z) · —
  v06  Pa si dodao zvučnike i PlayStation. · two wall speakers drop in (the music lifts into the full groove on this beat, the
       woofers pump with it); the TV + generic console (no logo) grow in, a football game comes on; pads handed out · pad gold
  v07  Sad je salon pun, a niko se ne šiša. · c1 jumps out of the chair half-cut to play; Red walks in with his own pad; wide;
       push to Kenan alone at the empty chair tapping the clipper · —
  v08  Pitaš: „Ko je sljedeći?“ · Kenan asks (bubble); on "sljedeći" every hand goes up (Red, who only came to play, both) · pad red
  v09  Pa si napravio da svako sam uzme svoje vrijeme. · phones out; Kenan's phone up: three "Novi termin" stack on his lock
       screen, a green ✓ badge over each booker's head · phone grn ✓
  v10  I sjedne tačno kad je red. · the clock hits 17:00 on "tačno"; Mirza puts the pad down, sits on "red", cape · clock grn ✓
  v11  A FIFA? FIFA ostaje. · TV corner + couch + chair: "GOL!" on the screen on "ostaje", the couch jumps · —
  v12  Čestitam, upravo si napravio Chairo. · 17:30: Mirza out, Senad sits on his time (the chair never empty); pull back to the
       street; the sign flips to Chairo on "Chairo" → white end card → FRIZER CTA · —

NEW PIECES (lib/world.js, same flat language):
`config.bathroom` = the family flat with the bathroom (tiles, high window, towel hook, bathtub at z 21 over the mate, sink +
mirror, front-facing WC door in the partition, hallway with picture + lamp). `config.gameCorner` = two wall speakers (`#spkL`,
`#spkR`, pulsing `.woof`) and the TV cabinet `#tvset` (generic console, `#tvPitch` football game with `#tvBall`, `#tvGoal`).
Figure options: `pack` (backpack + straps), `tie`, `stache`, `board` (clipboard in the left hand), hair `bob` (mom) and `cap`
(inspector), the `armsPad` pose (game controller) and `armUpR/L` (a hand straight up, drawn over the head). `World.towel`.
Looks in config.looks: kidK, mate, mom, insp, k1–k9 (kids at scale 0.78, kidK 0.84). Shots in film.js `S`. Bar extra icons
`pad`, `clock`. The `#stamp` (index.html, screen space). tools/build.mjs: `line.speak` (stand-in respelling: "Čero",
"Plejstejšn"; captions keep the script) and `music.lift` (the groove's drums start on that cue).

SOUND:
Stand-in edge-tts Goran +15 % → the owner's ElevenLabs v3 one-take (snimak/tts/PROMPTS.md, still to write).
One sfx per beat: clipper (hook), click, whoosh, pop (queue), 3 soft thud knocks, thud (stamp), whip, the build's pop/click/
whoosh, pop (waiting room), thud (speakers), click (console on), key-press (pads), whoosh (c1 runs), clipper taps, pop (bubble),
thud (hands/red), click (phone), 3 × notification + haptic, whoosh (phone down), tick (17:00), flap (sit), pop (goal), whoosh,
flap, clipper, sparkle (sign), end tone, pop (CTA). Music: the kit's 112 BPM synth at 0.32, keys + bass only until v06's
speakers, then the full groove (`music.lift`). Still an open question (STYLE.md §13).

END:
Sign flips to the Chairo logo on "Chairo" → white end card (logo draws, Chairo, chairo.app) → "Napiši FRIZER u komentar" + yellow chip.

QA (cue names to snapshot):
cut1 scis1 raju1 kids2 knock2 red2 ulice2 dosla3 stamp3 whip4 build push1 pop5 zzz5 spk6 ps6 pads6 run7 pun7 niko7 say8
hands8 ban9 go10 clock10 sit10 goal11 leave12 sit12 sign card cardCta
