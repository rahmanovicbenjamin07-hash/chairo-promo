# Zatvoreno — REVIEW

## Round 0 (rough animatic) — renders/v1.mp4 → renders/v2.mp4
**Built.** I copied the world from pljacka (the low-poly night shop, the kit rig and the hair). New in this film:
- a see-through glass door frame and the ZATVORENO card
- a coat stand, a mop and four friends
- a torch beam
- Kenan's states: prone → roll → stand stiff → kneel and peek → on his back with the phone
- two phone screens, captured by tools/capture-screens.mjs: Dino's Chairo „Zakazano" and Kenan's lock screen with four „Novi termin" banners
- the hook type
- the shared CTA in comment mode with the ask line

**v1 → v2.** The ZATVORENO card text was clipped at the edges. I shrank the font and it now reads in full.

**Fixed during snapshot passes before v1:**
- The door was a solid slab, so Faruk was invisible. It's now a glass door.
- Eyes now shut on ★.
- The coat used to cover his face; it now hangs lower.
- Reframed: the sneakers shot, the faces close-ups, the floor POV on the banners, the lit-face nod and the leave wide.
- The pressed-hands poses.

**Measured.**
- Length 31.5 s.
- Mix −14.1 LUFS, peak −2.1 dBFS.
- `npm run check`: 0 errors, 0 warnings.
- Whisper `--free` heard: „Frizer. Kryjem se u vlastitoj radni." / „Kenane, vidim ti patike." / „Nisam kenan. Ja sam Vješalica!" / „Evoga!" / „i mal sutra." / „Šta vičeš, zakaži se ko čovjek."

**NOT verified.** I measured the sound but did not listen to it: music feel, knock sync and voice acting are unchecked. I checked motion only on stills, never in playback.

**Known rough spots**
1. **Length.** 31.5 s is over the 30 s target. The shared CTA with the ask line alone takes about 10.5 s, and the story ends at about 21 s.
2. **Stand-in voices.** Kenan's whisper isn't really a whisper. „Ima l' sutra" is mumbled (Whisper heard „i mal sutra"). The four-voice „EVO GA!" is thin.
3. **Faces in some shots.** In the faces/Faruk/Dino close-ups, faces sit mid-frame rather than in the upper third. The Dino show shot crops Faruk at the left edge, and the phone screen is small (too small to read „Zakazano", though the joke rides on the line).
4. **Animation.**
   - The stand-up mid-roll pose is contorted for a few frames.
   - The hook framing has Kenan's arm stretching into the foreground, and the chair partly covers the door.
   - The torch beam reads as a bright blob, not a beam.
   - Fist banging is visible but small in the hook.
5. **Lit-face shot.** Framed with the camera rolled so his face is upright. It reads, but it's tight and cropped on the right.
6. **Floor POV.** In Kenan's POV the phone and his hand fill the frame, and the hand is a big pale blob at the bottom.
7. **Banner copy.** Bodies are `Ime: Fade, sub 09:00` as the brief asked. App truth elsewhere uses full dates.
8. **SFX licences.** Freesound 614846 („2022-01-14-rec-inside-knock-glass-door", arseniiv, CC0) and 879785 („Marimba Notification", Qvantor, CC0). The source mp3s are still in assets/sfx/dl/fs-*.mp3. All other SFX are reused from the repo.
9. **Leftovers.** NARACIJA.md, README.md and AGENTS.md are still pljacka's text.

**Weakest shot.** The 4.5–5.4 s roll → stand → sneakers stretch: the pose transition is ugly, and the sneakers shot is just legs and a pole.
