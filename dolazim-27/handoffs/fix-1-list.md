# dolazim-27 · internal fix pass 1 (v1 → v2), from 4 critics
Full critic reports: handoffs/critic-design/ (summary in this file), critic-read/, critic-pace/review-v1.md, critic-brand/report.md.
All items below break a memory.md "Never do" rule or are clear glitches. Build them all. Don't change anything not listed.

## Script (orchestrator decision)
- n1 spoken/text becomes "Ovaj put Faruk ne piše. Otvori Čeiro." ("Ove godine" contradicted the ◀◀ rewind to the 20th). Regenerate n1 (edge-tts, same voice), Whisper-check it.
- No other copy changes. Keep the CTA as is (frizer-me-ostavio glass outro).

## Framing: people BIG (svadba rule), no empty walls/floors
1. Hook 0–4.5: frame 0 = the split with Faruk's DM card BIG and readable from frame 0, at the size of the 4 s cards, fully inside ≥120 px side padding. Kenan below is actually CUTTING a client when the counter phone lights up. The phone must read as a phone: fully in frame, pen cup beside it (not in front), screen lighting up.
2. DM pile 2.5–9: the card stack sits on clear wall, not over the calendar or sveska. No half-faded ghost cards. Text never runs past the card (size cards to text). Kenan's head and torso stay in frame while the "27." entries pile up (8–9 s had only his arm). The tired-eyebrow face builds as the entries pile up.
3. Calendar flip + crowd 12.5–18: frame the calendar shot tighter, Kenan ≥40 % of frame height. Hold the "27" page crisp ≥0.7 s. Replace the blur whips (here and at ~5.0 / ~7.0) with a soft push/dissolve or same-place action.
   - The crowd ENTERS through the door it opens (bell), spills in and bunches up, then frame heads and torsos BIG and lower (crop empty wall).
   - Staggered heights and depth, clear gaps between heads, distinct hair/faces.
   - Neck pillow as a clear U-shape.
   - One ≥1 s shot through the window: car with a big readable German plate, mum at the wheel, exhaust puffing.
   - Chorus bubbles one scale, clamped ≥120 px inside the frame, never overlapping, each over its own head.
4. Kenan's arm through the counter front at 12.6–13.6: draw it behind the counter or rest the hand on top.
5. Dead stop 16.4–18.1: pen STILL and hand lifted off the page; head AND eyes down ~0.5 s; gentle push-in (≤1.2×) on the sveska so all seven "27." and the empty VRIJEME column read; hold ~0.6 s; deadpan half-closed eyes to camera ≥0.5 s; then rewind. Shop room tone (~−50 dB) or a clock tick under the silence, never total digital silence.
6. Munich rewind 18.5–20.5: land on Faruk already seated, torso BIG (≥40 %), legs and chair drawn (no torso floating in mid-air), phone already in his hand. An action on "ne piše" (puts the phone down from DMs / shakes his head), raises the phone on "Otvori Čeiro". Don't open a shot on a blink.
7. Booking 20.5–23.5 and banner 24–26: NO phone filling the frame.
   - Use the proven hand rig from poziv / ne-dodje-b (memory: proven-hand-rig): phone about 420–480 px wide, held in the scene, Faruk's face and torso readable above it. Screen still readable, upright.
   - Every tap target above y 1536 (out of the bottom 20 %).
   - Show the Chairo app icon tapped on his home screen (~0.5 s, real look) before "Kod koga ćeš?".
   - Taps answered ≤0.05 s, no blank/black screen between steps: `Screens.reveal()` or pre-hide, next screen arrives on the tap frame, the phone stays steady.
   - One sound for Zakazano (not click + chime + hit stacked).
   - Arrivals: readable as an airport (a "Dolasci / Arrivals" board with a plane icon). Faruk holds the phone at chest height in his hand (no floating phone, arms not hanging while a phone hovers). The banner reads (phone big enough for this beat but still in hand, banner above 80 % of the frame height, held ≥1.2 s). Notification sound on the banner frame (it was 0.10 s late).
   - Kill every old phone layer at each cut: 1-frame Zakazano phone over the airport at 23.90; lock phone over the montage at 26.27–26.40. Drop the 0.67 s shot at 25.6–26.27 (no shot <1 s).
8. Munich f2/f3 9.8–12.5: no arm stretching (cap the length, bend the elbow, suitcase within reach). The suitcase must read as a suitcase (hinge, side walls, handle, clothes), in the same half-packed state as the opener. Faruk SITS ON the suitcase to close it on f3. A reaction around 12.0 so the picture doesn't freeze. Kenan's phone in the split shows a small chat thread, fingers wrapped round it.
9. Montage 26.3–30.4: ~3 door→chair beats ≥1 s each, one audible sound per shot. A big clock stepping 11 → 12 → 13 → 14. Suitcases piling up by the door. Faruk sits exactly at 14:00 with the clock and the full "27" visible. The green-jacket guy doesn't stand in front of Faruk's plate. Start k3 earlier if it gets the film tighter.
10. k3 30.5–33: the bubble doesn't cover the clock. A small punch-in, smirk on "komšiluka". Faruk relaxed and content (not startled). Don't open on a blink.
11. CTA 33.9–35.5: the 14:00 scene keeps its idle motion under the glass (it was frozen).
12. The BRKO BARBER sign reads whole at least once (montage wide).
13. Bubbles/CTA: no gap before . / ? (Plus Jakarta sidebearing: `bubSet()`/`tight()` −0.1 em on the last word + punctuation).

## Sound mix (measured; nobody has listened)
14. Music ducks only 12–15 dB under voices and comes back up in the gaps (it sat 22–27 dB down and the gaps fell to −30 to −34 LUFS-ish).
15. SFX +10–14 dB (pop, click, door bell, pencil) so each beat is audible over the bed. Keep full tails.
16. Chorus: one lead ~−17, the others −22 to −26, slight pan.
17. Overlap the DM voices 0.15–0.2 s. "Kad slećeš?" starts over the end of "sletim". Return to the split ~8.5 and start k1 ~8.6 (kill the 8.43–8.93 lull).

## Process
- `npm run build` → `npm run check` 0 errors → snapshots every 0.25 s across the whole film. Look at hands, faces, phones and edges at 100 %.
- Render `renders/v2.mp4` and `v2-tg.mp4` (never overwrite).
- Add REVIEW.md round 2 (internal), with what changed, measured, not verified, weakest shot.
- Stop any preview server you start.
