# Skijanje 3D: handoff build-1 (2026-11-30) — switch to the ROBLOX-LIKE blocky world

## Where things stand
- **Direction changed mid-build** (the coordinator relayed the user's redirect): the film is now a **blocky, toy-like 3D game world**
  ("Roblox-like" genre, NO Roblox branding / logos / UI / avatars). Deliver to `video/Skijanje Roblox.mp4`.
- The **realistic Three.js version** (summit of Jahorina, PBR pines, card-built crash tree, 3D cracked phone, DOF bokeh) was built and
  QA'd from snapshots (REVIEW.md "3D round 1"), but **never rendered to a final**: its render was stopped when the redirect came (the mix
  had already changed under it). Nothing in `renders/` or `video/` is valid; start at `renders/v1.mp4`.
- **Done for the new direction (audio + timing are final-ready):**
  - `config.js`: v01 "Zamisli: skijaš niz planinu i snimaš svoj spust." · v02 deleted · v03/v04 unchanged · v05 gap 13.65 · v05–v09
    unchanged · `maxLength` 54. `c.push = 0` (frame 0 already at speed, v = 12.5 m/s from t = 0).
  - The meme: `config.meme` = `assets/sfx/meme-offroad.wav`, ONE dry play at `cues.meme0` (= end of v04 + 0.05), gain 1.0, mixed into
    the VOICE stem by `tools/build.mjs` (it ducks music + wind like the voice). Word cues `c.m_r1 m_r2 m_l1 m_z1 m_z2 m_straight m_medo`
    (from `meme.words`, loudness-verified: speech runs 0.4–1.6, 2.2–3.6, 4.0–4.6, 5.0–6.4, 6.8–8.0, 8.5–11.3 s in the clip).
    `cues.crash = meme0 + meme.crashAt (10.95)` = on "medooo". The old 3-play basamake echo is gone (only the config shape `plays` remains).
  - `npm run build` done: **film 50.23 s**, −14 LUFS, −1.8 dBTP. Meme section (12.75–23.7 s, stems): meme −17.4 / music −35.4 / fx
    −36.7 LUFS → the clip leads by +18 dB. Voice over music +15.8…+18.3 on every line. SFX still at the halved v2 levels.
  - Key cues now: ting1 5.20 · storm 9.29–10.60 · cross (swipe) 11.21 · meme0 12.75 · m_r1 12.96 · m_r2 14.88 · m_l1 16.80 · m_z1 17.60
    · m_z2 19.60 · m_straight 21.20 · m_medo 23.52 · crash 23.70 · still 24.90 · freeze 26.05 · color 30.29 · s8 ≈ 34.9 · replay ≈ 39.8
    · endIn ≈ 43.1 · end 50.23 (see timing.js).
  - `lib/slope3d.js` already follows the new timing: no summit pan; the lateral path `KX` is keyed to the shouted words (right, harder
    right, hard LEFT on "Lijeva!", zig-zag, straight on "…medo je tamo", crash on "medooo").
  - **UNVERIFIED / first thing to check:** after these last edits (new timing.js + the `KX` keys + `look = 0`), two `tools/qa-snap.sh`
    runs never got past page load (no "loaded" line within 4 min; earlier runs loaded in < 1 s). The jsdelivr CDN answers (200), the
    cues are sane, and the path logic runs headless in 10 ms. Suspects: GPU / Chrome contention with the 2D agent's render in
    `skijanje/`, a leftover Chrome from a stopped qa run, or an exception in the module (the qa script only prints page errors at the
    end because its output was piped through `tail`). Run `VERBOSE=1 bash tools/qa-snap.sh "0,16.8,23.6" snaps/x` WITHOUT a pipe
    and read the PAGEERROR / CONSOLE lines; open index.html in Chrome devtools if needed.

## What the next agent must do: restyle `lib/slope3d.js` into the blocky world
Keep the whole machinery (it works, is deterministic and seek-safe, ~0.1 s a frame in headless Chrome): the module pattern, `distAt`
/ `runX` / `pathXatS` path + tree clearance + the "rush" row, `shot(t)` (pov / drop / fest / blur / replay), the crash timing, the
burst / tumble / white-out, the drop-shot screen canvas (frozen frame + camera UI + crack + lonely banner), the post chain, the
`renderAt` lights logic. Replace the LOOK:
1. **Terrain:** heightfield → stepped blocks: quantise `Ht` to 0.5–1 m steps and build it from instanced boxes (or a terraced mesh
   with vertical risers), white/pale-blue glossy "plastic" (MeshPhysical, roughness ~0.35, clearcoat ~0.4), subtle stud bumps on big
   flats (a small canvas bumpMap of circles). The piste = a flat brighter strip; drop the corduroy ribbon.
2. **Pines:** voxel trees = stacked green cubes (3–5 shrinking layers) with white snow cubes on top + a brown block trunk; InstancedMesh
   of a merged box geometry (3 variants). Saturated greens (0x2fae4a / 0x1f8a3a), lights = small glowing cubes.
3. **Big Christmas tree:** stepped cube tiers, cube ornaments (red/gold/blue glossy), a blocky star (extruded star with flat bevel or
   5 cubes), glowing cube lights.
4. **Masts / fences / arch / chalets:** block poles, block lamp heads (keep the spotlight recycling + additive pool decals), fences of
   orange block posts + a voxel net or bars, block chalets (wood-colour boxes, stepped block roof with snow blocks, emissive window
   blocks, a cube wreath). **Drop the gondola station + "Jahorina" summit** (no summit intro).
5. **Mountains:** big stepped/voxel peaks (instanced tall boxes or a terraced far mesh), colourful sky (deep blue → purple), a blocky
   moon (a glowing cube or flat disc), stars. Night but colourful and fun, not gloomy: raise hemi + exposure, saturation ~1.25.
6. **Snow falling:** small CUBES (InstancedMesh of boxes, rotating) instead of points; the crash burst = cubes of snow + green needle
   cubes; the replay spray = white cubes.
7. **Skis:** blocky (plain boxes with a square up-turned tip block, bright colour), block bindings. NO hands.
8. **Crash tree:** a voxel pine whose cube layers fill the frame on "medooo" (put a dense wall of green cubes in the line, as the
   current card wall does).
9. **Drop shot:** the phone stays a real phone (rounded box) lying in blocky snow (stepped crater of white cubes, a broken block branch,
   needle cubes); the screen canvas is unchanged.
10. **Camera:** slightly more fisheye (grade `uLens` barrel 0.075 → ~0.12 on POV), keep the REC UI/banners (DOM, unchanged).
11. **The forest steering**: make the swerves big and readable (the zig-zag should feel funny); add one **jump over a snow block**
    during m_z1…m_z2 (camera y arc + a block ramp placed on the path), near misses (rush trees closer, 0.3 m).
12. Behind the app phones (fest / blur): the blocky Christmas tree + lights through the same BokehPass.

Then: `npm run build` (only if config changes) → `npm run check` (0 errors) → `bash tools/qa-snap.sh "<times>" snaps/<dir>` +
`tools/qa-sheet.sh` (qa-snap now waits for `__hf.buildReady` and dispatches `hf-seek`) → `npm run render -- -o renders/v1.mp4` (the
realistic version rendered at ~2.7 frames/s → ~8–9 min for 1500 frames) → `node tools/final.mjs renders/v1.mp4` → copy
`renders/v1-final.mp4` to `video/Skijanje Roblox.mp4` → QA ~30 frames FROM THE RENDER → update REVIEW.md + storyboard.md.

## Gotchas learned (keep)
- Guard every `exp`/`log` in terrain functions (an Infinity made the far terrain NaN → a black frame).
- Light the trees from BEHIND the camera (a front moon makes black cutouts); the moon sprite can stay in the sky ahead.
- Transparent overlays on the snow (polygon offset) can swallow the skis: keep the skis ~6 cm up.
- Points/particles within ~1.3 m of the lens become huge discs: cull them (with cubes, cap their screen size the same way).
- Level the terrain around the drop site (`DPX/DPS` flattening in `Ht`), or the phone is buried.
- Keep the drop site + the tumble line free of trees (rush-row exclusion is in place).
- Never kill another agent's render: the 2D agent renders in `skijanje/` in parallel; check the command line / parent first.
- `storyboard.md` and REVIEW.md "3D round 1" describe the realistic version; rewrite them for the blocky one.
