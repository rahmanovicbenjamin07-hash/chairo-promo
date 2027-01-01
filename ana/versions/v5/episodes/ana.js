/* episodes/ana.js: the lines (NARACIJA.md). gap = the pause before a line (story time; the finished film is `speed` times faster). say = what the free voice is told (spelling tricks), speak = the real words. with = starts together with that line (+ off s). fx = tools/audio.py colour1 (hush = whispered), pitch / rate / pan = this line only. The real takes use takeTempo (on top of the 1.2x) and dbT instead of rate, db, fx and say. Check with Whisper after ANY change. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "haris", gap: 0.1, keep: 0.1, rate: "-6%", db: 1, takeTempo: 1.17, speak: "Kenane, hoću na nulu!" },
    { id: "l2", who: "kenan", gap: 0.1, keep: 0.08, rate: "-5%", takeTempo: 1.16, speak: "Lana, muž ti ide na nulu!" },
    { id: "l3", who: "lana", gap: 0.1, keep: 0.12, rate: "+0%", db: 1, takeTempo: 1.1, speak: "Napokon! Bit će frajer!" },
    /* THE MOVE: only the clipper and a low hit per letter. His hand lands on ANA; from here they whisper */
    { id: "l4", who: "kenan", gap: 3.62, keep: 0.3, rate: "-12%", fx: "hush:0.5", takeTempo: 1.17, dbT: -2, speak: "Brate… šta je ovo?" },
    { id: "l5", who: "haris", gap: 0.08, rate: "+0%", fx: "hush:0.55", takeTempo: 1.1, dbT: -2, speak: "Šta?" },
    { id: "l6", who: "kenan", gap: 0.08, rate: "-4%", fx: "hush:0.5", dbT: -2, takeTempo: 1.08, speak: "Ko je Ana?!" },
    { id: "l7", who: "haris", gap: 0.28, keep: 0.12, rate: "-8%", fx: "hush:0.55", takeTempo: 1.14, dbT: -2, speak: "Imao sam osamnaest! Zaboravio sam!" },
    { id: "l8", who: "kenan", gap: 0.08, keep: 0.08, rate: "-12%", fx: "hush:0.45", dbT: -2, takeTempo: 1.1, speak: "Šuti, sredit ću." },
    { id: "l9", who: "lana", gap: 0.1, rate: "-2%", db: 1, pan: 0.2, takeTempo: 1.06, speak: "Šta vi to šapućete?" },
    { id: "l10", who: "kenan", gap: 0.22, rate: "+4%", db: 1, takeTempo: 1.15, dbT: 1, speak: "Ništa!" },
    { id: "l10h", who: "haris", with: "l10", off: 0.03, rate: "+4%", takeTempo: 1.15, speak: "Ništa!" },
    /* she walks up to them while he draws */
    { id: "l11", who: "lana", gap: 0.3, rate: "-2%", db: 1, takeTempo: 1.04, speak: "Šta to kriješ?" },
    { id: "l12", who: "kenan", gap: 0.42, rate: "-4%", db: 1, takeTempo: 1.12, dbT: 1, speak: "Iznenađenje!" },
    { id: "l13", who: "lana", gap: 0.22, rate: "-10%", say: "Laana…", speak: "Lana…" },
    { id: "l14", who: "lana", gap: 0.14, keep: 0.22, rate: "-6%", takeTempo: 1.06, speak: "Tetovirao si… MENE?!" },
    { id: "l15", who: "haris", gap: 0.1, rate: "-11%", takeTempo: 1.17, speak: "Pa koga ću drugog?" },
    { id: "l16", who: "dino", gap: 0.86, rate: "-20%", pitch: "+10Hz", pan: 0.3, say: "Оооо!", speak: "Awww!" },
    { id: "l17", who: "lana", gap: 2.0, rate: "-16%", pitch: "+40Hz", fx: "shout", db: 5, say: "Kooo je Aanaa?!", dbT: 5, speak: "KO JE ANA?!" },
    { id: "o1", who: "kenan", gap: 0.86, keep: 0.08, rate: "-6%", db: 1, say: "Frizeru, tajne čuvaj ti, a termine Čeiro.", takeTempo: 1.16, dbT: 1, speak: "Frizeru, tajne čuvaj ti, a termine Chairo." },
    { id: "cta", who: "kenan", gap: 0.08, keep: 0.1, rate: "+2%", db: 1, takeTempo: 1.14, dbT: 1, speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
