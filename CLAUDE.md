# Chairo promo videos

Short HyperFrames promo films for Chairo (barber booking app, Bosnian market). Each film is its own folder at the repo root. Older projects are described in `HANDOFF.md`.

## Video work
For any video task, use /new-video or load the `video-playbook` skill first and follow it as orchestrator. Memory lives in `.claude/video/memory.md`.

New films: `./new-video.sh <slug> "Name"` (copies `_template/`), then follow `_template/README.md` (workflow, SPEC format, voice modes, house rules, app truth). Precedence: `.claude/video/memory.md` > `_template/README.md` > the skill's `references/`.

Use these assets directly (full map in the Chairo section of `.claude/video/memory.md`):
- **Brand tokens:** `_template/config.js` → `colors` and `window.CHAIRO.colors` (ink `#141414`, deep `#0b0b0b`, cream `#F2EFE6`, accent `#515151`).
- **Fonts:** `_template/assets/fonts/` (Plus Jakarta Sans 400–800, Inter 400–700, latin + latin-ext woff2).
- **Logo + end CTA:** `_template/lib/cta.js` (chair paths, viewBox `232 262 560 500`; the comment/DM FRIZER CTA + logo-draw brand close, `cta: { mode }` in config.js, README §4b; shared CTA voice in `_template/assets/vo/cta/`).
- **Design / frames:** `Dizajn.dc.html` (tokenised board) and `dizajn.html` (same, tokens baked in; client + salon screens, portraits). Prototype: `chairo-307.html`. New user-supplied screenshots/recordings/frames go in `<slug>/source/`; add their paths to memory.md.
- **Reusable code:** `_template/lib/` (`iphone.js`, `screens.js`, `people.js`, `film.js`, `cta.js`), `_template/tools/` (`build.mjs`, `transcribe.mjs`, `tts.py`, `voice-change.mjs`, `final.mjs`), SFX in `_template/assets/sfx/`.
- **Proven winners (start here for ideas, scripts and craft):** `platio-na-maturi/` (strongest, 220k), `ubaci-malog/`, `kod-njenih/`, `kod-drugarice/`, `nije-termin/`, `vrati-reket/` ep1–2. Results and what they share: top of `.claude/video/memory.md`.
- **Other compositions:** `_template/`, `kako-radi/` (per-shop explainer). Older films were removed; they are in git history.
- **Flat street / "you built Chairo" format:** `_template-ulica/` (start with `./new-ulica.sh <slug> "Name"`), style bible `_template-ulica/STYLE.md`; source film `napravio-si-chairo/`.

Secrets only in the repo-root `.env` (gitignored). Audio/video are in Git LFS (`git lfs pull`).

## Idea rounds
For "the daily ideas" or `/ideas`, load the `chairo-ideas` skill. Cards and council notes live in `ideas/<date>/`;
`ideas/log.md` records which cards the owner picked or dropped (and why), so later rounds learn from it.
