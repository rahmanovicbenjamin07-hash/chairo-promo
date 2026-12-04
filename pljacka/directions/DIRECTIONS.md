# pljacka · Phase 2 directions

"Pljačka" (idea card `ideas/2026-12-02-5/cards.json` → `pljacka`). Barbers, Bosnian copy, 1080×1920, 30 fps.
Three looks, same story, same lines. Each still is **frame 0 = the thumbnail = the hook**: the door has just been kicked in, four
ski masks aim hair dryers at the lens, Senad is in the chair under the cape with his hands up, and the big line is up.

- A: `directions/a/still.png` (3D, Three.js, kit from ovako-zaradjujes-b `lib/world.js` via `shared/kit.js` + `shared/heist.js`)
- B: `directions/b/still.png` (flat SVG, `shared/flat.js` + `lib/people.js` for Senad's face)
- C: `directions/c/still.png` (flat SVG + comic grammar, same `shared/flat.js`)
- side by side: `directions/stills-abc.jpg`; safe-zone check (top 250 / bottom 420 / right rail 140 px): `directions/qa-safe-abc.jpg`
  and `<x>/qa-safe.png`; A's mask close-up: `a/qa-mask.png`, hand/dryer: `a/qa-hand.png`.

Re-shoot: in `pljacka/` run `python3 -m http.server 8771 --bind 127.0.0.1`, then from `pljacka/directions/`:
`shared/shot.sh <a|b|c> [query] [out]` (query `safe` = safe-zone overlay; A also takes `cam=mask|hand|side|senad`).
Three.js loads from the jsDelivr CDN (as in out-partying).

---

## Common to all three

**Script (≈ 21 s story + ≈ 9 s CTA = ≈ 30 s), on a 128 BPM grid (beat 0.469 s, bar 1.875 s).** One beat = one change.

| t (s) | beat | what happens |
|---|---|---|
| 0.0 | hook | frame 0 = the still. Kick drum on frame 0 (the door has just hit the wall). Line up from frame 0: **FRIZER. / OVO JE PLJAČKA.** (spoken by the leader, word for word). |
| 1.4 | | the camera moves round Senad under the cape, hands up (A: orbit; B: parallax push + whip; C: panel cut) |
| 2.8 | | leader slams the duffel on the counter; Kenan pulls the cash drawer open → leader: **„Ne treba nam para."** |
| 4.7–6.6 | reward | **four masks off on four hits** (one per beat, 0.47 s apart): kitchen-scissors fringe, mullet with a bald patch, stepped fade, shaved runway. Each head holds ≥ 0.3 s full-face, centred. |
| 6.6 | ★ | slow push in, the four step forward: **„Vrati nam stare fejdove."** |
| 8.5 | | Kenan: **„Ko vas je ovo šišo?!"** → all four point at each other on one hit |
| 10.3 | re-hook / app | the leader, a bit ashamed, turns his phone to the lens: ONE big screen, the real lapsed-client push **„Dugo se nismo vidjeli"** / **„Brko Barber te čeka, zakaži termin kad ti odgovara."** (header first, then the white stripe over the line; full phone in frame with margin). App named once, casually, never pitched. |
| 12.6 | | Kenan's phone on the counter: four **„Novi termin"** bars stack (one per beat, spaced, the established notification look). Kenan, flat: **„Ovo nije moj rad."** |
| 14.6 | flip | sirens + blue/red flat hard light sweeps the mirrors; three riot cops crash in, shields up; the lead cop takes his helmet off: **bowl cut**; second: **half a beard**. Lead cop, flat: **„Mi smo zakazani u tri."** |
| 18.0 | | wide: robbers and cops in a neat row on the bench; **three fast fades on three hits** (each guy checks the mirror, nods) |
| 20.2 | button | Senad still in the chair, half cut, hands still up |
| 21.0 | CTA | `lib/cta.js` mode `"comment"`: „Hoćeš li je za svoj salon?" / „Napiši FRIZER u komentar i dobij je besplatno!" + sender pills, punched in on the beat over the scene (pulled back to the wide, dark overlay + blur, scene keeps playing), then the logo draw (≈ 9 s total) |

**Voice:** one performer per role (leader, Kenan, lead cop), ElevenLabs v3 per-line files, lines mixed at different levels
(leader loud/close, crew quieter). Shared CTA voice from `assets/vo/cta/`. On-screen type = the spoken words, word for word.
**Sound:** one sound per beat, full natural tails (≥ 300 ms): door kick, four mask pulls (cloth whoosh, real), phone buzz per
"Novi termin", siren (real recording, no record-scratch: the card's "record-scratch on the sirens" is dropped per memory), clipper
buzz under the three fades. Music level fixed (no ducking on every hit), no dropout at cuts.
**App truth:** only the two real push lines above + "Novi termin" bars; Kenan's phone screens are captured from `dizajn.html`
(as in ovako-zaradjujes-b / poziv). No invented UI copy.

---

## A · "Noćna radnja" (low-poly night 3D, the ovako-zaradjujes-b family)

**Look.** The ovako shop rebuilt facing the street door: chequer floor, panel lights on (full light for the hook), the night street
and the barber pole through the windows, the glass door hanging open on its hinge. Cold blue grade "before"; when the leader turns
his phone, the **gold flood** spreads from the screen (the off-the-clock / ovako move the owner liked); the cops bring **flat
blue/red hard light** (two coloured directional lights alternating, no bloom, no halo sprites). Robbers in hoodies, black 3-hole
knit balaclavas (rib texture, rolled rims round the holes), black gloves, four different dryers (black, pink, white, red) with
concentrator nozzle, back grille, buttons and a hanging cord. Type: house cream Plus Jakarta 800 with a soft dark shadow,
FRIZER. on line 1 (150 px), OVO JE PLJAČKA. on line 2 (96 px), on the dark ceiling band above the heads.
**Camera.** Real 3D moves on every beat: orbit round Senad, push into the duffel, a dolly along the four masks (one per hit), a
whip to Kenan, a crane up for the bench row; Kenan's POV for the hook.
**Music.** Hard Balkan-rap / trap, **128 BPM**, minor key: 808 bass, tight snare with rolls, a brass-stab hook; drop on the door
kick, one stab per mask, the beat strips to kick + siren for the cops, full drop again on the bench fades, biggest at the CTA.
**Hook line.** „FRIZER. OVO JE PLJAČKA."  **Length.** ≈ 30 s.
**Build cost / risk: HIGH.** Pose work is the cost (ovako-zaradjujes took 9 rounds on anatomy). Done in this still: the aiming arm
(IK + a fist whose curl axis holds the dryer handle; one rig for all four), the mask, the hands-up pose. Still to build: **masks
pulled off** (hand to the crown, a 3-frame peel; then four new hair meshes), **pointing at each other** (index-finger pose, four
arms crossing without clipping), **riot cops** (helmet, visor, vest, shield: new meshes; helmet-off is the same hand-to-head move),
**seated row on the bench**, Kenan + the counter. Expect 2–3 rounds of pose QA.
**Weak points in the still.** The capsule rig still reads a bit mannequin-like (thickened sleeves + hoodie hem/pocket/hood
help); the leader's dryer is aimed end-on so his forearm hides behind it; Senad's cape is a big dark cone in the lower left;
the right-hand robber sits under the TikTok right rail.

## B · "Heist, flat" (eye-level flat illustration, poziv / sletis-s-mora people)

**Look.** The flat shop from poziv: sage panelled wall, cream trim, a barber pole, the street door kicked open onto the night street
(the only dark area, framing the crew). Real proportions at eye level, soft one-tone shading, light from the upper left, no
outlines. Robbers waist-to-knee in four coloured hoodies (charcoal, olive, navy, grey) with drawstrings, black knit balaclavas with
angry brow-cut eye holes, gloved pistol grips (four stacked fingers + thumb over the top), dryers in three-quarter view (barrel,
nozzle, button, cord). Senad from `lib/people.js` (face) with drawn cape and open palms. Type: ink-black Plus Jakarta 800 straight
on the light wall, FRIZER. 168 px, OVO JE PLJAČKA. 100 px: the most legible of the three.
**Camera.** 2D: layered parallax (wall / crew / foreground) with pushes, a clean whip between beats, punch-ins on each unmasked
head; flat blue/red light = two full-frame colour washes alternating at the siren (multiply, hard edged, not gradients).
**Music.** Heist-film funk-rap, **124 BPM**: breakbeat drums, slap bass, a brass section hook (think caper-film titles), stops dead
for "Ne treba nam para." and slams back on mask 1; siren riff for the cops.
**Hook line.** „FRIZER. OVO JE PLJAČKA."  **Length.** ≈ 30 s.
**Build cost / risk: MEDIUM-LOW.** Every pose is a drawing, so no anatomy rounds: mask-off = swap the mask drawing for the haircut
head on the hit (plus a 2–3 frame pull drawing), the four disaster haircuts are clearest in 2D (the 0.3 s read), pointing = four
drawn arms, cops = helmet/visor/shield drawings, bench row = re-use the figures seated. The phone is the DOM `lib/iphone.js` phone
with real screens: the sharpest app beat of the three. Risk: "camera moves a lot" is weaker in 2D (no true orbit); it needs many
punch-ins and whips to keep the 1–2 s change rate.
**Weak points in the still.** Legs are long and plain (they sit in the bottom UI zone, so they matter little); the hanging arms
are subtle against the hoodies; the right robber sits under the right rail.

## C · "Strip" (comic-book heist poster)

**Look.** A comic page: red ground with Ben-Day dots and a darker sunburst from behind the leader, every figure with a thick ink
outline. The leader in close-up aims his white dryer straight down the lens; the crew behind him; **the line is in HIS speech
bubble** (cream, ink outline, tail to his mouth hole). Senad in an inset panel, hands up under the cape. Later lines are bubbles too
(big, one per beat, never small text), the cops' entrance is a full-bleed panel, the masks come off one per panel.
**Camera.** Panel grammar: each beat is a new panel or a push into one; whip-pans between panels; the camera drifts inside each
panel so nothing is static.
**Music.** Hard drill/trap at **140 BPM** with orchestral hit stabs on each panel cut, a siren synth line for the cops, big drop at
the bench and the CTA.
**Hook line.** „FRIZER. OVO JE PLJAČKA." (in the bubble)  **Length.** ≈ 30 s.
**Build cost / risk: MEDIUM.** Same flat pieces as B (one drawing set serves both), plus panels and bubbles. Lowest anatomy risk,
highest "format" risk: it leans toward a parody format and toon looks, which the owner has passed over before (low-poly 3D was
picked over toon/cel), and bubbles put more words on screen. The app beat has to break the comic frame (the phone fills the page)
so the real screen stays readable.
**Weak points in the still.** The frontal white dryer reads a bit less instantly than the three-quarter ones behind it; the
inset panel feels like a sticker; the grey robber sits under the right rail.

---

## Recommendation

**B, with A's light story borrowed** (the wall warms to gold when the phone turns, flat blue/red washes for the cops). It is the
cleanest hook frame of the three (full light, ink type on a light wall, masks and dryers read instantly at 360 px), it is eye level
with correct hands, and it removes the anatomy risk from the four hardest moves (masks off, pointing, helmets off, the bench row).
The haircut reveal, the reward the whole film rests on, reads best in 2D.
**A** if the owner wants the ovako 3D family again: the most cinematic camera, but budget 2–3 pose rounds.
**C** is the boldest thumbnail but the riskiest taste call.

## Open questions for the owner

1. Which look: A (3D, the ovako family), B (flat heist) or C (comic)? Or a mix (e.g. B + A's gold/police light)?
2. The card asked for a record-scratch on the sirens; memory bans scratch sounds. OK to use a real siren instead?
3. Who is the leader's voice (one of the regular ElevenLabs voices, or the owner's own takes)? And Kenan's?
4. The haircuts: are these four (kitchen-scissors fringe, mullet + bald patch, stepped fade, shaved runway) the final set, and are
   the cops' two (bowl cut, half a beard) OK?
5. Story ≈ 21 s + CTA ≈ 9 s = ≈ 30 s. OK, or let it run to ≈ 33 s so the four masks and three fades breathe?
