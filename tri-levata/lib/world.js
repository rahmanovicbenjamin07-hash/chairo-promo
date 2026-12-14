/* lib/world.js — "Tri levata u 19:55": the drawn 2D world of ja-sam-prvi (lib/world2d.js engine: flat matte layers at depths, one
   multiplane camera, motion blur on whips; lib/people2d.js figures), with this film's three sets:
     SHOP   Leo's at night (19:55 → 20:00): window with the cura's car + headlights, chair + mirror, the wall clock, the glass door
            with the shop's own sticker (ZAKAŽI ONLINE + QR + chairo.app/book/LEO), the light switch, the bench, the price board.
            The FANTASY is the same set (tint + HUD + speed lines in lib/film.js); the snap is a hard cut back to it.
     STREET 20:00 outside: the shop front (ZATVORENO), the car at the kerb, the cura.
     SHOPD  the same shop next morning, daylight, the clock at 09:00, the three on the bench.
   Seek-safe: renderAt(t) is a pure function of t, driven by a proxy tween on the one "main" timeline (+ hf-seek). */
(function () {
  const Z = window.Z, T = Z.T, c = T.cues, DUR = T.total, LINES = T.lines;
  const $ = (s) => document.querySelector(s);
  const lerp = (a, b, p) => a + (b - a) * p;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const sm = (a, b, t) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
  const e3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const E = (a, b, t, f = e3) => f(clamp((t - a) / (b - a)));
  const f1 = (v) => Math.round(v * 10) / 10;
  const S = P2.SKIN;
  const GY = 600;

  /* ================= drawing helpers (ja-sam-prvi) ================= */
  const svgAt = (x0, y0, w, h, body, cls = "") => `<svg class="lsvg ${cls}" style="left:${x0}px;top:${y0}px" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rect = (x, y, w, h, f, rx = 0, ex = "") => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${ex}/>`;
  const circ = (x, y, r, f, ex = "") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${ex}/>`;
  const txt = (x, y, s, f, str, ex = "") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle" ${ex}>${str}</text>`;
  function floorWood(x0, x1, y0, y1, cw = 80, ph = 40) {
    const tones = ["#D2A673", "#C4955F", "#DDB485"], d = ["", "", ""], sl = cw * 0.5;
    for (let j = 0, x = x0; x < x1; j++, x += cw) { const up = j % 2 ? 1 : -1;
      for (let r = -1, y = y0 - ph; y < y1; r++, y += ph) { const yA = y + (up > 0 ? 0 : sl), yB = y + (up > 0 ? sl : 0), k = ((j * 2 + r * 3) % 3 + 3) % 3;
        d[k] += `M${x} ${yA}L${x + cw} ${yB}L${x + cw} ${yB + ph}L${x} ${yA + ph}Z`; } }
    let out = `<svg x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" overflow="hidden">` + rect(x0, y0, x1 - x0, y1 - y0, "#B98A58");
    d.forEach((p, k) => (out += `<path d="${p}" fill="${tones[k]}" stroke="#A97A4C" stroke-width="2.5" stroke-linejoin="round"/>`));
    return out + `</svg>` + rect(x0, y0, x1 - x0, 14, "#6B4527") + rect(x0, y0 + 14, x1 - x0, 6, "rgba(0,0,0,.10)");
  }

  /* ================= the people ================= */
  const LOOK = {
    leo: { shirt: "#F4F4F0", top: "shirt", hair: "buzz", hairC: "#1a1310", beard: true, beardC: "#1a1310", apron: "#1E6B47", skin: S.b, pants: "#2B2B33", browC: "#1a1310" },
    leoClip: { shirt: "#F4F4F0", top: "shirt", hair: "buzz", hairC: "#1a1310", beard: true, beardC: "#1a1310", apron: "#1E6B47", skin: S.b, pants: "#2B2B33", browC: "#1a1310", clipper: true },
    /* v09: the jacket on (same Leo, the apron off) */
    leoJ: { shirt: "#3A3F4A", top: "coat", acc2: "#E9E4D8", hair: "buzz", hairC: "#1a1310", beard: true, beardC: "#1a1310", skin: S.b, pants: "#2B2B33", browC: "#1a1310" },
    client: { shirt: "#3F6FB0", top: "tee", hair: "fade", hairC: "#2a1a12", skin: S.c, pants: "#2B3A55", browC: "#2a1a12" },
    /* Levat 1 "Glavni": a navy tracksuit, the cap backwards, chewing gum, the phone in his hand; overgrown hair */
    l1: { shirt: "#24308A", top: "sweater", acc2: "#F2EFE6", hair: "long", hairC: "#2a1d15", skin: S.b, pants: "#24308A", boot: "#F2EFE6", browC: "#2a1d15" },
    /* Levat 2: a black puffer, a gold chain; overgrown curls */
    l2: { shirt: "#1E1E22", top: "puffer", acc2: "#3a3a40", hair: "curly", hairC: "#1b1512", skin: S.c, pants: "#3a3f4a", boot: "#1b1b1b", browC: "#1b1512" },
    /* Levat 3: the quiet one, an olive hoodie (hood up); overgrown hair; the fade after the fantasy */
    l3: { shirt: "#5F6B4A", top: "sweater", acc2: "#4E5A3C", hair: "long", hairC: "#4a3020", skin: S.a, pants: "#2B2B33", boot: "#3a2a20", browC: "#4a3020" },
  };
  LOOK.l3f = Object.assign({}, LOOK.l3, { hair: "fade" });
  const addSvg = (html, body) => html.replace(/<\/div>$/, `<svg width="160" height="440" viewBox="0 0 160 440" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg">${body}</svg></div>`);
  const CAP = `<g class="o-cap"><path d="M26 90 Q24 34 80 32 Q136 34 134 90Z" fill="#C8343B"/><path d="M28 84 Q6 84 -16 96 L-12 106 Q10 96 32 96Z" fill="#8E2329"/><rect x="24" y="82" width="112" height="12" rx="6" fill="#A82B32"/><circle cx="80" cy="30" r="7" fill="#8E2329"/></g>`;
  const STRIPE = (sk) => `<g class="o-stripe" opacity="0"><rect x="72" y="40" width="16" height="48" rx="7" fill="${sk}"/></g>`;
  const HOOD = `<g class="o-hood"><path fill-rule="evenodd" fill="#5F6B4A" d="M6 124 Q2 16 80 14 Q158 16 154 124 L150 196 Q80 214 10 196Z M80 54 Q36 56 34 112 Q38 166 80 170 Q122 166 126 112 Q124 56 80 54Z"/><path d="M34 112 Q38 166 80 170 Q122 166 126 112" fill="none" stroke="#4E5A3C" stroke-width="6"/><path d="M62 172 L58 214 M98 172 L102 214" stroke="#F2EFE6" stroke-width="4" stroke-linecap="round"/></g>`;
  const CHAIN = `<g class="o-chain"><path d="M54 196 Q80 240 106 196" stroke="#E7C266" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="80" cy="226" r="9" fill="#E7C266"/></g>`;
  const GUM = `<g class="o-gum" opacity="0"><circle cx="80" cy="146" r="14" fill="#FF8FB8"/><circle cx="76" cy="142" r="4" fill="#FFC2D8"/></g>`;
  const WRAP = `<g class="o-wrap" opacity="0"><path d="M18 176 Q80 150 142 176 L150 420 Q80 440 10 420Z" fill="#141414"/><path d="M14 230 Q80 260 146 220 M12 300 Q80 330 148 290 M12 370 Q80 396 150 360" stroke="#2c2c2c" stroke-width="8" fill="none"/></g>`;
  const STARS = `<g class="o-stars" opacity="0">${[0, 1, 2].map((k) => `<g class="o-st${k}"><path d="M0 -16 L5 -5 L16 -4 L8 4 L10 16 L0 10 L-10 16 L-8 4 L-16 -4 L-5 -5Z" fill="#F7D25A" stroke="#141414" stroke-width="3"/></g>`).join("")}</g>`;
  const BIRDS = `<g class="o-birds" opacity="0">${[0, 1, 2].map((k) => `<g class="o-bd${k}"><ellipse cx="0" cy="0" rx="13" ry="10" fill="#8EC5E8" stroke="#141414" stroke-width="3"/><circle cx="6" cy="-3" r="2.5" fill="#141414"/><path d="M12 0 L20 3 L12 5Z" fill="#E7A23A"/></g>`).join("")}</g>`;
  const NOSE = (sh, sk) => `<g class="o-nose" opacity="0"><path d="M132 210 Q120 170 92 128" stroke="${sh}" stroke-width="26" stroke-linecap="round" fill="none"/><circle cx="88" cy="124" r="12" fill="${sk}"/><rect x="80" y="104" width="9" height="20" rx="4" fill="${sk}"/></g>`;
  const PHONE_R = `<g class="o-ph"><rect x="124" y="284" width="26" height="44" rx="5" fill="#141414"/><rect x="127" y="288" width="20" height="34" rx="3" fill="#BFE3FF"/></g>`;
  const SITL = (L) => `<g class="o-sit" opacity="0">${[50, 83].map((x) => `<rect x="${x - 3}" y="330" width="33" height="30" rx="12" fill="${L.pants}"/><rect x="${x}" y="340" width="27" height="82" rx="9" fill="${L.pants}"/><ellipse cx="${x + 12}" cy="424" rx="22" ry="10" fill="${L.boot || "#1c1c1c"}"/>`).join("")}</g>`;
  /* v2 (round 1b): sitting ON the bench, front view: the upper body sinks by BSIT, the thighs come at the camera (two knee blocks over
     the belt), the shins hang in front of the seat to the feet on the floor, the hands rest on the knees (sleeves over the torso) */
  const BSIT = 45;
  const SITB = (L) => `<g class="o-bench" opacity="0">${[46, 82].map((x) => `<rect x="${x + 4}" y="362" width="27" height="60" rx="9" fill="${L.pants}"/><ellipse cx="${x + 16}" cy="424" rx="22" ry="10" fill="${L.boot || "#1c1c1c"}"/>`).join("")}`
    + `${[44, 82].map((x) => `<rect x="${x}" y="326" width="34" height="48" rx="15" fill="${L.pants}"/><rect x="${x + 4}" y="360" width="26" height="9" rx="4" fill="rgba(0,0,0,.14)"/>`).join("")}`
    + `<path d="M27 240 L28 300 Q30 338 56 346 M133 240 L132 300 Q130 338 104 346" stroke="${L.shirt}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
    + `<path d="M27 300 Q29 334 50 343 M133 300 Q131 334 110 343" stroke="rgba(0,0,0,.10)" stroke-width="4" fill="none"/>`
    + [[58, 1], [102, -1]].map(([x, d]) => `<ellipse cx="${x}" cy="342" rx="18" ry="13" fill="${L.skin}"/><path d="M${x - 11} 349 V353 M${x - 4} 350 V355 M${x + 3} 350 V355 M${x + 10} 349 V353" stroke="${L.skin}" stroke-width="6" stroke-linecap="round"/><path d="M${x - 10} 347 Q${x} 351 ${x + 10} 347" stroke="rgba(0,0,0,.16)" stroke-width="2.5" fill="none"/>`).join("") + `</g>`;
  const fig = (id, L, x, extra = "", back = false) => addSvg(P2.el(id, L, x, GY, back), SITL(L) + SITB(L) + extra);
  const seat = (el, on, bench = false) => { op(el, ".legs", on ? 0 : 1); op(el, ".o-sit", on && !bench ? 1 : 0); op(el, ".o-bench", on && bench ? 1 : 0); tr(el, ".o-cap", on && bench ? `translate(0 ${BSIT})` : "translate(0 0)"); tr(el, ".o-chain", on && bench ? `translate(0 ${BSIT})` : "translate(0 0)"); };
  const benchArms = (el, on) => { if (on) op(el, ".armsDown", 0); };
  const l1El = (id, x) => fig(id, LOOK.l1, x, STRIPE(LOOK.l1.skin) + CAP + GUM + STARS);
  const l2El = (id, x) => fig(id, LOOK.l2, x, CHAIN + WRAP + STARS);
  const FBLUR = (hc) => `<g class="o-fb" opacity="0">${[0, 1, 2].map((k) => `<g class="o-fa${k}"><path d="M${80 + 96} 100 A96 96 0 0 1 ${f1(80 + 96 * Math.cos(1.25))} ${f1(100 + 96 * Math.sin(1.25))}" stroke="#141414" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M${80 + 96} 100 A96 96 0 0 1 ${f1(80 + 96 * Math.cos(1.25))} ${f1(100 + 96 * Math.sin(1.25))}" stroke="#FBF8F0" stroke-width="14" fill="none" stroke-linecap="round"/></g>`).join("")}`
    + `<g class="o-ftr"><g transform="rotate(38 10 100)"><rect x="-2" y="92" width="38" height="20" rx="10" fill="${S.b}"/><rect x="-14" y="60" width="26" height="62" rx="9" fill="#3d4146" stroke="#141414" stroke-width="3"/><rect x="-12" y="54" width="22" height="9" rx="2" fill="#E9EDF0" stroke="#141414" stroke-width="2.5"/><circle cx="6" cy="104" r="12" fill="${S.b}"/></g>`
    + `<path d="M-40 40 l-14 -10 M-48 70 l-18 0 M-40 100 l-14 10" stroke="#FBF8F0" stroke-width="6" stroke-linecap="round"/></g>`
    + `${Array.from({ length: 10 }, (_, k) => `<rect class="o-fh${k}" x="-10" y="-4" width="20" height="8" rx="4" fill="${hc}" stroke="#FBF8F0" stroke-width="2"/>`).join("")}</g>`;
  const l3El = (id, x, L = LOOK.l3) => fig(id, L, x, HOOD + NOSE(L.shirt, L.skin) + BIRDS + STARS + FBLUR(LOOK.l3.hairC));

  /* ================= layer + set machinery (ja-sam-prvi) ================= */
  const SETS = {};
  const host = () => $("#w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div"); el.className = "set"; el.id = `set-${name}`;
    const L = [];
    for (const ly of layers) { const d = document.createElement("div"); d.className = "layer"; d.innerHTML = ly.html; L.push({ el: d, Z: ly.Z, zf: ly.zf, vf: ly.vf, of: ly.of }); el.appendChild(d); }
    host().appendChild(el);
    return (SETS[name] = { name, el, L, alpha: -1, vis: null });
  }

  /* ================= the shop ================= */
  const WIN = { x0: -860, x1: -580, y0: 60, y1: 400 };
  const CHX = -330, CO = CHX - 60, LEOX = -150, CLK = { x: -560, y: -170 }, DOOR = { x0: 400, x1: 610, y0: 60 }, SWX = 680, SWY = 330, DCX = (DOOR.x0 + DOOR.x1) / 2;
  const BENCH = { x0: -900, x1: -540, seat: 512 };   // seat top (world): just under the sitters' belts (BSIT)
  const LX = { l1: 50, l2: 170, l3: 290 };   // where the three stand (Z 1250)
  /* the QR (deterministic modules + three finders) */
  function qr(x, y, s) {
    let o = rect(x - 4, y - 4, 25 * s + 8, 25 * s + 8, "#fff", 4); let seed = 7;
    const rn = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 25; i++) for (let j = 0; j < 25; j++) { const fz = (a, b) => i >= a && i < a + 7 && j >= b && j < b + 7; if (fz(0, 0) || fz(0, 18) || fz(18, 0)) continue; if (rn() < 0.47) o += rect(x + i * s, y + j * s, s, s, "#141414"); }
    for (const [a, b] of [[0, 0], [18, 0], [0, 18]]) o += rect(x + a * s, y + b * s, 7 * s, 7 * s, "#141414", 1) + rect(x + (a + 1) * s, y + (b + 1) * s, 5 * s, 5 * s, "#fff") + rect(x + (a + 2) * s, y + (b + 2) * s, 3 * s, 3 * s, "#141414");
    return o;
  }
  /* the glass door (hinged left): frame, glass, the sticker (the shop's own print), the OTVORENO/ZATVORENO sign, the handle */
  function doorLeaf(id, day) {
    const w = DOOR.x1 - DOOR.x0, h = GY - DOOR.y0, sx = w / 2, sy = 130;
    let b = `<path fill-rule="evenodd" fill="#1E6B47" d="M0 0 H${w} V${h} H0Z M16 16 H${w - 16} V${h - 92} H16Z"/>` + rect(16, 16, w - 32, h - 108, day ? "rgba(196,226,240,.35)" : "rgba(40,52,90,.75)")
      + `<path d="M30 ${h - 110} L${w - 50} 26 L${w - 26} 26 L40 ${h - 90}Z" fill="rgba(255,255,255,.14)"/>` + rect(0, h - 92, w, 92, "#1A6142") + rect(0, h - 92, w, 8, "#D9B45E") + rect(w - 34, 250, 14, 110, "#D9B45E", 7);
    b += `<g transform="translate(0 290)"><g class="dsO">${rect(sx - 70, 40, 140, 52, "#F7F5EE", 8)}${rect(sx - 70, 40, 140, 52, "none", 8, 'stroke="#2E9147" stroke-width="5"')}<text x="${sx}" y="76" font-family="Plus Jakarta Sans" font-weight="800" font-size="25" fill="#2E9147" text-anchor="middle" textLength="118" lengthAdjust="spacingAndGlyphs">OTVORENO</text></g>`
      + `<g class="dsZ" opacity="0">${rect(sx - 70, 40, 140, 52, "#F7F5EE", 8)}${rect(sx - 70, 40, 140, 52, "none", 8, 'stroke="#C8343B" stroke-width="5"')}<text x="${sx}" y="76" font-family="Plus Jakarta Sans" font-weight="800" font-size="25" fill="#C8343B" text-anchor="middle" textLength="122" lengthAdjust="spacingAndGlyphs">ZATVORENO</text></g></g>`;
    /* the sticker: a cream card, "ZAKAŽI ONLINE", the QR, the link */
    b += `<g transform="translate(${sx} ${sy})">${rect(-80, -14, 160, 196, "#F2EFE6", 14)}${rect(-80, -14, 160, 34, "#141414", 14)}${rect(-80, 6, 160, 14, "#141414")}`
      + `<text x="0" y="12" font-family="Plus Jakarta Sans" font-weight="800" font-size="19" fill="#F2EFE6" text-anchor="middle" textLength="140" lengthAdjust="spacingAndGlyphs">${Z.sticker.top}</text>`
      + qr(-48, 32, 3.84) + `<text x="0" y="170" font-family="Plus Jakarta Sans" font-weight="800" font-size="14" fill="#141414" text-anchor="middle" textLength="146" lengthAdjust="spacingAndGlyphs">${Z.sticker.url}</text></g>`;
    return `<div class="door" id="${id}" style="left:${DOOR.x0}px;top:${DOOR.y0}px;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${b}</svg></div>`;
  }
  /* the car, side view (facing left), the cura inside lit by the dashboard; .hl = the headlight beam (flashes on the honk) */
  function carSide(x, y, w = 560, leoIn = false) {
    const h = w * 0.36;
    let s = `<g class="hl" opacity=".55"><path d="M${x + 6} ${y - h * 0.42} L${x - 700} ${y - h * 0.9} L${x - 700} ${y + 40} Z" fill="rgba(255,240,190,.32)"/></g>`;
    s += `<path d="M${x} ${y - h * 0.2} Q${x} ${y - h * 0.55} ${x + w * 0.12} ${y - h * 0.58} L${x + w * 0.26} ${y - h * 0.6} Q${x + w * 0.36} ${y - h} ${x + w * 0.5} ${y - h} L${x + w * 0.72} ${y - h} Q${x + w * 0.84} ${y - h} ${x + w * 0.9} ${y - h * 0.6} L${x + w} ${y - h * 0.55} L${x + w} ${y - h * 0.1} Q${x + w} ${y} ${x + w * 0.94} ${y} L${x + 30} ${y} Q${x} ${y} ${x} ${y - h * 0.2}Z" fill="#B8333B"/>`;
    s += `<path d="M${x + w * 0.3} ${y - h * 0.6} Q${x + w * 0.38} ${y - h * 0.92} ${x + w * 0.5} ${y - h * 0.92} L${x + w * 0.6} ${y - h * 0.92} L${x + w * 0.6} ${y - h * 0.6}Z" fill="#2A3350"/><path d="M${x + w * 0.63} ${y - h * 0.6} L${x + w * 0.63} ${y - h * 0.92} L${x + w * 0.72} ${y - h * 0.92} Q${x + w * 0.8} ${y - h * 0.92} ${x + w * 0.86} ${y - h * 0.6}Z" fill="#2A3350"/>`;
    /* the cura (front seat, window 1): her face lit warm, long hair; .cs smile / .cf flat */
    const cx = x + w * 0.47, cy = y - h * 0.72;
    s += `<path d="M${cx - 30} ${cy + 26} Q${cx - 34} ${cy - 34} ${cx} ${cy - 36} Q${cx + 34} ${cy - 34} ${cx + 30} ${cy + 26}Z" fill="#3a2418"/>` + circ(cx, cy - 4, 22, "#F2C6A0") + `<path d="M${cx - 22} ${cy - 8} Q${cx - 18} ${cy - 30} ${cx} ${cy - 30} Q${cx + 18} ${cy - 30} ${cx + 22} ${cy - 8} Q${cx + 6} ${cy - 22} ${cx - 22} ${cy - 8}Z" fill="#3a2418"/>`
      + circ(cx - 8, cy - 6, 2.6, "#1b1b1b") + circ(cx + 8, cy - 6, 2.6, "#1b1b1b") + `<path class="cf" d="M${cx - 7} ${cy + 7} H${cx + 7}" stroke="#5a2a22" stroke-width="3" stroke-linecap="round"/><path class="cs" opacity="0" d="M${cx - 9} ${cy + 4} Q${cx} ${cy + 13} ${cx + 9} ${cy + 4}" stroke="#5a2a22" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    if (leoIn) { const lx = x + w * 0.69; s += `<g class="lin" opacity="0">${circ(lx, cy - 4, 22, "#E4AE84")}<path d="M${lx - 22} ${cy - 6} Q${lx} ${cy - 34} ${lx + 22} ${cy - 6}Z" fill="#1a1310"/><path d="M${lx - 20} ${cy + 2} Q${lx} ${cy + 28} ${lx + 20} ${cy + 2}Z" fill="#1a1310"/></g>`; }
    s += rect(x + w * 0.615, y - h * 0.6, 10, h * 0.55, "#8E2329") + rect(x + w * 0.66, y - h * 0.42, 34, 8, "#E9E4D8", 4);
    s += `<ellipse cx="${x + 10}" cy="${y - h * 0.38}" rx="14" ry="11" fill="#FFF3C4"/>` + rect(x + w - 16, y - h * 0.44, 16, 22, "#FF5A4E", 4);
    for (const wx of [x + w * 0.2, x + w * 0.8]) s += circ(wx, y, h * 0.27, "#1b1b1b") + circ(wx, y, h * 0.13, "#8E979D");
    return s;
  }
  function shopSet(name, day) {
    /* the street behind the window (night: the cura's car + the headlights; day: sun) */
    let out = rect(-3000, -2400, 6000, 3000, day ? "#8CCBEA" : "#1F2A4A");
    for (let i = 0; i < 9; i++) { const x = -2600 + i * 600, hh = 900 + ((i * 37) % 4) * 220;
      out += rect(x, 300 - hh, 540, hh + 400, day ? ["#E0A08C", "#EBCB98", "#C4DAE5"][i % 3] : ["#2B3558", "#33325A", "#28304E"][i % 3]);
      for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) out += rect(x + 60 + k * 160, 360 - hh + r * 220, 90, 130, day ? "#F4EFE2" : ((i + r + k) % 3 ? "#3A4470" : "#F2C86A"), 4); }
    out += rect(-3000, 560, 6000, 160, day ? "#7B8288" : "#2E3240") + rect(-3000, 540, 6000, 26, day ? "#C9CCCF" : "#4A4E5C");
    if (!day) out += carSide(-1250, 600, 900) + rect(-560, -400, 26, 1000, "#3a3f4a") + `<ellipse cx="-547" cy="-400" rx="60" ry="22" fill="#FFE7A0" opacity=".85"/>`;
    const Lout = svgAt(-3000, -2400, 6000, 3200, out);
    /* the back wall with the window + the door cut out */
    const cut = `M${WIN.x0} ${WIN.y0} H${WIN.x1} V${WIN.y1} H${WIN.x0}Z M${DOOR.x0} ${DOOR.y0} H${DOOR.x1} V${GY} H${DOOR.x0}Z`;
    let w = `<path fill-rule="evenodd" fill="#F3EFE0" d="M-3000 -2000 H3000 V${GY} H-3000Z ${cut}"/>`;
    for (let i = -20; i < 20; i++) for (let j = 0; j < 9; j++) { const x = i * 150 + 75 * (j % 2), y = -900 + j * 130;
      if (x > DOOR.x0 - 40 && x < DOOR.x1 + 40 && y > DOOR.y0 - 60) continue; if (x > WIN.x0 - 30 && x < WIN.x1 + 30 && y > WIN.y0 - 40 && y < WIN.y1 + 30) continue; w += `<path d="M${x} ${y} l14 14 l-14 14 l-14 -14Z" fill="#E2E6D8"/>`; }
    w += `<path fill-rule="evenodd" fill="#22764F" d="M-3000 430 H3000 V${GY} H-3000Z M${DOOR.x0 - 24} 430 H${DOOR.x1 + 24} V${GY} H${DOOR.x0 - 24}Z"/>` + rect(-3000, 430, DOOR.x0 - 24 + 3000, 12, "#D9B45E") + rect(DOOR.x1 + 24, 430, 3000, 12, "#D9B45E");
    for (let i = -20; i < 20; i++) { const x = i * 160 + 20; if (x + 130 > DOOR.x0 - 30 && x < DOOR.x1 + 30) continue; w += rect(x, 462, 130, 110, "#1A6142", 6); }
    w += `<path fill-rule="evenodd" fill="#1A6142" d="M${DOOR.x0 - 24} ${DOOR.y0 - 24} H${DOOR.x1 + 24} V${GY} H${DOOR.x0 - 24}Z M${DOOR.x0} ${DOOR.y0} H${DOOR.x1} V${GY} H${DOOR.x0}Z"/>` + rect(DOOR.x0 - 24, DOOR.y0 - 24, DOOR.x1 - DOOR.x0 + 48, 8, "#D9B45E");
    w += `<path fill-rule="evenodd" fill="#FFFDF6" d="M${WIN.x0 - 22} ${WIN.y0 - 22} H${WIN.x1 + 22} V${WIN.y1 + 22} H${WIN.x0 - 22}Z M${WIN.x0} ${WIN.y0} H${WIN.x1} V${WIN.y1} H${WIN.x0}Z"/>` + rect((WIN.x0 + WIN.x1) / 2 - 7, WIN.y0, 14, WIN.y1 - WIN.y0, "#FFFDF6") + rect(WIN.x0 - 40, WIN.y1 + 18, WIN.x1 - WIN.x0 + 80, 22, "#E9E1D0", 4) + rect(WIN.x0, WIN.y0, WIN.x1 - WIN.x0, WIN.y1 - WIN.y0, "rgba(196,226,240,.14)");
    /* the sign board over everything */
    w += `<g class="sgn">` + rect(-560, -470, 1120, 170, "#0B4A30", 12) + `<rect x="-540" y="-452" width="1080" height="134" rx="8" fill="none" stroke="#D9B45E" stroke-width="7"/>` + `<defs><linearGradient id="goldS${name}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F3D98E"/><stop offset="1" stop-color="#C99A44"/></linearGradient></defs>` + `<text x="0" y="-352" font-family="Plus Jakarta Sans" font-weight="800" font-size="92" fill="url(#goldS${name})" text-anchor="middle" textLength="900" lengthAdjust="spacingAndGlyphs">LEO'S BARBERSHOP</text></g>`;
    /* the mirror (gold, bulbs) + the counter behind the chair */
    const M = CHX;
    w += `<path d="M${M - 150} 420 V110 Q${M - 150} -50 ${M} -50 Q${M + 150} -50 ${M + 150} 110 V420Z" fill="#D9B45E"/><path d="M${M - 128} 410 V114 Q${M - 128} -28 ${M} -28 Q${M + 128} -28 ${M + 128} 114 V410Z" fill="#CFE3EA"/><path d="M${M - 100} 400 L${M + 50} -20 L${M + 90} -4 L${M - 60} 405Z" fill="rgba(255,255,255,.28)"/>`;
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1 - i / 8); w += circ(M + 140 * Math.cos(a), 100 - 140 * Math.sin(a), 8, "#FFF3C4"); }
    w += rect(M - 190, 410, 380, 30, "#9A6B43", 4) + rect(M - 170, 440, 340, 160, "#7A5234") + rect(M - 155, 455, 150, 130, "#8A5E3A", 4) + rect(M + 5, 455, 150, 130, "#8A5E3A", 4);
    /* the wall clock (hands: .ch-h / .ch-m) */
    w += circ(CLK.x, CLK.y, 84, "#C8343B") + circ(CLK.x, CLK.y, 71, "#FFFDF6");
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; w += rect(CLK.x + 57 * Math.sin(a) - 4, CLK.y - 57 * Math.cos(a) - 4, 8, 8, "#1b2b45", 2); }
    w += `<g class="ch-h"><rect x="${CLK.x - 5}" y="${CLK.y - 42}" width="10" height="48" rx="5" fill="#1b2b45"/></g><g class="ch-m"><rect x="${CLK.x - 3}" y="${CLK.y - 62}" width="6" height="68" rx="3" fill="#C8343B"/></g>` + circ(CLK.x, CLK.y, 8, "#1b2b45");
    /* the light switch */
    w += rect(SWX - 26, SWY - 40, 52, 80, "#FFFDF6", 8) + rect(SWX - 26, SWY - 40, 52, 80, "none", 8, 'stroke="#C9C2AE" stroke-width="3"') + `<g class="sw"><rect x="${SWX - 9}" y="${SWY - 22}" width="18" height="26" rx="4" fill="#E2DCCB"/></g>`;
    /* the price board */
    w += rect(760, -90, 330, 280, "#6B4527", 10) + rect(772, -78, 306, 256, "#24302A", 6) + txt(925, -26, 38, "#F3D98E", "CIJENE");
    [["Šišanje", "15 KM"], ["Nula", "10 KM"], ["Brada", "8 KM"]].forEach(([n, p], i) => { const y = 32 + i * 52; w += `<text x="788" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="26" fill="#F2EFE6">${n}</text><text x="1064" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="26" fill="#F3D98E" text-anchor="end">${p}</text>`; });
    w += rect(-1200, -40, 240, 14, "#9A6B43") + rect(-1180, -130, 90, 90, "#B86A45", 8) + circ(-1150, -150, 42, "#2E9147") + circ(-1110, -170, 36, "#3DAA55");
    w += rect(1180, 380, 90, 110, "#B86A45", 8) + circ(1200, 360, 40, "#2E9147") + circ(1250, 340, 46, "#3DAA55") + circ(1220, 300, 40, "#2E9147");
    w += rect(-3000, GY, 6000, 3000, "#B98A58") + floorWood(-2200, 2200, GY, GY + 1300);
    const Lwall = svgAt(-3000, -2000, 6000, 5000, w) + doorLeaf(`door-${name}`, day);
    /* round 1b: v1 drew a front rail over the sitters' thighs (it read as a table); now the whole bench is behind them */
    const bx0 = BENCH.x0 - 30, bw = BENCH.x1 - BENCH.x0 + 60, sy = BENCH.seat;
    const benchB = rect(bx0 + 34, 404, 22, sy - 404, "#6B4527") + rect(bx0 + bw - 56, 404, 22, sy - 404, "#6B4527") + rect(bx0 + 10, 396, bw - 20, 40, "#8A5E3A", 14) + rect(bx0 + 10, 396, bw - 20, 10, "rgba(255,255,255,.12)", 6)
      + rect(bx0 + 30, sy + 34, 28, GY - sy - 34, "#5E3C22") + rect(bx0 + bw - 58, sy + 34, 28, GY - sy - 34, "#5E3C22")
      + rect(bx0, sy, bw, 24, "#A87344", 10) + rect(bx0 + 6, sy + 18, bw - 12, 20, "#7A5234", 6) + rect(bx0 + 6, sy + 36, bw - 12, 5, "rgba(0,0,0,.18)");
    const benchF = "";
    /* the chair (ja-sam-prvi v5: the sitter IN it: back, seat, pole behind; the armrests + the cape in front) */
    const chairBack = rect(CO - 60, 160, 240, 300, "#1E5A3C", 40) + rect(CO - 40, 180, 200, 40, "#26805A", 16) + rect(CO - 110, 440, 340, 70, "#26805A", 22) + rect(CO + 40, 505, 40, 100, "#8E979D") + `<ellipse cx="${CO + 60}" cy="614" rx="130" ry="16" fill="#5E676D"/>` + rect(CO - 30, 590, 180, 14, "#8E979D", 6);
    const chairFront = rect(CO - 130, 420, 40, 110, "#1E5A3C", 16) + rect(CO + 190, 420, 40, 110, "#1E5A3C", 16) + rect(CO - 136, 412, 52, 18, "#26805A", 9) + rect(CO + 184, 412, 52, 18, "#26805A", 9);
    const cape = (cls, col) => `<g class="${cls}" opacity="0"><g transform="translate(${CO} 0)"><path d="M-14 356 Q60 380 134 356 L196 560 Q60 584 -76 560Z" fill="${col}"/><path d="M20 380 Q10 470 -20 566 L0 568 Q30 470 34 384Z M100 380 Q110 470 140 566 L120 568 Q90 470 86 384Z" fill="rgba(255,255,255,.08)"/><path d="M-6 352 Q60 376 126 352 L126 368 Q60 392 -6 368Z" fill="rgba(0,0,0,.12)"/></g></g>`;
    /* the people */
    const Lleo = P2.el(`leo-${name}`, LOOK.leoClip, LEOX, GY) + P2.el(`leoJ-${name}`, LOOK.leoJ, LEOX, GY) + addSvg(P2.el(`leoP-${name}`, LOOK.leo, LEOX, GY), `<g class="o-cape"><path d="M118 230 Q170 150 250 170 L270 330 Q190 300 140 330Z" fill="#141414"/></g>`);
    const inChair = P2.el(`cl-${name}`, LOOK.client, CHX, GY) + l2El(`l2c-${name}`, CHX) + l1El(`l1c-${name}`, CHX);
    const Lchair = svgAt(CO - 200, 300, 600, 400, rect(CO - 96, 462, 312, 44, "#26805A", 18) + rect(CO - 96, 462, 312, 10, "rgba(255,255,255,.12)", 6) + cape("capeW", "#F7F7F3") + cape("capeB", "#1b1b1b") + chairFront);
    let sit = ""; [0, 1, 2].forEach((k) => (sit += [l1El, l2El, (id, x) => l3El(id, x)][k](`b${k + 1}-${name}`, BENCH.x0 + 70 + k * 110)));
    const Ldark = svgAt(-3000, -2000, 6000, 5000, rect(-3000, -2000, 6000, 5000, "rgb(10,12,30)"));
    const Lstk = svgAt(DOOR.x0, DOOR.y0, 210, 540, "");
    const lev = (id, Zb, html) => ({ Z: Zb, html, zf: (t) => levZ(id, t), vf: (t) => !day });
    const layers = [
      { Z: 2600, html: Lout }, { Z: 1400, html: Lwall }, { Z: 1398, html: Lstk },
      { Z: 1335, html: svgAt(BENCH.x0 - 40, 300, 460, 320, benchB) }, { Z: 1330, html: sit, vf: () => day },
      { Z: 1302, html: svgAt(CO - 200, 100, 600, 600, chairBack) }, { Z: 1301, html: inChair }, { Z: 1300, html: Lchair }, { Z: 1290, html: Lleo, zf: (t) => leoZ(t) },
      lev("l1", 1250, l1El(`l1-${name}`, LX.l1)), lev("l2", 1250, l2El(`l2-${name}`, LX.l2)), lev("l3", 1250, l3El(`l3-${name}`, LX.l3) + l3El(`l3f-${name}`, LX.l3, LOOK.l3f)),
      { Z: 1050, html: Ldark, of: (t) => (day ? 0 : darkAt(t)) },
    ];
    return makeSet(name, layers);
  }
  /* ================= the street at 20:00 ================= */
  const SDOOR = { x0: -60, x1: 150 };   // the shop door outside
  function streetSet(name) {
    let b = rect(-3000, -2400, 6000, 3000, "#1A2240");
    for (let i = 0; i < 40; i++) b += circ(-2000 + ((i * 397) % 4000), -1600 + ((i * 211) % 900), 3, "#F2EFE6", 'opacity=".5"');
    const Lsky = svgAt(-3000, -2400, 6000, 3000, b);
    let f = rect(-3000, -1200, 6000, 1800, "#3B3148");
    for (let i = -20; i < 20; i++) for (let j = 0; j < 14; j++) f += rect(i * 140 + (j % 2) * 70, -1200 + j * 60, 132, 52, j % 3 ? "#43384F" : "#3E3449", 3);
    f += rect(-880, -40, 760, 560, "#151a2c") + rect(-900, -60, 800, 24, "#D9B45E") + rect(-900, 516, 800, 20, "#2A2236") + txt(-500, 300, 54, "#2a3048", "LEO'S");
    f += rect(SDOOR.x0 - 24, -60, SDOOR.x1 - SDOOR.x0 + 48, 660, "#1A6142") + rect(SDOOR.x0, -40, SDOOR.x1 - SDOOR.x0, 640, "#151a2c") + rect(SDOOR.x1 - 40, 260, 14, 100, "#D9B45E", 7);
    const sx = (SDOOR.x0 + SDOOR.x1) / 2;
    f += `<g transform="translate(${sx} 70) scale(1.45) translate(${-sx} -70)"><g class="sO">${rect(sx - 76, 40, 152, 56, "#F7F5EE", 8)}${rect(sx - 76, 40, 152, 56, "none", 8, 'stroke="#2E9147" stroke-width="5"')}<text x="${sx}" y="78" font-family="Plus Jakarta Sans" font-weight="800" font-size="27" fill="#2E9147" text-anchor="middle" textLength="126" lengthAdjust="spacingAndGlyphs">OTVORENO</text></g>`;
    f += `<g class="sZ" opacity="0">${rect(sx - 76, 40, 152, 56, "#F7F5EE", 8)}${rect(sx - 76, 40, 152, 56, "none", 8, 'stroke="#C8343B" stroke-width="5"')}<text x="${sx}" y="78" font-family="Plus Jakarta Sans" font-weight="800" font-size="27" fill="#C8343B" text-anchor="middle" textLength="130" lengthAdjust="spacingAndGlyphs">ZATVORENO</text></g></g>`;
    f += rect(-600, -330, 1000, 150, "#0B4A30", 12) + `<text x="-100" y="-230" font-family="Plus Jakarta Sans" font-weight="800" font-size="80" fill="#C99A44" text-anchor="middle" textLength="860" lengthAdjust="spacingAndGlyphs">LEO'S BARBERSHOP</text>`;
    f += rect(-3000, GY, 6000, 140, "#5A5E6A") + rect(-3000, GY + 120, 6000, 30, "#8A8E98") + rect(-3000, GY + 150, 6000, 1400, "#2A2E38");
    f += rect(700, -700, 26, 1300, "#2B2F3A") + `<ellipse cx="713" cy="-700" rx="70" ry="26" fill="#FFE7A0"/><path d="M660 -690 L520 ${GY + 140} L906 ${GY + 140} L766 -690Z" fill="rgba(255,231,160,.10)"/>`;
    const Lfront = svgAt(-3000, -1200, 6000, 3000, f);
    const Lleo = P2.el(`leoS-${name}`, LOOK.leoJ, sx, GY);
    const Lcar = svgAt(-400, 300, 1600, 600, carSide(130, 760, 620, true));
    return makeSet(name, [{ Z: 3000, html: Lsky }, { Z: 1400, html: Lfront }, { Z: 1360, html: Lleo }, { Z: 1200, html: Lcar }]);
  }

  /* ================= talk envelopes (only on their own lines) ================= */
  const WORDS = {};
  for (const [id, L] of Object.entries(LINES)) { const w = []; let a = -1;
    for (let i = 0; i <= L.text.length; i++) { const ch = L.text[i] || " "; if (/[\s,.!?"]/.test(ch)) { if (a >= 0) { w.push([L.times[a], (L.times[i - 1] ?? L.times[a]) + 0.07]); a = -1; } } else if (a < 0) a = i; }
    WORDS[id] = w; }
  const talk = (id, t) => { for (const [a, b] of WORDS[id] || []) if (t >= a - 0.02 && t <= b) return 0.35 + 0.65 * Math.abs(Math.sin((t - a) * Math.PI * 7.5)); return 0; };
  const talkWho = (who, t) => Math.max(0, ...Z.vo.filter((v) => v.who === who).map((v) => talk(v.id, t)));
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.09 ? 1 : 0);
  const L0 = (id) => LINES[id].start, L1 = (id) => LINES[id].end;

  /* ================= the story clocks ================= */
  const FAN = (t) => t >= c.fight && t < c.snap;                       // the fantasy
  const ENTER = (t) => t >= c.doorBang;                                 // the three are in
  const minutesAt = (t) => (t >= c.morning ? 9 * 60 : 19 * 60 + 55 + Math.min(5, Math.floor(5 * clamp(t / c.dark))));
  /* the light: the flicker (from "osam" to the fantasy), lights off on "cura" */
  const darkAt = (t) => { if (t >= c.dark) return 0.8; if (t >= c.flick && t < c.fight) { const k = Math.floor((t - c.flick) * 30); return [0, 0.55, 0, 0, 0.6, 0.2, 0, 0.5, 0, 0, 0, 0.45, 0, 0.6, 0][k % 15]; } return 0; };
  /* the three walk in through the door (Z 1398 → 1250) */
  const levZ = (id, t) => (id === "l3" && FAN(t) && t >= c.land - 0.3 ? 1331 : lerp(1398, 1250, E(c.doorBang + 0.05 + DLY[id], c.doorBang + 0.75 + DLY[id], t, eo)));
  const leoZ = (t) => 1290;
  const DLY = { l1: 0, l2: 0.12, l3: 0.24 };
  const walkX = (id, t) => (DCX - LX[id]) * (1 - E(c.doorBang + 0.05 + DLY[id], c.doorBang + 0.75 + DLY[id], t, eo));

  /* ================= posing ================= */
  const byId = (id) => document.getElementById(id);
  const op = (el, sel, v) => { const e = el && el.querySelector(sel); if (e && e.__o !== v) { e.setAttribute("opacity", v); e.__o = v; } };
  const tr = (el, sel, v) => { const e = el && el.querySelector(sel); if (e && e.__t !== v) { e.setAttribute("transform", v); e.__t = v; } };
  const ANCH = {};   // the mouth of each speaker this frame: { Z, x, y }
  const anchor = (key, Zl, X, st) => { ANCH[key] = { Z: Zl, x: X + (st.x || 0), y: GY - 432 + 140 + (st.y || 0) + (st.sit || 0) * 0.9 }; };
  function orbit(el, cls, t, n, r, on, dy = 0) { op(el, `.o-${cls}`, on ? 1 : 0); if (!on) return; for (let k = 0; k < 3; k++) { const a = t * 7 + k * 2.09; tr(el, `.o-${n}${k}`, `translate(${f1(80 + r * Math.cos(a))} ${f1(30 + dy + 0.3 * r * Math.sin(a))})`); } }
  /* the fantasy choreography (offsets from their spots) */
  const flyL1 = (t) => { const a = c.hit1, b = c.hit1 + 0.62; if (t < a) return { y: 0, rot: 0 }; if (t < b) { const u = (t - a) / (b - a); return { y: -560 * 4 * u * (1 - u), rot: 720 * eo(u) }; } return { y: 0, rot: 0, sq: t < b + 0.12 ? 1 - (t - b) / 0.12 : 0 }; };
  const rollL2 = (t) => { const a = c.hit2 + 0.08, b = c.hit2 + 0.62; if (t < a) return { x: 0, rot: 0, out: false }; const u = clamp((t - a) / (b - a)); return { x: 520 * u * u, rot: 900 * u, out: u >= 1, y: -30 * Math.sin(u * Math.PI) }; };
  const AH = 600, FADE_A = () => c.finish + 0.3, FADE_B = () => c.land - 0.6, DROP = () => c.land - 0.3;
  const flyL3 = (t) => {
    if (t < c.hit3 + 0.12) return { x: 0, y: 0, rot: 0 };
    if (t < FADE_A()) { const u = clamp((t - c.hit3 - 0.12) / (FADE_A() - c.hit3 - 0.12)); return { x: -20 * u, y: -AH * eo(u), rot: -360 * eo(u) }; }
    if (t < DROP()) return { x: -20, y: -AH + 8 * Math.sin((t - FADE_A()) * 6), rot: t < FADE_B() ? 5 * Math.sin(t * 22) : 0 };
    const tx = BENCH.x0 + 180 - LX.l3;
    if (t < c.land) { const u = clamp((t - DROP()) / (c.land - DROP())); return { x: tx, y: lerp(-780, 0, u * u), rot: 0 }; }
    return { x: tx, y: 0, rot: 0, sit: BSIT, sq: t < c.land + 0.12 ? 1 - (t - c.land) / 0.12 : 0 }; };
  const leoFX = (t) => {   // Leo in the fantasy: from his spot to each target, the attack pose
    const ks = [[c.fight, 0], [c.hit1 - 0.25, 0], [c.hit1 - 0.05, -40], [c.hit2 - 0.25, -40], [c.hit2, 120], [c.hit3 - 0.25, 120], [c.hit3, 180], [FADE_A(), 200], [DROP(), 200], [c.land + 0.1, -120]];
    let x = 0; for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { x = lerp(ks[i - 1][1], ks[i][1], e3(clamp((t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0])))); break; } else x = ks[i][1];
    const air = t >= c.hit3 + 0.1 && t < DROP() ? -(AH + 10) * sm(c.hit3 + 0.1, FADE_A(), t) : 0;
    return { x: LEOX + x + 30 - LEOX, y: air };
  };
  function poseShop(set, t) {
    const n = set.name, el = set.el, day = n === "shopD", fan = FAN(t);
    const m = minutesAt(t);
    tr(el, ".ch-h", `rotate(${f1(((m / 60) % 12) * 30)} ${CLK.x} ${CLK.y})`); tr(el, ".ch-m", `rotate(${f1((m % 60) * 6)} ${CLK.x} ${CLK.y})`);
    tr(el, ".sw", t >= c.dark - 0.05 && !day ? `translate(0 22)` : "translate(0 0)");
    op(el, ".sgn", fan ? 0 : 1);   // round 1b: the sign board is out of the fantasy (it crossed the frame behind the HUD)
    /* the window: the headlights flash on each honk */
    const hk = (a) => (t >= a && t < a + 0.12) || (t >= a + 0.18 && t < a + 0.3);
    op(el, ".hl", hk(c.honk1) || hk(c.honkF) ? 1 : 0.5);
    /* the door: bursts open on the bang, swings back */
    const dl = byId(`door-${n}`), dOpen = !day && t >= c.doorBang - 0.04 && t < c.doorBang + 1.1 ? Math.sin(Math.PI * clamp((t - c.doorBang + 0.04) / 1.14)) : 0;
    const dT = `scaleX(${(1 - 0.82 * Math.min(1, dOpen * 1.6)).toFixed(3)})`; if (dl.__t !== dT) { dl.style.transform = dT; dl.__t = dT; }
    /* the client (v01): in the chair under the white cape; the cape whips off on "gotova", he's gone as we look at the window */
    const clOn = !day && t < c.toWin;
    P2.pose(byId(`cl-${n}`), { on: clOn, mood: t < c.capeOff ? "closed" : "grin", blink: blink(t, 2), head: 2 * Math.sin(t * 2), y: t >= c.capeOff + 0.15 ? -40 * sm(c.capeOff + 0.15, c.capeOff + 0.4, t) : 0, look: -4 });
    const cw = el.querySelector(".capeW"); const cwT = t < c.capeOff ? 1 : t < c.capeOff + 0.35 ? 1 : 0;
    if (cw) { const u = clamp((t - c.capeOff) / 0.35); cw.setAttribute("opacity", !day && t < c.capeOff + 0.35 ? 1 - u * 0.2 : 0); cw.setAttribute("transform", `translate(${f1(220 * u * u)} ${f1(-260 * u)}) rotate(${f1(-40 * u)} ${CHX} 450)`); }
    /* who sits in the chair: L2 (from his drop on v04 to the end of the night; not in the fantasy), L1 (morning, from the cape) */
    const l2sit = !day && t >= c.chairDrop + 0.28 && !fan && t < c.ext;
    const drop = clamp((t - c.chairDrop - 0.28) / 0.16);
    seat(byId(`l2c-${n}`), true); P2.pose(byId(`l2c-${n}`), { sit: 40, on: l2sit, sy: 1 - 0.12 * Math.sin(Math.PI * drop), mood: talkWho("l2", t) ? "smirk" : "smirk", talk: talkWho("l2", t), blink: blink(t, 1.3), head: 4 * Math.sin(t * 1.4) + 6, look: 4, lean: 4 });
    if (l2sit) anchor("l2", 1301, CHX, {});
    op(el, ".capeB", (day && t >= c.cape) ? 1 : 0);
    seat(byId(`l1c-${n}`), true); P2.pose(byId(`l1c-${n}`), { sit: 40, on: day && t >= c.cape, mood: "smile", blink: blink(t, 0.7), head: 3 * Math.sin(t * 1.5), look: 5 });
    const l1c = byId(`l1c-${n}`); op(l1c, ".o-cap", 0); op(l1c, ".o-ph", 0); op(l1c, ".o-gum", 0); op(l1c, ".o-stars", 0);
    /* LEO */
    const jacket = !day && t >= c.jacket && t < c.ext, capeOpen = day && t >= c.cape;
    const lsw = jacket ? SWX + 70 - LEOX : day ? (t >= c.cape ? 50 : 0) : 0;
    const fx = fan ? leoFX(t) : null;
    const lst = { on: true, x: fan ? fx.x : lsw, y: fan ? fx.y : 0, mood: "flat", blink: blink(t, 0.2), talk: talkWho("leo", t), head: 2 * Math.sin(t * 1.7), look: 0, armL: 0, armR: 0, lean: 0 };
    if (t < c.doorBang) { lst.mood = t < c.toWin ? "smile" : "flat"; if (t >= c.capeOff - 0.1 && t < c.capeOff + 0.5) lst.armR = -120 * Math.sin(Math.PI * clamp((t - c.capeOff + 0.1) / 0.6)); lst.look = -3; }
    else if (t < c.fight) { lst.mood = t < c.leoFace ? "surprised" : "angry"; lst.boil = t >= c.twitch ? sm(c.twitch, c.fight, t) : 0; lst.tt = t;
      if (t >= c.twitch) { const tw = Math.floor((t - c.twitch) * 12) % 5 === 0; lst.blink = tw ? 1 : 0; lst.head = 3 * Math.sin(t * 40) * sm(c.flick - 0.4, c.flick, t); } }
    else if (fan) { lst.mood = "angry"; lst.lean = 8; const atk = (a, d = 0.3) => t >= a - 0.08 && t < a + d;
      lst.armR = atk(c.hit1) ? -170 : atk(c.hit2) ? -130 + 260 * clamp((t - c.hit2 + 0.08) / 0.3) : atk(c.hit3) ? -90 : 0; lst.armL = atk(c.hit1) ? 30 : 0;
      if (t >= FADE_A() - 0.1 && t < DROP()) { lst.armR = t < FADE_B() ? -148 + 16 * Math.sin(t * 48) : -140; lst.armL = 25; lst.lean = 6; lst.look = 6; lst.mood = t < FADE_B() ? "angry" : "smirk"; }
      if (t >= c.land - 0.1) lst.mood = "smirk"; }
    else if (t < c.pointDoor) { lst.mood = "flat"; lst.look = 5; }
    else if (t < c.ext) { lst.mood = jacket ? "smirk" : "flat"; lst.armR = t < c.webIn ? -150 : 0; lst.lean = t < c.webIn ? -5 : 0; lst.look = t < c.webIn ? 6 : 3;
      if (jacket) { lst.armL = t >= c.dark - 0.25 && t < c.dark + 0.2 ? 130 : 20 * Math.sin(t * 9); lst.look = -4; } }
    else { lst.mood = t >= c.cape ? "smirk" : "smile"; lst.armR = capeOpen && t < c.cape + 0.4 ? -110 * Math.sin(Math.PI * clamp((t - c.cape) / 0.4)) : 0; lst.look = t >= c.cape ? 0 : -6; }
    const ids = [`leo-${n}`, `leoJ-${n}`, `leoP-${n}`], useJ = jacket, useP = false;
    ids.forEach((id, k) => P2.pose(byId(id), Object.assign({}, lst, { on: k === (useJ ? 1 : useP ? 2 : 0) && !(day && t < c.cape) })));
    anchor("leo", 1290, LEOX, lst);
    if (!day) {
      /* L1 */
      const f1v = fan ? flyL1(t) : { y: 0, rot: 0 }, l1 = byId(`l1-${n}`);
      const st1 = { on: ENTER(t) && t < c.ext, x: fan ? 0 : walkX("l1", t), y: f1v.y, rot: f1v.rot, mood: "smirk", talk: talkWho("l1", t), blink: blink(t, 0.9), head: 3 * Math.sin(t * 2.2), look: -5, armL: 0, armR: -10,
        legL: t < c.doorBang + 0.8 ? 16 * Math.sin((t - c.doorBang) * 16) : 0, legR: t < c.doorBang + 0.8 ? -16 * Math.sin((t - c.doorBang) * 16) : 0, bob: t < c.doorBang + 0.8 ? 4 * Math.abs(Math.sin((t - c.doorBang) * 16)) : 0 };
      if (t >= c.point - 0.1 && t < c.leoFace) { st1.armL = 100; st1.look = -7; }
      if (fan) { st1.mood = t >= c.hit1 ? "shock" : "angry"; st1.armL = 40 * Math.sin(t * 8); st1.armR = -60; st1.sy = 1 - 0.25 * (f1v.sq || 0); }
      if (t >= c.webIn - 0.3 && t < c.ext) { st1.armR = -60; st1.look = 0; st1.lookY = 4; st1.head = -6; }
      if (t >= c.outrage && t < c.ext) { st1.mood = "angry"; st1.lookY = 0; st1.head = 4 * Math.sin(t * 9); st1.armL = 40; st1.armR = -60; st1.boil = 0.6; st1.tt = t; }
      P2.pose(l1, st1); anchor("l1", levZ("l1", t), LX.l1, st1);
      op(l1, ".o-cap", fan && t >= c.hit1 + 0.1 ? 0 : 1); op(l1, ".o-stripe", fan && t >= c.hit1 + 0.62 ? 1 : 0); op(l1, ".o-ph", fan ? 0 : 1);
      op(l1, ".o-gum", !fan && t >= c.snap && t < c.pointDoor && (t * 1.3) % 1 < 0.35 ? 1 : 0);
      orbit(l1, "stars", t, "st", 60, fan && t >= c.hit1 + 0.62);
      /* L2 (standing until he drops into the chair; in the fantasy he stands, gets rolled up in the cape and spins out the door) */
      const r2 = fan ? rollL2(t) : { x: 0, rot: 0 }, l2 = byId(`l2-${n}`);
      const st2 = { on: ENTER(t) && (t < c.chairDrop + 0.28 || (fan && !r2.out)), x: t >= c.chairDrop && !fan ? lerp(0, CHX - LX.l2, E(c.chairDrop, c.chairDrop + 0.28, t)) : fan ? r2.x : walkX("l2", t), y: r2.y || 0, rot: r2.rot,
        mood: "smirk", talk: fan ? 0 : talkWho("l2", t), blink: blink(t, 1.7), head: 3 * Math.sin(t * 1.8 + 1), look: -4, lean: -5,
        legL: t < c.doorBang + 0.9 ? 16 * Math.sin((t - c.doorBang) * 15) : 0, legR: t < c.doorBang + 0.9 ? -16 * Math.sin((t - c.doorBang) * 15) : 0 };
      if (fan) { st2.mood = t >= c.hit2 ? "shock" : "angry"; st2.armL = t >= c.hit2 ? 0 : 30 * Math.sin(t * 7 + 1); }
      P2.pose(l2, st2); if (!l2sit) anchor("l2", levZ("l2", t), LX.l2, st2);
      op(l2, ".o-wrap", fan && t >= c.hit2 + 0.05 ? 1 : 0);
      orbit(l2, "stars", t, "st", 60, false);
      /* L3 (the quiet one; the hood; the nose; the fantasy flight + the fade) */
      const f3 = fan ? flyL3(t) : { x: 0, y: 0, rot: 0 }, faded = fan && t >= c.fadeMid - 0.1;
      const st3 = { x: fan ? f3.x : walkX("l3", t), y: f3.y, rot: f3.rot, sit: f3.sit || 0, mood: "bored", talk: talkWho("l3", t), blink: blink(t, 2.4), head: 2 * Math.sin(t * 1.2 + 2), look: -3,
        legL: t < c.doorBang + 1.0 ? 16 * Math.sin((t - c.doorBang) * 14) : 0, legR: t < c.doorBang + 1.0 ? -16 * Math.sin((t - c.doorBang) * 14) : 0 };
      if (fan) { st3.mood = t >= c.hit3 ? (t >= c.land ? "happy" : t >= FADE_B() ? "surprised" : "shock") : "angry"; st3.sy = 1 - 0.18 * (f3.sq || 0);
        if (t >= c.land) { st3.mood = "grin"; st3.cross = 6; st3.head = 8 * Math.sin(t * 6); } }
      const nose = !fan && t >= c.snap && t < c.pointDoor;
      if (nose) { st3.mood = "flat"; st3.look = 0; }
      const on3 = ENTER(t) && t < c.ext;
      P2.pose(byId(`l3-${n}`), Object.assign({}, st3, { on: on3 && !faded })); P2.pose(byId(`l3f-${n}`), Object.assign({}, st3, { on: on3 && faded }));
      anchor("l3", levZ("l3", t), LX.l3, st3);
      const fb = fan && t >= FADE_A() && t < FADE_B();
      for (const id of [`l3-${n}`, `l3f-${n}`]) { const e = byId(id), sat = (st3.sit || 0) > 0; seat(e, sat, true); benchArms(e, sat); op(e, ".o-hood", fan && t >= c.hit3 + 0.1 ? 0 : 1); op(e, ".o-nose", nose ? 1 : 0); op(e, ".armR", nose ? 0 : 1); orbit(e, "birds", t, "bd", 70, fan && t >= c.land, sat ? BSIT : 0); orbit(e, "stars", t, "st", 60, false);
        op(e, ".o-fb", fb ? 1 : 0); if (fb) { for (let k = 0; k < 3; k++) tr(e, `.o-fa${k}`, `rotate(${f1((t * 1300 + k * 120) % 360)} 80 100)`);
          tr(e, ".o-ftr", `translate(${f1(4 * Math.sin(t * 90))} ${f1(-30 + 34 * Math.sin(t * 13))})`);
          for (let k = 0; k < 10; k++) { const ph = ((t * 3.2 + k / 10) % 1), a = k * 2.4 + t * 2, r = 70 + 150 * ph; tr(e, `.o-fh${k}`, `translate(${f1(80 + r * Math.cos(a))} ${f1(100 + r * Math.sin(a) + 120 * ph * ph)}) rotate(${f1(k * 37 + t * 600)})`); } } }
    } else {
      /* the morning: the three on the bench, straight backs, hands on knees (L1 goes to the chair from the cape on) */
      for (let k = 1; k <= 3; k++) { const e = byId(`b${k}-${n}`), on = !(k === 1 && t >= c.cape);
        seat(e, true, true); const st = { on, sit: BSIT, mood: "smile", talk: talk("v10", t), blink: blink(t, k * 0.8), head: 2 * Math.sin(t * 1.6 + k), look: 3, bob: t >= L0("v10") && t < L1("v10") ? 3 * Math.abs(Math.sin(t * 9 + k)) : 0 };
        P2.pose(e, st); benchArms(e, true); anchor(`b${k}`, 1330, BENCH.x0 + 70 + (k - 1) * 110, st);
        if (k === 1) { op(e, ".o-ph", 0); op(e, ".o-gum", 0); } if (k === 3) op(e, ".o-hood", 0); op(e, ".o-stars", 0); op(e, ".o-birds", 0); }
    }
  }
  function poseStreet(set, t) {
    const el = set.el, n = set.name, lockT = c.lock, run0 = c.lock + 0.2;
    op(el, ".sO", t < lockT ? 1 : 0); op(el, ".sZ", t >= lockT ? 1 : 0);
    const u = clamp((t - run0) / (c.car - 0.05 - run0)), ph = t * 16;
    P2.pose(byId(`leoS-${n}`), { on: t < c.car - 0.02, x: 420 * e3(u), legL: u > 0 && u < 1 ? 24 * Math.sin(ph) : 0, legR: u > 0 && u < 1 ? -24 * Math.sin(ph) : 0, bob: u > 0 && u < 1 ? 6 * Math.abs(Math.sin(ph)) : 0,
      mood: "grin", blink: 0, armL: t < run0 ? 140 : 30 * Math.sin(ph), armR: -30 * Math.sin(ph), lean: u > 0 && u < 1 ? 8 : 0, look: t < run0 ? -6 : 6 });
    op(el, ".lin", t >= c.car ? 1 : 0); op(el, ".cs", t >= c.smile ? 1 : 0); op(el, ".cf", t >= c.smile ? 0 : 1); op(el, ".hl", 0.6);
  }

  /* ================= the camera per stage ================= */
  const cam = (x, y, z, sy = 0, r = 0) => ({ x, y, z, sy, r, sx: 0 });
  const mixC = (A, B, k) => ({ x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z: lerp(A.z, B.z, k), sy: lerp(A.sy, B.sy, k), r: lerp(A.r, B.r, k), sx: 0 });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 10 * a * Math.sin(t * 0.9), y: C0.y + 6 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const WHIP = 0.16;
  function whipIn(C0, t, t0, dir = 1, dist = 900) { const k = clamp((t - t0) / WHIP); if (k >= 1) return C0; return Object.assign({}, C0, { x: C0.x - dir * dist * (1 - eo(k)) }); }
  function whipOut(C0, t, t1, dir = 1, dist = 900) { const k = clamp((t - (t1 - WHIP)) / WHIP); if (k <= 0) return C0; return Object.assign({}, C0, { x: C0.x + dir * dist * k * k }); }
  const jolt = (C0, t, t0, a = 1) => { if (t < t0 || t > t0 + 0.4) return C0; const j = 1 - (t - t0) / 0.4; return Object.assign({}, C0, { y: C0.y + 14 * a * j * Math.sin((t - t0) * 50), r: C0.r + 0.9 * a * j * Math.sin((t - t0) * 40) }); };
  function stageAt(t) { if (t < c.ext) return "shop"; if (t < c.morning) return "street"; return "shopD"; }
  function shot(t, st) {
    let C0;
    if (st === "street") { C0 = mixC(cam(330, 330, 380), cam(330, 326, 430), sm(c.ext, c.morning, t)); return whipOut(drift(C0, t, 0.4), t, c.morning + 0.06, 1, 800); }
    if (st === "shopD") {
      if (t < c.cape) { C0 = mixC(cam(-720, 330, 660), cam(-720, 326, 720), sm(c.morning, c.cape, t)); return whipIn(drift(C0, t, 0.3), t, c.morning + 0.02, 1, 800); }
      C0 = mixC(cam(-250, 300, 700), cam(-250, 296, 790), sm(c.cape, c.filmEnd, t)); return drift(C0, t, 0.3);
    }
    /* the shop at night */
    if (t < c.doorBang) {
      C0 = mixC(cam(-230, 300, 640), cam(-222, 304, 700), sm(0, c.toWin, t));
      C0 = mixC(C0, cam(-430, 280, 590), E(c.toWin - 0.05, c.toWin + 0.4, t));   /* round 1b: the window AND Leo (his tail target) */
      return whipOut(drift(C0, t, 0.4), t, c.doorBang + 0.06, 1, 800);
    }
    if (t < c.leoFace) {
      C0 = whipIn(mixC(cam(160, 290, 520), cam(150, 292, 560), sm(c.doorBang, c.point, t)), t, c.doorBang + 0.04, 1, 800);
      C0 = mixC(C0, cam(30, 300, 780), E(c.point - 0.2, c.point + 0.12, t, eo));
      return jolt(drift(C0, t, 0.4), t, c.doorBang + 0.05, 1.2);
    }
    if (t < c.chairDrop) { C0 = mixC(cam(LEOX, 272, 950), cam(LEOX, 272, 1000), sm(c.leoFace, c.chairDrop, t)); return drift(C0, t, 0.2); }
    if (t < c.twitch) { C0 = mixC(cam(-480, 300, 640), cam(-420, 300, 760), E(c.chairDrop + 0.3, c.honk1 - 0.3, t)); C0 = jolt(C0, t, c.chairDrop + 0.3, 0.8); return drift(C0, t, 0.3); }
    if (t < c.fight) { C0 = mixC(cam(LEOX, 270, 1000), cam(LEOX, 268, 1070), sm(c.twitch, c.fight, t)); return jolt(drift(C0, t, 0.2), t, c.flick, 0.5); }
    if (t < c.snap) {   /* the FANTASY */
      C0 = mixC(cam(60, 300, 380), cam(60, 300, 520), E(c.fight, c.fight + 0.35, t, eo));
      C0 = mixC(C0, cam(0, 230, 620), E(c.hit1 - 0.15, c.hit1 + 0.1, t, eo));
      C0 = mixC(C0, cam(240, 300, 580), E(c.hit2 - 0.2, c.hit2 + 0.1, t, eo));
      C0 = mixC(C0, cam(-640, 250, 660), E(c.honkF - 0.12, c.honkF + 0.08, t, eo));
      C0 = mixC(C0, cam(240, 290, 600), E(c.hit3 - 0.15, c.hit3 + 0.05, t, eo));
      C0 = mixC(C0, cam(100, -350, 700), E(c.hit3 + 0.15, FADE_A(), t));
      if (t >= DROP()) C0 = cam(-760, 290, 880);   /* round 1b: a hard cut to the bench, L3 drops in from above */
      for (const h of [c.hit1, c.hit2, c.hit3, c.land]) C0 = jolt(C0, t, h, 1.6);
      return drift(C0, t, 0.5);
    }
    if (t < c.pointDoor) {   /* the snap: dead still (picture only), then the punch-in on L3 */
      C0 = cam(-40, 300, 470);
      if (t >= L0("v06") - 0.05) C0 = mixC(C0, cam(LX.l3, 290, 820), E(L0("v06") - 0.05, L0("v06") + 0.18, t, eo));
      return t < L0("v06") ? C0 : drift(C0, t, 0.3);
    }
    if (t < c.webIn) { C0 = mixC(cam(LEOX + 120, 270, 700), cam(DCX, 232, 1000), E(c.sticker - 0.25, c.sticker + 0.15, t)); return drift(C0, t, 0.25); }
    if (t < c.outrage) return drift(cam(20, 300, 760), t, 0.3);
    C0 = mixC(cam(LX.l1, 290, 820), cam(SWX + 30, 290, 760), E(c.jacket - 0.05, c.jacket + 0.3, t));
    return whipOut(drift(C0, t, 0.3), t, c.ext + 0.06, 1, 800);
  }

  /* ================= one frame (ja-sam-prvi: applySet + the motion blur on whips) ================= */
  let lastBlur = -1, lastCam = null, T_NOW = 0;
  function applySet(set, C0) {
    if (!set.vis) { set.el.style.display = "block"; set.vis = true; }
    const rt = `rotate(${C0.r.toFixed(3)}deg)`; if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    for (const L of set.L) {
      if (L.of) { const o = clamp(L.of(T_NOW)), os = o.toFixed(3); if (L.op !== os) { L.el.style.opacity = os; L.op = os; } if (o < 0.002) { if (L.on !== false) { L.el.style.display = "none"; L.on = false; } continue; } }
      if (L.vf && !L.vf(T_NOW)) { if (L.on !== false) { L.el.style.display = "none"; L.on = false; } continue; }
      const Zl = L.zf ? L.zf(T_NOW) : L.Z, dz = Zl - C0.z;
      if (dz < 60) { if (L.on !== false) { L.el.style.display = "none"; L.on = false; } continue; }
      if (L.on !== true) { L.el.style.display = "block"; L.on = true; }
      const k = 1000 / dz, tx = 540 - k * C0.x, ty = 960 + C0.sy - k * C0.y;
      const trs = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${k.toFixed(5)})`; if (L.tr !== trs) { L.el.style.transform = trs; L.tr = trs; }
    }
  }
  function hideSet(set) { if (set.vis) { set.el.style.display = "none"; set.vis = false; } }
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60); T_NOW = t;
    const st = stageAt(t), C0 = shot(t, st);
    for (const s of Object.values(SETS)) { if (s.name !== st) { hideSet(s); continue; } applySet(s, C0); if (st === "street") poseStreet(s, t); else poseShop(s, t); }
    bubbleAt(t, st, C0);
    const tp = Math.max(0, t - 1 / 30), p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.c : shot(tp, stageAt(tp));
    const k = 1000 / Math.max(120, 1300 - C0.z), vx = Math.abs(C0.x - p.x) * k, vy = Math.abs(C0.y - p.y) * k, same = stageAt(tp) === st;
    const bx = same && vx > 26 ? Math.min(28, (vx - 26) * 0.22) : 0, by = same && vy > 26 ? Math.min(20, (vy - 26) * 0.18) : 0, bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { $("#mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; lastBlur = bl; }
    lastCam = { t: tIn, c: C0 };
  }

  /* ================= the SPEECH BUBBLES (every in-scene line; the announcer is the big type instead) =================
     ja-sam-prvi v5: white matte, a dark outline, the tail at the speaker's mouth, PJS 800; pops in (0.12 s from the tail tip), gone
     at the line's end; screen-space, clamped into the safe zones (top ≥ 220, right ≤ 880 below y 650, bottom ≤ 1450). v10 = one
     bubble with three tails. */
  const BF = 48, BLH = 56, BPX = 32, BPY = 18, BMAXW = 700;
  const BUBS = Z.vo.filter((v) => v.who !== "ann").map((v) => ({ id: v.id, who: v.who === "all" ? ["b1", "b2", "b3"] : [v.who], text: v.say.replace(/"/g, "„").replace(/„([^„]*)„/g, "„$1“") }));
  function bubbleBuild() {
    const h = byId("bub");
    h.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><g id="bubTails"></g><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`
      + [0, 1, 2].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    const meas = byId("bubT0"), wOf = (s) => { meas.textContent = s; return meas.getComputedTextLength(); };
    /* round 1b: balanced wrap: the narrowest width that keeps the greedy line count (no lone last word), preferring a break after
       a sentence end (". " / "! " / "? ") when that split is at least as balanced */
    const wrapAt = (words, maxW) => { const lines = [""]; for (const w of words) { const cand = lines[lines.length - 1] ? lines[lines.length - 1] + " " + w : w; if (wOf(cand) > maxW && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = cand; } return lines; };
    for (const B of BUBS) { const words = B.text.split(" "); let lines = wrapAt(words, BMAXW - 2 * BPX);
      if (lines.length > 1) { let lo = Math.max(...words.map(wOf)), hi = BMAXW - 2 * BPX;
        for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; if (wrapAt(words, mid).length <= lines.length) hi = mid; else lo = mid; }
        lines = wrapAt(words, hi + 0.5);
        if (lines.length === 2) { const k = words.findIndex((w, i) => i < words.length - 1 && /[.!?]$/.test(w)); if (k >= 0) { const alt = [words.slice(0, k + 1).join(" "), words.slice(k + 1).join(" ")]; if (Math.max(...alt.map(wOf)) <= BMAXW - 2 * BPX) lines = alt; } } }
      B.lines = lines; B.w = Math.max(...lines.map(wOf)); }
    meas.textContent = "";
  }
  const projP = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = k * (wx - C0.x), dy = C0.sy + k * (wy - C0.y), r = C0.r * Math.PI / 180; return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r), k]; };
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
  let bubLast = "";
  function bubbleAt(t, st, C0) {
    const g = byId("bubG"); if (!g) return;
    const live = BUBS.filter((B) => t >= L0(B.id) - 0.02 && t < L1(B.id) + 0.06 && !(t >= c.webIn && t < c.outrage) && !FAN(t));
    const B = live[live.length - 1];
    if (!B || B.who.some((w) => !ANCH[w])) { if (bubLast !== "off") { g.setAttribute("opacity", 0); bubLast = "off"; } return; }
    const tips = B.who.map((w) => { const a = ANCH[w], [mx, my, k] = projP(a.Z, a.x, a.y, C0), [, hy] = projP(a.Z, a.x, a.y - 150, C0); return { x: clamp(mx, 60, 1020), y: clamp(my, 260, 1500), hy }; });
    const n = B.lines.length, W = B.w + 2 * BPX, H = n * BLH + 2 * BPY - 4;
    const hyMin = Math.min(...tips.map((p) => p.hy)), txm = tips.reduce((s, p) => s + p.x, 0) / tips.length;
    let bot = hyMin - 40, top = bot - H;
    if (top < 230) { top = 230; bot = top + H; }
    if (t < c.hookOff && B.id === "v01") { top = 540; bot = top + H; }
    const rMax = bot > 650 ? 868 : 1010;
    const cx = clamp(txm - 0.1 * W, 60 + W / 2, rMax - W / 2), L = cx - W / 2, R = cx + W / 2, r = 30;
    const tipsOK = tips.map((p) => ({ x: p.x, y: Math.max(p.y, bot + 40) }));
    const d = `M${f1(L + r)} ${f1(top)} H${f1(R - r)} Q${f1(R)} ${f1(top)} ${f1(R)} ${f1(top + r)} V${f1(bot - r)} Q${f1(R)} ${f1(bot)} ${f1(R - r)} ${f1(bot)} H${f1(L + r)} Q${f1(L)} ${f1(bot)} ${f1(L)} ${f1(bot - r)} V${f1(top + r)} Q${f1(L)} ${f1(top)} ${f1(L + r)} ${f1(top)}Z`;
    const tails = tipsOK.map((p) => { const bx = clamp(p.x, L + r + 26, R - r - 26); return `<path d="M${f1(bx - 22)} ${f1(bot - 8)} L${f1(p.x)} ${f1(Math.min(p.y, bot + 150))} L${f1(bx + 22)} ${f1(bot - 8)}Z" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`; }).join("");
    const ax = tipsOK[0].x, ay = Math.min(tipsOK[0].y, bot + 150), sc = B.id === "v01" ? 1 : backOut(clamp((t - L0(B.id) + 0.02) / 0.12));
    const key = d + tails + sc.toFixed(3) + B.id; if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d); byId("bubTails").innerHTML = tails;
    [0, 1, 2].forEach((i) => { const e = byId(`bubT${i}`), ln = B.lines[i] || ""; if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", f1(cx)); e.setAttribute("y", f1(top + BPY + BF * 0.86 + i * BLH)); });
    g.setAttribute("transform", `translate(${f1(ax)} ${f1(ay)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-ax)} ${f1(-ay)})`);
    g.setAttribute("opacity", 1);
  }

  /* ================= build + finish ================= */
  function build() {
    host().innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    shopSet("shop", false); streetSet("street"); shopSet("shopD", true);
    for (const s of Object.values(SETS)) { s.el.style.display = "none"; s.vis = false; }
  }
  function finish() {
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK };
  build();
})();
