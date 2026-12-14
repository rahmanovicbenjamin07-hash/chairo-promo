# VAR provjera: review log

The owner's brief (2026-12-11): build idea #3 alone, then check it four times and improve it each time. Strong hook,
short film, fast pace. Every check produced a numbered render. All renders are in `renders/` and copied to `video/` with
TikTok copies. Sources for each version are in `src-vN/`.

## v8: Braco's first block re-made (2026-12-12)

The owner noted that the referee sounded like two different people in v7 (b6 and b7 were separate generations). They
re-made b6 ("VAR!" + "Sad je VAR.", Davor, 06:48). It replaces the old one; the old take is kept in
`assets/vo-takes/raw/old/b6-v7.mp3`. Parakeet heard "VAR!" / "Sadie VAR!", so both lines are in. Film 35.6 s.
Not checked by ear on my side: whether the new b6 now matches b7 ("Pogledao sam snimak…").

## v7: the owner's ElevenLabs voices (2026-12-12)

The owner made the 10 takes on the ElevenLabs website (v4, `ELEVENLABS-PROMPT.md`, two lines per block):
- commentator: Ivan (b1–b5);
- Braco: Davor (b6–b7);
- Kenan: Sini (the owner's pick, instead of Adnan) (b8);
- Mirza: Dominik (b9);
- Senad: Vuk (b10).

How they went in:
- The downloads are kept untouched in `assets/vo-takes/raw/`.
- `tools/split-takes.mjs` cuts each block at the pause between its two lines into `assets/vo-takes/<line id>.mp3`.
- Word times come from parakeet (`tools/sara-words.mjs`), mapped onto the script.
- **l09 was fixed by hand.** Parakeet heard "1402" as digits, which put the Instagram circle and the swipe on the same
  frame. The times were measured from the take's pauses.
- Tempo 1.22. At 1.15 the film ran 37.3 s; now it is 35.6 s, about the length of v6.

Checked on stills: the circle lands on "Instagram", the swipe on "Viber", the card on "Faul", and "Pet sati." on Mirza's
booking. Still NOT verified by ear on my side: the takes themselves (I can't listen). The transcript shows every line is
complete and in order.

## v6: the owner's note, "people clip through things" (2026-12-11)

"Wherever you can see people, they are clipping through something else… the guy is shown top and he's split in half by the chair."

Cause: P2's `sit` only lowers the upper body. Every seat front (the barber chair, the waiting bench, the tram-stop bench)
was drawn in front of the whole figure, so a sitter had no legs below the waist. A figure standing or diving next to
furniture was sliced by the seat front too.

Fixes, in `lib/var2d.js`:
- **Laps**: every sitter now has knees over the seat edge, plus shins and shoes hanging in front of it. They are drawn on a
  layer in front of the seat fronts (Z 988) and follow the sitter. This covers Mirza and Senad in the chair, Braco and Senad
  on the bench, and both of them at the tram stop. In the ending the cape hangs over the client's knees and his shins show below it.
- **Front copies**: whoever stands or dives (the two divers before the bang, Braco when he stands up for "VAR!") is drawn in
  front of the furniture (Z 990). On landing / sitting down they swap back into the seat. The swap is hidden by the impact
  burst. Braco's whistle cord is on the front copy too.
- The props (whistle, VAR box, card, stars) moved in front of everyone, so the front copies don't cover them.

Checked on stills at 0, 0.2, 0.45, 0.6, 2, 6.4, 6.6, 7.5, 9, 19.2, 29.2, 30.2 s, then a full 2 fps sweep of the render.
Kenan behind the chair and the commentator behind the booth stay hidden below the waist on purpose: they stand BEHIND that furniture.

## v5: check 4, polish (the hook and the ending, frame by frame)

- Looked at frame 0 (the thumbnail), the first 7.5 s at 4 fps and the last 9 s at 3 fps.
  - Frame 0 reads: "DVOJICI SI REKAO „MOŽE U 5.”" over two men already lunging at one chair, with the clock at 5 behind them.
  - The end card is centred, sits inside the safe zones and holds for 2.9 s.
- **The weakest shot was Kenan's "Ljudi… ovo je neki nesporazum."**: about 2 s of a stiff, almost still man. Now:
  - he puts his hand behind his head (the awkward "uh…" gesture, with a small scratch wiggle) and drops it before the whistle.
    The first try, at −160°, read as a wave, so the arm now goes to −186°;
  - the camera pushes in harder (z 560 → 690) across the line.
- Not changed, on purpose:
  - The l17 bubble shows only its first half ("Ako si i ti dvojici rekao") before the end card takes over. The end card
    says the same ask in full, so nothing is lost.

## v4: check 3, the sound (measured, not by ear)

Peak per 0.1 s of the fx / voice / music stems, with `$TEMP/lv.mjs`:
- The bang's bass impact rang on for 2.1 s under Mirza's line. It is now cut at 0.6 s.
- The referee whistle peaked at −25 dB against the voice at −5 dB. Nobody would hear the joke. It is now gain 0.26 (−18 dB peak).
  - The card whistle is 0.16; Braco's half-whistle on the bench (var2) is 0.05.
- Notification pings 0.065. Music sits about 21–22 dB under the voice on every line, with the dead stop on the verdict.
- Mix: about −14 LUFS, true peak about −2 dBTP.

## v3: check 2, a visual sweep at 2 fps

- Mirza's and Senad's shots were the same framing twice. They now have opposite tilts and are tighter.
- l16 was split: "Nema sudara. Nema VAR-a." on Braco's half-whistle, then **"Nema ni mene."** on the booth. The
  commentator turns sad, takes off his headset and the UŽIVO light goes out. That gives the ending its own joke.
- l11 got 0.5 s of air after the card.
- Film 35.3 s.

## v2: check 1, story / pace / hook

- Cut l02 "Dva igrača, jedna stolica!". The hook goes straight from the bang into "Meni je rekao u pet!".
- The dive is now airborne (both men leave the floor, with speed lines), not a walk.
- A punch-in on "Faul", and the red card goes up fast and high.
- The bubbles overlapped for a frame at every line change. Fixed (a bubble ends 0.07 s before the next one starts).
- Film 35.2 s (v1 was 36.8 s).

## v1: the build

- A new world, `lib/var2d.js` (the Kviz multiplane engine and people):
  - Kenan's shop: the chair, the waiting bench, the clock, the commentator's booth over the door;
  - the tram stop where Mirza and Senad book.
- `lib/film.js`:
  - the VAR replay of Kenan's two chats (Instagram / Viber, both "Može u 5 👍" at 14:02, circled);
  - Mirza's and Senad's real-app bookings (Senad's wheel has no 17:00 any more);
  - Kenan's lock screen with the two pushes;
  - the hook headline and the end card.
- New SFX: a referee whistle (synthesized one-shot) and the DJ rewind.

## NOT verified

- The voices are edge-tts stand-ins (hr-HR Srećko, bs-BA Goran). Nobody has listened to them: Whisper would not run here.
  ElevenLabs prompts come only after the owner likes the film.
- The whistle is synthesized. A recorded whistle would sound more real.

## Weakest shot now

The tram-stop booking (about 21.5–27 s): two phone flows back to back. They are fast and real, but it is the longest stretch
with no comedy. If the owner wants it shorter, Senad's flow could start at the time wheel.
