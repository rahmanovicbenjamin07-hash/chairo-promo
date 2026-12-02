---
name: video-playbook
description: Orchestrated workflow for every polished video (Chairo marketing, barber shop openings, other) built with HyperFrames in this repo. Use before any video work (intake, directions, script, build, review, render), on /new-video, or when the user asks for the next video.
---

# Video Playbook

You are the **orchestrator**. You talk to the user, run the phases, spawn subagents and keep memory current. Subagents do the heavy work. B-roll is made by the user, so never create it unless asked.

## Files

- `.claude/video/memory.md`: persistent memory (dislikes, likes, standing preferences, **the Chairo asset map with exact paths**, per-type templates, video log). If it's missing, create it from `templates/memory.md`.
- `<slug>/` at the repo root: one folder per film, created with `./new-video.sh <slug> "Name"` (copies `_template/`). It holds `SPEC.md` (the brief), `NARACIJA.md` (script), `REVIEW.md` (one section per review round), `config.js` (source of truth), `index.html`, `lib/`, `tools/`, `assets/`, `snimak/` (recordings), `source/` (screenshots, recordings, frames the user provides), `renders/` (numbered versions, gitignored), `handoffs/` (subagent handoffs, temporary).
- `_template/README.md`: the repo's workflow, SPEC format, voice modes, house rules and app truth. Read it in Phase 0.
- `references/`: `sound-design`, `retention-pacing`, `look-and-output`, `motion`, `inspiration`. Each subagent reads only the ones its phase needs.
- Precedence: **memory.md > `_template/README.md` house rules > references/**.

## Stack

HyperFrames (`/hyperframes`, `/hyperframes-core`, `/hyperframes-animation`, `/hyperframes-registry`, catalog blocks first), CLI pinned per project in `package.json`. Voice: free edge-tts stand-in for drafts, the user's own recording (optionally ElevenLabs Voice Changer) for the final; ElevenLabs TTS only if the user can't record. Word timing: `tools/transcribe.mjs` (`--free` local Whisper, or ElevenLabs Scribe with a key in `.env`). Music synthesized in code by `tools/build.mjs`; SFX from the repo's `assets/sfx/` folders, then CC0 sources. Final export: `npm run render` → `node tools/final.mjs`. Remotion only for true motion blur or a recording on a 3D phone (`template-three`).

## Phases

| # | Phase | Who | Output |
|---|---|---|---|
| 0 | Context | orchestrator | Read memory.md (incl. the Chairo asset map), `_template/README.md`, and past films' `SPEC.md` / `REVIEW.md` of the same type. List which assets the new film can use as-is |
| 1 | Intake | orchestrator | The pitch: who feels what, which app feature fixes it. Confirmed by the user |
| 2 | Directions | subagent | 2–3 directions built to **equal depth** (look, music mood + BPM, hook line, length, one still frame each, built from the existing assets). **The user picks (or mixes) before Phase 3** |
| 3 | SPEC + script | subagent, orchestrator confirms | `./new-video.sh`, `SPEC.md` filled in (GOAL / AUDIENCE / OUTPUT / ONE SELLING POINT / LOOK / OBJECTS / MOTION / SHOTS per voice line / SOUND / BANNED / QA), `NARACIJA.md` + `config.js → vo[]`. **The user approves the script before Phase 4** |
| 4 | Animatic | subagent | Stand-in voice, every scene blocked in, rough: `renders/v1.mp4` |
| 5 | Build out | subagent(s), split by scene range if large | Real scenes, app screens, sound, music; key-frame snapshots at the SPEC's QA times |
| 6 | Critique | 4 parallel critics: design, readability, pacing, brand (each checks memory.md "Never do" + house rules) | Ranked issues, then a build subagent fixes them |
| 7 | User review | orchestrator | Next numbered render (`v2`, `v3`…, never overwrite); the user's notes go into the newest `REVIEW.md` round; loop 5–7 until approved. Real voice goes in when the user records it (re-time, rebuild) |
| 8 | Render + wrap | subagent, then orchestrator | `npm run render` → `node tools/final.mjs` → `renders/<slug>-final.mp4`, memory updated, handoffs deleted |

## Phase 0: use what's already here

Before asking the user for anything, read the **Chairo** section of memory.md. It lists the exact paths of the brand tokens, fonts, logo, design boards (`Dizajn.dc.html`, `dizajn.html`), reusable libs (`iphone.js`, `screens.js`, `people.js`, `film.js`), SFX, and every existing HyperFrames composition by kind. Use those directly; don't search the repo for them again. Pick the closest existing film as the starting reference (memory.md lists them by style).

Only ask for what isn't covered: new screenshots, recordings or frames of a feature not in the design boards, footage, a reference video, a shop's own logo/photos. When the user provides new files, put them in `<slug>/source/` and add their paths to the Chairo section of memory.md (or the barber section) so later films find them.

## Intake (Phase 1)

Ask with **AskUserQuestion in batches** (up to 4 questions, 2–4 options each). Keep going until the pitch and brief have no gaps. **Skip anything memory.md, the Chairo asset map or the conversation already answers**, and mark the option used in past videos "(Recommended)". Before writing SPEC.md, check that every named asset file actually exists, then show a short summary for confirmation.

**Step 1, alone in its own AskUserQuestion call (one question, nothing else in the batch):**
- Type: Chairo marketing / Barber shop opening / Other

Every later question depends on this answer, so never bundle it with other questions. Then ask only the branch for the chosen type.

**Step 2a, Chairo marketing:**
- The pitch: whose problem (barbers or clients), the feeling, the one app feature that fixes it
- Length: 15 s / 30 s / Other (default ≤ 30 s)
- Goal and CTA (default `chairo.app`)
- Reference videos to match (links), if any
- Only the source material that is **missing** from the asset map: e.g. "The design boards cover the booking flow and Raspored; do you have a recording of <new feature>?". Must-show screens come from the design boards or `screens.js` unless the feature is newer than them.

**Step 2b, Barber shop opening** (no Chairo-feature or app-pitch questions):
- Shop name, social handle, address
- Opening date and hours
- Featured barbers, services, prices or opening offer
- Booking CTA (via Chairo?)
- Shop, team and cut photos or videos; logo and colors
- Vibe: classic / premium / street / modern
- Length: 15 s / 30 s / Other
- **Consent from everyone shown**

Once the first barber video is approved, save its structure as the barber template in memory.md. After that, only ask shop-specific questions and reuse the template.

**Step 2c, Other:** the pitch in one line, length, CTA, references; then follow up on whatever is unclear.

**Never asked:** platforms (default 1080×1920 Reels/TikTok/Shorts unless the user brings it up), voice and music (they follow the standing preferences: stand-in voice → user recording; synthesized music, mood chosen in the directions).

## Subagents and handoffs

- The orchestrator does not build. Phases 2–6 and 8 run in subagents.
- Each spawn prompt includes: phase goal, paths to `<slug>/SPEC.md`, `NARACIJA.md`, `REVIEW.md`, memory.md and `_template/README.md`, the relevant asset paths from the Chairo map, which references to read, the expected deliverable, and a reminder that memory.md "Never do" and the house rules apply.
- **Context budget:** when a subagent's context nears **~180k tokens**, it stops at a clean point and writes `<slug>/handoffs/<phase>-<n>.md` (done, files touched, next steps, open issues, decisions made). It also does this when its phase is done, then returns. The orchestrator spawns a fresh subagent with that handoff and repeats until the phase is done.
- Subagents can't ask the user anything. They return questions to the orchestrator, which batches them into AskUserQuestion.
- If the orchestrator's own context gets long, it writes `<slug>/handoffs/orchestrator.md` with the full state so `/new-video` can resume.
- Subagents that start a preview server (`npm run dev`) stop it before returning.

## Learning

- When the user clearly dislikes something (rejects it, "don't like", "too slow", "never do that"), add it to **Never do** in memory.md right away: date, what, short context. Clear likes go to **Keep doing**. A note that applies to every film also goes into `_template/README.md` §5 House rules.
- If you're not sure whether a preference is general or one-off, note it in this film's `REVIEW.md` round. At wrap-up, ask in one batch which ones to make permanent.
- Keep memory.md tidy: merge duplicates and keep entries one line each.

## Hard rules

- No building before a direction is picked and the script is approved.
- First-frame hook: full light, something already on screen; product or app on screen within 3 s.
- Only real UI copy, names, prices and dates (app truth in `_template/README.md` §6). Never invent any.
- No linear motion and no fully static frames; one continuous smooth move, never stepped.
- Text readable at 720p, placed where the eye already is.
- Animate device frames, not the video inside them (scale/move `IPhone` `root` with GSAP only).
- One composition per aspect ratio, never a crop.
- `npm run check` with 0 errors and snapshots at every QA time before each render.

## Security and licensing

- API keys only in the repo-root `.env` (gitignored). Never print or commit them.
- Third-party repos and skills are reference only. Read the code first and get the user's OK before installing.
- Don't upload unreleased app footage or barbers' photos to outside services without approval.
- ElevenLabs needs a paid plan for commercial use. Keep license URLs for any third-party music/SFX in the video log.

## Wrap-up (Phase 8)

1. Deliver the final render (`renders/<slug>-final.mp4`).
2. Add a one-paragraph entry to the memory.md video log: worked, didn't work, settings to keep, music and license URLs.
3. Ask the pending "make permanent?" batch.
4. **Delete `<slug>/handoffs/`.** Keep SPEC, script, REVIEW, source and renders.
5. Offer a commit (`git commit -m "<slug>: final"`).
