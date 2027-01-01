/* episodes/haris.js: the lines of v8 (NARACIJA.md). gap = the pause before a line (story seconds, /1.2 in the film). say = what the free voice is told, speak = the real words. with = starts together with that line (+ off s). fx = tools/audio.py colour1. Check with Whisper after ANY change. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "kenan", gap: 0.12, rate: "+2%", speak: "Samo da se javim, cura." },
    { id: "l2", who: "selma", gap: 0.3, rate: "-2%", fx: "phone", say: "Hej, moramo razgovarati.", speak: "Hej… moramo razgovarat." },
    { id: "l3", who: "selma", gap: 0.1, rate: "-4%", fx: "phone", speak: "Mislim da ovo više ne ide." },
    /* he stops time and talks to us */
    { id: "l4", who: "haris", gap: 0.95, rate: "-2%", pitch: "+6Hz", db: 1, say: "Je l' ovaj ozbiljan?!", speak: "Je l' ovaj ozbiljan?!" },
    { id: "l5", who: "haris", gap: 0.1, rate: "-2%", pitch: "+12Hz", db: 1, say: "Meni britva na vratu, a njega cura ostavlja?!", speak: "Meni britva na vratu, a njega cura OSTAVLJA?!" },
    { id: "l6", who: "haris", gap: 0.22, rate: "-4%", pitch: "-2Hz", fx: "low", speak: "Ja odoh." },
    /* tiptoe to the door; time comes back */
    { id: "l7", who: "kenan", gap: 1.95, rate: "-10%", pitch: "+30Hz", fx: "shout", db: 4, say: "Kako ne ide?!", speak: "KAKO NE IDE?!" },
    { id: "l8", who: "kenan", gap: 0.12, rate: "-8%", pitch: "+24Hz", fx: "shout", db: 4, say: "Pet godina, Selma! Pet godina!", speak: "Pet godina, Selma! PET GODINA!" },
    { id: "l9", who: "kenan", gap: 0.5, keep: 0.22, rate: "-14%", pitch: "-6Hz", fx: "low", db: 1, say: "Ima neko… drugi?", speak: "Ima neko… drugi?" },
    { id: "l10", who: "haris", gap: 0.5, keep: 0.16, rate: "+0%", pitch: "-2Hz", fx: "low", db: 1, say: "Ako kaže da ima, gotov sam.", speak: "Ako kaže da ima… gotov sam." },
    /* she cannot hold it any more: her laugh is a sound (haris-sound.js), then the words */
    { id: "l11", who: "selma", gap: 1.6, rate: "-6%", pitch: "+14Hz", fx: "phone", say: "Prenk! Šalim se, ljubavi!", speak: "PRANK! Šalim se, ljubavi!" },
    { id: "l12", who: "kenan", gap: 1.0, rate: "-4%", pitch: "+10Hz", db: 1, say: "Selma, umro sam!", speak: "Selma, umro sam!" },
    { id: "l13", who: "haris", gap: 0.5, rate: "-26%", pitch: "+34Hz", fx: "shout", db: 4, say: "Ti si umro?!", speak: "TI SI UMRO?!" },
    { id: "o1", who: "kenan", gap: 0.5, keep: 0.08, rate: "+4%", pan: 0, say: "Frizeru, od prenka te ne možemo spasiti. Od poziva za termin možemo.", speak: "Frizeru, od pranka te ne možemo spasiti. Od poziva za termin možemo." },
    { id: "cta", who: "kenan", gap: 0.1, keep: 0.1, rate: "+4%", pan: 0, speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
