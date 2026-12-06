# Chairo "ulica" template (flat street, "…upravo si napravio Chairo")

A starter for films in the style of `napravio-si-chairo/`. **Read `STYLE.md` first**: it is the style bible (format, look,
camera, captions, the measured opening, phone, pacing, sound, voice, script rules, QA, the owner's corrections).
For the general workflow (pitch → directions → SPEC → script approval → animatic → review rounds), the SPEC format, the
voice modes in depth and app truth, see `_template/README.md` at the repo root (§1, §3, §4, §6). Where the two disagree, STYLE.md wins.

```
./new-ulica.sh frizura-x "Frizura X"      # from the repo root: copies this folder, renames it
cd frizura-x && npm run build && npm run check
```

It ships a 4-line example story (shop builds → one client → the "Termin uskoro" push → "upravo si napravio Chairo" → end card)
so every part works before you replace it.

## Making a new film

1. Script: write `NARACIJA.md` and `config.js vo[]` (short lines, natural speed, ends on "Chairo"). ⏸ owner approves the script.
2. Story data in `config.js`: the STORY cues (block 2+, every cue from a word: `L.w(id, "word")`), `sfx`, `bar` (icons + states),
   `cast` + `capes`, copy (`sign`, `prices`, `app`, `push`, `notebook`).
3. Story code in `lib/film.js` → **BEATS**, with the verbs of `lib/kit.js` (`K.cam`, `K.whip`, `K.toChair`, `K.walk`, `K.sit`,
   `K.boil`, `K.phone()`, …). New props in `lib/world.js`; new camera places next to `SH` in `lib/kit.js`.
4. `npm run build` → `npm run check` (0 errors) → snapshots → `npm run render -- -o renders/v1.mp4` → `npm run final`.
5. Voice: stand-in first; then fill `snimak/tts/PROMPTS.md` for the owner, split his take with `node tools/split-take.mjs snimak/tts/full.mp3`,
   swap `config.voice` to the recording line (STYLE.md §9).

## Commands
```
npm run build        voice + timing + audio (after every config.js change)
npm run check        lint + layout + contrast + motion checks (0 errors before any render)
npm run dev          Studio preview (stop it after: npx hyperframes preview --stop)
npx --yes hyperframes@0.9.94 snapshot --at 3.2,5.0     stills for QA
npm run render -- -o renders/vN.mp4                    numbered render, never overwrite
npm run final        exact mix on the newest render + loudness
node tools/split-take.mjs snimak/tts/full.mp3          the owner's one-take → one file per line
```
