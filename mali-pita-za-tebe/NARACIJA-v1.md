# Mali pita za tebe · script v1 (2026-12-29) · WAITING for the owner's OK, nothing built

Card: `ideas/2026-12-29-5/ideas.md` §3, evidence `research.md` there (it proves that messages get read the wrong way, not this story).
1080x1920, 30 fps, 2.5D drawn (platio-na-maturi / kod-njenih). No music, no background sound: voices, silence, single effects. Free edge-tts at a normal pace.

**The point in one sentence:** a barber's clients write to him privately in the evening, and his wife reads something quite different into it.
**App test:** they write to him at home, at any hour. In Chairo they book themselves, so nobody has to write to him any more.
**Hero:** Kenan, the barber. **He wants:** to make his pita in peace. **In the way:** clients' messages. **At stake:** peace at home. **Goes wrong:** every honest answer makes it worse.

**[O]** = the owner's story · **[NEW]** = added or changed here, the owner decides · **[S]** = suggestion from the idea session

## Cast
| Who | Role | Free voice |
|---|---|---|
| Kenan | barber, at home, both hands in dough from first to last | Goran |
| Lana | his wife [S], makes the filling beside him; the phone lies next to her | Gabrijela |
| Amra | mother of a client; only text on the phone | – |
| The boy, 7 | only a photo and a voice message | open: no real boy's voice among the free ones, the rough version uses a stand-in |

## Lines
| # | Who | Line | Picture | New fact |
|---|---|---|---|---|
| 1 | Kenan, to us | Kad si frizer, klijenti ti pišu u svako doba. ["klijenti" NEW] | frame 0: hands deep in the dough, the phone beside Lana | the problem |
| 2 | Kenan | Ljubavi, vidi ko je. [NEW] | ping; he lifts two doughy hands | why she reads it |
| 3 | Lana | Amra… "Jesi slobodan u petak?" [O] | she reads, spoon in her other hand | a woman |
| 4 | Kenan | Ma traži termin. [NEW, was "Klijentica."] | kneads on | |
| 5 | Lana | Ti si MUŠKI frizer. [O] | the spoon goes down | |
| 6 | Lana | "Mali pita za tebe." KOJI MALI?! [O] | ping; she stands up | a child |
| 7 | Kenan | Amrin. Sedam mu je. [NEW "Amrin."; "Kol'ko mu je?" out] | kneads on, friendly | his age |
| 8 | Lana | Mi smo u braku TRI! [S] | she counts on her fingers | |
| 9 | Kenan | Znam. Ja ga imam od njegove druge godine. [O, "godine" NEW] | proud of a loyal client | |
| 10 | Lana | IMAŠ GA?! [O] | palm on the table, flour cloud, Kenan is white and kneads on | |
| 11 | Lana | ISTI TI! [NEW, was "Ima tvoju frizuru!"] | ping; she comes round the table and holds the photo beside his head: the same haircut twice | his picture |
| 12 | Kenan | Nego šta! Moje djelo! [NEW, was "ja sam je napravio!"] | he turns his head so that the fade shows | |
| – | – | *silence, about half a second* | nobody moves | |
| 13 | Boy | Kenane, kad ćeš me opet ošišat? Ne vidim tablu! ["opet" NEW] | the voice message plays in her hand | the truth |
| 14 | Lana | …Šišaš ga. [O] | she shrinks back to her own size | |
| 15 | Kenan | Pa šišam ga. [O] Šta si ti mislila? [NEW] | first time he stops kneading | |
| 16 | Lana | Ništa! [NEW] Nek zakaže u Chairu! [O] | she types fast, eyes on the phone; the link goes out | |
| 17 | Kenan | Zakazala, a nisam ni ruke oprao! [NEW] | push "Novi termin", big for 1-2 s | he did nothing, it is booked |
| 18 | Lana | A jesi ti slobodan u petak? [O, grammar] | the phone is dark and quiet, she leans on the table | |
| 19 | Kenan | U pola šest imam malog. [O] | she flicks flour at him, both laugh. End | |
| cta | Kenan, to barbers | Frizeru, nek ti ne pišu kući. Klikni link u bio, tamo imaš aplikaciju besplatno. | sharp on the first sentence, then the blur eases in | |

## Both readings of Kenan's answers
| Line | He means | She hears |
|---|---|---|
| Ma traži termin. | Amra wants a slot (for her boy) | an excuse: he doesn't cut women |
| Amrin. Sedam mu je. | whose boy, how old | a boy of seven, before their marriage |
| Znam. Ja ga imam od njegove druge godine. | he has been my client since he was two | he has had a son for five years |
| Nego šta! Moje djelo! | I made that haircut | I am the father |

## Count
The misunderstanding: four facts in four forms (text, talk, photo, voice). Solved at about 25 s. "Jesi slobodan u petak" twice, the second time from Lana. "Imam" twice, the second time harmless.

## Length
Every line was spoken with the free voices: about 35 s of speech with the inner pauses trimmed (lines 2, 4, 7, 9 and 17 were changed afterwards and are estimated). With 0.2 s between the lines and about 3 s for pings, silence and booking: **about 42 s**. The card's 38 s was too low.
First cut if it must be shorter: "Šta si ti mislila?" / "Ništa!".

## Facts that must agree
- Tuesday evening, 2 February 2027; Friday is 5 February, 17:30 (after the winter holidays, so the boy is at school).
- The photo is from his last haircut, so his hair is short in it. "Opet" and "ne vidim tablu" say it has grown since.
- Kenan's hair and the boy's: same cut, same colour, same parting.
- Kenan never touches the phone. One phone in the whole film.

## App truth (bsaas-app main ae53daf, read 2026-12-29)
- Link: Profil → "Podijeli salon" → "Web zakazivanje" → "Podijeli". The message that goes out: "Zakaži termin u salonu Brko Barber: https://chairo.app/book/brko" (`settings.ts` shareMessage, `web-booking.ts`).
- Push to the barber: "Novi termin" / "{client}: Dječije šišanje, pet 5.2. u 17:30" (`send-push/copy.ts`). A web guest leaves first and last name, so the full name stands there (for example "Amra Begić"), and her contact in the chat has the same name.
- She fills in a form and an email code, so in real life it takes about a minute: a cut or the dough being rolled out has to show that time passes.

## Weak spots, honestly
- Lines 3-12 are one misunderstanding. It holds only if every message is worse than the last and all of it is fast. This is what the rough version has to show.
- The app part (16-17) is the least shareable, as always: about 4 s, no more.
- The last question is close to the end of `nije-termin`, and the link instead of messages is close to `vidio-je`. Keep some days between them.

## Cold read (2026-12-29, a test reader that is an AI too, saw only the lines, not the card)
- Understood the point, all four people and what the app does; the misunderstanding was clear by "KOJI MALI?!" and did not feel stretched to it. Liked best: the photo.
- Changed after it: "Njega imam duže." (unnatural, and open to a dirty joke) → back to the owner's line; "Ma to je za šišanje." → "Ma traži termin."; "Pošalji svima!" out (unclear, a third ending); "Ljubavi" so that the couple is clear at once.
- Still open: it called the app part the point where it would swipe on.
