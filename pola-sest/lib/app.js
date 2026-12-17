/* lib/app.js: the phone screens (points, 390 × 844). step3 = the waitlist step of the booking flow, rebuilt from booking-flow-modal.tsx + bs/bookings.ts
   (growth-features) against source/05-03-*.png (layout shared with oslobodio-se); home / splash = the app launch; cn = an iOS notification, true scale. */
(function () {
  const Z = window.Z, CR = Z.colors.cream, I2 = "rgba(242,239,230,.6)";
  const css = `.cn{position:absolute;left:9px;right:9px;top:0;border-radius:24px;display:flex;gap:11px;align-items:center;padding:12px 14px 13px 12px;background:rgba(66,66,76,.96);box-shadow:inset 0 .5px 0 rgba(255,255,255,.16),0 6px 18px rgba(0,0,0,.22);color:#fff;font-family:Inter,system-ui,sans-serif;opacity:0;text-align:left}
    .cn .ci{width:40px;height:40px;border-radius:10px;flex:none;background:#141414;overflow:hidden}.cn .ci img{width:100%;height:100%;display:block}
    .cn .cx{flex:1;min-width:0}.cn .ch{display:flex;justify-content:space-between;align-items:baseline;font:600 15px/19px Inter,sans-serif}.cn .ch span+span{font-weight:400;font-size:13px;color:rgba(255,255,255,.6)}
    .cn .cb{font:400 15px/19px Inter,sans-serif;color:rgba(255,255,255,.95)}
    .ts{position:absolute;inset:0;background:linear-gradient(180deg,#151515,#0c0c0c);color:${CR};font-family:Inter,system-ui,sans-serif;overflow:hidden}
    .ts .a{position:absolute;white-space:nowrap}.ts .c{left:0;right:0;text-align:center}
    .ts .ch2{position:absolute;left:50%;transform:translateX(-50%);height:29px;border-radius:15px;background:rgba(255,255,255,.09);display:flex;align-items:center;gap:7px;padding:0 13px;font:600 13px/1 Inter,sans-serif;white-space:nowrap}
    .ts .bt{position:absolute;left:18px;right:18px;top:767px;height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center;font:600 17px/1 Inter,sans-serif}
    .hmw{position:absolute;inset:0;background:linear-gradient(160deg,#39505c,#1f2a33 55%,#151b21)}.hmw .ic{position:absolute;width:64px;height:64px;border-radius:15px;overflow:hidden}.hmw .ic img{width:100%;height:100%;display:block}.hmw .lb{position:absolute;width:90px;text-align:center;font:500 12px/14px Inter,sans-serif;color:#fff}
    .spl{position:absolute;inset:0;background:#000;visibility:hidden;overflow:hidden}.spl img{position:absolute;left:157px;top:384px;width:76px}`;
  const ico = (d, sz, col, sw = 2) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><g fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
  const cn = (id, [title, body]) => `<div class="cn" id="${id}"><div class="ci"><img src="assets/img/chairo-app-icon.png"></div><div class="cx"><div class="ch"><span>${title}</span><span>sada</span></div><div class="cb">${body}</div></div></div>`;
  const ids = (html, p) => html.replace(/id="([^"]+)"/g, `id="${p}$1"`);
  const lock = (p) => ids(Screens.lock(), p);
  /* a home screen: the Chairo icon among plain grey app tiles (no other brand) */
  const IC = [[40, 120], [122, 120], [204, 120], [286, 120], [40, 218], [122, 218], [204, 218], [286, 218]], COL = ["#4C6E7E", "#8A6D4B", "#5E7F5B", "", "#7A5568", "#54618A", "#8C8C92", "#9A7B3E"];
  const home = (p, k = 3) => `<div class="hmw" id="${p}hm">${IC.map(([x, y], i) => i === k ? `<div class="ic" id="${p}ic" style="left:${x}px;top:${y}px"><img src="assets/img/chairo-app-icon.png"></div><div class="lb" style="left:${x - 13}px;top:${y + 70}px">Chairo</div>` : `<div class="ic" style="left:${x}px;top:${y}px;background:${COL[i] || "#667"};opacity:.75"></div>`).join("")}</div>`;
  const splash = (p) => `<div class="spl" id="${p}sp"><img src="assets/img/chairo-splash-icon.png"></div>`;
  const CALI = '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>', BELL = '<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 8h-17C3.5 16 6 15 6 9M10 20.5h4"/>', BACK = '<path d="M19 12H5M11 6l-6 6 6 6"/>';
  const DAYS = [["Srijeda", "16. decembar"], ["Četvrtak", "17. decembar"], ["Petak", "18. decembar"], ["Subota", "19. decembar"], ["Ponedjeljak", "21. decembar"]];
  const row = (off, main, sub) => { const aw = Math.abs(off), y = 447 + off * 50 - Math.sign(off) * [0, 0, 7][aw], sy = [1, 0.8, 0.5][aw], op = [1, 0.42, 0.15][aw];
    return `<div class="a" style="left:30px;top:${y}px;transform:translateY(-50%) scale(${[1, 0.82, 0.82][aw]},${sy});transform-origin:left center;opacity:${op}"><div style="font:700 ${off ? 18 : 21}px/23px Inter,sans-serif;letter-spacing:-.5px">${main}</div><div style="font:400 14px/18px Inter,sans-serif;color:${I2}">${sub}</div></div>`; };
  const step3 = (p) => `<div class="ts" id="${p}step">
    <div class="a" style="left:18px;top:76px;width:33px;height:33px;border-radius:50%;background:rgba(255,255,255,.13);display:flex;align-items:center;justify-content:center">${ico(BACK, 17, CR, 2.2)}</div>
    <div class="a" style="right:18px;top:85px;font:600 13px/16px Inter,sans-serif;color:${I2}">3/3</div>
    ${[0, 1, 2].map((i) => `<div class="a" style="left:${18 + i * 120}px;top:125px;width:114px;height:3px;border-radius:2px;background:${CR}"></div>`).join("")}
    <div class="a" style="left:18px;top:140px">${Screens.titleHTML([{ mark: "Kenan" }, " mi radi"], 28)}${Screens.titleHTML([{ mark: "šišanje" }, ","], 28)}${Screens.titleHTML(["u ", { mark: "petak" }], 28)}</div>
    <div class="a" style="left:14px;right:14px;top:397px;height:100px;border-radius:29px;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.07)"></div>
    ${[-2, -1, 0, 1, 2].map((o) => row(o, DAYS[o + 2][0], DAYS[o + 2][1])).join("")}
    <div class="a" style="right:30px;top:433px;font:400 13px/27px Inter,sans-serif;color:${I2}">Nema slobodnih termina ovaj dan.</div>
    <div class="ch2" style="top:576px">${ico(CALI, 14, CR)}Drugi datum</div>
    <div class="a c" style="top:615px;font:600 15px/19px Inter,sans-serif;color:${I2}"><span id="${p}full" style="position:relative;display:inline-block;padding:0 6px;overflow:hidden;border-radius:6px">Petak, 18. decembar · sve zauzeto<span id="${p}swp" style="position:absolute;top:-6px;bottom:-6px;left:0;width:60px;opacity:0;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.75),rgba(255,255,255,0))"></span></span></div>
    <div class="ch2" id="${p}bell" style="top:643px">${ico(BELL, 15, CR)}Obavijesti me ako se oslobodi</div>
    <div class="a c" id="${p}join" style="top:648px;font:600 14px/19px Inter,sans-serif;visibility:hidden"><span style="display:inline-flex;align-items:center;gap:7px">${ico('<path d="M5 12.5 10 17.5 19 7"/>', 15, "#8FE3A0", 2.6)}Na listi čekanja<span style="font-weight:400;color:${I2};text-decoration:underline;margin-left:6px">Odjavi</span></span></div>
    <div class="a c" style="top:678px;font:400 12.5px/16px Inter,sans-serif;color:${I2}">Javit ćemo ti ako se ovaj dan nešto oslobodi.</div>
    <div class="bt" style="background:rgba(255,255,255,.13);color:rgba(242,239,230,.45)">Zakaži</div></div>`;
  window.App = { css, cn, lock, home, splash, step3, ICON: { x: 286 + 32, y: 120 + 32 } };
})();
