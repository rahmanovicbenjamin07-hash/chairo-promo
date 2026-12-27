/* episodes/glave.js: the lines (NARACIJA.md v1, approved word for word by the owner 2026-12-27). gap = the pause before a line; the action beats sit in the longer gaps. keep = longest pause kept inside a line.
   `say` = only how the free voice is told to say it. l1, l3, l17, cta = Haris to us (no bubble). Check with Whisper after ANY change of voice or keep. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", takeTempo: 1.05, who: "haris", gap: 0.1, keep: 0.22, tail: 3, speak: "Svaki muškarac ovo radi. Prođeš pored frizera i brojiš glave." },
    { id: "l2", takeTempo: 1.08, who: "haris", gap: 0.7, keep: 0.3, tail: 3, speak: "Četiri. Ma jok." },                                   /* he walks, the eyes slide */
    { id: "l3", takeTempo: 0.96, who: "haris", gap: 0.3, keep: 0.2, tail: 3, speak: "Da uđem i pitam? Nema šanse. Samo da me ne skontaju." },
    { id: "l4", who: "haris", gap: 0.55, rate: "+0%", keep: 0.22, db: 1, dbT: 1, tail: 3, say: "Aha, aha... Pet?!", speak: "Aha, aha... PET?!" },                                /* lap 2 */
    { id: "l5", takeTempo: 1.05, who: "haris", gap: 0.65, keep: 0.24, tail: 3, speak: "Sedam! Odakle?!" },                                  /* lap 3 */
    { id: "l6", takeTempo: 0.8, who: "haris", gap: 0.6, keep: 0.18, db: -1, dbT: -1, tail: 3, speak: "Emire, koliko ih je?" },                      /* rain, whispered */
    { id: "l7", who: "emir", gap: 1.05, rate: "-8%", db: 2, tail: 3, say: "Sedam!", speak: "SEDAM!" },                                  /* nose on the glass in the gap */
    { id: "l8", who: "haris", gap: 0.08, db: 2, tail: 3, say: "Ne viči!", speak: "Ne viči!" },
    { id: "l9", takeTempo: 1.1, who: "sat", gap: 1.25, keep: 0.12, tail: 3, say: "Bravo! Dvadeset hiljada koraka!", speak: "Bravo! 20.000 koraka." },   /* dark, only his eyes over the roof */
    { id: "l10", who: "kenan", gap: 0.5, tail: 3, speak: "Evo ga opet." },
    { id: "l11", takeTempo: 1.05, who: "dino", gap: 1.15, tail: 3, speak: "Dvanaesti put." },                                              /* the whole shop laughs in the gap */
    { id: "l12", who: "haris", gap: 0.45, db: 2, tail: 3, say: "Skontali me!", speak: "SKONTALI ME!" },
    { id: "l13", takeTempo: 0.885, who: "emir", gap: 1.35, rate: "-4%", keep: 0.1, tail: 3, say: "A što ne zakažeš u Čejru!", speak: "A što ne zakažeš u Chairu?" },                                            /* he drops, sits there finished */
    { id: "l13b", who: "haris", gap: 0.2, tail: 3, say: "U Čejru?", speak: "U Chairu?" },                                    /* owner on v3: he asks back, then the app */
    { id: "l14", takeTempo: 1.04, who: "haris", gap: 0.8, tail: 3, speak: "Ima u pola šest!" },                                            /* looks at the phone */
    { id: "l14b", takeTempo: 1.08, who: "haris", gap: 0.42, tail: 3, speak: "Ovo je prelahko!" },                               /* owner on v4: on "Zakazano" */
    { id: "l14c", takeTempo: 1.05, who: "haris", gap: 0.3, tail: 3, speak: "Eee, Kenane!" },                                  /* owner on v4: he walks in, hand up */
    { id: "l15", who: "haris", gap: 0.45, tail: 3, speak: "A oni?" },                                                       /* tap, Zakazano, walks in, sits */
    { id: "l16", who: "kenan", gap: 0.18, tail: 3, speak: "Oni samo sjede." },
    { id: "l17", who: "haris", gap: 1.35, rate: "-6%", keep: 0.12, tail: 3, say: "Od sad brojim, s kauča.", speak: "Od sad brojim s kauča." },
    { id: "cta", takeTempo: 0.9, who: "haris", gap: 0.35, keep: 0.12, tail: 3, speak: "Frizeru, pređi na aplikaciju besplatno, klikni link u bio, tamo imaš sve." }   /* owner on v5 */,
  ],
});
