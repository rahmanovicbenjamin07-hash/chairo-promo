# Chairo — "Pljačka" · SPEC (path A "Noćna radnja", script v4 approved 2026-12-03; v3/v2/v1 history below)

**SCRIPT v4 (approved 2026-12-03, REVIEW Round 5; built in renders/v5c) — supersedes v3, v2 and v1 below where they differ.**

Story:
1. **Hook (unchanged).** Frame 0: Kenan mid-cut on Senad.
   - SLAM on beat 1: the door BANG, the door into the wall, bottles knocked over. Senad yelps and Kenan shouts (real vocal SFX).
   - „Ovo je pljačka!" → the cash is swatted away, „Nećemo pare." → „Hoćemo fade." → four masks off on four beats.
   - The home cuts under the masks: crooked bowl (Haris) · mullet + bald patch (Emir) · stepped flat-top (Tarik) · shaved runway (Dino).
2. **Kenan.** No words. A sharp gasp, hands up to his chest, and the clipper drops and clatters on the tiles.
3. **Haris, cold and flat:** „Mjesec dana nas držiš na seen."
   - Cut to Kenan's POV: the group DM pile (five unanswered messages, 22. sep → 17. okt) under a snare-roll build.
   - „Jučer 23:47 · Dolazimo." lands on the hit, held ≈ 1.05 s.
4. **Senad.** He swivels round in the chair, still in the cape, and raises his left hand like in class. Shaky, small: „Ja sam se zakazao preko aplikacije."
   - Under his line the music deflates comically: it is empty for ≤ 0.47 s, then a tense bed.
   - His right hand holds his phone toward the four, naturally: no pop, no turn to the lens.
   - The camera arcs round over his shoulder onto the real Chairo „Zakazano": Fade · 30 min, 15 KM, Petak 23. oktobar, **19:30 – 20:00**, U salonu, Brko Barber, Ferhadija 12; status bar 19:52.
   - It is readable ≈ 1.85 s, with the stripe over „u petak u 19:30.".
5. **Button, no voice, full energy.** The four stare at Senad, then at each other. Phones out, thumbs tap.
   - Haris's POV: his „Zakazano" lands (20:00 – 20:30).
   - Kenan picks the clipper up and cuts on (the hook framing).
6. **Close.** The shared CTA (comment mode + ask line), then the logo „Šišaj. Ne dopisuj se.".

**32.41 s measured** (`maxLength: 34`).

Removed: the cops, the siren and „Mi smo zakazani u osam."; „Pa što mi se niste javili?!"; „Mjesec dana ti pišemo!"; Haris's offended hand gesture.

Shots v4 (lib/world.js camAt), after the masks:
- KENAN medium (3/4 from his right, the clipper in frame as it falls)
- HARIS medium + push
- DM: Kenan POV
- SENAD medium, from the front-left, aimed between his face and the raised hand
- ZAK: the camera arcs round his shoulder onto the phone axis, fov 58 → 28
- BUTTON wide from Senad's side
- Haris POV onto his phone
- back to the HOOK framing (Kenan rising with the clipper)
- CTA pull-back

Music v4: `style: "heist-trap"`, 128 BPM, synthesized in tools/build.mjs (see REVIEW Round 5 for the measurements).

QA v4: 0.6 · 1.5 · 3.2 · 5.6 / 6.1 / 6.6 / 7.0 · 7.75 · 7.95 · 9.5 · 11.5 · 13.3 · 15.5 · 17.3–17.9 · 18.6 · 19.8 · 20.9 · 21.6 · 25.5 · 31.8. Head grids: `window.__plHeads = 1` (see handoffs/build-5.md).

**SCRIPT v3 „the DM motive" (approved 2026-12-02, REVIEW Round 4; built in renders/v4) — supersedes v2 and v1 below where they differ.**
Story: hook unchanged (frame 0 Kenan mid-cut on Senad → SLAM on beat 1 → „Ovo je pljačka!" → cash swatted, „Nećemo pare." → „Hoćemo
fade." → four masks off on four beats) → Kenan, arms open, shocked: „Pa što mi se niste javili?!" → Haris, offended: „Mjesec dana ti
pišemo!" → cut to Kenan's POV as he pulls his phone from the apron: a dark Instagram-style group DM („Haris, Emir, Tarik, Dino",
not WhatsApp/Viber/iMessage), five unanswered messages from 22. sep to 17. okt stagger in, then Haris „Jučer 23:47 · Dolazimo."
lands last on a music hit with a white stripe, held ≈ 1.4 s → siren, flat blue/red, everyone turns to the door, hands up (reverse
wide), cops crash in, two helmets off; the siren is gone 0.2 s before the cop speaks → cop „Mi smo zakazani u osam." → he draws his
phone from the vest and holds it up: the real Chairo „Zakazano" (`Screens.done()`: Fade · 30 min, 15 KM, Petak 23. oktobar,
20:00 – 20:30, U salonu, Brko Barber, Ferhadija 12), the camera pushes onto it (readable ≈ 1.8 s, stripe over „u petak u 20:00.")
→ button, no voice: the four look at each other, phones out, thumbs tap, Haris's POV: his own „Zakazano" lands; hard cut to Kenan
back cutting Senad → shared CTA (comment mode + ask line, `cta` in config.js) → logo „Šišaj. Ne dopisuj se.".
**33.35 s measured** (`maxLength: 34`). Removed: „Šta vam je, zašto ovo?", the reminder + phones-up beat, the bench + fades, Senad's
bench button, the gold flood.
Shots v3 (lib/world.js camAt), after the masks: KENAN medium · HARIS medium · DM (Kenan POV, his head hidden, push 0.43 → 0.37 m,
fov 40 → 30) · SIREN reverse wide · door wide · 2 HELMETS · COP LINE medium · ZAK push onto the cop's phone axis · BUTTON wide ·
Haris POV onto his phone · back to the HOOK framing → CTA pull-back.
QA v3: 7.6 · 9.6 · 10.8 · 11.5 · 12.9 · 13.4 · 14.3 · 15.2 · 16.9 · 18.1 · 18.8 · 19.9 · 20.6 · 21.15 · 21.85 · 22.2 · 25.5 · 31.8.

**SCRIPT v2 (owner-approved 2026-12-02, round 2) — supersedes the v1 story, SHOTS and QA times below where they differ.**
Story: frame 0 Kenan mid-cut on Senad (clipper buzzing, camera moving, the door shut behind them) → beat 1 (0.47) the door SLAMS open
(the drop), the four pour in, dryers aimed at Kenan → Haris „Ovo je pljačka!" (big type OVO JE / PLJAČKA., word by word) → Kenan
holds out a wad of KM from his apron; Haris „Nećemo pare." and swats it away, the notes fly (NEĆEMO / PARE.) → the four „Hoćemo
fade." (HOĆEMO / FADE.) → four masks off on four beats: crooked bowl fringe (Haris) · mullet + big bald patch (Emir) · hard stepped
flat-top (Tarik) · wide shaved runway (Dino) → whip to Kenan „Šta vam je, zašto ovo?" (hands on head) → no voice: all four raise
their phones AT ONCE, the Chairo reminder on each (the established iOS banner at true scale, lock screen petak, 23. oktobar 19:41,
„jučer"), push in on Haris's until the whole phone is readable, gold flood → siren (cut before the cop speaks), flat blue/red,
three cops crash in, two helmets off (third stays on) → cop „Mi smo zakazani u osam." → bench row in warm light, a visible clipper
pass on Haris, Emir, Tarik (the old cut is wiped away behind the line, the clean fade shows) → Senad half cut, hands up → CTA with
„Hoćeš li je za svoj salon?" + comment line + logo close. **32.88 s measured** (`maxLength: 34`, owner: not far above 33).
Removed: „FRIZER." in the hook, ★ „Vrati nam stare fejdove." + its subtitle, „Ko vas je ovo šišo?!", „Ovo nije moj rad.",
Kenan's desk phone with the four „Novi termin" cards, the pointing beat, the duffel.
Shots v2 (lib/world.js camAt): HOOK (behind the counter: Kenan + Senad + the door) · CASH (over Haris's left shoulder at Kenan)
· CREW (beside Kenan's left shoulder) · 4 MASK faces · whip to KENAN · PHONES wide (beside Kenan) → push to Haris's phone · SIREN
wide · 2 HELMETS · COP medium · BENCH crane → 3 tight tracks · BUTTON (Senad) · CTA pull-back.
QA v2: 0 · 0.62 · 1.6 · 2.9 · 3.15 · 4.4 · 5.78 / 6.25 / 6.72 / 7.18 · 8.2 · 9.75 · 11.8 · 13.4 · 14.2 / 14.7 · 15.6 · 17.0 ·
17.85 / 19.05 / 20.2 · 21.1 · 25.5 · 31.8.

OWNER CHANGES (2026-12-02, after the script): ≤ 30 s, CTA without the ask line · v06 = „Mi smo zakazani u osam." (20:00, night),
the four pushes 18:00 / 18:30 / 19:00 / 19:30 back to back · clean whips allowed (no roll, no zoom through a screen), lots of
movement · the ★ line gets the standard subtitle box · police light flat blue/red, no bloom, a real siren; cold blue → gold flood.

GOAL:
Feel: a heist gag a barber laughs at and sends on: four masks kick in the door aiming hair dryers, they don't want the cash,
they want their old fades back, and under every mask is a home-cut disaster. Learn (in passing): Chairo's lapsed-client push
brought every one of them back by itself; Kenan never texted anyone. Leave with: ★ „Vrati nam stare fejdove." / „Mi smo
zakazani u osam." → comments FRIZER.

AUDIENCE:
Barbers / shop owners in BiH, scrolling Instagram Reels / TikTok, Bosnian. Sound often off: the hook line is the big type,
every other beat is a visual gag (haircuts, pointing, the push on a big phone, helmets off, the bench) that reads muted.

OUTPUT:
HyperFrames, 1080 × 1920 portrait, 30 fps, **29.84 s measured** with the stand-in voices (≤ 30 s incl. CTA; `maxLength: 30`).
Every time comes from the voice (config.js → cues), snapped to a 128 BPM grid (beat 0.469 s, bar 1.875 s). None typed by hand.
Safe zones: top 250 / bottom 420 / right rail 140 px (TikTok/Reels UI).

ONE SELLING POINT:
The lapsed-client push brings old clients back without Kenan texting: „Dugo se nismo vidjeli" / „Brko Barber te čeka, zakaži
termin kad ti odgovara." on the client's phone → „Novi termin" pushes on Kenan's phone. Shown once, casually, never pitched.

LOOK:
Direction A "Noćna radnja" (`directions/a/still.png`): the ovako-zaradjujes-b low-poly night 3D shop (Three.js, `lib/world.js`
kit via `directions/shared/kit.js` + `heist.js`), rebuilt facing the street door: chequer floor, mirror wall, panel lights ON
(frame 0 is full light), the night street and barber pole through the windows, the glass door hanging open on its hinge, shop
sign "Brko Barber". Grade: **cold blue** until the app beat → a **gold flood** spreads from the leader's phone screen (the
off-the-clock / ovako move) → the cops bring **flat blue/red hard light** (two coloured directional lights alternating on the
beat, no bloom, no halo sprites) → the bench row in the normal warm shop light. Type: house cream Plus Jakarta 800 with a soft
dark shadow; only the hook has type (plus the ★ subtitle, see below) (FRIZER. 150 px / OVO JE PLJAČKA. 96 px on the dark ceiling band above the heads).
Phones: one rounded iPhone body (`makePhone`), real screens captured from the DOM (`ovako-zaradjujes-b/lib/phones.js` +
`tools/capture-screens.mjs`), the established notification cards (sletis-s-mora look). End: `lib/cta.js` comment mode over the
pulled-back wide (dark overlay + blur, scene keeps playing), then the logo draw.

OBJECTS:
- **Haris** (leader, app-truth client): grey hoodie, black 3-hole knit balaclava, black gloves, **black** dryer; under the mask:
  **kitchen-scissors fringe** (crooked, too short, a notch). His phone (rounded iPhone, lock screen with the lapsed push).
- **Emir**: **pink** dryer; under the mask: **mullet with a bald patch** (shaved round patch at the crown, long back).
- **Tarik**: **white** dryer; under the mask: **stepped fade** (three hard visible steps, no blend).
- **Dino**: **red** dryer; under the mask: **shaved runway** (one clipper stripe straight down the middle, front to crown).
  All four: hoodies (charcoal / olive / navy / grey), knit balaclavas (rib texture, rolled rims), gloves, dryers with concentrator
  nozzle, back grille, buttons, hanging cord; one duffel bag (Haris).
- **Kenan** (barber): fade + beard, apron, behind the counter; the till drawer with KM notes; his phone lying on the counter.
- **Senad** (in the chair): under a dark cape, hands up the whole film, **half his head cut** (one side done, one side long).
- **Three riot cops**: helmet + visor, vest, shield. Lead cop: helmet off → **bowl cut**. Second: helmet off → **half a beard**
  (one cheek shaved). Third keeps his helmet on (budget).
- **Bench** (waiting bench, as in ovako), mirror, barber chair, counter, street door.
- **Screens (app truth only):** lapsed push card „Dugo se nismo vidjeli" / „Brko Barber te čeka, zakaži termin kad ti odgovara.";
  four „Novi termin" cards: `Haris: Fade, pet 23.10. u 18:00`, `Emir: Fade, pet 23.10. u 18:30`, `Tarik: Fade, pet 23.10. u 19:00`,
  `Dino: Fade, pet 23.10. u 19:30` (consecutive slots, so the cops' 20:00 „u osam" is the next one in the book).
- Hook type „FRIZER. / OVO JE PLJAČKA." · CTA (lib/cta.js) · chair logo close.

MOTION:
- ONE ROOM. Real 3D camera moves on every beat (orbit, push, dolly, crane, rack focus, clean whip pans); **clean whips are allowed
  (owner OK, 2026-12-02); never a roll, never a zoom through a screen.** Lots of movement: something changes every 1–2 s. The camera
  never enters a body.
- **Eye level, waist-up to almost full body, faces in the upper third**, room above and at the sides. Never top-down; the one
  look down is the crane onto Kenan's phone on the counter (memory: "pushing down into a phone lying on a surface" is liked).
- Something changes every 0.5–1.5 s (one change per beat). Each unmasked head holds ≥ 0.3 s full-face, centred, still.
- Poses from real references, not mannequins: relaxed stance, elbows down, wrists nearly straight; dryers held in a pistol
  grip on the fist's curl axis; hands-to-head moves (mask peel, helmet off) are one 3-frame eased peel, the hand stays on
  the head until the object leaves it. Pointing = index finger out, four arms crossing without clipping.
- Characters move (step forward, flinch, point, sit), never slide. Hook type slams in with the voice, then holds still.
- The push card: header first, then a thin white stripe sweeps left → right over the body line (text keeps its colour).

SHOTS (by voice line; film seconds from the stand-in build, beat-snapped):
  v01  0.00  HOOK, Kenan's POV (eye level from behind the counter): the door has just hit the wall (kick on frame 0), four masks
             in a row aim dryers at the lens, Senad in the chair lower left, hands up. FRIZER. up on frame 0 (the thumbnail);
             a slow push in from frame 1. Haris shouts „FRIZER. OVO JE PLJAČKA."; OVO JE PLJAČKA. slams in on „OVO" (1.43)
       2.34  ORBIT round Senad (90°, waist-up on him, the masks behind him over his shoulder); the type rides up and clears
  v02  2.81  PUSH IN on the counter: Haris slams the duffel down (thud); 3.05 Kenan yanks the till drawer, KM notes showing;
             Haris, flat, close: „Ne treba nam para." — a slight tilt up from the cash to his mask
  —    4.69  DOLLY along the row, one head per beat, each mask peeled off on the hit (brass stab + cloth pull):
             4.69 Haris: kitchen-scissors fringe · 5.16 Emir: mullet + bald patch · 5.63 Tarik: stepped fade · 6.09 Dino: shaved
             runway (each face centred, waist-up, still ≥ 0.3 s; the dolly moves between heads, not on them)
  v03  6.56  ★ (subtitle „Vrati nam stare fejdove." in the standard box: solid dark box just below centre, safe zone; owner
             2026-12-02) slow PUSH IN, the four step forward together (one beat), cold blue rim light: „Vrati nam stare fejdove."
             (the push settles on „fejdove" 7.49)
  v04  8.39  clean WHIP pan to Kenan behind the counter, medium shot, horrified: „Ko vas je ovo šišo?!"
       10.31 CUT BACK to the four (wide-ish two-shot angle): all four point at each other on one hit
  —    10.78 RE-HOOK: Haris, a bit ashamed, turns his phone to the lens; slow PUSH IN until the phone is big and whole (margin all
             round, the card at frame centre); 11.13 the gold floods out of the screen over the blue; „Dugo se nismo vidjeli"
             header first, 11.88 the white stripe over „Brko Barber te čeka, zakaži termin kad ti odgovara." (no voice: the app
             talks; music thins to 808 + hats)
  v05  12.66 CRANE DOWN onto Kenan's phone on the counter (gentle, no roll): four „Novi termin" cards stack 12.76 / 13.11 /
             13.46 / 13.81, one buzz each; 13.57 RACK FOCUS up to Kenan's face, flat: „Ovo nije moj rad."
  —    15.00 FLIP: a real siren, the room goes flat blue/red (alternating on the beat, hard, no bloom); 15.47 three riot cops
             crash through the open door, shields up (low-ish eye-level wide, everyone flinches, hands up)
       15.94 / 16.41  helmets off on two hits, two quick PUSH-INs: the lead cop's **bowl cut**, the second's **half a beard**
  v06  16.80 lead cop, medium, flat, deadpan to Kenan: „Mi smo zakazani u osam."
       18.75 CRANE UP to the wide: robbers and cops seated in a neat row on the bench, shop light back to warm; 19.22 / 19.69 /
             20.16 three fast fades on three hits (Kenan's clipper buzz under each; the camera tracks along the row: each guy
             checks the mirror and nods)
       20.63 BUTTON: hold on Senad in the chair, half cut, hands still up (a tiny push in)
  CTA  21.05 the camera pulls back to the opening wide, dark overlay + glass blur, the scene keeps playing behind (Senad still
             with his hands up); lib/cta.js comment mode: comment pill, FRIZER typed (22.53), big FRIZER (24.39), chip „besplatno"
             (24.84), sender pills (the poziv stream); shared Katie voice „Napiši frizer u komentar… i dobij je besplatno!"
  end  27.19 the CTA lifts away, the chair draws itself stroke by stroke, „Chairo", „Šišaj." / „Ne dopisuj se.", chairo.app;
             film ends 29.84
  Shot count: 19 story shots (hook push, orbit, duffel push, 4 mask beats, ★ push, pan to Kenan, point, phone push, crane to counter, rack
  focus, siren wide, 2 helmet push-ins, cop medium, bench crane with 3 fades, button) + CTA + logo close = 21.

SOUND:
- **Voice now:** edge-tts stand-ins, three different male voices so roles read apart: Haris + the crew `bs-BA-GoranNeural`
  (+18 % / +4 %), Kenan `hr-HR-SreckoNeural` (+8 %), lead cop `sr-RS-NicholasNeural` (+4 %). tools/tts.py has rate only (no pitch).
- **Voice final:** ElevenLabs v3 takes, one file per line (`snimak/tts/<id>.mp3`, prompts in NARACIJA.md), Scribe word times,
  one performer per role. Haris loud and close (centre); the crew line ★ = Haris's take + 2–3 other voices' takes layered
  under it at −6 / −9 dB, slightly panned and duller (sletis-s-mora rule: never equal voices); Kenan medium; the cop dry and
  flat. CTA = the shared Katie takes (`assets/vo/cta/`).
- **Music:** synthesized in tools/build.mjs, hard Balkan-rap / trap, **128 BPM**, F minor: 808 bass, tight snare with rolls,
  8th/16th hats, a brass-stab hook. Full drop on the door kick (frame 0) → a brass stab per mask → thins to 808 + hats under
  the push (gold) → strips to kick + the siren for the cops → full drop on the bench fades → biggest at the CTA → resolves into
  the logo bells. Fixed level (only the voice duck, −11 dB), never drops out at a cut.
- **SFX, one per beat, full natural tails (≥ 300 ms):** door kick (frame 0), duffel thud, till drawer, four real cloth pulls
  (four different takes), arms snapping out (point), the push landing (soft notification), four phone buzzes, a **real siren
  recording** (no scratch), shields/boots on the crash, two helmet-strap pulls, three clipper buzzes, then the CTA set (whoosh,
  key presses, pop, chime). Placeholders in config.js marked (P4) are swapped for CC0 recordings (`assets/sfx/dl/`) in Phase 4,
  licences in REVIEW.md. Room tone `room-night.wav` under the story.

BANNED:
WhatsApp/Viber/iMessage marks · logo in a corner · titles or subtitles above the phone during the app beat · text that moves
while it is read · running labels · closing slogans · stacked sound effects · invented app features or copy (only the two lapsed
push lines and the „Novi termin" format) · banners while an app is open · a pitch line naming the app ("Chairo, aplikacija za…")
· dark empty voids, decorative gradients, pill chips (except the CTA chip), emoji · glow, bloom, halo sprites, lens flares ·
synth hits, sub-drops, cartoon boings, a swish on every change · music ducking on every hit / music dropping out at a cut ·
SFX sliced to dry 80–160 ms bits · camera roll or zoom-through (clean whips OK) · a phone popping out of the scene or re-posing toward
the lens on a camera move · sharp-cornered phones · two copies of a character · leftover frames after a cut.
**Film-specific:** no top-down shots of people · no mannequin poses (Z-arms, bent wrists, mitten hands, oversized thumbs,
inverted hands, limbs through torsos, dryers through hands) · no small text (only the hook type, the big push card and the
CTA; the „Novi termin" cards are read as a stack, the camera close enough that each reads) · **no record scratch** (a real
siren instead) · **no glow on the police light** (flat hard coloured light only) · no guns: dryers only, always reading as
hair dryers (nozzle, grille, cord) · no real police insignia or badges (generic riot gear, plain shields) · nobody gets
hurt, nothing breaks except the door swinging open.

QA (seconds from the stand-in build; re-read after the final voice):
0.00 (thumbnail: masks, dryers, FRIZER., Senad hands up, safe zones) · 1.45 (OVO JE PLJAČKA. landed) · 2.6 (orbit mid-move) ·
3.3 (drawer + Haris) · 4.85 / 5.30 / 5.80 / 6.25 (each haircut full-face) · 7.5 (★ push settled) · 9.0 (Kenan) · 10.4 (pointing,
no clipping) · 11.4 (push card whole, header) · 12.2 (stripe) · 14.0 (four cards stacked, readable) · 15.2 (blue/red, no bloom) ·
16.1 / 16.6 (bowl cut / half beard) · 17.5 (cop medium) · 19.4 / 20.3 (bench fades) · 20.8 (button) · 23.0 (CTA typed) ·
25.0 (FRIZER + chip) · 28.5 (logo close) · 29.8 (last frame)

IF IT RUNS LONG (the final takes are slower than the stand-ins):
1. first trim gaps (the cop's gap after the second helmet, the ★ gap after mask 4) by up to a beat each;
2. then cut the third cop (two cops, two helmets) and the fourth push stacks with the third (−0.35 s);
3. if still over: ask the owner for ≤ 33 s, which also brings back the CTA's „Hoćeš li je za svoj salon?" (+≈ 2 s) and the
   logo close's full 2.1 s hold (+0.7 s). Never shorten by speeding up the voices or the haircut reads.
