/* episodes/haris.js: the lines of v12 (NARACIJA.md). gap = the pause before a line (story seconds, /1.2 in the film). say = what the free voice is told, speak = the real words. with = starts together with that line (+ off s). fx = tools/audio.py colour1. Check with Whisper after ANY change. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", dbT: 2, who: "kenan", gap: 0.12, rate: "+2%", speak: "Samo da se javim, cura je." },
    { id: "l2", takeTempo: 1.12, fxT: "phone", who: "selma", gap: 0.3, rate: "-2%", fx: "phone", say: "Hej, moramo razgovarati.", speak: "Hej… moramo razgovarat." },
    { id: "l3", fxT: "phone", who: "selma", gap: 0.1, rate: "-4%", fx: "phone", speak: "Mislim da ovo više ne ide." },
    /* he stops time and talks to us */
    { id: "l4", dbT: 1, who: "haris", gap: 0.95, rate: "-2%", pitch: "+6Hz", db: 1, say: "Je l' ovaj ozbiljan?!", speak: "Je l' ovaj ozbiljan?!" },
    { id: "l5", dbT: 1.5, who: "haris", gap: 0.1, rate: "-2%", pitch: "+12Hz", db: 1, say: "Meni britva na vratu, a njega cura ostavlja?!", speak: "Meni britva na vratu, a njega cura OSTAVLJA?!" },
    { id: "l6", who: "haris", gap: 0.22, rate: "-4%", pitch: "-2Hz", fx: "low", speak: "Ja odoh." },
    /* tiptoe to the door; time comes back */
    { id: "l7", dbT: 3, who: "kenan", gap: 1.95, rate: "-10%", pitch: "+30Hz", fx: "shout", db: 4, say: "Kako ne ide?!", speak: "KAKO NE IDE?!" },
    { id: "l8", takeTempo: 1.06, dbT: 3, who: "kenan", gap: 0.12, rate: "-8%", pitch: "+24Hz", fx: "shout", db: 4, say: "Pet godina, Selma! Pet godina!", speak: "Pet godina, Selma! PET GODINA!" },
    { id: "l9", dbT: 1.5, who: "kenan", gap: 0.5, keep: 0.22, rate: "-14%", pitch: "-6Hz", fx: "low", db: 1, say: "Ima neko… drugi?", speak: "Ima neko… drugi?" },
    { id: "l10", takeTempo: 1.06, who: "haris", gap: 0.5, keep: 0.16, rate: "+0%", pitch: "-2Hz", fx: "low", db: 1, say: "Ako kaže da ima, gotov sam.", speak: "Ako kaže da ima… gotov sam." },
    /* she cannot hold it any more: the take = four bursts of her laugh, then the words (words[0] = the laugh) */
    { id: "l11", takeTempo: 1.05, dbT: 1, fxT: "phone", who: "selma", gap: 0.68, rate: "-6%", pitch: "+14Hz", fx: "phone", say: "Prenk! Šalim se, ljubavi!", speak: "Hahaha! PRANK! Šalim se, ljubavi!" },
    { id: "l12", takeTempo: 1.08, dbT: 1, who: "kenan", gap: 0.5, rate: "-4%", pitch: "+10Hz", db: 1, say: "Selma, umro sam!", speak: "Selma, umro sam!" },
    { id: "l13", takeTempo: 0.834, dbT: 3.5, who: "haris", gap: 0.45, rate: "-26%", pitch: "+34Hz", fx: "shout", db: 4, say: "Ti si umro?!", speak: "TIII SI UMRO?!" },
    { id: "o1", who: "kenan", gap: 0.5, keep: 0.08, rate: "+4%", pan: 0, say: "Frizeru, od prenka te ne možemo spasiti. Od poziva za termin možemo.", speak: "Frizeru, od pranka te ne možemo spasiti. Od poziva za termin možemo." },
    { id: "cta", takeTempo: 0.95, who: "kenan", gap: 0.1, keep: 0.1, rate: "+4%", pan: 0, speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
