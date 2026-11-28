# Chairo — Pomjeranje termina (narration)

Length: ~45 s (41.6 s of voice and pauses, plus a 4 s silent end card).

## Voice prompt (for ElevenLabs or any TTS)

> Soft, warm female voice, native Bosnian (Sarajevo) accent. Calm and friendly, like a friend
> explaining something, not an advert. Normal pace, short natural pauses at "…" and "—".
> Slightly concerned during the problem, relieved and warm from "tu smo da pomognemo" on.

Used in the current render: ElevenLabs premade voice "Sarah" (EXAVITQu4vr4xnSDxMaL),
model eleven_v4, language bs, stability 0.55, similarity 0.75, then sped up to 1.15×.

## Script (one line = one take; read "17:30" as "pola šest")

| # | Scene | Text |
|---|-------|------|
| 1 | Shop | Zamisli da si frizer. |
| 2 | Shop, Dino's appointment card | Dino je zakazan u pola šest… |
| 3 | The phone buzzes | …a tebi iskrsne nešto hitno. |
| 4 | Messenger: "Poslano", never read | Pišeš mu na brzinu… ali on poruku ne vidi. |
| 5 | Closed shop, Dino at the door | U pola šest — on je pred zatvorenim vratima. |
| 6 | Dino walks away | Došao je uzalud. I više se ne vraća. |
| 7 | Turn card | Ako ti je ovo poznato… |
| 8 | Turn card | tu smo da pomognemo. |
| 9 | Barber app: Raspored → Dino → Pomjeri | Otvoriš Dinov termin i dodirneš „Pomjeri". |
| 10 | Predloži novo vrijeme: Sutra, 17:30, Pošalji | Izabereš drugi dan i vrijeme — i pošalješ prijedlog. |
| 11 | Dino's phone: "Salon predlaže novo vrijeme" | Dino odmah dobije obavijest… |
| 12 | Prihvati → "Pomjereno" | …i prihvati jednim dodirom. |
| 13 | Barber: "Klijent prihvatio novo vrijeme", Thursday list | A ti to odmah vidiš u rasporedu. |
| 14 | Next day, Dino in the chair | Sutra u pola šest — Dino je u stolici. |
| — | End card (no voice) | Chairo · Šišaj. Ne dopisuj se. · chairo.app |

To change a line: edit `vo[]` in `config.js`, then run `node tools/build.mjs` (only changed lines are
re-spoken) and render again. Picture and sound follow the new timing automatically.
