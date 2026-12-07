# 37 frizura — review log

## v1 (2026-12-06)
Built straight from the approved idea (product-placement storytime): Amar books the only free slot (Sat 08:00) through a salon's
Chairo web link, falls for the barber Lejla, rebooks every Saturday until she offers him a stalni termin; visit 37: "Brate, nemam ti
više šta šišati." → "Onda me vodi na kafu." → wedding photo in her salon = frame 0 (loop). CTA: comment question. 52.1 s.

**QA rounds before render** (snapshots every 0.5 s, then the changed moments):
- The hair read as hedgehog spikes → the high-frequency spike term replaced by soft, low-frequency clumps (now: thick curly hair).
- In the mirror two-shots Lejla stood directly behind him (face hidden, arms as tubes across the lens) → she stands beside the
  chair, three-quarters to the camera; the clipper is at his near temple; the comb sits on top of his head.
- The flat mirror shot was a giant face → a wider mirror shot (the clock at 23:40 and the suit on the door are in frame).
- Photo hook: the push ended on one face filling the screen → a smaller push. The wedding framing now holds both heads.
- Groom: the bow tie and flower floated in front of the chest (seen low on the belly) → placed on the chest surface, with a white shirt V
  and satin lapels.
- Door: the camera sat in Amar's head; Lejla turned the wrong way → she turns to the door; the camera is over his shoulder (his hair at
  the left edge); a slow push on her face.
- Apron: an extruded flat cap sank into her chest (a white hole) → a body-following grid.
- Lock screen time 17:42 contradicted the 08:xx chair scene → 08:21.

**Measured:** `npm run check` 0 errors. Mix −14.1 LUFS, −1.8 dBTP; voice over music ≥ 20.5 dB.
**Not verified / not heard:** final voices are edge-tts stand-ins (Goran for Amar, Vesna for Lejla). The ElevenLabs sheet comes after
approval. I did not listen to the synth romance music by ear.
**Weakest shot:** the s5 chair shots (36–41 s): Lejla's arms are long cylinders reaching over his head. Second weakest: Amar's bald
head reads egg-shaped.
