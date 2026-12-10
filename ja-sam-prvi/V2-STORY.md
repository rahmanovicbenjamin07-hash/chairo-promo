# Ja sam prvi v2: rebuilt on the owner's story framework

The owner's rule, for every film from now on:
1. **Stakes:**
   - a character to root for;
   - something at risk;
   - urgency.
2. **A big question** that the context makes pop up.
3. **A head fake:** the stakes and the question make the viewer assume A, then the story snaps to B.
4. **A rehook:** the next loop opens straight away.

Good stories have one loop. Great stories have cascading loops.

What v1 lacked:
- No hero. Emir only appears at 16 s.
- No personal stakes. The 750 KM belongs to Leo and is abstract.
- No open question.
- 6–16 s is pure explanation, the same flat middle that lost viewers in Dijaspora v9.

v2 keeps the world, the style, the app flow, the CTA and the "ja sam prvi" gag. It changes the story.

## The hero and the loop chain

**Hero:** Emir, a young guy living in Munich, home for December. He is the narrator, so his mouth stays closed: no lip-sync, the VO is his inner voice.
- **Last year:** wild, overgrown hair and beard, a suit in a garment bag over his shoulder, a suitcase.
- **This year:** neat fade.

| loop | stakes | question | viewer assumes (A) | snap to (B) | rehook |
|---|---|---|---|---|---|
| 1 | His brother's wedding is tomorrow, he is the kum, and look at his hair. One day. | Will he get a haircut in time? | He'll be first at 08:00 | 50 diaspora guys are already there, all "first" | "50 of us and one Leo": will Leo get to him? |
| 2 | The day burns, the queue shrinks, the clock runs to 20:00 | Does he get in? | He's next, he made it | Leo locks the door in his face | The wedding photo: did he really go like that? |
| 3 | The photo still hangs on mama's wall: everyone neat, the kum wild | (laugh) What about Leo? | — | Leo sent 50 people home: −750 KM | "Ove godine, ženim se ja.": his own wedding, higher stakes |
| 4 | His own wedding, 24. 12. 2026. Same day, same queue | Will it happen again? | 07:59, the queue is back and Emir's spot is EMPTY, so he overslept or gave up | Three weeks ago, from Munich, he booked Leo in Chairo for 10:00 | Leo's side: free, and the booking just arrives |
| 5 | 10:00, Emir walks past the whole queue | — | The loud guy: "Ja sam prvi!" | Emir (VO): "Ja sam prvi." The door opens for him | CTA + the new neat wedding photo next to the old one |

## Script v2 (Emir = narrator; loud guy = the same voice as v1)

Use stand-in edge-tts voices as in v1: Emir is Goran, the loud guy is Srećko. Spell "Chairo" as "Čeiro" and "Chairu" as "Čeiru" for TTS.

| id | voice | line | picture (every line gets its own picture) |
|---|---|---|---|
| v01 | Emir | Sutra sam kum na bratovoj svadbi, a ovako izgledam. | **Frame 0:** a close shot of Emir in falling snow: wild hair, tuxedo bag, a suitcase. Headline from frame 0: **"SVADBA JE SUTRA."** (all at once). He looks at his reflection in a shop window or a car mirror. |
| v02 | Emir | Imam jedan dan, i dolazim prvi. | Emir sprints down the snowy street with the suitcase bouncing; the clock reads 07:58. Leo's sign is ahead; he is grinning. |
| — | (no VO, about 0.4 s) | | **The turn:** the camera swings around the corner and the crowd is pressed on the glass at 07:59, with German, Austrian and Swiss plates. Headline **"OVO NIJE BLACK FRIDAY."** all at once (keeps the owner's "not X, it's Y" hook). Emir skids to a stop at the back. |
| v03 | loud guy | Ja sam prvi, brate! | The loud guy (red beanie, as in v1) shoves his hand in the air at the front. |
| v04 | Emir | Pedeset nas iz Njemačke, i jedan Leo. | 08:00. Leo unlocks the door and the crowd floods in. Leo is squashed flat against the wall (CLOSE, not wide: this was a weak shot in v1). |
| v05 | Emir | U osam navečer, konačno sam sljedeći, | The clock races 08:00 → 20:00, the queue shrinks around Emir, and the window goes dark outside. He reaches the door, hopeful, with the suit bag clutched. |
| v06 | Emir | a Leo zaključa vrata. | ZATVORENO slaps onto the glass right in his face and the lights go off. Hold Emir's face about 0.3 s (the hit), then cut. |
| v07 | Emir | Ta slika i danas visi kod mame na zidu. | Mama's living-room wall with a framed wedding photo: the groom and guests are neat, kum Emir has the wild hair. Slow push-in. Mama (drawn) shakes her head. No religious markers anywhere (no church, mosque or crosses): suits, flowers, a cake. |
| v08 | Emir | A Leo je vratio pedeset ljudi, to je sedamsto pedeset maraka. | Back at Leo's: the register and the price board, 50 × 15 KM = **−750,00 KM** (reuse v1's register). |
| v09 | Emir | Ove godine, ženim se ja. | The calendar flips 2025 → 2026 (reuse). Then a wedding invitation: "Emir & Amra · 24. 12. 2026". |
| v10 | Emir | I nisam ni došao u osam. | 23 Dec 2026, 07:59: the same queue and the same loud guy. The camera searches the crowd and Emir's place is empty. The viewer should fear the worst. |
| v11 | Emir | Jer sam iz Minhena, u Chairu, izabrao Lea, šišanje i termin u deset. | **The reveal:** Munich, three weeks earlier, Emir on the sofa with his phone. Use the REAL app flow from v1 (Leo → Muško šišanje → slot 10:00 on 23 Dec → done). Phone centred at x 540; zoom between screens with camera flow, not hard cuts. |
| v12 | Emir | Chairo je Leu besplatan, i termin mu sam stigne. | Leo, mid-haircut, glances at his phone on the station: one "Novi termin · Emir · 23.12. 10:00" push (fix v1's weakest shot: show LEO CUTTING with the phone small in the scene, not a full-frame lock screen of six pushes). |
| v13 | loud guy | Ja sam prvi! | 10:00, 23 Dec 2026: Emir, now with a neat fade, walks past the whole queue. The loud guy shouts at him. |
| v14 | Emir | Ja sam prvi. | Leo opens the door for Emir only, with a nod or wink. Emir's mouth stays closed: a calm smirk. The queue's jaws drop. |
| v15 | Emir | Pošalji ovo svom frizeru, a ti napiši iz kojeg si grada. | The end card over mama's wall, where the NEW neat wedding photo now hangs next to the old one (the visual payoff). Same end-card texts as v1: Chairo, "Iz kojeg si grada?", "Napiši u komentar", "Frizeri: Chairo je besplatan · link u biu". **≤ 3 s.** |

Length target: about 34–38 s. Every loop must keep moving, with no explanation stretches. If it runs long, trim pauses and speed (rate ≤ +21 %) before cutting lines. The loop chain must survive.

## Keep (house rules)
- Drawn 2D multiplane with parallax. The same world and characters as v1.
- No captions or subtitles. Only the two headlines, each shown all at once.
- Matte colours.
- The narrator's mouth stays closed.
- The phone is centred at x 540.
- TikTok/IG safe zones (`tools/safezone.mjs`).
- The ending is ≤ 3 s.
- Real music, not synth, and no ambience beds; SFX are quiet.
- No religious sounds or markers (this matters for the wedding).
- Money only as on-screen arithmetic.
- Camera flow between scenes; something always moves.
- `config.js` cues come from the voice words (`L.w`); no raw seconds in `film.js`.
- Render as `renders/v2.mp4`; never overwrite v1. Then `final`, plus `video/Ja sam prvi v2.mp4` and the `(TikTok)` copy (same ffmpeg settings as v1).
- Log the round in `REVIEW.md`. Update `SCRIPT.md` and `POST.md`. The pinned comment can change to fit the new story, e.g. "Minhen. Ja sam se ženio 24. 😅".

## QA before delivery
- Frame 0 must read with the sound off: Emir, the hair, the suit bag, "SVADBA JE SUTRA."
- Check that each head fake lands:
  - the crowd reveal;
  - the door slam in his face (hold about 0.3 s);
  - the empty spot;
  - the Munich reveal.
- Frame sweep: 1 per second, plus every 0.25 s around each snap.
- freezedetect and silencedetect.
- −14 LUFS.
- Safe-zone sheet.
- End card ≤ 3 s.
- Weakest shot named in `REVIEW.md`.
