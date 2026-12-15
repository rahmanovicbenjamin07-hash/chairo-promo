# Bolestan sam: review log (2026-12-14, overnight)

Current: `video/Bolestan sam v5.mp4` (= `renders/v5-final.mp4`, 33.4 s; see v5 below). Before that: v3, 38.1 s. v1 was looked at on contact sheets and retold by a fresh reader who saw only pictures; the faults went into v2. v3 moves the last camera position, so the boss and Emir stand in the middle and Sara is not half in the picture.

- Check: 0 errors. Looked at: the whole film at 3 frames a second, no clipping found.
- App buttons: 10 moments looked at, no bubble is covered. In v2 the right half of Emir was under the like and comment buttons in the last scene; v3 moves him left.
- Rendering is slow (about 20 to 30 minutes) because of the black ink outline.

## Weakest point
The story needs the viewer to notice that both men called in sick; the split screen at the start carries that.

## Not checked
- Nobody has listened to the sound. Only the levels were measured (about -14 LUFS, true peak under -1 dBTP).
- The voices are free stand-ins (edge-tts). With the real voices the times move, and the film has to be built and looked at again.

Sound check (2026-12-14): local speech-to-text on the final mix understood 17 of 18 lines; nobody has listened to it.

## v4 (2026-12-14): pauses tightened, 38.1 → 34.4 s
Owner: "this video is good, I like the story; make it a bit faster, some pauses are unnecessary." Only silence was cut. Lines, voices, speech speed, story and music are the same as v3.

| pause | v3 | v4 |
|---|---|---|
| after "Novi termin", before "Znam" | 1.60 | 0.97 |
| after the partition rolls away, before "Bolestan si?" | 1.45 | 0.88 (kept on purpose: the stare) |
| "Ni ja vas, šefe" → the office | 1.30 | 0.90 |
| before "Šta to zuji?" / "A šta to kod vas puše?" / "Ljudi…" | 0.60 / 0.55 / 0.55 | 0.38 / 0.36 / 0.35 |
| before "Ja tebe nisam vidio" | 0.55 | 0.30 |
| answers in the phone call and the last scene | 0.20–0.40 | 0.12–0.26 |
| last look before the end card | 0.95 | 0.76 |

The app opens 0.2 s sooner and "Zakazano" stays 0.24 s shorter; the barber sneaks off earlier. End card unchanged (2.3 s).
Checked: 90 stills around every changed cut. `npm run check`: 0 errors. Nobody has listened to the mix.

## v5 (2026-12-14): the real voices, 33.4 s
Owner liked v4 and generated the 4 takes: Ivan = Emir, Davor = the boss, Dominik = Tarik, Sara = the colleague (`assets/vo-takes/raw/b1-b4`, cut by `tools/split-takes.mjs`). Same short pauses as v4. Tempo 1.12; "Šefe, bolestan sam…" 1.2, "Temperatura…" 1.18, the one-word jokes 1.0. "deset" (s6) has a hand-set end (2.33), because the automatic trim cut its last t.
Checked: 58 stills at every line and cut, `npm run check` 0 errors, speech-to-text on every take and on the mix. Nobody has listened to it.
The music track is shared with `bivsa/`.
