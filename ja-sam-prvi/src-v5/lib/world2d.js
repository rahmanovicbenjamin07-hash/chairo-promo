/* lib/world2d.js — "Ja sam prvi" v2, drawn in 2D (the flat illustrated "ulica" language of zaradi-vise: solid matte fills, one soft
   shade, no outlines, chunky front-facing figures), shot with a 2.5D MULTIPLANE camera (engine from dijaspora-nova-2d).

   The camera: every set is a stack of flat drawn layers, each at its own depth Z (ref px; the reference plane is Z 1000):
       screen = (540 + sx, 960 + sy) + k · (p − (cx, cy)),   k = 1000 / (Z − cz)
   so a pan moves near layers faster than far ones (parallax), a dolly scales near layers faster, and a layer the camera passes
   (Z − cz < 60) has swept past the lens and is hidden. A layer may have a MOVING depth (zf(t)), a visibility (vf(t)), an opacity (of(t)).
   v2 sets (the loop chain of V2-STORY.md):
     STREET  Leo's from outside: last year's frame 0 (Emir + the wing mirror), the run, the crowd at the glass; this year 07:59 (the
             empty spot) and 10:00 (Emir walks past the queue, the door opens for him)
     SHOP    Leo's from inside: the 08:00 flood + Leo flattened (close), the time-lapse at the door, the slap at 20:00, the register,
             the calendar + the invitation; this year Leo cutting with the one push on the station phone
     MAMA    mama's living-room wall: the old wedding photo (the kum wild); at the end the new one next to it
     FLAT    Munich, three weeks before: Emir on the sofa (the phone comes in over it)
   Seek-safe: renderAt(t) is a pure function of t (no Math.random / Date.now / timers); it is driven by a proxy tween on the one
   "main" GSAP timeline (and by hf-seek); every attribute it touches is rewritten every frame. */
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
  let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const S = P2.SKIN;

  /* ================= colour: day → dusk → night (one drawing, three palettes) ================= */
  let NK = 0, SETN = "";   // the night amount of the set being drawn (0 day, .5 dusk, 1 night)
  const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const toHex = (a) => "#" + a.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, "0")).join("");
  const C = (h) => h;   // the drawing is in day colours; recol() maps a whole dusk/night layer at once (lit colours are rgb() and skip it)
  const night = (h) => { if (!NK || h[0] !== "#" || h.length !== 7) return h; const [r, g, b] = hex(h), k = NK;
    return toHex([r * (1 - 0.5 * k) + 22 * k + 18 * Math.max(0, 0.6 - Math.abs(k - 0.5)) , g * (1 - 0.46 * k) + 26 * k, b * (1 - 0.26 * k) + 48 * k]); };
  const rgb = (h) => { const [r, g, b] = hex(h); return `rgb(${r},${g},${b})`; };
  const LIT = (day, nt) => (NK >= 0.45 ? (nt[0] === "#" ? rgb(nt) : nt) : day);   // lit windows, bulbs, glows: switched on at dusk
  const recol = (html) => (NK ? html.replace(/#[0-9A-Fa-f]{6}\b/g, (m) => night(m)) : html);

  /* ================= drawing helpers (ref px) ================= */
  /* v3: the shop floor: a warm oak HERRINGBONE (matte, flat; one path per tone), a dark skirting on top; replaces the checkerboard */
  function floorWood(x0, x1, y0, y1, cw = 80, ph = 40) {
    const tones = ["#D2A673", "#C4955F", "#DDB485"], d = ["", "", ""], sl = cw * 0.5;
    for (let j = 0, x = x0; x < x1; j++, x += cw) {
      const up = j % 2 ? 1 : -1;
      for (let r = -1, y = y0 - ph; y < y1; r++, y += ph) {
        const yA = y + (up > 0 ? 0 : sl), yB = y + (up > 0 ? sl : 0), k = ((j * 2 + r * 3) % 3 + 3) % 3;
        d[k] += `M${x} ${yA}L${x + cw} ${yB}L${x + cw} ${yB + ph}L${x} ${yA + ph}Z`;
      }
    }
    let out = `<svg x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" overflow="hidden">`;
    out += rect(x0, y0, x1 - x0, y1 - y0, "#B98A58");
    d.forEach((p, k) => (out += `<path d="${p}" fill="${tones[k]}" stroke="#A97A4C" stroke-width="2.5" stroke-linejoin="round"/>`));
    return out + `</svg>` + rect(x0, y0, x1 - x0, 14, "#6B4527") + rect(x0, y0 + 14, x1 - x0, 6, "rgba(0,0,0,.10)");
  }
  const svgAt = (x0, y0, w, h, body, cls = "", id = "") => `<svg ${id ? `id="${id}"` : ""} class="lsvg ${cls}" style="left:${x0}px;top:${y0}px" width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rect = (x, y, w, h, f, rx = 0, ex = "") => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${ex}/>`;
  const circ = (x, y, r, f, ex = "") => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${f}" ${ex}/>`;
  const txt = (x, y, s, f, str, ex = "") => `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${s}" fill="${f}" text-anchor="middle" ${ex}>${str}</text>`;
  /* a snow cap along the top of a box (deterministic bumps) */
  const snowCap = (x, y, w, th = 16, col = "#F7F9FB") => { let d = `M${x - 4} ${y + 4}`; const n = Math.max(2, Math.round(w / 46));
    for (let i = 0; i <= n; i++) { const xx = x - 4 + (w + 8) * i / n; d += ` Q${f1(xx - (w + 8) / n / 2)} ${f1(y - th - ((i * 7) % 3) * 3)} ${f1(xx)} ${f1(y - th * 0.55)}`; }
    d += ` L${x + w + 4} ${y + 4} Z`; return `<path d="${d}" fill="${col}"/><path d="M${x - 4} ${y + 4} H${x + w + 4}" stroke="#DCE3EA" stroke-width="3"/>`; };
  const mound = (x, y, w, h, col = "#F4F6F8", sh = "#DCE3EA") => `<path d="M${x} ${y} Q${x + w * 0.15} ${y - h} ${x + w * 0.4} ${y - h * 0.8} Q${x + w * 0.62} ${y - h * 1.15} ${x + w * 0.82} ${y - h * 0.7} Q${x + w * 0.95} ${y - h * 0.5} ${x + w} ${y}Z" fill="${col}"/><path d="M${x + w * 0.5} ${y} Q${x + w * 0.75} ${y - h * 0.55} ${x + w} ${y}Z" fill="${sh}"/>`;


  /* ================= the figures ================= */
  const LOOK = {
    emirHome: { shirt: "#7C8BA3", top: "sweater", acc2: "#C9D2DE", hair: "curly", hairC: "#2a1a12", skin: S.b, pants: "#2B3A55", browC: "#2a1a12" },
    leo: { shirt: "#F4F4F0", top: "shirt", hair: "buzz", hairC: "#1a1310", beard: true, beardC: "#1a1310", apron: "#1E6B47", skin: S.b, pants: "#2B2B33", browC: "#1a1310" },
    leoClip: { shirt: "#F4F4F0", top: "shirt", hair: "buzz", hairC: "#1a1310", beard: true, beardC: "#1a1310", apron: "#1E6B47", skin: S.b, pants: "#2B2B33", browC: "#1a1310", clipper: true },
    /* the loud one: red beanie, a big moustache, a green puffer */
    loud: { shirt: "#2F6B4F", top: "puffer", beanie: "#C8343B", hair: "buzz", hairC: "#2a1d15", stache: "#2a1d15", skin: S.c, pants: "#3a3f4a", boot: "#3a2a20", scarf: "#E7C266", browC: "#2a1d15" },
  };
  /* the crowd: winter jackets, beanies, scarves (deterministic) */
  const JK = ["#5E6B3A", "#7A2E35", "#C9952E", "#2E7A78", "#6B7280", "#7A5234", "#3A3F4A", "#C2453F", "#2F5E46", "#5B4A8A", "#B8946A", "#3F6FB0", "#8C3A5A", "#4E6E8E"];
  const BN = [null, "#C8343B", "#6B7280", "#2B3A55", "#D9A33A", null, "#2E7A78", "#E9E4D8", null, "#7A2E35"];
  const SC = [null, "#E7C266", null, "#2F6B4F", "#C8343B", null, "#F2EFE6", null];
  const HR = ["short", "side", "buzz", "curly", "short", "bald", "side", "buzz"];
  const SKS = [S.a, S.b, S.c, S.a, S.d, S.b];
  /* v4: the crowd = Emir's TYPE ("pedeset ljudi kao ja"): home for December, a year without a cut: overgrown mops + beards, in
     different jackets / scarves / skin / hair colours (so: different people, the same type); a rare beanie over the mop */
  const HC = ["#2a1d15", "#4a3020", "#1b1512", "#6b4a2c", "#8a5a32", "#7a3b1e", "#3a2a1e", "#9a948c"];
  const qLook = (i) => { const hc = HC[(i * 3 + 1) % HC.length];
    return { shirt: JK[(i * 5 + 2) % JK.length], top: i % 4 === 3 ? "coat" : "puffer", acc2: "#E9E4D8", beanie: i % 6 === 4 ? BN[(i * 3 + 1) % BN.length] || "#6B7280" : null, scarf: SC[(i * 5) % SC.length],
      hair: ["wild", "wild", "long", "wild", "curly", "wild", "long", "wild"][i % 8], hairC: hc, skin: SKS[(i * 7) % SKS.length], pants: ["#2B3A55", "#3a3f4a", "#4a3c2e"][i % 3],
      beard: ["wild", true, "wild", "wild", true, "wild", true, "wild"][(i * 5) % 8], beardC: hc, browC: hc, boot: "#3a2a20" }; };
  /* the men who go home unshaved: the same jackets, no beanie, the wild mop */
  const wLook = (i) => Object.assign(qLook(i + 2), { beanie: null, hair: "wild", hairC: ["#2a1d15", "#4a3020", "#1b1512", "#6b4a2c"][i % 4] });
  /* the clients in Leo's chair (the time-lapse + this year's turnover): under the cape only the head shows */
  const cLook = (i) => ({ shirt: JK[(i * 3 + 1) % JK.length], hair: ["long", "curly", "side", "short", "fade", "buzz"][i % 6], hairC: ["#2a1d15", "#4a3020", "#1b1512", "#6b4a2c"][i % 4], skin: SKS[(i * 5 + 1) % SKS.length], beard: i % 4 === 1, beardC: "#2a1d15", pants: "#2B3A55" });

  /* the suitcase with a diaspora sticker (v3: a MIX of countries, not a wall of D: D A CH S NL SLO I F DK N B, flag + oval) */
  const tri = (x, y, a, b, c, vert) => vert ? rect(x, y, 18, 36, a) + rect(x + 18, y, 18, 36, b) + rect(x + 36, y, 18, 36, c) : rect(x, y, 54, 12, a) + rect(x, y + 12, 54, 12, b) + rect(x, y + 24, 54, 12, c);
  const FLAG = {
    D: (x, y) => tri(x, y, "#1b1b1b", "#C8343B", "#E7C266"),
    A: (x, y) => tri(x, y, "#C8343B", "#F7F5EE", "#C8343B"),
    CH: (x, y) => rect(x + 6, y, 40, 36, "#C8343B", 4) + rect(x + 22, y + 6, 8, 24, "#F7F5EE") + rect(x + 14, y + 14, 24, 8, "#F7F5EE"),
    S: (x, y) => rect(x, y, 54, 36, "#2F6BB0") + rect(x + 15, y, 9, 36, "#F2C94C") + rect(x, y + 13.5, 54, 9, "#F2C94C"),
    NL: (x, y) => tri(x, y, "#C8343B", "#F7F5EE", "#2B4DA0"),
    SLO: (x, y) => tri(x, y, "#F7F5EE", "#2B4DA0", "#C8343B") + `<path d="M${x + 8} ${y + 5} h14 v10 q0 7 -7 9 q-7 -2 -7 -9z" fill="#2B4DA0" stroke="#C8343B" stroke-width="1.5"/>` + `<path d="M${x + 10} ${y + 17} l5 -6 l5 6z" fill="#F7F5EE"/>`,
    I: (x, y) => tri(x, y, "#2E9147", "#F7F5EE", "#C8343B", true),
    F: (x, y) => tri(x, y, "#2B4DA0", "#F7F5EE", "#C8343B", true),
    B: (x, y) => tri(x, y, "#1b1b1b", "#E7C266", "#C8343B", true),
    DK: (x, y) => rect(x, y, 54, 36, "#C8343B") + rect(x + 15, y, 8, 36, "#F7F5EE") + rect(x, y + 14, 54, 8, "#F7F5EE"),
    N: (x, y) => rect(x, y, 54, 36, "#C8343B") + rect(x + 13, y, 12, 36, "#F7F5EE") + rect(x, y + 12, 54, 12, "#F7F5EE") + rect(x + 16, y, 6, 36, "#2B4DA0") + rect(x, y + 15, 54, 6, "#2B4DA0"),
  };
  const oval = (x, y, cc) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="19" fill="#F7F5EE"/><ellipse cx="${x}" cy="${y}" rx="30" ry="19" fill="none" stroke="#1b1b1b" stroke-width="3.5"/>` + txt(x, y + (cc.length > 2 ? 7 : 9), cc.length > 2 ? 19 : cc.length > 1 ? 22 : 26, "#1b1b1b", cc);
  const CC = ["D", "A", "CH", "S", "NL", "SLO", "I", "F", "DK", "D", "N", "A", "B", "CH"];
  const caseBody = (x, y, k) => { const col = ["#2A2F3A", "#B8333B", "#E2B04A", "#3F6FB0", "#2F6B4F", "#7A5234"][k % 6];
    return rect(x - 46, y - 190, 92, 180, col, 14) + rect(x + 22, y - 190, 24, 180, "rgba(0,0,0,.14)", 10)
      + `<path d="M${x - 28} ${y - 160} V${y - 40}" stroke="rgba(0,0,0,.16)" stroke-width="5" stroke-linecap="round"/>`
      + rect(x - 8, y - 260, 8, 74, "#8E979D") + rect(x + 8, y - 260, 8, 74, "#8E979D") + rect(x - 14, y - 268, 36, 14, "#5E676D", 6)
      + circ(x - 30, y - 6, 10, "#2a2a2a") + circ(x + 30, y - 6, 10, "#2a2a2a"); };
  const suitcase = (x, y, k, cc0) => { const cc = cc0 || CC[k % CC.length];
    if (k % 4 === 2) return caseWithBag(x, y, k, cc, ["#1F2A44", "#2B2B33", "#4A4F5A"][Math.floor(k / 4) % 3]);   // v4: some carry the suit too
    return caseBody(x, y, k) + FLAG[cc](x - 30, y - 170) + oval(x - 2, y - 92, cc)
      + `<ellipse cx="${x}" cy="${y + 2}" rx="56" ry="7" fill="rgba(0,0,0,.14)"/>`; };
  /* v3: Emir's own suitcase (Munich: D): the wedding SUIT hangs on it: a hanger hooked over the handle, the navy garment bag with
     a clear window (the white shirt, the black lapels, the bow tie) down the front; the D sticker stays visible under it */
  const emirCase = (x, y) => caseWithBag(x, y, 0, "D", "#1F2A44");
  function caseWithBag(x, y, k, cc, bag) { return caseBody(x, y, k) + oval(x - 2, y - 52, cc)
    + `<path d="M${x + 4} ${y - 250} V${y - 276} q0 -14 12 -14 q12 0 12 12" stroke="#8E979D" stroke-width="5" fill="none" stroke-linecap="round"/>`
    + `<path d="M${x + 4} ${y - 252} L${x - 40} ${y - 228} H${x + 48} Z" fill="#6B4527"/>`
    + rect(x - 46, y - 236, 100, 150, bag, 14) + rect(x - 46, y - 236, 20, 150, "rgba(0,0,0,.18)", 9)
    + rect(x - 26, y - 222, 62, 78, "#E9EEF3", 9) + `<path d="M${x + 5} ${y - 218} L${x - 7} ${y - 186} L${x + 5} ${y - 150} L${x + 17} ${y - 186}Z" fill="#FFFFFF"/>`
    + `<path d="M${x - 22} ${y - 218} L${x + 5} ${y - 150} L${x - 22} ${y - 146}Z M${x + 32} ${y - 218} L${x + 5} ${y - 150} L${x + 32} ${y - 146}Z" fill="#141414"/>`
    + `<path d="M${x - 6} ${y - 204} L${x + 5} ${y - 198} L${x - 6} ${y - 192}Z M${x + 16} ${y - 204} L${x + 5} ${y - 198} L${x + 16} ${y - 192}Z" fill="#141414"/>` + circ(x + 5, y - 198, 3.5, "#141414")
    + `<path d="M${x + 5} ${y - 136} V${y - 92}" stroke="#3a4a6a" stroke-width="3"/>`
    + `<ellipse cx="${x}" cy="${y + 2}" rx="56" ry="7" fill="rgba(0,0,0,.14)"/>`; }
  /* a figure box + (optional) its suitcase standing next to it, in ONE positioned box (they move together) */
  const withCase = (id, L, x, y, k, side = 1, back = false, body = null) => P2.el(id, L, x, y, back).replace(/<\/div>$/, `<svg width="140" height="300" viewBox="0 0 140 300" style="position:absolute;left:${side > 0 ? 128 : -110}px;top:${432 - 290}px;overflow:visible" xmlns="http://www.w3.org/2000/svg">${body || suitcase(70, 290, k)}</svg></div>`);

  /* ================= the CARS (rear view): snowy, tail lights, a big readable foreign plate, exhaust ================= */
  /* v3: plates from all over the diaspora (NL plates are yellow; CH has no EU band) */
  const PLATES = [["CH", "ZH 52 918"], ["D", "M · EK 2612"], ["S", "KAF 387"], ["A", "W 41.207 K"], ["NL", "GB-387-K"], ["SLO", "LJ BH-387"], ["I", "GA 387 BH"], ["F", "AB-387-BH"], ["DK", "BH 38 712"], ["N", "EB 38712"]];
  const CARC = ["#2E3440", "#8E2F34", "#D9D4C7", "#2F5E8E", "#5C6670", "#1F4A3A", "#B7B9BC", "#6E2A3C", "#C9A04A"];
  function carRear(x, yb, k, w = 620) {
    const h = 400, col = C(CARC[k % CARC.length]), [cc, num] = PLATES[k % PLATES.length], x0 = x - w / 2;
    const glass = C(LIT("#3E5468", "#2C3B52"));
    let s = `<ellipse cx="${x}" cy="${yb + 6}" rx="${w * 0.52}" ry="16" fill="rgba(0,0,0,.2)"/>`;
    s += rect(x0 + 40, yb - 70, 96, 74, C("#1c1f24"), 16) + rect(x0 + w - 136, yb - 70, 96, 74, C("#1c1f24"), 16);   // tyres
    s += `<path d="M${x0 + 70} ${yb - 250} Q${x0 + 96} ${yb - h} ${x0 + 170} ${yb - h} L${x0 + w - 170} ${yb - h} Q${x0 + w - 96} ${yb - h} ${x0 + w - 70} ${yb - 250}Z" fill="${col}"/>`;   // the cabin
    s += `<path d="M${x0 + 96} ${yb - 258} Q${x0 + 116} ${yb - h + 24} ${x0 + 180} ${yb - h + 24} L${x0 + w - 180} ${yb - h + 24} Q${x0 + w - 116} ${yb - h + 24} ${x0 + w - 96} ${yb - 258}Z" fill="${glass}"/>`;
    s += `<path d="M${x0 + 150} ${yb - h + 40} L${x0 + 196} ${yb - h + 40} L${x0 + 150} ${yb - 270}Z" fill="rgba(255,255,255,.14)"/>`;
    s += rect(x0 + 10, yb - 262, w - 20, 210, col, 34);   // the body
    s += rect(x0 + 10, yb - 262, w - 20, 30, "rgba(255,255,255,.1)", 20);
    s += rect(x0 + w - 70, yb - 262, 60, 210, "rgba(0,0,0,.12)", 30);
    s += rect(x0 + 24, yb - 228, 104, 52, C("#B8262E"), 14) + rect(x0 + 34, yb - 220, 48, 22, C(LIT("#E2545A", "#FF8A80")), 8);   // tail lights
    s += rect(x0 + w - 128, yb - 228, 104, 52, C("#B8262E"), 14) + rect(x0 + w - 82, yb - 220, 48, 22, C(LIT("#E2545A", "#FF8A80")), 8);
    s += rect(x0 + 4, yb - 110, w - 8, 64, C("#24272c"), 20);   // the bumper
    /* the plate (EU band; the Swiss one is plain white with a red shield) — big and matte */
    const pw = 270, ph = 66, px = x - pw / 2, py = yb - 196;
    s += rect(px - 6, py - 6, pw + 12, ph + 12, C("#2a2a2a"), 10) + rect(px, py, pw, ph, C(cc === "NL" ? "#F2C94C" : "#F7F5EE"), 7);
    if (cc === "CH") s += rect(px + 8, py + 12, 30, 40, C("#C8343B"), 6);
    else s += rect(px, py, 38, ph, C("#2B4DA0"), 7) + rect(px + 30, py, 8, ph, C("#2B4DA0")) + `<text x="${px + 19}" y="${py + 56}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${cc.length > 2 ? 16 : 22}" fill="${C("#F7F5EE")}" text-anchor="middle" ${cc.length > 2 ? 'textLength="32" lengthAdjust="spacingAndGlyphs"' : ""}>${cc}</text>` + `<g fill="${C("#F2CF4A")}">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => circ(px + 19 + 11 * Math.cos(i * 0.785), py + 22 + 11 * Math.sin(i * 0.785), 2.2, C("#F2CF4A"))).join("")}</g>`;
    s += `<text x="${px + 42 + (pw - 46) / 2}" y="${py + 50}" font-family="Plus Jakarta Sans" font-weight="800" font-size="44" fill="${C("#141414")}" text-anchor="middle" textLength="${pw - 66}" lengthAdjust="spacingAndGlyphs">${num}</text>`;
    s += snowCap(x0 + 90, yb - h + 4, w - 180, 26) + snowCap(x0 + 20, yb - 262, w - 40, 14);
    s += rect(x0 + 60, yb - 50, 30, 16, C("#5E676D"), 6);   // the exhaust pipe
    return s;
  }

  /* ================= layer + set machinery ================= */
  const SETS = {};
  const host = () => $("#w2d");
  function makeSet(name, layers) {
    const el = document.createElement("div");
    el.className = "set"; el.id = `set-${name}`;
    const L = [];
    for (const ly of layers) {
      const d = document.createElement("div");
      if (ly.snow) { d.className = "snow"; d.style.backgroundImage = SNOWTILE[ly.snow]; L.push({ el: d, Z: ly.Z, snow: ly.snow, size: [0, 220, 340, 520, 700][ly.snow], v: [0, 70, 150, 300, 520][ly.snow], of: ly.of }); }
      else { d.className = "layer"; d.innerHTML = ly.html; L.push({ el: d, Z: ly.Z, zf: ly.zf, vf: ly.vf, of: ly.of }); }
      if (ly.id) d.id = ly.id;
      el.appendChild(d);
    }
    host().appendChild(el);
    SETS[name] = { name, el, L, alpha: -1, vis: null };
    return SETS[name];
  }
  /* the snow tiles: 3 depth layers (far: small + slow; near: big + fast) + a 4th, dense and big, for the snow whip at the turn */
  const SNOWTILE = [null];
  for (const [n, sz, r0, r1, op] of [[22, 220, 2, 3.5, 0.85], [16, 340, 4, 6.5, 0.92], [9, 520, 8, 13, 0.95], [26, 700, 12, 26, 0.97]]) {
    let b = ""; for (let i = 0; i < n; i++) b += `<circle cx="${(rnd() * sz).toFixed(1)}" cy="${(rnd() * sz).toFixed(1)}" r="${(r0 + rnd() * (r1 - r0)).toFixed(1)}" fill="#F8FAFC" fill-opacity="${op}"/>`;
    SNOWTILE.push(`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${sz}" height="${sz}">${b}</svg>`)}")`);
  }

  /* ================= the STREET pieces (Leo's Barbershop from outside, Sarajevo) ================= */
  const GY = 600;          // the pavement (ground) line, ref px
  const RY = 640;          // the road (a curb lower)
  const DOOR = { x0: 430, x1: 610, y0: 100 }, WIN = { x0: -380, x1: 380, y0: 90, y1: 450 };
  const slotX = (k) => 330 - 125 * k;
  const MIRW = { x: -2762, y: 250, s: 0.56 };   // frame 0's wall mirror on the kiosk wall
  const BLD = [   // [x0, x1, top, wall, accent, kind]
    [-5600, -4300, -980, "#9AB8C9", "#6F8FA3", "flats"], [-4300, -2900, -900, "#B9C7A5", "#7F9A6A", "flats"], [-2900, -1600, -1240, "#E0A08C", "#B86A55", "kiosk"],
    [-1600, -420, -860, "#EBCB98", "#C8963E", "pekara"], [-420, 820, -1060, "#EFD3AE", "#C99A6A", "leo"], [820, 2000, -960, "#BFD8C8", "#6FA287", "flats"],
    [2000, 3300, -1220, "#E7D7B2", "#B89A5E", "flats"], [3300, 4600, -900, "#D6B3C9", "#A07A92", "flats"],
  ];
  function upperFloors(x0, x1, top, wall, acc) {
    let s = rect(x0, top, x1 - x0, 10 - top + 4, C(wall));
    s += rect(x1 - 70, top, 70, 10 - top, "rgba(0,0,0,.06)");
    s += rect(x0 - 16, top - 30, x1 - x0 + 32, 44, C(acc), 4) + snowCap(x0 - 16, top - 30, x1 - x0 + 32, 26);
    s += rect(x0, -40, x1 - x0, 50, C(acc));   // the band over the ground floor
    const n = Math.max(2, Math.floor((x1 - x0) / 300)), ww = 140, wh = 200;
    for (let r = 0; r < 3; r++) {
      const wy = -300 - r * 300; if (wy - 40 < top + 60) break;
      for (let i = 0; i < n; i++) {
        const wx = x0 + (x1 - x0) * (i + 0.5) / n - ww / 2, lit = ((r * 3 + i * 5 + Math.round(x0)) % 4 === 0);
        s += rect(wx - 12, wy - 12, ww + 24, wh + 24, C("#F4EFE2"), 6) + rect(wx, wy, ww, wh, C(LIT("#BFD9E8", lit ? "#F6C76A" : "#5E7298")), 3);
        s += `<path d="M${wx} ${wy + wh} L${wx + ww} ${wy} L${wx + ww} ${wy + 60} L${wx + 60} ${wy + wh}Z" fill="rgba(255,255,255,${NK > 0.45 ? 0.06 : 0.22})"/>`;
        s += rect(wx + ww / 2 - 4, wy, 8, wh, C("#F4EFE2")) + (lit && NK > 0.45 ? rect(wx + 6, wy + 6, 34, wh - 12, C("#E0884A"), 3) : rect(wx + 6, wy + 6, 30, wh - 12, C("#E9E1D0"), 3));
        s += rect(wx - 20, wy + wh + 10, ww + 40, 16, C("#E4DCCB"), 3) + snowCap(wx - 20, wy + wh + 10, ww + 40, 12);
      }
    }
    return s;
  }
  function groundFloor(x0, x1, wall, acc, kind) {
    let s = rect(x0, 0, x1 - x0, GY, C(wall)) + rect(x0, GY - 30, x1 - x0, 30, "rgba(0,0,0,.08)");
    const w = x1 - x0;
    if (kind === "pekara") {
      s += rect(x0 + 60, 120, w - 300, 330, C("#2B2F36"), 8) + rect(x0 + 74, 134, w - 328, 302, C(LIT("#F3D9A8", "#F6C76A")), 4);
      for (let i = 0; i < 7; i++) s += `<ellipse cx="${x0 + 150 + i * 120}" cy="${380 - (i % 2) * 40}" rx="48" ry="26" fill="${C("#C8873E")}"/><path d="M${x0 + 120 + i * 120} ${372 - (i % 2) * 40} q12 -10 24 0 m10 0 q12 -10 24 0" stroke="${C("#E8B46A")}" stroke-width="5" fill="none"/>`;
      s += rect(x0 + 74, 300, w - 328, 12, C("#9A6B43"));
      s += rect(x1 - 210, 130, 150, GY - 130, C("#6B4527"), 6) + rect(x1 - 196, 146, 122, 250, C(LIT("#BFD9E8", "#F6C76A")), 4) + circ(x1 - 84, 420, 8, C("#E2B550"));
      /* the awning (red + cream stripes) and the PEKARA sign */
      let aw = ""; for (let i = 0; i < 12; i++) aw += rect(x0 + 30 + i * (w - 60) / 12, 40, (w - 60) / 12, 70, C(i % 2 ? "#F4EFE2" : "#C8343B"));
      s += aw + `<path d="M${x0 + 30} 110 ${Array.from({ length: 12 }, (_, i) => `Q${x0 + 30 + (i + 0.5) * (w - 60) / 12} 134 ${x0 + 30 + (i + 1) * (w - 60) / 12} 110`).join(" ")}Z" fill="${C("#C8343B")}"/>` + snowCap(x0 + 30, 40, w - 60, 16);
      s += rect(x0 + 200, -30, w - 400, 64, C("#7A2E35"), 8) + txt(x0 + w / 2, 20, 50, C("#F3D98E"), "PEKARA");
    } else if (kind === "kiosk") {
      /* v3: the kiosk window starts further right: the plain wall on its left carries frame 0's mirror (MIRW) */
      s += rect(x0 + 440, 140, w - 520, 300, C("#2B2F36"), 6) + rect(x0 + 454, 154, w - 548, 272, C(LIT("#CFE3EA", "#F6C76A")), 4);
      for (let i = 0; i < 4; i++) s += rect(x0 + 480 + i * 170, 190, 120, 160, C(["#E04848", "#3F6FB0", "#F2C230", "#2E9147"][i]), 4) + rect(x0 + 490 + i * 170, 210, 100, 18, "rgba(255,255,255,.5)", 4);
      s += wallMirror(MIRW.x, MIRW.y, MIRW.s);
      s += rect(x0 + 60, 40, w - 120, 70, C("#2E7A78"), 8) + txt(x0 + w / 2, 92, 46, C("#F2EFE6"), "TRAFIKA");
      s += snowCap(x0 + 60, 40, w - 120, 14);
    } else {
      /* an apartment entrance + a closed shop */
      s += rect(x0 + 120, 170, 220, GY - 170, C("#6B4527"), 8) + rect(x0 + 140, 190, 80, 180, C(LIT("#BFD9E8", "#F6C76A")), 4) + rect(x0 + 240, 190, 80, 180, C(LIT("#BFD9E8", "#F6C76A")), 4);
      s += rect(x0 + 110, 140, 240, 30, C(acc), 4) + snowCap(x0 + 110, 140, 240, 12);
      s += rect(x0 + 440, 140, w - 560, 300, C("#8E979D"), 6);
      for (let y = 150; y < 440; y += 22) s += rect(x0 + 440, y, w - 560, 4, C("#7A8389"));
      s += rect(x0 + 440, 440, w - 560, 30, C("#5E676D"));
    }
    s += rect(x0, 450, x1 - x0, 6, "rgba(0,0,0,.05)");
    return s;
  }
  /* Leo's shop front: the facade with the window + doorway cut out (the interior shows through), the sign + bulbs, the pole */
  function leoFront() {
    const x0 = -420, x1 = 820;
    let s = `<path fill-rule="evenodd" fill="${C("#F6F4EA")}" d="M${x0} 0 H${x1} V${GY} H${x0}Z M${WIN.x0} ${WIN.y0} H${WIN.x1} V${WIN.y1} H${WIN.x0}Z M${DOOR.x0} ${DOOR.y0} H${DOOR.x1} V${GY} H${DOOR.x0}Z"/>`;
    for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) { const dx = x0 + 60 + i * 140, dy = 40 + j * 0; if (dx > WIN.x0 - 30 && dx < DOOR.x1 + 30) continue; s += `<path d="M${dx} ${dy + 20} l18 18 l-18 18 l-18 -18Z" fill="${C("#DCE3D6")}"/>`; }
    s += rect(x0, WIN.y1, DOOR.x0 - x0, GY - WIN.y1, C("#22764F")) + rect(x0, WIN.y1, DOOR.x0 - x0, 14, C("#D9B45E"));
    for (let i = 0; i < 5; i++) s += rect(x0 + 30 + i * 160, WIN.y1 + 36, 130, 90, C("#1A6142"), 6);
    s += rect(DOOR.x1, WIN.y1, x1 - DOOR.x1, GY - WIN.y1, C("#22764F")) + rect(DOOR.x1, WIN.y1, x1 - DOOR.x1, 14, C("#D9B45E"));
    /* the window frame (green + gold), mullion, glass, the lettering on the glass */
    s += `<path fill-rule="evenodd" fill="${C("#1A6142")}" d="M${WIN.x0 - 18} ${WIN.y0 - 18} H${WIN.x1 + 18} V${WIN.y1 + 6} H${WIN.x0 - 18}Z M${WIN.x0} ${WIN.y0} H${WIN.x1} V${WIN.y1} H${WIN.x0}Z"/>`;
    s += rect(WIN.x0, WIN.y0, WIN.x1 - WIN.x0, WIN.y1 - WIN.y0, LIT("rgba(196,226,240,.26)", "rgba(255,214,150,.12)"));
    s += `<path d="M${WIN.x0 + 60} ${WIN.y1} L${WIN.x0 + 260} ${WIN.y0} L${WIN.x0 + 330} ${WIN.y0} L${WIN.x0 + 130} ${WIN.y1}Z M${WIN.x0 + 400} ${WIN.y1} L${WIN.x0 + 560} ${WIN.y0} L${WIN.x0 + 590} ${WIN.y0} L${WIN.x0 + 430} ${WIN.y1}Z" fill="rgba(255,255,255,.16)"/>`;
    s += rect(-9, WIN.y0, 18, WIN.y1 - WIN.y0, C("#1A6142"));
    s += `<text x="${(WIN.x0 + WIN.x1) / 2}" y="${WIN.y0 + 56}" font-family="Plus Jakarta Sans" font-weight="800" font-size="34" fill="${C("#D9B45E")}" text-anchor="middle" letter-spacing="3">FADE · BRADA · STYLING</text>`;
    s += rect(WIN.x0 - 26, WIN.y1, WIN.x1 - WIN.x0 + 52, 18, C("#E9E4D8"), 3) + snowCap(WIN.x0 - 26, WIN.y1, WIN.x1 - WIN.x0 + 52, 12);
    /* the doorway frame */
    s += `<path fill-rule="evenodd" fill="${C("#1A6142")}" d="M${DOOR.x0 - 20} ${DOOR.y0 - 20} H${DOOR.x1 + 20} V${GY} H${DOOR.x0 - 20}Z M${DOOR.x0} ${DOOR.y0} H${DOOR.x1} V${GY} H${DOOR.x0}Z"/>`;
    s += rect(DOOR.x0 - 20, DOOR.y0 - 20, DOOR.x1 - DOOR.x0 + 40, 8, C("#D9B45E"));
    /* the barber pole (its stripes scroll: #pole-st) */
    s += rect(668, 120, 64, 20, C("#D9B45E"), 8) + rect(668, 430, 64, 20, C("#D9B45E"), 8) + rect(676, 140, 48, 290, C("#F7F7F3"), 4);
    s += `<defs><clipPath id="poleclip${SETN}"><rect x="676" y="140" width="48" height="290" rx="4"/></clipPath></defs><g clip-path="url(#poleclip${SETN})"><g class="polest">${Array.from({ length: 12 }, (_, i) => `<path d="M676 ${100 + i * 40} L724 ${76 + i * 40} L724 ${92 + i * 40} L676 ${116 + i * 40}Z" fill="${C(i % 2 ? "#2B4DA0" : "#C8343B")}"/>`).join("")}</g></g>`;
    s += rect(676, 140, 14, 290, "rgba(255,255,255,.22)") + circ(700, 112, 16, C("#D9B45E")) + rect(640, 268, 36, 10, C("#8E979D"));
    /* the sign: a green box, a gold rim, gold letters, marquee bulbs (they chase: .bl.b0/1/2) */
    s += rect(-400, -210, 1220, 196, C("#0B4A30"), 10) + rect(-392, -204, 1204, 182, C("#135E3E"), 8) + `<rect x="-380" y="-192" width="1180" height="158" rx="6" fill="none" stroke="${C("#D9B45E")}" stroke-width="7"/>`;
    s += `<defs><linearGradient id="gold${SETN}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${C("#F3D98E")}"/><stop offset="1" stop-color="${C("#C99A44")}"/></linearGradient></defs>`;
    s += `<text x="210" y="-76" font-family="Plus Jakarta Sans" font-weight="800" font-size="112" fill="url(#gold${SETN})" text-anchor="middle" textLength="1060" lengthAdjust="spacingAndGlyphs">LEO'S BARBERSHOP</text>`;
    for (let i = 0; i < 22; i++) for (const by of [-200, -26]) { const bx = -370 + i * 55, k = (i + (by > -100 ? 1 : 0)) % 3; s += circ(bx, by, 6, C("#6E6343")) + `<g class="bl b${k}">${circ(bx, by, 9, LIT("#FFE7A0", "#FFE7A0"), 'opacity=".45"')}${circ(bx, by, 5.5, LIT("#FFF8DC", "#FFFBEA"))}</g>`; }
    s += snowCap(-400, -210, 1220, 22);
    /* the string lights under the sign (a sag between hooks; bulbs red/gold/green twinkle) */
    for (let seg = 0; seg < 6; seg++) {
      const a = -420 + seg * 206.7, b = a + 206.7, my = 40;
      s += `<path d="M${a} 14 Q${(a + b) / 2} ${my + 30} ${b} 14" stroke="${C("#3a3a3a")}" stroke-width="3" fill="none"/>`;
      for (let j = 1; j < 6; j++) { const u = j / 6, bx = lerp(a, b, u), by2 = 14 + 2 * u * (1 - u) * (my + 30 - 14) * 2 * 0.5 + 4; s += `<g class="sl s${(seg + j) % 3}">${circ(bx, by2 + 8, 8, ["#E04848", "#F2C94C", "#3DAA55"][(seg + j) % 3])}</g>`; }
    }
    /* the wall lamp */
    s += rect(770, 90, 12, 40, C("#3a3a3a")) + `<path d="M752 130 H800 L792 170 H760Z" fill="${C("#2B2F36")}"/>` + rect(764, 150, 24, 16, LIT("#FFF3C4", "#FFE7A0"), 3);
    return s;
  }
  /* the glass door (hinged on its left, x 430): frame, glass, the hanging OTVORENO/ZATVORENO sign, the handle, the lock + key */
  function doorPanel(id) {
    const w = DOOR.x1 - DOOR.x0, h = GY - DOOR.y0;
    const body = `<path fill-rule="evenodd" fill="${C("#1E6B47")}" d="M0 0 H${w} V${h} H0Z M16 16 H${w - 16} V${h - 90} H16Z"/>`
      + rect(16, 16, w - 32, h - 106, LIT("rgba(196,226,240,.28)", "rgba(255,214,150,.14)")) + `<path d="M30 ${h - 100} L${w - 50} 20 L${w - 26} 20 L40 ${h - 80}Z" fill="rgba(255,255,255,.17)"/>`
      + rect(0, h - 90, w, 90, C("#1A6142")) + rect(0, h - 90, w, 8, C("#D9B45E")) + rect(10, h - 70, w - 20, 54, C("#145338"), 4)
      + `<path d="M${w / 2 - 50} 150 L${w / 2} 172 M${w / 2 + 50} 150 L${w / 2} 172" stroke="${C("#3a3a3a")}" stroke-width="2.5" fill="none"/>` + circ(w / 2, 148, 6, C("#cfd6da"))
      + `<g transform="translate(0 122)"><g class="dsign"><g class="dsO">${rect(w / 2 - 78, 48, 156, 66, C("#F7F5EE"), 8)}${rect(w / 2 - 78, 48, 156, 66, "none", 8, `stroke="${C("#2E9147")}" stroke-width="5"`)}<text x="${w / 2}" y="94" font-family="Plus Jakarta Sans" font-weight="800" font-size="30" fill="${C("#2E9147")}" text-anchor="middle" textLength="130" lengthAdjust="spacingAndGlyphs">OTVORENO</text></g>`
      + `<g class="dsZ" opacity="0">${rect(w / 2 - 78, 48, 156, 66, C("#F7F5EE"), 8)}${rect(w / 2 - 78, 48, 156, 66, "none", 8, `stroke="${C("#C8343B")}" stroke-width="5"`)}<text x="${w / 2}" y="94" font-family="Plus Jakarta Sans" font-weight="800" font-size="30" fill="${C("#C8343B")}" text-anchor="middle" textLength="134" lengthAdjust="spacingAndGlyphs">ZATVORENO</text></g></g></g>`
      + rect(w - 34, 200, 14, 110, C("#D9B45E"), 7) + rect(w - 40, 196, 26, 10, C("#B98A34"), 4) + rect(w - 40, 304, 26, 10, C("#B98A34"), 4)
      + circ(w - 27, 344, 14, C("#B98A34")) + circ(w - 27, 344, 9, C("#8E979D")) + `<g class="key">${rect(w - 30, 330, 6, 28, C("#E7C266"), 2)}${circ(w - 27, 324, 10, C("#E7C266"))}${circ(w - 27, 324, 4, C("#B98A34"))}</g>`;
    return `<div class="door" id="${id}" style="left:${DOOR.x0}px;top:${DOOR.y0}px;width:${w}px;height:${h}px">${`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${body}</svg>`}</div>`;
  }
  /* the shop interior (seen through the window + the doorway): mirror, chair, price board, wall clock, lamps, checker floor */
  function shopInside(forStreet) {
    let s = rect(-1400, -400, 2900, 1300, C("#F3EFE0")) + rect(-1400, 420, 2900, 140, C("#22764F")) + rect(-1400, 420, 2900, 10, C("#D9B45E"));
    for (let i = -9; i < 11; i++) for (let j = 0; j < 4; j++) s += `<path d="M${i * 140 + 70 * (j % 2)} ${-60 + j * 110} l16 16 l-16 16 l-16 -16Z" fill="${C("#E2E6D8")}"/>`;
    s += floorWood(-1400, 1500, 560, 960, 60, 30);
    /* the gold arched mirror with bulbs + the counter + the green chair */
    const mx = -150;
    s += `<path d="M${mx - 150} 400 V120 Q${mx - 150} -30 ${mx} -30 Q${mx + 150} -30 ${mx + 150} 120 V400Z" fill="${C("#D9B45E")}"/><path d="M${mx - 128} 392 V124 Q${mx - 128} -8 ${mx} -8 Q${mx + 128} -8 ${mx + 128} 124 V392Z" fill="${C("#CFE3EA")}"/><path d="M${mx - 100} 380 L${mx + 60} -4 L${mx + 100} 10 L${mx - 60} 390Z" fill="rgba(255,255,255,.3)"/>`;
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1 - i / 8); s += circ(mx + 140 * Math.cos(a), 110 - 130 * Math.sin(a), 8, LIT("#FFF3C4", "#FFF8DC")); }
    s += rect(mx - 190, 400, 380, 30, C("#9A6B43"), 4) + rect(mx - 170, 430, 340, 130, C("#7A5234"));
    s += rect(mx - 70, 250, 140, 190, C("#1E5A3C"), 30) + rect(mx - 90, 420, 180, 50, C("#26805A"), 14) + rect(mx - 10, 470, 20, 90, C("#8E979D")) + rect(mx - 60, 550, 120, 14, C("#5E676D"), 6);
    /* the price board */
    const P = [["Fade", "15 KM"], ["Šišanje", "15 KM"], ["Brada", "8 KM"]];
    s += rect(150, 20, 260, 250, C("#6B4527"), 8) + rect(162, 32, 236, 226, C("#24302A"), 4) + txt(280, 86, 40, C("#F3D98E"), "CIJENE");
    P.forEach(([n, p], i) => { s += `<text x="180" y="${136 + i * 44}" font-family="Plus Jakarta Sans" font-weight="700" font-size="28" fill="${C("#F2EFE6")}">${n}</text><text x="384" y="${136 + i * 44}" font-family="Plus Jakarta Sans" font-weight="700" font-size="28" fill="${C("#F3D98E")}" text-anchor="end">${p}</text>`; });
    /* the wall clock (its hands turn: .ch-h / .ch-m) */
    s += circ(80, 40, 74, C("#C8343B")) + circ(80, 40, 62, C("#FFFDF6"));
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += rect(80 + 50 * Math.sin(a) - 3, 40 - 50 * Math.cos(a) - 3, 6, 6, C("#1b2b45"), 2); }
    s += `<g class="ch-h"><rect x="76" y="2" width="8" height="42" rx="4" fill="${C("#1b2b45")}"/></g><g class="ch-m"><rect x="77.5" y="-14" width="5" height="58" rx="2.5" fill="${C("#C8343B")}"/></g>` + circ(80, 40, 7, C("#1b2b45"));
    /* lamps + a plant + a shelf */
    for (const lx of [-150, 300, 700]) s += rect(lx - 2, -400, 4, 330, C("#6b6b6b")) + `<path d="M${lx - 56} -26 Q${lx - 56} -76 ${lx} -78 Q${lx + 56} -76 ${lx + 56} -26Z" fill="${C("#1D3F6E")}"/>` + `<ellipse cx="${lx}" cy="-22" rx="26" ry="8" fill="${LIT("#FFF3C4", "#FFF8DC")}"/>`;
    s += rect(760, 380, 90, 110, C("#B86A45"), 8) + circ(780, 360, 40, C("#2E9147")) + circ(830, 340, 46, C("#3DAA55")) + circ(800, 300, 40, C("#2E9147"));
    s += rect(-560, 120, 260, 14, C("#9A6B43")) + [0, 1, 2, 3, 4].map((i) => rect(-550 + i * 50, 60 + (i % 2) * 10, 30, 60 - (i % 2) * 10, C(["#3F6FB0", "#E04848", "#F2C230", "#2E9147", "#8E5BD0"][i]), 6)).join("");
    return s;
  }

  /* ================= v2: the people of the story ================= */
  Object.assign(LOOK, {
    /* Emir LAST year: the wild mop + the wild beard, a navy puffer, the red scarf (+ the suit bag + the suitcase, see emirWild()) */
    emirWild: { shirt: "#2B3A55", top: "puffer", acc2: "#C9D2DE", hair: "wild", hairC: "#2a1a12", beard: "wild", beardC: "#2a1a12", skin: S.b, pants: "#2B2B33", scarf: "#C8343B", browC: "#2a1a12", boot: "#3a2a20" },
    /* Emir THIS year: the fresh fade, a camel coat, the same red scarf */
    emirNeat: { shirt: "#B98A5E", top: "coat", acc2: "#E9E4D8", hair: "fade", hairC: "#2a1a12", skin: S.b, pants: "#2B2B33", scarf: "#C8343B", browC: "#2a1a12", boot: "#3a2a20" },
    /* Emir in Munich, three weeks before: the hair already long again, a home sweater */
    emirLong: { shirt: "#7C8BA3", top: "sweater", acc2: "#C9D2DE", hair: "long", hairC: "#2a1a12", skin: S.b, pants: "#2B3A55", browC: "#2a1a12" },
    leoBack: { shirt: "#F4F4F0", top: "shirt", hair: "buzz", hairC: "#1a1310", skin: S.b, pants: "#2B2B33" },
    /* Mama at home: a cardigan, grey hair in a bun (no headscarf: no religious markers) */
    mama: { shirt: "#B5656B", top: "cardigan", acc2: "#F4EEE2", hair: "bun", hairC: "#A9A39B", skin: S.a, pants: "#4a3c2e", browC: "#6b625a" },
    /* the wedding photos: suits, the white dress, flowers, a cake; nothing religious */
    wMama: { shirt: "#7A2E35", top: "cardigan", acc2: "#F4EEE2", hair: "bun", hairC: "#8E8780", skin: S.a, pants: "#4a3c2e", browC: "#6b625a" },
    wTata: { shirt: "#3A3F4A", top: "suit", acc2: "#F7F7F3", hair: "short", hairC: "#9A948C", stache: "#8E8780", skin: S.c, pants: "#2B2B33", browC: "#6b625a" },
    wBrat: { shirt: "#1F2430", top: "suit", acc2: "#F7F7F3", hair: "side", hairC: "#2a1a12", skin: S.b, pants: "#1F2430", browC: "#2a1a12" },
    wBride: { shirt: "#FBF8F0", top: "dress", acc2: "#E7C266", hair: "lady", hairC: "#6b4a2c", skin: S.a, pants: "#FBF8F0", browC: "#4a3020" },
    wKum: { shirt: "#1F2430", top: "suit", acc2: "#F7F7F3", hair: "wild", hairC: "#2a1a12", beard: "wild", beardC: "#2a1a12", skin: S.b, pants: "#1F2430", browC: "#2a1a12" },
    wEmir: { shirt: "#1F2430", top: "suit", acc2: "#F7F7F3", hair: "fade", hairC: "#2a1a12", skin: S.b, pants: "#1F2430", browC: "#2a1a12" },
    wAmra: { shirt: "#FBF8F0", top: "dress", acc2: "#E7C266", hair: "lady", hairC: "#2a1d15", skin: S.b, pants: "#FBF8F0", browC: "#2a1d15" },
  });
  const addSvg = (html, body, x = 0, y = 0, w = 160, h = 440) => html.replace(/<\/div>$/, `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:${x}px;top:${y}px;overflow:visible" xmlns="http://www.w3.org/2000/svg">${body}</svg></div>`);
  /* v3: Emir no longer holds the suit: it hangs on his suitcase (emirCase), the suitcase stands on his right */
  const emirWildEl = (id, x, y) => withCase(id, LOOK.emirWild, x, y, 0, 1, false, emirCase(70, 290));

  /* v3: frame 0's mirror is a MIRROR ON THE WALL of the kiosk (not a car's wing mirror; no snow on it): a wooden oval frame with a
     gold rim, hung on a nail; the glass shows his wild reflection */
  function wallMirror(cx, cy, s) {
    let face = P2.svg("refl", LOOK.emirWild).replace('class="mS"', 'class="mS" opacity="0"').replace('class="mD" opacity="0"', 'class="mD"').replace('class="browN"', 'class="browN" opacity="0"').replace('class="browU" opacity="0"', 'class="browU"');
    return `<g transform="translate(${cx} ${cy}) scale(${s})"><defs><clipPath id="mirclip"><ellipse cx="0" cy="0" rx="118" ry="150"/></clipPath></defs>`
      + `<path d="M-70 -150 L0 -232 L70 -150" stroke="#4a3a2a" stroke-width="5" fill="none"/>` + circ(0, -234, 9, "#8E979D")
      + `<ellipse cx="10" cy="14" rx="150" ry="182" fill="rgba(0,0,0,.12)"/>`
      + `<ellipse cx="0" cy="0" rx="150" ry="182" fill="#7A5234"/><ellipse cx="0" cy="0" rx="138" ry="170" fill="#8A5E3A"/><ellipse cx="0" cy="0" rx="126" ry="158" fill="#D9B45E"/>`
      + `<ellipse cx="0" cy="0" rx="118" ry="150" fill="#CFE3EA"/>`
      + `<g clip-path="url(#mirclip)"><g transform="translate(88 -142) scale(-1.1 1.1)">${face}</g></g>`
      + `<path d="M-96 70 L-10 -140 L26 -140 L-60 86Z" fill="rgba(255,255,255,.2)"/>` + `</g>`;
  }

  /* ================= STREET (Leo's from outside): last year's run + the crowd; this year's 07:59 + 10:00 ================= */
  const LAMPX = -470, CLKX = -1450, EMSPOT = -390, LOUDX = 330;
  const TRX = Array.from({ length: 11 }, (_, i) => 810 - i * 205), TRE = 4;   // v4: the trudge-away line (night), Emir = #4
  const TRD = (t) => t >= c.trudge && t < c.reg;
  const BROW = Array.from({ length: 12 }, (_, i) => -330 + i * 82);              // the back row, pressed on the glass (back view)
  const FROW = [-290, -180, -60, 60, 175, 470, 570];                          // the front row (suitcases)
  const AWAY = (x) => x > 380 && x < 680;                                       // they step aside for the door (this year, 10:00)
  function streetSet(name) {
    NK = 0; SETN = name;
    const sky = ["#3F9FD6", "#8CCBEA", "#DCEFF3"];
    let skyH = `<defs><linearGradient id="sky${name}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".55" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient></defs>`
      + rect(-40000, -26000, 80000, 30000, `url(#sky${name})`) + rect(-40000, 4000, 80000, 20000, sky[2]);
    for (let i = 0; i < 14; i++) { const x = -15000 + i * 2300 + rnd() * 900, y = -6200 + rnd() * 3600, s = 9 + rnd() * 6; skyH += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(1)})"><path d="M20 80 Q0 80 6 62 Q14 44 40 50 Q44 18 80 20 Q100 -4 132 14 Q160 6 168 36 Q200 34 206 58 Q214 80 190 80Z" fill="#F7FAFC"/><path d="M20 80 Q60 92 190 80 Q200 86 186 90 L28 90 Q14 88 20 80Z" fill="#CFE0EC"/></g>`; }
    const L0 = svgAt(-40000, -26000, 80000, 50000, skyH);
    let far = `<path d="M-30000 ${GY} L-30000 -1200 Q-22000 -2400 -16000 -1700 Q-11000 -3300 -6200 -2000 Q-2600 -3700 1400 -2300 Q5200 -3400 9200 -1900 Q14000 -3000 19000 -1600 Q25000 -2500 30000 -1300 L30000 ${GY}Z" fill="#8FAFC6"/>`;
    for (let i = 0; i < 26; i++) { const x = -14000 + i * 1100 + ((i * 37) % 7) * 60, h = 1200 + ((i * 53) % 9) * 260, w = 600 + ((i * 29) % 5) * 90, cl = ["#C4DAE5", "#D6CBB8", "#C9D3C0"][i % 3];
      far += rect(x, GY - h, w, h + 200, cl) + rect(x + w - 120, GY - h, 120, h + 200, "rgba(0,0,0,.06)") + snowCap(x, GY - h, w, 40);
      for (let r = 0; r < Math.floor(h / 220); r++) for (let k = 0; k < 3; k++) far += rect(x + 80 + k * (w - 160) / 3, GY - h + 120 + r * 220, 90, 110, "#EEF5F8"); }
    const L1 = svgAt(-30000, -4000, 60000, 6000, far);
    let fac = "";
    for (const [x0, x1, top0, wall, acc, kind] of BLD) { fac += upperFloors(x0, x1, top0, wall, acc); fac += kind === "leo" ? "" : groundFloor(x0, x1, wall, acc, kind); }
    fac = `<path fill-rule="evenodd" fill="#E4D6BC" d="M-12000 0 H12000 V${GY} H-12000Z M${WIN.x0} ${WIN.y0} H${WIN.x1} V${WIN.y1} H${WIN.x0}Z M${DOOR.x0} ${DOOR.y0} H${DOOR.x1} V${GY} H${DOOR.x0}Z"/>` + fac + leoFront();
    /* the LED clock hanging in Leo's window (07:59 / 10:00) */
    /* v4: hung higher (just under the sign): the crowd's mops are taller now and hid it at 118–214 */
    fac += rect(-280, -14, 4, 40, "#3a3a3a") + rect(-164, -14, 4, 40, "#3a3a3a") + rect(-330, 22, 220, 96, "#1b2420", 12) + rect(-320, 32, 200, 76, "#0f1513", 8) + `<text class="wclk" x="-220" y="94" font-family="Plus Jakarta Sans" font-weight="800" font-size="64" fill="#E86870" text-anchor="middle" letter-spacing="2">07:59</text>`;
    /* this year: the Chairo sticker on the window (small, matte) */
    fac += `<g class="stkW" opacity="0" transform="translate(250 300)"><rect x="-74" y="-62" width="148" height="132" rx="22" fill="#F2EFE6"/><g transform="translate(-27 -54) scale(0.098)"><g fill="none" stroke="#141414" stroke-width="56" stroke-linecap="round" stroke-linejoin="round" transform="translate(-232 -262)">${LOGO_PATHS}</g></g><text x="0" y="28" font-family="Plus Jakarta Sans" font-weight="800" font-size="30" fill="#141414" text-anchor="middle" letter-spacing="-1">Chairo</text><rect x="-58" y="38" width="116" height="24" rx="12" fill="#E7C266"/><text x="0" y="56" font-family="Plus Jakarta Sans" font-weight="800" font-size="16" fill="#141414" text-anchor="middle">Besplatno</text></g>`;
    fac += rect(-40000, GY, 80000, 4000, "#E7EAEC");
    for (let i = -60; i < 60; i++) fac += rect(i * 160, GY + 4, 4, 160, "#D5DADD");
    fac += rect(-40000, GY - 6, 80000, 14, "#F4F6F8");
    const L2 = svgAt(-12000, -2000, 24000, 6000, fac) + doorPanel(`door-${name}`);
    const L2i = svgAt(-1400, -400, 2900, 1300, shopInside(true));
    /* the crowd at the glass: the back row (back view; a front-view twin for when they turn round), the front row with suitcases */
    let rowB = ""; BROW.forEach((x, i) => { rowB += P2.el(`cb${i}-${name}`, qLook(i + 3), x, GY, true) + P2.el(`cf${i}-${name}`, qLook(i + 3), x, GY); });
    let rowF = ""; FROW.forEach((x, i) => { rowF += withCase(`db${i}-${name}`, qLook(i + 17), x, GY, i + 1, i % 2 ? 1 : -1, true) + withCase(`df${i}-${name}`, qLook(i + 17), x, GY, i + 1, i % 2 ? 1 : -1); });
    rowF += P2.el(`loud-${name}`, LOOK.loud, LOUDX, GY);
    /* the posts: the street clock (07:58) with the arrow to Leo's; the lamp post where Emir stood last year */
    let posts = rect(CLKX - 12, -700, 24, 1300, "#4E585E") + rect(CLKX - 30, 560, 60, 50, "#3E474C", 6);
    posts += rect(CLKX - 130, -10, 260, 120, "#1b2420", 14) + rect(CLKX - 120, 0, 240, 100, "#0f1513", 10) + `<text x="${CLKX}" y="78" font-family="Plus Jakarta Sans" font-weight="800" font-size="78" fill="#E86870" text-anchor="middle" letter-spacing="2">07:58</text>` + snowCap(CLKX - 130, -10, 260, 16);
    posts += `<path d="M${CLKX - 150} 130 H${CLKX + 130} L${CLKX + 175} 168 L${CLKX + 130} 206 H${CLKX - 150}Z" fill="#135E3E"/><path d="M${CLKX - 150} 130 H${CLKX + 130} L${CLKX + 175} 168 L${CLKX + 130} 206 H${CLKX - 150}Z" fill="none" stroke="#D9B45E" stroke-width="5"/>` + txt(CLKX - 4, 182, 38, "#F3D98E", "LEO'S →");
    posts += rect(LAMPX - 14, -1300, 28, 1900, "#4E585E") + rect(LAMPX - 30, 560, 60, 50, "#3E474C", 6) + `<path d="M${LAMPX} -1290 Q${LAMPX} -1400 ${LAMPX + 120} -1400 L${LAMPX + 190} -1400" stroke="#4E585E" stroke-width="22" fill="none"/>` + rect(LAMPX + 150, -1420, 110, 40, "#2E3440", 10) + snowCap(LAMPX + 150, -1420, 110, 16) + mound(LAMPX - 120, 604, 220, 40);
    const Lposts = svgAt(-2000, -1500, 2400, 2200, posts);
    /* Emir: last year (wild, the suit bag, the suitcase); this year (the fade), front + back */
    const Lemir = emirWildEl(`emL-${name}`, 0, GY) + P2.el(`emN-${name}`, LOOK.emirNeat, 0, GY) + P2.el(`emB-${name}`, LOOK.emirNeat, 0, GY, true);
    /* v4 (v08): the night after ZATVORENO: the line of the sent-home, all Emir's type, trudging away from the locked door; Emir is #4 */
    let trd = ""; TRX.forEach((x, i) => (trd += i === TRE ? withCase(`trE-${name}`, LOOK.emirWild, x, GY, 0, 1, false, emirCase(70, 290)) : withCase(`tr${i}-${name}`, qLook(i * 3 + 30), x, GY, i + 5, 1)));
    const NV = (o) => svgAt(-20000, -20000, 40000, 40000, rect(-20000, -20000, 40000, 40000, "rgb(24,30,70)"));
    let rd = rect(-40000, GY, 80000, RY - GY, "#C2C8CC") + rect(-40000, GY - 4, 80000, 12, "#F6F7F7") + rect(-40000, RY, 80000, 5000, "#4A5055");
    for (let i = -50; i < 50; i++) rd += mound(i * 700 + ((i * 131) % 200), GY + 10, 300 + ((i * 71) % 160), 60 + ((i * 17) % 30));
    for (let i = -60; i < 60; i++) rd += rect(i * 420, RY + 520, 200, 26, "#EDE5C6", 6);
    const L5 = svgAt(-40000, GY - 200, 80000, 5400, rd);
    let cars = ""; [-1320, -680, 1240, 1880].forEach((x, k) => (cars += carRear(x, RY + 60, k + 2)));
    const L6 = svgAt(-6000, -500, 12000, 2000, cars);
    let nr = "";
    for (const x of [-2900, -1700, -500, 1500, 2700]) {
      nr += rect(x - 14, -1400, 28, 2040, "#4E585E") + rect(x - 30, 560, 60, 80, "#3E474C", 6) + `<path d="M${x} -1390 Q${x} -1500 ${x + 120} -1500 L${x + 190} -1500" stroke="#4E585E" stroke-width="22" fill="none"/>`;
      nr += rect(x + 150, -1520, 110, 40, "#2E3440", 10) + rect(x + 160, -1484, 90, 16, "#F7F2DC", 6) + snowCap(x + 150, -1520, 110, 16);
    }
    for (let i = -14; i < 14; i++) nr += mound(i * 520 + ((i * 97) % 180), 760, 380, 120 + ((i * 13) % 50));
    const L7 = svgAt(-8000, -1600, 16000, 2600, nr);
    return makeSet(name, [
      { Z: 12000, html: L0 }, { Z: 3800, html: L1 }, { snow: 1, Z: 2400 },
      { Z: 1300, html: L2i }, { Z: 1100, html: P2.el(`leoI-${name}`, LOOK.leo, 100, GY) }, { Z: 1010, html: P2.el(`leoD-${name}`, LOOK.leo, 520, GY) },
      { Z: 1000, html: L2 }, { Z: 1002, html: NV(), of: (t) => (TRD(t) ? 0.5 : 0) }, { Z: 985, html: rowB }, { Z: 958, html: rowF }, { Z: 950, html: trd, vf: (t) => TRD(t) },
      { Z: 905, html: Lposts }, { Z: 900, html: Lemir }, { snow: 2, Z: 900 },
      { Z: 700, html: L5 }, { Z: 520, html: L6, vf: (t) => t > c.turn + 0.1 && !TRD(t) }, { Z: 340, html: L7 }, { snow: 3, Z: 420 }, { Z: 200, html: NV(), of: (t) => (TRD(t) ? 0.3 : 0) },
    ]);
  }

  /* ================= SHOP (Leo's from inside) ================= */
  const SD = { x0: -200, x1: 200, y0: 60 };   // the double glass door in the back wall
  const SW = { x0: -1560, x1: -1280, y0: 40, y1: 420 };
  const MIR = -950, CHX = -950, REGX = 910, LEOW = 290, LEOCX = CHX - 198;
  const CAL = { x: 390, y: -90, w: 290, h: 430 };
  const NQ = 12, LOUD = 7;
  const QX = [-540, -400, -250, -110, 40, 190, 330, 470, 610, 750, 880, 1010].map((x, i) => x + (i % 2 ? 14 : -10));
  QX[LOUD] = 360;
  const PHX = -660, PHY = 252, PHS = 0.34;   // v5: the phone on the station (this year): centre + scale of the real iPhone (390×844 → 133×287)
  function leaf(id, side) {
    const w = 200, h = 540;
    let b = `<path fill-rule="evenodd" fill="#1E6B47" d="M0 0 H${w} V${h} H0Z M18 18 H${w - 18} V${h - 92} H18Z"/>`
      + rect(18, 18, w - 36, h - 110, "rgba(196,226,240,.24)") + `<path d="M${side ? 40 : 30} ${h - 110} L${w - 40} 30 L${w - 20} 30 L${side ? 60 : 50} ${h - 100}Z" fill="rgba(255,255,255,.18)"/>`
      + rect(0, h - 92, w, 92, "#1A6142") + rect(0, h - 92, w, 8, "#D9B45E") + rect(10, h - 74, w - 20, 56, "#145338", 4)
      + rect(side ? 18 : w - 34, 230, 16, 120, "#D9B45E", 8);
    if (!side) b += `<g class="dsign"><path d="M${w / 2 - 44} 40 L${w / 2} 14 L${w / 2 + 44} 40" stroke="#3a3a3a" stroke-width="2.5" fill="none"/>${circ(w / 2, 12, 5, "#cfd6da")}`
      + `<g class="dsZ">${rect(w / 2 - 80, 40, 160, 60, "#F7F5EE", 8)}${rect(w / 2 - 80, 40, 160, 60, "none", 8, 'stroke="#C8343B" stroke-width="5"')}<text x="${w / 2}" y="81" font-family="Plus Jakarta Sans" font-weight="800" font-size="28" fill="#C8343B" text-anchor="middle" textLength="134" lengthAdjust="spacingAndGlyphs">ZATVORENO</text></g>`
      + `<g class="dsO" opacity="0">${rect(w / 2 - 80, 40, 160, 60, "#F7F5EE", 8)}${rect(w / 2 - 80, 40, 160, 60, "none", 8, 'stroke="#2E9147" stroke-width="5"')}<text x="${w / 2}" y="81" font-family="Plus Jakarta Sans" font-weight="800" font-size="28" fill="#2E9147" text-anchor="middle" textLength="130" lengthAdjust="spacingAndGlyphs">OTVORENO</text></g></g>`
      /* the sign Leo slaps on the glass at 20:00, right under Emir's chin */
      + `<g class="slap" opacity="0"><g class="slapIn">${rect(-88, -34, 176, 68, "#F7F5EE", 8)}${rect(-88, -34, 176, 68, "none", 8, 'stroke="#C8343B" stroke-width="6"')}<text x="0" y="12" font-family="Plus Jakarta Sans" font-weight="800" font-size="32" fill="#C8343B" text-anchor="middle" textLength="150" lengthAdjust="spacingAndGlyphs">ZATVORENO</text></g></g>`;
    return `<div class="door" id="${id}" style="left:${side ? 0 : SD.x0}px;top:${SD.y0}px;width:${w}px;height:${h}px;transform-origin:${side ? "100%" : "0"} 50%"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="visible" xmlns="http://www.w3.org/2000/svg">${b}</svg></div>`;
  }
  const stickerG = (cls, tr) => `<g class="${cls}" opacity="0" transform="${tr}"><rect x="-74" y="-62" width="148" height="132" rx="22" fill="#F2EFE6"/><g transform="translate(-27 -54) scale(0.098)"><g fill="none" stroke="#141414" stroke-width="56" stroke-linecap="round" stroke-linejoin="round" transform="translate(-232 -262)">${LOGO_PATHS}</g></g><text x="0" y="28" font-family="Plus Jakarta Sans" font-weight="800" font-size="30" fill="#141414" text-anchor="middle" letter-spacing="-1">Chairo</text><rect x="-58" y="38" width="116" height="24" rx="12" fill="#E7C266"/><text x="0" y="56" font-family="Plus Jakarta Sans" font-weight="800" font-size="16" fill="#141414" text-anchor="middle">Besplatno</text></g>`;
  function shopSet(name) {
    NK = 0; SETN = name;
    let out = `<defs><linearGradient id="osky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3F9FD6"/><stop offset=".6" stop-color="#8CCBEA"/><stop offset="1" stop-color="#DCEFF3"/></linearGradient></defs>` + rect(-9000, -6000, 18000, 7000, "url(#osky)");
    for (let i = 0; i < 16; i++) { const x = -5200 + i * 680, h = 1500 + ((i * 41) % 5) * 260, cl = ["#E0A08C", "#BFD8C8", "#EBCB98", "#D6B3C9", "#C4DAE5", "#E7D7B2"][i % 6];
      out += rect(x, 700 - h, 620, h + 900, cl) + rect(x + 500, 700 - h, 120, h + 900, "rgba(0,0,0,.06)") + snowCap(x, 700 - h, 620, 34);
      for (let r = 0; r < Math.floor(h / 300); r++) for (let k = 0; k < 2; k++) out += rect(x + 100 + k * 260, 780 - h + r * 300, 150, 190, "#F4EFE2", 4) + rect(x + 114 + k * 260, 794 - h + r * 300, 122, 162, "#BFD9E8", 3); }
    out += rect(-9000, 700, 18000, 3000, "#E7EAEC");
    const Lout = svgAt(-9000, -6000, 18000, 9800, out);
    let st = rect(-6000, 560, 12000, 140, "#4A5055") + rect(-6000, 690, 12000, 40, "#F6F7F7") + rect(-6000, 726, 12000, 2000, "#E7EAEC");
    for (let i = -12; i < 12; i++) st += rect(i * 420, 620, 200, 22, "#EDE5C6", 6);
    st += carRear(-1150, 600, 2, 600) + carRear(-420, 600, 4, 600) + carRear(1200, 600, 6, 600) + carRear(1900, 600, 0, 600);
    for (let i = -10; i < 10; i++) st += mound(i * 560 + ((i * 97) % 160), 740, 360, 80 + ((i * 13) % 40));
    st += rect(560, -900, 30, 1640, "#4E585E") + rect(520, -940, 110, 44, "#2E3440", 10) + snowCap(520, -940, 110, 16);
    const Lst = svgAt(-6000, -1200, 12000, 4000, st);
    /* the queue outside (front view: they face the door = us), far row + near row, with suitcases */
    let far = ""; for (let i = 0; i < 11; i++) far += withCase(`of${i}-${name}`, qLook(i + 11), -760 + i * 150, 600, i + 3, i % 2 ? 1 : -1);
    let nearO = ""; for (let i = 0; i < 7; i++) nearO += withCase(`on${i}-${name}`, qLook(i + 4), -430 + i * 140, 600, i, i % 2 ? -1 : 1);
    let faces = ""; for (let i = 0; i < 3; i++) faces += P2.el(`fg${i}-${name}`, qLook([0, 7, 9][i]), [-112, 4, 116][i], 560);
    const Lveil = svgAt(-9000, -6000, 18000, 9800, rect(-9000, -6000, 18000, 9800, "rgb(30,38,84)"));
    /* Emir outside, last year: in the queue all day, at the glass at 20:00 (no suitcase: it stands by his feet, he clutches the suit bag) */
    const LemO = withCase(`emO-${name}`, LOOK.emirWild, 0, 600, 0, 1, false, emirCase(70, 290));
    /* THE BACK WALL (as v1) */
    const cut = `M${SD.x0} ${SD.y0} H${SD.x1} V${GY} H${SD.x0}Z M${SW.x0} ${SW.y0} H${SW.x1} V${SW.y1} H${SW.x0}Z`;
    let w = `<path fill-rule="evenodd" fill="#F3EFE0" d="M-4000 -3000 H4000 V${GY} H-4000Z ${cut}"/>`;
    for (let i = -24; i < 26; i++) for (let j = 0; j < 9; j++) { const x = i * 150 + 75 * (j % 2), y = -1000 + j * 130; if (x > SD.x0 - 40 && x < SD.x1 + 40 && y > SD.y0 - 60) continue; if (x > SW.x0 - 30 && x < SW.x1 + 30 && y > SW.y0 - 40 && y < SW.y1 + 20) continue; w += `<path d="M${x} ${y} l14 14 l-14 14 l-14 -14Z" fill="#E2E6D8"/>`; }
    w += `<path fill-rule="evenodd" fill="#22764F" d="M-4000 430 H4000 V${GY} H-4000Z M${SD.x0 - 24} 430 H${SD.x1 + 24} V${GY} H${SD.x0 - 24}Z"/>` + rect(-4000, 430, SD.x0 - 24 + 4000, 12, "#D9B45E") + rect(SD.x1 + 24, 430, 4000, 12, "#D9B45E");
    for (let i = -26; i < 26; i++) { const x = i * 160 + 20; if (x + 130 > SD.x0 - 30 && x < SD.x1 + 30) continue; w += rect(x, 462, 130, 110, "#1A6142", 6); }
    w += `<path fill-rule="evenodd" fill="#1A6142" d="M${SD.x0 - 26} ${SD.y0 - 26} H${SD.x1 + 26} V${GY} H${SD.x0 - 26}Z M${SD.x0} ${SD.y0} H${SD.x1} V${GY} H${SD.x0}Z"/>` + rect(SD.x0 - 26, SD.y0 - 26, SD.x1 - SD.x0 + 52, 8, "#D9B45E");
    w += `<path fill-rule="evenodd" fill="#FFFDF6" d="M${SW.x0 - 22} ${SW.y0 - 22} H${SW.x1 + 22} V${SW.y1 + 22} H${SW.x0 - 22}Z M${SW.x0} ${SW.y0} H${SW.x1} V${SW.y1} H${SW.x0}Z"/>` + rect((SW.x0 + SW.x1) / 2 - 7, SW.y0, 14, SW.y1 - SW.y0, "#FFFDF6") + rect(SW.x0 - 40, SW.y1 + 18, SW.x1 - SW.x0 + 80, 22, "#E9E1D0", 4) + rect(SW.x0, SW.y0, SW.x1 - SW.x0, SW.y1 - SW.y0, "rgba(196,226,240,.18)");
    w += rect(-150, -86, 300, 112, "#1b2420", 16) + rect(-138, -74, 276, 88, "#0f1513", 10) + `<text class="dclk" x="0" y="-6" font-family="Plus Jakarta Sans" font-weight="800" font-size="76" fill="#E86870" text-anchor="middle" letter-spacing="2">07:59</text>`;
    w += rect(-500, -420, 1000, 200, "#0B4A30", 12) + rect(-492, -412, 984, 184, "#135E3E", 10) + `<rect x="-480" y="-400" width="960" height="160" rx="8" fill="none" stroke="#D9B45E" stroke-width="7"/>`;
    w += `<defs><linearGradient id="goldS" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F3D98E"/><stop offset="1" stop-color="#C99A44"/></linearGradient></defs>`;
    w += `<text x="0" y="-286" font-family="Plus Jakarta Sans" font-weight="800" font-size="104" fill="url(#goldS)" text-anchor="middle" textLength="880" lengthAdjust="spacingAndGlyphs">LEO'S BARBERSHOP</text>`;
    for (let i = 0; i < 18; i++) for (const by of [-410, -230]) { const bx = -470 + i * 55.3, k = (i + (by > -300 ? 1 : 0)) % 3; w += circ(bx, by, 6, "#6E6343") + `<g class="bl b${k}">${circ(bx, by, 9, "#FFE7A0", 'opacity=".45"')}${circ(bx, by, 5.5, "#FFF8DC")}</g>`; }
    for (let seg = 0; seg < 14; seg++) { const a = -2400 + seg * 350, b = a + 350; w += `<path d="M${a} -560 Q${(a + b) / 2} -500 ${b} -560" stroke="#3a3a3a" stroke-width="3" fill="none"/>`;
      for (let j = 1; j < 5; j++) { const u = j / 5; w += `<g class="sl s${(seg + j) % 3}">${circ(lerp(a, b, u), -560 + 4 * u * (1 - u) * 60 + 6, 9, ["#E04848", "#F2C94C", "#3DAA55"][(seg + j) % 3])}</g>`; } }
    w += rect(-372, 70, 64, 20, "#D9B45E", 8) + rect(-372, 380, 64, 20, "#D9B45E", 8) + rect(-364, 90, 48, 290, "#F7F7F3", 4);
    w += `<defs><clipPath id="poleclipS"><rect x="-364" y="90" width="48" height="290" rx="4"/></clipPath></defs><g clip-path="url(#poleclipS)"><g class="polest">${Array.from({ length: 12 }, (_, i) => `<path d="M-364 ${50 + i * 40} L-316 ${26 + i * 40} L-316 ${42 + i * 40} L-364 ${66 + i * 40}Z" fill="${i % 2 ? "#2B4DA0" : "#C8343B"}"/>`).join("")}</g></g>`;
    w += rect(-364, 90, 14, 290, "rgba(255,255,255,.22)") + circ(-340, 62, 16, "#D9B45E");
    w += `<path d="M${MIR - 170} 420 V110 Q${MIR - 170} -60 ${MIR} -60 Q${MIR + 170} -60 ${MIR + 170} 110 V420Z" fill="#D9B45E"/><path d="M${MIR - 146} 410 V114 Q${MIR - 146} -36 ${MIR} -36 Q${MIR + 146} -36 ${MIR + 146} 114 V410Z" fill="#CFE3EA"/><path d="M${MIR - 120} 400 L${MIR + 50} -30 L${MIR + 100} -10 L${MIR - 70} 405Z" fill="rgba(255,255,255,.28)"/>`;
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1 - i / 8); w += circ(MIR + 158 * Math.cos(a), 100 - 150 * Math.sin(a), 8, "#FFF3C4"); }
    w += stickerG("stkM", `translate(${MIR + 70} 60) scale(0.8)`);
    w += rect(MIR - 210, 410, 420, 30, "#9A6B43", 4) + rect(MIR - 190, 440, 380, 160, "#7A5234") + rect(MIR - 175, 455, 170, 130, "#8A5E3A", 4) + rect(MIR + 5, 455, 170, 130, "#8A5E3A", 4);
    w += circ(MIR + 330, -250, 74, "#C8343B") + circ(MIR + 330, -250, 62, "#FFFDF6");
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; w += rect(MIR + 330 + 50 * Math.sin(a) - 3, -250 - 50 * Math.cos(a) - 3, 6, 6, "#1b2b45", 2); }
    w += `<g class="ch-h"><rect x="${MIR + 326}" y="-288" width="8" height="42" rx="4" fill="#1b2b45"/></g><g class="ch-m"><rect x="${MIR + 327.5}" y="-304" width="5" height="58" rx="2.5" fill="#C8343B"/></g>` + circ(MIR + 330, -250, 7, "#1b2b45");
    w += rect(-560, 160, 240, 14, "#9A6B43") + [0, 1, 2, 3].map((i) => rect(-550 + i * 56, 96 + (i % 2) * 12, 34, 64 - (i % 2) * 12, ["#3F6FB0", "#E04848", "#F2C230", "#2E9147"][i], 7)).join("");
    w += rect(-700, -20, 240, 14, "#9A6B43") + rect(-680, -110, 90, 90, "#B86A45", 8) + circ(-650, -130, 42, "#2E9147") + circ(-610, -150, 36, "#3DAA55") + rect(-570, -70, 80, 50, "#F4F4F0", 6);
    /* the calendar: DECEMBAR 2025 → 2026 (flips on "Ove godine") */
    const page = (yr, first, cls, op) => {
      let s = `<g class="${cls}" opacity="${op}">` + rect(CAL.x, CAL.y, CAL.w, CAL.h, "#FFFDF6", 10) + rect(CAL.x, CAL.y, CAL.w, 86, "#C8343B", 10) + rect(CAL.x, CAL.y + 70, CAL.w, 16, "#C8343B");
      s += txt(CAL.x + CAL.w / 2, CAL.y + 50, 40, "#F2EFE6", "DECEMBAR") + txt(CAL.x + CAL.w / 2, CAL.y + 78, 20, "#F3D98E", yr);
      ["P", "U", "S", "Č", "P", "S", "N"].forEach((d, i) => (s += txt(CAL.x + 30 + i * 38.5, CAL.y + 116, 18, "#7A8794", d)));
      for (let d = 1; d <= 31; d++) { const k = d - 1 + first, x = CAL.x + 30 + (k % 7) * 38.5, y = CAL.y + 152 + Math.floor(k / 7) * 46;
        if (d === 23 || d === 24) s += rect(x - 17, y - 24, 34, 32, "rgba(200,52,59,.12)", 6);
        s += `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="20" fill="${d === 23 || d === 24 ? "#C8343B" : "#1b2b45"}" text-anchor="middle">${d}</text>`; }
      return s + "</g>"; };
    w += rect(CAL.x + CAL.w / 2 - 6, CAL.y - 26, 12, 30, "#8E979D") + `<g class="calpg">${page("2025", 0, "cal25", 1)}${page("2026", 1, "cal26", 0)}</g>`;
    /* the wedding invitation, pinned over the calendar ("Ove godine, ženim se ja.") */
    w += `<g class="inv" opacity="0" transform="translate(${CAL.x + CAL.w / 2} 230)"><g class="invIn"><g transform="rotate(-5)">${rect(-150, -100, 300, 200, "rgba(0,0,0,.12)", 12, 'transform="translate(6 8)"')}${rect(-150, -100, 300, 200, "#FBF8F0", 12)}${rect(-138, -88, 276, 176, "none", 8, 'stroke="#E7C266" stroke-width="4"')}`
      + `<circle cx="-14" cy="-50" r="18" fill="none" stroke="#C99A44" stroke-width="6"/><circle cx="14" cy="-50" r="18" fill="none" stroke="#E7C266" stroke-width="6"/>`
      + txt(0, 16, 40, "#1b2b45", "Emir &amp; Amra") + txt(0, 62, 30, "#C8343B", "24. 12. 2026") + circ(0, -96, 10, "#C8343B") + `</g></g></g>`;
    w += rect(740, -80, 360, 300, "#6B4527", 10) + rect(752, -68, 336, 276, "#24302A", 6) + txt(920, -18, 40, "#F3D98E", "CIJENE");
    [["Muško šišanje", "15 KM"], ["Fade", "15 KM"], ["Brada", "8 KM"]].forEach(([n, p], i) => { const y = 42 + i * 56;
      if (!i) w += rect(758, y - 36, 324, 48, "rgba(231,194,102,.16)", 6);
      w += `<text x="768" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="26" fill="#F2EFE6">${n}</text><text x="1076" y="${y}" font-family="Plus Jakarta Sans" font-weight="800" font-size="26" fill="#F3D98E" text-anchor="end">${p}</text>`; });
    w += rect(1180, -150, 200, 14, "#9A6B43") + [0, 1].map((k) => `<path d="M${1210 + k * 90} -136 q-36 180 0 320 h64 q36 -140 0 -320z" fill="${["#2B3A55", "#C9952E"][k]}"/>`).join("");
    w += rect(-4000, GY, 8000, 3000, "#B98A58") + floorWood(-2600, 2600, GY, GY + 1300);
    const Lwall = svgAt(-4000, -3000, 8000, 7000, w) + leaf(`dl-${name}`, 0) + leaf(`dr-${name}`, 1);
    /* v5: the phone on the station (this year) is a REAL iPhone (lib/iphone.js frame: bezel, Dynamic Island; the real lock screen
       + the real Chairo banner), propped on a little wooden stand; the iPhone itself is created in finish() (iphone.js loads later) */
    let ph = rect(PHX - 128, PHY + 150, 256, 22, "#9A6B43", 6) + rect(PHX - 112, PHY + 172, 18, 40, "#7A5234", 4) + rect(PHX + 94, PHY + 172, 18, 40, "#7A5234", 4)
      + `<path d="M${PHX - 36} ${PHY + 150} L${PHX - 12} ${PHY + 96} L${PHX + 12} ${PHY + 96} L${PHX + 36} ${PHY + 150}Z" fill="#3a3f4a"/>` + rect(PHX - 82, PHY + 138, 164, 14, "#3a3f4a", 5);
    const Lphone = svgAt(PHX - 140, PHY - 200, 280, 420, ph) + `<div id="spHost" style="position:absolute;left:${PHX - 195}px;top:${PHY - 422}px;width:390px;height:844px;transform:scale(${PHS});transform-origin:50% 50%"></div>`;
    /* Leo at the door last year (the keys → flattened on the wall by the flood; two of the crowd press him), Leo from the back at 20:00 */
    const Lleo = P2.el(`leoW-${name}`, LOOK.leo, LEOW, GY) + P2.el(`pr0-${name}`, qLook(2), LEOW - 215, GY, true) + P2.el(`pr1-${name}`, qLook(6), LEOW + 225, GY, true) + P2.el(`leoB-${name}`, LOOK.leoBack, 60, GY, true);
    /* lights off: a dark veil over the interior with a hole where the door glass is (outside stays lit by the street) */
    const Ldark = svgAt(-4000, -3000, 8000, 7000, `<path fill-rule="evenodd" fill="rgb(16,20,44)" d="M-4000 -3000 H4000 V4000 H-4000Z M${SD.x0 + 18} ${SD.y0 + 18} H${SD.x1 - 18} V${SD.y0 + 430} H${SD.x0 + 18}Z"/>`);
    const CO = CHX - 60;
    /* v5 (owner: the client clipped through the chair): he sits IN it. BEHIND him: the back, the seat, the pole, the base, the
       footrest (his boots stand in front of it); IN FRONT: only the cape + the two armrests (at the sides, off his body) */
    const chairBack = rect(CO - 60, 160, 240, 300, "#1E5A3C", 40) + rect(CO - 40, 180, 200, 40, "#26805A", 16)
      + rect(CO - 110, 440, 340, 70, "#26805A", 22) + rect(CO + 40, 505, 40, 100, "#8E979D") + `<ellipse cx="${CO + 60}" cy="614" rx="130" ry="16" fill="#5E676D"/>`
      + rect(CO - 30, 590, 180, 14, "#8E979D", 6) + rect(CO + 50, 576, 20, 16, "#8E979D");
    const chairFront = rect(CO - 130, 420, 40, 110, "#1E5A3C", 16) + rect(CO + 190, 420, 40, 110, "#1E5A3C", 16) + rect(CO - 136, 412, 52, 18, "#26805A", 9) + rect(CO + 184, 412, 52, 18, "#26805A", 9);
    const capeSvg = `<g transform="translate(${CO} 0)"><path d="M-14 356 Q60 380 134 356 L196 560 Q60 584 -76 560Z" fill="#F7F7F3"/><path d="M20 380 Q10 470 -20 566 L0 568 Q30 470 34 384Z M100 380 Q110 470 140 566 L120 568 Q90 470 86 384Z" fill="#ECECE5"/><path d="M-6 352 Q60 376 126 352 L126 368 Q60 392 -6 368Z" fill="#E8E8E0"/></g>`;
    let clips = ""; for (let i = 0; i < 14; i++) clips += `<rect class="clipbit" data-k="${i}" width="10" height="5" rx="2" fill="#2a1a12"/>`;
    const LchairB = svgAt(CO - 200, 100, 600, 600, chairBack);
    const Lchair = P2.el(`cl-${name}`, cLook(3), CHX, GY) + svgAt(CO - 200, 300, 600, 400, capeSvg + chairFront + `<g transform="translate(${CO} 0)">${clips}</g>`);
    const LleoC = P2.el(`leoC-${name}`, LOOK.leoClip, LEOCX, GY);
    let crowd = ""; for (let i = 0; i < NQ; i++) crowd += withCase(`q${i}-${name}`, i === LOUD ? LOOK.loud : qLook(i), 0, GY, i, i % 3 === 0 ? -1 : 1);
    let ct = rect(REGX - 260, 420, 520, 40, "#9A6B43", 8) + rect(REGX - 240, 460, 480, 200, "#C8343B", 6) + rect(REGX - 220, 480, 210, 160, "#B02E35", 6) + rect(REGX + 10, 480, 210, 160, "#B02E35", 6);
    ct += rect(REGX - 130, 300, 260, 124, "#2B2F36", 14) + rect(REGX - 116, 312, 232, 76, "#17201C", 8) + rect(REGX - 150, 392, 300, 34, "#3A3F4A", 8) + rect(REGX - 60, 404, 120, 12, "#1b1b1b", 4);
    ct += `<text class="regS" x="${REGX}" y="334" font-family="Plus Jakarta Sans" font-weight="700" font-size="18" fill="#9fb3a8" text-anchor="middle"></text><text class="regT" x="${REGX}" y="378" font-family="Plus Jakarta Sans" font-weight="800" font-size="40" fill="#E86870" text-anchor="middle" letter-spacing="-1">0,00 KM</text>`;
    ct += rect(REGX + 150, 330, 60, 94, "#3A3F4A", 8) + [0, 1, 2].map((r) => [0, 1].map((k) => rect(REGX + 158 + k * 24, 340 + r * 24, 18, 16, "#8E979D", 3)).join("")).join("");
    const Lcount = svgAt(REGX - 300, 280, 600, 400, ct);
    let fg = rect(-1750, -120, 22, 740, "#3a3a3a") + `<path d="M-1739 -100 q-80 160 -10 420 h40 q60 -260 -30 -420z" fill="#7A2E35"/><path d="M-1730 -80 q70 120 30 380 h-36 q-40 -220 6 -380z" fill="#2B3A55"/>` + rect(-1810, 600, 160, 24, "#3a3a3a", 10);
    fg += rect(-1500, 440, 520, 50, "#9A6B43", 14) + rect(-1480, 490, 30, 130, "#6B4527") + rect(-1030, 490, 30, 130, "#6B4527") + rect(-1500, 300, 520, 60, "#7A5234", 14);
    fg += rect(1420, 420, 170, 200, "#B86A45", 14) + circ(1460, 380, 90, "#2E9147") + circ(1550, 340, 100, "#3DAA55") + circ(1490, 270, 80, "#2E9147");
    const Lfg = svgAt(-1600, -1000, 3400, 1700, fg);
    let nr = ""; for (const lx of [-1500, -600, 300, 1200]) nr += rect(lx - 3, -2200, 6, 1500, "#6b6b6b") + `<path d="M${lx - 110} -640 Q${lx - 110} -740 ${lx} -744 Q${lx + 110} -740 ${lx + 110} -640Z" fill="#1D3F6E"/><ellipse cx="${lx}" cy="-634" rx="54" ry="14" fill="#FFF3C4"/>`;
    const Lnear = svgAt(-1700, -2300, 3400, 1800, nr);
    return makeSet(name, [
      { Z: 9000, html: Lout }, { snow: 1, Z: 3200 }, { Z: 2300, html: Lst }, { snow: 2, Z: 2000 },
      { Z: 1900, html: far }, { Z: 1560, html: nearO }, { Z: 1470, html: faces },
      { Z: 1405, html: Lveil, of: (t) => DUSK(t) },
      { Z: 1900, html: LemO, zf: (t) => EMZ(t), vf: (t) => !NYS(t) && ((t >= c.kaoJa - 0.1 && t < c.leoSq - 0.05) || (t >= c.lapse0 && t < c.mama)) },
      { Z: 1400, html: Lwall }, { Z: 1396, html: Lphone, vf: (t) => NYS(t) }, { Z: 1392, html: Lleo },
      { Z: 1390, html: Ldark, of: (t) => (!NYS(t) && t < c.mama ? 0.62 * E(c.dark, c.dark + 0.1, t) : 0) },
      { Z: 1302, html: LchairB }, { Z: 1301, html: LleoC }, { Z: 1300, html: Lchair },
      { Z: 1230, html: crowd, vf: (t) => !NYS(t) && t < c.mama && !(t >= c.kaoJa - 0.02 && t < c.lapse0) }, { Z: 1100, html: Lcount },
      { Z: 880, html: Lfg, vf: (t) => !NYS(t) }, { Z: 560, html: Lnear },
    ]);
  }

  /* ================= MAMA's living room: the wall with the wedding photo(s) ================= */
  const PH1 = { x: -260, y: 40, w: 640, h: 420 }, PH2 = { x: 430, y: 60, w: 540, h: 380 };
  /* a framed photo: a clipped box (the venue + the people, scaled) + the frame + the glass glare */
  function photo(id, P, people, cake) {
    const x0 = P.x - P.w / 2, y0 = P.y - P.h / 2, sc = 0.85, top = 560 - 432 * sc;
    let bg = rect(0, 0, P.w, P.h, "#F4EADF") + rect(0, P.h * 0.72, P.w, P.h, "#E6D6C2");
    for (let i = 0; i < 9; i++) bg += rect(20 + i * 74, 0, 34, P.h, "rgba(255,255,255,.18)");
    /* the flower arch (pink, white, peach; leaves) */
    let arch = ""; for (let i = 0; i <= 26; i++) { const a = Math.PI * (i / 26), ax = P.w / 2 - (P.w / 2 - 30) * Math.cos(a), ay = P.h * 0.95 - (P.h * 0.82) * Math.sin(a);
      arch += circ(ax + 10, ay + 8, 15, "#7FA86A") + circ(ax, ay, 16, ["#F2B8C6", "#FBF8F0", "#F6C9A0", "#E98FA6"][i % 4]) + circ(ax, ay, 5, "#E7C266"); }
    let lights = ""; for (let i = 0; i < 14; i++) lights += circ(30 + i * (P.w - 60) / 13, 26 + 10 * Math.sin(i * 1.3), 5, "#FFE7A0");
    const ck = cake ? rect(P.w - 92, P.h - 140, 70, 34, "#FBF8F0", 6) + rect(P.w - 84, P.h - 172, 54, 34, "#FBF8F0", 6) + rect(P.w - 76, P.h - 198, 38, 28, "#FBF8F0", 6) + circ(P.w - 57, P.h - 204, 8, "#E98FA6") + rect(P.w - 104, P.h - 106, 94, 106, "#C9A27A", 4) + circ(P.w - 70, P.h - 120, 5, "#E98FA6") + circ(P.w - 44, P.h - 152, 5, "#F2B8C6") : "";
    let ppl = ""; people.forEach(([pid, L, lx]) => (ppl += P2.el(`${pid}-${id}`, L, lx, 432)));
    const flowers = people.filter((p) => p[3]).map(([, , lx]) => { const bx = lx * sc, by = top + 250 * sc; return circ(bx - 12, by, 13, "#F2B8C6") + circ(bx + 10, by - 4, 13, "#FBF8F0") + circ(bx, by + 10, 12, "#E98FA6") + circ(bx + 2, by - 14, 9, "#F6C9A0"); }).join("");
    const box = `<div style="position:absolute;left:${x0}px;top:${y0}px;width:${P.w}px;height:${P.h}px;overflow:hidden">`
      + `<svg width="${P.w}" height="${P.h}" style="position:absolute;left:0;top:0" xmlns="http://www.w3.org/2000/svg">${bg}${arch}${lights}${ck}</svg>`
      + `<div style="position:absolute;left:0;top:0;transform:translate(0px,${top}px) scale(${sc});transform-origin:0 0">${ppl}</div>`
      + `<svg width="${P.w}" height="${P.h}" style="position:absolute;left:0;top:0" xmlns="http://www.w3.org/2000/svg">${flowers}<path d="M${P.w * 0.62} 0 L${P.w * 0.74} 0 L${P.w * 0.38} ${P.h} L${P.w * 0.26} ${P.h}Z" fill="rgba(255,255,255,.12)"/></svg></div>`;
    const frame = svgAt(x0 - 60, y0 - 60, P.w + 120, P.h + 120, `${rect(x0 - 40 + 10, y0 - 40 + 14, P.w + 80, P.h + 80, "rgba(0,0,0,.14)", 6)}${rect(x0 - 40, y0 - 40, P.w + 80, P.h + 80, "#B98A4A", 6)}${rect(x0 - 30, y0 - 30, P.w + 60, P.h + 60, "#9A6B3A", 4)}${rect(x0 - 18, y0 - 18, P.w + 36, P.h + 36, "#FBF8F0", 2)}`);
    return `<div id="${id}" style="position:absolute;left:0;top:0">${frame}${box}</div>`;
  }
  function mamaSet(name) {
    NK = 0; SETN = name;
    let out = `<defs><linearGradient id="mosky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9FC4DC"/><stop offset="1" stop-color="#E4EEF2"/></linearGradient></defs>` + rect(-4000, -3000, 8000, 6000, "url(#mosky)");
    for (let i = 0; i < 6; i++) out += rect(-2600 + i * 260, -300 + (i % 3) * 120, 220, 1400, ["#D6CBB8", "#C4DAE5", "#E0A08C"][i % 3]) + snowCap(-2600 + i * 260, -300 + (i % 3) * 120, 220, 24);
    const Lout = svgAt(-4000, -3000, 8000, 6000, out);
    let w = `<path fill-rule="evenodd" fill="#EFE3CF" d="M-4000 -3000 H4000 V${GY} H-4000Z M-1560 -360 H-1120 V280 H-1560Z"/>`;
    for (let i = -40; i < 40; i++) w += rect(i * 90, -3000, 30, 3000 + GY, "rgba(214,192,160,.22)");
    w += `<path fill-rule="evenodd" fill="#FFFDF6" d="M-1590 -390 H-1090 V310 H-1590Z M-1560 -360 H-1120 V280 H-1560Z"/>` + rect(-1347, -360, 14, 640, "#FFFDF6") + rect(-1620, 300, 560, 26, "#E9E1D0", 4);
    w += `<path d="M-1600 -420 Q-1500 -200 -1560 320 L-1520 320 Q-1460 -180 -1540 -420Z M-1080 -420 Q-1180 -200 -1120 320 L-1160 320 Q-1220 -180 -1140 -420Z" fill="#B5656B"/>`;
    w += rect(-4000, 520, 8000, 80, "#E2D2B8") + rect(-4000, 520, 8000, 8, "#FFFDF6");
    /* the sideboard + a lamp + a vase of flowers + a little clock */
    w += rect(-640, 380, 1280, 40, "#8A5E3A", 8) + rect(-610, 420, 1220, 180, "#7A5234", 6) + [0, 1, 2, 3].map((k) => rect(-590 + k * 300, 440, 280, 140, "#8A5E3A", 6) + circ(-450 + k * 300, 510, 8, "#D9B45E")).join("");
    w += rect(470, 230, 18, 150, "#6B4527") + `<path d="M410 240 L548 240 L520 150 L438 150Z" fill="#E7C266"/>` + rect(-520, 290, 70, 90, "#3F6FB0", 14) + circ(-506, 270, 24, "#F2B8C6") + circ(-470, 262, 22, "#FBF8F0") + circ(-490, 238, 20, "#E98FA6");
    w += rect(-4000, GY, 8000, 3000, "#B98F66"); for (let i = -30; i < 30; i++) w += rect(i * 160, GY, 6, 3000, "#A97F58");
    w += `<ellipse cx="0" cy="${GY + 120}" rx="900" ry="80" fill="#9E3F45"/><ellipse cx="0" cy="${GY + 120}" rx="820" ry="64" fill="none" stroke="#E7C266" stroke-width="6"/>`;
    w += circ(PH2.x, PH2.y - PH2.h / 2 - 70, 7, "#8E979D");
    const Lwall = svgAt(-4000, -3000, 8000, 7000, w);
    const p1 = photo("ph1", PH1, [["pm", LOOK.wMama, 136], ["pg", LOOK.wBrat, 258], ["pb", LOOK.wBride, 502, 1], ["pt", LOOK.wTata, 624], ["pk", LOOK.wKum, 380]], true);   // v5: = the wedding photo (kum in the middle)
    const p2 = photo("ph2", PH2, [["qm", LOOK.wMama, 150], ["qe", LOOK.wEmir, 280], ["qa", LOOK.wAmra, 410, 1], ["qb", LOOK.wBrat, 540]], false);
    const Lmama = P2.el(`mama-${name}`, LOOK.mama, 0, GY + 40);
    let fg = rect(900, 300, 220, 260, "#B86A45", 18) + circ(950, 250, 120, "#2E9147") + circ(1060, 200, 130, "#3DAA55") + circ(990, 120, 100, "#2E9147");
    fg += rect(-1250, -900, 10, 600, "#6b6b6b") + `<path d="M-1380 -300 Q-1380 -420 -1245 -424 Q-1110 -420 -1110 -300Z" fill="#E7C266"/>`;
    const Lfg = svgAt(-1500, -1000, 2700, 1700, fg);
    return makeSet(name, [{ Z: 3000, html: Lout }, { snow: 1, Z: 2600 }, { Z: 1400, html: Lwall + p1 + p2 }, { Z: 1050, html: Lmama }, { Z: 760, html: Lfg }]);
  }

  /* ================= v5 WEDDING: the brother's wedding, the group photo (the kum = Emir, the bush, in the MIDDLE) ================= */
  /* the same people, order and props as the print on mama's wall (ph1): mama, the groom, the KUM, the bride (flowers), tata */
  const WED = [["wm", "wMama", -244], ["wg", "wBrat", -122], ["wb", "wBride", 122], ["wt", "wTata", 244], ["wk", "wKum", 0]];   // the kum drawn last (on top)
  const WPOSE = { m: ["bored", 6, 0], g: ["happy", 1, 0], k: ["smile", 0, 0], b: ["happy", -2, 1], t: ["smile", -3, 0] };       // [mood, look, flowers]
  const WCAM = { x: -130, y: 690 };   // the photographer's camera (from behind), bottom left, in front of everyone
  function weddingSet(name) {
    NK = 0; SETN = name;
    let w = rect(-4000, -3000, 8000, 3600, "#F4EADF");
    for (let i = -40; i < 40; i++) w += rect(i * 110 + 30, -3000, 46, 3600, "rgba(255,255,255,.2)");
    w += rect(-4000, 600, 8000, 3000, "#E6D6C2") + rect(-4000, 600, 8000, 10, "#D7C3AA");
    for (let i = -30; i < 30; i++) w += rect(i * 160, 610, 4, 3000, "rgba(0,0,0,.035)");
    /* the string lights (matte bulbs on a wire) */
    for (let seg = 0; seg < 8; seg++) { const a = -1400 + seg * 350, b = a + 350; w += `<path d="M${a} -470 Q${(a + b) / 2} -400 ${b} -470" stroke="#8a7a66" stroke-width="3" fill="none"/>`;
      for (let j = 1; j < 6; j++) { const u = j / 6; w += circ(lerp(a, b, u), -470 + 4 * u * (1 - u) * 70 + 8, 11, "#FFE7A0") + rect(lerp(a, b, u) - 5, -470 + 4 * u * (1 - u) * 70 - 6, 10, 8, "#8a7a66", 2); } }
    /* the flower arch over the group (pink, white, peach; leaves) */
    for (let i = 0; i <= 40; i++) { const a = Math.PI * (i / 40), ax = -540 * Math.cos(a), ay = 610 - 880 * Math.sin(a);
      w += circ(ax + 16, ay + 14, 26, "#7FA86A") + circ(ax - 14, ay + 18, 18, "#6E9A5C") + circ(ax, ay, 30, ["#F2B8C6", "#FBF8F0", "#F6C9A0", "#E98FA6"][i % 4]) + circ(ax, ay, 9, "#E7C266"); }
    /* the cake table on the right + flower vases at the arch's feet */
    const CK = 520;
    w += rect(CK - 150, 430, 300, 26, "#FBF8F0", 6) + rect(CK - 140, 456, 280, 150, "#EADCC8", 4) + rect(CK - 140, 456, 280, 18, "#E7C266");
    w += rect(CK - 80, 360, 160, 70, "#FBF8F0", 10) + rect(CK - 62, 296, 124, 66, "#FBF8F0", 10) + rect(CK - 44, 244, 88, 54, "#FBF8F0", 10);
    w += rect(CK - 80, 392, 160, 8, "#F2B8C6") + rect(CK - 62, 330, 124, 8, "#F2B8C6") + rect(CK - 44, 272, 88, 7, "#F2B8C6") + circ(CK, 232, 16, "#E98FA6") + circ(CK - 18, 240, 10, "#FBF8F0") + circ(CK + 18, 240, 10, "#F6C9A0");
    for (const vx of [-660, 660]) w += rect(vx - 40, 470, 80, 130, "#C9A27A", 12) + circ(vx - 30, 440, 34, "#F2B8C6") + circ(vx + 28, 432, 32, "#FBF8F0") + circ(vx, 404, 30, "#E98FA6") + circ(vx + 6, 452, 22, "#F6C9A0") + circ(vx - 46, 470, 16, "#7FA86A") + circ(vx + 46, 466, 16, "#7FA86A");
    const Lback = svgAt(-4000, -3000, 8000, 6600, w);
    let ppl = ""; WED.forEach(([id, lk, x]) => (ppl += P2.el(`${id}-${name}`, LOOK[lk], x, GY)));
    const bq = (x, y) => circ(x - 14, y, 15, "#F2B8C6") + circ(x + 12, y - 5, 15, "#FBF8F0") + circ(x, y + 12, 14, "#E98FA6") + circ(x + 2, y - 16, 11, "#F6C9A0") + circ(x - 20, y + 14, 8, "#7FA86A") + circ(x + 20, y + 12, 8, "#7FA86A");
    const Lppl = ppl + svgAt(0, 300, 300, 200, bq(122, GY - 432 + 262));
    /* the photographer's DSLR from behind: two hands, the body, the screen on the back, the speedlight on top (it fires on "žbun") */
    const X = WCAM.x, Y = WCAM.y;
    let cm = rect(X - 104, Y - 50, 208, 120, "#24272c", 20) + rect(X - 104, Y - 50, 208, 22, "#2f333a", 12) + rect(X - 76, Y - 20, 112, 76, "#3E5468", 8) + rect(X - 70, Y - 14, 100, 64, "#7FA2B8", 5)
      + rect(X + 50, Y - 16, 38, 38, "#1b1d22", 19) + circ(X + 69, Y + 46, 9, "#1b1d22") + rect(X - 30, Y - 72, 60, 26, "#24272c", 8) + rect(X - 18, Y - 96, 36, 26, "#1b1d22", 6)
      + rect(X - 10, Y - 120, 20, 30, "#2f333a") + rect(X - 46, Y - 176, 92, 60, "#24272c", 10) + rect(X - 40, Y - 170, 80, 10, "#3a3f4a", 4);
    cm += `<g class="wfl" opacity="0">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = -Math.PI / 2 + (i - 3.5) * 0.36, r0 = 64, r1 = 150; return `<path d="M${f1(X + r0 * Math.cos(a))} ${f1(Y - 146 + r0 * Math.sin(a))} L${f1(X + r1 * Math.cos(a))} ${f1(Y - 146 + r1 * Math.sin(a))}" stroke="#FFF6D8" stroke-width="12" stroke-linecap="round"/>`; }).join("")}</g>`;
    cm += `<path d="M${X - 104} ${Y + 10} Q${X - 150} ${Y + 20} ${X - 160} ${Y + 120} L${X - 92} ${Y + 120} Q${X - 96} ${Y + 50} ${X - 84} ${Y + 40}Z" fill="${S.b}"/>` + rect(X - 128, Y - 6, 40, 30, S.b, 14)
      + `<path d="M${X + 104} ${Y + 10} Q${X + 150} ${Y + 20} ${X + 160} ${Y + 120} L${X + 92} ${Y + 120} Q${X + 96} ${Y + 50} ${X + 84} ${Y + 40}Z" fill="${S.b}"/>` + rect(X + 88, Y - 6, 40, 30, S.b, 14)
      + rect(X - 190, Y + 110, 120, 200, "#2B3A55", 20) + rect(X + 70, Y + 110, 120, 200, "#2B3A55", 20);
    const Lcam = svgAt(X - 260, Y - 300, 520, 640, cm);
    return makeSet(name, [{ Z: 1500, html: Lback }, { Z: 1150, html: Lppl }, { Z: 900, html: Lcam }]);
  }

  /* ================= FLAT: Emir in Munich, three weeks earlier, on the sofa ================= */
  function flatSet(name) {
    NK = 0;
    let out = `<defs><linearGradient id="msky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2F4E8C"/><stop offset=".6" stop-color="#6E8FC6"/><stop offset="1" stop-color="#E9B48A"/></linearGradient></defs>` + rect(-8000, -6000, 16000, 9000, "url(#msky)");
    out += rect(940, -2400, 70, 2600, "#C9D1DC") + `<ellipse cx="975" cy="-1900" rx="150" ry="44" fill="#AEB8C6"/><rect x="890" y="-1950" width="170" height="50" rx="20" fill="#C9D1DC"/>` + rect(965, -2700, 20, 320, "#9AA3B0") + circ(975, -2710, 12, "#E04848");
    for (let i = 0; i < 12; i++) { const x = -3000 + i * 520, h = 380 + ((i * 47) % 5) * 70, w = 480;
      out += rect(x, 420 - h, w, h + 600, ["#E8D6B8", "#D9C3A0", "#EADFC9", "#CDB894"][i % 4]);
      out += `<path d="M${x - 30} ${430 - h} L${x + w / 2} ${150 - h} L${x + w + 30} ${430 - h}Z" fill="${["#B8563B", "#9E4A34", "#C26A45"][i % 3]}"/><path d="M${x - 30} ${430 - h} L${x + w / 2} ${150 - h} L${x + w / 2} ${190 - h} L${x + 10} ${420 - h}Z" fill="#F4F6F8"/><path d="M${x + w / 2} ${150 - h} L${x + w + 30} ${430 - h} L${x + w - 10} ${420 - h} L${x + w / 2} ${190 - h}Z" fill="#DCE3EA"/>`;
      out += rect(x + w / 2 - 40, 300 - h, 80, 90, "#EADFC9") + `<path d="M${x + w / 2 - 54} ${304 - h} L${x + w / 2} ${250 - h} L${x + w / 2 + 54} ${304 - h}Z" fill="#F4F6F8"/>` + rect(x + w / 2 - 24, 320 - h, 48, 50, (i % 3) ? "#F6C76A" : "#5E7298");
      out += rect(x + 60 + (i % 3) * 90, 180 - h, 40, 130, "#8A4A36") + snowCap(x + 60 + (i % 3) * 90, 180 - h, 40, 12);
      for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) out += rect(x + 50 + k * 150, 500 - h + r * 170, 80, 110, (r + k + i) % 3 ? "#F6C76A" : "#7A8FB8"); }
    for (let i = 0; i < 9; i++) { const x = -2600 + i * 700; out += rect(x - 12, 200, 24, 400, "#6B4527") + circ(x, 150, 120, "#E6EDF2") + circ(x - 70, 210, 80, "#D3DEE7") + circ(x + 80, 200, 90, "#F4F6F8"); }
    out += rect(-8000, 560, 16000, 3000, "#E7EAEC");
    const Lout = svgAt(-8000, -6000, 16000, 9600, `<g transform="translate(0 -200)">${out}</g>`);
    const W0 = { x0: -600, x1: 140, y0: -620, y1: 160 };
    let wall = `<path fill-rule="evenodd" fill="#E8E1CF" d="M-4000 -3000 H4000 V700 H-4000Z M${W0.x0} ${W0.y0} H${W0.x1} V${W0.y1} H${W0.x0}Z"/>`;
    wall += `<path fill-rule="evenodd" fill="#FFFDF6" d="M${W0.x0 - 24} ${W0.y0 - 24} H${W0.x1 + 24} V${W0.y1 + 24} H${W0.x0 - 24}Z M${W0.x0} ${W0.y0} H${W0.x1} V${W0.y1} H${W0.x0}Z"/>` + rect((W0.x0 + W0.x1) / 2 - 8, W0.y0, 16, W0.y1 - W0.y0, "#FFFDF6") + rect(W0.x0 - 50, W0.y1 + 20, W0.x1 - W0.x0 + 100, 24, "#D9D2C0", 4);
    const CX = 230, CY = -600, CW = 380;
    wall += rect(CX + CW / 2 - 6, CY - 30, 12, 30, "#8E979D") + rect(CX, CY, CW, 470, "#FFFDF6", 8) + rect(CX, CY, CW, 110, "#C8343B", 8) + rect(CX, CY + 90, CW, 20, "#C8343B");
    wall += txt(CX + CW / 2, CY + 74, 52, "#F2EFE6", "DECEMBAR") + txt(CX + CW / 2, CY + 150, 30, "#7A8794", "2026");
    ["P", "U", "S", "Č", "P", "S", "N"].forEach((d, i) => (wall += txt(CX + 34 + i * 52, CY + 196, 22, "#7A8794", d)));
    for (let d = 1; d <= 31; d++) { const k = d, x = CX + 34 + (k % 7) * 52, y = CY + 240 + Math.floor(k / 7) * 46; if (d === 23 || d === 24) wall += `<circle cx="${x}" cy="${y - 8}" r="22" fill="none" stroke="${d === 23 ? "#C8343B" : "#C99A44"}" stroke-width="5"/>`; wall += `<text x="${x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="700" font-size="24" fill="${k % 7 === 6 ? "#C8343B" : "#1b2b45"}" text-anchor="middle">${d}</text>`; }
    wall += rect(-1300, -300, 420, 16, "#9A6B43") + rect(-1280, -380, 70, 80, "#B86A45", 8) + circ(-1245, -410, 46, "#2E9147") + rect(-1180, -400, 40, 100, "#3F6FB0", 6) + rect(-1130, -390, 36, 90, "#F2C230", 6);
    wall += rect(-1500, -500, 16, 1100, "#4E585E") + `<path d="M-1570 -500 Q-1492 -640 -1414 -500Z" fill="#F2D58A"/>`;
    wall += rect(-4000, 560, 8000, 3000, "#C9A27A"); for (let i = -30; i < 30; i++) wall += rect(i * 160, 560, 6, 3000, "#B98F66");
    const Lwall = svgAt(-4000, -3000, 8000, 7000, wall);
    /* the sofa: the back behind him, the seat + the arms in front (they hide his legs) */
    const sofaB = rect(-440, 330, 820, 300, "#3F6F8E", 40) + rect(-400, 360, 360, 200, "#4A7E9E", 30) + rect(0, 360, 360, 200, "#4A7E9E", 30);
    const sofaF = rect(-470, 590, 880, 170, "#3F6F8E", 26) + rect(-450, 600, 840, 40, "#4A7E9E", 16) + rect(-520, 470, 110, 290, "#36627E", 30) + rect(350, 470, 110, 290, "#36627E", 30) + rect(-420, 760, 30, 40, "#2a2a2a") + rect(320, 760, 30, 40, "#2a2a2a");
    const Lcase = svgAt(300, 200, 600, 500, suitcase(620, 600, 3, "D"));
    const Lemir = P2.el(`emirH-${name}`, LOOK.emirLong, -40, GY);
    let fg = rect(-1700, 520, 900, 60, "#9A6B43", 10) + rect(-1660, 580, 40, 800, "#7A5234") + rect(-1120, 430, 110, 100, "#F4F4F0", 14) + rect(-1110, 440, 90, 16, "#7A5234", 6);
    fg += rect(1020, 400, 150, 170, "#B86A45", 12) + circ(1060, 360, 80, "#2E9147") + circ(1140, 320, 90, "#3DAA55") + circ(1090, 260, 70, "#2E9147");
    const Lfg = svgAt(-1800, 200, 3200, 1400, fg);
    return makeSet(name, [{ Z: 2600, html: Lout }, { snow: 1, Z: 3600 }, { snow: 2, Z: 2400 }, { Z: 1400, html: Lwall }, { Z: 1160, html: Lcase }, { Z: 1120, html: svgAt(-600, 300, 1100, 400, sofaB) }, { Z: 1100, html: Lemir }, { Z: 1080, html: svgAt(-600, 440, 1100, 400, sofaF) }, { Z: 620, html: Lfg }]);
  }

  /* ================= talk envelopes (characters with their OWN lines; the narrator Emir never moves his mouth) ================= */
  const WORDS = {};
  for (const [id, L] of Object.entries(LINES)) {
    const w = []; let a = -1;
    for (let i = 0; i <= L.text.length; i++) { const ch = L.text[i] || " ";
      if (/[\s,.!?]/.test(ch)) { if (a >= 0) { w.push([L.times[a], (L.times[i - 1] ?? L.times[a]) + 0.07]); a = -1; } } else if (a < 0) a = i; }
    WORDS[id] = w;
  }
  const talk = (id, t) => { for (const [a, b] of WORDS[id] || []) if (t >= a - 0.02 && t <= b) return 0.35 + 0.65 * Math.abs(Math.sin((t - a) * Math.PI * 7.5)); return 0; };
  const blink = (t, ph) => (((t + ph * 1.37) % 3.1) < 0.09 ? 1 : 0);

  /* ================= the clocks of the story ================= */
  const NYS = (t) => t >= c.flip + 0.14;                  // this year (from the calendar flip on)
  const DUSK = (t) => (!NYS(t) && t >= c.lapse0 && t < c.flip ? 0.62 * sm(c.lapse0 + 0.1, c.next, t) : 0);
  const minutesAt = (t) => {
    if (NYS(t)) return 17 * 60 + 40 + (t - c.leoCut) * 0.5;
    if (t < c.clock8) return 7 * 60 + 59;
    if (t < c.lapse0) return 8 * 60 + (t - c.clock8) * 2;
    return 8 * 60 + 4 + (11 * 60 + 56) * sm(c.lapse0 + 0.05, c.next - 0.1, t);
  };
  const hhmm = (m) => { m = Math.floor(m); return `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };
  /* Emir outside the door, last year: deep in the queue → at the glass on "sljedeći" */
  const EMZ = (t) => t < c.lapse0 ? 1600 : lerp(1900, 1440, E(c.lapse0 + 0.55 * (c.next - c.lapse0), c.next, t));
  /* Emir on the street: last year's run; this year's walk past the queue */
  const EMX0 = -2600, EMX1 = -1250;
  const emLYx = (t) => { if (t < c.run0) return EMX0; if (t < c.turn) return lerp(EMX0, EMX1, E(c.run0, c.turn, t, (x) => x * (0.35 + 0.65 * x) / 1)); return lerp(EMX1, EMSPOT, E(c.turn, c.skid + 0.12, t, eo)); };
  /* v3: he walks in from the left (off frame), steps into the shot as the window clock flips to 10:00, walks past the queue */
  const emNYx = (t) => (t < c.door2 + 0.4 ? lerp(-660, 350, E(c.street3, c.door2 - 0.05, t, (x) => x * (1.15 - 0.15 * x))) : lerp(350, 515, E(c.door2 + 0.4, c.mama2, t, (x) => x)));

  /* ================= build ================= */
  let LOGO_PATHS = "", SP = null;
  function build() {
    LOGO_PATHS = $("#logo-src").innerHTML;
    const h = host();
    h.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><filter id="mblur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur id="mblurG" stdDeviation="0 0"/></filter></defs></svg>`;
    streetSet("street");
    shopSet("shop");
    mamaSet("mama");
    weddingSet("wedding");
    flatSet("flat");
    for (const s of Object.values(SETS)) { s.el.style.display = "none"; s.vis = false; }
  }

  /* ================= what is on screen when ================= */
  function stageAt(t) {
    if (t < c.inShop) return "street";
    if (t < c.wed) return "shop";
    if (t < c.mama) return "wedding";   // v5: the brother's wedding (the flash freezes it into the photo)
    if (t < c.trudge) return "mama";
    if (t < c.reg) return "street";   // v4: the night trudge-away
    if (t < c.street2) return "shop";
    if (t < c.munich) return "street";
    if (t < c.leoCut) return "flat";
    if (t < c.street3) return "shop";
    if (t < c.mama2) return "street";
    return "mama";
  }
  const byId = (id) => document.getElementById(id);
  const anim = (el) => { const t = T_NOW, ph = Math.floor(t / 0.16) % 3, tw = Math.floor(t / 0.5) % 3;
    el.querySelectorAll(".bl").forEach((b) => b.setAttribute("opacity", b.classList.contains(`b${ph}`) ? 0.25 : 1));
    el.querySelectorAll(".sl").forEach((b) => b.setAttribute("opacity", b.classList.contains(`s${tw}`) ? 0.55 : 1));
    el.querySelectorAll(".polest").forEach((g) => g.setAttribute("transform", `translate(0 ${((t * 60) % 80).toFixed(1)})`)); };
  const backOut = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);

  /* ================= posing: the STREET ================= */
  function poseStreet(set, t) {
    const n = set.name, el = set.el, ly = t < c.inShop, s3 = t >= c.street3, trd = TRD(t);
    anim(el);
    el.querySelector(".wclk").textContent = trd ? "20:01" : s3 ? (t < c.onTime ? "09:59" : "10:00") : "07:59";   // v3: 09:59 → 10:00 on "tačno"
    el.querySelector(".stkW").setAttribute("opacity", ly || trd ? 0 : 1);
    /* v4: the trudge-away (night): slow, heads down, the cases rolling; Emir glances back at the locked door */
    if (trd) TRX.forEach((x, i) => { const ph = t * 7 + i * 1.7, e = i === TRE, dt = t - c.trudge;
      P2.pose(byId(e ? `trE-${n}` : `tr${i}-${n}`), { x: -(88 + (i % 3) * 8) * dt, legL: 14 * Math.sin(ph), legR: -14 * Math.sin(ph), bob: 3 * Math.abs(Math.sin(ph)), lean: -3, head: e ? (dt < 0.9 ? 6 : -5) : -6 + 2 * Math.sin(ph * 0.3),
        mood: e ? "sad" : ["sad", "bored", "sad", "flat"][i % 4], look: e ? (dt < 0.9 ? 7 : -3) : -4, lookY: e && dt < 0.9 ? 0 : 4, blink: blink(t, i * 0.7), snow: 0.6, armL: 0, armR: 0 }); });
    /* Emir last year */
    const ex = emLYx(t), run = ly && t >= c.run0 && t < c.turn + 0.1 ? 1 : 0, skid = ly && t >= c.turn && t < c.skid + 0.2 ? 1 : 0, ph = t * 19;
    const grab = ly && t >= c.grab && t < c.run0 ? sm(c.grab, c.grab + 0.12, t) : 0;
    P2.pose(byId(`emL-${n}`), { on: ly, x: ex, legL: run ? 30 * Math.sin(ph) : skid ? -18 : 0, legR: run ? -30 * Math.sin(ph) : skid ? -10 : 0, bob: run ? 10 * Math.abs(Math.sin(ph)) : 1.5 * Math.sin(t * 2),
      lean: run ? 7 : skid ? -11 * (1 - sm(c.skid, c.skid + 0.25, t)) : 0, head: t < c.run0 ? -7 + (grab ? 6 * Math.sin(t * 16) : 2 * Math.sin(t * 1.6)) : run ? 3 * Math.sin(ph * 0.5) : 4,
      armL: grab ? 168 * grab : run ? 35 * Math.sin(ph) : 0, armR: grab ? -168 * grab : run ? -35 * Math.sin(ph) : 0,
      mood: t < c.grab ? "sad" : t < c.run0 ? "surprised" : t < c.turn + 0.05 ? "smile" : t < c.punch + 0.3 ? "surprised" : "sad",
      look: t < c.run0 ? -7 : run ? 6 : 6, lookY: t < c.run0 ? 1 : 0, blink: blink(t, 0.4), snow: 0 });
    /* Emir this year: walks past the queue (front view), turns at the door for the smirk, then goes in (back view) */
    const nx = emNYx(t), walk = s3 && t < c.door2 - 0.05 ? 1 : 0, ph2 = t * 13, inside = t >= c.door2 + 0.4;
    P2.pose(byId(`emN-${n}`), { on: s3 && !inside, x: nx, legL: walk ? 22 * Math.sin(ph2) : 0, legR: walk ? -22 * Math.sin(ph2) : 0, bob: walk ? 6 * Math.abs(Math.sin(ph2)) : 1.5 * Math.sin(t * 2),
      head: t >= c.door2 ? -5 : t >= c.sneer ? 4 : 2 * Math.sin(t * 1.4), mood: t >= c.sneer - 0.05 && t < c.door2 + 0.35 ? "smirk" : "smile", look: t >= c.door2 ? -7 : t >= c.sneer ? 7 : 3, lookY: t >= c.door2 ? 1 : 0,
      blink: t >= c.sneer && t < c.door2 ? 0 : blink(t, 0.9), snow: 0.15 });   // v5: "Kaže on, prvi je." = the side-eye + the smirk (mouth closed)
    const ent = E(c.door2 + 0.4, c.mama2, t, (x) => x);
    P2.pose(byId(`emB-${n}`), { on: s3 && inside, x: nx, y: -26 * ent, s: 1 - 0.1 * ent, legL: 16 * Math.sin(ph2), legR: -16 * Math.sin(ph2), bob: 4 * Math.abs(Math.sin(ph2)) });
    /* the crowd: pressed on the glass (back view); this year at 10:00 they turn round as he passes (front view), jaws drop on "Ja sam prvi." */
    const turned = (x) => s3 && (nx >= x - 110 || t >= c.door2 - 0.15);
    const aside = (x) => (s3 && AWAY(x) ? 230 * E(c.door2 - 0.55, c.door2 - 0.1, t) : 0);
    BROW.forEach((x, i) => { const tf = turned(x), phs = i * 0.9, dx = aside(x);
      P2.pose(byId(`cb${i}-${n}`), { on: !tf && !trd, x: dx, bob: 2 * Math.sin(t * 2.6 + phs), lean: 3 + 2 * Math.sin(t * 1.9 + phs), head: 3 * Math.sin(t * 1.4 + phs), armL: i % 4 === 1 ? 150 : 0, armR: i % 4 === 3 ? -150 : 0, snow: 0.5 });
      P2.pose(byId(`cf${i}-${n}`), { on: tf, x: dx, mood: t >= c.door2 ? "shock" : "surprised", look: clamp((nx - x) / 30, -7, 7), head: 3 * Math.sin(t * 1.3 + phs), blink: blink(t, phs), y: t >= c.door2 ? 3 : 0, snow: 0.5 }); });
    FROW.forEach((x, i) => { const tf = turned(x), phs = i * 1.3 + 0.4, dx = aside(x);
      P2.pose(byId(`db${i}-${n}`), { on: !tf && !trd, x: dx, bob: 3 * Math.sin(t * 3 + phs), lean: 3 * Math.sin(t * 2.2 + phs), head: 4 * Math.sin(t * 1.7 + phs), armL: i % 3 === 0 ? 150 : 0, snow: 0.5 });
      P2.pose(byId(`df${i}-${n}`), { on: tf, x: dx, mood: t >= c.door2 ? "shock" : "surprised", look: clamp((nx - x) / 30, -7, 7), head: 3 * Math.sin(t * 1.5 + phs), blink: blink(t, phs), snow: 0.5 }); });
    /* the loud one, at the front, facing us: last year "Ja sam prvi, brate!" (the hand shoved in the air); this year he shouts at Emir */
    const tk = ly ? talk("v03", t) : s3 ? talk("v13", t) : 0, act = ly ? sm(c.punch - 0.15, c.punch + 0.05, t) : s3 ? sm(c.shout - 0.15, c.shout + 0.05, t) * (1 - sm(c.door2, c.door2 + 0.2, t)) : 0.35;
    P2.pose(byId(`loud-${n}`), { on: !trd, x: 0, armL: act > 0.3 ? 160 + 10 * Math.sin(t * 11) : 30 * Math.sin(t * 2), me: act > 0.3 && !(s3 && t >= c.door2) ? 1 : 0, talk: tk, boil: s3 && t >= c.door2 ? 0 : Math.max(act, 0.25), tt: t,
      mood: s3 && t >= c.door2 ? "shock" : tk > 0 || act > 0.3 ? "angry" : "angry", head: 3 * Math.sin(t * 2) + 6 * act * Math.sin(t * 13) * (tk > 0 ? 1 : 0.3), bob: 7 * act * Math.abs(Math.sin(t * 9)),
      look: s3 ? clamp((nx - LOUDX) / 30, -7, 7) : -3, blink: blink(t, 0.6), snow: 0.6 });
    /* Leo: inside behind the window (07:59), then in the doorway at 10:00 (the nod) */
    P2.pose(byId(`leoI-${n}`), { on: !s3 && !trd, mood: "surprised", look: -5, blink: blink(t, 1.5), head: 3 * Math.sin(t * 1.2), bob: 1.5 * Math.sin(t * 2) });
    const nod = t >= c.door2 ? Math.sin((t - c.door2) * 11) * (1 - sm(c.door2 + 0.35, c.door2 + 0.7, t)) : 0;
    P2.pose(byId(`leoD-${n}`), { on: s3 && t >= c.door2 - 0.1, mood: "happy", look: -6, lookY: 2, head: -4 + 9 * nod, headY: 6 * Math.max(0, nod), blink: blink(t, 0.3), armR: -30 });
    /* the door: shut (ZATVORENO, 07:59); at 10:00 it opens for Emir */
    const d = byId(`door-${n}`), op = s3 ? E(c.door2 - 0.08, c.door2 + 0.14, t, eo) : 0;
    const tr = `scaleX(${(1 - 0.86 * op).toFixed(3)}) skewY(${(-6 * op).toFixed(2)}deg)`; if (d.__tr !== tr) { d.style.transform = tr; d.__tr = tr; }
    d.querySelector(".dsZ").setAttribute("opacity", s3 ? 0 : 1); d.querySelector(".dsO").setAttribute("opacity", s3 ? 1 : 0); d.querySelector(".key").setAttribute("transform", "");
  }

  /* ================= posing: the SHOP ================= */
  const RUN0 = (i) => c.doorOpen + 0.08 + [0, 1, 2, 4, 5, 3, 6, 7, 8, 10, 9, 11][i] * 0.065;
  const goneIn = (i) => c.ticks[Math.min(7, Math.floor(((i * 5) % NQ) * 8 / NQ))];             // the inside crowd: one by one on the clock ticks
  const goneOut = (i, N, a) => c.lapse0 + 0.08 + (a * (c.next - c.lapse0)) * ((i * 7) % N) / N;   // the queue outside thins out
  function poseShop(set, t) {
    const n = set.name, el = set.el, ny = NYS(t), ly = !ny;
    anim(el);
    const lit = ly && t >= c.dark && t < c.mama ? 0 : 1;
    if (!lit) el.querySelectorAll(".bl").forEach((b) => b.setAttribute("opacity", 0.2));
    /* the queue outside + the faces on the glass */
    for (let i = 0; i < 11; i++) { const phs = i * 0.9;
      P2.pose(byId(`of${i}-${n}`), { on: ly && t < c.mama && (t < c.lapse0 || t < goneOut(i, 11, 0.85)), bob: 3 * Math.sin(t * 3 + phs), lean: 3 * Math.sin(t * 2.1 + phs), head: 4 * Math.sin(t * 1.7 + phs), mood: t < c.doorOpen ? ["grin", "shock", "angry", "surprised"][i % 4] : ["bored", "sad", "flat", "bored"][i % 4], look: 3 * Math.sin(t + i), blink: blink(t, phs), snow: 0.5,
        armR: t < c.doorOpen && i % 3 === 0 ? -150 + 10 * Math.sin(t * 6 + i) : 0, y: t < c.doorOpen ? -10 * Math.abs(Math.sin(t * 4 + phs)) : 0 }); }
    for (let i = 0; i < 7; i++) { const phs = i * 1.3 + 0.4;
      P2.pose(byId(`on${i}-${n}`), { on: ly && t < c.mama && (t < c.lapse0 || t < goneOut(i, 7, 0.5)), bob: 4 * Math.sin(t * 3.4 + phs), lean: 4 * Math.sin(t * 2.4 + phs), head: 5 * Math.sin(t * 1.9 + phs), mood: t < c.doorOpen ? ["shock", "grin", "angry", "grin"][i % 4] : ["sad", "bored", "flat"][i % 3], look: 4 * Math.sin(t * 0.8 + i), blink: blink(t, phs), snow: 0.6,
        armL: t < c.doorOpen && i % 2 ? 150 : 0, armR: t < c.doorOpen && !(i % 2) ? -150 : 0, y: t < c.doorOpen ? -14 * Math.abs(Math.sin(t * 3.6 + phs)) : 0 }); }
    for (let i = 0; i < 3; i++) { const phs = i * 1.1;
      P2.pose(byId(`fg${i}-${n}`), { on: ly && t < c.doorOpen + 0.12, squash: 0.85 + 0.15 * Math.sin(t * 5 + phs), x: 6 * Math.sin(t * 2.3 + phs), y: 4 * Math.sin(t * 3 + phs), armL: 150, armR: -150, mood: ["shock", "grin", "shock"][i], look: [5, -3, -6][i], lookY: -2, blink: 0, head: [4, -3, -5][i] }); }
    /* Emir outside (last year): hopeful in the queue → at the glass; the slap → sad */
    const atG = E(c.lapse0 + 0.55 * (c.next - c.lapse0), c.next, t), wk = atG > 0 && atG < 1 ? 1 : 0, phE = t * 12;
    if (t < c.lapse0) P2.pose(byId(`emO-${n}`), { x: -120, mood: "surprised", look: 7 * Math.sign(Math.sin((t - c.kaoJa) * 6 + 0.4)), lookY: 0, head: 3 * Math.sin(t * 5), blink: 0, bob: 1.5 * Math.sin(t * 3), snow: 0 });   // v4 "kao ja": he looks left, right: all like him
    else P2.pose(byId(`emO-${n}`), { x: lerp(-30, -100, atG), legL: wk ? 18 * Math.sin(phE) : 0, legR: wk ? -18 * Math.sin(phE) : 0, bob: wk ? 5 * Math.abs(Math.sin(phE)) : 1.5 * Math.sin(t * 2),
      mood: t < c.slam ? (t < c.next ? "flat" : "smile") : t < c.slam + 0.3 ? "surprised" : "sad", head: t >= c.slam + 0.3 ? -6 + 1.5 * Math.sin(t * 1.3) : 2 * Math.sin(t * 1.5), look: t >= c.slam ? 0 : 2, lookY: t >= c.slam + 0.3 ? 4 : 0,
      blink: t >= c.slam && t < c.slam + 0.3 ? 0 : blink(t, 0.4), armL: 0, snow: 0, y: t >= c.slam && t < c.slam + 0.12 ? -6 : 0 });
    /* the door: shut (ZATVORENO, 07:59) → OTVORENO at 08:00 → bursts open → shut again for the long day; 20:00: the slapped sign */
    const open = ly ? E(c.doorOpen, c.doorOpen + 0.16, t, eo) * (1 - sm(c.lapse0 - 0.08, c.lapse0 + 0.02, t)) : 0;
    const dl = byId(`dl-${n}`), dr = byId(`dr-${n}`);
    const shake = ly && t > c.doorOpen + 0.14 && t < c.doorOpen + 0.5 ? 2 * Math.sin((t - c.doorOpen) * 60) * (1 - (t - c.doorOpen) / 0.5) : 0;
    const trL = `scaleX(${(1 - 0.84 * open).toFixed(3)}) skewY(${(-7 * open + shake).toFixed(2)}deg)`, trR = `scaleX(${(1 - 0.84 * open).toFixed(3)}) skewY(${(7 * open - shake).toFixed(2)}deg)`;
    if (dl.__tr !== trL) { dl.style.transform = trL; dl.__tr = trL; } if (dr.__tr !== trR) { dr.style.transform = trR; dr.__tr = trR; }
    const fl = clamp((t - (c.clock8 + 0.05)) / 0.22), sxx = ny ? 1 : Math.abs(Math.cos(fl * Math.PI)), opn = ny || fl >= 0.5;
    dl.querySelector(".dsign").setAttribute("transform", `translate(100 70) scale(${Math.max(0.04, sxx).toFixed(3)} 1) translate(-100 -70)`);
    dl.querySelector(".dsign").setAttribute("opacity", ly && t >= c.next - 0.2 && t < c.mama ? 0 : 1);
    dl.querySelector(".dsZ").setAttribute("opacity", opn ? 0 : 1); dl.querySelector(".dsO").setAttribute("opacity", opn ? 1 : 0);
    const sl = ly && t >= c.slam - 0.03 && t < c.mama, sk = E(c.slam - 0.03, c.slam + 0.1, t, backOut);
    dl.querySelector(".slap").setAttribute("opacity", sl ? 1 : 0);
    dl.querySelector(".slap").setAttribute("transform", `translate(100 312)`);
    dl.querySelector(".slapIn").setAttribute("transform", `scale(${(sl ? 1.7 - 0.7 * sk : 1).toFixed(3)}) rotate(${(sl ? -4 * (1 - sk) - 2 : 0).toFixed(2)})`);
    /* the clocks */
    const m = minutesAt(t); el.querySelector(".dclk").textContent = hhmm(m);
    el.querySelectorAll(".ch-m").forEach((g) => g.setAttribute("transform", `rotate(${((m % 60) * 6).toFixed(1)} ${MIR + 330} -250)`));
    el.querySelectorAll(".ch-h").forEach((g) => g.setAttribute("transform", `rotate(${(((m / 60) % 12) * 30).toFixed(1)} ${MIR + 330} -250)`));
    /* the calendar flips 2025 → 2026 on "godine"; the invitation pops on "ženim" */
    const pf = clamp((t - c.flip) / 0.28), psy = t >= c.flip ? Math.abs(Math.cos(pf * Math.PI)) : 1, p26 = t >= c.flip && pf >= 0.5;
    el.querySelector(".calpg").setAttribute("transform", `translate(0 ${CAL.y}) scale(1 ${Math.max(0.04, psy).toFixed(3)}) translate(0 ${-CAL.y})`);
    el.querySelector(".cal25").setAttribute("opacity", p26 ? 0 : 1); el.querySelector(".cal26").setAttribute("opacity", p26 ? 1 : 0);
    const iv = t >= c.invite && t < c.street2 + 0.2, ik = E(c.invite, c.invite + 0.22, t, backOut);
    el.querySelector(".inv").setAttribute("opacity", iv ? 1 : 0); el.querySelector(".invIn").setAttribute("transform", `scale(${Math.max(0.01, iv ? ik : 0).toFixed(3)})`);
    el.querySelector(".stkM").setAttribute("opacity", ny ? 1 : 0);
    /* the register: −750,00 KM (50 × 15 KM) */
    const rT = el.querySelector(".regT"), rS = el.querySelector(".regS");
    let val = 0, sub = "", col = "#9fb3a8";
    if (ly && t >= c.reg) { val = -750 * E(c.minus - 0.3, c.minus, t, (x) => x); sub = "50 × 15 KM"; col = t >= c.minus - 0.3 ? "#E86870" : col; }
    const vs = `${val > 0 ? "+" : val < 0 ? "−" : ""}${Math.abs(Math.round(val)).toLocaleString("de-DE")},00 KM`;
    if (rT.textContent !== vs) rT.textContent = vs; if (rT.getAttribute("fill") !== col) rT.setAttribute("fill", col); if (rS.textContent !== sub) rS.textContent = sub;
    /* Leo at the door: the keys → flattened by the flood (close), two of the crowd pressing him */
    const lw = byId(`leoW-${n}`), slam = E(c.doorOpen + 0.06, c.doorOpen + 0.16, t, eo), q = E(c.leoSq - 0.05, c.leoSq + 0.12, t, eo);
    P2.pose(lw, { on: ly && t < c.lapse0, x: lerp(-60, 30, slam), sx: 1 + 0.16 * slam + 0.12 * q, sy: 1 - 0.1 * slam - 0.05 * q, armL: lerp(0, 155, slam) + 5 * Math.sin(t * 9) * slam, armR: lerp(t > c.clock8 - 0.3 ? -40 : -10, -155, slam) - 5 * Math.sin(t * 8) * slam,
      squash: 0.9 * q, mood: slam > 0.5 ? "shock" : "surprised", look: slam > 0.5 ? (q > 0.5 ? 2 * Math.sin(t * 6) : -6) : -8, head: slam > 0.5 ? 6 + 3 * Math.sin(t * 7) : 2 * Math.sin(t * 2), blink: q > 0.5 ? 0 : blink(t, 2.1), bob: slam > 0.5 ? 0 : 1.5 * Math.sin(t * 2) });
    const pr = ly && t >= c.leoSq - 0.1 && t < c.lapse0;
    P2.pose(byId(`pr0-${n}`), { on: pr, x: 22 * q + 6 * Math.sin(t * 7), lean: 12, bob: 3 * Math.sin(t * 9), head: 6, armR: -60 });
    P2.pose(byId(`pr1-${n}`), { on: pr, x: -22 * q - 6 * Math.sin(t * 6), lean: -12, bob: 3 * Math.sin(t * 8 + 1), head: -6, armL: 60 });
    /* Leo from the back, 20:00: walks to the door, slaps the sign on the glass */
    const lb = E(c.next - 0.45, c.slam - 0.22, t), wb = lb > 0 && lb < 1 ? 1 : 0, reach = sm(c.slam - 0.25, c.slam - 0.03, t);
    P2.pose(byId(`leoB-${n}`), { on: ly && t >= c.next - 0.45 && t < c.mama, x: lerp(320, 95, lb), legL: wb ? 16 * Math.sin(t * 12) : 0, legR: wb ? -16 * Math.sin(t * 12) : 0, bob: wb ? 4 * Math.abs(Math.sin(t * 12)) : 0, armL: 110 * reach * (1 - 0.85 * sm(c.slam + 0.06, c.slam + 0.3, t)), lean: -4 * reach });
    /* this year: Leo cutting; the push lands; he glances at the phone */
    const cut = ny && t >= c.leoCut && t < c.street3, gl = sm(c.push + 0.05, c.push + 0.25, t);
    P2.pose(byId(`cl-${n}`), { on: cut, y: 6, head: 2 * Math.sin(t * 1.3), mood: "smile", blink: blink(t, 3), look: 4 * (1 - gl) + 6 * gl, bob: 2 * Math.sin(t * 9) });
    P2.pose(byId(`leoC-${n}`), { on: cut, armR: -128 - 9 * Math.sin(t * 9) * (1 - 0.7 * gl), armL: -14, mood: "happy", look: 7, lookY: 0, blink: blink(t, 1.7), head: 4 * Math.sin(t * 1.2) * (1 - gl) + 6 * gl, lean: 3, bob: 2 * Math.sin(t * 6) });
    el.querySelectorAll(".clipbit").forEach((b) => { const k = +b.dataset.k, per = 0.6, u = (((t + k * 0.23) % per) + per) % per / per, x0 = 20 + ((k * 37) % 90);
      b.setAttribute("x", x0.toFixed(1)); b.setAttribute("y", (370 + 190 * u).toFixed(1)); b.setAttribute("opacity", cut ? (1 - u).toFixed(2) : 0); b.setAttribute("transform", `rotate(${(k * 40 + u * 200).toFixed(0)} ${x0} ${370 + 190 * u})`); });
    /* v5: the real iPhone: dark until the push; on the push the lock screen wakes + the Chairo banner pops (all at once, 0.2 s) */
    if (SP) { const on = ny && t >= c.push, bk = E(c.push, c.push + 0.2, t, backOut);
      const o = on ? "0" : "1"; if (SP.off.__o !== o) { SP.off.style.opacity = o; SP.off.__o = o; }
      const tr = `translateY(${(-14 * (1 - bk)).toFixed(2)}px) scale(${(0.94 + 0.06 * bk).toFixed(3)})`, op = on ? "1" : "0";
      if (SP.pn.__tr !== tr) { SP.pn.style.transform = tr; SP.pn.__tr = tr; } if (SP.pn.__o !== op) { SP.pn.style.opacity = op; SP.pn.__o = op; } }
    /* the crowd inside: the flood at 08:00; one by one they go on the clock ticks */
    for (let i = 0; i < NQ; i++) {
      const b = byId(`q${i}-${n}`), r0 = RUN0(i), u = E(r0, r0 + 0.42, t, eo), phs = i * 0.77;
      const xd = -60 + (i % 3) * 60, runk = 1 - sm(r0 + 0.3, r0 + 0.5, t), me = t > r0 + 0.5 && i % 3 !== 1;
      const st = { on: ly && t >= r0 && t < goneIn(i) && t < c.mama, x: lerp(xd * 0.87, QX[i], u), y: lerp(-70, 0, u), s: lerp(0.8, 1, u), legL: 22 * Math.sin(t * 24 + i) * runk, legR: -22 * Math.sin(t * 24 + i) * runk, bob: 2 * Math.sin(t * 1.6 + phs) + 6 * Math.abs(Math.sin(t * 24 + i)) * runk, lean: 3 * runk,
        head: 3 * Math.sin(t * 1.1 + phs), look: 3 * Math.sin(t * 0.6 + phs), blink: blink(t, phs), me: me ? 1 : 0, mood: me ? ["grin", "angry", "grin", "smile"][i % 4] : "surprised", snow: 0.3 };
      if (me) st.bob += 4 * Math.abs(Math.sin(t * 7 + phs));
      if (i === LOUD) { st.boil = 0.5; st.tt = t; st.mood = "angry"; st.armL = 40 + 20 * Math.sin(t * 11); st.me = 1; }
      P2.pose(b, st);
    }
  }

  /* ================= posing: MAMA's wall + the FLAT ================= */
  function poseMama(set, t) {
    const n = set.name, two = t >= c.mama2;
    byId("ph2").style.visibility = two ? "visible" : "hidden";
    for (const [id, md, lk] of [["pm-ph1", ...WPOSE.m], ["pk-ph1", ...WPOSE.k], ["pg-ph1", ...WPOSE.g], ["pb-ph1", ...WPOSE.b], ["pt-ph1", ...WPOSE.t], ["qm-ph2", "happy", 2], ["qe-ph2", "smile", 3], ["qa-ph2", "happy", -3], ["qb-ph2", "happy", -2]])
      P2.pose(byId(id), { mood: md, look: lk, armL: id === "pb-ph1" || id === "qa-ph2" ? -30 : 0, armR: id === "pb-ph1" || id === "qa-ph2" ? 30 : 0 });
    const shake = two ? 0 : Math.sin((t - c.mama) * 9) * sm(c.mama + 0.25, c.mama + 0.5, t) * (1 - sm(c.trudge - 0.5, c.trudge - 0.2, t));
    P2.pose(byId(`mama-${n}`), { x: two ? 60 : -470, mood: two ? "happy" : "bored", head: 10 * shake + (two ? 4 : -2), look: two ? 6 : 5, lookY: two ? -3 : -4, blink: blink(t, 0.5), bob: 1.5 * Math.sin(t * 1.7), armL: two ? 0 : -20, armR: two ? 0 : 20 });
  }
  /* v5: the wedding: a breath of life until the flash ("žbun"), then everything FREEZES (the photo) until mama's wall */
  function poseWedding(set, t0) {
    const n = set.name, t = Math.min(t0, c.flash), fl = t0 >= c.flash && t0 < c.flash + 0.16;
    WED.forEach(([id, , x], i) => { const [md, lk] = WPOSE[id[1]], k = id === "wk";
      P2.pose(byId(`${id}-${n}`), { mood: md, look: k ? 0 : lk, lookY: 0, blink: t0 >= c.flash ? 0 : blink(t, i * 0.8 + 0.3), bob: 1.6 * Math.sin(t * 2.1 + i), head: (k ? 0 : 2.2 * Math.sin(t * 1.3 + i)) + (id === "wm" ? -4 : 0),
        armL: id === "wb" ? -30 : id === "wg" ? 14 : 0, armR: id === "wb" ? 30 : id === "wt" ? -10 : 0, lean: id === "wm" ? 3 : 0 }); });
    set.el.querySelector(".wfl").setAttribute("opacity", fl ? 1 : 0);
  }
  function poseFlat(set, t) {
    P2.pose(byId(`emirH-${set.name}`), { y: 110, phone: 1, head: 8 + 2 * Math.sin(t * 1.4), lookY: 6, look: 0, mood: t > c.done ? "closed" : "smile", blink: t > c.done ? 0 : blink(t, 0.7), bob: 1.5 * Math.sin(t * 1.8) });
  }

  /* ================= the camera per stage ================= */
  const cam = (x, y, z, sy = 0, r = 0, sx = 0) => ({ x, y, z, sy, r, sx });
  const mixC = (A, B, k) => ({ x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k), z: lerp(A.z, B.z, k), sy: lerp(A.sy, B.sy, k), r: lerp(A.r, B.r, k), sx: lerp(A.sx || 0, B.sx || 0, k) });
  const drift = (C0, t, a = 1) => Object.assign({}, C0, { x: C0.x + 10 * a * Math.sin(t * 0.9), y: C0.y + 6 * a * Math.sin(t * 0.7 + 1), r: C0.r + 0.25 * a * Math.sin(t * 0.6) });
  const WHIP = 0.16;
  function whipIn(C0, t, t0, dir = 1, dist = 900) { const k = clamp((t - t0) / WHIP); if (k >= 1) return C0; return Object.assign({}, C0, { x: C0.x - dir * dist * (1 - eo(k)) }); }
  function whipOut(C0, t, t1, dir = 1, dist = 900) { const k = clamp((t - (t1 - WHIP)) / WHIP); if (k <= 0) return C0; return Object.assign({}, C0, { x: C0.x + dir * dist * k * k }); }
  const jolt = (C0, t, t0, a = 1) => { if (t < t0 || t > t0 + 0.4) return C0; const j = 1 - (t - t0) / 0.4; return Object.assign({}, C0, { y: C0.y + 12 * a * j * Math.sin((t - t0) * 50), r: C0.r + 0.7 * a * j * Math.sin((t - t0) * 40) }); };
  const SH = {
    door0: cam(0, 150, 900), kao: cam(-120, 330, 1000), kao2: cam(-125, 300, 1090), door0b: cam(0, 156, 935), flood: cam(40, 60, 180, 20),
    leoC: cam(330, 300, 990), leoC2: cam(330, 296, 1030),
    lap0: cam(-40, 250, 520), lap1: cam(-70, 262, 700), face: cam(-100, 282, 1010),
    reg: cam(REGX, 230, 660), regIn: cam(REGX, 250, 735),
    cal: cam(540, 150, 790), calIn: cam(548, 170, 860),
    cut: cam(-960, 232, 700), cutIn: cam(-950, 236, 740), phone: cam(PHX, PHY + 4, 1175),
  };
  function shot(t, st) {
    let C0;
    if (st === "street") {
      if (t < c.inShop) {
        C0 = mixC(cam(EMX0 + 10, 330, 465), cam(EMX0 + 10, 322, 510), sm(0, c.run0, t));
        if (t >= c.run0 - 0.1) C0 = mixC(C0, cam(emLYx(t) + 150, 300, 300), E(c.run0 - 0.1, c.run0 + 0.4, t));
        if (t >= c.turn - 0.08) C0 = mixC(C0, cam(20, 230, -120), E(c.turn - 0.08, c.turn + 0.26, t));
        if (t >= c.punch + 0.25) { C0 = mixC(C0, cam(LOUDX - 20, 250, 380), E(c.punch + 0.25, c.hookOff - 0.1, t)); }
        return whipOut(drift(C0, t, 0.5), t, c.inShop + 0.08, 1, 600);
      }
      if (TRD(t)) {   // v4: the night line trudges left, away from the locked door; the camera drifts with them
        const ex = TRX[TRE] - 96 * (t - c.trudge);   // Emir in the line: wide with the locked door → push in on him
        C0 = mixC(cam(60, 250, -80), cam(ex + 30, 268, 200), E(c.trudge + 0.5, c.reg - 0.1, t));
        return whipOut(whipIn(drift(C0, t, 0.4), t, c.trudge + 0.04, 1, 700), t, c.reg + 0.08, 1, 700);
      }
      if (t < c.munich) {
        C0 = mixC(cam(260, 200, -160), cam(-120, 220, -40), E(c.street2 + 0.12, c.empty - 0.05, t));
        C0 = mixC(C0, cam(EMSPOT + 60, 300, 400), E(c.empty - 0.05, c.empty + 0.4, t, eo));
        C0.z += 40 * sm(c.empty + 0.4, c.munich, t);
        return whipOut(whipIn(drift(C0, t, 0.5), t, c.street2 + 0.04, 1, 700), t, c.munich + 0.08, 1, 700);
      }
      const nx3 = emNYx(Math.min(t, c.door2));
      C0 = cam(lerp(-330, Math.max(-330, nx3 + 70), E(c.onTime - 0.1, c.onTime + 0.7, t)), lerp(280, 300, E(c.onTime, c.onTime + 0.7, t)), lerp(150, 300, E(c.onTime, c.onTime + 0.8, t)));
      C0 = mixC(C0, cam(Math.max(nx3 + 70, (nx3 + LOUDX) / 2 + 20), 292, 205), E(c.shout - 0.4, c.shout + 0.05, t));   // v5: the loud one + Emir both in frame (the bubble)
      C0 = mixC(C0, cam(430, 268, 400), E(c.door2 - 0.35, c.door2 + 0.1, t));
      C0.z += 50 * sm(c.door2 + 0.1, c.mama2, t);
      return whipOut(whipIn(drift(C0, t, 0.4), t, c.street3 + 0.04, 1, 700), t, c.mama2 + 0.08, -1, 700);
    }
    if (st === "shop") {
      if (t < c.lapse0) {
        C0 = whipIn(mixC(SH.door0, SH.door0b, sm(c.inShop, c.doorOpen, t)), t, c.inShop + 0.04, 1, 600);
        C0 = mixC(C0, SH.flood, E(c.doorOpen + 0.03, c.doorOpen + 0.35, t));
        C0 = jolt(C0, t, c.doorOpen + 0.1);
        C0 = mixC(C0, mixC(SH.kao, SH.kao2, sm(c.kaoJa + 0.2, c.leoSq, t)), E(c.kaoJa - 0.06, c.kaoJa + 0.16, t, eo));   // v4 "kao ja": push through the open door onto Emir outside
        C0 = mixC(C0, mixC(SH.leoC, SH.leoC2, sm(c.leoSq + 0.1, c.lapse0, t)), E(c.leoSq - 0.1, c.leoSq + 0.08, t, eo));
        C0 = jolt(C0, t, c.leoSq + 0.05, 0.7);
        return whipOut(drift(C0, t, 0.4), t, c.lapse0 + 0.08, -1, 600);
      }
      if (t < c.mama) {
        C0 = whipIn(mixC(SH.lap0, SH.lap1, E(c.lapse0, c.next, t)), t, c.lapse0 + 0.06, -1, 600);
        C0 = mixC(C0, SH.face, E(c.next - 0.1, c.slam - 0.12, t));
        C0 = jolt(C0, t, c.slam, 0.8);
        C0.z += 25 * sm(c.slam + 0.2, c.mama, t);
        return whipOut(drift(C0, t, 0.3), t, c.wed + 0.08, 1, 700);
      }
      if (t < c.street2) {
        C0 = whipIn(mixC(SH.reg, SH.regIn, sm(c.reg, c.calCam, t)), t, c.reg + 0.06, 1, 700);
        C0 = mixC(C0, SH.cal, E(c.calCam - 0.08, c.calCam + 0.3, t));
        C0 = mixC(C0, SH.calIn, sm(c.calCam + 0.3, c.street2, t));
        return whipOut(drift(C0, t, 0.4), t, c.street2 + 0.08, 1, 700);
      }
      C0 = whipIn(mixC(SH.cut, SH.cutIn, sm(c.leoCut, c.push, t)), t, c.leoCut + 0.06, -1, 700);
      C0 = mixC(C0, SH.phone, E(c.push - 0.5, c.push - 0.02, t));
      C0.z += 8 * sm(c.push + 0.3, c.street3, t);
      return whipOut(drift(C0, t, 0.4), t, c.street3 + 0.08, 1, 700);
    }
    if (st === "wedding") {   // v5: the group pose; a slow push toward the kum; frozen from the flash on
      const tw = Math.min(t, c.flash);
      C0 = mixC(cam(0, 380, 470), cam(0, 372, 550), sm(c.wed, c.flash, tw));
      return whipIn(drift(C0, tw, 0.3), t, c.wed + 0.04, 1, 700);
    }
    if (st === "mama") {   // v5: from the frozen print (close on ph1, the same picture) the camera pulls back to mama on the sofa
      if (t < c.mama2) { C0 = mixC(cam(PH1.x, PH1.y, 760), mixC(cam(-300, 70, 470), cam(-292, 60, 560), sm(c.mama + 0.5, c.trudge, t)), E(c.mama + 0.04, c.mama + 0.62, t, e3)); return whipOut(drift(C0, t, 0.4 * sm(c.mama, c.mama + 0.6, t)), t, c.trudge + 0.08, 1, 700); }
      C0 = whipIn(mixC(cam(80, -110, 20), cam(80, -104, 90), sm(c.mama2, c.filmEnd, t)), t, c.mama2 + 0.06, -1, 700);
      return drift(C0, t, 0.3);
    }
    C0 = drift(mixC(cam(-60, 380, 540), cam(-60, 400, 690), sm(c.munich, c.leoCut, t)), t, 0.6);
    return whipOut(whipIn(C0, t, c.munich + 0.06, 1, 700), t, c.leoCut + 0.08, 1, 700);
  }

  /* ================= one frame ================= */
  let lastBlur = -1, lastCam = null;
  let T_NOW = 0;
  function applySet(set, C0, alpha) {
    if (!set.vis) { set.el.style.display = "block"; set.vis = true; }
    const a = alpha.toFixed(3);
    if (set.alpha !== a) { set.el.style.opacity = a; set.alpha = a; }
    const rt = `rotate(${C0.r.toFixed(3)}deg)`;
    if (set.__rt !== rt) { set.el.style.transform = rt; set.__rt = rt; }
    for (const L of set.L) {
      if (L.of) { const o = clamp(L.of(T_NOW)), os = o.toFixed(3); if (L.op !== os) { L.el.style.opacity = os; L.op = os; } if (o < 0.002) { if (L.on !== false) { L.el.style.display = "none"; L.on = false; } continue; } }
      if (L.vf && !L.vf(T_NOW)) { if (L.on !== false) { L.el.style.display = "none"; L.on = false; } continue; }
      const Z = L.zf ? L.zf(T_NOW) : L.Z, dz = Z - C0.z;
      if (L.snow) {
        if (L.on !== true) { L.el.style.display = "block"; L.on = true; }
        const k = 1000 / Math.max(80, dz), sz = Math.round(L.size * Math.min(2.4, Math.max(0.6, k * (Z / 1000)))), fall = (T_NOW * L.v * k) % sz, side = Math.sin(T_NOW * 0.8 + L.snow) * 20 * k;
        const bx = ((-k * C0.x + side) % sz + sz) % sz, by = ((fall - k * C0.y + C0.sy) % sz + sz) % sz;
        L.el.style.backgroundSize = `${sz}px ${sz}px`; L.el.style.backgroundPosition = `${bx.toFixed(1)}px ${by.toFixed(1)}px`;
        continue;
      }
      if (dz < 60) { if (L.on !== false) { L.el.style.display = "none"; L.on = false; } continue; }
      if (L.on !== true) { L.el.style.display = "block"; L.on = true; }
      const k = 1000 / dz, tx = 540 + (C0.sx || 0) - k * C0.x, ty = 960 + C0.sy - k * C0.y;
      const tr = `translate(${tx.toFixed(2)}px,${ty.toFixed(2)}px) scale(${k.toFixed(5)})`;
      if (L.tr !== tr) { L.el.style.transform = tr; L.tr = tr; }
    }
  }
  function hideSet(set) { if (set.vis) { set.el.style.display = "none"; set.vis = false; } }
  function renderAt(tIn) {
    const t = clamp(tIn, 0, DUR - 1 / 60); T_NOW = t;
    const st = stageAt(t), C0 = shot(t, st);
    for (const s of Object.values(SETS)) {
      if (s.name !== st) { hideSet(s); continue; }
      applySet(s, C0, 1);
      if (s.name === "shop") poseShop(s, t);
      if (s.name === "flat") poseFlat(s, t);
      if (s.name === "street") poseStreet(s, t);
      if (s.name === "mama") poseMama(s, t);
      if (s.name === "wedding") poseWedding(s, t);
    }
    bubbleAt(t, st, C0);
    const tp = Math.max(0, t - 1 / 30), p = lastCam && Math.abs(tIn - lastCam.t - 1 / 30) < 0.002 ? lastCam.c : shot(tp, stageAt(tp));
    const ZF = { street: 950, shop: 1350, mama: 1350, flat: 1150, wedding: 1150 }[st] || 1000;   /* blur measured at the set's subject depth */
    const k = 1000 / Math.max(120, ZF - C0.z), vx = Math.abs(C0.x - p.x) * k, vy = Math.abs(C0.y - p.y + (p.sy - C0.sy) / k) * k;
    const same = stageAt(tp) === st;
    const bx = same && vx > 26 ? Math.min(28, (vx - 26) * 0.22) : 0, by = same && vy > 26 ? Math.min(20, (vy - 26) * 0.18) : 0;
    const bl = `${bx.toFixed(1)} ${by.toFixed(1)}`;
    if (bl !== lastBlur) { $("#mblurG").setAttribute("stdDeviation", bl); host().style.filter = bx + by > 0.4 ? "url(#mblur)" : "none"; lastBlur = bl; }
    lastCam = { t: tIn, c: C0 };
  }

  /* ================= v5: the SPEECH BUBBLES (the crowd's lines only; Emir, the narrator, never gets one) =================
     white matte, a dark outline, a tail pointing at the loud one's mouth, PJS 800; it pops in at once (0.12 s scale from the tail
     tip, no typing) and is gone when the line ends; screen-space (the size does not breathe with the dolly), clamped into the
     safe zones (top ≥ 220, off the right button column x > 880) */
  const BUBS = [
    { a: () => c.bub3a, b: () => Math.min(c.bub3b, c.inShop), lines: ["Ja sam prvi, brate!"], ok: (t) => t < c.inShop },
    { a: () => c.bub13a, b: () => c.bub13b, lines: ["Ej, brate, ima red!", "Čekaj, ja sam prvi!"], ok: (t) => t >= c.street3 },
  ];
  const BF = 50, BLH = 60, BPX = 34, BPY = 20;
  function bubbleBuild() {
    const h = byId("bub"); if (!h) return;
    h.innerHTML = `<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;overflow:visible" xmlns="http://www.w3.org/2000/svg"><g id="bubG" opacity="0"><path id="bubP" fill="#FBF8F0" stroke="#141414" stroke-width="6" stroke-linejoin="round"/>`
      + [0, 1].map((i) => `<text id="bubT${i}" font-family="Plus Jakarta Sans" font-weight="800" font-size="${BF}" fill="#141414" text-anchor="middle" letter-spacing="-0.5"></text>`).join("") + `</g></svg>`;
    for (const B of BUBS) B.w = Math.max(...B.lines.map((ln) => { const e = byId("bubT0"); e.textContent = ln; return e.getComputedTextLength(); }));
    byId("bubT0").textContent = "";
  }
  const projP = (Zl, wx, wy, C0) => { const k = 1000 / (Zl - C0.z), dx = (C0.sx || 0) + k * (wx - C0.x), dy = C0.sy + k * (wy - C0.y), r = C0.r * Math.PI / 180;
    return [540 + dx * Math.cos(r) - dy * Math.sin(r), 960 + dx * Math.sin(r) + dy * Math.cos(r), k]; };
  let bubLast = "";
  function bubbleAt(t, st, C0) {
    const g = byId("bubG"); if (!g) return;
    const B = st === "street" ? BUBS.find((q) => q.ok(t) && t >= q.a() && t < q.b()) : null;
    if (!B) { if (bubLast !== "off") { g.setAttribute("opacity", 0); bubLast = "off"; } return; }
    /* the loud one (street front row, Z 958): the mouth + the top of the beanie */
    const [mx, my] = projP(958, LOUDX, GY - 432 + 150, C0), [, hy] = projP(958, LOUDX, GY - 432 + 22, C0), [tx, ty] = projP(958, LOUDX - 58, GY - 432 + 132, C0);
    const n = B.lines.length, W = B.w + 2 * BPX, H = n * BLH + 2 * BPY - 6;
    let bot = Math.min(hy - 34, ty - 110), top = bot - H;
    if (top < 220) { top = 220; bot = top + H; }
    const rMax = bot > 650 ? 868 : 1010;
    let cx = clamp(tx - 0.18 * W, 60 + W / 2, rMax - W / 2);
    const L = cx - W / 2, R = cx + W / 2, T = top, Bm = bot, r = 30;
    const bx = clamp(tx - 34, L + r + 30, R - r - 30), hw = 22;
    const d = `M${f1(L + r)} ${f1(T)} H${f1(R - r)} Q${f1(R)} ${f1(T)} ${f1(R)} ${f1(T + r)} V${f1(Bm - r)} Q${f1(R)} ${f1(Bm)} ${f1(R - r)} ${f1(Bm)} H${f1(bx + hw)} L${f1(tx)} ${f1(ty)} L${f1(bx - hw)} ${f1(Bm)} H${f1(L + r)} Q${f1(L)} ${f1(Bm)} ${f1(L)} ${f1(Bm - r)} V${f1(T + r)} Q${f1(L)} ${f1(T)} ${f1(L + r)} ${f1(T)}Z`;
    const sc = backOut(clamp((t - B.a()) / 0.12));
    const key = d + sc.toFixed(3) + B.lines[0];
    if (key === bubLast) return; bubLast = key;
    byId("bubP").setAttribute("d", d);
    B.lines.concat(["", ""]).slice(0, 2).forEach((ln, i) => { const e = byId(`bubT${i}`); if (e.textContent !== ln) e.textContent = ln; e.setAttribute("x", f1(cx)); e.setAttribute("y", f1(T + BPY + BF * 0.86 + i * BLH)); });
    g.setAttribute("transform", `translate(${f1(tx)} ${f1(ty)}) scale(${Math.max(0.01, sc).toFixed(3)}) translate(${f1(-tx)} ${f1(-ty)})`);
    g.setAttribute("opacity", 1);
  }

  /* ================= Leo's portrait for the app (the drawn Leo, flat) ================= */
  function portraitURL() {
    const body = P2.svg("pt", LOOK.leo);
    return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 10 180 225" width="360" height="450"><rect x="-10" y="10" width="180" height="225" fill="#E9E2D2"/><circle cx="80" cy="100" r="140" fill="#DCE8E0"/>${body}</svg>`);
  }
  /* v5: Leo's phone on the station = the real iPhone frame + the real lock screen (the owner's wallpaper, the date, 17:40, the
     flashlight + camera circles) + the REAL Chairo banner ("Chairo · sada", "Novi termin", "Emir · 23.12. · 10:00") */
  function stationPhone() {
    const host = byId("spHost"); if (!host || !window.IPhone) return null;
    const ph = IPhone.create(host, { id: "sph", carrier: "BH Mobile", battery: 100, glare: false });
    const ico = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
    const logo = `<svg width="24" height="22" viewBox="232 262 560 500" fill="none" stroke="#F2EFE6" stroke-width="60" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LOGO_PATHS}</svg>`;
    ph.content.innerHTML = `<div class="lock"><div class="wall"></div><div class="ld">Srijeda, 2. decembar</div><div class="lt"><span style="visibility:visible">17:40</span></div>
      <div class="pn" id="sp-pn" style="top:236px"><div class="ic">${logo}</div><div class="b"><div class="h"><b>Chairo</b><span>sada</span></div><div class="m">Novi termin</div><div class="s">Emir · 23.12. · 10:00</div></div></div>
      <div class="sc l">${ico('<path d="M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z"/><path d="M6 6h12"/><path d="M12 12v.01"/>')}</div>
      <div class="sc r">${ico('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>')}</div></div>
      <div class="sp-off" style="position:absolute;inset:0;background:#050506;z-index:44"></div>`;
    return { pn: byId("sp-pn"), off: host.querySelector(".sp-off") };
  }
  function finish() {
    document.querySelectorAll("img[data-p]").forEach((img) => { if (img.dataset.p === "Kemal") img.src = portraitURL(); });
    SP = stationPhone();
    bubbleBuild();
    const clock = { _t: -1, get t() { return this._t; }, set t(v) { this._t = v; renderAt(v); } };
    window.__timelines.main.fromTo(clock, { t: 0 }, { t: DUR, duration: DUR, ease: "none", immediateRender: false }, 0);
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    renderAt(0);
  }
  window.World2D = { build, renderAt, finish, SETS, LOOK };
  build();
})();
