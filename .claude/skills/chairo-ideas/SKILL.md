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
| 1 | Refs + 3 writers | 1 research subagent (sonnet, web), then 3 writers **in parallel**, **model: opus** | `refs.md`, `pitches-a/b/c.md` → `pitches.md` |
| 2 | Council | 4 subagents **in parallel** (cynic + meme admin: **opus**; motion + barber: sonnet) | `council-<lens>.md` |
| 3 | Pick | you | `scores.md` |
| 4 | Cards | you (or 1 sonnet subagent) | `cards.json`, `frames/<slug>.jpg` |
| 5 | Commit | you | `git commit` + `git push` |

### 0. Digest (`context.md`, at most ~60 lines)
Read once, summarise for the subagents:
- `.claude/video/memory.md`: **Proven winners** (films with real views; read their scripts), **Never do**, **Keep doing**, the **Chairo** app truth (real screens, real copy,
  names, prices, CTA) and the **Video log**.
- `_template/README.md` §5 House rules and §6 App truth.
- `ideas/log.md`: every PICKED / DROPPED card and drop reasons. Picked = more like this; dropped = avoid.
- Existing films: list the root folders with a `SPEC.md` and grab each GOAL / ONE SELLING POINT line
  (`grep -A2 -m1 GOAL */SPEC.md`), so nothing repeats an existing film.

### 1. Refs + three writers (changed 2026-12-02 after the owner rejected two rounds as "NPC slop")
- Research (sonnet, web): ~20 current viral short-form references (Balkan TikTok humour, barber content, pattern-break
  techniques) + 10 transferable mechanisms → `refs.md`. Treat its slang as unverified.
- Three opus writers in parallel, 5 ideas each, each with its own persona: **A** Bosnian meme-page writer (deadpan,
  hyper-local, quotable), **B** absurdist (scale jumps, objects with opinions, genre whiplash, played straight),
  **C** out-of-pocket (a first line nobody expects from an ad; music hits carry it). They read only `context.md` + `refs.md`.
- Every idea: HOOK (0–1.5 s) → REWARD → RE-HOOK → REWARD → FRIZER CTA, a **shot list with seconds** where something
  changes every 1–2 s (named camera move / new angle / character action), the exact Bosnian lines with ★ on the quotable
  one, the app only as a casual part of the joke (real features), and a cynic self-check (rewrite if the end is guessable).
  The premise must GROW OUT OF the barber's real day and the app's real job, so the app fits without forcing (round 6,
  2026-12-04: genre movies — time loop, zombies, submarine, prison break — were "not related… hard to implement the app";
  all dropped). Don't bolt the app onto a movie genre. Every hook is followed by a REWARD (a funny scene); the re-hook
  sits mid-video; the last reward can be a funny Chairo promo moment itself (the app as the punchline is OK when it's funny).
- `context.md` carries a BANNED list of clichés and formats already used (see memory.md Never do); keep it growing.

### 2. Council (4 in parallel)
Each reads `context.md` + `pitches.md` and scores every pitch 1–10:
- **cynic** (opus): predicts the ending from title + hook *before* reading on; right guess = 1–3. Quotes NPC lines
  (ad voice, polite narrator, translated English). Picks the strongest version of duplicated premises.
- **meme** (opus): a Bosnian meme-page admin. Repost y/n, the ONE line that ends up in comments (none → ≤4), rewrites bad
  Bosnian, checks slang.
- **motion** (sonnet): pace (gaps > 2 s with nothing changing) + buildability in 1–2 days; VETO invented features.
- **barber** (sonnet): a 26-year-old Sarajevo barber. Group chat y/n; does it make barbers look cool, not needy or bad at cutting?

Strip each pitch's "why nobody sees it coming" line before the cynic reads it (it gives the twist away).
TEST MODE: only **cynic** and **motion**.

### 3. Pick
Total the scores, drop vetoed pitches, merge duplicates as the council advises, take the top N (N = cards wanted) **but keep them different**:
no two cards on the same premise or the same format (the same feature is OK now that the app is a side detail). Write `scores.md` (table + one line per pick).

### 4. Cards
For each pick:
- `slug`: short kebab-case, usually Bosnian (`otkazivanje`, `zadnji-termin`), not an existing folder.
- `title`, `pitch`, `hook` (the first line on screen / VO, Bosnian).
- `script`: 5 beats (hook, reward, re-hook, reward, CTA) with the actual lines and ★ on the quotable one.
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
Outside the bot (owner, 2026-12-04): first one message listing EVERY card with its theme and a short description, then
the picker as AskUserQuestion with 2 questions (tabs) of 3 multi-select options each, so all 6 cards are pickable.

## Rules
- All on-screen and VO copy is Bosnian. Only real UI copy, names, prices and dates (memory.md, app truth).
- B-roll is made by the owner: don't plan ideas that need footage you don't have unless the card says so.
- Don't start building videos. Building starts only when the owner picks a card.
