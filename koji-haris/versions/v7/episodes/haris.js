/* episodes/haris.js: the lines of v5 (NARACIJA.md). gap = the pause before a line (story seconds, /1.2 in the film). say = what the free voice is told, speak = the real words. with = starts together with that line (+ off s). fx = tools/audio.py colour1. Check with Whisper after ANY change. */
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
    { id: "l11", who: "selma", gap: 0.6, rate: "-10%", fx: "phone", speak: "Nema." },
    { id: "l12", who: "selma", gap: 0.5, rate: "+4%", fx: "phone", speak: "Zovem te za minut." },
    { id: "l13", who: "kenan", gap: 0.16, rate: "+2%", speak: "Gdje smo ono stali?" },
    /* the phone rings again */
    { id: "l14", who: "haris", gap: 0.95, rate: "-14%", pitch: "+36Hz", pan: -0.4, fx: "shout", db: 4, say: "Ne javljaj se!", speak: "NE JAVLJAJ SE!" },
    { id: "l14d", who: "dino", gap: 0, with: "l14", off: 0.03, rate: "-14%", pitch: "+18Hz", pan: 0.45, fx: "shout", db: 3, say: "Не јављај се!", speak: "NE JAVLJAJ SE!" },
    { id: "l14m", who: "mirza", gap: 0, with: "l14", off: 0.01, rate: "-14%", pitch: "+30Hz", pan: 0, fx: "shout", db: 3, say: "Ne javljaj se!", speak: "NE JAVLJAJ SE!" },
    { id: "o1", who: "kenan", gap: 0.3, keep: 0.08, rate: "+4%", pan: 0, speak: "Frizeru, dok briješ, ne javljaj se. Nek zakažu sami." },
    { id: "cta", who: "kenan", gap: 0.1, keep: 0.1, rate: "+4%", pan: 0, speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
