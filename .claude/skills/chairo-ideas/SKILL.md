---
name: chairo-ideas
description: The daily Chairo marketing idea round. Brainstorm short-form video ideas, have a council of reviewers score them from different angles, and turn the best into idea cards the owner picks from (in Telegram via the bot, or in chat). Use for "/ideas", "the daily ideas", "brainstorm video ideas" or "what should the next videos be".
---

# Chairo idea round

You are the **orchestrator**. You don't brainstorm or judge yourself: subagents do, each with the model
named below. You keep every subagent's input small (the digest, not the whole repo) so the round is cheap.
Output goes to `ideas/<YYYY-MM-DD>/` (add `-2`, `-3` if the folder exists). The prompt says how many
cards are wanted (default 6). **TEST MODE** in the prompt overrides the numbers below.

## Steps

| # | Step | Who | Writes |
|---|---|---|---|
| 0 | Digest | you | `context.md` |
| 1 | Brainstorm | 1 subagent, **model: opus** | `pitches.md` |
| 2 | Council | 4 subagents **in parallel**, **model: sonnet** | `council-<lens>.md` |
| 3 | Pick | you | `scores.md` |
| 4 | Cards | you (or 1 sonnet subagent) | `cards.json`, `frames/<slug>.jpg` |
| 5 | Commit | you | `git commit` + `git push` |

### 0. Digest (`context.md`, at most ~60 lines)
Read once, summarise for the subagents:
- `.claude/video/memory.md`: **Never do**, **Keep doing**, the **Chairo** app truth (real screens, real copy,
  names, prices, CTA) and the **Video log**.
- `_template/README.md` §5 House rules and §6 App truth.
- `ideas/log.md`: every PICKED / DROPPED card and drop reasons. Picked = more like this; dropped = avoid.
- Existing films: list the root folders with a `SPEC.md` and grab each GOAL / ONE SELLING POINT line
  (`grep -A2 -m1 GOAL */SPEC.md`), so nothing repeats an existing film.

### 1. Brainstorm (opus)
Give it only `context.md`. Ask for **15 pitches** (TEST: 5), numbered, each:
`<who feels what> → <which real app feature fixes it> · hook: "<first line, Bosnian>" · format: <reference film>`.
Rules for it: real features only (app truth), about 90 % barber-side (the audience is barbers; client-side features only as the barber's win), at least 5 different
features and 4 different formats (phone-led, flat illustrated, 3D room, paper/beat grid, footage-led,
comment-bait CTA). Nothing from Never do, nothing that repeats an existing film or a dropped card.

### 2. Council (sonnet ×4, in parallel)
Each reads `context.md` + `pitches.md` only and scores **every** pitch 1–10 from its lens, with one line of
reasoning for its top 5 and a **VETO** (with reason) for anything that breaks app truth or Never do:
- **barber**: a Bosnian barber-shop owner. Would I stop, care, and want this in my shop?
- **client**: someone who books haircuts. Would I book through Chairo after this?
- **hook**: retention editor. Does it stop the scroll in 1.5 s? Is the payoff clear by 15 s? Is the Bosnian line natural?
- **build**: producer. Real features only? Buildable from the existing assets, libs and a reference film within a day?

TEST MODE: only **hook** and **build**.

### 3. Pick
Total the scores, drop vetoed pitches, take the top N (N = cards wanted) **but keep them different**:
no two cards on the same feature or the same format. Write `scores.md` (table + one line per pick).

### 4. Cards
For each pick:
- `slug`: short kebab-case, usually Bosnian (`otkazivanje`, `zadnji-termin`), not an existing folder.
- `title`, `pitch`, `hook` (the first line on screen / VO, Bosnian).
- `script`: 3–5 short VO lines, Bosnian, ≤ 30 s spoken.
- `look`: the closest existing film to start from, plus one line on what changes.
- `music`: mood + BPM (energetic is the default, see memory.md).
- `why`: the council's verdict in one line, with the total score.
- `frame`: one still from the **reference film** so the owner sees the look. Use an existing render
  (`ffmpeg -ss <~40 % in> -i <ref>/renders/<latest>.mp4 -frames:v 1 -vf scale=720:-2 frames/<slug>.jpg`) or a
  file in `<ref>/snaps/`. If neither exists, try `npx hyperframes snapshot` in the reference folder; if that
  fails, leave `frame` empty. **Never build a new frame here.** TEST MODE: no frame.

Write all cards to `cards.json` (the same objects as the final report).

### 5. Commit
`git add ideas/ && git commit -m "ideas: <date>" && git push`. Then the final message: 2–3 lines (how many
pitches, what the council liked), then the cards block the bot's prompt describes (or, outside the bot,
the cards as a short list and an AskUserQuestion to pick).

## Rules
- All on-screen and VO copy is Bosnian. Only real UI copy, names, prices and dates (memory.md, app truth).
- B-roll is made by the owner: don't plan ideas that need footage you don't have unless the card says so.
- Don't start building videos. Building starts only when the owner picks a card.
