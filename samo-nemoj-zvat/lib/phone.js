/* lib/phone.js: Haris's phone, the ONE phone of the film; everything it shows, as a pure function of t. Any number of copies with different ids at the same time.
     PH.html(id, { app, call, host })  markup; its origin (0,0) = the MIDDLE of the phone, 1 unit = 1 pt, body 412 x 866 (screen 390 x 844). Put it in any element you move / turn / scale.
                                       app: false = without the app's screens (table, insert, air: much lighter) · call: false = without the call · host: true = for HandPhone's screenHost (390 x 844 box)
     PH.pose(id, t, c, { turn, dot })  right screen for t (c = Z.T.cues). turn = degrees round its long axis (0 front, 90 edge, 180 back): one call flips it. dot: 0 = no touch dot (when a drawn thumb taps)
     PH.light(t, c)  { on: 0…1, ring: 0…1, col }  how much light it gives, ring = the swell with every tone (for the glow on the cushion)
     PH.tap(t, c)    { x, y, down }  where the tapping finger is, from the middle of the phone (dial, her three taps, "Zakaži") · PH.taps(c) her three taps · PH.W, PH.H the body
   Needs people2d.js, call.js, app-screens.js, iphone.js before the first PH.html(). */
(function () {
  const W = 412, H = 866, TH = 46, D2R = Math.PI / 180, $ = (i) => document.getElementById(i), cl = (v) => Math.max(0, Math.min(1, v));
  const sty = (e, k, v) => { if (!e) return; const q = "__" + k; if (e[q] !== v) { e.style[k] = v; e[q] = v; } };
  let css = false;
  function addCss() { if (css) return; css = true; const s = document.createElement("style"); s.textContent = AppS.css + `
    .phx{position:absolute;left:0;top:0;width:0;height:0}.phx .phf,.phx .phb{position:absolute;left:0;top:0;width:0;height:0}
    .phx .phe{position:absolute;top:${-H / 2}px;height:${H}px;background:linear-gradient(90deg,#3A3E45,#8B9099 22%,#6A6F78 50%,#8B9099 78%,#3A3E45)}
    .phx .phe i{position:absolute;left:36%;width:28%;border-radius:20px;background:#4A4E56}
    .phx .phs{position:absolute;left:0;top:0;width:390px;height:844px;background:#000;opacity:0}
    .phx .sh{position:absolute;left:${-W / 2}px;top:${-H / 2}px;width:${W}px;height:${H}px;border-radius:66px;background:#000;opacity:0}
    .phx .bk{position:absolute;left:${-W / 2}px;top:${-H / 2}px;width:${W}px;height:${H}px;border-radius:66px;background:linear-gradient(150deg,#7C828C,#5F656F 46%,#4C515A);box-shadow:inset 0 0 0 3px #9097A1}
    .phx .bk svg{position:absolute;left:0;top:0}
    .phx .iph-rim{background:linear-gradient(#030303,#030303) content-box,linear-gradient(140deg,#8D939D,#5C626B 50%,#7F858F) border-box;box-shadow:none}.phx .iph-rim::after{content:none}   /* one metal edge, one black bezel (lib/iphone.js draws five fine lines there); shadows belong to the picture */
    .phx .iph-bezel{box-shadow:none}`; document.head.appendChild(s);
    const R = window.__hf && window.__hf.buildReady; if (R) R.phone = Promise.all([400, 500, 600, 700, 800].map((w) => document.fonts.load(`${w} 20px ChInter`, "Aščž"))).catch(() => 0); }   /* the app's own Inter must be there before the first frame */
  const lens = (x, y) => `<circle cx="${x}" cy="${y}" r="38" fill="#3A3E46"/><circle cx="${x}" cy="${y}" r="31" fill="#15171C"/><circle cx="${x}" cy="${y}" r="17" fill="#232A3A"/><circle cx="${x - 8}" cy="${y - 9}" r="6" fill="#8FA3C8" opacity=".8"/>`;
  const BACK = `<div class="bk"><svg width="${W}" height="${H}"><rect x="24" y="24" width="190" height="196" rx="52" fill="#6C727C" stroke="#8B919B" stroke-width="2.5"/>${lens(75, 76)}${lens(75, 168)}${lens(163, 122)}<circle cx="163" cy="56" r="11" fill="#F2EBD3"/><circle cx="163" cy="188" r="11" fill="#1B1D22"/></svg></div>`;
  function html(id, o = {}) {
    addCss(); AppS.people(); const d = document.createElement("div"), ph = IPhone.create(d, { id: id + "I", time: "10:24", battery: 64, glare: false });
    ph.content.innerHTML = (o.call === false ? "" : Call.html(id + "c")) + (o.app === false ? "" : `<div id="${id}A" style="position:absolute;inset:0;visibility:hidden">${AppS.html(id + "a")}</div>`);
    ph.screen.insertAdjacentHTML("beforeend", `<div class="phs" id="${id}K" style="z-index:44"></div>`);
    return `<div class="phx" id="${id}"${o.host ? ' style="left:195px;top:422px"' : ""} data-layout-ignore><div class="phe" id="${id}E" style="visibility:hidden"><i style="top:166px;height:36px"></i><i style="top:226px;height:64px"></i><i style="top:300px;height:64px"></i></div><div class="phb" id="${id}B" style="visibility:hidden">${BACK}<div class="sh" id="${id}Bs"></div></div><div class="phf" id="${id}F">${d.innerHTML}<div class="sh" id="${id}Fs"></div></div></div>`;
  }
  /* the call is over: the words stand until the cut to her chair (v2: no dark frames), then the app is open. Her three taps are spread out up to the end of his question */
  const M = (c) => ({ dark: c.crawl, app: c.crawl }), taps = (c) => { const a = c.crawl + 0.42, b = window.Z.T.lines.l15.end - 0.3; return [a, (a + b) / 2, b]; };   /* a calm thumb while he crawls and asks: 31.74, 32.56, 33.37 */
  const SW = 0.14;   /* the white sweep runs over "sutra u 17:00" this long after c.app */
  function pose(id, t, c, o = {}) {
    const m = M(c), app = t >= m.app, C = $(id + "cC"), A = $(id + "A"), [t1, t2, t3] = taps(c);
    sty(C, "visibility", app ? "hidden" : "inherit"); sty(A, "visibility", app ? "inherit" : "hidden");
    sty($(id + "K"), "opacity", app ? (1 - cl((t - m.app) / 0.06 + 0.5)).toFixed(3) : cl((t - m.dark) / 0.04).toFixed(3));   /* the dark screen; lit within two frames */
    if (C && !app) Call.pose(id + "c", t, c, window.Z && window.Z.T && window.Z.T.lines);
    if (A && app) AppS.pose(id + "a", t, { t1, t2, t3, sw: c.app + SW, tap: c.tap, ok: c.ok, dot: o.dot });
    /* the flip, flat drawing: front or back gets narrower, the metal edge fills the rest (exactly the outline of a turned body) */
    let a = (((o.turn || 0) % 360) + 360) % 360; const F = $(id + "F"), B = $(id + "B"), E = $(id + "E");
    if (a < 0.05 || a > 359.95) { sty(F, "visibility", "inherit"); sty(F, "transform", "none"); sty(B, "visibility", "hidden"); sty(E, "visibility", "hidden"); sty($(id + "Fs"), "opacity", "0"); return; }
    const co = Math.cos(a * D2R), si = Math.sin(a * D2R), front = co > 0, k = Math.max(0.0001, Math.abs(co)), e = TH * Math.abs(si), sh = (0.26 * Math.abs(si)).toFixed(3);
    /* front face forward: its left edge shows for 0 … 180 (the front turns to the right); the back then shows the same edge on its own side */
    const off = (TH / 2) * si * (front ? 1 : -1), X = front ? F : B, Y = front ? B : F, w = W * k + e;
    sty(X, "visibility", "inherit"); sty(Y, "visibility", "hidden"); sty(X, "transform", `translateX(${off.toFixed(2)}px) scaleX(${k.toFixed(4)})`); sty($(id + (front ? "Fs" : "Bs")), "opacity", sh);
    sty(E, "visibility", "inherit"); sty(E, "left", (-w / 2).toFixed(2) + "px"); sty(E, "width", w.toFixed(2) + "px"); sty(E, "borderRadius", `${Math.max(9, 66 * k).toFixed(1)}px / ${Math.max(16, 66 * Math.min(1, k * 3)).toFixed(1)}px`);
    /* the edge's shine and the volume buttons sit on the visible strip only */
    const left = off > 0, p0 = left ? 0 : 100 - (e / w) * 100; sty(E, "backgroundSize", `${((e / w) * 100).toFixed(2)}% 100%`); sty(E, "backgroundPosition", left ? "0 0" : "100% 0"); sty(E, "backgroundRepeat", "no-repeat"); sty(E, "backgroundColor", "#6A6F78");
    for (const i of E.children) { sty(i, "left", (p0 + (e / w) * 34).toFixed(2) + "%"); sty(i, "width", ((e / w) * 32).toFixed(2) + "%"); sty(i, "opacity", si > 0 && e > 14 ? "1" : "0"); }
  }
  function light(t, c) { const m = M(c), on = t < m.dark ? 1 : t < m.app ? 0 : 1; return { on, ring: Call.glow(t, c), col: t < m.app ? "#8FB0FF" : t >= c.ok ? "#C9C6BD" : "#A9A7A0" }; }
  function tap(t, c) { const [t1, t2, t3] = taps(c), T = AppS.TAPS, L = [[c.dial, Call.CALL], [t1, T.bB], [t2, T.fade], [t3, T.bS], [c.tap, T.bA]]; let i = L.findIndex(([x]) => t < x + 0.09); if (i < 0) i = L.length - 1; return { x: L[i][1][0] - 195, y: L[i][1][1] - 422, down: t >= L[i][0] - 0.05 && t < L[i][0] + 0.09, at: L[i][0] }; }
  window.Phone = window.PH = { html, pose, light, tap, taps, W, H, times: M };
})();
