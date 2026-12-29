/* episodes/masinica-cues.js: named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). Picture and sound use ONLY these. Times before config.speed.
   b1…b3 = the clipper goes on, b1e…b3e = it goes off. Straight cuts: two, home, day, horn, ben1, out, sit, laugh, back1; then the blur (cta). */
window.Z.cues = (L) => { const { s, e, w } = L, c = {}, B = window.BZ;
  /* l1: frame 0 to us; show = "ja samo upalim": he lifts the clipper beside his face, the thumb lies on the switch (it stays off) */
  c.show = w("l1", 5) - 0.12;
  /* two = the client and Kenan; inv = "investiciju": Kenan's thumb; b1: tri0 → tri1 = his finger draws the pyramid; wide = both arms wide open; heart = l3 */
  c.two = s("l2") - 0.06; c.inv = w("l2", 2) - 0.05; c.b1 = e("l2") - 0.01; c.b1e = c.b1 + B.b1; c.tri0 = c.b1 + 0.12; c.tri1 = c.b1 + 1.0; c.wide = c.b1 + 1.12; c.heart = s("l3") - 0.08;
  /* home = the hall, he is just in; pol = her arm shows the shelf; sto = "Stoji tu već tri mje–"; pull = while she talks his hand goes into the jacket, the clipper is up; b2 = it cuts her off inside a word; until stop she talks on, unheard; brow = her eyebrow; mad = she gets angry; the cut comes with the end of the noise */
  c.home = s("l4") - 0.16; c.zena = s("l5") - 0.05; c.pol = w("l5", 3) - 0.08; c.sto = w("l5", 5) - 0.06; c.pull = e("l5") - 0.72; c.b2 = e("l5") - 0.01; c.b2e = c.b2 + B.b2; c.stop = c.b2 + 0.72; c.brow = c.stop + 0.08; c.mad = c.b2 + 1.14;
  /* day = the next day, the full shop; thu = Kenan's thumb ("milion"); b3 = the long one. In the chair: horn (closer), boom1, boom2 = his head explodes, shown with both hands, handE = hands down; slit = a finger across his throat. ben1 = the three on the bench see it */
  c.day = c.b2e; c.thu = w("l6", 4) - 0.05; c.b3 = e("l6") - 0.01; c.b3e = c.b3 + B.b3; c.horn = c.b3 + 0.36; c.boom1 = c.b3 + 0.5; c.boom2 = c.b3 + 0.9; c.handE = c.b3 + 1.2; c.slit = c.b3 + 1.32; c.slitE = c.slit + 0.36; c.ben1 = c.b3 + 2.06;
  /* out = he is out of the chair, land = both feet down; then a new position every 0.2-0.4 s: crane = karate, p1, p2 = punches at somebody who isn't there, kick; hit = the other one hits back; lift = he is picked up by the cape and hangs there kicking; tum = thrown over, spin = headspin, hop = off his head, fly = out of the picture like a superhero; sit = he drops back into the chair from above, sat = he sits; toK = the bench looks at Kenan */
  c.out = c.b3 + 2.66; c.land = c.out + 0.3; c.crane = c.land + 0.1; c.p1 = c.crane + 0.34; c.p2 = c.p1 + 0.24; c.kick = c.p2 + 0.24; c.hit = c.kick + 0.4; c.lift = c.hit + 0.26; c.tum = c.lift + 0.7; c.spin = c.tum + 0.3; c.hop = c.spin + 0.95; c.fly = c.hop + 0.2; c.sit = c.fly + 0.5; c.sat = c.sit + 0.26; c.toK = c.sat + 0.2; c.open = c.b3e + 0.36;
  /* l7 "I? Da il ne?"; us1 = he looks at us; da; laugh = the shop explodes; slide = Tarik goes off the bench, thump = he is down; back1 = the whole shop, Kenan looks from one to the other; what the question was, nobody says */
  c.ask = s("l7"); c.us1 = e("l7") + 0.08; c.da = s("l8"); c.laugh = e("l8") + 0.3; c.slide = c.laugh + 0.5; c.thump = c.slide + 0.34; c.back1 = c.laugh + 1.45;
  /* cta = the blur and the card; from here a voice only, nobody in the picture talks */
  c.cta = s("o1") - 0.22; c.filmEnd = e("cta") + 0.7; return c; };
