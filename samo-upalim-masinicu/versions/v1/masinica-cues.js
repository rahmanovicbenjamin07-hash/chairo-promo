/* episodes/masinica-cues.js: named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). Picture and sound use ONLY these.
   b1…b4 = the clipper goes on, b1e…b4e = it goes off. Straight cuts: two, home, day, chair, thumb, back, mir, near, turn. */
window.Z.cues = (L) => { const { s, e, w } = L, c = {}, B = window.BZ;
  /* l1: frame 0 to us; show = "ja samo upalim": he lifts the clipper beside his face, the thumb lies on the switch (it stays off) */
  c.show = w("l1", 5) - 0.12;
  /* two = the client and Kenan; pit = "da te pitam nešto"; inv = "investiciju": Kenan's thumb; b1: tri0 → tri1 = his finger draws the pyramid; wide = both arms wide open; proud = l3, hand on his heart */
  c.two = s("l2") - 0.06; c.pit = w("l2", 1); c.inv = w("l2", 7) - 0.05; c.b1 = e("l2") - 0.01; c.b1e = c.b1 + B.b1; c.tri0 = c.b1 + 0.12; c.tri1 = c.b1 + 1.0; c.wide = c.b1 + 1.12; c.heart = s("l3") - 0.08;
  /* home = the hall, he is just in; pol = her arm shows the shelf; pull = his hand goes into the jacket; b2; brow = her eyebrow; take = her hand is on the clipper; drl = the drill lies in his hand; lookUs = he looks at us with it */
  c.home = s("l4") - 0.16; c.zena = s("l5") - 0.05; c.pol = w("l5", 3) - 0.08; c.pull = e("l5") - 0.34; c.b2 = e("l5") + 0.04; c.b2e = c.b2 + B.b2; c.brow = c.b2 + 0.32; c.take = c.b2e - 0.26; c.drl = w("l6", 3) - 0.02; c.lookUs = e("l6") - 0.16;
  /* day = the next day, the door, the hug; clap = his hand claps Haris's back; chair = in the chair; nk = Kenan bends to the neck */
  c.day = s("l7") - 0.24; c.hug = s("l7") + 0.02; c.clap = w("l7", 2) + 0.1; c.clap2 = c.clap + 0.3; c.chair = s("l8") - 0.24;
  /* thumb = the insert: the thumb moves to the switch by itself; back = the faces again; b3; shut = Haris closes his mouth; dwn = his eyes go down; mir = the mirror; see = Kenan's eyes come up; die = the nod dies; b3e = off */
  c.thumb = w("l8", 3) + 0.02; c.press = c.thumb + 0.3; c.back = s("l9") - 0.1; c.b3 = e("l9") - 0.01; c.b3e = c.b3 + B.b3; c.shut = c.b3 + 0.12; c.dwn = c.b3 + 0.36; c.mir = c.b3 + 0.92; c.see = c.mir + 0.42; c.die = c.mir + 0.62;
  /* near = close on the two, "Harise."; ask = l13; hit = it arrives in Kenan's face; b4 = on again; turn = he has turned to us; wipe = the forearm over his eyes; nod = the real nod; b4e = off */
  c.near = s("l12") - 0.14; c.ask = s("l13"); c.kum = w("l13", 4); c.hit = e("l13") + 0.12; c.b4 = s("l14") - 1.3; c.b4e = c.b4 + B.b4; c.turn = c.b4 + 0.16; c.wipe = c.b4 + 0.5; c.da = s("l14"); c.nod = e("l14") + 0.06;
  /* us = to the barbers, eyes still wet, picture sharp; cta = the blur */
  c.us = s("o1") - 0.1; c.mas = w("o1", 4) - 0.05; c.app = w("o1", 7) - 0.05; c.cta = s("cta") - 0.1; c.filmEnd = e("cta") + 0.65; return c; };
