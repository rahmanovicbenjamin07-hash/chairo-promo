# Dijaspora crtano · REVIEW

## Round 1 (2026-12-09) · v1
BRIEF (verbatim, short): remake "Dijaspora stiže v9" in the drawn ulica style as drawn 2.5D (multiplane depth, foreground
sweeps, fly-throughs, contact shadows, 2–3 snow depths, nothing still > 0.3 s). Story, the 11 lines and the real takes unchanged;
only the look changes. "build, don't ask"; no posting, no commit, no new music/voices; dijaspora/ and zaradi-vise/ untouched.

BUILT: lib/plane.js (pinhole multiplane camera, per-frame baked keys, handheld drift, 3-depth snow), lib/sets.js (car rears with
D/A/CH/S plates, the shop front with sign flip + key, facades day/night, lamps, side walker), lib/film.js (12 shots in v9's beat
order). Audio = dijaspora's build (takes v01…v13, tempo 1.12, same gaps, config.speed 1; music-dijaspora.wav 0.27, floor −36 dB,
dead stop on the lock, fades under the brand). Booking = the real Chairo client flow (lib/screens.js) on a light theme
(CHAIRO.light): Leo → Muško šišanje → Subota 26 → 10:00 → Zakazano, one tap per phrase.

FIXED BEFORE DELIVERY (from QA stills and the v1 render):
- app screens rendered black: Screens.injectCss() was never called;
- dinner table: the runner hung to the bottom of the frame like a column → table skirt + scallops, runner with tassels, wood
  below; the foreground juice glass reads as a glass now (was an orange block);
- side walker (the 26th): legs/arms drifted off the body after each walk cycle (GSAP smoothOrigin offset) → pivots pinned,
  smoothOrigin off;
- Munich: the big phone now shrinks into / grows out of the phone in his hands, projected through the same camera every frame;
- night: facades tinted dark, rooflines lowered so the sky + fireworks show above the shop; crane ends higher;
- hook: the crane reaches the full sign at 1.5 s (was cut at the right edge);
- dissolves shortened (H→Q 0.15, →chair 0.12, →dinner 2 0.12, →night 0.15);
- renders/v1: freezedetect found 0.47 s still at 16.4 s (chat) → slow phone tilt during the replies → renders/v2.
- check: snow layers marked data-layout-allow-occlusion (they are transparent tiles, read as covering the sign).

MEASURED: npm run check 0 errors (warnings: the price-board text in the last shot is "unread" — it's set dressing, not a line).
renders/v2-final.mp4 → video/Dijaspora crtano v1.mp4: 1080×1920, 30 fps, 38.6 s, −14.1 LUFS, true peak −2.1 dBTP;
"(TikTok)" copy: x264 High, 13.2 Mb/s avg (14M/16M/28M), aac 192k, +faststart, −14.1 LUFS, −2.1 dBTP.
freezedetect (n 0.001, d 0.3) on the delivery: none. Frames swept from the real mp4: 1 per second (0–38 s) and every 0.25 s
for 0–3 s; plus 2.4–3.2 s and 15.9–17.1 s after the fixes. Safe zones from those frames: date tag ends ~y 320 / x 885,
phone at x 540, app buttons end ~y 1480, end mark centred ~y 885.

NOT VERIFIED:
- nothing heard: the mix was not listened to (LUFS/peak are measurements only); SFX levels unheard;
- mouth timing (Mama, Leo, the queue guy talking; Emir closed) only seen on stills, not watched in motion against the voice;
- the 80 layout warnings in the check were not reviewed one by one;
- not viewed on a phone or inside the TikTok/IG apps.

WEAKEST SHOT: the chair (29.3–31.8 s). It is not a real mirror two-shot: Emir and Leo stand in front of a window with a gold
frame, Emir is small in the frame, and the fresh fade is a hair swap on the flash rather than a cut you can watch.
Runner-up: the Munich pull-back (≈17.1 s). For a few frames the shrinking phone is still bigger than Emir.

## Round 2 (2026-12-10) · v2 (renders/v3)
NOTE (verbatim): "improve this video as it has some buggs in the rendering which can be clearly visible, such as: mouth, peopl
not rendering in the right spots to fill space, some things being undersized or oversized and things like that."

FOUND (v1 frames) → FIXED:
- MOUTH: talk() never hid the mood's own mouth (the shouter showed frown + open mouth = two mouths) and held the round "o"
  between syllables (Mama looked shocked, not talking) → one mouth shape at a time: open (wide / round) per vowel, closed
  (the mood's mouth) before the next one.
- Behind the phone (18–23 s) a 5× blurred face (eyes + smile) peeked over the phone → the push frames his chest; the small
  phone in his hands is hidden once the big one has grown out of it (it peeked above).
- Hook reveal: the queue filled only the top half; the square below was empty with a stray cut head (bottom-left) and people
  cut at the left edge → the queue snakes toward the lens (2 rows authored with P.at() under the reveal camera); the car-park
  group moved so it leaves frame; the opening camera lowered (less empty paving).
- Queue / lock: the bottom 25–45 % was empty snow; at the lock Emir was off-frame (parallax D 1.0 vs the shop's 1.35) →
  camera lowered, Emir stops beside the door, shocked face in frame; the snow cap (a tall dome = a chef's hat) → a flat lumpy
  layer on the curls + two shoulder mounds; neighbour boards showed blank (text centred off-frame) → name on the near edge.
- Dinners: a brown plank wall under the cloth filled the bottom third; family small → the cloth runs toward the lens (runner,
  burek, salad, baklava, our own place setting); table depth 1.0 → 1.22 so a push-in no longer sinks the family behind it;
  camera closer + tilted; the 2–3× foreground glass/plate removed; photo squeeze 70 → 30 px (Tata's face was behind the mop);
  the first print now lies on the red cloth (was a bare grey-blue frame).
- Munich: Emir STOOD in front of the sofa, child-sized → seated (s 1.3, hips on the cushion, spread knees, short shins, the
  cushion dips), a rug under the coffee table.
- Phone → street: giant half-transparent app text ghosted over the street (~0.3 s) → the screen whites out into a flash.
- The 26th: bottom empty; the shouter's arm crossed his neighbour's face and pointed AWAY from Emir → he steps out of the line,
  points left at Emir, then right after him; walker's front arm was the jacket colour (only a floating hand) → lighter sleeve;
  Leo steps back inside before the fly-through (his face was blown up 4× at the cut).
- Chair: the chair was ~3 shoulders wide and he stood in front of it → human-scale chair (back, armrests, post, footrest), he
  sits under the cape, shins on the footrest; camera tilted (v) so the people fill the frame, not the window.
- Night: a tiny huddle at the left over a third of empty snow; the snowy hills read as a white fog band → close, low camera,
  lower rooftops (fireworks show), no hills at night.

MEASURED: npm run check 0 errors (warnings as v1). QA stills (own Chrome, timeline seek) every 0.5 s over the film + close-ups
of every talking mouth (Mama 9.30–9.60, shouter 25.00–25.18, Leo 27.00–27.12): one mouth shape per frame.
NOT VERIFIED: nothing heard (audio untouched: the same mix.wav); motion only seen as stills, not watched at speed; not seen
on a phone / inside TikTok/IG.
WEAKEST SHOT: the blurred background behind the app (18–23 s): a red hoodie and dark knees, which reads but isn't pretty.

## Round 3 (2026-12-10) · v3 (renders/v4)
NOTE (verbatim, summarised to the points): "at the beginning it says it's not a row on the border, it's in front of the barber
shop, and you're showing almost empty parking lot with few people … then lots of people, not in the row … do the usual
barbershop … a lot of people, you will go with camera through a lot of them. Once you say last winter, you can put the
animation of clock going backwards … I like the current barbershop. The group chat photo is getting the first message after
the photo over the photo. … in the barbershop [ušao za minut, izašao za dvadeset] the people at the window are half cut …
draw the outside of the barbershop … the floor is empty, the windows are not real, just glass with the middle line divider …
the space feels empty. And at the end, the people in the row, it doesn't make sense, you fixed that waiting in the row."

CHANGED:
- HOOK rebuilt: no car park. One long queue in front of LEO'S BARBERSHOP on the shop street (KAFIĆ, CVJEĆARA, OBUĆA… along it).
  The queue is placed in world terms (size 1/D, feet 840 + 600/D, one depth layer per person): 7 along the shop front to the
  door, then 13 coming diagonally toward the lens. The camera starts behind the tail and flies forward + right; the near
  people grow and slide out past the edge; it lands on the sign with the head of the queue at the door (Leo inside).
  Variety: phones, a call, chin-on-fist, crossed arms, suitcases, a duffel, breath puffs, angry bobs.
- "Prošle zime": a big red alarm clock pops in over the rooftops and spins its hands BACKWARDS (3 turns, a gold rewind arc),
  over the cut to last December; out after "zime". No text.
- Chat: the replies start under the photo bubble (MSG_Y0 474 → 534); the list scrolls as before.
- Chair: a real shop front seen from inside (display window + glass door in green frames, a transom with LEO'S BARBERSHOP in
  gold mirrored, string lights, a rolled blind, the door card from behind, a bell, a push bar); through it the houses across,
  a parked car, the road; the queue at the glass in FULL figures (two press their hands to the pane, one films him, chin on
  fist), breath fog pulsing on the glass. Inside: checker floor with hair clippings, a second empty chair, a coat rack, a
  trolley of tools, two pendant lamps, a plant. Camera a bit closer (z .13 → .31) so Emir + Leo are bigger.
- Night: no queue. Empty snowy pavement, footprints to the door, a snowman (red scarf, green beanie); Leo turns the key, the
  card flips to ZATVORENO with nobody left outside (last year's lock, now happy), he waves; fireworks; then the Chairo mark.

MEASURED: npm run check passed. QA stills: hook 0.05–3.5 (8 frames, several iterations), chat 14.4–16.4, chair 29.35–31.5,
night 35.4–38.4.
NOT VERIFIED: nothing heard (audio untouched; the clock has no sound of its own, the existing whoosh at 2.83 s sits under it);
motion seen as stills, not at speed; not seen inside TikTok/IG.
WEAKEST SHOT: the hook landing (2.0–2.8 s): the sign + the head of the queue read well, but the bottom fifth is plain snow
(it sits under the TikTok caption zone, so I left it). Runner-up: the H→Q crossfade (2.78–2.93) double-exposes the two
streets for ~4 frames behind the clock.

## Round 4 — owner notes → renders/v5 → video/"Dijaspora crtano v4"

NOTES (verbatim): "Few things that I would like to change. I like how you drew the row this time. Let's make the doors wider so
that the open label on the doors, the font, the text actually fits, you know. Also, for the last year, we need some different
animation than this clock to indicate that it was last year. Maybe like a rewind in the video. And then say 2026. Also, when he
gets like on time, like when it's his time to go inside, you can maybe put it so that it's night, and also fix how the snow is
being rendered, as it right now it's kind of like floating. Also, when they are first taking a picture, you can make it so that
they are not happy. The room in Munich, I don't like it. The frame, you know, we have to make it better. Right now it feels too
flat. Or details aren't quite good, you know, and things like that. It feels like too flat. I can see the whole carpet and
things like that. You need to improve that. Also, it looks like you are standing on the table. In the Leo's barbershop, use real
images. Also, at the part where you're saying, hey brother, where are you going? There is a row, you know? You can put small,
like, bubbles above the guys talking, and also above the guy when he opens the door, only in this scene. I like how you showed
people standing in front of the barbershop. The thing is only that the animation, when you are moving, it feels like the floor
is stuck. At the end, add also that there is only 25 seats left. Write down in the comment word freezer to get it free."

CHANGED:
- Door (lib/sets.js): frame 310 wide (was narrower), window narrowed to 40–560; the OTVORENO/ZATVORENO card is 220 wide, text fits.
- "Prošle zime": the clock is gone. VHS REWIND instead: the hook camera plays BACKWARDS, snow rises, the picture jitters and
  desaturates, scanlines + tracking bands, a ◀◀ pill with the year rolling 2026 → 2025, white flash into last December.
  "Ove godine" gets the mirror: ▶▶ fast-forward 2025 → 2026 into Munich.
- Emir's turn at the door is NIGHT: a night copy of the street (lit windows, PEKARA/MARKET, night sky) fades in over the
  lapse; the people are only slightly darkened (brightness .84) so faces stay readable.
- Snow on Emir: drawn INTO his SVG (a cap on the head group, drifts on the shoulders), fades in over the lapse; the old
  floating div patches are deleted.
- First photo: Dad bored, Mom sad, Emir angry (live shot and the chat copy).
- Munich room rebuilt as a real corner: wall with door, window + curtains, radiator, sill plants, OKTOBAR calendar, shelf
  with books + family photo, plank floor in perspective; floor lamp; softer sofa; a LOW coffee table in the foreground (only
  its far edge visible, mug + München→Sarajevo ticket + book) and a plant at the lens. Camera lower + closer, so the rug is
  only a strip and we sit at sofa height, not on the table.
- Leo's IG: avatar + 9-grid are real barbershop photos (CC0/public domain, assets/img/SOURCES.md).
- "Ej brate, gdje ćeš, ima red": speech bubbles above the shouter and above Leo at the door ("Emire, deset sati, izvoli."),
  only in that scene.
- Hook floor: each depth layer now carries its own ground band, so the pavement moves with the people (no stuck floor).
- End card: "Još samo 25 slobodnih mjesta" + "Napiši FRIZER u komentar i dobij ga besplatno" under the Chairo mark (darker
  backing for contrast); the end card comes in 0.65 s earlier.

MEASURED: npm run check; QA stills of the hook/rewind, night lock + snow, Munich (several iterations), IG grid, bubbles,
fast-forward, end card at 36.4/38.2, photo 12.3–15.
NOT VERIFIED: audio unchanged and not heard (no tape SFX added; the existing whoosh sits under the rewind); the 25-places
and FRIZER offer is text only, not spoken; motion seen as stills, not at speed; not seen inside TikTok/IG.
WEAKEST SHOT: the end card: two lines of offer + logo over the night shop in ~2.3 s is a lot to read; runner-up: Mom still
smiles in the live dinner shot until the flash (she turns sad just before the photo).

## Round 5 — owner notes → renders/v6 → video/"Dijaspora crtano v5"

NOTES (verbatim): "Things I would change are at the beginning, I like it. Maybe you can draw a road instead of it being like
concrete walk road. I would draw like they are going over the road, you know, and then I would make all of them have like a
bag, I don't know how it's called. Also, when you say you were waiting 1.5 hours, nothing, that's okay. At the family dinner,
first image, mother is like on the last frame of the story, she's laughing, and on the image she isn't, so try to fix that
also. And the bubbles for the thoughts are good. For the last scene, again, like when you are moving the camera, the floor
stays at the same place, everything else moves, and the hairs are like not moving, which makes the video feels like he's
floating. Also change the look of the floor, as I don't like it. Guys in front of the barbershop look good, but there is
problem with the like at the top above the window, the text, the Leo's barbershop is misaligned. It should be centered. It is
like going over the corners, and that's it."

CHANGED:
- Hook: the shop pavement ends in a kerb (snow bank); the tail of the queue stands ON THE ROAD (asphalt per depth band, slush
  tracks, a dashed centre line), the nearest two on the far kerb + pavement. Every person has luggage: a rolling suitcase
  (2 of 3) or a duffel at the feet (1 of 3), colours varied.
- First dinner: talk() restored Mom's "happy" face at her line end (12.72 s), after the sad mood at pose1 (12.65) → she laughed
  live and was sad only in the photo. Sad is now set after the line end, so the live shot and the photo match.
- Chair scene: the checker floor was painted on the window wall (D 1.8) while the chair sat at D 1.0 → on the push-in the floor
  and its hair stood still and Emir floated. New floor = wood planks parallel to the window, ONE BOARD ROW PER DEPTH LAYER
  (D 1.8 → 0.65, y = FH + FK/D fitted to the wall base and the chair foot); the row seams are the board joints, so parallax
  never breaks the pattern. The cut hair lies on the rows around the chair. Leo moved to the layer where his feet meet the
  floor (D ≈1.29); the second chair, coat rack and trolley stand on their own floor lines; a contact shadow under the chair.
- Sign: LEO'S BARBERSHOP fixed to 820 px wide (textLength), centred inside the gold frame (it ran past the board ends); the
  mirrored transom text inside the shop fitted the same way.

MEASURED: npm run check: same 16 layout flags as r4 (day/night shop crossfade, intended), craft warnings 7 → 2. QA stills hook
0.05–2.6, dinner 12.85/13.1, street 24.5/26.4, chair 29.4–31.7 (+ floor crops). Delivery: 1080×1920, 30 fps, 38.6 s, no freezes.
NOT VERIFIED: audio untouched, not heard; motion as stills; not seen inside TikTok/IG. In the "ima red" tracking shot the camera
is close, so the sign board itself still runs past the frame edges (by design) — the TEXT is now centred on the board.
WEAKEST SHOT: the hook landing: the road in the bottom third is plain grey asphalt (no car / crossing) — readable but empty.
