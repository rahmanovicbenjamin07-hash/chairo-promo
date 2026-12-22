# Dobro je · SPEC (built 2026-12-22)
Script and shots: `NARACIJA.md` (approved; the words are final). 48.8 s, 1080×1920, 30 fps. No music.

- **Loop chain:** polite "Dobro je." → how deep does the lie go? → the third says "Nije." → will Kenan find out? → Edin says "Top je." → the third turns up at home → he sends the private message → Kenan knows → he asks again and counts to the third → a real "Dobro je."
- **App action (one):** push → "Kako je bilo?" → "Reci salonu privatno" → text → "Pošalji salonu" → "Poruka je poslana salonu". Then Kenan's message.
- **Files:** `episodes/dj.js` lines, cues, sounds · `episodes/dj-picture.js` shop, tunnel, both flights in, transitions · `lib/tunnel.js` the nested drawing · `lib/bath.js` bathroom + phone states · `lib/app-poruka.js` app screens (ported from bsaas-app) · `lib/arms.js` arms and hands · `lib/cast/cast.js` Edin's hair, turning head, crooked step.
- **Transitions are objects:** 11→12 the mirror turns over and leaves; 19→20 the towel. Since v6 also four straight cuts: into and out of the ear close-up, and out of the mirrors twice (no flight back).
- **Timing:** only through `gap` in dj.js and named cues. `npm run build` → `npm run check` → `npm run render -- -o renders/vN.mp4`.
