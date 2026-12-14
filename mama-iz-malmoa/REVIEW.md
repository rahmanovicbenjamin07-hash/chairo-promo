# Chairo — "Mama slijeće u dva" · review log

<!-- One section per round, newest at the top. A round = one render you watched + your notes + what was changed.
     Renders are never overwritten: renders/v1.mp4, v2.mp4 … so you can always compare. -->

## Round 1 · 2026-12-14 · renders/v1.mp4 → renders/v1-final.mp4 (first build, edge-tts stand-ins)

**Owner note (applied before animation):** arrivals rewritten — v13 kept; v14/v15 replaced by v14, v14b, v14c, v15, v15b
(Mama asks why he didn't book → "Zvao sam sve, niko se ne javlja!" → she shows how SHE booked: Chairo on her phone, real
client flow Brko Barber → Kenan → Fade → sri 16.12. 12:00 → confirmation; v15b ★ punch on Mama, then the forehead-selfie tag).

**Your notes:**
-

**Shot list (s, from the voice):**
- 0.00–3.0 hook: Haris in the flat holding the video call, red tape MAMA SLIJEĆE / gold U DVA. + flight card MALMÖ → SARAJEVO 14:10
- 3.9 v02 punch into the call: Mama's forehead; "Okreni" → Haris turns the phone; 7.4 her gasp
- 7.8 v03 Haris to camera (narration, mouth closed)
- 10.1 whip into the 3-panel call montage: 10.4 b1 "Pun sam do petka." · 11.9 b2 "Sutra javi." · 12.7 empty counter, ringback · 13.5 v06 Haris drops the phone
- 14.6 whip to Brko Barber (door bell), clock 11:59; 14.9 v07 Kenan with the duster: "Haris? Sjedi…"; 17.1 v08 Haris confused
- 17.6 Kenan lifts his phone → 18.3 punch on the lock screen, Chairo push "Novi termin · Haris: Fade, sri 16.12. u 12:00" (03:12), held through v10 "u tri ujutro"
- 20.2 whip to the chair: cape, trimmer; v11 thought bubbles crossed out on "nemam / podnosi / prste"; v12 Mama bubble waved off
- 25.5 whip to arrivals: board MALMÖ SLETIO → 25.8 v13 Mama scans the fade, green tick + brass stab (26.9)
- 27.2 v14 Haris · 28.5 v14b Mama (bubble) · 29.9 v14c Haris defensive
- 32.0 v15 Mama's phone up in her hand: home screen → 32.35 tap Chairo icon → Kod koga ćeš? Kenan → Fade → Srijeda 12:00 → 34.4 Zakazano ("Vidimo se u srijedu u 12:00.")
- 35.35 v15b ★ punch on Mama with the confirmation in hand · 37.06 forehead selfie (FOTO UI) · 37.6 shutter flash
- 38.1 glass quick CTA over the blurred selfie (all at once): Pošalji ovo svom frizeru / Ko tebi zakazuje frizera, ti ili mama? / Napiši u komentar 👇 / chairo.app → end 41.6

**Built / measured:**
- length 41.63 s (target ~38–40: 1.6 s over; no line rephrased or sped up on its own — 19 lines back to back, gaps already tight)
- mix −14.1 LUFS, true peak −1.9 dBTP · voice over music 10.8–13.8 dB
- `npm run check`: 0 errors, 1 warning (negative z-index on the CTA glass `.sweep`, harmless); 4/4 text checks WCAG AA
- render `hyperframes@0.9.94 render --no-browser-gpu`; final via tools/final.mjs
- whole-file scan every 0.5 s (snaps/scan1/t1.jpg): no empty/glitch frames · freezedetect (1.2 s) 0 · silencedetect (−45 dB/0.3 s) 0
- Whisper on the stand-ins: all lines read right except small slurs (v07 "Karis", v13 "kjenan", v15b tail "ne možeš je")
- voice: edge-tts stand-ins (no ElevenLabs)

**QA fixes this round:** phones scaled down to hand size (flat 0.3, Kenan 0.26, Mama 0.3) and seated in the hands; Kenan's push
held 1.9 s and readable; the cape only shows once Haris is in the chair (was on the empty chair); thought-bubble trails point at
Haris's head; the selfie reframed so both faces clear the shutter bar; ringing phone got a stand; CTA glass darkened (contrast
2.57 → AA); the CTA waits ≥ 1 s after the selfie shutter.

**Not verified:** sound is measured, not heard — the "malmo" synth bed (accordion + brass), ringback, trimmer loop, door bell and
brass stabs are untested by ear; lip-sync is cue-based; Bosnian pronunciation of the stand-ins (b1 uses a pitched-down Goran
because the Serbian voice read Latin as gibberish).

**Weakest shot:** v14–v14c at arrivals (27–31.7 s): two figures on a wide airport plate with only cuts between them, small on screen.
Fix next: tighter two-shots with Mama's suitcase in the foreground and a push-in on v14c's "niko se ne javlja", maybe a tiny
callback inset of the ringing phone. Second: the selfie faces sit low in the frame.

**Edit points:** lines/voices → config.js vo[] + voices; timings → config.js cues; camera shots → lib/world2d.js `SH`;
the app flow → config.js booking + lib/film.js block A; hook copy → config.js hookText/flight; CTA → config.js cta; music → tools/build.mjs style "malmo".
