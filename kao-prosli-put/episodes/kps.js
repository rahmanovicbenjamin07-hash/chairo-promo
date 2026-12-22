/* episodes/kps.js: lines (NARACIJA.md, approved 2026-12-22), cues, sounds. */
Object.assign(window.Z, {
  vo: [
    { id: "l1", who: "kenan", gap: 0.1, speak: "Kao prošli put?" },
    { id: "l2", who: "emir", gap: 0.1, speak: "Kao prošli put." },
    { id: "l3", who: "kenan", gap: 0.18, speak: "Pojma nemam šta sam mu radio." },
    { id: "l4", who: "kenan", gap: 0.8, room: 0.16, speak: "Dvjesto glava mjesečno. Sve iste." },
    { id: "l5", who: "kenan", gap: 0.18, room: 0.16, keep: 0.34, speak: "Fade. Fade. Opet fade." , say: "Fejd. Fejd. Opet fejd." },
    { id: "l6", who: "kenan", gap: 0.3, room: 0.16, speak: "Emir! Evo ga." },
    { id: "l7", who: "kenan", gap: 0.12, room: 0.16, keep: 0.2, speak: "Pao vozački triput. Ispitivač izašao na semaforu." },
    { id: "l8", who: "kenan", gap: 0.18, room: 0.16, speak: "Frizure nigdje." },
    { id: "l12", who: "emir", gap: 1.56, speak: "Ti to sve pamtiš?" },
    { id: "l13", who: "kenan", gap: 0.12, speak: "Normalno." },
    { id: "l14", who: "emir", gap: 0.5, keep: 0.16, speak: "Dobro je. Jer ni ja pojma nemam." },
    { id: "l15", who: "kenan", gap: 0.9, speak: "Pa što kažeš kao prošli put?" },
    { id: "l16", who: "emir", gap: 0.12, speak: "Ti si me pitao." },
    { id: "l17", who: "kenan", gap: 0.18, keep: 0.22, speak: "Pošteno. Danas ja biram." },
    { id: "l18", who: "emir", gap: 2.45, speak: "E, ovo hoću svaki put." },
    { id: "l19", who: "kenan", gap: 0.12, speak: "Onda se zapisuje." },
    { id: "l20", who: "kenan", gap: 0.18, keep: 0.2, speak: "Chairo, bilješka: dvojka sa strane, gore makazama, šiške ostaju.", say: "Čeiro. Bilješka: dvojka sa strane, gore makazama, šiške ostaju." },
    { id: "l21", who: "kenan", gap: 0.3, speak: "Tri sedmice kasnije." },
    { id: "l22", who: "kenan", gap: 0.2, speak: "Kao prošli put?" },
    { id: "l23", who: "emir", gap: 0.1, speak: "Kao prošli put." },
    { id: "l24", who: "kenan", gap: 1.0, speak: "Dvojka sa strane, gore makazama, šiške ostaju." },
    { id: "l25", who: "emir", gap: 0.2, speak: "Ti to stvarno pamtiš?!" },
    { id: "l26", who: "kenan", gap: 0.12, speak: "Normalno." },
    { id: "l27", who: "kenan", gap: 0.5, speak: "Jesi položio vozački?" },
    { id: "l28", who: "emir", gap: 0.85, speak: "Kao prošli put." },
    { id: "cta", who: "kenan", gap: 0.4, speak: "Pošalji ovo frizeru kod kojeg se uvijek šišaš kao prošli put.", say: "Pošalji ovo frizeru, kod kojeg se uvijek šišaš kao prošli put." },
  ],
  cues: (L) => {
    const c = {}, s = L.s, e = L.e, w = L.w;
    c.usA = s("l3") - 0.14; c.stopA = s("l3");
    /* the drawer: in, inside, out */
    c.din = e("l3") + 0.02; c.dinD = 1.2; c.inside = c.din + c.dinD;
    c.pull = [w("l5", 0) - 0.16, w("l5", 1) - 0.16, w("l5", 2) - 0.16]; c.slam = [c.pull[1] - 0.02, c.pull[2] - 0.02, e("l5") + 0.04];
    c.big = s("l6") - 0.26; c.bigIn = c.big + 0.36;
    c.slip = [w("l7", 0) - 0.04, w("l7", 1) + 0.04, w("l7", 2) + 0.0]; c.draw = w("l7", 3) - 0.1; c.cardoor = w("l7", 4) + 0.1;
    c.frame = s("l8") - 0.14; c.turn = e("l8") - 0.06; c.dout = e("l8") + 0.5; c.doutD = 0.52; c.back = c.dout + c.doutD;
    c.steps = []; for (let t = c.inside - 0.05; t < c.big - 0.1; t += 0.42) c.steps.push(t);
    c.worry = w("l12", 2) + 0.06; c.sweat = c.worry + 0.14; c.sweatE = e("l13") + 0.3;
    c.creep = w("l13", 0) + 0.12; c.creepE = e("l13") + 0.14; c.click1 = c.creepE + 0.12;
    c.lean = s("l14") - 0.18; c.freeze = w("l14", 5) - 0.02;
    /* the cut */
    c.clipOn = w("l17", 1) - 0.04; c.spin = e("l17") + 0.04; c.k1 = c.spin + 0.26; c.k2 = c.spin + 0.84; c.swap = c.spin + 1.24; c.sn = [1.82, 1.99, 2.16].map((d) => c.spin + d); c.rot = c.spin + 0.36; c.rotE = c.spin + 2.0; c.spin2 = c.spin + 1.5; c.spinE = c.spin + 2.36;
    /* the phone */
    c.grab = s("l19") + 0.05; c.phUp = s("l20") - 0.3; c.tapAdd = s("l20") + 0.29; c.type = c.tapAdd + 0.32; c.typeE = e("l20") - 0.72; c.tapSave = c.typeE + 0.24; c.saved = c.tapSave + 0.22;
    c.capeW = s("l21") - 0.3; c.day2 = c.capeW + 0.3;
    /* three weeks later */
    c.creep2 = e("l23") + 0.0; c.fing = c.creep2 + 0.42; c.click2 = c.fing + 0.14;
    c.ph2 = s("l24") - 0.34; c.sweep = s("l24") + 0.25; c.ph2D = e("l24") - 0.1;
    c.put = s("l26") + 0.22; c.clip3 = s("l27") - 0.22; c.clip3E = w("l27", 2) - 0.02; c.clip4 = e("l28") + 0.06;
    c.cta = s("cta") + 0.02; c.filmEnd = e("cta") + 0.75;
    /* the scissors: the pulse of the film. It breaks off when something is wrong */
    c.snips = []; [[0.16, c.stopA - 0.05], [c.back + 0.22, c.creep - 0.1], [s("l14") + 0.1, c.freeze - 0.1], [s("l22") - 0.1, e("l23") - 0.1]].forEach(([a, b]) => { for (let t = a; t < b; t += 0.92) { c.snips.push(t); if (t + 0.21 < b) c.snips.push(t + 0.21); } });
    return c;
  },
  /* [cue (or a list of them), file, from s, dur s, gain dB (peak), opt: { ph: the hit inside the slice lands on the cue, fi, fo, pan, room }] */
  sfx: [
    ["snips", "dl/390167.mp3", [0.06, 0.4, 0.8, 1.1, 1.5, 1.8], 0.2, -13, { vary: 1, ph: 0.05, pan: 0.2 }],
    ["creakA", "dl/501015.mp3", 0.36, 0.5, -20, {}],
    ["din", "dl/581404.mp3", 0.12, 1.75, -10, { fo: 0.35 }],
    ["pull", "dl/581404.mp3", 2.62, 0.42, -22, { vary: 1, fo: 0.08, room: 0.3 }], ["slam", "dl/581404.mp3", [3.66, 8.5], 0.6, -15, { vary: 1, ph: 0.03, fo: 0.25, room: 0.3 }],
    ["steps", "dl/step.wav", 0.04, 0.45, -17, { vary: 1, ph: 0.01, room: 0.4 }],
    ["big", "dl/509464.mp3", 4.0, 1.75, -12, { fo: 0.2, room: 0.25 }],
    ["slip", "flip-a.mp3", 0.2, 0.3, -15, { fo: 0.1, room: 0.15 }], ["draw", "flip-a.mp3", 0.2, 0.45, -14, { fo: 0.1, room: 0.15 }], ["cardoor", "dl/car-door.mp3", 0, 0.4, -12, { room: 0.2 }], ["frame", "flip-a.mp3", 0.0, 0.4, -16, { fo: 0.1, room: 0.15 }],
    ["turn", "flip-a.mp3", 0.45, 0.25, -17, { fo: 0.05, room: 0.15 }],
    ["dout", "dl/581404.mp3", 3.12, 0.52, -13, { fi: 0.1 }], ["back", "dl/581404.mp3", 8.52, 0.9, -4, { ph: 0.06, fo: 0.4 }],
    ["creep", "dl/581404.mp3", 0.12, 0.34, -17, { fo: 0.1 }], ["click1", "dl/581404.mp3", 6.3, 0.3, -12, { ph: 0.05, fo: 0.15 }],
    ["creep2", "dl/581404.mp3", 0.5, 0.4, -13, { fo: 0.06 }], ["click2", "dl/581404.mp3", 6.3, 0.35, -8, { ph: 0.05, fo: 0.15 }],
    ["creakB", "dl/501015.mp3", 0.6, 0.45, -20, {}], ["creakC", "dl/501015.mp3", 0.36, 0.5, -19, {}], ["creakD", "dl/501015.mp3", 0.36, 0.5, -20, {}], ["creakE", "dl/501015.mp3", 0.7, 0.4, -19, {}],
    ["rot", "dl/559266.mp3", 0.45, 0.62, -13, { fo: 0.15 }], ["spin2", "dl/559266.mp3", 0.75, 0.62, -9, { fo: 0.2 }],
    ["sn", "dl/390167.mp3", [0.4, 1.1, 1.8], 0.2, -8, { ph: 0.05 }],
    ["grab", "thud.wav", 0, 0.14, -24, { fo: 0.08 }],
    ["taps", "click-soft.mp3", 0.03, 0.2, -13, { ph: 0.03 }], ["keys", "key-press.mp3", 0.04, 0.09, -25, { vary: 1, ph: 0.01 }], ["saved", "haptic.wav", 0, 0.12, -13, {}],
    ["capeW", "dl/cape.wav", 0, 0.45, -8, {}], ["phDown", "flap-light.wav", 0.12, 0.3, -24, { fo: 0.1 }], ["put", "thud.wav", 0, 0.25, -20, { fo: 0.12 }],
  ],
  xcues: (c, L) => { c.creakA = L.s("l2") + 0.25; c.creakB = c.lean + 0.05; c.creakC = L.s("l23") + 0.25; c.creakD = L.s("l12") - 0.1; c.creakE = L.s("l25") - 0.08; c.taps = [c.tapAdd, c.tapSave]; c.phDown = c.ph2D; c.keys = []; for (let t = c.type, i = 0; t < c.typeE; t += (c.typeE - c.type) / 25, i++) c.keys.push(t); },
  /* the clipper runs: [from, to, gain dB] */
  clip: (c) => [[c.clipOn, c.k1, -21], [c.k1, c.k1 + 0.36, -13], [c.k1 + 0.36, c.k2, -18], [c.k2, c.k2 + 0.36, -13], [c.clip3, c.clip3E, -20], [c.clip4, c.cta + 0.3, -19], [c.cta + 0.3, c.filmEnd, -31]],
  /* room tones: [file, from, to, gain dB rms] */
  rooms: (c) => [["shop-ambience.mp3", 0, c.din + 0.95, -43], ["dl/540222.mp3", c.din + 0.85, c.dout + 0.42, -40], ["shop-ambience.mp3", c.back - 0.02, c.filmEnd, -43]],
});
