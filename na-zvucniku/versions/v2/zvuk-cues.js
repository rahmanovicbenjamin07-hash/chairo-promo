/* episodes/zvuk-cues.js: every moment of the picture, taken from the voices (story seconds; the film runs 1.2x). L.s / L.e = start / end of a line, L.w(id, n) = its n-th word. cut… = a hard cut to another picture. */
window.Z.cues = (L) => {
  const { s, e } = L, w = L.w, c = {};
  /* 1 · the wall plays his music, everybody covers the ears; his thumb makes it silent; both earbuds in */
  c.cutA = s("l2") - 0.05; c.pause = w("l2", 1) + 0.1; c.lay = c.pause + 0.16; c.shw = w("l2", 2) + 0.02; c.budIn = w("l2", 4) + 0.5; c.val = w("l2", 5);
  c.cutTel = e("l2") + 0.05; c.play = c.cutTel + 0.42;
  /* 2 · mum out of the wall: they freeze, then they laugh */
  c.hit = s("m1"); c.cutB = c.hit - 0.07; c.lol = w("m1", 4) - 0.05; c.lol2 = e("m1") - 0.06; c.cutB2 = w("m1", 4) - 0.1;
  c.cutC = s("l3") - 0.07; c.nod = s("l3");
  /* 3 · he types; Kenan reads it over his shoulder; bear ears for the bench */
  c.cutR = e("l3") + 0.06; c.ty = c.cutR + 0.24; c.tyE = c.ty + 1.5; c.sent = c.tyE + 0.16; c.cutM = c.sent + 0.5; c.ear = c.cutM + 0.12; c.turn = c.ear + 0.92; c.hush = c.turn + 0.14;
  /* 4 · the cartoon: split screen */
  c.g = s("g1"); c.cutG = c.g - 0.08; c.cry = w("g1", 5);
  /* 5 · the cow: Kenan is proud, then it lands; Dino without a word: X, his head, his eyes */
  c.d = s("d1"); c.cutD = c.d - 0.1; c.ken = w("d1", 3); c.cow = w("d1", 5) - 0.02; c.krava = w("d1", 8); c.cutX = e("d1") + 0.1; c.x1 = c.cutX + 0.12; c.hd = c.cutX + 1.02; c.ey = c.cutX + 1.66; c.slide = c.ey + 0.18; c.thump = c.slide + 0.4;
  c.cutR2 = c.thump + 0.3; c.ty2 = c.cutR2 + 0.18; c.tyE2 = c.ty2 + 1.25; c.sent2 = c.tyE2 + 0.14; c.on2 = c.sent2 + 0.26; c.off2 = s("l5") - 0.12;
  /* 6 · the earbuds come out; she goes on, out of the wall; he looks at the phone; he understands */
  c.cutV = s("l5") - 0.14; c.off = e("l5") - 0.1; c.b = c.off + 0.34; c.love = s("g2"); c.cutL = c.love - 0.06; c.cutS = e("g2") + 0.16; c.cutF = c.cutS + 1.25; c.red = c.cutF + 0.16; c.boom = c.cutF + 1.12; c.hide = c.boom + 0.12;
  c.last = s("l6"); c.cta = e("l6") - 0.02; c.filmEnd = e("cta") + 0.45; return c;
};
