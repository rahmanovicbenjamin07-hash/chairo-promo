/* episodes/nemoj.js: the lines (NARACIJA.md v3: the owner's notes on v2, 2026-12-27: "Vježbali smo.", "U Chairu?", "Ovo je prelahko.", "Frizeru, nek se i tebe ne boje."). gap = the pause before a line; the action beats sit in the longer gaps. keep = longest pause kept inside a line.
   `say` = only how the free voice is told to say it. l1, l2, l4b, l17, l18, l19, cta = Haris to US (no bubble); all other lines have a bubble. l9b = the small "Halo?" out of the flying phone.
   Kenan is only a voice out of the phone (fx "phone"). Check with Whisper after ANY change of voice, rate or keep. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "haris", gap: 0.1, rate: "+6%", tail: 3, speak: "Ovo je jedan od mojih najvećih strahova." },
    { id: "l2", who: "haris", gap: 0.12, rate: "+6%", tail: 3, speak: "Već dvije sedmice moram nazvat frizera." },
    { id: "l3", who: "haris", gap: 0.13, rate: "+5%", tail: 3, speak: "Ajde ti nazovi." },                               /* he pushes the phone across the table with one finger */
    { id: "l4", who: "tarik", gap: 0.1, rate: "+7%", pitch: "+16Hz", tail: 3, speak: "Ni slučajno!" },
    { id: "l4b", who: "haris", gap: 0.14, rate: "+2%", tail: 4, speak: "Vježbali smo." },                                 /* to us, told like a story, over the boxer's corner */
    { id: "l5", who: "haris", gap: 0.17, rate: "+8%", keep: 0.12, tail: 3, say: "Dobar dan, Haris ovdje.", speak: "Dobar dan. Haris ovdje." },          /* the mirror */
    { id: "l6", who: "tarik", gap: 0.1, rate: "+5%", tail: 4, speak: "Opet." },
    { id: "l7", who: "haris", gap: 0.12, rate: "+8%", keep: 0.12, tail: 3, say: "Dobar dan, ovdje Haris.", speak: "Dobar dan. Ovdje Haris." },
    { id: "l8", who: "haris", gap: 1.6, rate: "+5%", tail: 3, speak: "Možda se neće javit…" },                          /* Dino nods, the shield, the tap, ring, ring */
    { id: "l9", who: "kenan", gap: 0.45, rate: "-10%", db: 3, dbT: 4.5, fx: "phone", tail: 4, say: "Halooo!", speak: "HALO!" },    /* three smiles, the third ring, cut off by him */
    { id: "l9b", who: "kenan", gap: 0.7, rate: "+0%", db: -7, dbT: -7, fx: "phone", tail: 4, say: "Haloo?", speak: "Halo?" },                   /* in the air */
    { id: "l10", who: "kenan", gap: 1.6, rate: "+5%", keep: 0.2, fx: "phone", tail: 3, say: "Haloo? Koje?", speak: "Halo? Ko je?" },         /* the landing, the quiet */
    { id: "l11", who: "haris", gap: 0.35, rate: "+0%", pitch: "-40Hz", tail: 4, speak: "…Pogrešan broj." },
    { id: "l12", who: "kenan", gap: 0.12, rate: "+5%", fx: "phone", tail: 3, speak: "Harise, piše mi da si ti." },
    { id: "l13", who: "sestra", gap: 0.2, rate: "+5%", tail: 3, say: "Što ne zakažeš, u Čeiru?", speak: "Što ne zakažeš u Chairu?" },   /* the eyes sink behind the couch */
    { id: "l14", who: "kenan", gap: 0.1, rate: "+6%", fx: "phone", tail: 3, speak: "Slušaj sestru." },
    { id: "l15a", who: "haris", gap: 0.33, rate: "+4%", tail: 3, say: "U Čeiru?", speak: "U Chairu?" },                    /* the click; his head comes up over the couch */
    { id: "l15", who: "haris", gap: 0.32, rate: "+6%", tail: 3, speak: "I ne moram ni s kim pričat?" },                  /* on all fours to her */
    { id: "l16", who: "haris", gap: 0.7, rate: "+2%", tail: 3, speak: "Ovo je prelahko!" },                             /* she shakes her head, hands him the phone; he says it WHILE he books, the tap is on "prelahko" */
    { id: "l17", who: "haris", gap: 0.5, rate: "-2%", pitch: "-4Hz", tail: 3, speak: "Riješio sam." },                  /* he stands up, chest out */
    { id: "l18", who: "haris", gap: 0.27, rate: "+4%", pitch: "+2Hz", tail: 3, speak: "Samo nemoj zvat." },              /* the friends hug him, the sister looks at us */
    { id: "l19", who: "haris", gap: 0.26, rate: "+5%", tail: 3, speak: "Frizeru, nek se i tebe ne boje." },               /* to the barbers watching; the scene is still sharp */
    { id: "cta", who: "haris", gap: 0.15, rate: "+6%", pitch: "+4Hz", keep: 0.14, tail: 3, speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
