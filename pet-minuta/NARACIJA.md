# Balkanskih 5 minuta: narration

The machine copy is `config.js → vo[]`. The stand-in voice is edge-tts Vesna (+15 %). "Ceiro" is the spoken spelling of Chairo.
The ElevenLabs prompt sheet comes only after the video is approved.

| id | line | picture |
|---|---|---|
| v01 | Klijent ti napiše: evo me za pet minuta. | Frame 0: pushed into Kenan's chat with Amar, the two bubbles big and centred (the phone's top edge over the blurred shop). His "Čekam te u 17h 👍" (✓✓ 16:50) and Amar's "Evo me za 5 minuta 🏃" (16:55) are already there. A soft ping, and a white stripe passes over Amar's bubble. |
| v02 | I ti čekaš. | The camera pulls back to the whole phone on "čekaš", then the phone drops away and the camera pulls back. Kenan stands by the empty red chair with the cape over his arm. The analog wall clock shows 17:00, and he glances up at it on "čekaš". |
| v03 | Kafa ti se ohladi. | A hard cut to the espresso from slightly above (the dark coffee, the crema), crisp steam wisps over the oak slats. The steam thins out and stops on "ohladi", and the clock starts to race. |
| v04 | Napada snijeg. | A hard cut to the two-shot: the big window on the left, Kenan in his own chair on the right, arms crossed under the cape, a foot tapping; the camera rises a little, then dollies in. Heavy snow falls outside, snow piles on the window bars, the sky turns overcast grey and the clock hands blur. |
| v05 | Prođe proljeće, prođe ljeto… | Inside the same orbit, the snow melts, pink blossoms come out, then summer green and sun. Autumn leaves turn orange and fall. Days flicker by and the light changes colour with each season. The plant on the sill grows and then wilts. Cobwebs grow and dust floats in the room. Kenan's arms slacken into his lap, his head droops, and he is asleep by autumn. |
| (gap) | | A cut to his sleeping face. His phone pings on the trolley and his eyes open. |
| v06 | A onda stigne: brate, izvini, nešto mi iskrslo. | The chat cuts in. The old messages now sit under "3. decembar 2026.", then "Danas", and "Brate izvini, nešto mi iskrslo 🙏" lands on "brate". There is a slow push in for the laugh. |
| v07 | Sa Ceirom, to se ne dešava. | The phone flies past the camera, then at once: the logo, "Chairo" and the yellow "Besplatno" pill appear all at once over the blurred present-day shop, where Kenan is cutting a client. |
| v08 | Klijent dva sata prije dobije podsjetnik, | The brand card flies past the camera, then the client's lock screen at 15:00 comes in and settles as The real push lands on "dobije": "Termin uskoro", "Šišanje · Kenan, danas u 17:00". |
| v09 | a ako ne dođe, ti jednim klikom označiš nedolazak. | A rail pan to Kenan's Raspored, where Amar is at 17:00. A tap on "ti" opens the drawer, and a tap on "klikom" hits "Označi nedolazak". At once the NEDOLAZAK pill appears, "Nedolasci klijenta" goes from 1 to 2 and the button reads "Poništi nedolazak". |
| v10 | Još jedan, i više ne može sam zakazati. | A rail pan back to the client's Home ("Kenan Barber", the hero card "Prošli put prije 34 dana / Vrijeme je za šišanje?", "Zakaži ponovo"). The amber card "Još jedan nedolazak" ("Još jedan propušten termin i termine ćeš moći zakazati samo pozivom salonu.") pops in, the camera pushes into it, and a stripe passes over the text on "više". |
| v11 | Pošalji ovo onom ko uvijek kasni pet minuta. | A messenger share sheet with this video. Tap Amar, then tap "Pošalji". The chat opens with the video bubble (✓, then ✓✓), typing dots appear, and Amar replies "Evo me za 5 minuta 🏃" at 16:55. The chat scrolls so his bubble sits where frame 0's does, and the camera pushes back into frame 0's framing, which closes the loop. |

App copy sources (bsaas-app):
- `agenda.ts`: drawer.markNoShow, undoNoShow, clientNoShows, reference.
- `bookings.ts`: noShow.lastChanceTitle, lastChance, status.noShow, list.bookAgain ("Zakaži ponovo").
- `home.ts`: hero.lastVisit ("Prošli put prije {{count}} dana"), hero.timeFor ("Vrijeme je za {{service}}?"), rebookSubtitle; the lastVisit HeroCard in `screens/home.tsx`.
- `send-push/copy.ts`: booking_reminder (the "soon" kind) is titled "Termin uskoro", with the body `${service} · ${barber}, danas u ${time}`.
