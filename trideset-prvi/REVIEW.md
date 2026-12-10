# Trideset prvi · REVIEW

## Round 1 (2026-12-08) · v1

BUILT
- New film from jedanaest-mirzi: 16 lines, one picture each (see NARACIJA.md), winter-day Mirzi look, 7-icon bar,
  two comment stickers, real app flow 1/3 → 2/3 → 3/3 → Zakazano, lock-screen push, Raspored Neradni dan, shutter +
  padlock, bar → Chairo logo, blurred end card (all text at once, 28 → 27 seats).
- Fixes after the first snapshot pass: sveska header no longer sits on the 09:00 row (rows/rules moved down 22 px);
  crowd shot framed 28 px lower so sticker 1 clears the sign; kasa shot reframed (KA wy 992, KAb wy 970) so the
  sign sits wholly above the bar and the „Prošli put je bilo deset!" bubble clears sticker 2; register text 14 px so
  "15,00 KM" fits the display; end card shows logo + CTA + "besplatno" + seats pill at once; duplicate end pop removed;
  calendar / board / kasa marked as scenery for the checker (checked by eye instead).

MEASURED
- `npm run check`: 0 errors (contrast/overlap hits were all wall-calendar / board scenery).
- renders/v1.mp4 → renders/v1-final.mp4 → video/Trideset prvi v1.mp4: 1080 × 1920, 30 fps, 30.87 s, −14.0 LUFS,
  true peak −1.2 dBTP. TikTok copy: x264 high, -b:v 14M -maxrate 16M -bufsize 28M, audio copied (x264 settled at
  ≈ 7.5 Mb/s on this flat cartoon picture).
- freezedetect (n 0.001, d 0.6): no frozen stretch.
- Stems: voice −19.0 LUFS, music −39.6 LUFS → music ≈ 20.6 dB under the voice, fixed level.
- Frames every 0.5 s from the real mp4: nothing floating or clipped, lock screen centred (clock, date, flashlight +
  camera circles, 100 % battery), numbers match the voice (200 badge, 10 → 15 KM, „deset", 15 KM button, 14:00),
  phones centred at x 540, no text in the right button column.

NOT VERIFIED
- Voice read back by ASR (whisper runtime not installed): stand-in lines checked only by timing, not by ear.
- Phone bottom edge sits ≈ 1534 px, ~14 px into the caption zone (only the bezel / home bar; buttons end above 1520).
- Real-device view in the TikTok / IG apps.

WEAKEST SHOT
- v06 story (≈ 9.0–11.0 s): the phone holds the same Instagram story for ~2 s; only the clock hand ticks and the line
  pops in on "Ko". It reads, but it is the stillest moment of the film; a push-in or a "Pošalji poruku" tap would help.
- Runner-up: the DM inbox (v07) rows are small at phone scale 0.86 — the 0 → 200 badge carries it, the names don't read.
