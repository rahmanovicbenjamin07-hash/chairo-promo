# pljacka · handoff directions-1 (Phase 2 done, waiting on the owner's pick)

**Done.** Three directions to equal depth in `directions/DIRECTIONS.md`, one rendered hook still each (frame 0 = thumbnail):
`directions/a/still.png` (low-poly night 3D), `directions/b/still.png` (flat eye-level heist), `directions/c/still.png` (comic strip);
side by side `directions/stills-abc.jpg`, safe zones `directions/qa-safe-abc.jpg`. All checked at 360 px wide: hook readable,
masks read as 3-hole knit balaclavas, dryers read as dryers (handle, nozzle, cord), eye level, gloved pistol grips.

**Files touched (all new, under `pljacka/directions/`).** `shared/` copied from `out-partying/directions/shared` (kit.js, fonts,
page.css (+ latin-ext faces with unicode ranges for Č/Š/Ž), shot.sh (port 8771)); new `shared/heist.js` (3D: makeDryer, maskify,
glove, robber pose builder with the dryer on the fist's curl axis, hoodie, thicken, cape); new `shared/flat.js` (2D: mask, hoodie,
fist, dryer, robber, palm, senad); `a|b|c/index.html` + `scene.js`; `DIRECTIONS.md`.

**Decisions.** Script grid at 128 BPM (≈ 21 s story + ≈ 9 s CTA); the card's record-scratch dropped (memory bans scratch).
Recommended B with A's gold/police light.

**Next steps.** Owner picks/mixes → Phase 3 script/SPEC per `_template/README.md` (cues from voice, `cta.mode: "comment"`).
If A: budget 2–3 pose rounds (mask peel, pointing, cops, bench). If B/C: draw the 4 haircut heads + 2 cop heads first (the reward).

**Open issues.** A: capsule rig still slightly mannequin; leader's forearm hidden behind the end-on dryer; Senad's cape a big cone.
B: long plain legs (bottom UI zone). C: frontal dryer reads slower than 3/4; inset panel feels like a sticker. All: the right-hand
robber sits under the TikTok right rail. Stills server stopped.
