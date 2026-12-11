# Koliko je? — REVIEW

## Round 1 (2026-12-11) — prototype v1

Render: `renders/v1-final.mp4` (Telegram copy `renders/v1-tg.mp4`; raw `renders/v1.mp4`). 26.8 s, 1080×1920.

**Built** per `ideas/2026-12-11/prototype-brief.md`: hook (DM inbox, counter 45→47) → game-show break → bio / story / door fixes → re-hook (Adnan phones from in front of the price sheet) → the booking flow on Adnan's phone (Kenan → Fade · 15 KM → free times → Zakaži → Zakazano) → he comes and sits → payoff (Edin "Koliko je?", Kenan points at his phone, host "48?", wrong buzzer) → "Cijena je već u Chairu." → glass quick CTA.

**The break:** the hook's counter box grows over the whole frame (covers it), the camera is moved to the studio underneath, and the box shrinks into the scoreboard's LED panel (same digits, same size), a match-cut, no hard cut. The studio is its own set (purple wall with ray burst, bulb arcs, neon strips, chasing LED floor, three sweeping beams, gold scoreboard "KOLIKO JE?", contestant desk "KENAN" with a red buzzer, audience silhouettes with hands up, 46 confetti pieces), its own sound (buzzer, ding, party horn, applause, a brassy fanfare in the music) and its own type. It holds ~2.3 s, then a whip back.

**Measured:** `npm run check` 0 errors (35 warnings: caption one-word lines, safe-zone on in-phone text/scoreboard/sign, contrast on tiny world-sign text under the CTA blur). Mix −14.1 LUFS, true peak −1.4 dBTP. Rendered `--no-browser-gpu`; frame-diff scan of all 804 frames: no one-frame outliers, no flat frames. Snapshots checked at the QA times (SPEC.md).

**Deviations from the brief:**
- The break starts at ~3.5 s, not 2.5 s: the hook line itself runs 0–3.5 s with the stand-in voice. A faster read or a shorter line ("Danas si 47 puta napisao: fade 15 KM.") would pull it to ~2.6 s.
- Deliberate small gaps: ~0.6 s around the break (host lines) and ~0.7 s before "Koliko je?" / "48?" (knock and point need room).
- Host voice is sr-RS (no bs/hr second male voice that sounds like a host); Adnan and Edin share hr-HR-Srecko.

**Not heard / not verified:** the mix was only measured, not listened to by a human; the stand-in voice's "fade" is spoken "fejd"; Telegram copy not played back on a phone.

**Weakest shot:** the door shot (v05/v06, 12–15.5 s): Kenan stands right in front of Senad in the chair, so the two overlap (breaks "nobody behind a barber chair"); the camera should sit further right or Kenan should walk past the chair, not stop in front of it. Second: the payoff point (21 s) reads small; Kenan's arm toward Edin's phone could be bigger / a closer shot.

**Recommendations (not built, owner decides):** shorten the hook line to land the break at ~2.5 s; closer shot for the point + "48?".

**Licences (Freesound, all CC0, checked on their pages):** applause 160493 (Bansemer), cheer 365132 (SoundsExciting, unused), buzzer 164089 (hypocore), wrong buzzer 331912 (KevinVG207), knock 267931 (anagar), correct 528957 (Beetlemuse), party horn 170583 (audiosmedia), duct tape 223375 (_natiKatz), buzzer-b 259290 (Philip_Daniels). Files in `assets/sfx/dl/`.
