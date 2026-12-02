# Poziv: directions (Phase 2)

Pitch (confirmed): barbers and salon owners. A call comes in mid-cut. Kenan books the caller himself in Chairo as a **gost**, sees straight away what's free, and the booking sits in the same Raspored as the app bookings. No notebook.
Format: 1080×1920, 30 fps, about 30 s, Bosnian, CTA `chairo.app`.

Both stills show the same moment (the key frame of the film): **mid-call, Kenan has Raspored open, and the white stripe passes over "Slobodno · 30 min" at 15:30.** That way the only difference between them is the look.

| | Still | Scratch composition |
|---|---|---|
| A · flat illustrated shop | `poziv/directions/a.png` | `poziv/directions/a/index.html` (at 1.9 s) |
| B · 3D client in the chair | `poziv/directions/b.png` | `poziv/directions/b/index.html` + `b/scene.js` (at 1.9 s) |

The phone screen in both is **copied verbatim from `dizajn.html`**, in `shared/dz.js`: the Raspored screen, the "Kome zakazuješ?" sheet, and an "after" Raspored with Senad at 15:30. There are three state edits; see "Truth notes" below. Phone: `lib/iphone.js`. While a call is active, the status-bar clock sits in a green pill (the generic iOS in-call indicator, no messenger look).

---

## Shared story beats (both directions, approximate; the script is Phase 3)

| ~time | Voice / sound | Picture |
|---|---|---|
| 0.0–1.6 | VO: **"Zamisli da si frizer."** + clipper hum (bed starts on frame 0) | Frame 0, full light: Kenan mid-cut, Mirza in the chair, **the phone already in shot with Raspored open**. Hook text in the solid dark box just below centre. |
| 1.6–3.0 | one swoosh straight into the **ring** (one sound) | Push into the phone. The incoming call arrives as the compact iOS call banner at the top of Raspored ("Senad", generic accept and decline). **The app is on screen from frame 0 and owns the frame by about 2 s.** |
| 3.0–8.0 | Senad (older voice): asks for a slot today. Kenan: "Čekaj da vidim…" | Kenan taps accept, and the green call pill appears. Raspored header first, then the white stripe passes over **"Slobodno · 30 min"** at 15:30 (this is the still). |
| 8.0–10.5 | Kenan: **"U pola četiri?"**  Senad: **"Može."** | Tap on "+ Zakaži" in the 15:30 row (soft click). |
| 10.5–16.5 | taps: click, click, keys | Sheet **"Kome zakazuješ?"**, tap **Gost**, type "Senad" into "Ime ili broj telefona" (one key-press sound per letter is too busy, so use one soft typing bed), confirm. We cut past the service step instead of inventing it. |
| 16.5–20.0 | landing sound (paper/haptic) | The row lands at 15:30: **"Senad · Klasično · gost · 12 KM"**, between Mirza (Fade + brada · 20 KM) and Adnan (Fade · 15 KM). White stripe over it. |
| 20.0–24.0 | VO (draft): the young book themselves, the old still call, everything in one place | Buzz + bell badge 3 → 4 (with the app open there is **no banner**). Hold on one Raspored with app and guest bookings mixed. Optionally the lock-screen push "Novi termin · `Mirza: Fade, pet 23.10. u 17:00`" (see question 2). |
| 24.0–30.0 | big, warm payoff hit, music resolves | End card: dark, the chair logo draws stroke by stroke, "Chairo", two short lines, `chairo.app`. |

Subtitles only on the story part (hook, and the dialogue before the app takes over). No titles or labels above the phone during the app flow, and no closing slogan.

---

## A · Flat illustrated shop

**Look.** The established `stalni/` and `pomjeranje/` world: sage wall `#AFC4A3` with soft panel stripes, wooden arch mirror, shelf with three bottles, Kenan's mustard shirt `#B98A2E` and skin from `people.js`. Mirza is a `People.face` (crop + beard) under an ink `#141414` cape with a white neck strip. Kenan's right hand works the clippers at Mirza's temple. His left hand holds the phone in the foreground (over-the-shoulder framing): thumb on the left edge, four fingers round the right edge, sleeve out of the bottom-right corner. Flat shapes with soft shading, one light from the upper left, soft shadow under the phone. Type: Plus Jakarta Sans 700–800 for the hook box, and the app's own type on screen.
**Camera.** One continuous move: a slow push from the wide shop shot into the phone (`#cam` scale plus the rig rising). The phone tilts from -2° to -5°. No cuts until the end card.
**Music.** Warm, light and busy-but-friendly: plucked marimba or kalimba, upright-bass ostinato, brushed hats, hand claps from the booking onward. **104 BPM**, synthesized in `tools/build.mjs`. It lifts one layer at "Može." and again at the row landing. It never drops at a cut.
**Hook / first frame.** "Zamisli da si frizer." in the dark box just below centre. Frame 0 is the shop at full light with the clippers already moving, Mirza in the chair, and the phone in Kenan's hand at the bottom with Raspored open. So the app is visible on frame 0 and fills the frame by about 2 s.
**Length.** About 30 s (24 s of story plus a 6 s end card).
**Strengths.** Instantly readable. It matches the earlier illustrated films (series feel, `stalni/` assets reused), the UI is crisp, and it's cheap to iterate.
**Risks.**
- Illustrated hands are simple: the clipper grip and the fingers on the phone are flat shapes and fine at speed, but don't hold on them.
- It looks like the earlier films, so less "new".
- The mirror is empty (no reflection). It reads as an arch window/mirror; we could add a back-of-head reflection if wanted.
- Mirza's whole face shows and the phone covers his body, so the "mid-cut" signal relies on the clippers plus the clipper hum.

## B · 3D client in the chair

**Look.** The realistic head from `character-360/scene.js` (copied into `b/scene.js`), now Mirza, seated under a matte ink cape with folds and a paper neck strip, in front of a wooden arch mirror and a shelf of bottles on the same sage wall (no dark void, no coloured rims, no bloom, no letterbox). The lights are warm key, fill and two warm rims, with a mild grade, small vignette and fine grain. Kenan's left hand (mustard sleeve) holds a 3D iPhone (titanium body). Its screen is the **real HTML Raspored**, pinned onto the 3D glass every frame by a homography, so the UI stays pixel-sharp at any angle. The client's eyes follow the phone. Type as in A.
**Camera.** Barber's-eye height, a slow 4 s dolly-in towards the phone (one continuous move). For the app flow the camera keeps pushing until the phone screen fills the frame (screen-filling "into the phone" move), then reverses out for the payoff to show Mirza again.
**Music.** Warmer and more grown-up: Rhodes chords, soft round kick, shaker, a muted bass line, and a short brass-like stab at the landing. **92 BPM**, synthesized in `tools/build.mjs`.
**Hook / first frame.** The same line and box. Frame 0: Mirza's 3D face in full light, looking at us, cape on, the phone already raised in the foreground with Raspored. The app is visible on frame 0 and the push puts it at full size by about 2.5 s.
**Length.** About 30 s (24 + 6).
**Strengths.** More "premium" and new for the series, and a real human face sells "an older client on the phone / a client in the chair". The sharp UI on a 3D phone looks expensive.
**Risks.**
- **The hand is the weakest element.** It is built from capsules, and the fingertips on the right edge and the thumb at the bottom left read as toy-like. It needs a proper hand model (lathe-swept fingers with knuckles) or a framing that hides most of it, roughly half a day of work.
- The head is stylised-realistic with a slight uncanny edge at this close distance, especially the eyes. It is better soft-focused or turned three-quarters.
- Rendering is heavier: GTAO + bokeh per frame. The snapshot path works, but expect slow full renders, and GPU/software renders may differ.
- There are two systems to keep in sync (3D phone plus the HTML screen). Taps and the stripe live in HTML, so they're fine.
- Mirza appears both as the person in the chair and as the 13:00 row "Mirza · Fade + brada". That is intentional (he's the current client), but it means the later push can't be from "Mirza" without confusion (question 2).

**Recommendation.** **A** for this film. It is the clearer storyteller, it is ready to build on, and the hand problem is smaller. B is worth it only if the user wants the series to step up in look; then budget time for a real hand.

---

## Truth notes (what I changed in the copied screens)
- `dizajn.html` Raspored already shows **Senad at 14:00** ("Klasično · gost · do 14:30 · 12 KM") and "Slobodno · 30 min" at 15:30. For the "before" state I **removed the 14:00 Senad row**. The "after" state puts the board's own Senad row at **15:30 ("do 16:00")**, per the pitch.
- The board's "SAD" chip and now-line sit on 12:00 Pauza (12:07). Because Mirza (13:00–13:45) is in the chair, I **moved the now-line to the Mirza row and dropped the SAD chip**, and set the phone clock to 13:22. The SAD chip didn't fit in Mirza's row without wrapping.
- No new copy anywhere. All rows, prices, names and the header are from the board.

## Questions for the user
1. **Senad at 14:00 or 15:30?** The design board has him at 14:00 (and 15:30 free). Staying with the board (booking him into another free slot) would avoid editing its states.
2. **App booking beat.** The only true push copy is "Novi termin / `Mirza: Fade, pet 23.10. u 17:00`", but Mirza is the client in the chair (13:00) and the board's day is Srijeda 7. oktobar. Options: (a) put someone else in the chair (e.g. Haris or Tarik) so a Mirza push makes sense; (b) show the push on the lock screen at the end, as "later that week"; (c) skip the push and let the existing app bookings (Adnan, Dino with avatars) be the "young book themselves" proof next to the "G" guest row. My preference is (c), or (a) + (b).
3. Are dialogue voices recorded by you (Kenan and Senad), or edge-tts stand-ins for the draft?
4. A or B (or A with a single 3D opening shot)?

## Production notes
- Scratch projects are self-contained (fonts and libs copied in), and the stills were made with `npx hyperframes@0.9.94 snapshot <dir> --at 1.9 --no-end`. No preview server was started.
- B needs the three.js CDN (jsdelivr) at render time, like `character-360/`.
