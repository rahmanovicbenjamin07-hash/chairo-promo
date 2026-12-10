/* lib/film.js — "Dijaspora stiže · crtano": dijaspora v9 retold in the drawn ulica world, as a 2.5D multiplane film.
   Every scene is a stack of flat layers at their own depth (lib/plane.js); one pinhole camera moves through them, so the cranes,
   dollies and pans carry real parallax and foreground pieces (lamp posts, snow, a car roof, a shoulder) sweep past the lens.
   Every time is a cue from config.js (T.cues), never a typed second. Seek-safe: no random, no timers, baked keyframes + sets.
   Scenes: H hook (the car queue → LEO'S BARBERSHOP) · Q the queue + the lock (last December) · D the dinner (twice) · M Munich +
   the phone (chat, profile, the Chairo app) · S the street on the 26th (walk, shout, izvoli) · I the chair · N the night queue. */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, S0 = window.Sets, { box, shadow, fig, C } = S0;
  const $ = (s) => document.querySelector(s);
  const TOTAL = T.total;
  const tl = gsap.timeline({ paused: true });
  tl.to({}, { duration: TOTAL }, 0);
  const IR = { immediateRender: false };
  const P = Plane.make(tl, $("#stage"));
  const lerp = (a, b, p) => a + (b - a) * p;
  const L = (id) => T.lines[id];
  /* the word start in a line (first spoken char of the nth occurrence of `w`) */
  const W = (id, w, n = 0) => { const l = L(id), txt = l.text.toLowerCase(); let i = -1; for (let k = 0; k <= n; k++) i = txt.indexOf(w.toLowerCase(), i + 1); return i < 0 ? l.start : l.times[i]; };

  /* ---------------- the cast (World.person looks; lib/world.js) ---------------- */
  const SK = World.SKIN;
  const LOOK = {
    emirQ: { shirt: "#24345A", top: "puffer", acc2: "#2E3F6B", hair: "curly", hairC: "#2a1d15", scarf: "#C8423B", skin: SK.b, pants: "#2B2F36" },
    emirW: { shirt: "#24345A", top: "puffer", acc2: "#2E3F6B", hair: "curly", hairC: "#2a1d15", scarf: "#C8423B", skin: SK.b, pants: "#2B2F36" },
    emirCave: { shirt: "#2E7D57", top: "sweater", acc2: "#F3ECDD", hair: "wild", hairC: "#2a1d15", beard: "#2a1d15", skin: SK.b },
    emirFresh: { shirt: "#2E7D57", top: "sweater", acc2: "#F3ECDD", hair: "fresh", hairC: "#2a1d15", skin: SK.b },
    emirHome: { shirt: "#C8423B", top: "hoodie", acc2: "#A8352F", hair: "curly", hairC: "#2a1d15", skin: SK.b },
    leo: { shirt: "#F7F6F1", hair: "buzz", hairC: "#1f1612", apron: "#1E2328", apronLogo: true, skin: SK.c, browC: "#1f1612" },
    mama: { shirt: "#7B4FA0", top: "cardigan", acc2: "#F3ECDD", hair: "scarf", hairC: "#D9706B", skin: SK.a, pants: "#4A3C5E" },
    tata: { shirt: "#5E7F9E", top: "sweater", acc2: "#E8DFC9", hair: "bald", hairC: "#9AA0A4", mous: "#8E9498", skin: SK.b },
  };
  const QL = [  // the queue: winter jackets, beanies
    { shirt: "#C8423B", top: "puffer", hair: "short", beanie: "#2E7D57", skin: SK.a },
    { shirt: "#2E7D57", top: "coat", acc2: "#F3ECDD", hair: "side", hairC: "#5A3A22", skin: SK.b },
    { shirt: "#E2A93B", top: "puffer", hair: "buzz", beanie: "#24345A", skin: SK.c },
    { shirt: "#5E676D", top: "coat", hair: "short", hairC: "#3b2a1d", beanie: "#C8423B", skin: SK.a },
    { shirt: "#3D6FA8", top: "puffer", hair: "fade", skin: SK.d },
    { shirt: "#8A4F7D", top: "coat", acc2: "#F3ECDD", hair: "curly", hairC: "#151515", skin: SK.b },
    { shirt: "#A8352F", top: "coat", hair: "bald", hairC: "#3b2a1d", beanie: "#E2A93B", skin: SK.b },
    { shirt: "#3F8C5A", top: "puffer", hair: "side", hairC: "#2a1d15", skin: SK.a, beanie: "#F3ECDD" },
  ];
  const ql = (i, over) => Object.assign({ pants: "#2B2F36" }, QL[i % QL.length], over || {});
  /* mouth / face states (World.person classes) */
  const FACE = ["eyesO", "eyesH", "eyesB", "browN", "browA", "browS", "mS", "mG", "mF", "mD", "mO"];
  const MOOD = { smile: ["eyesO", "browN", "mS"], happy: ["eyesH", "browN", "mG"], bored: ["eyesB", "browS", "mF"], angry: ["eyesO", "browA", "mD"],
    shock: ["eyesO", "browS", "mO"], sad: ["eyesB", "browS", "mD"], grin: ["eyesH", "browN", "mS"], talk: ["eyesO", "browN", "mG"] };
  const q = (id, cls) => `#${id} .${cls}`;
  const mood = (id, m, t) => FACE.forEach((g) => tl.set(q(id, g), { opacity: MOOD[m].includes(g) ? 1 : 0 }, t));
  const moodNow = (id, m) => FACE.forEach((g) => gsap.set(q(id, g), { opacity: MOOD[m].includes(g) ? 1 : 0 }));
  /* speaking: the mouth opens and closes on the line's own syllables (vowels from the take's char times); only for real speakers */
  /* v2: exactly ONE mouth shape is visible at any time. Each vowel opens the mouth (wide / round, alternating), and it
     closes to the mood's own closed mouth before the next vowel (v1 left the frown on under the open mouth = two mouths,
     and held the round "o" between syllables = a shocked face instead of talking). */
  const MOUTHS = ["mS", "mG", "mF", "mD", "mO"];
  const mouthSet = (id, m, t) => MOUTHS.forEach((g) => tl.set(q(id, g), { opacity: g === m ? 1 : 0 }, t));
  function talk(id, lineId, base = "smile", t1) {
    const l = L(lineId), V = /[aeiouAEIOU]/;
    const closed = (MOOD[base].find((g) => MOUTHS.includes(g)) === "mG") ? "mS" : MOOD[base].find((g) => MOUTHS.includes(g));
    const ts = [];
    [...l.text].forEach((ch, i) => { const t = l.times[i]; if (V.test(ch) && (!ts.length || t - ts[ts.length - 1] >= 0.11) && !(t1 && t > t1)) ts.push(t); });
    mood(id, base, l.start - 0.02); mouthSet(id, closed, l.start - 0.02);
    ts.forEach((t, k) => {
      const next = ts[k + 1] != null ? ts[k + 1] : l.end, open = Math.min(0.12, Math.max(0.06, (next - t) * 0.6));
      mouthSet(id, k % 3 === 1 ? "mO" : "mG", t);
      mouthSet(id, closed, t + open);
    });
    mood(id, base, t1 || l.end + 0.02);
  }
  const blink = (id, ts) => ts.forEach((t) => { tl.set(q(id, "eyesO"), { scaleY: 0.1, transformOrigin: "50% 50%", svgOrigin: "80 106" }, t); tl.set(q(id, "eyesO"), { scaleY: 1 }, t + 0.1); });
  /* an idle breath / sway so a figure is never frozen */
  function breathe(id, t0, t1, amp = 1, ph = 0) {
    const d = 1.6 + ((ph * 7) % 5) / 10;
    const n = Math.max(1, Math.floor((t1 - t0) / d));
    tl.fromTo(q(id, "upper"), { y: 0 }, { y: -4 * amp, duration: d / 2, repeat: n * 2 - 1, yoyo: true, ease: "sine.inOut", ...IR }, t0 + (ph % 3) * 0.17);
    tl.fromTo(q(id, "head"), { rotation: -2 * amp }, { rotation: 2 * amp, duration: d, repeat: n - 1, yoyo: true, ease: "sine.inOut", svgOrigin: "80 170", ...IR }, t0 + (ph % 4) * 0.21);
  }
  /* a profile walk cycle (Sets.side): legs + arms swing, the body bobs */
  function walkCycle(id, t0, t1, step = 0.34) {
    const n = Math.max(1, Math.round((t1 - t0) / step));
    // pin each limb's pivot once (no smoothOrigin: GSAP would otherwise add a lasting offset when the origin changes)
    [["legF", "80 300"], ["legB", "80 300"], ["armF", "80 200"], ["armB", "80 200"], ["tail", "64 198"]].forEach(([k, o]) => { const e = document.querySelector(q(id, k)); if (e && !e._pinned) { gsap.set(e, { svgOrigin: o, smoothOrigin: false, rotation: 0 }); e._pinned = 1; } });
    tl.fromTo(q(id, "legF"), { rotation: 24 }, { rotation: -24, duration: step, repeat: n - 1, yoyo: true, ease: "sine.inOut", svgOrigin: "80 300", smoothOrigin: false, ...IR }, t0);
    tl.fromTo(q(id, "legB"), { rotation: -24 }, { rotation: 24, duration: step, repeat: n - 1, yoyo: true, ease: "sine.inOut", svgOrigin: "80 300", smoothOrigin: false, ...IR }, t0);
    tl.fromTo(q(id, "armF"), { rotation: -20 }, { rotation: 20, duration: step, repeat: n - 1, yoyo: true, ease: "sine.inOut", svgOrigin: "80 200", smoothOrigin: false, ...IR }, t0);
    tl.fromTo(q(id, "armB"), { rotation: 20 }, { rotation: -20, duration: step, repeat: n - 1, yoyo: true, ease: "sine.inOut", svgOrigin: "80 200", smoothOrigin: false, ...IR }, t0);
    tl.fromTo(q(id, "body"), { y: 0 }, { y: -9, duration: step / 2, repeat: n * 2 - 1, yoyo: true, ease: "sine.inOut", ...IR }, t0);
    if (document.querySelector(q(id, "tail"))) tl.fromTo(q(id, "tail"), { rotation: -6 }, { rotation: 8, duration: step, repeat: n - 1, yoyo: true, ease: "sine.inOut", svgOrigin: "64 198", smoothOrigin: false, ...IR }, t0);
    // back to rest around the SAME pivots (a reset without svgOrigin leaves the limbs shifted)
    [["legF", "80 300"], ["legB", "80 300"], ["armF", "80 200"], ["armB", "80 200"]].forEach(([k, o]) => tl.to(q(id, k), { rotation: 0, duration: 0.12, ease: "sine.out", svgOrigin: o, smoothOrigin: false }, t1));
    tl.to(q(id, "body"), { y: 0, duration: 0.12 }, t1);
  }
  /* the ground of one depth card: road (left of the kerb) + a snowy pavement (right), down past any framing */
  function ground(y, kerb, o = {}) {
    const road = o.night ? "#5C6672" : "#A4ADB4", pave = o.night ? "#C9D3DE" : "#EEF3F6", W0 = o.w0 || -3000, W1 = 5000, RW = Math.max(1, kerb - W0);
    return `<div class="gnd" style="left:${W0}px;top:${y}px;width:${W1 - W0}px;height:3200px">${S0.svg(W1 - W0, 3200, `0 0 ${W1 - W0} 3200`, `
      <rect width="${kerb - W0}" height="3200" fill="${road}"/><rect x="${kerb - W0}" width="${W1 - kerb}" height="3200" fill="${pave}"/>
      ${o.lanes ? Array.from({ length: 30 }, (_, k) => `<rect x="${o.lanes - W0 - 9}" y="${40 + k * 220}" width="18" height="110" rx="4" fill="#E9E4D2"/>`).join("") : ""}
      <path d="M0 ${o.night ? 6 : 4} H${kerb - W0}" stroke="rgba(255,255,255,.35)" stroke-width="6"/>
      ${Array.from({ length: 14 }, (_, k) => `<ellipse cx="${(k * 613) % RW}" cy="${30 + (k * 97) % 400}" rx="${90 + (k % 3) * 40}" ry="9" fill="rgba(255,255,255,.28)"/>`).join("")}
      <rect x="${kerb - W0 - 16}" width="22" height="3200" fill="#D5DCE2"/><rect x="${kerb - W0 - 22}" width="10" height="3200" fill="#BFC7CE"/>
      ${Array.from({ length: 10 }, (_, k) => `<ellipse cx="${kerb - W0 + 10}" cy="${20 + k * 300}" rx="40" ry="16" fill="#F7F9FB"/>`).join("")}
      ${Array.from({ length: 40 }, (_, k) => `<rect x="${kerb - W0 + 30 + (k % 10) * 160}" y="${20 + Math.floor(k / 10) * 90}" width="150" height="84" fill="rgba(200,210,220,.18)"/>`).join("")}`)}</div>`;
  }
  const skyDiv = (top, bot, extra = "") => `<div class="sky" style="background:linear-gradient(180deg, ${top} 40%, ${bot} 48%)">${extra}</div>`;
  const snowLayers = (seed) => ({
    far: P.snowLayer("s1", seed, 3, 90, 0.85), mid: P.snowLayer("s2", seed + 7, 5.5, 34, 0.9), near: P.snowLayer("s3", seed + 13, 10, 9, 0.85) });
  /* flash (the camera / a jump in time): a quick off-white pulse */
  const flash = (t, a = 0.85, d = 0.28) => tl.fromTo("#flash", { opacity: a }, { opacity: 0, duration: d, ease: "power2.out", ...IR }, t);
  tl.set("#flash", { opacity: 0 }, 0);



  /* ---------------- shared builders ---------------- */
  /* a neighbour's shop front (viewBox 900 × 900): wall, window, awning, sign text */
  const neighbour = (x, y, s, name, wall, aw, anchor = "middle") => box(x, y, 900 * s, 900 * s, S0.svg(900 * s, 900 * s, "0 0 900 900", `
    <rect width="900" height="900" fill="${wall}"/><rect x="40" y="70" width="820" height="150" rx="12" fill="#FBF8F0"/>
    <text x="${anchor === "end" ? 830 : anchor === "start" ? 70 : 450}" y="178" text-anchor="${anchor}" font-family="Plus Jakarta Sans" font-weight="800" font-size="88" fill="${aw}">${name}</text>
    <path d="M30 64 Q200 44 450 58 Q700 44 870 64 L870 74 L30 74Z" fill="${C.snow}"/>
    <path d="M0 280 L900 280 L900 330 L0 330Z" fill="${aw}"/>${Array.from({ length: 9 }, (_, k) => `<path d="M${k * 100} 280 L${k * 100 + 50} 280 L${k * 100 + 50} 330 L${k * 100} 330Z" fill="#FBF8F0"/>`).join("")}
    <path d="M-6 280 Q200 262 450 274 Q700 262 906 280 L906 288 L-6 288Z" fill="${C.snow}"/>
    <rect x="60" y="370" width="780" height="440" fill="#5E676D"/><rect x="76" y="386" width="748" height="408" fill="#B7CCD8"/>
    ${[0, 1, 2, 3, 4].map((k) => `<circle cx="${180 + k * 140}" cy="${640}" r="46" fill="${["#E2A93B", "#D98E5A", "#E8C46A", "#C9773F", "#E2A93B"][k]}"/><rect x="${130 + k * 140}" y="690" width="100" height="10" rx="5" fill="#8A5A3B"/>`).join("")}
    <path d="M100 790 L180 400 L230 400 L150 790Z" fill="rgba(255,255,255,.22)"/>
    <rect x="50" y="800" width="800" height="20" rx="4" fill="#CFC6B6"/><path d="M46 798 Q450 782 854 798 L854 806 L46 806Z" fill="${C.snow}"/><rect y="870" width="900" height="30" fill="#CFC6B6"/>`));

  /* the street in front of LEO'S BARBERSHOP, seen from the road (Q = last December, S = this year's 26th, N = the night).
     Rest camera: the shop front x 200…1200 (door x 856…1084), the pavement line y 1460, the queue (D 1) on it. */
  function streetLayers(pfx, o, queueHtml, walkHtml) {
    const night = !!o.night, sn = snowLayers(o.seed || 21);
    const sky = night ? skyDiv("#1E2A4A", "#3A4C78") : o.morning ? skyDiv("#A9C9E0", "#F3E3D3") : skyDiv("#9CBBD3", "#E4ECF2");
    return [
      { D: 40, html: sky + (o.dusk ? `<div class="sky" id="${pfx}Dusk" style="opacity:0;background:linear-gradient(180deg, #1E2A4A 40%, #3A4C78 48%)"></div>` : "") + (night ? `<div id="${pfx}Fw" class="pp" style="left:0;top:0;width:1080px;height:1920px"></div>` : "") },
      { D: 9, html: night ? "" : S0.hills(-1600, 180, 4400, 420) },   // v2: no snowy hills at night (they read as a white fog band)
      { D: 1.35, html: (night ? S0.facades(-1700, 330, 4600, 350, o.seed || 1, { night }) : o.long ? S0.facades(-6200, -820, 9100, 1500, o.seed || 1, { night }) : S0.facades(-1700, -820, 4600, 1500, o.seed || 1, { night })) + neighbour(-760, 560, 1.0, "PEKARA", night ? "#7F6A55" : "#E7C9A0", C.green, "end") +
          S0.shop(200, 560, 1.0, pfx + "S", { night, sticker: !!o.sticker, inside: o.inside }) + neighbour(1260, 560, 1.0, "MARKET", night ? "#5D6A7C" : "#C9D6C8", C.red, "start") +
          ground(1460, -3000, { night, w0: o.long ? -6400 : -3000 }) + (o.long ? [[-1720, "KAFIĆ", "#D8C3B0", C.red], [-2680, "CVJEĆARA", "#C9D6C8", C.green], [-3640, "OBUĆA", "#D9C2D6", "#24345A"], [-4600, "BUREK", "#E7C9A0", C.red]].map(([x, nm, w, a]) => neighbour(x, 560, 1.0, nm, w, a)).join("") : "") + (o.dusk ? `<div id="${pfx}Win" class="pp" style="left:-1700px;top:-820px;width:4600px;height:1380px;opacity:0;background:repeating-linear-gradient(90deg, transparent 0 40px, rgba(242,217,139,.0) 40px 92px)"></div>` : "") },
      { D: 1.0, html: (queueHtml || "") },
      { D: 0.92, html: walkHtml || "" },
      { D: 0.8, html: sn.mid },
      { D: 0.5, html: S0.lamp(-180, -1100, 3300) + S0.carSide(380, 1690, 1150, night ? "#3D4F6E" : "#2E7D57") },
      { D: 0.45, html: sn.near },
    ];
  }
  /* the dinner (v 1 = last year's doček, the caveman; v 2 = this year: fireworks in the window, the fresh fade).
     Rest camera: the window x 300…780, the family behind the table (Tata 270, Emir 540, Mama 810), the table top y 1010. */
  const DS = 1.15, DTOP = 640;  // figure scale + top in the family layer
  function dinnerLayers(pfx, v) {
    const win = `<rect x="300" y="300" width="480" height="560" fill="#FBF8F0"/><rect x="322" y="322" width="436" height="516" fill="#2C3A60"/>
      ${[[340, 560, 120, 278], [470, 620, 90, 218], [570, 540, 170, 298]].map(([x, y, w, h], k) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#23304F"/>${Array.from({ length: 8 }, (_, j) => `<rect x="${x + 14 + (j % 3) * 34}" y="${y + 20 + Math.floor(j / 3) * 46}" width="18" height="24" fill="${(j + k) % 3 ? "#E8C27A" : "#3B4A6E"}"/>`).join("")}`).join("")}
      <rect x="322" y="800" width="436" height="38" fill="#E9EEF3"/><path d="M540 322 V838 M322 580 H758" stroke="#FBF8F0" stroke-width="14"/>`;
    const fwSlot = v === 2 ? `<div id="${pfx}Fw" style="position:absolute;left:322px;top:322px;width:436px;height:478px;overflow:hidden"></div>` : "";
    const wall = `<div class="pp" style="left:-1500px;top:-1500px;width:4080px;height:4500px;background:#F1E3C8"></div>
      <div class="pp" style="left:-1500px;top:-1500px;width:4080px;height:4500px;opacity:.5;background-image:radial-gradient(circle at 20px 20px, #E3CFAA 5px, transparent 6px);background-size:60px 60px"></div>
      <div class="pp" style="left:-1500px;top:1180px;width:4080px;height:1800px;background:#A8352F"></div><div class="pp" style="left:-1500px;top:1170px;width:4080px;height:16px;background:#8A2B26"></div>` +
      box(0, 0, 1080, 1200, S0.svg(1080, 1200, "0 0 1080 1200", `${win}
        <path d="M250 270 Q300 600 250 900 L330 900 Q300 600 330 270Z" fill="#C8423B"/><path d="M830 270 Q780 600 830 900 L750 900 Q780 600 750 270Z" fill="#C8423B"/>
        <rect x="230" y="262" width="620" height="16" rx="8" fill="#8A5A3B"/>
        <circle cx="940" cy="430" r="74" fill="#8A5A3B"/><circle cx="940" cy="430" r="62" fill="#FBF8F0"/>${Array.from({ length: 12 }, (_, k) => `<rect x="938" y="374" width="4" height="10" fill="#3A3F44" transform="rotate(${k * 30} 940 430)"/>`).join("")}
        <path d="M940 430 L940 386" stroke="#3A3F44" stroke-width="6" stroke-linecap="round" transform="rotate(${v === 2 ? -2 : -18} 940 430)"/><path d="M940 430 L940 400" stroke="#3A3F44" stroke-width="7" stroke-linecap="round" transform="rotate(${v === 2 ? -4 : -10} 940 430)"/>
        <rect x="70" y="400" width="140" height="170" fill="#8A5A3B"/><rect x="84" y="414" width="112" height="142" fill="#D7E2E8"/><circle cx="140" cy="470" r="24" fill="#E4AE84"/><path d="M104 556 Q110 504 140 502 Q170 504 176 556Z" fill="#5E7F9E"/>
        <rect x="80" y="620" width="120" height="96" fill="#8A5A3B"/><rect x="92" y="632" width="96" height="72" fill="#E9D8B8"/><circle cx="124" cy="664" r="14" fill="#C98B62"/><circle cx="156" cy="664" r="14" fill="#E4AE84"/>`)) + fwSlot;
    const L1 = v === 1 ? LOOK.emirCave : LOOK.emirFresh;
    const fam = [["T", LOOK.tata, 320], ["E", L1, 540], ["M", LOOK.mama, 760]].map(([k, look, x]) => fig(pfx + k, look, x, DTOP + 432 * DS, DS)).join("");
    const candle = (x, k) => box(x - 14, 840, 28, 180, S0.svg(28, 180, "0 0 28 180", `<rect x="6" y="40" width="16" height="130" rx="4" fill="#FBF8F0"/><rect x="6" y="40" width="6" height="130" fill="rgba(0,0,0,.06)"/><rect x="0" y="166" width="28" height="12" rx="6" fill="#D9B45E"/>`) + `<div class="flame" id="${pfx}Fl${k}" style="position:absolute;left:4px;top:0;width:20px;height:42px;transform-origin:50% 100%">${S0.svg(20, 42, "0 0 20 42", `<path d="M10 0 Q22 22 16 34 Q10 44 4 34 Q-2 22 10 0Z" fill="#F2B84B"/><path d="M10 14 Q16 28 12 34 Q10 38 8 34 Q5 28 10 14Z" fill="#F7E2A0"/>`)}</div>`);
    const plate = (x) => box(x - 90, 1010, 180, 60, S0.svg(180, 60, "0 0 180 60", `<ellipse cx="90" cy="30" rx="88" ry="26" fill="#FBF8F0"/><ellipse cx="90" cy="30" rx="60" ry="16" fill="#EFE8DA"/><ellipse cx="76" cy="26" rx="24" ry="9" fill="#7E9A4E"/><ellipse cx="104" cy="28" rx="18" ry="8" fill="#C8423B"/>`));
    /* v2: the table top runs toward the lens (v1 showed the cloth's skirt and then a brown wall of planks across the bottom
       third, which read as a floor in front of them). The cloth fills the bottom of the frame; the runner widens with depth. */
    const table = `<div class="pp" style="left:-900px;top:1010px;width:2880px;height:2400px;background:linear-gradient(180deg,#FBF8F0 0px,#F7F2E7 700px,#EFE7D8 1400px)"></div>
      <div class="pp" style="left:-900px;top:1010px;width:2880px;height:24px;background:#EEE6D6"></div>
      ${[1180, 1390, 1650].map((y, k) => `<div class="pp" style="left:-900px;top:${y}px;width:2880px;height:${4 + k * 2}px;background:rgba(150,130,100,.10)"></div>`).join("")}
      <div class="pp" style="left:-900px;top:1010px;width:2880px;height:2400px">${S0.svg(2880, 2400, "0 0 2880 2400", `<path d="M1320 0 L1560 0 L1700 1400 L1180 1400Z" fill="#C8423B"/><path d="M1320 0 L1560 0 L1563 32 L1317 32Z" fill="#B23A34"/><path d="M1180 1400 L1320 0 L1334 0 L1202 1400Z M1700 1400 L1560 0 L1546 0 L1678 1400Z" fill="#B23A34"/>${[90, 520].map((y) => `<path d="M${1320 - y * 0.1} ${y} L${1560 + y * 0.1} ${y}" stroke="#D9B45E" stroke-width="${6 + y / 120}"/>`).join("")}`)}</div>` +
      // the near dishes (on the cloth, between us and the family)
      box(215, 1110, 230, 105, S0.svg(230, 105, "0 0 330 150", `<ellipse cx="165" cy="88" rx="162" ry="58" fill="#C9CFD4"/><ellipse cx="165" cy="80" rx="150" ry="50" fill="#D9B45E"/>${[0, 1, 2, 3].map((k) => `<ellipse cx="165" cy="80" rx="${130 - k * 32}" ry="${42 - k * 10}" fill="none" stroke="#B8862F" stroke-width="5"/>`).join("")}<path d="M165 80 L300 60" stroke="#C99A3E" stroke-width="4"/>`)) +
      box(670, 1100, 180, 108, S0.svg(180, 108, "0 0 250 150", `<path d="M10 50 Q125 168 240 50Z" fill="#FBF8F0"/><path d="M10 50 Q125 168 240 50Z" fill="rgba(0,0,0,.05)"/><ellipse cx="125" cy="50" rx="115" ry="26" fill="#7E9A4E"/>${[[70, 44, "#C8423B"], [110, 36, "#E8C46A"], [150, 46, "#C8423B"], [190, 40, "#2E7D57"], [95, 54, "#F3ECDD"], [165, 30, "#2E7D57"]].map(([x, y, col]) => `<circle cx="${x}" cy="${y}" r="14" fill="${col}"/>`).join("")}`)) +
      box(450, 1150, 180, 83, S0.svg(180, 83, "0 0 240 110", `<rect x="4" y="20" width="232" height="86" rx="14" fill="#C9CFD4"/><rect x="14" y="14" width="212" height="78" rx="10" fill="#C98B3E"/>${[0, 1, 2, 3, 4].map((k) => `<path d="M${22 + k * 42} 22 L${44 + k * 42} 52 L${22 + k * 42} 84 L${0 + k * 42 + 22} 52Z" fill="none" stroke="#9E6A2A" stroke-width="3"/>`).join("")}${[0, 1, 2, 3, 4].map((k) => `<circle cx="${43 + k * 42}" cy="52" r="5" fill="#7E9A4E"/>`).join("")}`)) +
      box(330, 1330, 420, 170, S0.svg(420, 170, "0 0 420 170", `<ellipse cx="210" cy="92" rx="150" ry="62" fill="#E6DFD2"/><ellipse cx="210" cy="86" rx="150" ry="62" fill="#FBF8F0"/><ellipse cx="210" cy="86" rx="104" ry="42" fill="#EFE8DA"/><path d="M168 78 Q210 58 252 78 Q230 96 210 94 Q190 96 168 78Z" fill="#C98B3E"/><circle cx="196" cy="76" r="9" fill="#7E9A4E"/><circle cx="224" cy="80" r="8" fill="#C8423B"/>
        <rect x="22" y="40" width="14" height="110" rx="6" fill="#C9CFD4"/><rect x="16" y="20" width="26" height="36" rx="8" fill="#C9CFD4"/><rect x="384" y="30" width="14" height="120" rx="6" fill="#C9CFD4"/><path d="M384 30 Q404 40 398 90 L384 90Z" fill="#B7BEC4"/>`)) +
      plate(320) + plate(540) + plate(760) + candle(410, 0) + candle(668, 1) +
      box(470, 930, 140, 110, S0.svg(140, 110, "0 0 140 110", `<rect x="10" y="30" width="120" height="74" rx="18" fill="#C8423B"/><rect x="0" y="22" width="140" height="18" rx="9" fill="#A8352F"/><rect x="58" y="6" width="24" height="18" rx="6" fill="#3A3F44"/>${[0, 1, 2].map((k) => `<path d="M${30 + k * 34} 62 q8 -8 16 0" stroke="#F3ECDD" stroke-width="4" fill="none"/>`).join("")}`)) +
      box(170, 990, 120, 50, S0.svg(120, 50, "0 0 120 50", `<ellipse cx="60" cy="30" rx="58" ry="18" fill="#D9B45E"/><ellipse cx="60" cy="24" rx="50" ry="14" fill="#E8C46A"/><path d="M28 24 Q60 4 92 24 Q60 40 28 24" stroke="#C99A3E" stroke-width="3" fill="none"/>`)) +
      box(810, 966, 110, 80, S0.svg(110, 80, "0 0 110 80", `<path d="M6 30 Q55 86 104 30Z" fill="#FBF8F0"/><circle cx="34" cy="28" r="14" fill="#2E7D57"/><circle cx="58" cy="22" r="14" fill="#C8423B"/><circle cx="80" cy="30" r="12" fill="#7E9A4E"/>`)) +
      [384, 694].map((x) => box(x - 20, 950, 40, 80, S0.svg(40, 80, "0 0 40 80", `<path d="M4 6 L36 6 L32 76 L8 76Z" fill="#F2A03E" opacity=".9"/><path d="M4 6 L36 6 L35 18 L5 18Z" fill="#F7C27A"/>`))).join("");
    // v2: the table sits just in front of the family (D 1.22, was 1.0): at 1.0 a push-in blew the table up and raised its
    // edge over their chests; at 1.22 it moves with them, so the camera can come close without sinking them
    return [{ D: 2.6, html: wall }, { D: 1.3, html: fam }, { D: 1.22, html: table }];
  }
  /* a layer pose for a static (frozen) copy of a scene — the photo prints */
  function staticHtml(layers, cam, idMap) {
    return `<div style="position:absolute;left:0;top:0;width:1080px;height:1920px">${layers.map((L) => { const p = P.pose(L.D, cam); return `<div class="ly" style="transform:translate(${p.x}px,${p.y}px) scale(${p.scale});transform-origin:540px 960px">${L.html}</div>`; }).join("")}</div>`;
  }

  /* =========================================================================================================
     1. HOOK (0 → wait), v3 (owner: "it's in front of the barber shop — you showed an almost empty car park, then a crowd that
        is not a row"): ONE long queue on the pavement in front of the shops (OBUĆA, CVJEĆARA, KAFIĆ, PEKARA…). The camera
        starts close on the faces and runs along the line toward the shop (the lamp posts sweep past the lens); on "…kod frizera"
        it pulls back and lands on LEO'S BARBERSHOP, the head of the queue at its door. "Prošle zime" → the rewind clock (→ Q).
     ========================================================================================================= */
  const H_END = c.wait + 0.32;
  const RW0 = c.wait - 0.1, RW1 = L("v02").start + 0.42;   // v4: the tape rewind (hook → last December)
  {
    /* The queue is placed in the WORLD (x X, depth D) and drawn as the rest camera sees it: a person at depth D is 1/D big, at
       screen x 540 + X/D, feet at 840 + 600/D (the camera above their heads, so the far heads show over the near ones). The
       first five stand along the shop front (D 1, the head at the door); then the line turns and comes toward the lens, one
       person per depth layer, down to D 0.3. The camera starts behind the tail and flies forward + right along the line:
       the near people grow and slide out past the left edge, one after another; it lands on the sign with the head at the door. */
    const HFIN = { x: 170, y: -60, z: 0.12, u: 0, v: 0, r: 0 };   // the landing framing (the sign fits: x 115…1060)
    const Xat = (D, sx) => HFIN.x + (sx - 540) * (D - HFIN.z);     // world X that the landing camera shows at screen x sx
    const people = [];
    const START = { x: -170, y: 0, z: 0, r: 0.4 };
    [700, 560, 420, 280, 140, 0, -140].forEach((sx) => people.push({ D: 1.0, X: Xat(1.0, sx) }));
    // the tail comes diagonally toward the lens across the bottom of the opening frame (start screen x 120 → 900)
    for (let j = 0; j < 13; j++) { const D = +(0.94 - j * 0.05).toFixed(2); people.push({ D, X: (120 + j * 65 - 540) * D + START.x + ((j % 2) * 2 - 1) * 14 }); }
    const poseOf = (i) => (i % 6 === 2 ? "phone" : i % 7 === 4 ? "earP" : i % 5 === 1 ? "chinP" : i % 9 === 6 ? "crossP" : "");
    const moodOf = (i) => ["bored", "sad", "bored", "angry", "smile", "bored", "sad"][i % 7];
    const qIds = [];
    const byD = {};
    people.forEach((p, i) => {
      const s = 1 / p.D, fx = 540 + p.X / p.D, fy = 840 + 600 / p.D, id = `hq${i}`;
      qIds.push([id, poseOf(i), moodOf(i)]);
      let h = fig(id, ql(i + 2, i % 3 === 0 ? { beanie: ["#C8423B", "#24345A", "#E2A93B", "#2E7D57", "#F3ECDD"][i % 5] } : {}), fx, fy, s);
      // v5 (owner: "make all of them have a bag"): everyone came home with luggage: a rolling suitcase by the hand, or a duffel
      // at the feet (in front of the shins), never the same colour twice in a row
      const BAGC = ["#C8423B", "#2E7D57", "#E2A93B", "#24345A", "#8A4F7D", "#5E676D", "#3D6FA8"];
      if (i % 3 !== 1) h += S0.suitcase(fx + 52 * s, fy - 150 * 0.72 * s, 0.72 * s, BAGC[(i * 3) % 7]);
      else h += S0.duffel(fx - 52 * s, fy - 66 * 0.62 * s, 0.62 * s, BAGC[(i * 5 + 2) % 7]);
      if (i % 3 !== 1) h += `<div class="pp hbr" id="hbr${i}" style="left:${fx + 18 * s}px;top:${fy - 432 * s + 128 * s}px;width:${56 * s}px;height:${34 * s}px;border-radius:50%;background:rgba(255,255,255,.75);opacity:0"></div>`;
      (byD[p.D] = byD[p.D] || []).push(h);
    });
    /* v5 (owner: "draw a road instead of the concrete walk; they are going over the road"): the shop pavement (D 1) ends in a
       kerb; the tail of the queue stands ON THE ROAD (asphalt, slush tracks, the centre line); the nearest two on the far kerb.
       One band per depth layer, so the ground moves with the people (r4: "the floor is stuck"). */
    const pave = (D) => `background-color:#EEF3F6;background-image:radial-gradient(ellipse ${80 / D}px ${9 / D}px at 50% 50%, rgba(255,255,255,.95), rgba(255,255,255,0)),radial-gradient(ellipse ${50 / D}px ${6 / D}px at 50% 50%, rgba(190,202,214,.55), rgba(190,202,214,0)),repeating-linear-gradient(90deg, rgba(175,188,200,.32) 0 ${3 / D}px, transparent ${3 / D}px ${150 / D}px),repeating-linear-gradient(0deg, rgba(175,188,200,.28) 0 ${3 / D}px, transparent ${3 / D}px ${64 / D}px);background-size:${530 / D}px ${190 / D}px,${410 / D}px ${150 / D}px,auto,auto;background-position:${(D * 977) % 300}px 0,${(D * 613) % 200}px ${60 / D}px,0 0,0 0`;
    const kerb = (D, top) => `<div class="pp" style="left:-6000px;top:${top - 4 / D}px;width:14000px;height:${22 / D}px;background:#CFD6DC"></div><div class="pp" style="left:-6000px;top:${top + 18 / D}px;width:14000px;height:${7 / D}px;background:#A9B2B9"></div>` +
      `<div class="pp" style="left:-6000px;top:${top - 16 / D}px;width:14000px;height:${22 / D}px;background-image:radial-gradient(ellipse ${46 / D}px ${12 / D}px at 50% 100%, #F7F9FB 98%, rgba(247,249,251,0));background-size:${150 / D}px ${22 / D}px;background-position:${(D * 331) % 150}px 0"></div>`;
    const asphalt = (D) => `background-color:#8F989F;background-image:radial-gradient(ellipse ${70 / D}px ${7 / D}px at 50% 50%, rgba(240,244,247,.55), rgba(240,244,247,0)),radial-gradient(ellipse ${40 / D}px ${5 / D}px at 50% 50%, rgba(60,66,72,.25), rgba(60,66,72,0));background-size:${470 / D}px ${170 / D}px,${330 / D}px ${120 / D}px;background-position:${(D * 977) % 300}px ${30 / D}px,${(D * 613) % 200}px ${80 / D}px`;
    const ROAD0 = 0.94, ROAD1 = 0.44;
    const band = (D) => {
      const top = 840 + 600 / D + (D === 1 ? 10 : -8 / D);
      if (D >= 1) return `<div class="pp" style="left:-6000px;top:${top}px;width:14000px;height:4000px;${pave(D)}"></div>`;
      if (D >= ROAD1) {
        let h = `<div class="pp" style="left:-6000px;top:${top}px;width:14000px;height:4000px;${asphalt(D)}"></div>`;
        if (D === 0.84 || D === 0.54) h += `<div class="pp" style="left:-6000px;top:${top + 10 / D}px;width:14000px;height:${26 / D}px;background:rgba(70,76,82,.22);border-radius:${13 / D}px"></div>`;
        if (D === 0.69) h += `<div class="pp" style="left:-6000px;top:${top + 26 / D}px;width:14000px;height:${12 / D}px;background-image:repeating-linear-gradient(90deg, #ECE6D3 0 ${150 / D}px, transparent ${150 / D}px ${260 / D}px);opacity:.9"></div>`;
        if (D === ROAD0) h = h + kerb(D, top);
        return h;
      }
      return `<div class="pp" style="left:-6000px;top:${top}px;width:14000px;height:4000px;${pave(D)}"></div>` + kerb(D, top);
    };
    Object.keys(byD).forEach((D) => byD[D].unshift(band(+D)));
    const leoIn = `<div id="hLeoBox" style="position:absolute;left:24px;top:70px;width:180px;height:440px">${fig("hLeo", LOOK.leo, 90, 432 * 0.95, 0.95)}</div>`;
    const lay = streetLayers("h", { seed: 11, long: true, inside: leoIn }, byD[1].join(""), "").slice(0, 4);
    Object.keys(byD).map(Number).filter((D) => D < 1).sort((a, b) => b - a).forEach((D) => lay.push({ D, html: byD[D].join("") }));
    lay.push({ D: 0.8, html: snowLayers(11).mid });
    lay.push({ D: 0.33, html: snowLayers(17).near });
    lay.sort((a, b) => b.D - a.D);
    const H = P.scene("H", lay, 2);
    const cam = P.path([
      [0, START],
      [c.reveal, { x: -20, y: -20, z: 0.06, r: 0.2 }, "sine.in"],
      [c.sign, HFIN, "power2.out"],
      [H_END, { x: 180, y: -70, z: 0.14, r: -0.3 }, "sine.inOut"],
    ]);
    // v4 "Prošle zime": the hook REWINDS like a tape (owner: "a rewind in the video"): the camera runs the whole move backwards
    // fast, the snow rises, the picture jitters under scanlines; ◀◀ + the year rolls 2026 → 2025; a flash → last December (Q)
    const back = (RW0 - 0.25) / (RW1 - RW0);
    const camRW = (t) => (t <= RW0 ? cam(t) : cam(Math.max(0.25, RW0 - (t - RW0) * back)));
    P.shoot(H, 0, RW1 + 0.04, camRW);
    P.fall(H, 0, RW0);
    H.el.querySelectorAll(".snowL").forEach((el) => {
      const v = el.classList.contains("s3") ? 260 : el.classList.contains("s2") ? 150 : 80, sway = el.classList.contains("s3") ? 60 : 30;
      tl.fromTo(el, { backgroundPosition: `${sway}px ${RW0 * v}px` }, { backgroundPosition: `0px ${RW0 * v - (RW1 - RW0) * v * 4}px`, duration: RW1 - RW0, ease: "none", immediateRender: false }, RW0);
    });
    { const n = Math.round((RW1 - RW0) * 15), kf = []; for (let i = 0; i < n; i++) kf.push({ x: [7, -9, 4, -6, 10, -3][i % 6], y: [0, 3, -2, 0, 2, -3][i % 6], duration: (RW1 - RW0) / n, ease: "steps(1)" });
      tl.to(H.el, { keyframes: kf.concat([{ x: 0, y: 0, duration: 0.01 }]) }, RW0); }
    tl.fromTo(H.el, { filter: "saturate(1) contrast(1)" }, { filter: "saturate(0.45) contrast(1.12)", duration: 0.12, ...IR }, RW0);
    // the people, posed
    qIds.forEach(([id, pz, md], i) => {
      moodNow(id, md);
      if (pz === "phone") { gsap.set(q(id, "armsDown"), { opacity: 0 }); gsap.set(q(id, "armsPhone"), { opacity: 1 }); gsap.set(q(id, "pglow"), { opacity: 0.85 }); }
      else if (pz === "crossP") { gsap.set(q(id, "armsDown"), { opacity: 0 }); gsap.set(q(id, "crossP"), { opacity: 1 }); }
      else if (pz) { gsap.set(q(id, "armL"), { opacity: 0 }); gsap.set(q(id, pz), { opacity: 1 }); }
      breathe(id, 0, RW1, 1, i);
      if (i % 4 === 1) blink(id, [0.4 + (i % 5) * 0.3, 1.9 + (i % 3) * 0.2]);
    });
    H.el.querySelectorAll(".hbr").forEach((e, k) => tl.fromTo(e, { opacity: 0.8, scale: 0.4, x: 0, y: 0 }, { opacity: 0, scale: 1.5, x: 26, y: -34, duration: 0.8, repeat: 3, repeatDelay: 0.15, ease: "power1.out", ...IR }, 0.05 + (k % 4) * 0.21));
    qIds.forEach(([id, , md], i) => { if (md === "angry") tl.fromTo(q(id, "head"), { y: 0 }, { y: -6, duration: 0.18, yoyo: true, repeat: 3, ease: "sine.inOut", ...IR }, 0.3 + (i % 3) * 0.4); });
    moodNow("hLeo", "smile");
    tl.fromTo("#hSPole", { y: 0 }, { y: -80, duration: RW0, ease: "none", ...IR }, 0);
    tl.to("#hSPole", { y: 0, duration: RW1 - RW0, ease: "none" }, RW0);
  }

  /* the tape overlay: scanlines, a rolling tracking band, ◀◀ / ▶▶ and the year that rolls (rewind: 2026 → 2025; fast-forward,
     on "Ove godine": 2025 → 2026). Shared by the two time jumps. */
  function tape(id, t0, t1, dir) {
    const el = document.createElement("div"); el.id = id; el.className = "scn"; el.style.zIndex = 81; el.style.pointerEvents = "none";
    const tri = (x, flip) => `<path d="${flip ? `M${x} 0 L${x + 52} 40 L${x} 80Z` : `M${x + 52} 0 L${x} 40 L${x + 52} 80Z`}" fill="#FBF8F0"/>`;
    const [a, b] = dir < 0 ? ["2026", "2025"] : ["2025", "2026"];
    el.innerHTML = `<div class="pp" style="left:0;top:0;width:1080px;height:1920px;background:repeating-linear-gradient(180deg, rgba(10,14,30,.18) 0 3px, transparent 3px 7px)"></div>
      <div class="pp" id="${id}B1" style="left:0;top:0;width:1080px;height:130px;background:repeating-linear-gradient(180deg, rgba(255,255,255,.6) 0 3px, rgba(255,255,255,.08) 3px 8px)"></div>
      <div class="pp" id="${id}B2" style="left:0;top:0;width:1080px;height:46px;background:rgba(255,255,255,.35)"></div>
      <div class="pp" id="${id}O" style="left:290px;top:300px;width:500px;height:330px;border-radius:40px;background:rgba(20,26,44,.55)">
        <div style="position:absolute;left:0;top:38px;width:500px;height:80px;display:flex;justify-content:center">${S0.svg(124, 80, "0 0 124 80", dir < 0 ? tri(0) + tri(64) : tri(8, 1) + tri(64, 1))}</div>
        <div style="position:absolute;left:0;top:132px;width:500px;height:170px;overflow:hidden;font-family:'Plus Jakarta Sans';font-weight:800;font-size:150px;line-height:170px;letter-spacing:-3px;color:#FBF8F0;text-align:center">
          <div id="${id}Y0" style="position:absolute;left:0;top:0;width:500px">${a}</div><div id="${id}Y1" style="position:absolute;left:0;top:0;width:500px">${b}</div></div></div>`;
    $("#stage").appendChild(el);
    gsap.set(el, { autoAlpha: 0 });
    tl.set(el, { autoAlpha: 1 }, t0); tl.set(el, { autoAlpha: 0 }, t1);
    tl.fromTo(`#${id}B1`, { y: -130 }, { y: 1920, duration: 0.32, repeat: Math.ceil((t1 - t0) / 0.32), ease: "none", ...IR }, t0);
    tl.fromTo(`#${id}B2`, { y: 1400 }, { y: -60, duration: 0.45, repeat: Math.ceil((t1 - t0) / 0.45), ease: "none", ...IR }, t0);
    tl.fromTo(`#${id}O`, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.16, ease: "back.out(2)", transformOrigin: "50% 50%", ...IR }, t0);
    const tr = t0 + (t1 - t0) * 0.45, s = dir < 0 ? 1 : -1;   // rewind: the numbers roll DOWN (back), fast-forward: UP
    tl.fromTo(`#${id}Y0`, { yPercent: 0 }, { yPercent: 100 * s, duration: 0.2, ease: "power2.inOut", ...IR }, tr);
    tl.fromTo(`#${id}Y1`, { yPercent: -100 * s }, { yPercent: 0, duration: 0.2, ease: "power2.inOut", immediateRender: true }, tr);
    tl.to(`#${id}O`, { opacity: 0, duration: 0.12 }, t1 - 0.12);
  }
  tape("rw", RW0, RW1 + 0.3, -1);
  tape("ff", c.toProf - 0.05, c.toProf + 0.85, 1);   // v4: "Ove godine" → fast-forward to 2026
  flash(RW1, 0.9, 0.3);

  /* =========================================================================================================
     2–3. THE QUEUE + THE LOCK (wait → dinner1): last December. Emir in the queue (red scarf, navy puffer); "sat i po" → a
          time-lapse (the sky to dusk, snow piles on him, the men ahead go in one by one); he reaches the door; Leo (behind the
          glass) squash-flips the sign to ZATVORENO and turns the key in his face. The music stops dead (the music file).
     ========================================================================================================= */
  const Q0 = c.wait - 0.12, Q1 = c.dinner1 + 0.02;
  {
    // the queue: 5 men ahead of Emir (x 820 → 140), Emir at x 20, two behind him; Leo inside the door (the shop's inside slot)
    const qx = [760, 620, 480, 340, 200], ex = 40;
    const qHtml = qx.map((x, i) => fig(`qq${i}`, ql(i + 1), x, 1500, 1.0)).join("") + fig("qE", LOOK.emirQ, ex, 1500, 1.0) +
      fig("qB0", ql(6), -110, 1500, 1.0) + fig("qB1", ql(0, { shirt: "#3F8C5A" }), -250, 1500, 1.0);
    const leoIn = `<div id="qLeoBox" style="position:absolute;left:24px;top:70px;width:180px;height:440px">${fig("qLeo", LOOK.leo, 90, 432 * 0.95, 0.95)}</div>`;
    const Q = P.scene("Q", streetLayers("q", { dusk: true, seed: 31 }, qHtml, ""), 3);
    /* v4 (owner: "when it's his time to go inside, make it night"): the time-lapse runs into the NIGHT: a night copy of the street
       (same houses, lit windows, the shop glowing, Leo inside) fades in over the day one; the sky goes dark, the hills go, the
       people and the foreground darken. The lock happens on the night copy (ids qnS…). */
    document.getElementById("Q_L2").insertAdjacentHTML("beforeend", `<div id="qNightSet" class="pp" style="left:0;top:0;width:1080px;height:1920px;opacity:0">${
      S0.facades(-1700, -820, 4600, 1500, 31, { night: true }) + neighbour(-760, 560, 1.0, "PEKARA", "#7F6A55", C.green, "end") +
      S0.shop(200, 560, 1.0, "qnS", { night: true, inside: leoIn }) + neighbour(1260, 560, 1.0, "MARKET", "#5D6A7C", C.red, "start") + ground(1460, -3000, { night: true })}</div>`);
    // the snow settles ON him (v3's cap + shoulder mounds were loose boxes that floated off when he breathed): drawn into his
    // own head + body, so it moves with him
    {
      const NS = "http://www.w3.org/2000/svg", mk = (d, cls) => { const g = document.createElementNS(NS, "g"); g.setAttribute("class", cls); g.innerHTML = d; return g; };
      const head = document.querySelector("#qE .head"), upper = document.querySelector("#qE .upper");
      head.appendChild(mk('<path d="M26 64 Q24 34 52 30 Q66 12 84 20 Q104 10 118 28 Q138 32 136 62 Q122 50 108 57 Q94 46 80 55 Q64 46 50 57 Q38 52 26 64Z" fill="#F7F9FB"/><path d="M52 30 Q66 12 84 20 Q70 22 60 34Z" fill="#fff"/><path d="M30 58 Q40 50 50 57 Q64 46 80 55 Q94 46 108 57 Q122 50 132 58" stroke="#DCE5EC" stroke-width="3" fill="none"/>', "snowCap"));
      upper.insertBefore(mk('<path d="M28 208 Q28 186 52 184 Q68 182 72 198 L72 204 Q50 196 28 208Z" fill="#F7F9FB"/><path d="M132 208 Q132 186 108 184 Q92 182 88 198 L88 204 Q110 196 132 208Z" fill="#F7F9FB"/>', "snowSh"), head);
    }
    // camera: arrive past the fg lamp (wipe from the hook), find Emir; truck right with the queue; push in on the door for the lock
    const cam = P.path([
      [Q0, { x: -520, y: 40, z: 0.26, u: 0, v: 0, r: 0.6 }],
      [c.wait + 0.55, { x: -380, y: 10, z: 0.38, r: 0 }, "power2.out"],
      [c.lapse0, { x: -330, y: 0, z: 0.4 }],
      [c.lapse1, { x: 300, y: 20, z: 0.38 }, "sine.inOut"],
      [c.atDoor + 0.3, { x: 450, y: 10, z: 0.46 }, "power2.out"],
      [c.lock - 0.05, { x: 520, y: 30, z: 0.52 }, "sine.inOut"],
      [c.lock + 0.12, { x: 540, y: 50, z: 0.56, r: -0.8 }, "power3.out"],
      [Q1, { x: 560, y: 50, z: 0.6, r: -0.4 }],
    ]);
    P.shoot(Q, Q0, Q1, cam);
    P.fall(Q, Q0, Q1);
    Q.el.querySelectorAll(".person:not(.side)").forEach((e, i) => breathe(e.id, Q0, Q1, 0.8, i + 3));
    // the wipe from the hook: Q fades in under the hook's last frames (the fg lamp + snow cross the frame)
    tl.set(Q.el, { opacity: 0 }, Q0);
    tl.fromTo(Q.el, { opacity: 0 }, { opacity: 1, duration: 0.06, ...IR }, RW1);
    tl.fromTo("#H", { opacity: 1 }, { opacity: 0, duration: 0.06, ...IR }, RW1 + 0.02);
    moodNow("qE", "bored"); mood("qE", "smile", Q0); mood("qE", "bored", c.lapse0 + 0.3);
    blink("qE", [Q0 + 0.6, c.lapse0 - 0.4, c.atDoor + 0.4]);
    // the time-lapse: the sky goes to dusk, windows light, snow piles on Emir; the men ahead go in one by one (time-lapse jumps)
    tl.fromTo("#qDusk", { opacity: 0 }, { opacity: 1, duration: c.lapse1 - c.lapse0, ease: "none", ...IR }, c.lapse0);
    tl.fromTo("#qNightSet", { opacity: 0 }, { opacity: 1, duration: c.lapse1 - c.lapse0, ease: "none", ...IR }, c.lapse0);
    tl.fromTo("#Q_L1", { opacity: 1 }, { opacity: 0, duration: c.lapse1 - c.lapse0, ease: "none", ...IR }, c.lapse0);
    tl.fromTo(["#Q_L3", "#Q_L6"], { filter: "brightness(1) saturate(1)" }, { filter: "brightness(0.84) saturate(0.9)", duration: c.lapse1 - c.lapse0, ease: "none", ...IR }, c.lapse0);
    gsap.set(["#qE .snowCap", "#qE .snowSh"], { opacity: 0 });
    tl.fromTo(["#qE .snowCap", "#qE .snowSh"], { opacity: 0 }, { opacity: 1, duration: c.lapse1 - c.lapse0 + 0.3, ease: "power1.in", ...IR }, c.lapse0);
    const n = qx.length, span = c.lapse1 - c.lapse0;
    for (let k = 0; k < n; k++) {
      const t = c.lapse0 + span * (k + 0.5) / n;
      tl.set(`#qq${k}W`, { autoAlpha: 0 }, t);
      // everyone behind steps up one place (a time-lapse jump, no slide)
      for (let j = k + 1; j < n; j++) tl.set(`#qq${j}W`, { x: qx[j - k - 1] - qx[j] }, t);
      tl.set(["#qEW", "#qB0W", "#qB1W"], { x: (k + 1) * (qx[0] - qx[1]) }, t);
    }
    // the door: Emir steps to the glass (a short profile-free step: his last time-lapse place is right of the door's left jamb)
    tl.to(["#qEW"], { x: `+=${925 - (ex + n * (qx[0] - qx[1]))}`, duration: 0.25, ease: "power2.out" }, c.atDoor);
    // Leo behind the glass: steps up, flips the sign (squash flip), turns the key; Emir: shock
    tl.fromTo("#qLeoBox", { x: 60, opacity: 0.0 }, { x: 0, opacity: 1, duration: 0.3, ease: "power2.out", ...IR }, c.flipSign - 0.35);
    tl.fromTo("#qnSDoorSign", { scaleY: 1 }, { scaleY: 0.05, duration: 0.08, ease: "power2.in", ...IR }, c.flipSign);
    tl.set("#qnSOpen", { opacity: 0 }, c.flipSign + 0.08); tl.set("#qnSShut", { opacity: 1 }, c.flipSign + 0.08);
    tl.fromTo("#qnSDoorSign", { scaleY: 0.05 }, { scaleY: 1, duration: 0.32, ease: "back.out(3)", ...IR }, c.flipSign + 0.08);
    tl.fromTo("#qnSKey", { opacity: 0, rotation: 0 }, { opacity: 1, rotation: 0, duration: 0.08, ...IR }, c.lock - 0.15);
    tl.to("#qnSKey", { rotation: 90, duration: 0.16, ease: "power2.inOut" }, c.lock - 0.05);
    mood("qLeo", "smile", c.flipSign - 0.35);
    mood("qE", "shock", c.lock + 0.02);
    tl.fromTo(q("qE", "head"), { y: 0 }, { y: -10, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, c.lock + 0.02);
    tl.fromTo(["#qSPole", "#qnSPole"], { y: 0 }, { y: -160, duration: Q1 - Q0, ease: "none", ...IR }, Q0);
  }

  /* =========================================================================================================
     4–5. DINNER 1 (dinner1 → the print): the doček, Emir with the caveman mop. Mama teases him (her line: the mouth moves, she
          points, tilts her head); the camera never rests (a slow push + drift). pose1: everyone turns to the lens, snap1: the
          flash, the frame freezes into a polaroid print.
     ========================================================================================================= */
  const DC1 = { x: 0, y: 60, z: 0.5, u: 0, v: -200, r: 0 };   // the photo framing (the print)
  const D1a = c.dinner1, D1b = c.flowIn + 0.6;
  {
    const lay = dinnerLayers("d1", 1);
    const D = P.scene("D1", lay, 4);
    const wrap = document.createElement("div"); wrap.id = "D1wrap"; wrap.className = "scn"; wrap.style.zIndex = 4; D.el.parentNode.insertBefore(wrap, D.el); wrap.appendChild(D.el);
    const card = document.createElement("div"); card.className = "print"; card.id = "D1card"; wrap.insertBefore(card, D.el);
    const bg = document.createElement("div"); bg.id = "D1bg"; bg.className = "scn"; bg.style.zIndex = 3; bg.style.background = "#B23A34";
    bg.innerHTML = `<div class="pp" style="left:-200px;top:-200px;width:1480px;height:2320px;opacity:.35;background-image:repeating-linear-gradient(45deg, rgba(255,255,255,.08) 0 18px, transparent 18px 46px)"></div>`;
    wrap.parentNode.insertBefore(bg, wrap); gsap.set(bg, { autoAlpha: 0 });
    tl.fromTo(bg, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, ...IR }, c.snap1 + 0.12); tl.set(bg, { autoAlpha: 0 }, c.flowIn + 0.45);
    const cam = P.path([
      [D1a, { x: -40, y: 50, z: 0.42, u: 0, v: -200, r: 0.8 }],
      [c.momLine, { x: -20, y: 55, z: 0.46, r: 0 }, "power2.out"],
      [c.momPoint, { x: 60, y: 50, z: 0.54, r: -0.5 }, "sine.inOut"],
      [c.pose1, { x: 20, y: 60, z: 0.5, r: 0 }, "sine.inOut"],
      [c.snap1, DC1, "power2.out"],
    ]);
    P.shoot(D, D1a, c.snap1, cam, { keepVis: true });
    tl.set(wrap, { autoAlpha: 1 }, D1a); tl.set(D.el, { autoAlpha: 1 }, D1a); tl.set(wrap, { autoAlpha: 0 }, D1b);
    flash(D1a, 0.5, 0.22);
    // the cast at the table
    moodNow("d1E", "sad"); moodNow("d1T", "grin"); moodNow("d1M", "smile");
    ["d1T", "d1E", "d1M"].forEach((id, i) => breathe(id, D1a, c.snap1, 1, i));
    mood("d1M", "smile", D1a);
    tl.fromTo(q("d1M", "head"), { rotation: 0 }, { rotation: -9, duration: 0.5, ease: "sine.inOut", svgOrigin: "80 170", ...IR }, c.momLook);
    talk("d1M", "v05", "happy");
    // she points at the mop (her left arm, toward Emir), then lets it drop for the photo
    tl.fromTo(q("d1M", "armL"), { rotation: 0 }, { rotation: 104, duration: 0.32, ease: "back.out(1.6)", svgOrigin: "28 198", ...IR }, c.momPoint);
    tl.to(q("d1M", "armL"), { rotation: 96, duration: 0.25, yoyo: true, repeat: 1, ease: "sine.inOut", svgOrigin: "28 198" }, c.momPoint + 0.35);
    tl.to(q("d1M", "armL"), { rotation: 0, duration: 0.3, ease: "power2.inOut", svgOrigin: "28 198" }, c.pose1 - 0.15);
    tl.fromTo(q("d1T", "head"), { rotation: 0 }, { rotation: 8, duration: 0.6, yoyo: true, repeat: 3, ease: "sine.inOut", svgOrigin: "80 170", ...IR }, c.momLine + 0.4);
    tl.fromTo(q("d1E", "head"), { rotation: 0, y: 0 }, { rotation: -4, y: 6, duration: 0.5, ease: "sine.inOut", svgOrigin: "80 170", ...IR }, c.momPoint);
    // the photo: they squeeze in, turn to the lens and smile
    tl.to("#d1TW", { x: 30, rotation: 4, duration: 0.35, ease: "power2.out", transformOrigin: "50% 100%" }, c.pose1);
    tl.to("#d1MW", { x: -30, rotation: -4, duration: 0.35, ease: "power2.out", transformOrigin: "50% 100%" }, c.pose1);
    tl.to([q("d1M", "head"), q("d1E", "head")], { rotation: 0, y: 0, duration: 0.25, svgOrigin: "80 170" }, c.pose1);
    // v4 (owner: "the first picture: make it so that they are not happy"): a glum family photo (the second one is all smiles)
    // v5: Mom turns sad AFTER talk() restores "happy" at her line end (owner: she laughed live, but not in the photo)
    mood("d1M", "sad", Math.max(c.pose1, L("v05").end + 0.04)); mood("d1T", "bored", c.pose1); mood("d1E", "angry", c.pose1 + 0.1);
    [0, 1].forEach((k) => tl.fromTo(`#d1Fl${k}`, { scaleY: 1, scaleX: 1 }, { scaleY: 0.86, scaleX: 1.08, duration: 0.23 + k * 0.05, yoyo: true, repeat: Math.floor((c.snap1 - D1a) / 0.25), ease: "sine.inOut", ...IR }, D1a));
    // snap1: the flash; the frame freezes and becomes the polaroid (crop 900 × 1125 around the three faces) and drifts
    flash(c.snap1, 0.95, 0.35);
    const CR = { x: 90, y: 420, w: 900, h: 1125 };
    gsap.set(card, { left: CR.x - 36, top: CR.y - 36, width: CR.w + 72, height: CR.h + 200, opacity: 0 });
    tl.set(D.el, { clipPath: "inset(0px 0px 0px 0px)" }, D1a);
    tl.fromTo(D.el, { clipPath: "inset(0px 0px 0px 0px)" }, { clipPath: `inset(${CR.y}px ${1080 - CR.x - CR.w}px ${1920 - CR.y - CR.h}px ${CR.x}px)`, duration: 0.25, ease: "power2.out", ...IR }, c.snap1 + 0.05);
    tl.fromTo(card, { opacity: 0 }, { opacity: 1, duration: 0.2, ...IR }, c.snap1 + 0.05);
    tl.set(wrap, { backgroundColor: "rgba(0,0,0,0)" }, D1a);
    tl.fromTo(wrap, { scale: 1, rotation: 0, x: 0, y: 0 }, { scale: 0.62, rotation: -4, x: 0, y: -60, duration: c.flowIn - c.snap1 - 0.05, ease: "power2.out", transformOrigin: "540px 980px", ...IR }, c.snap1 + 0.05);
  }

  /* =========================================================================================================
     6–7. MUNICH (flowIn → phOut): the print flies into his phone: the family group "Familija" (the photo + laughing replies).
          "Ove godine…": the camera pulls back from the phone into his flat in Munich, October (German roofs in the window, the
          calendar) and pushes back in: Leo's profile → the link → the Chairo app: Leo → Muško šišanje → Subota 26 → 10:00 →
          Zakazano. Then the camera flies through the screen into the street.
     ========================================================================================================= */
  const M0 = c.flowIn - 0.05, M1 = c.ext2 + 0.3;
  const PH = { s: 1.5, x: 540, y: 930 };   // the big phone (centred at x 540; sides 247 / 833)
  const SMALL = { s: 0.118, x: 540, y: 1192 };   // the phone in his hands at the rest camera
  {
    const roofs = box(-900, 120, 3000, 900, S0.svg(3000, 900, "0 0 3000 900", `
      ${Array.from({ length: 9 }, (_, k) => { const x = k * 340, h = 260 + (k * 53) % 140, w = 320; return `<rect x="${x}" y="${900 - h}" width="${w}" height="${h}" fill="${["#EFE6D6", "#E8D8BC", "#F3EEE3"][k % 3]}"/>
        <path d="M${x - 10} ${900 - h} L${x + w / 2} ${900 - h - 190} L${x + w + 10} ${900 - h}Z" fill="${k % 2 ? "#B5523F" : "#6E7781"}"/>
        <rect x="${x + w / 2 - 34}" y="${900 - h - 110}" width="68" height="60" fill="#F3EEE3"/><path d="M${x + w / 2 - 44} ${900 - h - 110} L${x + w / 2} ${900 - h - 150} L${x + w / 2 + 44} ${900 - h - 110}Z" fill="${k % 2 ? "#9E4535" : "#5A626B"}"/><rect x="${x + w / 2 - 18}" y="${900 - h - 96}" width="36" height="40" fill="#8FB1C8"/>
        <rect x="${x + 50}" y="${900 - h - 150}" width="30" height="90" fill="#9E5A48"/>
        ${[0, 1, 2].map((j) => `<rect x="${x + 40 + j * 90}" y="${900 - h + 50}" width="50" height="70" fill="#8FB1C8"/><rect x="${x + 36 + j * 90}" y="${900 - h + 118}" width="58" height="8" fill="#D9CDB8"/>`).join("")}`; }).join("")}
      ${Array.from({ length: 7 }, (_, k) => `<circle cx="${200 + k * 420}" cy="${830}" r="${70 + (k % 3) * 20}" fill="${["#D9822B", "#E8B44A", "#C96A2A"][k % 3]}"/><rect x="${194 + k * 420}" y="830" width="12" height="80" fill="#6B4527"/>`).join("")}`));
    /* v4 (owner: "the room in Munich feels too flat, the details aren't good, I can see the whole carpet, it looks like you are
       standing on the table"): a real corner of a flat, framed tighter. Drawn in SCREEN px for the wide camera MW (scrM()):
       a room corner (side wall at the left), a tall window with curtains + a radiator, the OKTOBAR calendar, a shelf with books
       and a framed family photo, a floor lamp, a plank floor in perspective, the rug only peeking under a LOW coffee table in
       front of his knees, and a plant in the foreground. */
    const MW = { x: -20, y: 80, z: 0.2, u: 0, v: 0, r: 0.4 };
    const scrM = (D, x0, y0, w, h, body) => { const p = P.at(D, x0, y0, MW), k = D / (D - MW.z); return box(p.x, p.y, w / k, h / k, S0.svg(w / k, h / k, `${x0} ${y0} ${w} ${h}`, body)); };
    const VYm = 700, planks = Array.from({ length: 24 }, (_, i) => { const xa = 540 + (i - 12) * 90, xb = 540 + (i - 12) * 90 * (2400 - VYm) / (1300 - VYm); return `<path d="M${xa} 1300 L${xb.toFixed(0)} 2400" stroke="rgba(90,55,30,.22)" stroke-width="4"/>`; }).join("") +
      [1336, 1390, 1470, 1590, 1770].map((y, k) => Array.from({ length: 8 }, (_, j) => { const x = 60 + ((j * 263 + k * 131) % 1000); return `<path d="M${x} ${y} l0 ${30 + k * 14}" stroke="rgba(90,55,30,.18)" stroke-width="3"/>`; }).join("")).join("");
    const cal = `<rect x="150" y="250" width="250" height="300" rx="10" fill="#FBF8F0"/><rect x="150" y="250" width="250" height="70" rx="10" fill="#C8423B"/><rect x="150" y="300" width="250" height="20" fill="#C8423B"/>
      <text x="275" y="300" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="36" fill="#FBF8F0">OKTOBAR</text>
      ${Array.from({ length: 31 }, (_, d) => { const k = d + 3, cx = 172 + (k % 7) * 34.5, cy = 356 + Math.floor(k / 7) * 38; return `<text x="${cx}" y="${cy}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="700" font-size="18" fill="${k % 7 === 6 ? "#C8423B" : "#3A3F44"}">${d + 1}</text>`; }).join("")}
      <circle cx="${172 + (16 % 7) * 34.5}" cy="${356 + Math.floor(16 / 7) * 38 - 6}" r="17" fill="none" stroke="#C8423B" stroke-width="4"/><rect x="268" y="232" width="14" height="28" rx="5" fill="#5E676D"/>`;
    const wall = scrM(1.8, -700, -800, 2480, 3400, `
      <path fill-rule="evenodd" d="M-700 -800 H1780 V2600 H-700Z M640 150 H990 V770 H640Z" fill="#EEE4D3"/>
      ${Array.from({ length: 34 }, (_, k) => `<rect x="${-700 + k * 76}" y="-800" width="30" height="2100" fill="rgba(170,140,100,.06)"/>`).join("")}
      <rect x="-700" y="-10" width="2480" height="26" fill="#F7F1E6"/><rect x="-700" y="14" width="2480" height="8" fill="rgba(0,0,0,.05)"/>
      <path d="M-700 -800 L70 -800 L70 1300 L-700 1560Z" fill="#E3D6C0"/><path d="M70 -800 V1300" stroke="rgba(0,0,0,.07)" stroke-width="6"/>
      <path d="M-700 1530 L70 1280 L70 1300 L-700 1560Z" fill="#F7F1E6"/>
      <path d="M-300 260 L20 180 L20 1150 L-300 1260Z" fill="#D9CBB1"/><path d="M-280 280 L4 208 L4 1150 L-280 1240Z" fill="#CDBD9F"/><circle cx="-12" cy="720" r="9" fill="#B98A34"/>
      <rect x="70" y="1280" width="1710" height="20" fill="#F7F1E6"/><rect x="70" y="1296" width="1710" height="6" fill="rgba(0,0,0,.06)"/>
      <path d="M70 1300 H1780 V2600 H-700 V1560Z" fill="#C99466"/>${planks}
      <path d="M150 1300 Q540 1240 930 1300 Q540 1330 150 1300Z" fill="rgba(60,40,25,.12)"/>
      <rect x="620" y="130" width="390" height="660" fill="none" stroke="#FBF8F0" stroke-width="40"/><path d="M815 150 V770 M640 400 H990" stroke="#FBF8F0" stroke-width="16"/>
      <path d="M650 300 L760 160 L790 160 L680 300Z M830 760 L960 560 L975 590 L860 760Z" fill="rgba(255,255,255,.18)"/>
      <rect x="600" y="782" width="430" height="28" rx="6" fill="#F7F1E6"/><rect x="600" y="806" width="430" height="8" fill="rgba(0,0,0,.06)"/>
      <rect x="650" y="836" width="330" height="150" rx="14" fill="#F3EEE3"/>${Array.from({ length: 10 }, (_, k) => `<rect x="${664 + k * 31}" y="848" width="18" height="126" rx="8" fill="#E2DACB"/>`).join("")}
      <rect x="560" y="96" width="510" height="18" rx="9" fill="#8A5A3B"/>
      <path d="M570 110 Q560 450 600 820 L650 820 Q636 450 640 110Z" fill="#4C6178"/><path d="M600 110 Q596 450 620 820" stroke="rgba(0,0,0,.12)" stroke-width="6" fill="none"/>
      <path d="M1060 110 Q1070 450 1030 820 L980 820 Q994 450 990 110Z" fill="#4C6178"/><path d="M1030 110 Q1034 450 1010 820" stroke="rgba(0,0,0,.12)" stroke-width="6" fill="none"/>
      <g transform="translate(690 712)"><path d="M10 40 L18 78 L62 78 L70 40Z" fill="#C8423B"/><rect x="4" y="34" width="72" height="12" rx="5" fill="#A8352F"/><circle cx="26" cy="20" r="22" fill="#3F8C5A"/><circle cx="52" cy="12" r="24" fill="#2E7D57"/><circle cx="40" cy="30" r="16" fill="#3F8C5A"/></g>
      <g transform="translate(870 742)"><rect x="0" y="10" width="34" height="38" rx="6" fill="#F3ECDD"/><path d="M17 10 Q4 -14 10 -30 Q22 -12 17 10 Q28 -20 40 -24 Q34 0 17 10Z" fill="#7E9A4E"/></g>
      ${cal}
      <rect x="110" y="640" width="380" height="20" rx="4" fill="#8A5A3B"/><rect x="110" y="656" width="380" height="6" fill="rgba(0,0,0,.12)"/>
      ${[["#C8423B", 24, 96], ["#24345A", 20, 110], ["#E2A93B", 26, 88], ["#2E7D57", 18, 104], ["#8A4F7D", 22, 92]].map(([col, w, h], k) => `<rect x="${130 + k * 30}" y="${640 - h}" width="${w}" height="${h}" rx="3" fill="${col}"/>`).join("")}
      <g transform="rotate(-12 300 600)"><rect x="276" y="552" width="22" height="90" rx="3" fill="#5E7F9E"/></g>
      <rect x="350" y="548" width="110" height="92" rx="6" fill="#8A5A3B"/><rect x="360" y="558" width="90" height="72" fill="#E9D8B8"/><circle cx="384" cy="588" r="11" fill="#E4AE84"/><circle cx="405" cy="584" r="12" fill="#C98B62"/><circle cx="426" cy="588" r="11" fill="#E4AE84"/><path d="M372 630 Q405 596 438 630Z" fill="#7B4FA0"/>
      <path d="M130 660 Q120 720 140 760 M160 660 Q170 730 150 790" stroke="#3F8C5A" stroke-width="6" fill="none"/><circle cx="140" cy="760" r="10" fill="#3F8C5A"/><circle cx="150" cy="790" r="9" fill="#2E7D57"/>`);
    // the sofa: softer, two back cushions, a thrown blanket, a cushion; same footprint (his seat at 1238 in this layer)
    const sofa = box(120, 960, 840, 460, S0.svg(840, 460, "0 0 840 460", `<rect x="20" y="20" width="800" height="250" rx="60" fill="#56697F"/>
      <rect x="70" y="40" width="345" height="215" rx="44" fill="#647A92"/><rect x="425" y="40" width="345" height="215" rx="44" fill="#647A92"/><rect x="70" y="40" width="345" height="40" rx="20" fill="rgba(255,255,255,.08)"/><rect x="425" y="40" width="345" height="40" rx="20" fill="rgba(255,255,255,.08)"/>
      <rect x="0" y="170" width="130" height="250" rx="54" fill="#4C6178"/><rect x="710" y="170" width="130" height="250" rx="54" fill="#4C6178"/><rect x="10" y="176" width="110" height="30" rx="15" fill="rgba(255,255,255,.09)"/><rect x="720" y="176" width="110" height="30" rx="15" fill="rgba(255,255,255,.09)"/>
      <rect x="100" y="250" width="640" height="150" rx="30" fill="#6E849C"/><path d="M420 256 V398" stroke="rgba(0,0,0,.12)" stroke-width="5"/><rect x="100" y="250" width="640" height="26" rx="13" fill="rgba(255,255,255,.08)"/>
      <rect x="140" y="140" width="150" height="130" rx="34" fill="#E2A93B" transform="rotate(-8 215 205)"/><path d="M160 170 L270 240" stroke="rgba(0,0,0,.08)" stroke-width="5" transform="rotate(-8 215 205)"/>
      <path d="M700 150 Q770 140 800 170 L812 400 Q770 420 730 404 L716 280 Q690 220 700 150Z" fill="#C8423B"/>${[0, 1, 2, 3].map((k) => `<path d="M${716 + k * 2} ${200 + k * 50} Q770 ${192 + k * 50} 806 ${210 + k * 50}" stroke="#F3ECDD" stroke-width="7" fill="none" opacity=".8"/>`).join("")}
      <rect x="50" y="420" width="34" height="40" rx="6" fill="#3A3F44"/><rect x="756" y="420" width="34" height="40" rx="6" fill="#3A3F44"/>`));
    /* v2: he SITS on the sofa (v1 stood in front of it, child-sized next to it): the hips on the cushion (figure top 900,
       belt at 1230), the standing legs hidden, bent legs drawn front-on: the knees at the cushion's edge, shins to the floor */
    const ES = 1.3, ETOP = 1238 - 300 * ES, pantsC = LOOK.emirHome.pants || "#1F2B48";
    const emir = fig("mE", LOOK.emirHome, 540, ETOP + 432 * ES, ES) +
      // front-on sitting legs (viewBox in figure px × ES): thighs come toward us (short, wide, a lit top), round knees at the
      // cushion's front edge, short shins down to the floor (y 1420 = the sofa's feet), shoes turned slightly out
      // the cushion sinks under him (a soft dip), then the legs: hips → knees spread to the sides (two round caps, seen end-on),
      // short shins angling back in, shoes turned out; the feet stand on the floor line (y 1420 = the sofa's feet)
      `<div class="pp" style="left:${540 - 130}px;top:1214px;width:260px;height:44px;border-radius:50%;background:radial-gradient(closest-side, rgba(30,40,55,.30), rgba(30,40,55,0))"></div>` +
      box(540 - 80 * ES, 1224, 160 * ES, 200, S0.svg(160 * ES, 200, `0 0 160 ${200 / ES}`, `
        <path d="M44 0 H116 L136 40 Q136 62 116 64 L104 64 Q86 46 80 30 Q74 46 56 64 L44 64 Q24 62 24 40Z" fill="${pantsC}"/>
        <circle cx="42" cy="44" r="22" fill="${pantsC}"/><circle cx="118" cy="44" r="22" fill="${pantsC}"/>
        <circle cx="42" cy="40" r="16" fill="rgba(255,255,255,.10)"/><circle cx="118" cy="40" r="16" fill="rgba(255,255,255,.10)"/>
        <path d="M24 52 L60 52 L70 140 L46 140Z" fill="${pantsC}"/><path d="M136 52 L100 52 L90 140 L114 140Z" fill="${pantsC}"/>
        <path d="M24 52 L60 52 L62 66 L27 66Z M136 52 L100 52 L98 66 L133 66Z" fill="rgba(0,0,0,.2)"/>
        <ellipse cx="52" cy="144" rx="22" ry="9" fill="#1c1c1c"/><ellipse cx="108" cy="144" rx="22" ry="9" fill="#1c1c1c"/>`));
    // the floor lamp behind the sofa's left arm (D 1.3), and the foreground (D 0.62): the rug edge, a LOW coffee table well in
    // front of his knees (mug, the München → Sarajevo ticket, a book), and a big plant at the left edge (D 0.45)
    const lampF = scrM(1.3, -100, 300, 600, 1300, `<rect x="62" y="420" width="12" height="1010" fill="#3A3F44"/><ellipse cx="68" cy="1432" rx="60" ry="12" fill="#2B2F36"/>
      <path d="M-10 420 L146 420 L118 300 L18 300Z" fill="#F3E6C4"/><path d="M-10 420 L146 420 L140 400 L-4 400Z" fill="rgba(0,0,0,.08)"/>`);
    const table = scrM(0.62, -200, 1500, 1480, 520, `
      <path d="M-200 1640 L1280 1640 L1280 2020 L-200 2020Z" fill="#A8352F"/><path d="M-200 1662 L1280 1662" stroke="#F3ECDD" stroke-width="10"/>${[0, 1, 2, 3, 4, 5, 6].map((k) => `<path d="M${-40 + k * 190} 1720 l40 40 l-40 40 l-40 -40Z" fill="#E2A93B"/>`).join("")}
      <rect x="150" y="1600" width="780" height="46" rx="12" fill="#8A5A3B"/><rect x="150" y="1600" width="780" height="12" rx="6" fill="#A8704A"/><rect x="190" y="1646" width="30" height="380" fill="#6B4527"/><rect x="860" y="1646" width="30" height="380" fill="#6B4527"/><rect x="190" y="1760" width="700" height="16" fill="#6B4527"/>
      <g transform="translate(300 1530)"><rect x="0" y="6" width="72" height="66" rx="12" fill="#FBF8F0"/><path d="M72 22 Q100 24 96 46 Q92 64 72 62" stroke="#FBF8F0" stroke-width="11" fill="none"/><rect x="0" y="6" width="72" height="14" rx="6" fill="#C8423B"/><path d="M22 -2 Q28 -16 22 -30 M44 -2 Q50 -16 44 -30" stroke="rgba(255,255,255,.7)" stroke-width="5" fill="none" stroke-linecap="round"/></g>
      <g transform="rotate(-4 640 1590)"><rect x="520" y="1570" width="230" height="38" rx="4" fill="#F3ECDD"/><text x="536" y="1597" font-family="Plus Jakarta Sans" font-weight="800" font-size="18" fill="#C8423B">MÜNCHEN → SARAJEVO</text></g>
      <rect x="780" y="1570" width="110" height="30" rx="4" fill="#24345A"/><rect x="784" y="1560" width="104" height="14" rx="3" fill="#E2A93B"/>`);
    const plant = scrM(0.45, -300, 1050, 700, 900, `<path d="M-60 1950 L-20 1700 L200 1700 L240 1950Z" fill="#C8423B"/><rect x="-36" y="1690" width="260" height="30" rx="10" fill="#A8352F"/>
      ${[[-20, 1700, -130, 1180, "#2E7D57"], [80, 1700, 60, 1080, "#3F8C5A"], [150, 1700, 330, 1220, "#2E7D57"], [40, 1700, -220, 1400, "#3F8C5A"], [120, 1700, 300, 1470, "#3F8C5A"]].map(([x0, y0, x1, y1, col]) => `<path d="M${x0} ${y0} Q${(x0 + x1) / 2 - 40} ${(y0 + y1) / 2} ${x1} ${y1} Q${(x0 + x1) / 2 + 60} ${(y0 + y1) / 2 + 40} ${x0 + 10} ${y0}Z" fill="${col}"/><path d="M${x0 + 4} ${y0} Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + 10} ${x1} ${y1}" stroke="rgba(0,0,0,.14)" stroke-width="5" fill="none"/>`).join("")}`);
    const Mlay = [{ D: 7, html: skyDiv("#9CC3E0", "#DDEBF3") + roofs }, { D: 1.8, html: wall }, { D: 1.3, html: lampF }, { D: 1.15, html: sofa + emir }, { D: 0.62, html: table }, { D: 0.45, html: plant }];
    const Ms = P.scene("M", Mlay, 5);
    gsap.set(`#mE .armsDown`, { opacity: 0 }); gsap.set(`#mE .armsPhone`, { opacity: 1 }); gsap.set(`#mE .pglow`, { opacity: 0.85 }); gsap.set(`#mE .legs`, { opacity: 0 });
    moodNow("mE", "smile");
    gsap.set(q("mE", "head"), { rotation: 0 });
    const camM = P.path([
      [M0, { x: 0, y: 160, z: 0.5, r: 0 }],
      [c.toProf, { x: 10, y: 160, z: 0.56 }],
      [c.flatWide + 0.55, MW, "power2.inOut"],
      [c.pushPhone, { x: -10, y: 100, z: 0.27, r: 0.2 }, "sine.inOut"],
      [c.profIn + 0.1, { x: 0, y: 370, z: 0.92, r: 0 }, "power2.in"],
      [M1, { x: 0, y: 370, z: 0.98 }],
    ]);
    P.shoot(Ms, M0, M1, camM);
    tl.fromTo(Ms.el, { filter: "blur(0px) brightness(1)" }, { filter: "blur(9px) brightness(0.96)", duration: 0.35, ...IR }, M0);
    tl.to(Ms.el, { filter: "blur(0px) brightness(1)", duration: 0.35 }, c.toProf + 0.05);
    tl.to(Ms.el, { filter: "blur(9px) brightness(0.96)", duration: 0.3 }, c.profIn - 0.1);
    breathe("mE", M0, M1, 0.6, 2);
    mood("mE", "sad", c.msgs[1]); mood("mE", "smile", c.toProf + 0.3); mood("mE", "grin", c.wbDone);
    tl.fromTo(q("mE", "head"), { rotation: 0 }, { rotation: -6, duration: 0.4, yoyo: true, repeat: 1, ease: "sine.inOut", svgOrigin: "80 170", ...IR }, c.flatWide + 0.2);

    /* ---- the phone ---- */
    Screens.injectCss();
    const ph = IPhone.create($("#phoneHost"), { id: "ph", time: "21:14", battery: 100 });
    const pr = ph.el || document.getElementById("ph");
    const cont = document.getElementById("ph-content");
    gsap.set(pr, { autoAlpha: 0, scale: PH.s, x: PH.x - 540, y: PH.y - 960 });
    const CH = Z.chat;
    const MSG_Y0 = 534, MSG_H = 66;   // v3: the first reply starts BELOW the photo bubble (it was drawn over its bottom: photo 56…~388)
    cont.innerHTML = `
      <div class="scrn" id="scChat"><div class="gc">
        <div class="hd"><span class="bk">‹</span><div class="av">F</div><div><b>${CH.title}</b><span>${CH.members}</span></div></div>
        <div class="list"><div id="gcList" style="position:absolute;left:0;right:0;top:0;height:2000px">
          <div class="m" style="top:14px;left:72px;background:#E9E4DA;border-radius:12px"><div class="tx" style="font-size:13px;color:#7a746a">31. decembar 2025.</div></div>
          <div class="pic" id="gcPic" style="top:56px"><div class="fr">Mama</div><div class="im" id="gcIm"></div><div class="tm" style="font-size:11px;color:#9a948a;text-align:right;margin-top:3px">00:14</div></div>
          ${CH.replies.map(([n, m, col], i) => `<div class="m" id="gcR${i}" style="top:${MSG_Y0 - 128 + i * MSG_H}px;opacity:0"><div class="fr" style="color:${col}">${n}</div><div class="tx">${m}</div></div>`).join("")}
        </div></div>
        <div class="typ">Poruka…</div></div></div>
      <div class="scrn" id="scProf" style="opacity:0"><div class="pf">
        <div class="hd"><span style="font-size:30px;line-height:1">‹</span>${Z.salon.handle}</div>
        <div class="row1"><div class="av" style="background:#222 url(assets/img/ig5.jpg) 45% 60%/cover no-repeat"></div><div class="st"><div><b>${Z.salon.posts}</b><span>objava</span></div><div><b>${Z.salon.followers}</b><span>pratilaca</span></div><div><b>${Z.salon.following}</b><span>prati</span></div></div></div>
        <div class="nm">${Z.salon.name}</div><div class="bio">${Z.salon.bio}</div>
        <div class="lnk" id="pfLink"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1F5FA8" stroke-width="2.4" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>${Z.salon.link}<span class="stripe" id="pfStripe"></span></div>
        <div class="bt" style="left:16px;width:174px;background:#1F5FA8;color:#fff">Prati</div><div class="bt" style="left:200px;width:174px">Poruka</div>
        <div class="grid">${[1, 2, 3, 4, 5, 6, 8, 7, 9].map((n, k) => `<i style="position:relative;background:#222 url(assets/img/ig${n}.jpg) ${k === 8 ? "30% 40%" : k === 6 ? "70% 50%" : "center"}/cover no-repeat"></i>`).join("")}</div>
        <div class="touch dk" id="tProf"></div></div></div>
      <div class="scrn" id="scApp" style="opacity:0">${Screens.flow()}${Screens.done()}<div class="touch dk" id="tApp"></div></div>`;
    // the print in the chat bubble: a frozen copy of the dinner at the photo
    {
      const copy = dinnerLayers("pc1", 1).map((L) => ({ D: L.D, html: L.html }));
      $("#gcIm").innerHTML = `<div style="position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:0 0;transform:scale(${224 / 900}) translate(-90px,-420px)">${staticHtml(copy, DC1)}</div>`;
      gsap.set("#pc1TW", { x: 30, rotation: 4, transformOrigin: "50% 100%" }); gsap.set("#pc1MW", { x: -30, rotation: -4, transformOrigin: "50% 100%" });
      moodNow("pc1T", "bored"); moodNow("pc1M", "sad"); moodNow("pc1E", "angry");
    }
    const stb = document.getElementById("ph-stb");
    tl.set(stb, { filter: "invert(1)" }, 0);
    // rise: the phone comes up as the print shrinks toward its bubble (the print card flies into the screen)
    tl.set(pr, { autoAlpha: 1 }, M0);
    tl.fromTo(pr, { y: 1150 }, { y: PH.y - 960, duration: 0.45, ease: "power3.out", ...IR }, M0);
    const IMX = PH.x + (12 + 6 - 195) * PH.s + 112 * PH.s, IMY = PH.y + (128 + 56 + 26 - 422) * PH.s + 140 * PH.s;   // the bubble image centre on screen
    tl.to("#D1wrap", { scale: (224 * PH.s) / 900 * 1.0, rotation: 0, x: IMX - 540, y: IMY - 980 + (982 - 960) * 0, duration: 0.5, ease: "power2.inOut" }, M0 + 0.12);
    tl.to("#D1wrap", { opacity: 0, duration: 0.12 }, M0 + 0.55);
    tl.set("#D1wrap", { zIndex: 60 }, M0);
    tl.fromTo("#gcPic", { opacity: 0 }, { opacity: 1, duration: 0.1, ...IR }, M0 + 0.52);
    // the replies, one per ting (msgs), the list scrolls up so the newest stays in view
    c.msgs.forEach((t, i) => {
      tl.fromTo(`#gcR${i}`, { opacity: 0, y: 18, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.22, ease: "back.out(2)", transformOrigin: "0% 100%", ...IR }, t);
      const bottom = MSG_Y0 - 128 + i * MSG_H + 70, view = 844 - 128 - 90 - 10;
      if (bottom > view) tl.to("#gcList", { y: view - bottom, duration: 0.25, ease: "power2.out" }, t);
    });
    // the chat is never still: the held phone tilts slowly while the replies come in (and settles for the pull-back)
    tl.fromTo(pr, { rotation: 0 }, { rotation: 2.2, duration: c.toProf - (M0 + 0.45), ease: "sine.inOut", ...IR }, M0 + 0.45);
    tl.to(pr, { rotation: 0, duration: 0.4, ease: "power2.inOut" }, c.toProf);
    // pull back to the flat: the big phone shrinks into his hands (then the hands' phone takes over)
    // the phone tracks the phone in his hands as the camera moves (projected through the same camera every frame)
    const HAND = { D: 1.15, x: 540, y: ETOP + 257 * ES, s: 0.1073 * ES };   // the hands' phone in the sofa layer (fig mE seated, top 900)
    const handAt = (t) => { const ps = P.pose(HAND.D, camM(t)); return { x: 540 + (HAND.x - 540) * ps.scale + ps.x, y: 960 + (HAND.y - 960) * ps.scale + ps.y, s: HAND.s * ps.scale }; };
    const bakePr = (t0, t1, from, to, ease) => { const E = gsap.parseEase(ease), n = Math.max(1, Math.ceil((t1 - t0) * 30)), dt = (t1 - t0) / n, kf = [];
      for (let i = 1; i <= n; i++) { const t = t0 + i * dt, e = E(i / n), A = from(t), B = to(t); kf.push({ scale: lerp(A.s, B.s, e), x: lerp(A.x, B.x, e) - 540, y: lerp(A.y, B.y, e) - 960, duration: dt, ease: "none" }); }
      tl.to(pr, { keyframes: kf, ease: "none" }, t0); };
    const BIG = () => ({ s: PH.s, x: PH.x, y: PH.y });
    bakePr(c.toProf, c.toProf + 0.55, BIG, handAt, "power2.inOut");
    tl.to(pr, { autoAlpha: 0, duration: 0.1 }, c.toProf + 0.5);
    // push back in: the phone grows out of his hands, now on Leo's profile
    tl.set("#scChat", { opacity: 0 }, c.pushPhone); tl.set("#scProf", { opacity: 1 }, c.pushPhone);
    { const h0 = handAt(c.profIn - 0.25); tl.fromTo(pr, { autoAlpha: 0, scale: h0.s, x: h0.x - 540, y: h0.y - 960 }, { autoAlpha: 1, duration: 0.08, ...IR }, c.profIn - 0.25); }
    bakePr(c.profIn - 0.25, c.profIn + 0.2, handAt, BIG, "power2.inOut");
    // once the big phone has grown out of his hands, the small one in his hands is hidden (it peeked out above the big one)
    tl.set([`#mE .armsPhone rect[x="58"]`, "#mE .pscr", "#mE .pglow"], { autoAlpha: 0 }, c.profIn);
    // the stripe over the link, the tap → the Chairo app opens (barber step 1/3 with Leo)
    tl.fromTo("#pfStripe", { opacity: 0, x: -60 }, { opacity: 1, x: 240, duration: 0.45, ease: "sine.inOut", ...IR }, c.profIn + 0.35);
    tl.to("#pfStripe", { opacity: 0, duration: 0.12 }, c.profIn + 0.8);
    const tap = (sel, x, y, t) => {
      tl.set(sel, { x, y }, t - 0.14);
      tl.fromTo(sel, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.1, ease: "power2.out", ...IR }, t - 0.14);
      tl.to(sel, { scale: 0.8, duration: 0.06, yoyo: true, repeat: 1, ease: "power1.inOut" }, t - 0.02);
      tl.to(sel, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.06);
    };
    tap("#tProf", 120, 281, c.tapLink);
    tl.fromTo("#pfLink", { backgroundColor: "rgba(31,95,168,0)" }, { backgroundColor: "rgba(31,95,168,0.14)", duration: 0.06, yoyo: true, repeat: 1, ...IR }, c.tapLink);
    tl.fromTo("#scApp", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.22, ease: "power3.out", ...IR }, c.tapLink + 0.04);
    tl.set("#scProf", { opacity: 0 }, c.tapLink + 0.26);
    tl.set(stb, { filter: "invert(1)" }, c.tapLink);
    appFlow(tap);
    // fly through the screen into the street (the 26th)
    // v2: the zoomed screen whites out into a flash and is gone before the street shows (v1 left giant half-transparent app
    // text — "Subota, 26", "30 min" — floating over the street for ~0.3 s)
    tl.to(pr, { scale: 4.2, y: PH.y - 960 + 220, duration: 0.24, ease: "power3.in" }, c.phOut - 0.16);
    tl.to(pr, { autoAlpha: 0, duration: 0.06 }, c.phOut + 0.06);
    flash(c.phOut, 1, 0.34);
  }

  /* the Chairo app flow (lib/screens.js, light): 1/3 Leo → Nastavi → 2/3 the service drum rolls to Muško šišanje → Nastavi →
     3/3 Subota, 26. decembar · the time drum rolls to 10:00 → "Zakaži · 15 KM" → Zakazano ✓ (one tap per spoken phrase) */
  function appFlow(tap) {
    const B = Z.booking, G = Screens.GEO;
    const clampv = (v, a, b) => Math.min(b, Math.max(a, v));
    const flip = (target, prop, from, to, t) => tl.fromTo(target, { [prop]: from }, { [prop]: to, duration: 0, ...IR }, t);
    const bake = (target, t0, t1, fn) => { const n = Math.max(1, Math.ceil((t1 - t0) * 30)), dt = (t1 - t0) / n; tl.set(target, fn(t0), t0); const kf = []; for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" })); tl.to(target, { keyframes: kf, ease: "none" }, t0); };
    const driver = (keys) => { const K = keys.map(([t, v, e]) => ({ t, v, e: gsap.parseEase(e || "none") })); return (t) => { if (t <= K[0].t) return K[0].v; for (let i = 1; i < K.length; i++) if (t <= K[i].t) return lerp(K[i - 1].v, K[i].v, K[i].e((t - K[i - 1].t) / Math.max(1e-6, K[i].t - K[i - 1].t))); return K[K.length - 1].v; }; };
    const cardPose = (i, pos) => { const off = pos - i, away = Math.min(1, Math.abs(off)); return { x: -off * G.card.step, rotationY: clampv(off, -1, 1) * 36, transformPerspective: 700, scale: 1 - (1 - 140 / 196) * away, opacity: 1 - 0.5 * away }; };
    gsap.set("#bc0", cardPose(0, 0)); gsap.set("#bi0", { opacity: 1 }); gsap.set("#bd0", { width: 18, opacity: 1 });
    const titleEl = (sel, parts, hidden) => { const el = document.createElement("div"); el.innerHTML = Screens.titleHTML(parts, 28); if (hidden) el.style.cssText = "position:absolute;left:0;top:0;visibility:hidden"; $(sel).appendChild(el); return el; };
    const OUT = 0.12, IN = 0.24;
    function stepChange(t, fromSel, toSel, n) {
      const S2 = t + OUT;
      tl.fromTo("#stepview", { opacity: 1, x: 0 }, { opacity: 0, x: -22, duration: OUT, ease: "power3.in", ...IR }, t);
      flip(`#${fromSel}`, "visibility", "inherit", "hidden", S2); flip(`#${toSel}`, "visibility", "hidden", "inherit", S2);
      flip(`#cnt${n - 1}`, "opacity", 0.55, 0, S2); flip(`#cnt${n}`, "opacity", 0, 0.55, S2);
      tl.fromTo(`#bar${n}`, { backgroundColor: "rgba(20,20,20,.14)" }, { backgroundColor: "#141414", duration: 0.28, ease: "power2.out", ...IR }, S2);
      tl.fromTo("#stepview", { opacity: 0, x: 22 }, { opacity: 1, x: 0, duration: IN, ease: "power3.out", ...IR }, S2);
      return S2;
    }
    const t1 = titleEl("#tl0", ["Kod koga ćeš?"]);
    tl.fromTo("#bc0", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: "power3.out", ...IR }, c.wbLoad - 0.12);
    // step 2: Nastavi (on "Minhena"), the drum rolls Fade → Muško šišanje
    tap("#tApp", 195, 785, c.tapSvc);
    const S2 = stepChange(c.tapSvc + 0.04, "b-barber", "b-service", 2);
    flip(t1, "visibility", "inherit", "hidden", S2);
    const DP = B.days[B.dayPick];
    const t2a = titleEl("#tl0", [{ mark: B.title[0] }, B.title[1]], true), t2b = titleEl("#tl1", [{ mark: B.title[2] }, B.title[3]], true);
    const t3 = titleEl("#tl2", [DP.phrase[0] + DP.phrase[1], " u ", { mark: B.timesPick[B.timePick] }], true);
    flip(t2a, "visibility", "hidden", "inherit", S2);
    const AWAY = [0, 1, 2, 3], TILT = [0, 26, 52, 78], SQUASH = [1, 0.9, 0.62, 0.21], FADE = [1, 0.42, 0.16, 0.06];
    const interp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return lerp(ys[i - 1], ys[i], (x - xs[i - 1]) / (xs[i] - xs[i - 1])); return ys[ys.length - 1]; };
    const rowPose = (row, pos, h) => { const off = pos - row, away = Math.abs(off), side = off > 0 ? 1 : -1, pull = interp(away, AWAY, [0, 0, h * 0.14, h * 0.7]);
      return { row: { y: -off * h + side * pull, rotationX: side * interp(away, AWAY, TILT), scaleY: interp(away, AWAY, SQUASH), opacity: interp(away, AWAY, FADE), transformPerspective: 500 }, label: { scale: interp(away, [0, 1], [1, 0.8]) } }; };
    const poseDrum = (id, n, pos, h) => { for (let i = 0; i < n; i++) { const p = rowPose(i, pos, h); gsap.set(`#${id}${i}`, p.row); gsap.set(`#${id}${i}l`, p.label); } };
    const rollDrum = (id, n, posFn, a, b, h) => { for (let i = 0; i < n; i++) { bake(`#${id}${i}`, a, b, (t) => rowPose(i, posFn(t), h).row); bake(`#${id}${i}l`, a, b, (t) => rowPose(i, posFn(t), h).label); } };
    const svA = S2 + 0.05, svE = svA + 0.2;
    poseDrum("sv", B.services.length, B.serviceStart, G.service.row);
    rollDrum("sv", B.services.length, driver([[svA, B.serviceStart], [svE, B.servicePick - 0.35, "power1.in"], [svE + 0.22, B.servicePick, "power3.out"]]), S2, svE + 0.22, G.service.row);
    tap("#tApp", 200, 480, svA + 0.02);   // the thumb drags the drum (a touch on the wheel)
    flip(t2b, "visibility", "hidden", "inherit", svE + 0.22);
    // step 3: Nastavi (on "subotu") → Subota 26. decembar; the time wheel (only free times) rolls to 10:00 (on "deset")
    tap("#tApp", 195, 785, c.tapDay);
    const S3 = stepChange(c.tapDay + 0.04, "b-service", "b-time", 3);
    flip("#cta0", "opacity", 1, 0, S3); flip("#cta1", "opacity", 0, 1, S3);
    poseDrum("dw", B.days.length, B.dayStart, G.day.row);
    rollDrum("dw", B.days.length, driver([[S3, B.dayStart], [S3 + 0.25, B.dayPick, "power3.out"]]), S3, S3 + 0.25, G.day.row);
    gsap.set("#ta", { autoAlpha: 0 }); gsap.set("#tb", { autoAlpha: 1 });
    poseDrum("ta", B.timesStart.length, 0, G.time.row); poseDrum("tb", B.timesPick.length, 0, G.time.row);
    const tvA = c.tapSlot - 0.34, tvE = tvA + 0.16;
    rollDrum("tb", B.timesPick.length, driver([[S3, 0], [tvA, 0], [tvE, B.timePick + 0.3, "power1.in"], [tvE + 0.2, B.timePick, "power3.out"]]), S3, tvE + 0.2, G.time.row);
    tap("#tApp", 270, 460, tvA);
    flip(t3, "visibility", "hidden", "inherit", tvE + 0.2);
    // Zakaži (on "deset") → Zakazano ✓
    tap("#tApp", 195, 785, c.tapSlot);
    tl.fromTo("#flow", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.18, ease: "power3.out", ...IR }, c.wbDone - 0.1);
    tl.fromTo("#done", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ...IR }, c.wbDone - 0.1);
    [[".rise", 0.0], [".rise2", 0.06], [".rise3", 0.14], [".rise4", 0.22]].forEach(([s, d]) => tl.fromTo(`#done ${s}`, { opacity: 0, y: -25 }, { opacity: 1, y: 0, duration: 0.34, ease: "power3.out", ...IR }, c.wbDone - 0.1 + d));
    const tick = $("#dn-tick"), len = tick.getTotalLength();
    gsap.set(tick, { strokeDasharray: len, strokeDashoffset: len });
    tl.fromTo(tick, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.32, ease: "power2.inOut", ...IR }, c.wbDone + 0.1);
    // after the booking the phone keeps a slow push (nothing rests)
    tl.fromTo("#ph", { rotation: 0 }, { rotation: -1.2, duration: c.phOut - c.wbDone, ease: "sine.inOut", ...IR }, c.wbDone);
    tl.to("#ph-content", { y: -10, duration: c.phOut - c.wbDone, ease: "sine.inOut" }, c.wbDone);
  }

  /* =========================================================================================================
     8–9. THE 26th (ext2 → chairIn): the same street, morning; the date tag. Emir walks past the queue (a profile walk cycle);
          the man in the beanie turns and points ("Ej brate…", his mouth moves); Leo opens the door ("Emire, deset sati,
          izvoli." — his mouth), waves him in; the queue leans to the glass; the camera flies through the door.
     ========================================================================================================= */
  const S1a = c.phOut + 0.05, S1b = c.chairIn + 0.05;
  {
    const qx = [760, 620, 480, 340, 200, 60, -80, -220];
    const shoutK = 2;   // the man in the beanie (x 480)
    const qHtml = qx.map((x, i) => fig(`sq${i}`, ql(i + 3, i === shoutK ? { shirt: "#E2A93B", beanie: "#C8423B", top: "puffer" } : {}), x, 1500, 1.0)).join("");
    const walk = `<div id="sEbox" class="pp" style="left:0;top:0">${fig("sE", LOOK.emirW, -520, 1560, 1.02, { side: true })}</div>`;
    const leoIn = `<div id="sLeoBox" style="position:absolute;left:24px;top:70px;width:180px;height:440px">${fig("sLeo", LOOK.leo, 90, 432 * 0.95, 0.95)}</div>`;
    /* v4 (owner: "put small bubbles above the guys talking, and above the guy when he opens the door, only in this scene") */
    const bubble = (id, cx, tipX, bottom, lines) => `<div id="${id}" class="pp" style="left:${cx - 210}px;top:${bottom - 172}px;width:420px;height:172px;opacity:0;transform-origin:${tipX - cx + 210}px 172px">${S0.svg(420, 172, "0 0 420 172", `<rect x="0" y="6" width="420" height="136" rx="38" fill="rgba(0,0,0,.12)"/><rect x="0" y="0" width="420" height="136" rx="38" fill="#FBF8F0"/><path d="M${tipX - cx + 210 - 34} 130 L${tipX - cx + 210} 172 L${tipX - cx + 210 + 8} 130Z" fill="#FBF8F0"/>${lines.map((l, k) => `<text x="210" y="${58 + k * 48}" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="40" fill="#1E2328">${l}</text>`).join("")}`)}</div>`;
    const Ss = P.scene("S", streetLayers("s", { morning: true, sticker: true, seed: 41, inside: leoIn }, qHtml + bubble("sBubQ", 470, 486, 1116, ["Ej brate, gdje ćeš,", "ima red!"]), walk), 6);
    document.getElementById("S_L2").insertAdjacentHTML("beforeend", bubble("sBubL", 840, 930, 996, ["Emire, deset sati,", "izvoli."]));
    [["#sBubQ", L("v09")], ["#sBubL", L("v10")]].forEach(([sel, l]) => {
      tl.fromTo(sel, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2.2)", ...IR }, l.start - 0.05);
      tl.to(sel, { opacity: 0, scale: 0.85, duration: 0.15, ease: "power2.in" }, l.end + 0.2);
    });
    const cam = P.path([
      [S1a, { x: -420, y: 30, z: 0.34, r: 0 }],
      [c.shout, { x: -120, y: 20, z: 0.38 }, "sine.inOut"],
      [c.doorOpen, { x: 260, y: 20, z: 0.36 }, "sine.inOut"],
      [c.enter - 0.1, { x: 430, y: 0, z: 0.42 }, "sine.inOut"],
      [S1b, { x: 470, y: -60, z: 1.0 }, "power3.in"],
    ]);
    P.shoot(Ss, S1a, S1b, cam);
    P.fall(Ss, S1a, S1b);
    tl.fromTo(Ss.el, { opacity: 0 }, { opacity: 1, duration: 0.18, ...IR }, S1a);
    Ss.el.querySelectorAll(".person:not(.side)").forEach((e, i) => { if (e.id !== "sLeo") breathe(e.id, S1a, S1b, 0.8, i + 5); });
    // the date tag
    $("#tagTx").textContent = Z.tag;
    tl.fromTo("#tag", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2.2)", ...IR }, c.tagIn);
    tl.to("#tag", { opacity: 0, scale: 0.9, duration: 0.2 }, c.tagOut);
    // Emir's walk: from the left edge past the queue (in front of it) to the door's left jamb (x 820), then into the door
    const xEnd = 790;
    tl.fromTo("#sEbox", { x: 0 }, { x: xEnd + 520, duration: c.doorOpen + 0.15 - S1a, ease: "none", ...IR }, S1a);
    walkCycle("sE", S1a, c.doorOpen + 0.15, 0.27);
    tl.to("#sEbox", { x: xEnd + 520 + 170, duration: 0.5, ease: "power1.in" }, c.enter - 0.05);
    walkCycle("sE", c.enter - 0.05, c.enter + 0.45, 0.27);
    tl.to("#sEbox", { opacity: 0, duration: 0.15 }, c.enter + 0.3);
    // the man in the beanie steps OUT of the line toward us (in front of the others: v1 swung his arm across his neighbour's
    // face) and points left at Emir coming up the pavement; once Emir has passed him he swings round and points after him
    const sh = `sq${shoutK}`, tPass = L("v09").start + 0.95, vEnd = L("v09").end;
    tl.set(`#${sh}W`, { zIndex: 6 }, c.shout);
    tl.to(`#${sh}W`, { y: 80, scale: 1.05, duration: 0.22, ease: "power2.out", transformOrigin: "50% 100%" }, c.shout);
    mood(sh, "angry", c.shout);
    tl.fromTo(q(sh, "head"), { rotation: 0 }, { rotation: -9, duration: 0.2, ease: "power2.out", svgOrigin: "80 170", ...IR }, c.shout);
    tl.fromTo(q(sh, "armL"), { rotation: 0 }, { rotation: 108, duration: 0.25, ease: "back.out(1.8)", svgOrigin: "28 198", ...IR }, c.shout + 0.05);
    tl.to(q(sh, "armL"), { rotation: 98, duration: 0.16, yoyo: true, repeat: 1, ease: "sine.inOut", svgOrigin: "28 198" }, c.shout + 0.32);
    tl.to(q(sh, "armL"), { rotation: 0, duration: 0.2, ease: "power2.in", svgOrigin: "28 198" }, tPass - 0.1);
    tl.to(q(sh, "head"), { rotation: 9, duration: 0.25, ease: "power2.inOut", svgOrigin: "80 170" }, tPass - 0.1);
    tl.fromTo(q(sh, "armR"), { rotation: 0 }, { rotation: -108, duration: 0.25, ease: "back.out(1.8)", svgOrigin: "132 198", ...IR }, tPass);
    tl.to(q(sh, "armR"), { rotation: -98, duration: 0.16, yoyo: true, repeat: 1, ease: "sine.inOut", svgOrigin: "132 198" }, tPass + 0.3);
    talk(sh, "v09", "angry");
    tl.to(q(sh, "armR"), { rotation: 0, duration: 0.3, svgOrigin: "132 198" }, vEnd + 0.15);
    tl.to(q(sh, "head"), { rotation: 0, duration: 0.3, svgOrigin: "80 170" }, vEnd + 0.15);
    tl.to(`#${sh}W`, { y: 0, scale: 1, duration: 0.3, ease: "power2.inOut", transformOrigin: "50% 100%" }, vEnd + 0.2);
    // others turn their heads toward him
    ["sq1", "sq3", "sq0"].forEach((id, i) => tl.fromTo(q(id, "head"), { rotation: 0 }, { rotation: i === 1 ? -9 : 9, duration: 0.25, ease: "power2.out", svgOrigin: "80 170", ...IR }, c.shout + 0.1 + i * 0.08));
    // Leo opens the door (the leaf swings in), steps up, "Emire, deset sati, izvoli." and waves him in
    tl.fromTo("#sSDoor", { scaleX: 1 }, { scaleX: 0.12, duration: 0.35, ease: "power2.inOut", ...IR }, c.doorOpen);
    tl.fromTo("#sLeoBox", { x: 30 }, { x: 0, duration: 0.3, ease: "power2.out", ...IR }, c.doorOpen + 0.1);
    mood("sLeo", "smile", c.doorOpen);
    talk("sLeo", "v10", "smile");
    tl.fromTo(q("sLeo", "armR"), { rotation: 0 }, { rotation: -70, duration: 0.25, ease: "power2.out", svgOrigin: "132 198", ...IR }, c.wave);
    tl.to(q("sLeo", "armR"), { rotation: -40, duration: 0.18, yoyo: true, repeat: 3, ease: "sine.inOut", svgOrigin: "132 198" }, c.wave + 0.25);
    // he steps back inside to let Emir in (v1 stayed in the doorway, so the fly-through blew his face up to 4× at the cut)
    tl.to("#sLeoBox", { x: 120, opacity: 0, duration: 0.3, ease: "power2.in" }, c.enter - 0.1);
    // the queue leans toward the door as he goes in
    ["sq0", "sq1", "sq2"].forEach((id, i) => tl.to(`#${id}W`, { rotation: 6, x: 14, duration: 0.3, ease: "power2.out", transformOrigin: "50% 100%" }, c.enter - 0.2 + i * 0.06));
    tl.fromTo("#sSPole", { y: 0 }, { y: -160, duration: S1b - S1a, ease: "none", ...IR }, S1a);
  }

  /* =========================================================================================================
     10. THE CHAIR (chairIn → dinner2): from the mirror: Emir in the chair (cape), Leo behind him with the clipper; behind them
         the glass front with the queue's faces pressed to it. "izašao" → a flash → the fresh fade, his grin.
     ========================================================================================================= */
  const I0 = c.chairIn - 0.03, I1 = c.dinner2 + 0.25;
  {
    /* v3 (owner: "the people at the window are half cut; draw the outside of the barbershop; the floor is empty; the windows
       are not real, just glass with a middle line"): a real shop front seen from inside: a display window + a glass door in
       green frames under a transom (LEO'S BARBERSHOP in gold, mirrored), string lights, a rolled blind, the door card from
       behind + a bell. Through the glass: the houses across the street, a parked car, the road, and the queue standing at the
       glass in FULL (hands cupped on the glass, one filming, breath fog on the pane). Inside: a checker floor with hair on it,
       a second (empty) chair, a coat rack, a trolley of tools, pendant lamps. The window wall is drawn in SCREEN px for the
       mid-shot camera RI (scr()), so everything lands where it is meant to be seen. */
    const RI = { x: 0, y: -40, z: 0.16, u: 0, v: 470, r: 0 };
    const kR = (D) => D / (D - RI.z);
    const scr = (D, x0, y0, w, h, body, o = {}) => { const p = P.at(D, x0, y0, RI), k = kR(D); return box(p.x, p.y, w / k, h / k, S0.svg(w / k, h / k, `${x0} ${y0} ${w} ${h}`, body), o); };
    const figAt = (D, id, look, sx, sy, s, o) => { const p = P.at(D, sx, sy, RI); return fig(id, look, p.x, p.y, s / kR(D) * 1.0, o); };
    // the street across (D 6): houses, a parked car, the road, the near pavement (the queue's) up to the glass
    const fa = P.at(6, -700, 150, RI), fk = kR(6);
    const outside = skyDiv("#A9C9E0", "#F3E3D3") + S0.facades(fa.x, fa.y, 2500 / fk, 500 / fk, 7) + scr(6, -800, 640, 2700, 1400, `
      <rect x="-800" y="640" width="2700" height="40" fill="#F4F7F9"/><rect x="-800" y="676" width="2700" height="10" fill="#D5DCE2"/>
      <rect x="-800" y="686" width="2700" height="140" fill="#A4ADB4"/>${Array.from({ length: 14 }, (_, k) => `<rect x="${-760 + k * 200}" y="752" width="110" height="10" rx="4" fill="#E9E4D2"/>`).join("")}
      <g transform="translate(560 596)"><path d="M10 86 Q8 60 30 58 L80 54 L116 22 Q124 16 138 16 L226 16 Q242 16 252 28 L278 54 L304 58 Q318 62 318 82 L318 98 Q318 106 308 106 L18 106 Q10 106 10 98Z" fill="#C8423B"/><path d="M124 26 L170 26 L170 54 L96 54Z" fill="#3E5266"/><path d="M178 26 L224 26 Q234 26 242 36 L262 54 L178 54Z" fill="#3E5266"/><path d="M116 20 Q124 8 148 8 L226 8 Q246 10 254 24 Q232 18 170 18 Q130 18 116 20Z" fill="#F4F7F9"/><circle cx="76" cy="104" r="24" fill="#1F2326"/><circle cx="254" cy="104" r="24" fill="#1F2326"/><circle cx="76" cy="104" r="10" fill="#9AA3A8"/><circle cx="254" cy="104" r="10" fill="#9AA3A8"/></g>
      <rect x="-800" y="826" width="2700" height="14" fill="#BFC7CE"/><rect x="-800" y="840" width="2700" height="1200" fill="#EEF3F6"/>
      ${Array.from({ length: 12 }, (_, k) => `<ellipse cx="${-700 + k * 230}" cy="${880 + (k % 3) * 40}" rx="70" ry="7" fill="rgba(200,210,220,.35)"/>`).join("")}`);
    // the queue at the glass (D 2.1): full figures, feet on the pavement just above the window's bottom rail
    const QX = [95, 245, 395, 548, 712, 930], QI = [0, 2, 5, 1, 4, 3];
    const faces = QX.map((sx, k) => figAt(2.1, `if${k}`, ql(QI[k] + 2, k === 2 ? { beanie: "#C8423B" } : {}), sx, 1006, 1.0)).join("");
    // the shop front (D 1.8), in screen px under RI: wall with the opening, frames, transom, door, lights, blind, glass, fog, floor
    /* v5 (owner: "when the camera moves the floor stays in place, everything else moves, the hair doesn't move — he looks
       like he's floating; change the look of the floor"): the floor is no longer painted on the window wall (D 1.8). It is a
       WOOD PLANK floor, boards laid parallel to the window, ONE BOARD ROW PER DEPTH LAYER (D 1.8 → 0.65): each row moves with
       its own parallax, and the row seams are the board joints, so nothing breaks. A floor point at depth D is seen (under RI)
       at y = FH + FK / D, fitted so the wall base (D 1.8) is at 1080 and the chair's foot (D 1.0) on its own floor line.
       The cut hair lies on the rows around the chair (D 1.14 → 0.93), so it moves with the floor. */
    const CYs = 960, ySeen = (D, ly) => CYs + kR(D) * (ly - CYs - RI.y / D) - RI.v;   // a layer px → screen y under RI
    const CHAIR_FOOT = ySeen(1.0, 1370 + 440 - 22);
    const FK = (CHAIR_FOOT - 1080) / (1 - 1 / 1.8), FH = 1080 - FK / 1.8, ySc = (D) => FH + FK / D;
    const STEP = 0.07, PL = ["#C49A6C", "#B88D60", "#CDA476", "#BD9266", "#C89F70", "#B48A5E"];
    const rowDs = [1.8]; for (let n = 11; n >= -5; n--) rowDs.push(+(1 + n * STEP).toFixed(2));
    const floorRow = (D, idx) => {
      const y0 = ySc(D), Dn = D - STEP, y1 = ySc(Dn), h = y1 - y0, X0 = -1100, W = 3280, HH = 3400;
      let b = `<rect x="${X0}" y="${y0}" width="${W}" height="${HH}" fill="${PL[idx % PL.length]}"/>`;
      b += `<rect x="${X0}" y="${y0}" width="${W}" height="${Math.max(1.6, h * 0.07)}" fill="#8A6441"/>`;
      [0.36, 0.68].forEach((f, g) => { b += `<rect x="${X0}" y="${y0 + h * f}" width="${W}" height="${Math.max(1, h * 0.022)}" fill="rgba(110,72,40,${g ? 0.12 : 0.17})"/>`; });
      for (let n = -8; n <= 8; n++) {
        const Xw = n * 640 + (idx * 271) % 640, xa = 540 + Xw / D * 0.62, xb = 540 + Xw / Dn * 0.62;
        b += `<path d="M${xa.toFixed(1)} ${y0.toFixed(1)} L${xb.toFixed(1)} ${y1.toFixed(1)}" stroke="#8A6441" stroke-width="${Math.max(1.4, h * 0.05).toFixed(1)}"/>`;
      }
      if (D <= 1.15 && D >= 0.92) {   // the cut hair, thicker in front of the chair
        const n = D > 1.05 ? 7 : 12;
        for (let k = 0; k < n; k++) {
          const x = 330 + ((k * 97 + idx * 61) % 430), y = y0 + h * (0.2 + ((k * 37) % 60) / 100), sc = 1 / D;
          b += `<path d="M${x} ${y} q${8 * sc} ${-7 * sc} ${16 * sc} 0 q${8 * sc} ${7 * sc} ${16 * sc} 0" stroke="#2a1d15" stroke-width="${(4.5 * sc).toFixed(1)}" fill="none" stroke-linecap="round" transform="rotate(${(k * 47 + idx * 23) % 180} ${x + 16 * sc} ${y})"/>`;
        }
      }
      return { D, html: scr(D, X0, y0, W, HH, b) };
    };
    const floorRows = rowDs.map((D, i) => floorRow(D, i));
    const fogs = QX.map((sx, k) => `<ellipse id="ifog${k}" cx="${sx}" cy="${1006 - (432 - 146) * kR(2.1)}" rx="46" ry="26" fill="rgba(255,255,255,.42)"/>`).join("");
    const bulbs = Array.from({ length: 24 }, (_, k) => `<circle cx="${80 + k * 39}" cy="${262 + (k % 2) * 9}" r="8" fill="${["#D9363E", "#E8B84A", "#2E9E5B", "#F3ECDD"][k % 4]}"/>`).join("");
    const frame = scr(1.8, -700, -900, 2480, 3800, `
      <path fill-rule="evenodd" d="M-700 -900 H1780 V2900 H-700Z M60 40 H1020 V1030 H60Z" fill="#E8D9C0"/>
      ${Array.from({ length: 30 }, (_, k) => `<rect x="${-700 + k * 84}" y="-900" width="26" height="1940" fill="rgba(160,120,80,.07)"/>`).join("")}
      <rect x="-700" y="-60" width="2480" height="40" fill="#D8C6A6"/><rect x="-700" y="-24" width="2480" height="10" fill="#C9B48F"/>
      <rect x="60" y="40" width="960" height="990" fill="rgba(178,206,222,.20)"/>
      ${fogs}
      <path d="M120 1000 L260 250 L330 250 L190 1000Z" fill="rgba(255,255,255,.13)"/><path d="M470 1000 L610 250 L640 250 L500 1000Z" fill="rgba(255,255,255,.10)"/><path d="M790 1000 L900 250 L930 250 L820 1000Z" fill="rgba(255,255,255,.11)"/>
      <path fill-rule="evenodd" d="M36 16 H1044 V1056 H36Z M60 40 H1020 V1030 H60Z" fill="#1E5E40"/>
      <rect x="60" y="214" width="960" height="26" fill="#1E5E40"/><rect x="60" y="214" width="960" height="6" fill="rgba(255,255,255,.12)"/>
      <rect x="686" y="214" width="28" height="816" fill="#1E5E40"/><rect x="1002" y="214" width="18" height="816" fill="#1E5E40"/>
      <text x="375" y="160" text-anchor="middle" font-family="Plus Jakarta Sans" font-weight="800" font-size="66" textLength="560" lengthAdjust="spacingAndGlyphs" fill="#D9B45E" transform="translate(750 0) scale(-1 1)">LEO'S BARBERSHOP</text>
      <rect x="714" y="240" width="288" height="790" fill="none" stroke="#2E7D57" stroke-width="16"/>
      <rect x="738" y="790" width="240" height="18" rx="9" fill="#B8BDC1"/><rect x="738" y="790" width="240" height="6" rx="3" fill="#D6DADC"/><rect x="730" y="778" width="16" height="42" rx="5" fill="#8E979D"/><rect x="970" y="778" width="16" height="42" rx="5" fill="#8E979D"/>
      <path d="M800 252 L858 300 L916 252" stroke="#8E979D" stroke-width="3" fill="none"/><rect x="796" y="298" width="124" height="58" rx="6" fill="#E9E1CF"/><rect x="796" y="298" width="124" height="10" rx="4" fill="#D8CDB6"/>
      <path d="M744 244 Q744 272 760 280 Q776 272 776 244Z" fill="#D9B45E"/><circle cx="760" cy="284" r="5" fill="#B98A34"/>
      <rect x="72" y="240" width="604" height="22" rx="10" fill="#E2D3B5"/><rect x="72" y="256" width="604" height="6" fill="rgba(0,0,0,.08)"/>
      <path d="M70 252 Q380 286 690 252" stroke="#3A3F44" stroke-width="2.5" fill="none"/>${bulbs}
      <rect x="36" y="1030" width="1008" height="50" fill="#1E5E40"/><rect x="36" y="1030" width="1008" height="8" fill="#2E7D57"/>
      <rect x="-700" y="1030" width="736" height="50" fill="#CDB994"/><rect x="1044" y="1030" width="736" height="50" fill="#CDB994"/>
      <g transform="translate(82 922)"><path d="M0 60 L10 120 L70 120 L80 60Z" fill="#C8423B"/><rect x="-6" y="52" width="92" height="16" rx="6" fill="#A8352F"/><path d="M40 56 Q6 20 14 -26 Q34 6 40 56 Q46 -2 66 -40 Q74 14 40 56 Q76 10 96 4 Q84 44 40 56Z" fill="#2E7D57"/><path d="M40 56 Q30 20 40 -10 Q50 20 40 56Z" fill="#3F8C5A"/></g>`);
    // inside, between the glass and the chair (D 1.35): pendant lamps, the second (empty) chair, the coat rack
    const props = scr(1.35, -600, -1200, 2280, 3600, `
      ${[250, 830].map((x) => `<rect x="${x - 3}" y="-1200" width="6" height="1250" fill="#3A3F44"/><path d="M${x - 70} 120 Q${x - 66} 46 ${x} 44 Q${x + 66} 46 ${x + 70} 120Z" fill="#1E5E40"/><rect x="${x - 74}" y="114" width="148" height="14" rx="7" fill="#17492F"/><ellipse cx="${x}" cy="128" rx="40" ry="10" fill="#F3E6C4"/>`).join("")}
      <g transform="translate(-30 ${(ySc(1.35) - 420 * 0.78).toFixed(1)}) scale(0.78)"><rect x="75" y="0" width="230" height="200" rx="34" fill="#2A3036"/><rect x="18" y="122" width="62" height="26" rx="13" fill="#343B42"/><rect x="300" y="122" width="62" height="26" rx="13" fill="#343B42"/><rect x="30" y="186" width="320" height="56" rx="24" fill="#343B42"/><rect x="170" y="240" width="40" height="150" fill="#8E979D"/><ellipse cx="190" cy="420" rx="150" ry="20" fill="#8E979D"/><ellipse cx="190" cy="414" rx="150" ry="16" fill="#A5ADB3"/><path d="M110 120 Q190 96 270 120" stroke="#F3ECDD" stroke-width="10" fill="none" opacity=".8"/></g>
      <g transform="translate(1010 ${(ySc(1.35) - 866).toFixed(1)})"><rect x="34" y="0" width="14" height="860" rx="6" fill="#6B4527"/><ellipse cx="41" cy="866" rx="70" ry="14" fill="#5A3A22"/><path d="M41 30 L-10 70 M41 30 L92 70" stroke="#6B4527" stroke-width="10" stroke-linecap="round"/>
        <path d="M-40 70 Q-48 60 -10 64 Q10 66 14 90 L20 300 Q-10 312 -44 300Z" fill="#C8423B"/><path d="M-40 120 H18 M-40 170 H18 M-40 220 H18" stroke="rgba(0,0,0,.16)" stroke-width="5"/>
        <path d="M76 66 Q96 62 104 80 L98 230 L82 230Z" fill="#E2A93B"/><path d="M88 80 L84 260 L94 262 L98 84Z" fill="#2E7D57"/></g>`);
    // a trolley of tools by the chair (D 1.0, left)
    const trolley = scr(1.0, 120, 1150, 230, 450, `<g transform="translate(0 ${(ySc(1.0) - 1568).toFixed(1)})"><rect x="140" y="1290" width="190" height="16" rx="6" fill="#8E979D"/><rect x="140" y="1410" width="190" height="14" rx="6" fill="#8E979D"/><rect x="146" y="1300" width="10" height="250" fill="#6F777D"/><rect x="314" y="1300" width="10" height="250" fill="#6F777D"/>
      <circle cx="151" cy="1556" r="12" fill="#2B2F36"/><circle cx="319" cy="1556" r="12" fill="#2B2F36"/>
      <rect x="160" y="1238" width="26" height="54" rx="8" fill="#2E7D57"/><rect x="166" y="1226" width="14" height="14" rx="4" fill="#1E5E40"/><rect x="200" y="1258" width="44" height="34" rx="10" fill="#3A3F44"/><rect x="254" y="1270" width="62" height="20" rx="8" fill="#F3ECDD"/><rect x="170" y="1382" width="140" height="28" rx="8" fill="#C8423B"/><rect x="170" y="1382" width="140" height="8" rx="4" fill="rgba(255,255,255,.2)"/></g>`);
    /* v2: a barber chair at human scale (v1's was ~3 shoulders wide and he stood in front of it under the cape): he SITS —
       hips on the seat (y 1560), the cape over him, shins + shoes on the footrest; the chair back shows beside his shoulders */
    const ES = 1.2, SEAT = 1560, ETOP = SEAT - 300 * ES, EF = ETOP + 432 * ES;
    const chair = box(540 - 190, 1370, 380, 440, S0.svg(380, 440, "0 0 380 440", `<rect x="75" y="0" width="230" height="200" rx="34" fill="#1E2328"/><rect x="90" y="12" width="200" height="22" rx="11" fill="rgba(255,255,255,.07)"/>
      <rect x="18" y="122" width="62" height="26" rx="13" fill="#2A3036"/><rect x="300" y="122" width="62" height="26" rx="13" fill="#2A3036"/><rect x="38" y="146" width="12" height="60" fill="#8E979D"/><rect x="330" y="146" width="12" height="60" fill="#8E979D"/>
      <rect x="30" y="186" width="320" height="56" rx="24" fill="#2A3036"/><rect x="30" y="186" width="320" height="14" rx="7" fill="rgba(255,255,255,.06)"/>
      <rect x="170" y="240" width="40" height="150" fill="#8E979D"/><rect x="170" y="240" width="12" height="150" fill="rgba(255,255,255,.18)"/>
      <rect x="110" y="380" width="160" height="12" rx="6" fill="#B7BEC4"/><ellipse cx="196" cy="428" rx="172" ry="17" fill="rgba(70,45,25,.28)"/><ellipse cx="190" cy="420" rx="150" ry="20" fill="#8E979D"/><ellipse cx="190" cy="414" rx="150" ry="16" fill="#A5ADB3"/>`), { z: 3 });
    const shins = box(540 - 80 * ES, SEAT + 80, 160 * ES, 120, S0.svg(160 * ES, 120, `0 0 160 ${120 / ES}`, `<rect x="54" y="0" width="24" height="88" rx="10" fill="#2B2F36"/><rect x="82" y="0" width="24" height="88" rx="10" fill="#2B2F36"/>
      <ellipse cx="62" cy="90" rx="19" ry="8" fill="#1c1c1c"/><ellipse cx="98" cy="90" rx="19" ry="8" fill="#1c1c1c"/>`), { z: 4 });
    const emir = fig("iE", Object.assign({}, LOOK.emirW, { top: undefined, scarf: undefined, shirt: "#24345A" }), 540, EF, ES, { z: 4 });
    const cape = `<div class="pp" id="iCape" style="left:${540 - 80 * ES}px;top:${EF - 432 * ES}px;width:${160 * ES}px;height:${440 * ES}px;z-index:5">${World.cape("iCapeP").replace('style="width:160px;height:440px"', `style="width:160px;height:440px;transform:scale(${ES});transform-origin:0 0"`)}</div>`;
    // v5: Leo stands BEHIND the chair, so he gets the layer where his feet meet the floor (on D 1.0 he slid over the boards)
    const LEO_SX = 540 + kR(1) * (770 - 540 - RI.x), LEO_SY = ySeen(1.0, 1600), LEO_D = +(FK / (LEO_SY - FH)).toFixed(3);
    const leo = figAt(LEO_D, "iLeo", Object.assign({}, LOOK.leo, { clipper: true }), LEO_SX, LEO_SY, 1.3 * kR(1), { flip: true });
    const bits = Array.from({ length: 10 }, (_, k) => `<div class="pp hb" id="ihb${k}" style="left:${480 + (k * 37) % 130}px;top:${ETOP + 40 + (k * 23) % 40}px;width:${12 + (k % 3) * 4}px;height:${7 + (k % 2) * 3}px;border-radius:50%;background:#2a1d15;opacity:0;z-index:6"></div>`).join("");
    const mirror = box(-200, -200, 1480, 2320, S0.svg(1480, 2320, "0 0 1480 2320", `<path fill-rule="evenodd" d="M0 0 H1480 V2320 H0Z M260 260 H1220 V2060 H260Z" fill="#D9B45E"/><path fill-rule="evenodd" d="M236 236 H1244 V2084 H236Z M260 260 H1220 V2060 H260Z" fill="#B98A34"/>`)) +
      box(160, 1800, 760, 260, S0.svg(760, 260, "0 0 760 260", `<rect x="0" y="40" width="760" height="220" rx="16" fill="#8A5A3B"/><rect x="0" y="40" width="760" height="24" rx="10" fill="#A8704A"/>
      <rect x="60" y="-40" width="50" height="90" rx="10" fill="#2E7D57"/><rect x="70" y="-58" width="30" height="22" rx="6" fill="#1E5E40"/><rect x="140" y="-10" width="70" height="60" rx="12" fill="#C8423B"/><rect x="560" y="-30" width="44" height="80" rx="8" fill="#F3ECDD"/><rect x="640" y="0" width="80" height="50" rx="10" fill="#3A3F44"/>`));
    const Is = P.scene("I", [
      { D: 6, html: outside },
      { D: 2.1, html: faces + P.snowLayer("s1", 61, 3, 90, 0.85) },
      { D: 1.8, html: frame },
      ...floorRows.filter((r) => r.D >= 1.35),
      { D: 1.35, html: props },
      ...floorRows.filter((r) => r.D < 1.35 && r.D > LEO_D),
      { D: LEO_D, html: leo },
      ...floorRows.filter((r) => r.D <= LEO_D && r.D >= 1.0),
      { D: 1.0, html: trolley + chair + emir + shins + cape + bits },
      ...floorRows.filter((r) => r.D < 1.0),
      { D: 0.6, html: mirror },
    ], 7);
    const cam = P.path([
      // v2: tilted down onto the chair (v = an even shift, no parallax jump): the people fill the frame, not the window
      [I0, { x: 40, y: -30, z: 0.13, u: 0, v: 450, r: 0.6 }],
      [c.cutDone, { x: 0, y: -40, z: 0.2, v: 480, r: 0 }, "sine.inOut"],
      [c.cutDone + 0.5, { x: -10, y: -50, z: 0.27, v: 520 }, "power2.out"],
      [I1, { x: -20, y: -60, z: 0.31, v: 540 }],
    ]);
    P.shoot(Is, I0, I1, cam);
    tl.fromTo(Is.el, { opacity: 0 }, { opacity: 1, duration: 0.12, ...IR }, I0);
    P.fall(Is, I0, I1);
    flash(c.chairIn, 0.6, 0.22);
    gsap.set(q("iE", "armsDown"), { opacity: 0 }); gsap.set(q("iE", "legs"), { opacity: 0 });
    moodNow("iE", "smile"); moodNow("iLeo", "smile");
    // the faces pressed to the glass: they lean in, noses squashed (scaleX on the head)
    // v3: the queue at the glass, full figures: two cup their hands on the pane, one films him, the others stare; breath fog pulses
    QX.forEach((sx, k) => {
      const id = `if${k}`;
      moodNow(id, ["shock", "bored", "smile", "shock", "bored", "angry"][k]);
      if (k === 0 || k === 3) { gsap.set(q(id, "armL"), { rotation: 166, svgOrigin: "28 198" }); gsap.set(q(id, "armR"), { rotation: -166, svgOrigin: "132 198" }); }
      if (k === 2) { gsap.set(q(id, "armsDown"), { opacity: 0 }); gsap.set(q(id, "armsPhone"), { opacity: 1 }); gsap.set(q(id, "pglow"), { opacity: 0.85 }); }
      if (k === 4) { gsap.set(q(id, "armL"), { opacity: 0 }); gsap.set(q(id, "chinP"), { opacity: 1 }); }
      breathe(id, I0, I1, 0.8, k + 2);
      tl.fromTo(q(id, "head"), { scaleX: 1, scaleY: 1 }, { scaleX: 1.06, scaleY: 0.97, duration: 0.42, yoyo: true, repeat: 3, ease: "sine.inOut", svgOrigin: "80 170", ...IR }, I0 + k * 0.11);
      tl.fromTo(`#ifog${k}`, { opacity: 0.3, scale: 0.8 }, { opacity: 1, scale: 1.12, duration: 0.5, yoyo: true, repeat: 3, ease: "sine.inOut", transformOrigin: "50% 50%", ...IR }, I0 + k * 0.17);
    });
    // Leo cuts: the clipper arm up the side, strokes; hair bits fall on the cape
    tl.fromTo(q("iLeo", "armR"), { rotation: 0 }, { rotation: -150, duration: 0.25, ease: "power2.out", svgOrigin: "132 198", ...IR }, I0 + 0.05);
    tl.to(q("iLeo", "armR"), { rotation: -132, duration: 0.14, yoyo: true, repeat: Math.floor((c.cutDone - I0 - 0.3) / 0.14), ease: "sine.inOut", svgOrigin: "132 198" }, I0 + 0.3);
    tl.to(q("iLeo", "armR"), { rotation: 0, duration: 0.3, svgOrigin: "132 198" }, c.cutDone + 0.05);
    tl.fromTo(q("iLeo", "armL"), { rotation: 0 }, { rotation: 70, duration: 0.3, svgOrigin: "28 198", ...IR }, I0 + 0.05);
    tl.to(q("iLeo", "armL"), { rotation: 0, duration: 0.3, svgOrigin: "28 198" }, c.cutDone + 0.05);
    for (let k = 0; k < 10; k++) { const t = I0 + 0.25 + k * 0.085; tl.fromTo(`#ihb${k}`, { opacity: 1, y: 0, rotation: 0 }, { opacity: 0, y: 360 + (k % 3) * 50, rotation: 120, duration: 0.55, ease: "power1.in", ...IR }, t); }
    tl.fromTo(q("iE", "head"), { rotation: 0 }, { rotation: -4, duration: 0.3, yoyo: true, repeat: 2, ease: "sine.inOut", svgOrigin: "80 170", ...IR }, I0 + 0.2);
    // "izašao" → flash → the fresh fade + his grin (mouth closed: he is the narrator)
    flash(c.cutDone, 0.8, 0.3);
    {
      const hairEl = document.querySelector("#iE .head");
      const fresh = document.createElementNS("http://www.w3.org/2000/svg", "g");
      fresh.setAttribute("class", "freshH"); fresh.setAttribute("opacity", "0");
      fresh.innerHTML = `<path d="M24 100 Q24 52 80 48 Q136 52 136 100 Q128 74 80 70 Q32 74 24 100Z" fill="#2a1d15" opacity=".55"/><g fill="#2a1d15">${[[46, 60, 15], [64, 50, 16], [82, 46, 17], [100, 50, 16], [116, 60, 14], [56, 62, 12], [92, 60, 13], [76, 58, 12]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`;
      const curly = hairEl.querySelector("g[fill='#2a1d15']");
      if (curly) { curly.setAttribute("class", "curlyH"); curly.after(fresh); }
    }
    tl.set("#iE .curlyH", { opacity: 1 }, I0); tl.set("#iE .curlyH", { opacity: 0 }, c.cutDone + 0.04);
    tl.set("#iE .freshH", { opacity: 0 }, I0); tl.set("#iE .freshH", { opacity: 1 }, c.cutDone + 0.04);
    mood("iE", "grin", c.cutDone + 0.04); mood("iLeo", "grin", c.cutDone + 0.2);
    tl.fromTo(q("iE", "head"), { y: 0 }, { y: -8, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.out", ...IR }, c.cutDone + 0.1);
    blink("iE", [c.cutDone + 0.7]);
  }

  /* =========================================================================================================
     11. DINNER 2 (dinner2 → pair): fireworks in the window; Mama: "E, sad ličiš na čovjeka!" (her mouth), she pinches his
         cheek on "sad", lets go; they huddle for the photo, her hand on his shoulder; the shutter: this year's print lands
         on last year's caveman print.
     ========================================================================================================= */
  const D2a = c.dinner2 - 0.02, D2b = c.night + 0.25;
  const DC2 = { x: 0, y: 60, z: 0.5, u: 0, v: -200, r: 0 };
  {
    const D = P.scene("D2", dinnerLayers("d2", 2), 8);
    const wrap = document.createElement("div"); wrap.id = "D2wrap"; wrap.className = "scn"; wrap.style.zIndex = 9; D.el.parentNode.insertBefore(wrap, D.el); wrap.appendChild(D.el);
    const card = document.createElement("div"); card.className = "print"; card.id = "D2card"; wrap.insertBefore(card, D.el);
    // last year's print, lying on the table cloth (revealed when this year's frame shrinks to a print)
    const old = document.createElement("div"); old.id = "PR"; old.className = "scn"; old.style.zIndex = 8; old.style.background = "#B23A34";
    old.innerHTML = `<div class="pp" style="left:-200px;top:-200px;width:1480px;height:2320px;opacity:.35;background-image:repeating-linear-gradient(45deg, rgba(255,255,255,.08) 0 18px, transparent 18px 46px)"></div>
      <div class="print" id="PRold" style="left:${540 - 300}px;top:${960 - 340}px;width:540px;height:660px;transform:rotate(6deg)"><div class="ph" style="left:24px;top:24px;width:492px;height:615px"><div style="position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:0 0;transform:scale(${492 / 900}) translate(-90px,-420px)">${staticHtml(dinnerLayers("pc2", 1), DC1)}</div></div><div class="dt" style="bottom:4px;right:18px;font-size:22px">${Z.chat.photoDate}</div></div>`;
    $("#stage").insertBefore(old, wrap);
    gsap.set("#pc2TW", { x: 30, rotation: 4, transformOrigin: "50% 100%" }); gsap.set("#pc2MW", { x: -30, rotation: -4, transformOrigin: "50% 100%" });
    moodNow("pc2T", "grin"); moodNow("pc2M", "grin"); moodNow("pc2E", "smile");
    gsap.set(old, { autoAlpha: 0 });
    const cam = P.path([
      [D2a, { x: -40, y: 50, z: 0.42, u: 0, v: -200, r: 0.6 }],
      [c.pinch, { x: 60, y: 55, z: 0.54, r: 0 }, "power2.out"],
      [c.snap2, DC2, "sine.inOut"],
    ]);
    P.shoot(D, D2a, c.snap2, cam, { keepVis: true });
    tl.set(wrap, { autoAlpha: 1 }, D2a); tl.set(D.el, { autoAlpha: 1 }, D2a); tl.set(wrap, { autoAlpha: 0 }, D2b);
    tl.fromTo(wrap, { opacity: 0 }, { opacity: 1, duration: 0.12, ...IR }, D2a);
    ["d2T", "d2E", "d2M"].forEach((id, i) => breathe(id, D2a, c.snap2, 1, i + 1));
    moodNow("d2E", "grin"); moodNow("d2T", "grin"); moodNow("d2M", "smile");
    mood("d2E", "grin", D2a); mood("d2T", "grin", D2a);
    talk("d2M", "v13", "happy");
    // the fireworks in the window
    const fwHost = $("#d2Fw");
    fwHost.innerHTML = [[110, 140, 90, "#D9363E"], [300, 110, 110, "#E8B84A"], [210, 300, 80, "#2E9E5B"], [360, 300, 70, "#F3ECDD"], [90, 360, 70, "#E8B84A"]].map(([x, y, r, col], k) => S0.burst(`d2fw${k}`, x, y, r, col)).join("");
    [0, 1, 2, 3, 4].forEach((k) => { const t0 = D2a + 0.1 + k * 0.42, rep = Math.floor((c.snap2 - t0) / 1.4); tl.fromTo(`#d2fw${k}`, { opacity: 1, scale: 0.2 }, { opacity: 0, scale: 1.15, duration: 1.0, ease: "power2.out", repeat: Math.max(0, rep), repeatDelay: 0.4, ...IR }, t0); });
    [0, 1].forEach((k) => tl.fromTo(`#d2Fl${k}`, { scaleY: 1, scaleX: 1 }, { scaleY: 0.86, scaleX: 1.08, duration: 0.23 + k * 0.05, yoyo: true, repeat: Math.floor((c.snap2 - D2a) / 0.25), ease: "sine.inOut", ...IR }, D2a));
    // the pinch on "sad": she leans in (75 px), her left hand reaches his cheek (arm 129°), a little squeeze, lets go
    tl.to("#d2MW", { x: -75, duration: 0.25, ease: "power2.out" }, c.pinch - 0.22);
    tl.fromTo(q("d2M", "armL"), { rotation: 0 }, { rotation: 129, duration: 0.22, ease: "power2.out", svgOrigin: "28 198", ...IR }, c.pinch - 0.12);
    tl.to(q("d2E", "head"), { rotation: -5, duration: 0.12, yoyo: true, repeat: 3, ease: "sine.inOut", svgOrigin: "80 170" }, c.pinch + 0.1);
    tl.to(q("d2M", "armL"), { rotation: 122, duration: 0.12, yoyo: true, repeat: 3, ease: "sine.inOut", svgOrigin: "28 198" }, c.pinch + 0.1);
    tl.to(q("d2M", "armL"), { rotation: 0, duration: 0.25, ease: "power2.inOut", svgOrigin: "28 198" }, c.pinch + 0.62);
    // the huddle: Tata and Mama squeeze in; her hand rests on his upper arm (40°)
    tl.to("#d2TW", { x: 30, rotation: 4, duration: 0.35, ease: "power2.out", transformOrigin: "50% 100%" }, c.snap2 - 0.55);
    tl.to("#d2MW", { x: -55, rotation: -4, duration: 0.35, ease: "power2.out", transformOrigin: "50% 100%" }, c.snap2 - 0.55);
    tl.to(q("d2M", "armL"), { rotation: 40, duration: 0.3, ease: "power2.out", svgOrigin: "28 198" }, c.snap2 - 0.45);
    mood("d2M", "grin", c.snap2 - 0.3);
    // the shutter: the frame becomes this year's print and drops onto last year's
    flash(c.snap2, 0.95, 0.35);
    const CR = { x: 90, y: 420, w: 900, h: 1125 };
    gsap.set(card, { left: CR.x - 36, top: CR.y - 36, width: CR.w + 72, height: CR.h + 200, opacity: 0 });
    tl.set(D.el, { clipPath: "inset(0px 0px 0px 0px)" }, D2a);
    tl.fromTo(D.el, { clipPath: "inset(0px 0px 0px 0px)" }, { clipPath: `inset(${CR.y}px ${1080 - CR.x - CR.w}px ${1920 - CR.y - CR.h}px ${CR.x}px)`, duration: 0.25, ease: "power2.out", ...IR }, c.snap2 + 0.05);
    tl.fromTo(card, { opacity: 0 }, { opacity: 1, duration: 0.2, ...IR }, c.snap2 + 0.05);
    tl.set(old, { autoAlpha: 1 }, c.snap2 + 0.3);
    tl.fromTo(wrap, { scale: 1, rotation: 0, x: 0, y: 0 }, { scale: 0.6, rotation: -5, x: -30, y: -60, duration: c.pair - c.snap2 - 0.1, ease: "power2.inOut", transformOrigin: "540px 980px", ...IR }, c.snap2 + 0.1);
    tl.to(wrap, { scale: 0.56, y: -40, duration: 0.18, ease: "power2.in" }, c.pair - 0.05);
    tl.fromTo("#PRold", { x: 0, y: 0 }, { x: 40, y: 30, duration: 0.2, ease: "power2.out", ...IR }, c.pair + 0.08);
    tl.fromTo([wrap, old], { y: (i) => (i ? 0 : -40) }, { y: (i) => (i ? -14 : -54), duration: c.night - c.pair + 0.25, ease: "sine.inOut", ...IR }, c.pair + 0.13);
    tl.set(old, { autoAlpha: 0 }, D2b);
  }

  /* =========================================================================================================
     12. THE NIGHT (night → end): midnight, fireworks over LEO'S BARBERSHOP — and the queue is still standing in the snow
         (readable, not tiny). The camera cranes up slowly; then the Chairo mark, all at once.
     ========================================================================================================= */
  {
    const N0 = c.night - 0.02, N1 = TOTAL;
    /* v3 (owner: "the people in the row at the end don't make sense — you fixed the waiting"): NO queue any more. Midnight,
       fireworks over LEO'S; the pavement is empty — fresh snow, footprints to the door, a snowman with a red scarf. Leo locks up
       (the card flips to ZATVORENO with nobody left outside: the lock from last year, now happy), turns and waves. */
    const snowman = `<div class="pp" style="left:400px;top:1172px;width:250px;height:340px">${S0.svg(250, 340, "0 0 250 340", `
      <ellipse cx="125" cy="330" rx="96" ry="12" fill="rgba(20,30,50,.25)"/>
      <circle cx="125" cy="250" r="82" fill="#E4EBF2"/><circle cx="125" cy="138" r="60" fill="#E9EFF5"/><circle cx="125" cy="56" r="44" fill="#EEF3F8"/>
      <path d="M152 240 A82 82 0 0 1 60 318" stroke="rgba(60,80,110,.12)" stroke-width="14" fill="none"/>
      <path d="M70 140 L4 96 M20 106 L8 84 M180 140 L246 104 M230 112 L240 90" stroke="#6B4527" stroke-width="7" stroke-linecap="round"/>
      <path d="M78 92 Q125 112 172 92 L170 108 Q125 128 80 108Z" fill="#C8423B"/><path d="M146 104 L156 156 L140 158 L134 108Z" fill="#C8423B"/>
      <path d="M84 30 Q86 -6 125 -8 Q164 -6 166 30Z" fill="#2E7D57"/><rect x="78" y="24" width="94" height="14" rx="7" fill="#1E5E40"/><circle cx="125" cy="-10" r="11" fill="#F3ECDD"/>
      <circle cx="110" cy="50" r="5" fill="#2B2F36"/><circle cx="140" cy="50" r="5" fill="#2B2F36"/><path d="M124 60 L152 66 L124 70Z" fill="#E2853B"/>
      ${[0, 1, 2, 3, 4].map((k) => `<circle cx="${106 + k * 9.5}" cy="${78 + Math.sin(k / 4 * Math.PI) * 5}" r="3" fill="#2B2F36"/>`).join("")}
      ${[120, 150, 180].map((y) => `<circle cx="125" cy="${y}" r="6" fill="#2B2F36"/>`).join("")}`)}</div>`;
    const steps = Array.from({ length: 9 }, (_, k) => `<ellipse class="pp" cx="0" cy="0" style="position:absolute;left:${-260 + k * 118}px;top:${1528 + (k % 2) * 16}px;width:26px;height:12px;border-radius:50%;background:rgba(60,80,110,.18)"></ellipse>`).join("");
    const leoN = fig("nLeo", Object.assign({}, LOOK.leo, { scarf: "#C8423B" }), 850, 1500, 1.0);
    const Ns = P.scene("N", streetLayers("n", { night: true, seed: 51 }, steps + snowman + leoN, ""), 10);
    const cam = P.path([
      // v2: close and low (v1: a tiny huddle at the left edge over a third of empty snow): the queue stands big next to the
      // lit door; the end crane is gentle so they stay in frame under the mark
      [N0, { x: 215, y: -40, z: 0.21, r: 0 }],
      [c.endCard, { x: 220, y: -80, z: 0.24 }, "sine.inOut"],
      [N1, { x: 225, y: -140, z: 0.27 }, "sine.inOut"],
    ]);
    P.shoot(Ns, N0, N1 + 0.05, cam);
    P.fall(Ns, N0, N1);
    tl.fromTo(Ns.el, { opacity: 0 }, { opacity: 1, duration: 0.15, ...IR }, N0);
    // Leo locks up: the key turns, the card flips to ZATVORENO, then he turns to us and waves (happy); he glances up at the sky
    breathe("nLeo", N0, N1, 0.8, 1); moodNow("nLeo", "smile");
    tl.fromTo("#nSKey", { opacity: 0, rotation: 0 }, { opacity: 1, rotation: 90, duration: 0.2, ease: "power2.inOut", ...IR }, N0 + 0.15);
    tl.fromTo("#nSDoorSign", { scaleY: 1 }, { scaleY: 0.05, duration: 0.08, ease: "power2.in", ...IR }, N0 + 0.4);
    tl.set("#nSOpen", { opacity: 0 }, N0 + 0.48); tl.set("#nSShut", { opacity: 1 }, N0 + 0.48);
    tl.fromTo("#nSDoorSign", { scaleY: 0.05 }, { scaleY: 1, duration: 0.3, ease: "back.out(3)", ...IR }, N0 + 0.48);
    mood("nLeo", "happy", N0 + 0.6);
    tl.fromTo(q("nLeo", "armR"), { rotation: 0 }, { rotation: -120, duration: 0.25, ease: "back.out(1.6)", svgOrigin: "132 198", ...IR }, N0 + 0.7);
    tl.to(q("nLeo", "armR"), { rotation: -95, duration: 0.2, yoyo: true, repeat: 5, ease: "sine.inOut", svgOrigin: "132 198" }, N0 + 0.95);
    tl.fromTo(q("nLeo", "head"), { rotation: 0 }, { rotation: -7, duration: 0.5, yoyo: true, repeat: 3, ease: "sine.inOut", svgOrigin: "80 170", ...IR }, N0 + 0.7);

    $("#nFw").innerHTML = [[200, 260, 150, "#D9363E"], [560, 190, 190, "#E8B84A"], [880, 300, 140, "#2E9E5B"], [380, 420, 120, "#F3ECDD"], [760, 470, 130, "#D9363E"]].map(([x, y, r, col], k) => S0.burst(`nfw${k}`, x, y, r, col)).join("");
    [0, 1, 2, 3, 4].forEach((k) => { const t0 = N0 + k * 0.33, rep = Math.floor((N1 - t0) / 1.5); tl.fromTo(`#nfw${k}`, { opacity: 1, scale: 0.2 }, { opacity: 0, scale: 1.2, duration: 1.1, ease: "power2.out", repeat: Math.max(0, rep), repeatDelay: 0.4, ...IR }, t0); });
    tl.fromTo("#nSPole", { y: 0 }, { y: -120, duration: N1 - N0, ease: "none", ...IR }, N0);
    // the brand: the mark + the word, together (one shared rise)
    $("#endIc").innerHTML = ChairoCTA.chairSvg(150, "#F2EFE6", 48);
    tl.fromTo("#endT", { opacity: 0 }, { opacity: 1, duration: 0.3, ...IR }, c.endCard);
    tl.fromTo("#end", { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out", ...IR }, c.endCard);
    tl.fromTo("#end", { y: 0 }, { y: -14, duration: N1 - c.endCard - 0.35, ease: "sine.inOut", ...IR }, c.endCard + 0.35);
  }

  // render the state at 0 once (a seek to 0 on a fresh paused timeline draws nothing)
  tl.seek(0.001, false); tl.seek(0, false);

  window.__timelines = window.__timelines || {};
  window.__timelines.main = tl;
})();
