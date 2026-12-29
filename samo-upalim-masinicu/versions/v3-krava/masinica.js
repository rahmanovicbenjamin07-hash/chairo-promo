/* episodes/masinica.js: the lines (NARACIJA.md v2, owner 2026-12-29: "change the question but build this"). gap = the pause before a line; the clipper (BZ) runs in the gap behind the line before it.
   say = what the free voice is told (spelling tricks), speak = the real words. cut = the line is cut off behind this word (the clipper goes on there). l1, l4, o1, cta = Kenan to us, no bubble. Check with Whisper after ANY change. */
window.BZ = { b1: 1.75, b2: 1.5, b3: 2.55 };   /* how long the clipper runs, s. Three times, never a fourth */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "kenan", gap: 0.1, keep: 0.2, speak: "Kad klijent krene pričat gluposti, ja samo upalim mašinicu." },
    { id: "l2", who: "klijent", gap: 0.2, keep: 0.2, tail: 0, cut: "инвестицију", say: "Кенане, да те питам нешто. Имам једну инвестицију за тебе.", speak: "Kenane, da te pitam nešto. Imam jednu investiciju–" },
    { id: "l3", who: "klijent", gap: BZ.b1 + 0.2, rate: "+3%", keep: 0.14, say: "Кенане, ти ме једини слушаш.", speak: "Kenane, ti me jedini slušaš." },
    { id: "l4", who: "kenan", gap: 0.3, speak: "Probo sam i kući." },
    { id: "l5", who: "zena", gap: 0.16, speak: "Kad ćeš okačit onu policu?" },
    { id: "l6", who: "haris", gap: 0.04 + BZ.b2 + 0.34, rate: "+0%", keep: 0.16, tail: 0, cut: "maraka", cutPad: 0.02, say: "Kenane, da te pitam nešto. Bi li ti, za milion maraka, do kraja života?", speak: "Kenane, da te pitam nešto. Bi l' ti za milion maraka–" },
    { id: "l7", who: "haris", gap: BZ.b3 + 0.62, rate: "+0%", keep: 0.14, speak: "I? Da il ne?" },
    { id: "l8", who: "kenan", gap: 0.52, rate: "+0%", speak: "Da." },
    { id: "l9", who: "kenan", gap: 1.8, keep: 0.12, speak: "Čekaj, šta sam reko?" },
    { id: "l10", who: "haris", gap: 0.26, rate: "+5%", pitch: "+6Hz", keep: 0.08, say: "Da bi za milion maraka do kraja života, samo muko kao krava!", speak: "Da bi za milion maraka do kraja života samo muko ko krava!" },
    { id: "l11", who: "senad", gap: 0.34, say: "А кад ти уђе муштерија?", speak: "A kad ti uđe mušterija?" },
    { id: "l12", who: "kenan", gap: 0.42, rate: "+0%", speak: "Kolko maraka?" },
    { id: "l13", who: "haris", gap: 0.2, rate: "-4%", speak: "Milion." },
    { id: "l14", who: "kenan", gap: 0.46, rate: "-30%", pitch: "-10Hz", say: "Muuuuuu!", speak: "Muuu." },
    { id: "o1", who: "kenan", gap: 1.35, keep: 0.16, say: "Frizeru, za gluposti imaš mašinicu, a za termine Čeiro.", speak: "Frizeru, za gluposti imaš mašinicu, a za termine Chairo." },
    { id: "cta", who: "kenan", gap: 0.16, keep: 0.12, speak: "Klikni link u bio, tamo imaš aplikaciju besplatno." },
  ],
});
