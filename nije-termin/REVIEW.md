# REVIEW: Nije bio termin

## Round 1: first build (v1 → v3), 2026-12-15
Built by the subagent from the owner's concrete idea (ideas/2026-12-15 #5), with no approval gates per the standing pref. Engine: jesi-budan copied and adapted (`lib/termin2d.js` world, `lib/film.js` phones + CTA).

**Renders:**
- `renders/v1.mp4`: first full render.
- `renders/v2.mp4`: hook clipper hum audible. The clock now ticks under the whole 10-second decision; before, 0.9 s of dead air. The second music stop is shortened to 0.22 s.
- `renders/v3.mp4` (current): a lead-in tick closes the 0.45 s gap after "malo sa strane?".

### Lines as built
See NARACIJA.md. Film is 30.56 s; the CTA starts at 25.35.

### 70/90 map (real times)
- 0–1.5 s: hook. Banner lit at frame 0, trimmer running.
- 1.65–2.9 s: "Jesam, dođi u 8." over her hearts (the irony).
- 3.2–4.5 s: her room, dress, hearts.
- 4.5–7.1 s: clock at 8 → door → dress → cape throw.
- 7.2–8.7 s: "Šta radimo, malo sa strane?" (first laugh, ~25% in).
- 9–10.8 s: the 10 seconds, then "…samo vrhove." (~35%).
- 12–14.5 s: friends' chat (~45%).
- 14.9–18 s: bio edit + chairo.app (the turn, ~50–60%).
- 18.5 s: "Novi termin" push (proof, ~60%).
- 19.9–24.4 s: same DM → "Zakaži se u Chairu." → ★ "Ne za šišanje, budalo." (~70–80%).
- 24.4–25.3 s: his face drops.
- 25.4–30.6 s: CTA.

### Measured
- `npm run check`: 0 errors. Warnings, inherited from jesi-budan and harmless: `.sweep` z-index −1 (its parent is isolated); `dead_stretch` false positive (the check's sampler doesn't see the world canvas move).
- Loudness: −14.2 LUFS integrated, −2.0 dBFS peak.
- freezedetect (n 0.001, ≥0.3 s): none. silencedetect (−45 dB, ≥0.3 s): none on v3.
- Voice over music: min 17.8 dB (friends at −4 dB), max 51 dB.
- Whisper: every line in order, no gibberish.
- Snapshots checked at the QA times plus 100% face crops: hook, room, punch-in, decision, group chat, night, nod, realisation. Faces are clean: single brows, no doubled features. Phones have hands, true-scale banners, nothing in the bottom 20% except the phone body.

### NOT heard / verified
- Nobody has listened to the mix: comic timing of the dead stops, SFX levels, friends' level.
- The voices are edge-tts stand-ins. Goran is flat on "Šta radimo, malo sa strane?", which needs a sly read.
- Not watched on a phone at full speed. The 0.5 s contact sheet was checked; motion between samples was not.
- Exact frame-by-frame look of the whips/blur.

### Judgment calls (owner may overrule)
1. **Clients.** Tarik (hook, half-done fade) and Edin (payoff, beard). The push names Mirza: `Mirza: Fade, sri 23.12. u 17:00` (app push format).
2. **Room insert.** A 1.25 s Amra room insert after "dođi u 8." shows the dressed-up intent: hearts and the date dress on its hanger. Tarik also glances at her hearts on Kenan's phone (the irony in ~1 s).
3. **Dates.** Tue 15.12 (DM), Fri 18.12 at 20:00 (clock), Mon 21.12 at 11:20 (payoff).
4. **The turn.** Kenan alone in his own chair at 22:40. He deletes "DM za termin" from "Fade · brada · DM za termin" and types "Zakaži se ovdje ↓" plus the link chairo.app on a generic "Uredi profil" screen (not Instagram).
5. **Payoff framing.** Same framing as the hook (callback). Her banner stacks on the Chairo push, then the chat history shows Tuesday's "Jesam, dođi u 8."
6. **Group chat.** "Cure" chat with history: "U petak u 8 idem kod njega ♥", "AAAAA", "Javi sve!!", her "Stavio mi je ogrtač." Then ŠIŠA TE?? and Rekla si da je spoj!!
7. **Second hand.** Jumps 2 s per tick (10 ticks). Purposely not literal.
8. **Music.** First stop at the cape lasts until "samo vrhove" ends (7.07–11.77), filled by clock ticks. Second stop 22.90–24.62 (before ★ through the face drop).
9. **CTA question.** Chosen: **"Koliko tebi dnevno stigne „jesi slobodan”?"** (3 big lines). Alternatives:
   - "Jel i tebi termini stižu u DM?"
   - "Jesi i ti nekom rekao „dođi u 8” bez gledanja?" (more story, less lead-y)

### Weakest shot
The night bio edit (14.85–18.1, ~3.2 s). It's a phone-screen beat with Kenan small above the phone. It reads, but it's the slowest part of the film. If it drags on a phone, cut the delete step (go straight to typing) or shorten the profile reveal.

### Open questions for the owner
- Is the "Ne za šišanje, budalo." ★ landing clear enough as a crush reveal (no romance beyond that)?
- Keep the room insert, or trust the hearts in the chat alone?

## Round 1b: v4 (orchestrator notes), 2026-12-15
**Render:** `renders/v4.mp4` (30.57 s; v3 kept). A first v4 attempt had a JS error from 8.1 to 9.0 s: an edit had commented out the punch-in shot. I deleted it before anyone reviewed it and rendered v4 again after the fix.

**Built:** only the two notes.
1. **Whips without empty frames.** In `lib/termin2d.js` the whip from the room out to the clock shrank from 520 to 120 world units, so she stays in frame, blurred. The whip into the clock shrank from 300 to 90, and the clock-to-door whip in both directions from 520/420 to 90/110. The cut now goes Amra → clock → Amra at the door with no bare wall.
2. **Entrance framed big.**
   - Door shot: `cam(AW0+70, 420, 2.6)`. Her full figure fills about 55% of the frame height inside the door frame.
   - The camera walks with her to the chair (smoothstep tracking). The motion blur is switched off over the walk so her face stays sharp.
   - The cape throw is a two-shot `face(110, KH, 2.2→2.35, 560)`, with Kenan at about 50% of frame height and Amra seated beside him.

**Measured:**
- `npm run check`: 0 errors (the same one inherited warning).
- Loudness: −14.2 LUFS integrated, −2.0 dBFS peak.
- freezedetect and silencedetect: nothing found.
- Audio is bit-identical to v3 (same MD5 of the decoded audio).
- Frame diff against v3 (PSNR per frame):
  - Frames 1–107 and 268–917 are identical.
  - Frames 108–126 (3.6–4.2 s) score PSNR 56–60, which is encoder noise.
  - Frames 130–267 (4.3–8.9 s) are the real changes. Through 8.2–8.9 s the only difference is where the "Šta radimo" bubble sits, because the bubble is placed from the new two-shot.
- Sheets:
  - `snaps/v4/sheet15-3.5-8.jpg` (15 fps): no frame without a person or the clock.
  - `snaps/v4/sheet-0.5s.jpg`: the whole film.

**Noticed, not changed:** at about 3.0 s the hook-to-room whip shows Kenan's phone still leaving the frame over the pink room for one or two frames.
