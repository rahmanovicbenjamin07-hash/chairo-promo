# 2026-12-11 · Five parallel prototypes (shared brief)

The owner picked five ideas and wants one prototype of each, built in parallel by five sessions, all on `main`. He'll pick the best.
Each session builds ONE film in its own folder and touches nothing else (no shared files, no `_template*/` edits, no memory.md edits;
put lessons in your own `<slug>/REVIEW.md`). **Do not commit**; the owner decides.

## Goal
preko-puta's look and out-of-pocket escalation (flat ulica street style, whips between beats), but built for **LEADS**:
each gag is a real thing barbers actually do, and the app turn is a real feature shown step by step (poziv shape).
Read `.claude/video/memory.md` "Keep doing", 2026-12-09 LEADS DATA, plus `Never do` in full.

## Structure (~30–35 s, 1080×1920)
| Time | Beat |
|---|---|
| 0–2.5 s | **Hook**: 2nd person to the barber ("Frizeru, …"), big readable image, action already happening on frame 0 |
| ~2.5 s | **Style break**: the pain crashes in and the film changes genre (see your idea). This is the key thing the owner is judging |
| 3–15 s | **Escalation**: the real fixes barbers try, each failing funnier (preko-puta whips) |
| ~15 s | **Re-hook**: the worst moment, a second punch |
| 15–25 s | **Turn**: real app flow (lib/screens.js copy, app truth `_template/README.md` §6), one person's hands, phone held in the scene |
| 25–30 s | **Payoff**: callback to the hook |
| end | Glass blur + quick CTA "Napiši FRIZER u komentar", as in preko-puta (`cta: { quick, glass }`) |

## The style break: owner's words
"Make the break of scene look nice and intended, don't half-ass it." It is a real, fully dressed scene in the new genre, not a filter
or a glitch: e.g. game show = the barber standing behind a contestant desk in a real studio set, lights, host with a mic says
"47! Čestitamo!", buzzer, applause, confetti, and then the story continues from there. Boxing = the ring bell rings a few times, the
two clients get gloves put on, face off nose-to-nose like they're about to fight, announcer, crowd, then it continues. Give the break
its own set, lighting, sound design and type, ~2–4 s, then return to (or carry on inside) the story smoothly (slide/whip, never a hard
cut, no shot under ~1 s). The break must show the pain, not decorate it.

## How to work
- Load the `video-playbook` skill and follow it, BUT: the idea is already picked and directions are skipped. Go: Phase 0 context →
  `./new-ulica.sh <slug> "Name"` → read `_template-ulica/STYLE.md`, and `preko-puta/` (SPEC, NARACIJA, lib/world.js, film.js) as the reference →
  SPEC.md + NARACIJA.md (Bosnian, natural, second person; "Chairo" spoken "Čero") → build straight to a prototype render
  `renders/v1.mp4` (stand-in edge-tts voice, synthesized energetic music, real SFX from `assets/sfx/`). The owner reviews the script
  together with v1; you don't need to wait for script approval.
- Put the most polish into 0–6 s (hook + break). The rest can be animatic-level if needed, but complete and in sync.
- Reuse the recurring cast exactly (Kenan, Mirza, … from preko-puta/_template-ulica), halal jokes only, no real brands, nothing important in the bottom ~20 %.
- `npm run check` 0 errors, snapshots at your QA times, look at them, render with `--no-browser-gpu`, scan for one-frame glitches.
- Stop any preview server you start. When done, write a short summary in `<slug>/REVIEW.md` (round 1) and tell the owner the render path.
