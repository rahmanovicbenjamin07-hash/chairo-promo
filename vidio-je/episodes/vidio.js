/* episodes/vidio.js: the lines (NARACIJA.md v2, the owner's words of 2026-12-29; round 3: "Jel online?", smaller gaps, film speed 1.2 in config.js). gap = the pause before a line (the action beats sit in the longer gaps); keep = longest pause kept inside a line.
   Real voices since round 2 (config.takes, cut by tools/v4-cut.py): takeTempo = the take's own pace, dbT = level on top of the common one. l1, l20, cta = Haris to us (no bubble). l2-l6 are spoken low by the actors themselves.
   l13 is gone (the elbow); l9, l10 and the second half of l19 are new in round 4. Check with Whisper after ANY change of voice, tempo or keep. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "haris", gap: 0.1, keep: 0.22, tail: 3, speak: "Pisao sam frizeru. Poslano je. Nije odgovorio." },
    { id: "l2", who: "faruk", gap: 0.08, tail: 3, speak: "Kad si mu pisao?" },
    { id: "l3", who: "haris", gap: 0.05, tail: 3, speak: "U dva i deset." },
    { id: "l4", who: "edin", gap: 0.05, tail: 3, speak: "Prije četiri sata." },
    { id: "l5a", who: "faruk", gap: 0.05, tail: 3, speak: "Jel online?" },
    { id: "l5b", who: "haris", gap: 0.04, tail: 3, speak: "Online." },
    { id: "l6", who: "edin", gap: 0.08, tail: 3, speak: "Možda radi." },
    { id: "l7", who: "faruk", gap: 0.38, dbT: 5, tail: 3, speak: "STAVIO JE STORY!" },                              /* the ping sits in the gap */
    { id: "l8", who: "haris", gap: 0.56, keep: 0.16, tail: 3, speak: "Znači, story može." },                        /* the story is on the screen */
    { id: "l9", who: "haris", gap: 0.3, tail: 3, speak: "A meni ništa." },                                        /* over "Poslano 14:10" */
    { id: "l10", who: "haris", gap: 0.12, dbT: -1, tail: 3, speak: "Ajjj…" },                                       /* the sigh: word 0 = the breath, word 1 = "ajj", his head sinks with it */
    { id: "l11", who: "klijent", gap: 1.38, tail: 3, speak: "Što ne vidiš ko je?" },                               /* the horn, the phone buzzes and buzzes */
    { id: "l12", who: "kenan", takeTempo: 0.95, gap: 0.06, keep: 0.3, dbT: -1.5, tail: 3, speak: "Svi pišu za termin. Kad bih svima odgovorio, nikog ne bih ošišao." },
    { id: "l14", who: "haris", takeTempo: 1.05, gap: 0.42, keep: 0.14, tail: 3, speak: "Čekaj… šta je ovo na dnu storyja?" },       /* one more buzz, then the car */
    { id: "l15", who: "haris", takeTempo: 0.95, gap: 0.08, tail: 3, speak: "Zakaži u Chairu." },
    { id: "l16", who: "haris", takeTempo: 1.08, gap: 0.38, dbT: 1, tail: 3, speak: "Ima u pola sedam!" },                            /* tap on the link, the app */
    { id: "l17", who: "haris", gap: 0.68, dbT: 1.5, tail: 3, speak: "Odmah mi odgovorilo!" },     /* tap, they hold their breath, it is there */
    { id: "l18", who: "haris", takeTempo: 0.95, gap: 1.2, tail: 3, speak: "Poslao sam ti poruku." },               /* 18:30, the clipper goes over his head */
    { id: "l19", who: "kenan", takeTempo: 0.95, gap: 0.12, keep: 0.2, tail: 3, speak: "Zar jesi? Ja sam vidio samo termin." },
    { id: "l20", who: "haris", takeTempo: 0.94, gap: 0.36, keep: 0.16, tail: 3, speak: "Frizeru, nek ne čekaju da im odgovoriš." },
    { id: "cta", who: "haris", gap: 0.18, keep: 0.12, tail: 3, speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
