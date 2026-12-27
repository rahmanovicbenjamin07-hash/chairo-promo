# P: the picture of round 2. Read `round2-common.md` first, then `build-1.md`, `build-3a.md` (how the picture file works)

## What was wrong in v2 (0-15 s)
After stroke 1 the long fringe still hung over his face: he grew with hair that still looked bad. The stroke was in a close-up and the growing in the next, wider shot. Then he looked worried. Tiny Haris looked like a child. All four must be gone.

## 1. The man (`lib/cast/cast.js`)
- **Short beard** at every size and in every scene: a real, short, well-drawn copper beard along jaw, chin and upper lip (darker than the skin, clearly visible at 300 px picture width when he is tiny), mouth free and readable in every mood. A grown man at first sight. Same beard from awful to perfect (Kenan cuts the hair, not the beard). Check it in `hrabar-inside.js` too.
- **New hair state "decent"**, param `mid` 0 … 1 in `CAST.hair(id, { cut1, mid, cut2, up, wind, fl })`: the fringe and the strand over the eye are gone, forehead and both eyes free, a tidy short side part, Kenan's side a clean fade, the other side short-ish but not faded yet. Something a normal colleague wears to work. While `mid` runs, the fringe falls away under the clipper/comb with a ragged edge, never a straight wipe. Then `cut2` cleans the other side, `up` raises the quiff out of the decent hair.
- **"Awful" may be worse than in v2**: more overgrown and uneven, a tuft sticking out, over the ears. Not dirty, not a wig joke. The five states next to each other at 300 px must be five different haircuts: awful | side clean | decent | other side clean | perfect.
- **The giant is strong, not just scaled up:** wide shoulders, a chest, a thicker neck, thicker upper arms, driven by the size (nothing at 1, full at BIG), in his own blue shirt that is a bit tight. Upright, chest out. No superhero, no muscles drawn, no torn shirt. It must hold in the chair, at the king walk, outside (it goes away with the shrinking), on Monday and beside Kenan at the end. Tiny: narrow, shoulders hanging forward. Normal: straight back.

## 2. The first 16 s (`episodes/hrabar-picture.js`)
Camera A = frame 0 = "Ma... ne mogu, šefe." = "Neću!" = next Monday: exactly the same camera, so only the man changes. **From frame 0 to `c.six` there is NO cut.** For the cuts the camera may ease a little closer and back, but Haris must be seen from the hair to the feet or footrest, with Kenan's hand and the clipper, all the time. Nothing may hide his head while the hair changes.
| Beat | Picture |
|---|---|
| l1, l2 | as in v2: tiny, both hands on the phone, shoulders up, nod |
| `cover`, l3 | he puts one hand over the phone (screen covered or turned against his chest), leans and looks up to Kenan, small mouth, whispering: "Ne smijem mu reći da neću." Bubble visibly quieter (smaller) than the others. Kenan listens, looks down at him |
| k3 | Kenan, dry, to him: "Čekaj da te ošišam," / "bićeš hrabriji." Two bubbles, big, the most readable ones of the first half: this is the rule. Tail to Kenan. At `clk1` he lifts the clipper |
| CUT 1a `bz1a … bz1b` | clipper up his side, the side becomes clean, lock falls (`fall1`). **From `g1`, while the clipper is still running, he grows from .5 to about .72** |
| CUT 1b `bz1c … bz1d` | the fringe comes off his face, second lock (`fall1b`). **From `g1b` he grows to 1.** `feet1`: shoes on the footrest. The cape follows |
| after `g1e` | he sits up straight, sees himself (look down at his body, then a small pleased breath). NOT worried. Hand off the phone, phone up at `ans` |
| l4 | "Ma... ne mogu, šefe.": polite, brows a bit up, but he says it to the phone, straight back |
| m5, `look` | "Molim?!" from the phone, tag ŠEF. He gets a small fright, then his eyes go to Kenan: more, please. Kenan is already moving |
| CUT 2a `bz2a … bz2b` | the other side becomes clean, `fall2`. **From `g2` he grows to about 1.2, under the clipper** |
| CUT 2b `comb … quiff` | the comb raises the quiff. **From `g2b` he grows to 1.6**, shoulders and chest get wide, knees over the armrests, `sho1`, `sho2` big shoes on the floor |
| l5 | "Neću!": camera A. Big, calm, sure, chin up, into the phone (a matchbox). Not surprised any more |
| `six`, l6 | as in v2 (heart, finger at the phone) |
`sizeAt(t)` stays the one number for everything, now with four growths: g1 (.5→.72), g1b (→1), g2 (→1.2), g2b (→1.6). Each a smooth move with a small overshoot that flows into the next one: never a jump, never a stop with a jerk. Kenan never reacts to the size, his hands only go to where the head is now.

## 3. The shout, l8 "KENANE, FRIZURA!" (24.38-26.33, longer than before)
Bubble(s) "KENANE," then "FRIZURA!" on the word times (`W.LINES.l8.words`). On "frizura" both hands are in / point at the ruined hair, so it is clear WHAT he has lost. The rest of the shot as before; stretch the acting to the new length (mouth, head, run to the glass: `c.back1`), no dead second, no loop jitter.

## Look at
The five hair states and the sizes side by side (`tools/size.sh`, `tools/key.sh`; bring their names and cues up to date); 0 → `c.quiet` as a 6 fps sheet; both cuts as 15 fps strips at a size where hair, clipper and shoes can be read; the shout at 8 fps; king, out, shrink, Monday, Kenan-to-camera and the inside scene as stills for beard, neck and shoulders (no gaps at the collar, no arm coming out of the chest). Leave sheets `snaps/r2-first.jpg`, `r2-cut1.jpg`, `r2-cut2.jpg`, `r2-hair.jpg`, `r2-shout.jpg`, `r2-rest.jpg`. Then the silent test on `r2-first.jpg` at 200 px a frame: does the picture alone say "every cut makes him bigger and braver"? `npm run check` 0 errors. Write `handoffs/build-r2-picture.md` (short).
