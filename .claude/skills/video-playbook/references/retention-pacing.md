# Retention and Pacing

These are practitioner heuristics, not measured laws. Use them as defaults and record what performs in `.claude/video/memory.md`.

## The first 3 seconds

- Product or app on screen within 3 s. No slow logo intros.
- Open on the most striking frame of the video, or the problem/payoff in one line.
- On-screen text in frame 1 so muted scrollers get the hook.
- Motion starts on frame 1. Never open on a static frame.

## Rhythm

- Clarity beats speed: one idea per shot, held long enough to read. Change the picture when the idea changes (typically every 2–4 s), but never cut a shot short to hit a number. The first detective cut was rejected as too fast.
- Vary shot length so it doesn't feel monotonous, without rushing the app section.
- Cut on the beat of the music.
- Every VO line gets a matching visual. Show what is being said, at the moment it's said (audio-anchored timeline).
- One idea per shot. If a shot needs two sentences of explanation, split it.

## Structure templates

**15 s**: Hook (0–2 s) → 2–3 feature punches (2–12 s) → payoff + CTA (12–15 s)

**30 s**: Hook (0–3 s) → problem or setup (3–7 s) → 3–4 features, each 3–5 s, building in energy → hero moment (big 3D/device reveal) → CTA card (last 3–4 s)

**60 s**: Hook → setup → feature blocks grouped into 2–3 "chapters", each ending on a mini-payoff → hero moment → callback to the hook → CTA

## Endings

- End on a callback (echo the opening shot or line) or a clear payoff, then the CTA card.
- CTA card: one action, brand logo, held at least 2 s, with a sound hit.
- For loops (Shorts/Reels), make the last frame flow back into the first.

## Captions

- Subtitles only on the problem/story part: a solid dark box just below centre, short phrase groups, timed from `timing.js` (word times come from `tools/transcribe.mjs`).
- **No subtitles or titles during the app demo**: the app does the talking.
- No running labels and no closing slogans on top of the action. Text never moves while it's being read.
- Keep captions inside platform safe zones (see `look-and-output.md`).

## Pacing review checklist (run on every draft)

- [ ] Product visible by 3 s?
- [ ] Any stretch that feels stalled, or any shot cut before it can be read?
- [ ] Any frame fully static?
- [ ] Do cuts land on beats?
- [ ] Does every VO line have a matching visual at the same moment?
- [ ] Is the hero moment in the back half, with energy building into it?
- [ ] Does it end on a payoff plus CTA, not trail off?
- [ ] Does it still make sense with sound off?
