# Research for the owner's two ideas, 2027-01-01

About 18 YouTube search phrases, comments under 4 videos, 1 web search. Nobody watched the videos with sound. TikTok and Instagram could not be searched.

| Film | Source | Numbers | What it shows |
|---|---|---|---|
| koji-haris | this exact scene (barber, razor, break-up on the phone) | nothing found | there may be skits on TikTok, we couldn't look |
| koji-haris | "You crashing out too?" (TSwvGVuQfx0) | 16.6M views, 453K likes | a client loses it at the barber; people love the reactions, top comment 94K likes |
| sanjao-sam-wc | "When you see toilet in your dream" (2zQrGfeGsN4) | 4.0M views, 237K likes | "I think almost everyone has experienced this", 6.8K likes; "the part in our dream where we see a toilet is a trap" |
| sanjao-sam-wc | "That's not a sneeze! Barber shop prank" (uf-Bp-fOE6U) | 5.3M views, 38K likes | water all over the barber shop works |

## App facts (`bsaas-app/src`, read only)
- `agenda.ts`: "Označi nedolazak" / "Poništi nedolazak" in the drawer of a termin (`components/agenda-booking-drawer.tsx`, `canMarkNoShow`).
- `notifications.ts`, to the client: "Propušten termin", "Zakazivanje u aplikaciji više nije moguće, nazovi salon da zakažeš."
- `settings.ts`: "Granica nedolazaka" 1 to 20; with the limit at 1: "Sa 1 nedolaskom klijent je blokiran i zakazuje samo pozivom."; the client's row says "blokiran"; the shop can lift it.
