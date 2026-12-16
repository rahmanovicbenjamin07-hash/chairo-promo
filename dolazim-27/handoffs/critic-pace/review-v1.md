# dolazim-27 v1 · pacing & sound critic (Phase 6)

Measured on renders/v1.mp4 (35.50 s, 30 fps) and assets/audio stems (50 ms RMS, mono 16 kHz), frame diff at 30 fps on a 135x240 grey downscale, timing.js cues, sfx-events.json, levels.json.
Whole film: -14.1 LUFS integrated, true peak -1.6 dBFS. The render's audio is about 6.5 dB hotter than mix.wav. All dB figures below are RMS of the stem or render.

## Passes
- Dead stop: the music's last sample above -80 dB is at 15.895, 24 ms after the onset of c8's "termin" (15.871). The word then rings out alone until 16.36.
- Music comes back with the rewind: music and rewind-b both enter at 18.12.
- Voices sit well above the music: VO is 17-27 dB over music on every line (levels.json margin).
- End: the CTA voice ends at 34.88 and the film ends at 35.50, 0.62 s later.
- No dead time before the CTA: k3 ends 33.17 and cta starts 33.37, a 0.20 s gap.

## Ranked findings

1. **16.36-18.12 · GLITCH** · 1.76 s of digital zero in the render (all stems -inf). The picture freezes twice inside it: 17.10-17.60 (frame diff 0.01-0.04) and 17.90-18.10.
   Problem: the brief asks for about 0.5 s down plus about 0.6 s hold. This is 3x the 0.3 s pause limit and reads as a dropout.
   Fix: lookD 16.40, lookU about 16.95, rew about 17.35 (saves about 0.75 s). Put shop room tone at about -50 dB under the hold, or one clock tick, so it is never digital zero.

2. **Voice-free stretches · GLITCH** · The render drops to -30.7 dB at 7.4-9.0, -34.0 at 12.5-13.7 (the re-hook), -32.1 at 21.4-23.9 (the app), -32.2 at 26.0-30.5 (the montage). The voiced parts sit at -16 to -18.
   Problem: 14-18 dB energy holes. The music is ducked about 22-27 dB under VO (the rule is 12-18 dB) and comes up only about 3 dB in the gaps. The "real funk track" barely registers.
   Fix: bring the bed in the gaps up about 12 dB and duck only 12-15 dB under VO. The re-hook and the montage must be the loudest music moments, not the quietest.

3. **SFX buried · GLITCH** · The fx stem sits about 8-20 dB under the music it plays against:
   - Clicks at 21.77 and 22.79: -48 and -52.6, against music -39.5 and -30.6. A music hit lands on the 22.8 tap itself.
   - Chime at 22.89: -50.
   - Montage door bells: -46 against -38.
   - Pencils and pops: -48 to -73.

   Problem: the taps and DMs are inaudible. Zakazano also stacks click, chime and a music hit inside 0.1 s.
   Fix: about +10-14 dB on fx (pop 0.07→0.2, click 0.08→0.25, door-bell 0.05→0.15, pencil 0.1→0.25) and keep the music fixed. Give Zakazano one sound: the chime, or the music hit, not both.

4. **20.92 / 21.74 / 22.76 taps · GLITCH** · The first visible screen change comes 0.11 / 0.09-0.13 / 0.07 s after the press. The click sound is at +0.033, so the audio leads the picture by 40-100 ms.
   The screen also passes through blank:
   - The content dims to empty at 21.87-22.00.
   - At 22.833 one near-black frame (screen-region std 8.6, against about 41 either side), then "Vidimo se" fades in over 0.15 s.

   Fix: in lib/film.js, stepChange at the tap time instead of tap+0.06, and hard-swap or crossfade with no fade-out of the old content. The new state must be on screen by tap+1 frame.

5. **26.27-26.40 · GLITCH** · The 21:40 lock-screen phone from the arrivals shot slides down over the Brko Barber montage for 4 frames, with no hands.
   Problem: a leftover of the old scene after the cut.
   Fix: hide the arrivals rig at m1 (26.26), or finish its exit before the cut.

6. **25.60-26.27 · GLITCH** · A 0.67 s shot (under the 1 s minimum), and 0.47 s of it is frozen (25.80-26.23, diff ≤0.09) after n2 ends at 25.96.
   Fix: drop the cut at 25.6 and keep the arrivals wide with the phone and smirk from 24.0. Or cut to the shop at about 26.0, the moment n2 ends.

7. **33.93-35.47 · GLITCH** · The CTA background is fully frozen for 1.57 s (mean diff 0.016).
   Problem: the brief says the glass sits over the still-playing 14:00 scene, and no frame may be fully static.
   Fix: keep the k3 shot's idle timeline running under the blur (scissors, Kenan's breathing or sway).

8. **26.27-30.40 montage · CREATIVE** · 4.1 s with no voice, -32 dB, and sound on only 2 of the 4 one-second shots (27.41, 29.48), each at -46.
   Problem: an energy valley right before the punchline.
   Fix: one audible sound per shot (door bell on every entry, a suitcase set-down, a clipper), with the music up. Or cut to 3 shots (about 3.1 s) and pull k3 about 1 s earlier.

9. **11.83-12.57 · CREATIVE** · A 0.74 s frozen frame (diff ≤0.08) while "Zavisi od avio." finishes, after the thud at 11.73.
   Problem: the laugh line lands on a still picture.
   Fix: one event at about 12.0, such as Kenan's flat eye-roll or slow blink, or the suitcase lid popping back up under Faruk.

10. **0.00-0.42 hook · CREATIVE** · No text on screen until the DM bubble at 0.42 (pop at 0.453). Motion in the first 0.3 s is 0.11-0.36, the lowest of the hook.
    Fix: dm[0] at 0.0, with the bubble already landing on frame 0, so muted scrollers get "Brate dolazim 27." immediately.

11. **18.80-20.10 · CREATIVE** · 1.3 s of low motion (diff 0.3-0.46): Faruk sits still while the narrator says "Ove godine Faruk ne piše." The phone only comes in at 20.37.
    Fix: one action on "ne piše" (about 19.3), such as closing the DM chat or putting the pen down, and phIn about 0.4 s earlier.

12. **Dialogue gaps · CREATIVE** · Every exchange leaves a gap of 0.10-0.12 s (f1→h1 0.12, h1→e1 0.10, e1→d1 0.10, k1→f2 0.12, f2→k2 0.12, k2→f3 0.12). The lines run end to end but never overlap.
    Fix: overlap the DM voices by 0.15-0.2 s (each DM starts on the previous "termin" or "brate"). Have "Kad slećeš?" step on the tail of "sletim" by about 0.1 s.

13. **13.80-16.36 chorus · CREATIVE** · The 8 voices span only 3.6 dB (c1 -17.2 to c8 -20.8).
    Problem: memory says one lead loud, the others quieter and further back.
    Fix: lead at about -17, the rest at -22 to -26 with small pan offsets.

14. **24.73 · GLITCH** · The notification sound fires 0.10 s after the banner starts moving (24.633). Every other sfx sits at +0.033.
    Fix: notification at cue ban (24.62).

15. **7.32-9.07 · CREATIVE** · 1.75 s with no voice. The silent DMs keep it alive until 8.41, then a lull at 8.43-8.93 (diff 0.13-0.88) before split2 and k1.
    Fix: split2 at about 8.5 and k1 at about 8.6 (saves about 0.45 s).

16. **30.56-33.17 · CREATIVE** · k3 is one 2.6 s shot at a steady diff of about 0.5, and the only event is the smirk at 32.28.
    Fix: a small punch-in on "isto ko iz komšiluka" (about 31.8), with the smirk landing on "komšiluka" (about 32.4).
