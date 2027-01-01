/* episodes/zvuk-cues.js: every moment of the picture, taken from the voices (story seconds; the film runs 1.2x). L.s / L.e = start / end of a line, L.w(id, n) = its n-th word. cut… = a hard cut to another picture. */
window.Z.cues = (L) => {
  const { s, e } = L, w = L.w, c = {};
  /* 1 · the wall plays his song, everybody covers the ears; his thumb makes it silent; both earbuds in */
  c.cutA = s("l2") - 0.05; c.pause = w("l2", 1) + 0.1; c.lay = c.pause + 0.16; c.shw = w("l2", 2) + 0.02; c.budIn = w("l2", 4) + 0.5; c.val = w("l2", 5);
  /* 2 · the earbuds are in, he starts the song again: STILL out of the wall; only he does not notice */
  c.cutP = e("l2") + 0.05; c.again = c.cutP + 0.14; c.nod = s("l3"); c.pj = w("l3", 3); c.cutTel = e("l3") + 0.05; c.play = s("m1") - 0.38;   /* phone on top, shop below, one picture: tap, the message lights up, a breath, and the wall says it */
  /* 3 · mum out of the wall: they freeze, blow up, laugh */
  c.hit = s("m1"); c.cutB = w("m1", 1) - 0.36; /* no cut: the phone slides up and away */ c.lol = w("m1", 4) - 0.05; c.lol2 = e("m1") - 0.06;
  /* 4 · the whole shop laughs behind him; he turns round: dead silence; he turns back: it goes on */
  c.cutC = e("m1") + 0.5; c.turn = s("l4") - 0.24; c.turn2 = e("l4") + 0.16; c.back = e("l4") + 0.86;
  /* 5 · the long johns in the middle of the room: split screen */
  c.g = s("g1"); c.cutG = c.g - 1; c.tap2 = c.g - 0.38; c.sl2 = c.g + 0.02;   /* phone again: he taps "Ljubav"; the phone slides out, her room slides in, the shop below stays */ c.pick = w("g1", 3) - 0.1; c.gl = e("g1") - 0.3;
  /* 6 · the cow: Kenan is proud, then it lands; Dino, while his own voice says it: X, his head, his eyes; and down he goes */
  c.d = s("d1"); c.cutD = c.d - 0.5; c.tap3 = c.d - 0.3; c.ken = w("d1", 3); c.cow = w("d1", 5) - 0.02; c.krava = w("d1", 8); c.x1 = c.cow + 0.05; c.hd = c.krava + 0.02; c.ey = w("d1", 9) + 0.12; c.cutX = e("d1") + 0.05; c.no = s("n1"); c.no2 = w("n1", 1); c.noE = e("n1"); c.dino = s("k1"); c.din2 = w("k1", 1); c.din3 = w("k1", 2); c.dinoE = e("k1"); c.slide = c.no + 0.1; c.thump = c.noE - 0.15;   /* v7: small and ashamed: he sinks slowly while he says it; Kenan right after */
  c.bl = e("d1") - 0.14; /* the two next to him cannot hold it */
  /* 7 · the earbuds come out; she goes on, out of the wall; he looks at the phone; he understands */
  c.cutV = s("l5") - 0.14; c.lolE = c.cutV + 0.7; c.off = e("l5") - 0.1; c.b = c.off + 0.34; c.love = s("g2"); c.cutL = c.love - 0.06; c.cutS = e("g2") + 0.16; c.aj = s("h1"); c.cutF = c.aj - 0.42; c.red = c.cutF + 0.12; c.boom = e("h1") + 0.04; c.hide = c.boom + 0.12;
  c.last = s("l6"); c.cta = e("l6") - 0.02; c.filmEnd = e("cta") + 0.45; return c;
};
