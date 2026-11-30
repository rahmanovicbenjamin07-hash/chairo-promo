# Skijanje: storyboard ("Roblox-like" blocky v2, 2026-11-30). Delivery: `video/Skijanje Roblox v2.mp4` (v1: `video/Skijanje Roblox.mp4`)

> **v7 (current, `video/Skijanje Roblox v7.mp4`, 35.23 s):** as v6, but the hook voice says why he falls: v01 2.18 · v02 "I niotkuda, neko te zove…" 3.99 (the call card + ringtone on "zove" 5.28) · v03 "…piše ti poruke…" 5.95 (tings 6.05 / 6.55 / 6.97, banners under the card) · v04 "…i izgubiš fokus." 7.28 (the drift shows 7.48) → swipe 8.85, meme 8.95, crash 14.17. Details: REVIEW.md round 7.

> **v6 ( `video/Skijanje Roblox v6.mp4`, 33.17 s):** cold open = the phone + "…medo je tamo, medooo!" (0–2.0) → a 4-frame tape rewind → REC 00:00 2.13, v01 (fast) 2.18–3.55, tings 3.39 / 3.99 / 4.54, the iOS call card + marimba ringtone 5.09–6.79 (he drifts off gradually), meme 6.89, crash 12.11 (one flash + a short fall, one impact sound), the phone 12.71, v05 12.79, app 15.93, Raspored 20.59, replay 25.42, end card 29.03 → loops into frame 0. Details: REVIEW.md round 6.

> **v3 ( `video/Skijanje Roblox v3.mp4`, 36.43 s):** v01 "Ti si frizer na skijanju.", v03/v04 + the storm deleted, 3 tings (2.07 / 2.97 / 3.82) → an incoming call (4.62, "Mirza · mobitel", ringtone) → he veers off → the meme at 7.00 (right / LEFT / the jump, no zig) → crash 12.22 → the cracked phone 13.17 → a fast turn (v05 at +24 %, 13.25–16.37) → the app at 16.39 → Raspored 21.05 → replay 25.98 → end card 29.33. Full cue list: REVIEW.md "Roblox-like round 3". The table below is v2.

**v2 (user: "the meme part is too long, 5–7 s max"):** the user's short clip `assets/sfx/meme-short.wav` (5.75 s) replaces
the 11.45 s one; the off-piste part is 5.2 s (right → LEFT → a zig + the jump → straight at the pine → crash on "medooo"); everything
after the crash moved 5.73 s earlier. Look, audio levels, app part and end card as v1.

**Direction (user, authoritative):** the same story as `skijanje/` v2, but in a BLOCKY TOY 3D GAME WORLD (the "Roblox-like" genre,
with no Roblox logos, UI, avatars or trademarks). Everything is chunky glossy plastic blocks: stepped block snow (subtle studs on the
flats), voxel pines (stacked green blocks + white snow slabs), block chalets with lit windows, block floodlight masts, a blocky
Christmas tree (cube ornaments, a block star), falling snow CUBES, a slight game-camera fisheye. Night, but colourful and fun (a blue
→ purple sky, a cube moon, square stars, saturated greens, coloured cube lights). Any mountain (no Jahorina, no summit/lift intro):
**frame 0 is already speeding down the piste with REC running.** Blocky ski tips at the bottom, NO hands. The banners, REC UI, app
phones, freeze headline and end card are unchanged DOM. Behind the app phones: the blurred blocky festive world.
**Format:** 1080×1920, 30 fps, **44.50 s** (v1 50.23 s), Bosnian, edge-tts Goran stand-in + the user's real meme clip. No subtitles, no bear.

**Engine:** `lib/slope3d.js` (Three.js r181 ES module, `decembar/lib/world3d.js` pattern): `renderAt(t)` on `hf-seek`, a pure
function of t (seeded), `window.__hf.buildReady.world`. Static blocks are merged into 3 meshes (plastic / clearcoat / glow), pines
are 3 instanced merged geometries, every light/flake/burst/spray is an InstancedMesh of cubes.

| # | Time (s) | Picture (3D unless noted) | VO / sound |
|---|---|---|---|
| 1 RUN | 0–4.4 | REC ● 00:00, already at speed (12.5 m/s) straight down the flat bright piste: red/yellow block skis, the blocky Christmas tree with its block star + cube lights on the left, the green-cube garland arch and floodlight masts ahead, voxel pines with cube lights, stepped voxel peaks under a purple sky, snow cubes falling. | v01 "Zamisli: skijaš niz planinu i snimaš svoj spust." · music + wind |
| 2 TINGS | 4.4–9.3 | Three single opaque banners (DOM), a camera wobble on each; he drifts toward the right edge. | v03 "I odjednom: poruka. Pa još jedna. I još jedna." · ting ×3 |
| 3 STORM | 9.3–11.2 | Banners pop fast, the list scrolls. | ting storm |
| 4 OFF | 11.2–12.75 | "Izgubiš kontrolu…": the stack is swiped off, he is already leaving the piste into the voxel forest. | v04 · whoosh |
| 5 MEME | 12.75–17.97 | The user's short clip, once, dry. The steering follows the shouts: "Desno ski, Suade!" a big swerve RIGHT (12.85) · "Lijeva!" a hard LEFT (14.65) · "…ne u basamake" one quick zig onto the line (15.55), up a white block wedge with a red lip (15.95–16.15), over an icy-blue snow block (apex 16.54), landing · "medo je tamo" straight at the voxel crash pine dead ahead. The camera banks into every turn. | meme-short.wav (dry) |
| 6 CRASH | 17.97–19.17 | On "medooo": the crash pine (0.5 m green cubes, snow cubes on each tier) fills the frame → the hit flash inside the cubes → a burst of snow + needle cubes → the tumble (roll ~410°) → white-out. | thud + bass (halved), music cut |
| 7 PHONE | 19.17–20.32 | Macro: the phone face-up in a crater of 4.5 cm snow voxels, the screen = the frozen frame (the wall of green cubes) + REC stopped + the crack; a broken block branch, needle cubes, snow crumbs, falling micro-cubes; the lonely banner slides in. | one lonely ting |
| 8 TURN | 20.32–24.56 | Grey freeze (CSS filter) + "Ne dozvoli da ti / se ovo desi." (DOM), the logo on "Koristi", "Chairo" on "Čero". | v05 "Ne dozvoli da ti se ovo desi. Koristi Čero." |
| 9 HOW 1 | 24.56–29.20 | Colour whips back: the client's phone (DOM, the real app booking: Kod koga ćeš? → Kenan → Fade + brada → Pet 4. + 17:30 → Zakaži → Zakazano) over the blocky Christmas tree out of focus (cube-light bokeh). | v06 "Klijenti sami zakažu termin u aplikaciji." |
| 10 HOW 2 | 29.20–34.05 | The barber's phone: Raspored "Petak, 4. decembar" fills, silent bell, over the lit block piste out of focus. | v07 "Termin ti odmah sjedne u raspored. Bez ijedne poruke." |
| 11 REPLAY | 34.05–37.41 | REC ● 00:00 again: a clean run in the same blocky world past the tree and the arch, a hockey stop, a spray of snow cubes at the lens + white haze. | v08 "A ti skijaš na miru." · groove back, spray |
| 12 CTA | 37.41–44.50 | The end card (unchanged): logo, "Chairo", "Pošalji mi u DM:", ODMOR typed, "Šaljem ti besplatan link.", chairo.app. | v09 "Pošalji mi u DM riječ odmor, i šaljem ti besplatan link za Čero." |

**Notes**
- Cue names (v2): `c.m_r1 m_l1 m_straight m_medo` (from `config.meme.words`: 0.1 / 1.9 / 2.8 / 5.0 s in the clip, checked by
  50 ms RMS), `c.crash = meme0 + 5.22`; the jump is derived in slope3d.js (wedge `JA − 0.2 … JA`, `JA = m_straight + 0.6`, air 0.9 s).
- Chairo appears only at ~23 s: the story needs the crash first (same trade-off as Njujork).
- Banner names/texts are invented client messages; all Chairo UI copy is the real app text.
