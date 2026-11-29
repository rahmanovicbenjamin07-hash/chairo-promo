# Council: build (producer lens) 2026-11-29 round 2

| # | score | veto |
|---|-------|------|
| 1 | 8 | |
| 2 | 6 | |
| 3 | 9 | |
| 4 | 4 | |
| 5 | 6 | |
| 6 | 5 | |
| 7 | 8 | |
| 8 | 7 | |
| 9 | 5 | |
| 10 | 4 | |
| 11 | 6 | |
| 12 | 9 | |
| 13 | 6 | |
| 14 | 6 | |
| 15 | 4 | |

No hard vetoes: every pitch uses a real feature and is barber-aimed. Watch-outs below.

## Top 5 reasoning
- **3 (9):** The "Slobodno · 30 min" row is a real Raspored element, and phone-led is the quality bar. It is one screen, one benefit (the gap becomes bookable), and screens.js should already have Raspored.
- **12 (9):** Client booking flowing into Raspored reuses the zakazivanje screens plus the "Novi termin" push, and the poruke-vs-chairo-b structure carries over almost unchanged. A one-day build is realistic.
- **1 (8):** Analitika busy days is a single screen. The risk is that Analitika may not be in screens.js yet, so a day is needed for the new screen. Phone-led makes it a bar chart reveal with a white-stripe highlight on the best day.
- **7 (8):** Profile services and KM prices exist, and the "koliko je fade?" hook is concrete. It can be done as a split of a question versus the profile screen. It needs a profile-editing screen or the booking service list, both of which exist.
- **8 (7):** The "two clients, one chair" pain contrasts with free-slot-only booking. Beat grid is a proven format. The sveska visual is easy, and the Chairo side needs only a slot picker.

## Notes
- **4, 15 (4):** 3D room is the heaviest format and was built for one specific scene. New scenes (shop opening, bed) mean new modelling. Not a one-day job.
- **10 (4):** The "ko je sljedeći" queue is a stretch. Danas lists booked times, not a walk-in queue. Reframe to booked times or drop it. Flat illustration of a crowded waiting area also adds new assets.
- **11 (6):** The comment-bait hook asks the barber for a number, and then Analitika has to pay it off in a short film. It is a mix of two CTAs, so the ending may clash with the standard "FRIZER" CTA.
- **6 (5):** The "empty-day home fills up" claim is only partly true. Clients joining by name is real, but the app doesn't market the shop to strangers. Keep the copy to "klijenti te nađu po imenu", with no promise of discovery.
- **13 (6):** Real (price shows on the next booking), but the beat is a small diff and the payoff is weak. Check that no copy implies clients are notified of the change, because there is no broadcast.
- **5 (6):** The scenario is fine, but "nothing to reply to" has to be shown by a push on a phone lying on the counter. Clean to build, but the idea is the same as the earlier Novi termin push that was not picked.
- **9, 2 (5, 6):** Both rely on Analitika and overlap with 1. Pick only one Analitika film.
- **14 (6):** Flat illustrated like poziv, so reuse is high. The gag (handwriting) is weak against the app benefit.
