/* episodes/film.js: the full film (NARACIJA.md, approved 2026-12-22). Part 1 (node + browser): lines, cues, room sound, sfx. No music.
   The picture is episodes/film-picture.js. `spk` in cues = who the bubble belongs to. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "pol", gap: 0.1, say: "Ovo niste vi." },
    { id: "l2", who: "tarik", gap: 0.08, say: "Jesam. Nažalost." },
    { id: "l3", who: "pol", gap: 0.75, say: "Šta se desilo?" },
    { id: "l4", who: "tell", gap: 0.12, say: "2016. Slikanje ujutro u osam, a nijedan frizer nema mjesta.", speak: "Dvije hiljade šesnaeste. Slikanje ujutro u osam a nijedan frizer nema mjesta." },
    { id: "l5", who: "tel", gap: -0.055, say: "Puno je, brate.", speak: "Puno je brate.", af: "highpass=f=380,lowpass=f=3200" },
    { id: "l6", who: "t20", gap: 0.12, say: "Samo malo da poravnam." },
    { id: "l7", who: "t20", gap: 0.85, say: "Još malo." },
    { id: "l8", who: "sal", gap: 0.95, say: "Gledajte ovdje." },
    { id: "l9", who: "t20", gap: 0.6, say: "Koliko ovo važi?" },
    { id: "l10", who: "sal", gap: 0.08, say: "Deset godina." },
    { id: "l11", who: "bank", gap: 0.62, say: "Kolegice, dođi vidi ovo." },
    { id: "l12", who: "rec", gap: 0.62, say: "Moram kopirati. Dvaput." },
    { id: "l13", who: "mat", gap: 1.9267, say: "Jeste li sigurni?" },
    { id: "l14", who: "lej", gap: 0.75, say: "Jesam. Nažalost." },
    { id: "l15", who: "sal", gap: 0.79, say: "Istekao vam je." },
    { id: "l16", who: "tarik", gap: 0.26, say: "Napokon!" },
    { id: "l17", who: "sal", gap: 0.2, say: "Slikanje sutra u osam." },
    { id: "l18", who: "lej", gap: 0.62, say: "Ne diraj makaze.", speak: "Ne diraj makaze!" },
    { id: "l19", who: "tarik", gap: 0.12, say: "Ne treba. Chairo, Kenan, fade, večeras u šest.", speak: "Ne treba. Čeiro, Kenan, fejd, večeras u šest.", squeeze: { maxPause: 0.2, keep: 0.16 } },
    { id: "l20", who: "kenan", gap: 1.3, say: "Za pasoš? Onda nema greške." },
    { id: "l21", who: "sal", gap: 0.5, say: "Gledajte ovdje." },
    { id: "l22", who: "tarik", gap: 1.15, say: "Može još jednom?" },
    { id: "l23", who: "sal", gap: 0.12, say: "Vidimo se za deset godina." },
    { id: "l24", who: "pol", gap: 0.7, say: "Ovo niste vi." },
    { id: "l25", who: "pol", gap: 0.8, say: "A, jeste.", speak: "A, jeste." },
    { id: "cta", who: "tarik", gap: 0.45, say: "Pošalji ovo nekome ko ima najgoru sliku u pasošu.", speak: "Pošalji ovo nekome ko ima najgoru sliku u pasošu.", tempo: 1.1 },
  ],
  cues: (L) => {
    const c = {}, S = L.s, E = L.e, W = L.w;
    c.crash = 0;                                             // only the mixer's log uses it
    /* 1 airport */
    c.naz = W("l2", "Nažalost"); c.back = S("l3") - 0.3; c.lookUp = E("l2") + 0.12;
    c.sB = S("l4") - 0.02; c.sB1 = c.sB + 0.45;              // the bathroom door frame
    /* 2 bathroom, 2016: one change per phrase of the narration */
    c.b1 = W("l4", "Slikanje") - 0.12; c.b2 = W("l4", "ujutro") - 0.02; c.b3 = W("l4", "nijedan") + 0.02; c.b4 = W("l4", "nema") + 0.06; c.b5 = E("l4") - 0.02;
    c.fall = Math.max(S("l5") - 0.5, c.b4 + 0.03); c.hang = E("l5") + 0.02; c.grab = c.hang + 0.12;
    c.snip1 = E("l6") + 0.1; c.snip2 = c.snip1 + 0.48; c.snip3 = E("l7") + 0.12; c.clump = c.snip3 + 0.26; c.eyesUp = c.clump + 0.06;
    /* 3 the counter, 2016 */
    c.cut1 = S("l8") - 0.26; c.look = E("l8") - 0.34; c.flash = E("l8") + 0.1; c.close = c.flash + 0.04; c.closed = c.close + 0.26;
    c.ten = S("l10"); c.face = W("l10", "godina") + 0.2;
    /* the ride: the photo stands still */
    c.seam1 = E("l10") + 0.08; c.seam1End = c.seam1 + 0.46; c.pop = W("l11", "dođi") - 0.05;
    c.seam2 = E("l11") + 0.1; c.seam2End = c.seam2 + 0.48; c.copy = W("l12", "Dvaput") - 0.1;
    /* the two copies: out of the copier → on the counter · out again → folded once → into his chest pocket, one pat; Tarik sees it; then the light bar goes on */
    c.cp1 = c.copy + 0.06; c.grab1 = c.cp1 + 0.34; c.let1 = c.grab1 + 0.22; c.land1 = c.let1 + 0.12; c.cp2 = c.cp1 + 0.54; c.grab2 = c.cp2 + 0.32; c.chest = c.grab2 + 0.22; c.fold = c.chest + 0.03; c.folded = c.fold + 0.14; c.slide = c.folded + 0.1; c.slid = c.slide + 0.26; c.pat = c.slid + 0.11; c.flat = c.pat + 0.02;
    c.seam3 = c.grab2 + 1.1467; c.seam3End = c.seam3 + 0.5; c.bride = W("l13", "sigurni") - 0.1; c.hush = E("l13") + 0.02;
    c.lk1 = E("l13") + 0.08; c.lk2 = c.lk1 + 0.24; c.lk3 = c.lk2 + 0.24; c.arm = W("l14", "Nažalost") + 0.1; c.joy = E("l14") - 0.12;
    c.seam4 = S("l15") - 0.56; c.seam4End = c.seam4 + 0.46;
    /* 5 the counter, 2026 */
    c.reach = S("l15") + 0.35; c.punch = E("l15") + 0.08; c.fist = S("l16") - 0.02; c.drop = c.punch + 0.2; c.smile = W("l17", "sutra") + 0.1; c.osam = W("l17", "osam") - 0.12;
    c.sR = E("l17") + 0.1; c.sR1 = c.sR + 0.45;
    /* 6 the renovated bathroom + the booking: one tap per word */
    c.take = W("l18", "makaze") - 0.05; c.phUp = S("l19") + 0.08; c.pan = E("l18") - 0.02; c.pan1 = c.pan + 0.42; c.tapIcon = W("l19", "Čeiro") + 0.12; c.tapK = W("l19", "Kenan") + 0.3; c.roll = W("l19", "fejd") - 0.04; c.tapF = W("l19", "fejd") + 0.36;
    c.wheel = Math.max(W("l19", "večeras") + 0.12, c.tapF + 0.26); c.at18 = W("l19", "šest") + 0.12; c.tapBook = E("l19") + 0.12; c.done = c.tapBook + 0.14; c.phDn = c.done + 0.56;
    c.sS = S("l20") - 0.5; c.sS1 = c.sS + 0.45;
    /* 7 Kenan's shop */
    c.stroke = c.sS1 - 0.1; c.strokeEnd = W("l20", "Onda") - 0.05; c.brush = c.strokeEnd + 0.12; c.cape = E("l20") - 0.42;
    /* 8 the counter again, the next morning */
    c.cut2 = S("l21") - 0.24; c.wide = S("l21") + 0.25; c.flash2 = E("l21") + 0.1; c.close2 = c.flash2 + 0.04; c.closed2 = c.close2 + 0.26; c.lean = c.closed2 + 0.02; c.see = c.lean + 0.4; c.her = S("l22") - 0.12;
    c.slam = E("l23") + 0.06; c.slam1 = c.slam + 0.42;
    /* 9 the airport, years later */
    c.open2 = S("l24") + 0.2; c.quiet = E("l24") + 0.02; c.shut = E("l24") + 0.32; c.peek = S("l25") - 0.3; c.nod = S("l25") + 0.2; c.down = E("l25") - 0.15; c.stamp = E("l25") + 0.26;
    c.cta = S("cta"); c.brand = E("cta") + 0.68; c.filmEnd = c.brand;
    c.sBpre = c.sB - 0.12; c.s1pre = c.seam1 - 0.05; c.s2pre = c.seam2 - 0.1; c.s3pre = c.seam3 - 0.1; c.s4pre = c.seam4 - 0.1; c.sRpre = c.sR - 0.1; c.sSpre = c.sS - 0.1; c.slamPre = c.slam + 0.1;
    c.taps = [c.tapIcon, c.tapK, c.tapF, c.tapBook]; c.ticks = [c.roll + 0.1, c.wheel + 0.06, (c.wheel + c.at18) / 2 + 0.05]; c.zero = 0; c.l23s = S("l23") - 0.05; c.rideEnd = c.seam4End;
    return c;
  },
  /* the ROOM of every place [file, from, to, volume, fade in, fade out]. No music anywhere. A 0.05 s fade out = the room stops dead (a written pause). */
  ambience: [
    ["dl/bed-airport.wav", "zero", "naz", 1, 0.02, 0.06], ["dl/bed-airport.wav", "back", "sB1", 1, 0.05, 0.3],
    ["dl/bed-bath.wav", "sBpre", "clump", 1.6, 0.25, 0.05],
    ["dl/bed-office.wav", "cut1", "ten", 1.1, 0.04, 0.06],
    ["dl/bed-bank.wav", "s1pre", "seam2End", 0.85, 0.12, 0.25], ["dl/bed-hotel.wav", "s2pre", "seam3End", 1, 0.2, 0.25],
    ["dl/bed-wedding.wav", "s3pre", "hush", 1, 0.2, 0.05], ["dl/bed-wedding.wav", "joy", "seam4End", 1, 0.1, 0.25],
    ["dl/bed-office.wav", "s4pre", "osam", 1.1, 0.2, 0.05],
    ["dl/bed-bath.wav", "sRpre", "sS1", 1.7, 0.2, 0.25], ["dl/bed-shop.wav", "sSpre", "cut2", 1.1, 0.2, 0.05],
    ["dl/bed-office.wav", "cut2", "flash2", 1.1, 0.04, 0.12], ["dl/bed-office.wav", "l23s", "slam1", 1.1, 0.06, 0.2],
    ["dl/bed-airport.wav", "slamPre", "quiet", 1, 0.2, 0.05], ["dl/bed-airport.wav", "stamp", "filmEnd", 1, 0.05, 0.3],
  ].map(([f, ...r]) => [`assets/sfx/${f}`, ...r]),
  /* [cue, file, offset, volume, peak (its onset in the file), maxDur]: one real sound per event */
  sfx: [
    ["naz", "flip-a.mp3", -0.1, 1.5, 0.02], ["back", "dl/rustle.wav", 0, 0.5, 0.046],
    ["sB", "dl/door-open.wav", 0.02, 0.75, 0.029], ["hang", "dl/hangup.wav", 0, 0.15, 0.02, 0.62], ["grab", "dl/s-snip2.wav", 0.12, 0.22, 0.049],
    ["snip1", "dl/s-snip1.wav", 0, 0.85, 0.056], ["snip2", "dl/s-snip2.wav", 0, 0.85, 0.053], ["snip3", "dl/s-snip3.wav", 0, 0.95, 0.075], ["clump", "dl/rustle.wav", 0, 0.8, 0.046],
    ["flash", "dl/s-shutter.wav", 0, 1.1, 0.004, 0.3], ["seam1", "dl/garage.wav", 0, 1.1, 0.018, 0.75], ["pop", "laugh-short.wav", 0.18, 1.5, 0.031],
    ["seam2", "dl/revolving.wav", -0.04, 0.5, 0.018, 0.85], ["copy", "dl/copier.wav", 0, 0.55, 0.023, "seam3End"], ["cp1", "dl/rustle.wav", 0.02, 0.7, 0.046], ["cp2", "dl/rustle.wav", 0.02, 1, 0.046], ["fold", "flip-a.mp3", 0.1, 1.15, 0.26], ["pat", "thud.wav", 0, 0.22, 0],
    ["joy", "dl/laughs.wav", 0, 0.75, 0.236, 1.1], ["joy", "dl/applause.wav", 0.05, 0.6, 0.012, 1.25],
    ["seam4", "dl/garage.wav", 0, 1.1, 0.018, 0.7], ["punch", "dl/s-punch.wav", 0, 0.9, 0.134], ["drop", "flap-short.wav", 0.02, 0.3, 0.003, 0.5], ["fist", "dl/cape.wav", 0, 6, 0.1],
    ["sR", "dl/door-open.wav", 0.02, 0.75, 0.029], ["take", "dl/s-snip2.wav", 0.1, 0.6, 0.049], ["phUp", "whoosh-short.mp3", 0, 0.22, 0.092], ["done", "haptic.wav", 0, 0.35, 0.002], ["done", "chime-tight.wav", 0, 1.1, 0.021],
    ["sS", "door-bell.mp3", 0.1, 0.4, 0.023, 1.1], ["stroke", "clipper.mp3", 0, 2.6, 0.3, "strokeEnd"], ["brush", "scrape.wav", 0, 3.2, 0.01], ["brush", "scrape.wav", 0.3, 2.8, 0.01], ["cape", "flap-short.wav", 0, 0.4, 0.003, 0.7],
    ["flash2", "dl/s-shutter.wav", 0, 1.1, 0.004, 0.3], ["slam", "dl/garage.wav", 0, 1.2, 0.018, 0.5], ["slam1", "dl/door-close.wav", -0.04, 0.55, 0.56, 0.95],
    ["open2", "flip-a.mp3", -0.1, 1.5, 0.02], ["stamp", "dl/s-stamp.wav", 0, 0.8, 0.09], ["stamp", "thud.wav", 0, 0.3, 0],
  ].map(([c, f, ...r]) => [c, f.startsWith("dl/") ? `assets/sfx/${f}` : f, ...r]),
  sfxLists: [["taps", "click-soft.mp3", 0.75, 0.048], ["ticks", "tick.wav", 0.4, 0]],
});
