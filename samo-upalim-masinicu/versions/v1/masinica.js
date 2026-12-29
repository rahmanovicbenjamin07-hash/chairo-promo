/* episodes/masinica.js: the lines (NARACIJA.md, approved 2026-12-29). gap = the pause before a line; the clipper (BZ) runs in the gap behind the line before it.
   say = what the free voice is told (spelling tricks), speak = the real words. cut = the line is cut off behind this word (the clipper goes on there). l1, l4, o1, cta = Kenan to us, no bubble. Check with Whisper after ANY change. */
window.BZ = { b1: 1.75, b2: 1.15, b3: 1.95, b4: 3.05 };   /* how long the clipper runs, s. Four times, never a fifth */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "kenan", gap: 0.1, keep: 0.2, speak: "Kad klijent krene pričat gluposti, ja samo upalim mašinicu." },
    { id: "l2", who: "klijent", gap: 0.2, keep: 0.2, tail: 0, cut: "инвестицију", say: "Кенане, да те питам нешто. Имам једну инвестицију за тебе.", speak: "Kenane, da te pitam nešto. Imam jednu investiciju–" },
    { id: "l3", who: "klijent", gap: BZ.b1 + 0.2, rate: "+3%", keep: 0.14, say: "Кенане, ти ме једини слушаш.", speak: "Kenane, ti me jedini slušaš." },
    { id: "l4", who: "kenan", gap: 0.3, speak: "Probo sam i kući." },
    { id: "l5", who: "zena", gap: 0.16, speak: "Kad ćeš okačit onu policu?" },
    { id: "l6", who: "zena", gap: 0.04 + BZ.b2 + 0.24, rate: "+0%", keep: 0.16, speak: "E, sad upali bušilicu." },
    { id: "l7", who: "kenan", gap: 0.42, rate: "+0%", pitch: "+6Hz", keep: 0.12, db: 1, speak: "Đe si, mladoženjo!" },
    { id: "l8", who: "haris", gap: 0.5, keep: 0.24, db: -2, say: "Kenane... da te pitam nešto.", speak: "Kenane… da te pitam nešto." },
    { id: "l9", who: "haris", gap: 0.42, db: -2, tail: 0, cut: "bio", cutPad: 0.03, say: "Bi li, mi bio kum?", speak: "Bi l' mi bio–" },
    { id: "l10", who: "kenan", gap: BZ.b3 + 0.36, rate: "+0%", speak: "Šta si reko?" },
    { id: "l11", who: "haris", gap: 0.2, rate: "+0%", pitch: "+0Hz", keep: 0.26, db: -1, say: "Ma ništa. Gluposti!", speak: "Ma ništa. Gluposti." },
    { id: "l12", who: "kenan", gap: 0.32, rate: "-4%", speak: "Harise." },
    { id: "l13", who: "haris", gap: 0.5, rate: "-8%", db: -1, say: "Bi li, mi bio kum?", speak: "…Bi l' mi bio kum?" },
    { id: "l14", who: "haris", gap: 0.85 + 1.3, rate: "+0%", pitch: "+12Hz", db: 4, say: "Jel to da?!", speak: "Je l' to da?!" },   /* shouted over the running clipper */
    { id: "o1", who: "kenan", gap: BZ.b4 - 1.3 - 0.72 + 0.26, keep: 0.16, say: "Frizeru, za gluposti imaš mašinicu, a za termine Čeiro.", speak: "Frizeru, za gluposti imaš mašinicu, a za termine Chairo." },
    { id: "cta", who: "kenan", gap: 0.16, keep: 0.12, speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
