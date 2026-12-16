# Chairo — "Frizer me ostavio B" · SPEC

**What:** the frizer-me-ostavio story (script unchanged) rebuilt in the kod-njenih style, copied whole. Owner: "make this video in
the kod-njenih style, copy the style fully". `frizer-me-ostavio/` (v1, ja-sam-prvi look) is untouched.
**Format:** 1080×1920, 30 fps, ≈43.0 s (Round 5: ElevenLabs v4 voices, ×1.15; voice incl. the spoken CTA + 0.6 s). Audience: Balkan IG/TikTok; barbers comment FRIZER.

## Style (= kod-njenih/BRIEF.md owner rules)
- Drawn 2.5D flat cartoon world, `lib/world2d.js` on the njenih2d engine: matte layers at depths, one multiplane camera, whips
  with motion blur, pushes, pans; no slideshow cuts. Warm, bright, no glow. Warm wood floors.
- People: `lib/people2d.js` (kod-njenih's) + hood / cap / shades / chain / lap-phone screens ported from v1. No moving mouths;
  dialogue = centred bubbles (kod-njenih's); narration has no bubble and no captions. Everyone breathes / blinks / reacts.
- No frame-0 headline tape. Frame 0 = Emir in bed, clock 02:47, the lap phone showing Leo's storiju; he speaks at 0.04 s.
- Phones: kod-njenih's held-phone rig (`.hrig` + hands) at x 540. Rig A = Emir's hands (navy), T = Tarik's (olive),
  L = Leo's (white), B = the station phone on the counter. The world softens behind a held phone (kod-njenih filter).
- App: the link sticker opens the real Chairo client app (`lib/screens.js`): Leo → Fade 15 KM → Utorak 15. decembar → 08:30 →
  Zakazano, a zoom per tap (kod-njenih d7), all under ONE line "Kliknem link i zakažem sutra u pola devet" (Round 5;
  "ima me" removed): Zakazano lands at the end of "devet" (c.done = max(stripeT + 0.42, devet + 0.2)). Push = kod-njenih's big `.bn.push` banner.
- Music: kod-njenih's real recorded `assets/audio/music-funk.wav`, dead stops on "meni se nikad…" (back on the whip into the DMs)
  and on the 412 reveal (back on the whip to Kemo's set). No synth bed. SFX below the voice.
- End (Round 3, owner's call): frizer-me-ostavio v1's glass quick CTA over the still-playing Kemo set (blur + dark, the block all
  at once: "Pošalji ovo svom frizeru." / "Koliko te dugo frizer držao na seen?" / "Napiši u komentar ↓" / pill "Frizeri: Chairo je
  besplatan · link u biu"), spoken by Emir (e11, emirN). No logo, no counter. The silent FRIZER card is gone.
- Round 4: Kemo's set picture for the new e10 "Kemo me pito gdje se šišam, poslao sam mu link": Kemo stops waving and turns to
  Emir on "pito" (bubble "Gdje se šišaš?"), Emir (raised-brow smirk) lifts his phone on "poslao", Kemo's phone tings on "mu", he
  looks down at it and a messenger link-preview bubble pops over him ("Leo · Zakaži termin" / "chairo.app/book/leo", Leo's green
  "L" avatar). The end push stays on both men (spotEnd) instead of the close-up on Emir, so the card reads up to the CTA.
- Round 4: the DM thread (rig A, c.dm → faceN) holds the same hands 180 px lower (bottom corners, thumbs on the input bar).
  Tarik's two-shot (c.two → povL): his own arms hidden, kod-njenih zArm arms drawn (tkL holds the phone up toward Emir, tkR flicks
  out on "preskačeš"), and he tosses the phone back into Emir's hands just before the cut to the link.

## Sets (lib/world2d.js)
ROOM (bed + headboard, clock right above it, window, door on the right, nightstand lamp) · BARB (Studio Fade: the sign, a bench
of sleeping clients · Barber Dino: home, sofa, cucumber mask) · SHOP (Leo: mirror station + counter at 21:47; the red chair,
Emir in the cape, Leo beside the chair at 08:30; price list in KM; clock) · SPOT (KEMO backdrop, softbox, LED panel, cinema camera; Round 3: a matte dim over wall/backdrop/floor + three soft stage beams
from above that sweep slowly behind the men, with light pools on the floor). Barber Dino: no cucumber slices (Round 3).

## Time continuity
Room clock 02:47 → (cut) 03:12 → one spin to 21:40 on Tarik's door → creeps to ~21:46. Emir's status bar 02:47 / 21:41 / 21:46.
Shop 21:47 (clock + lock screen + push). Morning 08:30 (shop clock), Leo's phone 08:31.

## Edit points
- Cues: `config.js` `cues` (every time from the voice). Cameras: `SH` + `shot()` in `lib/world2d.js`.
- Bubbles: `BUBS` in `lib/world2d.js`. Phone moves: rig blocks in `lib/film.js`.
- `line.speak` = TTS spelling only (tools/build.mjs now speaks `speak ?? say`).

## QA
`bash tools/qa-snap.sh "<t,…>" <dir>` (stills); contact sheets with PIL. `npm run check` 0 errors.
