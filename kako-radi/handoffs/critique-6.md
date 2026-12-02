# Critique of v6 → fixes for v7 (orchestrator, 2026-11-29)

Master shop: `stefan` (Barbershop Stefan, MICA). Narration, captions and opening speed are NOT to be touched (the user will redo them).
Rejected critic notes: "Dobro došli u salon…" is real app copy (the app avoids gendered verbs); keep it. "Fade, brade" is fine (plural); keep it.

## Must fix (ranked)
1. **Stripes read as grey selection boxes** (Zakazano label, "Vidimo se u petak u 17:30." headline, Dan row, the notification, Pomjeri/Otkaži). House rule: a clearly visible WHITE stripe that PASSES over the key text, and the text keeps its colour. Make it a bright, soft-edged, slightly skewed white band (~40–60% opacity) sweeping across, with the text drawn ABOVE it at full colour. No static box resting behind or over text, and no washing out labels.
2. **"Zakaži termin" highlight**: drop the heavy white outline ring and the grey bar along the top edge; use the same sweep (it may pass behind the filled button if a band over it hurts contrast, but no ring).
3. **Mirror shot 8.2–9.5 s**: the barber chair is a huge black block filling the lower ~60% of the frame. Recompose: smaller/further chair or crop so the code card + mirror lead; the frame should feel light, with the card the hero.
4. **Code legibility while typing (9.5–13.5 s)**: without sound the viewer should still connect the card's code with the typed code. Keep the card readable longer before the rack focus, and/or keep it less blurred and visible beside the phone while typing (no duplicate copy of the card on screen). Move the Nastavi tap dot so it doesn't cover the button label.
5. **End card = two brands meeting**:
   - The shop side gets an identity: reuse the shop's green sign plate with brass border (the one over the mirror) as the shop's mark, holding the name.
   - Make the "×" bolder and ~1.5× larger.
   - Centre the whole cluster vertically (around y 700–1400). The bottom 40% is empty now; keep everything above y 1500.
   - Hierarchy: lockup first; "Kod salona: MICA" second-largest (the code is the call to action); slogan smaller.
   - Wording: "Termine sad zakazuješ u aplikaciji Chairo" (avoids declining the name; "preko Chairo" is ungrammatical). The mirror card "Zakaži preko Chairo" → "Zakaži u aplikaciji Chairo" or just "Chairo" with the chair mark, whatever fits.
6. **"Videno" → "Viđeno"** in the messenger (~3.3 s).
7. **26.37–26.43**: the phone screen goes black but the status-bar icons stay bright. Fade them out with the screen (or dissolve straight to the lock screen).
8. **29.3–29.9**: the notification just fades away, leaving a bare wallpaper. Add a tap on the notification (tap dot + soft click) that opens the app, which then animates in from the notification.
9. **14.1 s mirror → app**: the background jumps from the salon to a flat green wall and the wall/floor line jumps up over ~6 frames. Make it one smooth move: e.g. the blurred salon cross-blurs/slides into the app stage with the horizon line continuous, or keep a blurred salon behind the phone through the app part. No line jumps.
10. **Messenger 2.0–6.0 s**: mostly empty. Push in so the phone is ~60% of the frame width (keep the full phone in frame with margin, top ≥ ~180 px) and add a second unanswered client bubble sent a bit later (e.g. "Halo?" or "??"), both "Viđeno", to sell the frustration.
11. **Turn 6.0–8.2 s**: static "Chairo" wordmark for ~2 s in the upper third. Keep the timing (voice-bound) but give it life: add the chair mark drawing in beside or above the wordmark (same mark as the end card), centre the lockup, add a slow continuous push. Keep the thin bar below the letters.

## Process for this round
Fix all of the above, then build (SHOP=stefan) → check (0 errors) → snapshots of every changed moment → look → frame audit around changed transitions → render `renders/v7.mp4` → final `renders/kako-radi-v7-final.mp4`. Contact sheet `snaps/v7/contact-sheet-1.jpg`. Quick per-shop fit check with `npm run shops:snap` (no renders) to confirm the new end card + sign plate fit all 7 names, esp. "Frizerski Salon “STILL”". REVIEW.md round 6.
