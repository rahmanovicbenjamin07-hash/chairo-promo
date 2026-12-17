# I ti si se oslobodio · review log

## Round 1 · 2026-12-17 · renders/v1.mp4 (+ v1-tg.mp4)

**Built:** the approved script, all 16 lines in order and word for word. Free edge-tts voices only (Goran, Gabrijela, Srećko −14 Hz).

| time | shot |
|---|---|
| 0:00–0:01.5 | café two-shot, he lowers his cup; the push buzzes, the spoon rattles |
| 0:01.5–0:03.3 | camera down onto the phone: Oslobodio se termin |
| 0:03.3–0:05.8 | Tarik: her, phone, her, phone; the wrong nod; one finger on the phone |
| 0:05.8–0:09.0 | Monday: sve zauzeto → Obavijesti me ako se oslobodi → Na listi čekanja |
| 0:09.0–0:11.7 | the phone slides off the table into his hand; she leans in |
| 0:11.7–0:13.3 | over his shoulder: Zakaži · 15 KM → Zakazano, music stops |
| 0:13.3–0:21.6 | the two of them; her close-up; she leaves in her coat |
| 0:21.6–0:25.4 | Brko Barber, the same minute: Termin otkazan, then Novi termin on top |
| 0:25.4–0:29.8 | Friday 15:30: chair spin, cape off, cape shake |
| 0:29.8–0:33.0 | glass outro |

**Measured:** 33.03 s · −14.0 LUFS · true peak −1.7 dBTP · LRA 2.5 LU (v1-tg the same) · `check` 0 errors, 1 warning · no stretch over 0.3 s under −40 dB.
Line starts: a1 0.10 · a2 1.80 · a3 3.44 · t1 5.87 · a4 9.10 · a5 10.54 · t2 12.02 · a6 13.44 · t3 14.73 · a7 17.14 · a8 19.37 · k1 21.78 · k2 25.88 · t4 26.58 · k3 27.63 · cta 29.67.
Music: out 12.68 → 20.29 and 27.35 → 27.63; bass only 10.44 → 12.68.

**Known flaws:** the cape goes from Tarik to Kenan's hands in one frame (0:26.7); Tarik's seated hands are hidden by the chair seat after that;
the clock is partly behind Kenan's bubbles in the shop.

**Whisper large-v3 (local, free), each line padded:** exact for a1, a2, a3, a5, t2, a6, t3, a7, t4 (punctuation aside) and k2. Differences:
- t1: "Kjenan. Pitak. Od ponediljka čekam da neko otkaže." (listen to this one)
- a4: "nikad" for "ni kad" · a8: "Eta" for "Eto" · k1: "odkazao" · k3: "raskidili svadbe" for "raskidi ili svadbe" · cta: "friziru" for "frizeru"

**Not in the script, or different from it:**
- The film is 33.0 s (script estimate 32.3 s).
- Monday has a wall calendar "PONEDJELJAK 14" to mark the day.
- The second sentence of line 12 has its own bubble; Kenan raises the running mašinica into view on it.
- Dialogue bubbles write "Petak u 3"; the voice says "u tri".

**SFX:** all from the repo. `assets/sfx/ajla-dull.wav` = her own takes a3 + a2, low-passed, under shot 4.

**Tool changes (this folder only):** `tools/tts.py` retries when the free service returns no audio; `tools/build.mjs` has `music.edit.bass`;
`lib/engine2d.js` keeps bubbles inside the 104 px side margins; `lib/screens.js` sets "u petak u 15:00." on one line.

**Not verified:**
- Nothing was heard: voices, acting, mix balance, the dead stop and the dull voice are measured only.
- App screens were compared with the screenshots by eye, not pixel by pixel. The confirmation screen comes from the existing `lib/screens.js`, not checked against a new screenshot.
- Stills were checked every 0.5 s and one frame either side of the cuts, not every frame.

**Weakest shot:** 0:21.6–0:25.4, the shop. After the push Kenan's client is out of frame, so "usred šišanja" rests on the first second. Runner-up: 0:27.6–0:29.8, where only the cape and the faces move.

**Edit points:** lines, gaps and cues at the top of `episodes/oslobodio.js`; framings in `SH`; phone sizes in `steady(…)` and `PW` / `s` (`lib/film.js`, `episodes/oslobodio.js`); push texts in `config.js` `push` / `kenPush`.

## Round 2 · 2026-12-17 · renders/v2.mp4 (+ v2-tg.mp4)

Fix round on 12 notes. Lines, order, voices, music, cues and `timing.js` unchanged (the sound in v2.mp4 is bit-identical to v1).

| # | fix | look at |
|---|---|---|
| 1 | Café arms: both have their elbows on the table in front of themselves, hands by their own cup; nobody crosses the middle. Cups moved a little | 0:00–0:05.5, 0:09–0:11.7 |
| 2 | Tarik's arms: one long sweater sleeve from shoulder through elbow to cuff, a hand with fingers; the same for the phone arm | 0:09.1–0:11.7, 0:13.4–0:21.5 |
| 3 | Phone on the table about half the size, turned 5°, with an edge and a contact shadow; the camera goes closer (card as wide as in v1) | 0:00–0:05.7, 0:09.1 |
| 4 | Tap: the dot lands 0:12.4, lifts at 0:12.70, Zakazano shows at 0:12.73 | 0:12.4–0:12.8 |
| 5 | Coat: it hangs on her chair from frame 0; she gets up in the red top, takes it, swings it round and wears it over her shoulders (no scarf) | 0:19.2–0:20.1 |
| 6 | Shop phone: small, on a stand on a counter close to the lens, next to a comb jar; the camera moves in; half the client + the cape stay in frame | 0:21.6–0:25.4 |
| 7 | The clock hangs left over the mirror; no bubble touches it | 0:21.6–0:29.7 |
| 8 | Mirror into a jar on a side cabinet (0:26.2–0:26.5), then the cape comes off in one sweep (0:26.7–0:27.1) | 0:26.2–0:27.1 |
| 9 | Seat under him, thighs and knees in front, hands on his thighs | 0:26.9–0:29.8 |
| 10 | Headrest narrower than his head; new cut `curlfade`: his own curls on top, both sides fading to skin | 0:25.5–0:29.8 |
| 11 | "sada" on every push | 0:01.5, 0:22, 0:23 |
| 12 | Zakazano rebuilt from `booking-flow-modal.tsx` + `booking-summary-card.tsx` + `date-tile.tsx`: date tile and time range first ("Petak, 18. decembar · za 2 dana"), then Kenan, then Plaćanje and Gdje; Inter font | 0:12.7–0:13.3 |

**Measured:** 33.03 s · −14.0 LUFS · true peak −1.7 dBTP (v2-tg: −2.0) · `check` 0 errors, 2 warnings (negative z-index on the sweep, dead_stretch) · no one-frame outliers.

**Also changed because of the fixes:** held phones in the café are a bit smaller (same phone as on the table); the last drag uses his other hand;
his cup stands behind the phone's path; the shop push now pans less and zooms the room less; a side cabinet in the shop.

**Known flaws:** in the close part of the shop push the clock is partly cut by the left frame edge and the phone stand is below the frame;
the Monday tap dot (0:07.7) still overlaps the label change for a few frames, as in v1 (not in the notes).

**Not verified:** nothing was heard. The Zakazano screen was compared with the code, not with a screenshot of the running app;
"Gdje" shows the salon name (the app's fallback) because no address is known.

**Edit points:** arms: `limb(…)` in `lib/engine2d.js`, elbows and hands in `poseCafe`; table phone `PH0` / `PW` / `PROT`; coat keys `K` in `poseCafe`;
shop phone `KPH`; clock `CLK`; cape sweep in `poseShop`.

## Round 3 · 2026-12-17 · renders/v3.mp4 (+ v3-tg.mp4)

The owner's notes on v2. Lines 1–9 and 12–16 keep their text and takes.

| item | built | look at |
|---|---|---|
| A | Monday is a memory: ripple dissolve in and out (0.4 s each), warm faded haze, blurred edges, slow drift; phone middle and calendar stay readable. The tap dot is gone before "Na listi čekanja" | 0:05.7–0:09.5 |
| B | The secret booking, phone on the table, no full-screen app: she looks at the window → he taps the push (0:10.7) → she turns → arm back to the cup (0:11.2); hand out again → she leans in → arm into his hair (0:12.66); eyes on her, nodding, the finger feels the wood (0:14.34), then Zakaži (0:14.88) → Zakazano, chime, rays, music stops (0:14.95) | 0:09.3–0:15.6 |
| C | She is angry from "Šta si sad uradio?"; he turns the phone towards her with one finger | 0:15.6–0:19.2 |
| D | "Šta, to je frizer?!", "PREKIDAMO!": both hands on the table, the cups jump, music back; coat, out; he looks at the chair, then the phone | 0:19.3–0:23.0 |
| E | From the shop on: as v2, 1.46 s later | 0:23.0–end |

**App check:** a waitlist push opens the booking flow on the time step with barber, service and day set and the first free time on the wheel
(`booking-flow-modal.tsx`), so there are only two taps; the second reach is an attempt, not a step.

**Edit points:** cues in `episodes/oslobodio.js`; hand path `K`, gaze list `G` in `poseCafe`; haze `#dreamC` / `#dreamB` in `index.html`; voice of a7 / a8 in their `vo` lines.

## Round 4 · 2026-12-17 · renders/v5.mp4 (+ v5-tg.mp4); v4 = the same with the REW sign over the bubble and the calendar

The owner's notes on v3, edited directly by the orchestrator.

| note | built | look at |
|---|---|---|
| Drop the dream look if the DJ rewind is used | Haze, blur, ripple and her dulled voice are gone. ◀◀ REW with `assets/sfx/dl/rewind-b.mp3` (Freesound 162493, CC0, from dolazim-27), the music stops under it and returns on Monday; a short ▶▶ back | 0:05.7–0:06.5, 0:09.4–0:09.8 |
| "Šta, FRIZER?!" | New edge-tts take, one-line bubble | 0:19.6 |
| Hair falls endlessly, hand and trimmer shake | Each clipping falls once; two slow strokes, then a still hand | 0:23.4–0:27.2 |
| Three shaking sounds at the end | `flap-short` ×3 removed; Kenan no longer bobs, the cape settles once instead of flapping | 0:29.4–end |

**Edit points:** cues `rew` / `mon` / `ff` / `cafe`, the `#vhs` hook in `lib/film.js`, `hr0–8` and the trimmer path in `poseShop`.

## Round 5 · 2026-12-17 · renders/v6.mp4 (+ v6-tg.mp4)

Owner on v5: line 4 → "Kod Kenana u petak u tri, čekam ga od ponedjeljka."; the rest is OK; generate the voices.
ElevenLabs eleven_v4, one take per line: Sara = Ajla, Martin = Tarik, Ivan = Kenan (16 calls, 661 characters, 0 retries). Picture unchanged, re-timed to the voices.
Takes: `assets/vo-takes/raw/` (+ prompts.json, chars.log); the old stand-ins: `assets/vo-edge-v5/`.
