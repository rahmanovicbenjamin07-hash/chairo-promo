/* episodes/zvuk-cues.js: every moment of the picture, taken from the voices (story seconds; the film runs 1.2x). L.s / L.e = start / end of a line, L.w(id, n) = its n-th word. */
window.Z.cues = (L) => {
  const { s, e } = L, w = L.w, c = {};
  /* 1 · the wall plays his music; his thumb makes it silent; the second earbud; the phone */
  c.pause = w("l2", 0) + 0.06; c.shw = w("l2", 1); c.budIn = w("l2", 3) + 0.3; c.zoom = w("l2", 4) - 0.06; c.play = e("l2") + 0.04; c.go = c.play + 0.1;
  /* 2 · THE MOVE: c.go → the cone (c.hit) → the three faces → back */
  c.hit = s("m1"); c.kick = c.hit + 0.34; c.f1 = c.hit + 0.74; c.f2 = c.hit + 1.16; c.f3 = c.hit + 1.56; c.bk0 = c.hit + 1.74; c.bk1 = c.hit + 2.5;
  /* 3 · pants */
  c.nod = s("l3"); c.mic = e("l3") + 0.04; c.bite = w("l4", 2) - 0.02; c.bear = w("l4", 4); c.micE = e("l4") + 0.12; c.tap = s("l5") - 0.2; c.pt = s("l5") + 0.26; c.ptE = e("l6") + 0.1;
  /* 4 · the cartoon */
  c.g = s("g1"); c.cry = w("g1", 5); c.wipe = w("g1", 7) + 0.1;
  /* 5 · the cow: on with pride, dead on "krava"; down he goes */
  c.d = s("d1"); c.ken = w("d1", 4); c.cow = w("d1", 8) + 0.1; c.slide = e("d1") + 0.04; c.thump = c.slide + 0.4; c.mic2 = s("l8") - 0.24; c.mic2E = s("m2") - 0.4; c.on2 = e("l8") + 0.1;
  /* 6 · mum does not stop: one earbud, the other one, and his eyes go the way of the sound */
  c.m = s("m2"); c.off2 = c.m + 0.02; c.b1 = w("m2", 4) - 0.02; c.lay = w("m2", 5) + 0.1; c.b2 = w("m2", 6) + 0.06; c.e1 = w("m2", 9) - 0.1; c.e2 = c.e1 + 0.5; c.e3 = c.e2 + 0.46; c.e4 = c.e3 + 0.4; c.got = s("m3");
  c.all = s("s1"); c.cta = e("s1") - 0.06; c.filmEnd = e("cta") + 0.45; return c;
};
