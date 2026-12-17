# Vrati reket: the series

**Premise.** Tarik (mid-20s, orange hoodie, curly hair) borrowed 5.000 KM from two huge guys in black to impress Amra. She left with the sushi delivery guy. He has 14 days to pay it back. The only thing he "knows" is cutting hair (he cut his own once, in 8th grade), so he opens a "shop" in his mom's basement. Every episode ends with an A/B vote in the comments, and each comment is 1 KM of bakšiš (tips) that comes OFF the debt. Chairo is not in ep1 or ep2. It enters in ep3.

## Cast (lib/cast/cast.js, lib/people2d.js)
- **Tarik** (`LOOK.tarik`, `tarikKid` for the 8th-grade photo): the hero, recognisable in every shot.
- **The 3rd bad guy, "the investor"** (ep2+): `CAST.BG3`: tall and SKINNY, narrow shoulders, a long black leather coat (it opens like a watch dealer's: clippers hang inside), slicked-back hair, narrow shades that can slide down his nose, a toothpick. Lent the extra 500 KM and put the kamata on it (+200).
- **Bad guy 1** (bald) and **Bad guy 2** (flat-top): `CAST.BG`. Huge V torsos, very wide shoulders, skinny legs, all black, two pairs of sunglasses (`sh1` comes off, `sh2` stays). Back view: `BG.el(id, k, x, y, true)`. Menacing but comedic; polite to Mama.
- **Mama** (heard from upstairs, seen at the window), **Haris** (first client), **Amra**, **the sushi driver**. Young people only.

## Set (lib/set/)
- `basement`: the shop. Old sofa (**r5: BROKEN since ep1**: bad guy 1 threw Tarik on it, so it caved into a V, the left front leg snapped, a spring sticks up and the back is torn. Set state `sofa: "ok" | "broken" | "breaks"`; ep2+ pass `sofa: "broken"`, and a sitter at `SETX.basement.SOFA.SX` sinks by `SOFA.sagAt(1)`), TV + console, bare bulb, high small window (`window` slot), doorway with stairs going up (`door` slot), the 8th-grade photo (`photo` slot; ep1 r14: crooked AND its glass cracked, `posePhoto(t, { tilt, crack })`, ep2+ pass times before 0 so it stays crooked + cracked), coffee table (`tableOn`). The upgrade slot `shop: ["chair"]` holds ep1's kitchen chair and flowered bedsheet cape (`sheet`, `SETX.sheetSvg`). Later episodes add more items to `shop`: ep2 `"tools"` = a side table left of the chair with the new clippers on a towel, the bathroom mirror propped up, the BAKŠIŠ jar (26 coins), + the bin.
- `garage` (ep2: night behind the garages, one steady lamp), `bathroom` (sink, drawer, mirror), `exterior` (street, fence, house, Mama's window, basement window at ground level), `kitchen` (for later), `street` (evening town, sushi place).
- `props.js`: car (generic, no badge), teddy, sushi, scooter, chain, trimmer, controller.

## HUD (lib/hud/hud.js)
- `HUD.bar` sticker: `DAN 1/14 · DUG 5.000 KM · ZARADIO 0 KM`. It slams on; `HUD.count` animates the numbers.
- `HUD.vote`: a glass card over the scene, which keeps playing underneath. Everything appears at once, centred. Copy (config.js `series.vote`, overridden per episode): kicker "PART N · VI BIRATE" (English "part", owner r7), options A/B, the label "Imaš bolju ideju? Napiši je, možda se pojaviš u partu N.", the foot ("Svaki komentar = 1 KM bakšiša" from ep2), and "Prati za part N →". `litA`/`litB` make an option pop as the narrator says it.
- `HUD.recap2` (ep2+): the glass recap card "VI STE IZABRALI" + the winning option + the % stamp. `HUD.prog` / `HUD.progTo`: the "PLAĆENO n %" strip under the counter (paid ÷ (paid + remaining); the kamata makes it go back, red). The "need" cell: TREBA X KM/DAN. `HUD.shake`: a cell shakes (+0).

## Rules
kod-njenih 2.5D drawn world, flat matte colours, no moving mouths. Dialogue goes in a bubble at x 540 with the tail pointing to the speaker. Narration has no bubble and no captions. Real music (music-funk.wav) with dead stops. Voices (owner rule, ep2 r2, 2026-12-16): **free edge-tts stand-ins until the owner says "generate", per episode / round**; ElevenLabs v4 only on the owner's word (one take per line, see NARACIJA.md + .claude/video/elevenlabs-notes.md). Existing EL takes stay on disk; a stand-in is switched per line with `voice.map` in the episode file. Never sr-RS voices. Halal, with no religious markers or flags. Each episode = `episodes/epN.js` (voice, cues, sfx, Z.picture, Z.film); `config.js → episode` selects it.

## Episode log
| Ep | File | Length | Vote |
|---|---|---|---|
| 1 | renders/ep1-v14.mp4 (v1 28.9 s … v6 39.0 s, v12 47.77 s) | 48.03 s | A: Pozajmi još za mašinice (dug +500 KM) · B: Šišaj sve iz zgrade za 5 maraka (trimerom). **A won, 77 %; 26 comments** |
| 2 | renders/ep2-v12.mp4 | 50.33 s | A: Digni cijenu na 20 KM · B: Radi od 7 do ponoći. **B won, 67 %; 60 comments** |
| 3 | renders/ep3-v11.mp4 | 51.3 s | A: Reklamiraj prevaru (1.200 KM za jedan video) · B: Šišaj 24 sata na lajvu. *Result pending* |

## Arc (5 episodes, owner 2026-12-16)
1. **Ep1** opens the shop: the debt, the basement, the botched first cut (Haris's stripe).
2. **Ep2** first money + the kamata: the investor's clippers, three sleepless days of YouTube, Haris's fade, the comments' bakšiš, the phone starts ringing, "Platit ću ti sutra.", then +200 kamata: TREBA 544 KM/DAN.
3. **Ep3** "Na trgu" (as built): nobody comes 7 to midnight → a free cut on the trg goes viral → the phone ruins his day → Chairo + Doplata after 21:00 = 400 KM/day → "Još šest dana." Ends DAN 8/14, DUG 5.034, TREBA 839/DAN. (The Amra + sushi driver booking was rejected as forced.)
4. **Ep4** a big group job (matura or a wedding) + the knockoff clippers die mid-job. Starts from the ep3 vote; see HANDOFF-ep4.md.
5. **Ep5** day 14: short by a few hundred KM, the comments close the gap → he PAYS (the happy ending is shown). Final gag: the bad guys book their own haircuts through Chairo.
