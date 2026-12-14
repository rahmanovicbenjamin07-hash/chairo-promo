# Kod njenih: v1 brief

Drawn 2.5D cartoon film, 1080x1920, 30 fps, about 31-34 s. Audience: Balkan Instagram/TikTok (clients share it, barbers comment FRIZER).
The owner is away. Build the whole thing to a finished render. No approval gates.

## The story in one line
Dino comes from Vienna with one side of his hair slept flat. Tonight he meets his girlfriend's father. In the barber chair he describes
the father (bald, moustache, shouts at the TV), and the barber holding the clipper is bald, has a moustache and a TV on.

**Hero:** Dino, mid 20s, works in Vienna. **Stakes:** tonight at 20:00 he meets Lana's father for the first time.
**Problem Chairo fixes:** every barber is full or not answering; Chairo shows the one free slot today.
**Why Chairo is also the payoff:** the father likes a man who books and comes on time.

## Script (stand-in voices; write "Čeiro" for TTS only)
| id | voice | line | picture |
|---|---|---|---|
| d1 | Dino | Majstore, sredite me, večeras upoznajem njenog oca. | Frame 0: Dino in the chair, cape on, hair wrecked: one side flat like a wall, the other side standing up. The barber is cropped at the chest: we do NOT see his head yet. |
| z1 | Zlatko | Kakav je? | Still headless. The clipper in hand. |
| d2 | Dino | Kažu ćelav, brkat, i stalno viče na televizor. | Camera rises and reveals one match per word: "ćelav" = the bald head, "brkat" = the big moustache, "televizor" = the TV with football in his shop. Zlatko slowly freezes. **PEAK 90, must land by ~5.5 s** |
| z2 | Zlatko | A kako se zove cura? | Slow and dangerous. Dino still smiles, unaware. |
| d3 | Dino | Lana. | Quick push to the framed photo by the mirror: Zlatko hugging Lana. Music stops dead. Clipper BZZZ. Dino sees the photo in the mirror, eyes wide. **90** |
| d4 | Dino (narr.) | Zaboravila mi je reći da joj je otac frizer. | Frozen two-shot: Dino tiny in the cape, Zlatko looming behind. |
| d5 | Dino (narr.) | Stigao sam iz Beča, deset sati spavao na jednoj strani. | Whip back one hour (clock 17:00). Coach door opens, sign BEČ, Dino steps off and turns his head: flat side, then the wild side. One living gag (a pigeon settles in the hair, or a child stares). |
| d6 | Dino (narr.) | Prvi frizer se ne javlja, drugi kaže petak, a treći ne kaže koji petak. | Three fast pictures, one per barber, each a different barber and shop colour, camera travels between them. |
| d7 | Dino (narr.) | Onda u Čeiru nađem jedan slobodan termin, danas u šest. | Real app screens on a real iPhone, centred x 540: salon Zlatko -> service -> times where only 18:00 is free -> Zakazano. Zoom per tap, no still hold after a tap. Then flow straight to Zlatko's phone on the counter: "Novi termin / Dino · danas · 18:00". |
| z3 | Zlatko | Ćelav, kažeš? | Back in the chair. The running clipper comes down over the MIDDLE of Dino's hair, very close. **90.** Cut on the buzz before contact: did he shave him bald? |
| d8 | Dino (narr.) | U osam sam pozvonio. | The flat door, 20:00. Dino from the front with a big bouquet hiding his whole hairdo. Rehook: we want to see the hair. Only the eyes show. |
| l1 | Lana | Ko te ovako sredio? | Door opens, Lana. The bouquet comes down: a perfect clean haircut. |
| z4 | Zlatko | Ja. | Zlatko steps into the doorway behind her, arms crossed, same moustache, shirt and cardigan. Dino stiffens. |
| z5 | Zlatko | Ko zakaže i dođe na vrijeme, taj mi može biti zet. | Beat of tension, then a heavy friendly hand on Dino's shoulder. Quotable line. |
| z6 | Zlatko | Ma kakav faul! | He whips round to the living-room TV and shouts. Dino and Lana look at each other, then Dino looks at us. Callback to d2. |
| - | silent | End card, about 2.3 s | Chair mark on a black circle, "Napiši u komentare", big FRIZER, "besplatno" pill, comment icon/arrow. Copy the latest one from ne-javljaj-se. |

Small wording changes for rhythm are allowed; do not add lines. Every line must be natural spoken Bosnian.

## 70 / 90 map
0.0 = 70 (hair + "večeras upoznajem njenog oca") · ~4-5.5 = 90 (the description matches the barber) · ~8 = 90 (Lana photo, BZZZ)
· d5-d6 = 70 with a gag every ~1.5 s · d7 = 75 (the only slot) · z3 = 90 · d8 = question (the hair?) · l1/z4/z5 = three small peaks · z6 = the laugh · card.
No stretch over ~1.5 s without something new. In REVIEW.md write this map with the real times.

## Do not repeat
Already used in ja-sam-prvi / dijaspora*: queues outside a barber, a locked door, "a ovako izgledam", wedding photos, a photo on mama's wall, VHS rewind, walking past a queue.

## Owner rules (all have been given as feedback before; breaking one means a redo)
- Someone speaks in the first second. Open mid-story.
- No floating hands: every hand has a forearm, sleeve and body. No clipping: the client sits IN the chair (seat behind him, shins/footrest in front), Zlatko stands behind it. Nothing pokes through the cape, the door frame or the bouquet.
- Moving mouths are not used. Dialogue gets speech bubbles: centred, large, inside the safe zone, in the same style as earlier films. Narration (d4-d8) gets no bubble and no captions.
- Mouths are never open on the narrator.
- Text on signs and boards fits inside its panel.
- Phones are realistic iPhones (lib/iphone.js), at x 540. App UI = the real Chairo screens from lib/screens.js. Notifications are big and say who and when.
- Flat MATTE colours, no glow, bloom or sheen; bright and happy overall. Warm WOOD floor in the shop, never black-and-white checkerboard.
- No snow lying on props or on people's heads as a blob. No religious markers of any kind. No flags or politics.
- Safe zones: x 108-972, y 192-1728 for anything that must be read; right side x > 900 between y 650-1600 has app buttons.
- Constant motion: every person breathes, blinks, reacts. Camera flows (pan, push, whip) between scenes; no slideshow cuts.
- SFX always below the voice. No synth music, no ambience beds. Use a real recorded track already in the repo.
- Never "link u biu". The end card has no spoken line and no question.
- edge-tts voices only: Dino bs-BA-GoranNeural, Zlatko hr-HR-SreckoNeural (lower, slower), Lana hr-HR-GabrijelaNeural. Never sr-RS. Avoid "!" "?" "." inside a line (dead air).
- Prices, if shown, in €.
