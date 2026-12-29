/* episodes/pita-cues.js: named moments, hung on the voice (L.s = start, L.e = end, L.w = word n of a line, from 0). The picture and the sounds use ONLY these; no typed seconds anywhere else. */
window.Z.cues = (L) => { const { s, e, w } = L, c = {};
  /* ROOM (evening, the living room): eno = she points at him; ping1 = his phone lights up, the notification drops in; look1 = her head snaps to it; read1 = she reads; das = she jumps up with the phone; run = off to the bathroom */
  c.eno = w("l1", 5) - 0.08; c.ping1 = s("k1") - 0.5; c.look1 = c.ping1 + 0.12; c.read1 = s("l2") - 0.12; c.idu = w("l2", 1) - 0.05; c.das = s("l3") - 0.06; c.run = e("l3") - 0.02;
  /* BATH: in = she comes in from the left; mus = MUŠKI; ping2 = the phone in her hand lights up; koji, tarik, tri (three fingers) */
  c.bath = s("k2") - 0.16; c.in = c.bath + 0.1; c.l4 = s("l4") - 0.06; c.mus = w("l4", 2) - 0.03; c.ping2 = s("l5") - 0.48; c.koji = s("l5b") - 0.06; c.tarik = s("k3") - 0.06; c.l6 = s("l6") - 0.06; c.tri = w("l6", 4) - 0.1;
  /* ping3 = the photo: lands, opens (opn3), up beside his head (up3), ISTI TI!; k4 = proud; think8 = she adds it up; dij = IMAŠ DIJETE; jump = he jumps, half his face is shaved */
  c.ping3 = s("l7") - 0.8; c.opn3 = c.ping3 + 0.3; c.up3 = s("l7") - 0.2; c.isti = s("l7") - 0.04; c.k4 = s("k4") - 0.05; c.djelo = w("k4", 2) - 0.05; c.think8 = e("k4") + 0.02; c.dij = s("l8") - 0.06; c.jump = s("k5") - 0.06; c.sis = w("k5", 4) - 0.06;
  /* ping4 = the boy's own message; vid = it plays; tab = "Ne vidim tablu"; l9 = only a haircut; amra, mama; giggle = she laughs; slap = the towel */
  c.ping4 = s("b1") - 0.52; c.vid = s("b1") - 0.06; c.tab = w("b1", 6) - 0.05; c.drop = e("b1") + 0.06; c.l9 = s("l9") - 0.06; c.friz = w("l9", 3) - 0.05; c.k6 = s("k6") - 0.05; c.amra = s("l10") - 0.05; c.mama = s("k7") - 0.05; c.srd = w("k7", 5); c.gig = e("k7") - 0.02; c.l11 = s("l11") - 0.05; c.tako = w("l11", 4) - 0.02; c.slap = c.tako + 0.06;
  /* LINK: she holds the phone out to us; send = the link goes out. LATER: the last stroke (str0 → str1), ping5 = the push, show = he holds it out to us, big */
  c.link = s("l12") - 0.14; c.send = w("l12", 1) + 0.12; c.later = e("l12") + 0.1; c.str0 = c.later + 0.06; c.str1 = c.str0 + 0.42; c.ping5 = s("k8") - 0.62; c.show = c.ping5 + 0.16; c.bez = w("k8", 1) - 0.04;
  /* END: close, lijep = his last line; cta = as he finishes: the blur and the card; both outro lines are a voice-over, nobody in the picture speaks them (owner, vidio-je round 5) */
  c.end = s("l13") - 0.12; c.lij = s("k9") - 0.06; c.lijw = w("k9", 3) - 0.05; c.cta = e("k9") + 0.04; c.filmEnd = e("o2") + 0.65; return c; };
