/* episodes/pita.js: the lines (NARACIJA.md v3, approved by the owner 2026-12-29). gap = the pause before a line (the action beats sit in the longer gaps); keep = longest pause kept inside a line; db = level on top of the common one (shouts 4-5 dB over the talking).
   l1, o1, o2 = to us (no bubble). l2 / l5 = she reads what the phone shows. say = how the free voice is told to say it ("Čeiru" = Chairu). Check with Whisper after ANY change of voice. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "lana", gap: 0.1, keep: 0.16, pitch: "-4Hz", speak: "Mislim da me muž vara. Eno ga, sređuje se." },
    { id: "k1", who: "kenan", gap: 0.62, db: 1, speak: "Ljubavi, vidi ko je!" },                                   /* ping 1: the phone lights up */
    { id: "l2", who: "lana", gap: 0.14, keep: 0.2, speak: "Amra. Idu praznici, treba da se sredimo." },
    { id: "l3", who: "lana", gap: 0.12, rate: "+6%", pitch: "+22Hz", db: 4, speak: "DA SE SREDIMO?!" },
    { id: "k2", who: "kenan", gap: 0.3, speak: "Klijentica." },                                                   /* she storms into the bathroom */
    { id: "l4", who: "lana", gap: 0.06, pitch: "+8Hz", db: 2, speak: "Ti si MUŠKI frizer!" },
    { id: "l5", who: "lana", gap: 0.56, speak: "Mali stalno pita za tebe." },                                     /* ping 2 */
    { id: "l5b", who: "lana", gap: 0.1, rate: "+6%", pitch: "+24Hz", db: 4.5, speak: "KOJI MALI?!" },
    { id: "k3", who: "kenan", gap: 0.08, keep: 0.12, speak: "Tarik! Sedam mu je." },
    { id: "l6", who: "lana", gap: 0.06, pitch: "+8Hz", db: 2, speak: "Mi smo u braku TRI!" },
    { id: "l7", who: "lana", gap: 0.86, rate: "+4%", pitch: "+24Hz", db: 4, speak: "ISTI TI!" },                  /* ping 3: the photo opens, up beside his head */
    { id: "k4", who: "kenan", gap: 0.08, keep: 0.12, speak: "Nego šta! Moje djelo!" },
    { id: "l8", who: "lana", gap: 0.3, rate: "+4%", pitch: "+28Hz", db: 5, speak: "IMAŠ DIJETE S AMROM?!" },
    { id: "k5", who: "kenan", gap: 0.05, keep: 0.12, rate: "+6%", pitch: "+26Hz", db: 4.5, speak: "KAKVO DIJETE?! Ja ga ŠIŠAM!" },
    { id: "b1", who: "mali", gap: 0.6, keep: 0.22, db: 1, fx: "clip", speak: "Kenane, kad ćeš me opet ošišat? Ne vidim tablu!" },   /* ping 4: the boy himself, a video message */
    { id: "l9", who: "lana", gap: 0.5, rate: "-14%", pitch: "-6Hz", db: -0.5, speak: "To je samo frizura." },
    { id: "k6", who: "kenan", gap: 0.12, speak: "Hoće ko ja." },
    { id: "l10", who: "lana", gap: 0.2, rate: "-2%", pitch: "-6Hz", db: -1, speak: "A Amra?" },
    { id: "k7", who: "kenan", gap: 0.1, keep: 0.14, speak: "Mama mu je. Da ga sredim za praznike." },
    { id: "l11", who: "lana", gap: 0.42, db: 2, speak: "Pa što ne piše TAKO?!" },                                  /* she laughs first, the towel */
    { id: "l12", who: "lana", gap: 0.2, keep: 0.1, say: "Nek zakaže u Čeiru, da ja ovo ne čitam.", speak: "Nek zakaže u Chairu, da ja ovo ne čitam." },
    { id: "k8", who: "kenan", gap: 1.35, keep: 0.12, db: 1, speak: "Zakazala! Bez ijedne poruke!" },               /* later: the last stroke, the push */
    { id: "l13", who: "lana", gap: 0.18, rate: "-6%", speak: "A za koga se ti sređuješ?" },
    { id: "k9", who: "kenan", gap: 0.16, speak: "Da ti budem lijep." },
    { id: "o1", who: "kenan", gap: 0.42, speak: "Frizeru, nek ti ne pišu kući." },
    { id: "o2", who: "kenan", gap: 0.14, keep: 0.12, rate: "-7%", speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
