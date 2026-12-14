# Sin ili kći: v1 brief

Drawn 2.5D cartoon film, 1080x1920, 30 fps, target 34-38 s. Built on `VIRAL-FORMULA.md` (repo root): read it first, especially §3, §4, §6, §7, §9.
Same machine as kod-njenih, completely new story. The owner wants finished renders, no approval gates.

## One line
Filip tells his barber how he lied to a policeman that his wife was giving birth. The man under the hot towel in the next chair is that policeman.

**Hero:** Filip, mid 20s. **Visible problem:** he cut his own hair this morning: one clipper stripe shaved to the skin, right down the middle.
**Stakes / deadline:** tonight he proposes to Ema.
**Why Chairo is the cause:** the only free slot in town is in 20 minutes, so he speeds, gets stopped and lies. Without Chairo there is no film.
**The feared man turns out warm:** the policeman nearly ruins the proposal, then saves it.

## Script (stand-in voices; "Čeiro" for TTS only)
| id | who | line | picture |
|---|---|---|---|
| f1 | Filip | Slagao sam policajcu da mi se žena porađa. | Frame 0: Filip in the barber chair, cape on, the bald stripe in full view, laughing. In the next chair a man lies back with a hot towel over his whole face. He must look like a harmless detail: partly cropped by the frame edge. |
| b1 | Barber Boris | Pravom policajcu? | Boris leans in, amused. |
| f2 | Filip | Pravom. Kapa, značka, lisice. | The camera moves to the next chair, one proof per word: "kapa" = the police cap on the coat hook above the man, "značka" = the badge on the jacket hanging there, "lisice" = the handcuffs on his belt. **PEAK 1, complete by about 6 s.** |
| p1 | Policeman, muffled, under the towel | A je l' sin, ili kći? | One finger lifts the edge of the towel, one eye looks out. Music stops dead. The towel slides off: the policeman's face. Filip's eyes, sweat. **PEAK 2, about 8 s** |
| f3 | Filip (narr.) | Od svih frizera u gradu, on zakazao kod mog. | Frozen two-shot: tiny Filip in the cape, the big policeman sitting up. |
| f4 | Filip (narr.) | Večeras prosim curu, a jutros sam se sam ošišao. | Whip back to the morning. His bathroom: clipper in hand, confident, BZZZ, the stripe. The ring box sits on the shelf. One living gag (the cat on the washing machine covers its eyes). |
| f5 | Filip (narr.) | Jedan frizer ne diže, drugi ne može, a treći se samo smije. | Three fast shops, three colours, camera whips. 1: phone buzzing next to a sleeping barber. 2: a barber with a queue in all chairs, shaking his head. 3: a barber looking at the photo of the stripe on his phone, crying with laughter, slapping the counter. |
| f6 | Filip (narr.) | Na Čeiru jedan slobodan termin, za dvadeset minuta. | Real app on a real iPhone, centred x 540, phone clock 16:40: Boris -> Muško šišanje -> only 17:00 today -> Zakazano. Max 3.2 s. Then Boris's phone for about 0.7 s: "Novi termin / Filip · danas · 17:00". |
| p2 | Policeman | Gdje gorimo? | Road at dusk. Filip in a small car at the kerb, police car behind with its roof lights turning (flat, matte, no glow). The policeman bends to the window, cap on. |
| f7 | Filip | Žena mi se porađa! | He panics and blurts it out (no bubble style change). Then 1 s without words: the police car ESCORTS him at full speed, lights on, to a building with the sign PORODILIŠTE. Filip's face: what have I done. |
| p3 | Policeman | Gospođo, čestitam! | Back in the shop. The door opens and Ema walks in, happy. The policeman, now on his feet, offers her his hand. Filip between them, frozen, stripe still there. |
| a1 | Ema | Na čemu? | **PEAK 3.** Silence. Music stops. The ring box slips out from under the cape and lands on the floor. All three look at it, then at each other. Hold about 1 s: will the policeman give him away? |
| p4 | Policeman | Na prosidbi. | He saw the ring. He saves him. Filip drops to one knee, still in the cape, box open. |
| a2 | Ema | Da. Ali prvo se ošišaj. | She covers her mouth, then points at the stripe. Boris raises the clipper. |
| p5 | Policeman | Drugi put zakaži ranije, pa ne moraš juriti. | The quotable line and Chairo's message. Stern face, then he puts a heavy friendly hand on Filip's shoulder (or salutes). |
| f8 | Filip | Žena mi se porađa! | Whip over a calendar page: SEPTEMBAR. The same road, the same policeman at the window. Filip has a perfect haircut. He points at the passenger seat: Ema, hugely pregnant, breathing hard. |
| p6 | Policeman | Opet? | Deadpan. Then he sees her, his eyes go wide, cap on, lights on. Cut. **Last laugh, callback to line 1.** |
| - | silent | End card, 2.3 s | Copy the kod-njenih end card exactly: chair mark on black circle, "Napiši u komentare", FRIZER, "besplatno", comment icon + arrow. |

Tiny wording changes for rhythm are fine. Don't add lines. Everything natural spoken Bosnian that all of the Balkans understands.

## Peaks
0.0 = 70 · ~6 = 90 (kapa, značka, lisice) · ~8 = 90 (sin ili kći) · 11-20 = gags + app, something new every second · ~23 escort = 80 · ~26 = 90 (Na čemu?) · ~28 = release
· ~31 = quotable · ~35 = last laugh · card. Put the real times in REVIEW.md. App about halfway, under 3.3 s.

## Do not repeat from kod-njenih
Slept-flat hair, moustached bald father, photo on the wall, coach from Beč, pigeon, calendar pages saying PETAK, question mark, bouquet, flat door, TV football.
The policeman must look nothing like Zlatko: tall, square jaw, short dark hair, clean-shaven or stubble, huge eyebrows.

## Owner rules (each one is past feedback)
- Someone speaks within 0.3 s. Open mid-story.
- No floating hands: hand + forearm + sleeve + body, sleeve colour contrasting with the wall. No clipping: clients sit IN the chairs (seat behind, shins/footrest in front); the towel lies ON the face; Filip sits INSIDE the car, door and window frame in front of him; the pregnant belly doesn't pass through the dashboard or belt; a hand never crosses a face.
- No moving mouths. Dialogue = large speech bubbles as in kod-njenih, inside the safe zone, never covering a face. Narration has no bubble. No captions.
- Sign text fits inside its board (PORODILIŠTE, POLICIJA, SEPTEMBAR).
- Realistic iPhones (lib/iphone.js) at x 540; real Chairo screens (lib/screens.js); notifications say who and when, big.
- Flat MATTE, no glow or bloom, also on the police lights: just flip two flat colours, slowly (at most 2 changes per second, small area: no strobing).
- Bright and happy. Warm wood floor in the shop, no checkerboard. Give this shop its own colours, different from Zlatko's cream/blue.
- No religious markers, no flags, no real police insignia or a specific country's uniform. Generic blue uniform + "POLICIJA".
- Safe zones for anything that must be read: x 108-972, y 192-1728; right of x 900 between y 650 and 1600 sits under app buttons.
- Constant motion: breathing, blinking, reactions. The camera acts on words (rise, push, whip, jolt). Hard cuts are rare.
- Music: one real recorded track from the repo, about 21 dB under the voice, dead stops on p1 and a1. No synth, no ambience beds.
- SFX: short, all clearly below the voice, around 25-30 of them. Signature sounds: clipper BZZZ, one short siren chirp (quiet), ring box tick on the floor. Use what the repo has (search every */assets/sfx).
- Never "link u biu"; the end card has no spoken line and no question.
- Prices in €. Dates must agree everywhere: petak 18. decembar 2026, phone 16:40, slot 17:00.
- edge-tts only: Filip bs-BA-GoranNeural (scene voice brighter than narrator), policeman hr-HR-SreckoNeural low and slow, Ema hr-HR-GabrijelaNeural, Boris a lighter, higher Srecko. Never sr-RS. No "!" "?" "." inside a line (dead air).
