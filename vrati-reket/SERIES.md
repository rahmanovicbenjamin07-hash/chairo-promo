# Vrati reket: the series

**Premise.** Tarik (mid-20s, orange hoodie, curly hair) borrowed 5.000 KM from two huge guys in black to impress Amra. She left with the sushi delivery guy. He has 14 days to pay it back. The only thing he "knows" is cutting hair (he cut his own once, in 8th grade), so he opens a "shop" in his mom's basement. Every episode ends with an A/B vote in the comments, and each comment takes 1 KM off the debt. Chairo is not in ep1 or ep2. It enters in ep3.

## Cast (lib/cast/cast.js, lib/people2d.js)
- **Tarik** (`LOOK.tarik`, `tarikKid` for the 8th-grade photo): the hero, recognisable in every shot.
- **Bad guy 1** (bald) and **Bad guy 2** (flat-top): `CAST.BG`. Huge V torsos, very wide shoulders, skinny legs, all black, two pairs of sunglasses (`sh1` comes off, `sh2` stays). Back view: `BG.el(id, k, x, y, true)`. Menacing but comedic; polite to Mama.
- **Mama** (heard from upstairs, seen at the window), **Haris** (first client), **Amra**, **the sushi driver**. Young people only.

## Set (lib/set/)
- `basement`: the shop. Old sofa (**r5: BROKEN since ep1**: bad guy 1 threw Tarik on it, so it caved into a V, the left front leg snapped, a spring sticks up and the back is torn. Set state `sofa: "ok" | "broken" | "breaks"`; ep2+ pass `sofa: "broken"`, and a sitter at `SETX.basement.SOFA.SX` sinks by `SOFA.sagAt(1)`), TV + console, bare bulb, high small window (`window` slot), doorway with stairs going up (`door` slot), the 8th-grade photo (`photo` slot), coffee table (`tableOn`). The upgrade slot `shop: ["chair"]` holds ep1's kitchen chair and flowered bedsheet cape (`sheet`, `SETX.sheetSvg`). Later episodes add more items to `shop`.
- `bathroom` (sink, drawer, mirror), `exterior` (street, fence, house, Mama's window, basement window at ground level), `kitchen` (for later), `street` (evening town, sushi place).
- `props.js`: car (generic, no badge), teddy, sushi, scooter, chain, trimmer, controller.

## HUD (lib/hud/hud.js)
- `HUD.bar` sticker: `DAN 1/14 · DUG 5.000 KM · ZARADIO 0 KM`. It slams on; `HUD.count` animates the numbers.
- `HUD.vote`: a glass card over the scene, which keeps playing underneath. Everything appears at once, centred. Copy (config.js `series.vote`): kicker "DIO 2 · VI BIRATE", options A/B, then the label "Imaš bolju ideju? Napiši je, možda se pojaviš u dijelu 2." (r6), "Svaki komentar = 1 KM manje duga", and "Prati za dio 2 →". `litA`/`litB` make an option pop as the narrator says it.
- `HUD.recap`: a stub for ep2+ ("Prošli put…" plus "Pobijedilo B · 63%").

## Rules
kod-njenih 2.5D drawn world, flat matte colours, no moving mouths. Dialogue goes in a bubble at x 540 with the tail pointing to the speaker. Narration has no bubble and no captions. Real music (music-funk.wav) with dead stops. Free edge-tts stand-ins only until the owner says otherwise; never use sr-RS voices. Halal, with no religious markers or flags. Each episode = `episodes/epN.js` (voice, cues, sfx, Z.picture, Z.film); `config.js → episode` selects it.

## Episode log
| Ep | File | Length | Vote |
|---|---|---|---|
| 1 | renders/ep1-v13.mp4 (v1 28.9 s … v6 39.0 s, v12 47.77 s) | 48.03 s | A: Pozajmi još za mašinice (dug +500 KM) · B: Šišaj sve iz zgrade za 5 maraka (trimerom) |
