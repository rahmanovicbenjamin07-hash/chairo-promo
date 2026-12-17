# I ti si se oslobodio · SPEC

- **Script:** `NARACIJA.md` (approved 2026-12-17, 16 lines). Feature: Lista čekanja. 1080×1920, 30 fps, 34.5 s.
- **Engine:** jesi-otvoren / dolazim-27 (`lib/engine2d.js`, `lib/people2d.js`). Lines, cues, sfx and picture: `episodes/oslobodio.js`. Phones, app screens, pushes and outro: `lib/film.js`. App copy and voices: `config.js`.
- **Sets:** `cafe` (two-shot, table push, the secret booking on the table phone, Ajla's close-up, Ajla leaving), `mon` (Monday, his kitchen: the memory), `shop` (Wednesday 17:42, then Friday 15:30).
- **Memory look (r3):** ripple dissolve `#ripF` + haze `#dreamC` + blurred edges `#dreamB` (index.html, driven in `lib/film.js`), half-length `RIP` in the episode.
- **Secret booking (r3):** cues `cr1, tapP, turn, snap1, cr2, lean, snap2, cr3, miss, tapZ, done`; the hand path `K` in `poseCafe`; the phone lies at `PH1`. Two taps, as in the app: the push opens the time step, then Zakaži.
- **Sound:** free edge-tts stand-ins; funk bed with a dead stop from the Zakaži tap to "PREKIDAMO!", a second short stop before "Petkom", and only the bass from the second snap-back to the Zakaži tap.
