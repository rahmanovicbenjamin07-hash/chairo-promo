/* episodes/haris.js: the lines (NARACIJA.md). gap = the pause before a line (story seconds, /1.2 in the film). say = what the free voice is told, speak = the real words. with = starts together with that line (+ off s). fx = tools/audio.py colour1. Check with Whisper after ANY change. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "kenan", gap: 0.1, rate: "-4%", db: -1, speak: "Reci, ljubavi." },
    { id: "l2", who: "selma", gap: 0.14, rate: "+2%", fx: "phone", speak: "Kenane, moramo razgovarat." },
    { id: "l3", who: "haris", gap: 0.16, rate: "-4%", pitch: "+10Hz", fx: "low", speak: "Ne sad." },
    { id: "l4", who: "selma", gap: 0.12, rate: "+0%", fx: "phone", speak: "Treba nam pauza." },
    { id: "l5", who: "kenan", gap: 0.16, rate: "-10%", pitch: "+30Hz", fx: "shout", db: 4.5, say: "Kako misliš, pauza?!", speak: "Kako misliš, PAUZA?!" },
    { id: "l6", who: "dino", gap: 0.7, keep: 0.2, rate: "+0%", fx: "whis", say: "Харисе… могу л' ја твој ауто?", speak: "Harise… mogu l' ja tvoj auto?" },
    /* THE MOVE: no words, a gulp */
    { id: "l7", who: "haris", gap: 4.0, rate: "+0%", pitch: "+14Hz", fx: "call", db: 1, speak: "Reci da ti je žao!" },
    { id: "l8", who: "kenan", gap: 0.12, rate: "-12%", pitch: "+30Hz", fx: "shout", db: 4, say: "Za šta?!", speak: "ZA ŠTA?!" },
    { id: "l9", who: "haris", gap: 0.1, rate: "-14%", pitch: "+34Hz", fx: "shout", db: 4, say: "Za sve!", speak: "ZA SVE!" },
    { id: "l10", who: "selma", gap: 0.18, rate: "-2%", fx: "phone", speak: "Nije do tebe." },
    { id: "l11", who: "kenan", gap: 0.24, rate: "-16%", pitch: "+40Hz", fx: "shout", db: 5, say: "Ima neko drugi?!", speak: "IMA NEKO DRUGI?!" },
    /* the slow motion, then the silence */
    { id: "l12", who: "haris", gap: 5.3, rate: "-10%", pitch: "+36Hz", fx: "shout", db: 4, say: "Selmaa, on tebe voli!", speak: "SELMA, ON TEBE VOLI!" },
    { id: "l13", who: "selma", gap: 0.5, rate: "+0%", fx: "phone", speak: "Ko je to?" },
    { id: "l14", who: "haris", gap: 0.3, rate: "-6%", speak: "Haris." },
    { id: "l15", who: "selma", gap: 0.95, rate: "-14%", fx: "phone", say: "Koji Haris?", speak: "KOJI Haris?" },
    { id: "l16", who: "kenan", gap: 3.0, keep: 0.3, rate: "-12%", pitch: "-4Hz", fx: "low", say: "Kako misliš… koji?", speak: "Kako misliš… KOJI?" },
    { id: "l17", who: "dino", gap: 1.1, rate: "-6%", pitch: "+24Hz", fx: "shout", db: 4, say: "Држи га!", speak: "DRŽI GA!" },
    { id: "l18", who: "haris", gap: 1.85, keep: 0.12, rate: "-8%", pitch: "+40Hz", fx: "shout", db: 4.5, say: "Raspored! Pogledaj raspored!", speak: "RASPORED! POGLEDAJ RASPORED!" },
    { id: "l19", who: "dino", gap: 0.5, keep: 0.22, rate: "+2%", say: "Харис у пет. Харис у пола шест?", speak: "Haris u pet… Haris u pola šest?" },
    { id: "l20", who: "drugi", gap: 1.5, keep: 0.14, rate: "-2%", speak: "Dobar dan. Haris, u pola šest." },
    { id: "l21", who: "kenan", gap: 0.72, rate: "-40%", pitch: "+34Hz", pan: 0.1, fx: "shout", db: 4, say: "On!", speak: "ON!" },
    { id: "l21h", who: "haris", gap: 0, with: "l21", off: 0.01, rate: "-40%", pitch: "+40Hz", pan: -0.5, fx: "shout", db: 3.5, say: "On!", speak: "ON!" },
    { id: "l21d", who: "dino", gap: 0, with: "l21", off: 0.03, rate: "-40%", pitch: "+20Hz", pan: 0.5, fx: "shout", db: 3.5, say: "Он!", speak: "ON!" },
    { id: "o1", who: "kenan", gap: 0.35, keep: 0.08, rate: "+2%", pan: 0, speak: "Frizeru, nek znaš ko ti dolazi." },
    { id: "cta", who: "kenan", gap: 0.12, keep: 0.1, rate: "+4%", pan: 0, speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
