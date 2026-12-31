/* episodes/zgrada.js: the lines (NARACIJA.md). gap = the pause before a line (the action beats live in these gaps). say = what the free voice is told, speak = the real words (= the bubble). takeTempo, dbT = pace and level of the ElevenLabs take (a line without takeTempo is as spoken).
   l1-l3, l12, l15, o1, cta = Kenan to us, no bubble. Check with Whisper after ANY change. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", takeTempo: 1.16, who: "kenan", gap: 0.08, keep: 0.1, speak: "Ovo je moj petak. Svaki termin ima svoj sprat." },
    { id: "l3", who: "kenan", gap: 0.12, keep: 0.08, speak: "I stoji, dok neko ne zakasni." },   /* v2: the trouble is said in the second line, before the tour */
    { id: "l2", takeTempo: 1.08, who: "kenan", gap: 0.2, keep: 0.1, speak: "U pet Haris, u pola šest Mirza, u šest mladoženja, u osam kući." },
    { id: "l4", takeTempo: 1.14, who: "haris", gap: 0.76, keep: 0.12, db: 1, speak: "Evo mene! Nisam puno zakasnio?" },
    { id: "l5", takeTempo: 1.05, who: "kenan", gap: 0.1, keep: 0.1, db: 1, speak: "Pola šest je! Sad je Mirza!" },
    { id: "l6", dbT: 1.5, who: "haris", gap: 0.62, speak: "…Jesam.", say: "Jesam." },
    { id: "l7", takeTempo: 1.1, keep: 0.12, dbT: 1.5, who: "mirza", gap: 1.0, db: 3, say: "Ко си ти?!", speak: "KO SI TI?!" },
    { id: "l8", who: "haris", gap: 0.16, speak: "Haris." },
    { id: "l9", who: "mladoz", gap: 1.1, db: 3, say: "Ја се у седам женим!", speak: "Ja se u sedam ŽENIM!" },
    { id: "l10", who: "kenan", gap: 0.12, db: 3, speak: "Dole mi je ŽENA!", say: "Dole mi je žena!" },
    { id: "l11", takeTempo: 0.97, dbT: 1, who: "zena", gap: 3.1, keep: 0.08, speak: "Ko je od vas kasnio?" },
    { id: "l12", takeTempo: 0.88, who: "kenan", gap: 1.7, keep: 0.08, say: "Sljedeći put je Haris već u četvrtak pomjerio termin u Čeiru.", speak: "Sljedeći put je Haris već u četvrtak pomjerio termin u Chairu." },
    { id: "l13", dbT: 1, who: "haris", gap: 0.14, keep: 0.08, rate: "+0%", say: "Sutra ne stižem u pet!", speak: "Sutra ne stižem u pet." },
    { id: "l14", takeTempo: 0.92, who: "haris", gap: 0.42, keep: 0.08, db: 1, speak: "Vidimo se u subotu!" },
    { id: "l15", takeTempo: 0.96, who: "kenan", gap: 0.8, keep: 0.08, speak: "I niko nije pao." },
    { id: "l16", who: "kenan", gap: 0.35, keep: 0.1, speak: "Skini šljem. Niko ne kasni." },
    { id: "l17", who: "haris", gap: 0.34, keep: 0.14, db: 2, fx: "call", speak: "Kenane! A može i brada?" },
    { id: "l18", who: "svi", gap: 0.95, len: 0.85, speak: "NE!" },
    { id: "o1", who: "kenan", gap: 0.32, keep: 0.08, speak: "Frizeru, nek ti se dan ne ruši." },
    { id: "cta", takeTempo: 0.87, who: "kenan", gap: 0.16, keep: 0.08, speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
