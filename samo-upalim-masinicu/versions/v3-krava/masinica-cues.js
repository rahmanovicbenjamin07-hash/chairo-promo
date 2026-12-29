/* episodes/masinica-cues.js: named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). Picture and sound use ONLY these.
   b1…b3 = the clipper goes on, b1e…b3e = it goes off. Straight cuts: two, home, day, horn, ben1, b3e, laugh, back1, ques, cow, ben2, think, laugh2, us. */
window.Z.cues = (L) => { const { s, e, w } = L, c = {}, B = window.BZ;
  /* l1: frame 0 to us; show = "ja samo upalim": he lifts the clipper beside his face, the thumb lies on the switch (it stays off) */
  c.show = w("l1", 5) - 0.12;
  /* two = the client and Kenan; pit = "da te pitam nešto"; inv = "investiciju": Kenan's thumb; b1: tri0 → tri1 = his finger draws the pyramid; wide = both arms wide open; heart = l3 */
  c.two = s("l2") - 0.06; c.pit = w("l2", 1); c.inv = w("l2", 7) - 0.05; c.b1 = e("l2") - 0.01; c.b1e = c.b1 + B.b1; c.tri0 = c.b1 + 0.12; c.tri1 = c.b1 + 1.0; c.wide = c.b1 + 1.12; c.heart = s("l3") - 0.08;
  /* home = the hall, he is just in; pol = her arm shows the shelf; pull = his hand goes into the jacket; b2; brow = her eyebrow; mad = she gets angry; the cut comes with the end of the noise */
  c.home = s("l4") - 0.16; c.zena = s("l5") - 0.05; c.pol = w("l5", 3) - 0.08; c.pull = e("l5") - 0.34; c.b2 = e("l5") + 0.04; c.b2e = c.b2 + B.b2; c.brow = c.b2 + 0.2; c.mad = c.b2 + 0.52;
  /* day = the next day, the full shop; thu = Kenan's thumb ("milion"); b3; horn = closer: Haris goes on and makes horns; ben1 = the three on the bench hear it; toK = their eyes go to Kenan; b3e = off: everybody waits, Kenan still nods; open = his eyes open */
  c.day = c.b2e; c.thu = w("l6", 9) - 0.05; c.b3 = e("l6") - 0.01; c.b3e = c.b3 + B.b3; c.horn = c.b3 + 0.5; c.ben1 = c.b3 + 1.55; c.toK = c.ben1 + 0.78; c.open = c.b3e + 0.36;
  /* l7 "I? Da il ne?"; us1 = he looks at us; da; laugh = the shop explodes; slide = Tarik goes off the bench, thump = he is down; back1 = the whole shop again, l9 */
  c.ask = s("l7"); c.us1 = e("l7") + 0.08; c.da = s("l8"); c.laugh = e("l8") + 0.3; c.slide = c.laugh + 0.5; c.thump = c.slide + 0.34; c.back1 = s("l9") - 0.16;
  /* ques = the question at last, on Haris; cow = "samo muko ko krava": we see it; ben2 = l11; think = Kenan thinks about it; mil = "Milion."; acc = he accepts; muu; laugh2 = again */
  c.ques = s("l10") - 0.12; c.cow = w("l10", 8) - 0.06; c.ben2 = s("l11") - 0.2; c.think = s("l12") - 0.42; c.mil = s("l13"); c.acc = e("l13") + 0.12; c.muu = s("l14"); c.laugh2 = e("l14") + 0.1;
  /* us = to the barbers, picture sharp; cta = the blur */
  c.us = s("o1") - 0.1; c.mas = w("o1", 4) - 0.05; c.app = w("o1", 7) - 0.05; c.cta = s("cta") - 0.1; c.filmEnd = e("cta") + 0.65; return c; };
