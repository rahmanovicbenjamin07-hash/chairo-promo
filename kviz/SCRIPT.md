# Kviz: script (v1, 2026-12-11)

The owner's brief:
- A buzzer quiz show, in the spirit of the buzzer quizzes the owner described: contestants stand at podiums with a button, start spamming it two words into the question without knowing the answer, then give stupid answers.
- The question comes from idea #8: "Koliko poruka treba da se zakaže jedno šišanje?" → 11 → "a sa Chairom?" → 0.
- Style and structure come from ja-sam-prvi; its script does not:
  - the drawn 2.5D multiplane world;
  - one designed headline on frame 0;
  - speech bubbles for the contestants;
  - the real app on a real iPhone;
  - a music stop on the comic beat;
  - a running gag that loops back;
  - a share + comment CTA ≤ 3 s.

The show is "KO ZNA, ZNA?" (invented).

**Cast:**
- **Host:** burgundy suit, mic, cue cards.
- **Braco:** the loud guy from ja-sam-prvi (red beanie, moustache).
- **Nana:** grey bun, glasses.
- **Kenan:** the barber, in an apron. He is calm and never presses.
- **Mirza:** the client from the chat, sitting in the front row.

## Loop chain

| loop | stakes / question | viewer assumes (A) | snap (B) | rehook |
|---|---|---|---|---|
| 1 | "Pitanje za hiljadu maraka." How many messages? | the buzzers know | Braco + Nana spam the buttons before the question is even asked | "Nisam ni završio!" |
| 2 | the question on the board | they know | "Jedna!" / "Nijedna, sine! Ja muža šišam sama." (the pot haircut) | Kenan has not pressed once |
| 3 | "A frizer?" | he doesn't know | "Jedanaest." + the proof: this morning's chat, 11 messages for one haircut (the 11th moves it) | "Za dvije hiljade: koliko, ako imaš Chairo?" |
| 4 | double or nothing | some number (they spam again: "Pet!", "Tri!") | "Nula." (the music stops) → Mirza, in the audience, books himself in the app; Kenan just gets "Novi termin"; free | 2000 KM, confetti |
| 5 | the win | over | Braco slams the button once more: "Jedanaest!" (the old question's answer) | CTA |

## Lines (edge-tts stand-ins: host = Goran, Braco = Srećko, Nana = Vesna −18 Hz, Kenan = Nicholas)

| id | who | line | time (s) | picture |
|---|---|---|---|---|
| l01 | host | Pitanje za hiljadu maraka. | 0.00–1.33 | Frame 0: the host at his desk; Braco's fist already twitching over his button. Headline: red tape "PITANJE ZA" + gold label "1000 KM". |
| l02 | host | Koliko poruka | 1.39–2.25 | On "poruka": a whip to Braco + Nana slamming their buttons (beeps, gold podium lights); the board shows 1000 KM. |
| l03 | host | Nisam ni završio! Koliko poruka treba da se zakaže jedno šišanje? | 2.75–6.21 | The host, angry. Tilt to the board: the question. On "jedno" they slam again. |
| l04 | Braco | Jedna! Brate, imaš li danas? | 6.51–8.28 | Braco close, in a bubble; wrong buzzer, red X on his podium. |
| l05 | Nana | Nijedna, sine! Ja muža šišam sama. | 8.70–11.12 | Nana, in a bubble. On "Ja": a whip to her kitchen: dedo with a pot on his head while she snips. On "sama" the pot flies off: a bowl cut with a bite out of it. Wrong buzzer. |
| l06 | host | A frizer? | 11.42–12.03 | A whip back to the studio, a push to Kenan. |
| l07 | Kenan | Jedanaest. | 12.15–12.91 | One calm press, in a bubble. |
| l08 | Kenan | Evo, samo od jutros, za jedno šišanje. | 13.03–15.51 | He holds his phone up: the chat with Mirza. 11 messages pop in, and the gold counter by the phone counts 1 → 11. |
| l09 | host | Tačno! A za dvije hiljade: koliko, ako imaš Čeiro? | 15.81–18.62 | The board: 11 ✓ TAČNO, then "2000 KM · A SA CHAIROM?". On "koliko" Braco + Nana spam again. |
| l10 / l11 | Braco / Nana | Pet, brate! / Tri, sine! | 18.78–20.52 | Two-shot with bubbles, wrong, wrong. |
| l12 | Kenan | Nula. | 20.82–21.28 | Close on Kenan (smirk). The music stops dead and the camera pulls back to the shocked studio. |
| l13 | Kenan | Klijent u Čeiru izabere mene, vidi samo slobodne termine, i sam se zakaže. | 21.70–26.56 | Over Mirza's shoulder in the front row, his phone in his hands, the real app: Kenan → Muško šišanje → only free times → Sub 17:00 → Zakazano. The music is back. |
| l14 | Kenan | Meni samo stigne: novi termin. I besplatan je. | 26.68–29.94 | Kenan holds his own phone: the lock screen, ONE real banner "Chairo · Novi termin · Mirza: Muško šišanje, sub 12.12. u 17:00". On "besplatan" the Chairo "Besplatno" sticker slaps onto his podium. |
| l15 | host | Dvije hiljade maraka! | 30.06–31.18 | Confetti; the board reads 2000 KM KENAN; Kenan laughs. |
| l16 | Braco | Jedanaest! | 31.48–31.99 | Braco slams his button, one question late. |
| l17 | host | Pošalji ovo frizeru, a ti napiši koliko je tebi trebalo poruka. | 32.09–35.21 | Pull back to the wide studio. End card all at once (≈ 3 s): Chairo, "Koliko je tebi trebalo poruka?", "Napiši u komentar 👇", "Frizeri: Chairo je besplatan · link u biu". |

The film is 35.8 s long. Music: "music-funk" (the real recorded Epidemic track in the repo's sfx/es set), stopped from "Nula." until Mirza's phone. The quiz sounds are quiet one-shots:
- a short button beep (`assets/sfx/q/beep.wav`, made with ffmpeg);
- `wrong.wav`;
- the desk-bell ding (from recepcija);
- sparkle + bell on the win.
