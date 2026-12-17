# Build 1 → build 2 (2026-12-17)

## Done
- Scaffold from **jesi-otvoren** (newest copy of the evo/dolazim engine: tighter punctuation in bubbles, `B.fx` = bubble over the speaker's head, `sh.views` = clipped panels for slides, the glass outro) + `lib/handphone.js`, `lib/chairo-app.js`, app fonts and icons from vrati-reket.
- `config.js`, `episodes/matura.js` **Part 1** (22 lines, 3 music stops, all cues, sfx). `node tools/build.mjs` runs: 42.13 s, mix −14 LUFS; WAV true peak is +0.5 dBTP (final.mjs limits it). `node tools/lines.mjs cues` prints times.
- `lib/people2d.js`: exports HAIR/HAIRB/TOP/LONG, new `L.faceAdd` (moves with the face) and `L.headTop` (moves with the head).
- `lib/cast/cast.js`: all looks, 11 classmates, `CAST.stripe(id, 0..1)`, `CAST.cap(id, 0..1)`; moods laugh/joy/warm/calm/cool/terrified/nervous. Checked on one still of `test/cast.html`: the stripe reads clearly with a real notch at the crown. The stripe edges now appear only with the stripe and the scalp is warmer; re-checked in `snaps/stripe.png`.

## Not done
Part 2 of the episode (`Z.picture`), `lib/film.js` (does not exist yet; take the timeline boilerplate + outro block from jesi-otvoren/lib/film.js), `index.html` (still jesi-otvoren's: title, rigs, scripts `jesi.js`/`screens.js`, outro tops), app screens, check, render, contact sheet. Delete `test/` before delivery.

## Staging plan (my decisions, nothing here is built)
One seat axis for the whole film: **client at x 0, Kenan at x +125**, feet y 640, so garage, room and shop line up.
1. Shop: door x −330, Haris −90, chair 0, Kenan +125. Frame 0 k≈2.5 on Mirza + Haris; at `pan` glide to Kenan; `hsit` Haris drops into the chair, push in.
2. Jump to 2016: a roller door with a big "2016" comes down over the shop (`rollDn`), rolls up (`rollUp`) on the garage. Suit on a hanger at x −150. Stripe grows `bz`→`bzEnd`, the clipper follows its top edge; clump to the knee at `clump`.
3. Matura: 6 + 6, spacing ~84, k≈1.9, Mirza centre of the back row (`m18(id,{suit:1,cap:1})`, stripe 1). One soft flash, then poses freeze inside a white print "MATURA 2016".
4. Garage from inside, door shut, two shoes in the gap, three `knocks`, `lift` opens on Mirza (`m18b`), `msit` he sits on the tyres.
5. `ride`: three places slide past; three ages of Mirza/Kenan/seat, each clipped at the passing wall edge, so never two copies. The last panel = the shop framing.
6. `swap`: Kenan snaps the cape up over the client; when it lands Haris is in the chair (back to now).
7. App, Kenan: HandPhone centred ~(540, 1060), scale ~1.45, both heads above it. Icon → splash → Ponuda › Posebni klijenti → Dodaj klijenta → sheet → row. chairo-app.js already has icon, splash, list and `.sh/.tb/.bt` styles; it needs the "Novi posebni klijent" sheet and the perk row.
8. App, Mirza in the café: phone ~1.3, head above it. Screens 1/3 → 2/3 → 3/3 → Zakazano. Slides at `cafe` and `shop2`: set and phone ride on the same edge.
9. `bz2` clipper by Haris's head, `money` hand with 10 + 5 KM from under the cape, glass outro at `cta`.

## App facts read from the worktree
- Sheet: label "Posebna cijena", title "Novi posebni klijent", field "Klijent", placeholder "@korisničko ime ili email", tabs Besplatno / % popusta, "Kod koga" Cijeli salon / Određeni frizeri, note "Klijent vidi ovu cijenu kad zakazuje. Već zakazani termini je dobiju ako je niža.", buttons Odustani / Sačuvaj.
- **Besplatno and Cijeli salon are already selected when the sheet opens** (`useState("free")`), so the tap on "Besplatno" changes nothing in the real app. Show the touch + white sweep, not a false state change.
- Step 3 title: "Kenan mi radi / šišanje, / utorak u 17:00". Pill "Drugi datum", links "Dodaj osobu", "Dodaj napomenu za salon", button "Zakaži · Besplatno". Done screen strings: "Zakazano", "Vidimo se", "Dodaj u kalendar". The 2/3 screen was not looked at: read booking-flow-modal.tsx.

## Open
- l3 (see REVIEW.md). Length 42.1 s against ~40 s.
- Sounds were measured, never heard. No processes left running.
