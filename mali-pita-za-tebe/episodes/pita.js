/* episodes/pita.js: the lines (NARACIJA.md v5: v3 + the owner's notes of 2026-12-29). gap = the pause before a line (the action beats sit in the longer gaps); keep = longest pause kept inside a line; db (free voices) / dbT (real takes) = level on top of the common one (shouts 4-5 dB over the talking). Real takes use only gap, keep, takeTempo, dbT, fx.
   l1, o1, o2 = to us (no bubble). l2 / l5 = she reads what the phone shows. say = how the free voice is told to say it ("Čeiru" = Chairu). Check with Whisper after ANY change of voice. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "lana", gap: 0.1, keep: 0.16, pitch: "-4Hz", speak: "Mislim da me muž vara. Eno ga, sređuje se." },
    { id: "k1", dbT: 1, who: "kenan", gap: 0.62, db: 1, speak: "Ljubavi, vidi ko je!" },                                   /* ping 1: the phone lights up */
    { id: "l2", takeTempo: 0.94, who: "lana", gap: 0.14, keep: 0.24, speak: "Piše mu neka Amra: Idu praznici, treba da se sredimo." },
    { id: "l3", takeTempo: 1, dbT: 4, who: "lana", gap: 0.12, rate: "+6%", pitch: "+22Hz", db: 4, speak: "DA SE SREDIMO?!" },
    { id: "k2", who: "kenan", gap: 0.3, speak: "Klijentica." },                                                   /* she storms into the bathroom */
    { id: "l4", dbT: 2, who: "lana", gap: 0.06, pitch: "+8Hz", db: 2, speak: "Ti si MUŠKI frizer!" },
    { id: "l5", who: "lana", gap: 0.56, speak: "Mali stalno pita za tebe." },                                     /* ping 2 */
    { id: "l5b", takeTempo: 1, dbT: 4.5, who: "lana", gap: 0.1, rate: "+6%", pitch: "+24Hz", db: 4.5, speak: "KOJI MALI?!" },
    { id: "k3", who: "kenan", gap: 0.08, keep: 0.12, speak: "Tarik! Ima sedam godina." },
    { id: "l6", dbT: 2, who: "lana", gap: 0.06, pitch: "+8Hz", db: 2, speak: "Mi smo u braku TRI!" },
    { id: "l7", takeTempo: 1, dbT: 4, who: "lana", gap: 0.86, rate: "+4%", pitch: "+24Hz", db: 4, speak: "ISTI TI!" },                  /* ping 3: the photo opens, up beside his head */
    { id: "k4", who: "kenan", gap: 0.08, keep: 0.12, speak: "Nego šta! Moje djelo!" },
    { id: "l8", takeTempo: 1, dbT: 5, who: "lana", gap: 0.3, rate: "+4%", pitch: "+28Hz", db: 5, speak: "IMAŠ DIJETE S AMROM?!" },
    { id: "k5", takeTempo: 1, dbT: 4.5, who: "kenan", gap: 0.05, keep: 0.12, rate: "+6%", pitch: "+26Hz", db: 4.5, speak: "KAKVO DIJETE, BOLAN?! Ja ga ŠIŠAM!" },
    { id: "b1", dbT: 1, who: "mali", gap: 0.6, keep: 0.22, db: 1, fx: "clip", speak: "Kenane, kad ćeš me opet ošišat? Ne vidim tablu!" },   /* ping 4: the boy himself, a video message */
    { id: "l9", who: "lana", gap: 0.5, rate: "-14%", pitch: "-6Hz", db: -0.5, speak: "To je samo frizura." },
    { id: "k6", who: "kenan", gap: 0.12, speak: "Hoće ko ja." },
    { id: "l10", dbT: -0.5, who: "lana", gap: 0.2, rate: "-2%", pitch: "-6Hz", db: -1, speak: "A Amra?" },
    { id: "k7", takeTempo: 0.98, who: "kenan", gap: 0.1, keep: 0.14, speak: "Mama mu je. Da ga sredim za praznike." },
    { id: "ka", takeTempo: 1, dbT: 4, who: "kenan", gap: 0.15, speak: "Au!" },                                       /* the first towel slap (still angry) lands just before it */
    { id: "l11", takeTempo: 1, dbT: 3.5, who: "lana", gap: 0.1, db: 2, speak: "Pa što ne piše TAKO?!" },
    { id: "kb", takeTempo: 1, dbT: 5, who: "kenan", gap: 0.16, speak: "Alo, ženo!" },                                /* the second slap, right after TAKO (owner 2026-12-29: he must react) */
    { id: "l12", takeTempo: 0.94, dbT: 1, who: "lana", gap: -0.03, keep: 0.1, say: "Nek zakaže u Čeiru, da se ovo ne desi opet!", speak: "Nek zakaže u Chairu, da se ovo ne desi opet!" },
    { id: "k8", dbT: 1, who: "kenan", gap: 1.35, keep: 0.12, db: 1, speak: "Zakazala! Bez ijedne poruke!" },               /* later: the last stroke, the push */
    { id: "l13", who: "lana", gap: 0.18, rate: "-6%", speak: "A za koga se ti sređuješ?" },
    { id: "k9", who: "kenan", gap: 0.16, speak: "Za tebe." },
    { id: "l14", takeTempo: 1, dbT: 1, who: "lana", gap: 0.12, speak: "Awww!" },                                      /* owner 2026-12-29: "like when women go AWWW" */
    { id: "o1", takeTempo: 0.94, who: "kenan", gap: 0.42, speak: "Frizeru, nek ti ne pišu kući." },
    { id: "o2", takeTempo: 0.92, who: "kenan", gap: 0.14, keep: 0.12, rate: "-7%", speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
