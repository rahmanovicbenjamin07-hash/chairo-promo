/* episodes/masinica.js: the lines (NARACIJA.md v2, owner 2026-12-29: "change the question but build this"). gap = the pause before a line; the clipper (BZ) runs in the gap behind the line before it.
   say = what the free voice is told (spelling tricks), speak = the real words. cut = the line is cut off behind this word (the clipper goes on there). l1, l4, o1, cta = Kenan to us, no bubble. Check with Whisper after ANY change. */
window.BZ = { b1: 3.6, b2: 2.1, b3: 5.56 };   /* how long the clipper runs, s. Three times, never a fourth */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "kenan", gap: 0.1, keep: 0.2, rate: "+0%", speak: "Kad klijent krene pričat gluposti, ja samo upalim mašinicu." },
    { id: "l2", takeTempo: 0.88, who: "klijent", gap: 0.2, keep: 0.2, tail: 0, cut: "инвестицију", say: "Имам једну инвестицију за тебе.", speak: "Imam jednu investiciju–" },
    { id: "l3", dbT: 1, who: "klijent", gap: BZ.b1 + 0.2, rate: "+3%", keep: 0.14, say: "Кенане, ти ме једини слушаш.", speak: "Kenane, ti me jedini slušaš." },
    { id: "l4", who: "kenan", gap: 0.3, speak: "Probo sam i kući." },
    { id: "l5", who: "zena", gap: 0.16, keep: 0.14, tail: 0, cut: "mjeseca", cutAt: 0.42, rest: 1, say: "Kad ćeš okačit onu policu? Stoji tu već tri mjeseca, čovječe, svi me pitaju šta je to.", speak: "Kad ćeš okačit onu policu? Stoji tu već tri mje–" },
    { id: "l6", who: "haris", gap: 0.04 + BZ.b2 + 0.34, rate: "+6%", keep: 0.16, tail: 0, cut: "maraka", cutPad: 0.02, say: "Bi li ti, za milion maraka, do kraja života?", speak: "Bi l' ti za milion maraka–" },
    { id: "l7", who: "haris", gap: BZ.b3 + 0.62, rate: "+0%", keep: 0.14, speak: "I? Da il ne?" },
    { id: "l8", dbT: 2, who: "kenan", gap: 0.52, rate: "+0%", speak: "Da." },
    { id: "o1", takeTempo: 1.17, who: "kenan", gap: 4.3, keep: 0.08, rate: "-3%", say: "Frizeru, za gluposti imaš mašinicu, a za termine Čeiro.", speak: "Frizeru, za gluposti imaš mašinicu, a za termine Chairo." },
    { id: "cta", takeTempo: 1, who: "kenan", gap: 0.16, keep: 0.08, rate: "+3%", speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
