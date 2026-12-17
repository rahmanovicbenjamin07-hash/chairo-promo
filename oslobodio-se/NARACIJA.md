# I ti si se oslobodio · script (v1, approved by the owner 2026-12-17; v3 changes from the owner's notes on v2)

Card: `ideas/2026-12-17/ideas.md` §4. Style/engine: kod-njenih (2.5D drawn, no moving mouths, dialogue in bubbles next to the
head, inner voice without bubble, funk track with dead stops). 1080×1920, 30 fps, target ~32 s. Seconds are estimates until the
stand-in voices exist. Feature: Lista čekanja.

## Cast
| Who | Role | Stand-in (edge-tts, free) |
|---|---|---|
| Tarik | mid 20s, overgrown hair; calm, polite, caught. Also the inner voice and the outro | bs-BA-GoranNeural |
| Ajla | his girlfriend, mid 20s; composed, dry, wins the scene | hr-HR-GabrijelaNeural |
| Kenan | barber, Brko Barber; cool, sees everything | hr-HR-SreckoNeural, lower |
| Extras, silent | Kenan's client in the chair | none |

## Lines and shots
| # | s | Who | Line | Picture |
|---|---|---|---|---|
| 1 | 0.0–1.5 | Ajla | Tarik, moramo razgovarati. | Frame 0: café, tight two-shot, both big. She leans in, he lowers his cup. His phone lies by the cup. BZZ on the last word, the spoon rattles. |
| 2 | 1.5–3.3 | Ajla | Nije do tebe, do mene je. | Push down onto the table: phone upright between the cups, real iOS card: **Oslobodio se termin** / `Šišanje · Kenan, pet 18.12. Zakaži dok je slobodan.` |
| 3 | 3.3–5.5 | Ajla | Samo mislim da smo se nas dvoje udaljili. | Close on Tarik: eyes her, phone, her, phone. He nods at the wrong moment. One finger starts dragging the phone to the table edge. |
| 4 | 5.7–9.6 | Tarik (inner) | Kod Kenana u petak u tri, čekam ga od ponedjeljka. | v4: ◀◀ REW (dolazim-27: tracking lines, shake, DJ spin-back, music stops) → Monday, normal evening colours: Petak, 18. decembar · **sve zauzeto** → **Obavijesti me ako se oslobodi** → **Na listi čekanja** → a short ▶▶ back to the café. |
| 5 | 8.8– | Ajla | Ti nisi tu ni kad si tu. | v3: sneaky booking, phone stays ON THE TABLE, no full-screen app. She looks away as she talks: he taps the push, the flow opens, she turns back, he yanks his arm away and grabs his cup. |
| 6 | | Ajla | Slušaš li ti mene? | v3: his hand creeps out again, she leans in, he snaps it back (hand into his hair, innocent). |
| 7 | | Tarik | Slušam. | v3: eyes locked on hers, nodding, his finger finds **Zakaži · 15 KM** without looking. **Zakazano** chimes loud on the table. DEAD STOP. |
| 8 | 14.0–15.2 | Ajla | Šta si sad uradio? | Two-shot. Both look down at the phone, then at each other. |
| 9 | | Tarik | Petak u tri. Čekam ga od ponedjeljka. | v3: caught, then honestly proud; turns the phone on the table towards her with one finger. |
| 10 | | Ajla | Šta, FRIZER?! | v4 (owner): her close-up, she looks from the phone to him. His smile goes. |
| 11 | | Ajla | ★ PREKIDAMO! | v3 (owner; replaces "Eto. I ti si se oslobodio."): hands on the table, the cups jump, music slams back in. She grabs her coat and walks out angry. He looks at her empty chair, then at the phone. |
| 12 | 21.4–24.6 | Kenan | Jedan otkazao, drugi uskočio. Ja nisam ni mašinicu spustio. | Same minute, Brko Barber: Kenan mid-sideburn, his phone on the counter: **Termin otkazan** / `Dino: Šišanje, pet 18.12. u 15:00`, above it **Novi termin** / `Tarik: Šišanje, pet 18.12. u 15:00`. |
| 13 | 24.6–25.8 | Kenan | Raskid? | Friday, clock 15:30. The chair spins to us: Tarik, fresh cut. Kenan with the mirror. |
| 14 | 25.8–26.8 | Tarik | Kako znaš? | His face drops, the cape comes off. |
| 15 | 26.8–29.2 | Kenan | ★ Petkom su ili raskidi ili svadbe. | Kenan shakes the cape out, doesn't look up. Dead stop, then the beat returns. |
| 16 | 29.2–32.3 | Tarik | Pošalji ovo frizeru kod kojeg ne možeš uhvatiti termin. | Glass blur over the still-moving shop. The line in big type + white label **Uzmi Chairo besplatno · link u bio**. |

## Truth
- The push goes out only after a cancellation on a full day, to clients who tapped the button (shot 4 shows it). Nothing is
  held: first to book takes it, and he books himself. Never say or show that Chairo books for him.
- Push texts are word for word from the app (`supabase/functions/send-push/copy.ts`). The real push gives the day, not the time.
- 15:00 instead of the card's 18:00: Brko Barber has a +2 KM doplata on Fri 16–20, so 18:00 would show an amber "+2 KM /
  Zakaži · 17 KM" and look like a fee for the waitlist. 15:00 is the plain 15 KM.
- Story dates: Mon 14.12. joins, Wed 16.12. café, Fri 18.12. haircut.
