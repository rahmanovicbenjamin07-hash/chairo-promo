/* episodes/zaboravio.js: v2 (owner: "make it probs a bit faster and we can generate voices"): real takes (config.takes; only gap, keep, takeTempo, dbT count for them) and shorter pauses.
   The lines (NARACIJA.md v1, approved by the owner 2026-12-27 "ok go build it, short ending"). gap = the pause before a line; the action beats sit in the longer gaps. keep = longest pause kept inside a line.
   `say` = only how the free voice is told to say it. l1, l2, l4, l7, l14, l15, cta = he talks to US (no bubble). Shouts stay as the voice gives them: no stretching, no effect. The odd spellings in `say` ("jutroos", "Hladnaa", the comma in l8) make the free voice say the right word (tested with Whisper). Check with Whisper after ANY change of voice. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", takeTempo: 1.12, who: "tata", gap: 0.1, rate: "+2%", keep: 0.16, tail: 3, speak: "Znaš kad znaš da si nešto zaboravio, a ne znaš šta?" },
    { id: "l2", takeTempo: 1.04, who: "tata", gap: 0.2, tail: 3, say: "Mene to muči od jutroos.", speak: "Mene to muči od jutros." },
    { id: "l3", takeTempo: 1, who: "tata", gap: 0.34, rate: "+2%", pitch: "+34Hz", db: 2, tail: 3, speak: "PEGLA!", say: "Pegla!" },                    /* his eyes go wide in the gap */
    { id: "l4", who: "tata", gap: 3.08, keep: 0.2, rate: "-4%", pitch: "+10Hz", tail: 3, say: "Hladnaa. Nije to!", speak: "Hladna. Nije to." },                                    /* runs, the door, shoes off, slippers on, slides to the iron, palm on it */
    { id: "l5", takeTempo: 1, who: "tata", gap: 0.34, rate: "+2%", pitch: "+38Hz", db: 2.5, tail: 3, speak: "DIJETE!", say: "Dijete!" },
    { id: "l6", takeTempo: 1, dbT: 1.2, who: "sin", gap: 1.7, keep: 0.24, tail: 3, speak: "Tata, tu sam." },                                                       /* once round the whole flat */
    { id: "l7", dbT: 1.2, takeTempo: 1.06, who: "tata", gap: 0.85, rate: "-6%", tail: 3, speak: "Nije ni to." },                                                       /* the hug */
    { id: "l8", takeTempo: 1, who: "tata", gap: 0.5, keep: 0.03, rate: "+2%", pitch: "+44Hz", db: 3, tail: 3, speak: "ŽENIN ROĐENDAN!", say: "Ženin, rođendan!" },   /* his eyes go up to the wedding photo */
    { id: "l9", takeTempo: 1.04, who: "tata", gap: 1.1, rate: "+4%", pitch: "+18Hz", tail: 3, speak: "Sretan rođendan!" },                                 /* out; straight cut; the door again */
    { id: "l10", dbT: 1.2, who: "zena", gap: 0.22, tail: 3, speak: "Rođendan mi je u maju." },
    { id: "l11", who: "zena", gap: 0.78, rate: "-2%", tail: 3, speak: "Šta si uradio?" },                                                  /* she looks at the flowers, then at him */
    { id: "l12", takeTempo: 1.04, who: "tata", gap: 0.2, keep: 0.14, rate: "+4%", pitch: "+20Hz", db: 1, tail: 3, speak: "Ne znam! Zaboravio sam!" },
    { id: "l13", takeTempo: 1, who: "tata", gap: 2.7, keep: 0.06, rate: "+2%", pitch: "+34Hz", db: 2.5, tail: 3, speak: "FRIZER! TO JE TO!", say: "Frizer! To je to!" },   /* silence, the ping, the phone: ~1.9 s to read it */
    { id: "l14", dbT: -1.8, takeTempo: 1, who: "tata", gap: 2.05, rate: "-4%", pitch: "-4Hz", tail: 3, speak: "Znao sam." },                                         /* flowers, kiss, off; she stays; the chair */
    { id: "l15", takeTempo: 1.1, who: "tata", gap: 0.34, keep: 0.14, rate: "+2%", tail: 3, say: "Ja sve zaboravim. Al' me Čeiro podsjeti.", speak: "Ja sve zaboravim. Al' me Chairo podsjeti." },
    { id: "cta", takeTempo: 1.1, who: "tata", gap: 0.28, keep: 0.08, rate: "+2%", tail: 3, speak: "Klikni link u bio, tamo imaš sve." },
  ],
});
