/* lib/handphone.js: the PROVEN phone-in-hand rig (poziv v11 / ne-dodje-b lib/film.js `hand()`, owner: "flawless"; geometry copied unchanged
   from git 4a91076a^:ne-dodje-b/lib/film.js: never redraw it). A Screen-fixed 390×844 pt phone held by a sleeved hand, over the still-visible scene.
     const R = HandPhone.create({ skin: ["#light", "#dark"], sleeve: ["#hoodie", "#cuff"], mirror })   → { el, host, screenHost }
   Put an IPhone.create(R.screenHost, …) inside, then pose R.el with transform (origin = the phone's centre). Scale ≈ 1.2–1.4; keep the scene visible. */
(function () {
  let n = 0;
  function create(o) {
    const id = `hp${n++}`, [sl, sd] = o.skin, [s0, s1] = o.sleeve, M = (x) => (o.mirror ? `<g transform="scale(-1 1)">${x}</g>` : x);
    const W = { x: -110, y: 510 }, D = { x: -0.62, y: 0.785 }, N = { x: 0.785, y: 0.62 };
    const pt = (k, q = 0) => `${(W.x + D.x * k + N.x * q).toFixed(1)} ${(W.y + D.y * k + N.y * q).toFixed(1)}`;
    const palm = "M-196 540 C-232 512 -264 474 -272 424 C-278 380 -268 350 -244 330 C-200 270 -120 160 -20 96 C60 52 140 40 206 60 L214 360 C186 402 120 470 60 530 C20 568 -20 590 -60 598 C-120 606 -168 576 -196 540 Z";
    const back = `<defs><linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient><clipPath id="${id}c"><path d="${palm}"/></clipPath></defs>` + M(`<path d="M${pt(-30)} L${pt(90)}" stroke="${sd}" stroke-width="170" fill="none" stroke-linecap="round"/><path d="M${pt(80, -122)} L${pt(1500, -122)} L${pt(1500, 122)} L${pt(80, 122)} Z" fill="${s0}"/><path d="M${pt(100, 98)} L${pt(1500, 98)}" stroke="#000" stroke-opacity=".12" stroke-width="22" fill="none"/><path d="M${pt(80, -122)} L${pt(80, 122)}" stroke="${s1}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="${palm}" fill="url(#${id}a)"/><g clip-path="url(#${id}c)"><path d="M-300 446 L260 446" stroke="#000" stroke-opacity=".16" stroke-width="34"/></g>`);
    const F = [[118, 68, 60], [190, 68, 58], [258, 62, 54], [320, 52, 46]];
    const front = `<defs><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${sl}"/><stop offset=".7" stop-color="${sl}"/><stop offset="1" stop-color="${sd}"/></linearGradient></defs>` + M(`<path d="M-254 506 C-258 470 -256 432 -246 404" stroke="${sl}" stroke-width="70" fill="none" stroke-linecap="round"/><path d="M-246 404 C-238 370 -226 344 -212 322" stroke="${sl}" stroke-width="54" fill="none" stroke-linecap="round"/><path d="M-284 496 C-290 456 -286 420 -276 394" stroke="#000" stroke-opacity=".1" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-270 404 C-256 396 -240 396 -226 404" stroke="#000" stroke-opacity=".14" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-222 312 C-214 304 -204 306 -199 316" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="200" y="${F[0][0] - 20}" width="40" height="${F[3][0] - F[0][0] + 40}" rx="20" fill="${sd}"/>` +
      F.map(([y, hh, w], i) => `<rect x="${182 + i * 1.5}" y="${y - hh / 2}" width="${w}" height="${hh}" rx="${hh / 2}" fill="url(#${id}b)"/><path d="M${190 + i} ${y - hh / 2 + 10} C${184 + i} ${y - 6} ${184 + i} ${y + 6} ${190 + i} ${y + hh / 2 - 10}" stroke="#fff" stroke-opacity=".28" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${200 + i} ${y + hh / 2 - 2} L${178 + w - i * 2} ${y + hh / 2 - 2}" stroke="#000" stroke-opacity=".14" stroke-width="4" stroke-linecap="round"/>`).join(""));
    const el = document.createElement("div"); el.id = id; el.setAttribute("data-layout-ignore", "");
    el.style.cssText = "position:absolute;left:0;top:0;width:0;height:0;z-index:55;visibility:hidden";
    const svg = (b, z) => `<svg width="1" height="1" style="position:absolute;left:0;top:0;overflow:visible;z-index:${z}">${b}</svg>`;
    el.innerHTML = svg(back, 1) + `<div class="hpHost" style="position:absolute;left:-195px;top:-422px;width:390px;height:844px;z-index:2"></div>` + svg(front, 50);
    return { el, screenHost: el.querySelector(".hpHost") };
  }
  window.HandPhone = { create };
})();
