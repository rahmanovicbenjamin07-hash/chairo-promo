# Review: Kosa raste, hard-cut version (draft 2)

## Draft 2 changes
- Copy: "ZARASLO SE?", mama "Daj se ošišaj.", Dan 40 "KIRIJU NE PLAĆAJU." (callback to "podstanar").
- The bird drops the empty nest out to the left and flies off right on its own; the chicks hop out and flap after it.
- End card types out letter by letter with a walking caret (chairo-307 / video2 technique, 26 ms per letter), each line on its beat; the caret blinks on the beat after chairo.app. The end card is 2 beats longer (film 20.6 s), the squawk is now on b43.
- `check`: 0 errors. The new `line_unread` warnings are the typewriter's partial states ("Chai", "Kosa ras"), by design.


## Creative calls
- Direction C: a hard cut on every beat (36 framings: W wide, M medium, C face, X eyes, T top of the head), the day counter as giant type behind him, the ground inverting #F2EFE6 ↔ #141414 on every day jump, the hair growing in steps with a burst of strands on each beat.
- Same story and rig as the calendar cut (../kosa-raste); the calendar itself is replaced by the giant counter and the inverting ground.
- Sticker outline (5 px, ink or cream, opposite to the ground) so the client, the bird and the nest hold on both grounds.
- Captions are boxed slams in the opposite colour. The shot list keeps face close-ups out of caption windows so no caption covers his mouth.
- Extra jokes: hard head-bob on every beat that stops under the nest; the bird glares and takes the nest with it; it comes back on the end card and squawks the last sound of the track.

## Music (synthesized, tools/build.mjs)
- 128 BPM UK garage: 2-step kick, claps on 2 and 4, shuffled 16th hats, a sub that pumps under the kick, organ stabs, formant vocal chops ("ah / oh / eh / ee").
- Riser + accelerating snare roll b16 → b24, lands on an impact at Dan 40; breakdown under the chicks and the push; Zakazano bells on the tap; a short build, a quarter-beat gap, the drop on the fresh fade (b32); hard stop on the squawk (b41).

## Measured
- `check`: 0 errors; kept warning: cuts.html is long (one procedural rig).
- The giant counter is marked `data-layout-ignore`: it is meant to sit behind him and be partly covered.
- Music −7.5 LUFS raw (dense, club-loud), placed at 0.45 volume ≈ −14.4 LUFS. The full mix gets measured on the render.

## Not heard
- The sound is measured, not listened to. The squawk is a CC0 Freesound clip ("Bwack"), trimmed. Swap `assets/sfx/squawk.wav` if it doesn't land.

## Weakest
- The push banner is up for 1.74 s; the title reads, the body line is short of its read time.
- The X (eyes) shots during the riser are pure energy, no information.

## Draft 3 changes
- Typewriter sound on the end card: one `key-press` click per letter (the chairo-307 sample and method: varied gain, softer spaces, a hair of pitch variety), pre-mixed by tools/build.mjs into assets/audio/typing.wav on the same clock as the typing (each click peaks as its letter appears). Volume: `endCard.keyVolume` in config.js.
- The music dips ~4 dB while the lines type, then comes back for the squawk. Above 2 kHz the clicks sit ~9 LU over the music (measured, not heard).

## Draft 4 changes
- End card rebuilt like chairo-307 / video2: centred column, the chair draws in 1.0 s and settles up, "Chairo" and chairo.app rise out of a blur, and only the tagline is typed, at the old pace (34 ms a letter, a pause after each word), with a caret that blinks on the beat before and after. 33 key clicks on the same clock.
- The groove closes down behind a low-pass under the end card so the typing reads calm; the squawk still cuts it dead.
- "KIRIJU NE PLAĆAJU." is one line (84 px).
- Film is 48 beats = 22.5 s (the end card got one more bar).

## Draft 5 changes
- The chair's draw on the end card was already chairo-307's code line for line (strokes in 1.0 s, 0.07 s stagger, power3.inOut, settle 0.86 → 1 on expo.out). Added what was missing: chairo-307's sound for it, a pen swish following each stroke and the bell chord struck stroke by stroke, mixed after the end-card low-pass so it rings clear.
- Typing track down from 0.7 to 0.45 (≈ −4 dB).

## Draft 6 — slowed down, one clear story
- 100 BPM (was 128): a cut on each bar or so with slow push-ins, not a cut on every beat. Film 44 beats = 26.4 s.
- Four stages, each held to read: Dan 1 fresh and clean-shaven → time-lapse roll to Dan 21 (hair out, beard in; slow zoom into his face; "ZARASLO SE?", then mama alone) → second roll while the bird glides in and lands, builds a nest, chicks ("KIRIJU NE PLAĆAJU.") → push, tap, Zakazano, the drop: hair AND beard snap clean, the bird leaves.
- The counter rolls between milestones with a soft tick per number (time passing); the ground flips only on milestones.
- New beard in the rig: stubble → full → ragged; the mouth shows through.
- Music: same garage kit at half the energy; a riser into the bird's landing; muffled under the push; the drop on the fix; filtered under the end card; stops on the squawk.
