/* lib/app-screens.js: the phone screens of "Anketa". Chairo screens rebuilt from the app (bsaas-app growth-features: booking-flow-modal.tsx,
   booking-summary-card.tsx, staff-agenda / agenda-list.tsx, src/global.css, i18n/bs) and its screenshots (02-05 doplata, 05-02 raspored Pet 18),
   laid out on the app's own 402 × 874 pt canvas. The messages list and the incoming call are generic, no brand. Poses are pure functions of state. */
(function () {
  const I2 = "rgba(242,239,230,.6)", HL = "rgba(255,255,255,.08)", WARN = "#f2c46b", ICON = "assets/img/chairo-app-icon.png";
  const css = `
  .a4{position:absolute;left:0;top:0;width:402px;height:874px;transform-origin:0 0;transform:scale(.9702,.9657);font-family:Inter,sans-serif;color:#f2efe6;background:linear-gradient(180deg,#141414,#0b0b0b);overflow:hidden}
  .a4 *{box-sizing:border-box} .a4 .p,.ms2 .p{position:absolute;white-space:nowrap;line-height:1}
  .a4 u{text-decoration:none;background:linear-gradient(#515151,#515151) 0 100%/100% 5px no-repeat;padding-bottom:1px}
  .a4 .tn{font-variant-numeric:tabular-nums}
  .ms2{position:absolute;inset:0;background:#101114;color:#f5f5f7;font-family:Inter,sans-serif;overflow:hidden}
  .ms2 .rw{position:absolute;left:0;right:0;height:82px;border-bottom:1px solid rgba(255,255,255,.07)}
  .ms2 .av{position:absolute;left:18px;top:13px;width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:23px;color:#fff}
  .ppn{position:absolute;left:9px;right:9px;top:268px;height:84px;border-radius:24px;background:#34343c;display:flex;align-items:center;gap:12px;padding:12px 14px 12px 12px;color:#fff;font-family:Inter,sans-serif;box-shadow:inset 0 .5px 0 rgba(255,255,255,.16)}`;
  const P = (x, y, size, w, txt, ex = "") => `<div class="p" style="left:${x}px;top:${(y - size / 2).toFixed(1)}px;font-size:${size}px;font-weight:${w};${ex}">${txt}</div>`;
  const R = (r, y, size, w, txt, ex = "") => `<div class="p" style="right:${r}px;top:${(y - size / 2).toFixed(1)}px;font-size:${size}px;font-weight:${w};${ex}">${txt}</div>`;
  const C = (y, size, w, txt, ex = "") => `<div class="p" style="left:0;right:0;text-align:center;top:${(y - size / 2).toFixed(1)}px;font-size:${size}px;font-weight:${w};${ex}">${txt}</div>`;
  const ic = (d, s, col = "#f2efe6", w = 2) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" style="display:block" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const CAL = '<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>';
  const box = (x, y, w, h, r, bg, inner = "", ex = "") => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${r}px;background:${bg};${ex}">${inner}</div>`;
  const mid = "display:flex;align-items:center;justify-content:center;";

  /* ---------- 1. Edin: step 3 (time), then the confirmed screen ---------- */
  const DAYS = [["Sutra", "17. decembar"], ["Petak", "18. decembar"], ["Subota", "19. decembar"], ["Ponedjeljak", "21. decembar"]], TIMES = ["16:15", "16:30", "16:45", "17:00", "17:15", "17:30"];
  const edin = (id) => `<div class="a4" id="${id}bk">
      ${box(18, 78, 35, 35, 18, "rgba(255,255,255,.12)", ic('<path d="M19 12H5M11 6l-6 6 6 6"/>', 19), mid)}${R(18, 95, 13, 600, "3/3", `color:${I2}`)}
      ${[0, 1, 2].map((i) => box(18 + i * 124, 128, 118, 4, 2, "#f2efe6")).join("")}
      <div style="position:absolute;left:18px;top:145px;font-size:30px;line-height:36.5px;font-weight:600;letter-spacing:-.7px;white-space:nowrap"><u>Kenan</u> mi radi<br><u>šišanje</u>,<br>u <u>petak</u> u <u class="tn" id="${id}tt">17:00</u></div>
      ${box(15, 373, 372, 103, 30, "rgba(255,255,255,.09)", "", "border:1px solid rgba(255,255,255,.12)")}
      ${DAYS.map((d, i) => `<div id="${id}d${i}" style="position:absolute;left:31px;top:401px;transform-origin:0 50%;white-space:nowrap"><div style="font-size:21px;line-height:25px;font-weight:700;letter-spacing:-.5px">${d[0]}</div><div style="font-size:14.5px;line-height:20px;color:${I2}">${d[1]}</div></div>`).join("")}
      ${TIMES.map((x, i) => `<div id="${id}h${i}" class="tn" style="position:absolute;right:32px;top:391px;height:62px;display:flex;align-items:center;gap:11px;color:${WARN};transform-origin:100% 50%;white-space:nowrap"><span style="font-size:13.5px;font-weight:600">+2 KM</span><span style="font-size:59px;line-height:62px;font-weight:700;letter-spacing:-2.6px">${x}</span></div>`).join("")}
      <div style="position:absolute;left:138px;top:593px;width:126px;height:30px;border-radius:15px;background:rgba(255,255,255,.1);${mid}gap:7px;font-size:14.5px;font-weight:600">${ic(CAL, 15)}Drugi datum</div>
      ${C(643, 15, 600, `Petak, 18. decembar · <span id="${id}rg">17:00 – 17:30</span>`)}${C(664, 13.5, 400, "15 KM → 17 KM · doplata u ovom terminu", `color:${WARN}`)}
      ${P(60, 766, 14, 500, "Dodaj osobu", `color:${I2}`)}${P(188, 766, 14, 500, "Dodaj napomenu za salon", `color:${I2}`)}<div style="position:absolute;left:38px;top:758px">${ic('<path d="M12 5v14M5 12h14"/>', 16, I2, 3)}</div><div style="position:absolute;left:166px;top:759px">${ic('<path d="M4 20l1-4L16 5l3 3L8 19z"/>', 15, I2)}</div>
      <div id="${id}btn" style="position:absolute;left:18px;top:790px;width:366px;height:50px;border-radius:25px;background:#515151;color:#fff;font-size:16.5px;font-weight:600;${mid}">Zakaži · 17 KM</div>
      <div id="${id}dot" style="position:absolute;left:179px;top:793px;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.42);box-shadow:0 0 0 1.5px rgba(255,255,255,.75);opacity:0"></div>
    </div>
    <div class="a4" id="${id}ok" style="opacity:0">
      <div id="${id}o0" style="position:absolute;left:18px;top:96px;width:52px;height:52px;border-radius:50%;background:#515151;${mid}">${ic('<path d="M5 12.5 L10 17.5 L19 7"/>', 26, "#fff", 2.6)}</div>
      <div id="${id}o1" style="position:absolute;left:84px;top:95px;white-space:nowrap"><div style="font-size:15px;line-height:20px;color:${I2}">Zakazano</div><div style="font-size:32px;line-height:39px;font-weight:600;letter-spacing:-.8px">Vidimo se<br><u>u petak</u> <u class="tn">u 17:00</u>.</div></div>
      <div id="${id}o2" style="position:absolute;left:18px;top:212px;width:366px;height:284px;border-radius:26px;background:rgba(255,255,255,.09)">
        ${box(18, 16, 52, 48, 12, "rgba(255,255,255,.08)", `<div style="font-size:18px;line-height:20px;font-weight:800">18</div><div style="font-size:10px;line-height:13px;font-weight:700;color:${I2}">DEC</div>`, "text-align:center;padding-top:7px;")}
        ${P(84, 30, 24, 700, "17:00 – 17:30", "letter-spacing:-.6px")}${P(84, 55, 14, 400, "Petak, 18. decembar · za 2 dana", `color:${I2}`)}
        ${box(18, 80, 330, 1, 0, HL)}${box(18, 95, 40, 40, 20, "#D9A53A", "K", mid + "font-weight:700;font-size:17px;color:#141414;")}${P(70, 106, 15, 600, "Kenan")}${P(70, 125, 13, 400, "Šišanje · 30 min", `color:${I2}`)}${R(18, 115, 16, 700, "17 KM")}
        ${box(18, 150, 330, 1, 0, HL)}${P(18, 171, 12, 400, "Plaćanje", `color:${I2}`)}${P(18, 189, 14, 500, "U salonu")}
        ${box(18, 211, 330, 1, 0, HL)}${P(18, 232, 12, 400, "Gdje", `color:${I2}`)}${P(18, 250, 14, 500, "Ferhadija 12")}</div>
      <div id="${id}o3">${box(18, 730, 366, 50, 25, "rgba(255,255,255,.08)", "Dodaj u kalendar", mid + "font-weight:600;font-size:16px;")}${box(18, 790, 366, 50, 25, "#515151", "Gotovo", mid + "font-weight:600;font-size:16.5px;color:#fff;")}</div>
    </div>
    <div id="${id}sp" style="position:absolute;inset:0;background:#000"><img src="assets/img/chairo-splash-icon.png" style="position:absolute;left:129px;top:362px;width:132px" alt=""></div>
    <div id="${id}off" style="position:absolute;inset:0;background:#000"></div>`;
  /* the wheel: row i at distance u rows from the middle (the app's 3D drum, flattened) */
  const drum = (e, u) => { const a = Math.max(-1.5, Math.min(1.5, u * 0.62)), y = 84 * Math.sin(a), k = Math.cos(a), o = Math.abs(u) < 0.5 ? 1 - Math.abs(u) * 0.9 : Math.max(0, 0.62 - 0.26 * Math.abs(u)); e.style.transform = `translateY(${y.toFixed(1)}px) scale(${(0.9 + 0.1 * k).toFixed(3)},${Math.max(0.05, k).toFixed(3)})`; e.style.opacity = o.toFixed(3); };
  const $ = (i) => document.getElementById(i), cl = (v) => Math.max(0, Math.min(1, v)), eo = (x) => 1 - Math.pow(1 - cl(x), 3);
  function poseEdin(id, t, c) {   // c = { on, app, roll0, roll1, tap }: screen off → the launch screen → the time step → Zakazano
    const of = cl((t - c.on) / 0.12), ap = cl((t - c.app) / 0.05); $(id + "off").style.opacity = (1 - of).toFixed(3); { const r = $(id + "off").closest(".iph"); r.querySelector(".iph-stb").style.opacity = r.querySelector(".iph-home").style.opacity = of.toFixed(3); } $(id + "sp").style.opacity = (1 - ap).toFixed(3);
    const q = cl((t - c.roll0) / (c.roll1 - c.roll0)), e = q * q * (3 - 2 * q), th = 0.9 + 2.1 * e;
    DAYS.forEach((_, i) => drum($(`${id}d${i}`), i - 1)); TIMES.forEach((_, i) => drum($(`${id}h${i}`), i - th));
    const n = TIMES[Math.round(th)], to = { "16:30": "17:00", "16:45": "17:15", "17:00": "17:30" }[n]; if ($(id + "tt").textContent !== n) { $(id + "tt").textContent = n; $(id + "rg").textContent = `${n} – ${to}`; }
    $(id + "dot").style.opacity = t > c.tap - 0.12 && t < c.tap + 0.08 ? 1 : 0; $(id + "btn").style.background = t > c.tap - 0.04 ? "#6a6a6a" : "#515151";
    const on = t >= c.tap + 0.03; $(id + "ok").style.opacity = on ? 1 : 0; $(id + "ok").style.visibility = on ? "inherit" : "hidden";
    [0, 1, 2, 3].forEach((i) => { const u = eo((t - c.tap + 0.04 - i * 0.02) / 0.16), el = $(`${id}o${i}`); el.style.opacity = u.toFixed(3); el.style.transform = i ? `translateY(${((1 - u) * 22).toFixed(1)}px)` : `scale(${(0.5 + 0.5 * u).toFixed(3)})`; });
  }

  /* ---------- 2. Kenan: Raspored (Pet 18) ---------- */
  const ROWS = [["9:00", "Adis"], ["10:00", "Kemal"], ["11:00", "Damir"], ["12:00", "Almir"], ["13:00", "Samir"], ["14:00", "Haris"], ["15:00", "Jasmin"], ["16:00", "Benjamin"], ["17:00", "Edin"], ["17:30"], ["18:00", "Nedim"], ["19:00", "Vedad"]];
  const agenda = (id) => ROWS.map(([tm, n], i) => { const y = i * 62, h = parseInt(tm), mine = n === "Edin";
    const line = box(0, y, 338, 1, 0, HL), time = P(0, y + 31, 14.5, 600, tm, `${n ? "" : `color:${I2}`}`);
    if (!n) return line + time + box(50, y + 9, 288, 44, 14, "transparent", `Slobodno · 30 min`, `border:1.5px dashed rgba(255,255,255,.18);display:flex;align-items:center;padding-left:14px;font-size:14px;color:${I2};`);
    return line + (mine ? `<div style="position:absolute;left:-14px;top:${y + 1}px;width:366px;height:61px;overflow:hidden"><div id="${id}str" style="position:absolute;top:-10px;bottom:-10px;left:0;width:120px;transform:translateX(-200px) skewX(-18deg);background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.42) 38%,rgba(255,255,255,.42) 62%,rgba(255,255,255,0))"></div></div>` : "") + time
      + box(56, y + 15, 32, 32, 16, "rgba(255,255,255,.1)", mine ? "E" : "G", mid + "font-size:13px;font-weight:600;") + P(100, y + 23, 15.5, 600, n) + P(100, y + 41, 12.5, 400, mine ? "Šišanje · do 17:30" : `Šišanje + brada · gost · do ${h}:50`, `color:${I2}`) + R(0, y + 31, 14, 700, mine ? "17 KM" : h >= 16 ? "27 KM" : "25 KM"); }).join("");
  const kenan = (id) => `<div class="a4" id="${id}rs"><div id="${id}scr" style="position:absolute;inset:0">
      ${P(18, 95, 23, 700, "Raspored", "letter-spacing:-.6px")}${box(256, 74, 78, 42, 21, "rgba(255,255,255,.1)", box(39, 3, 36, 36, 18, "#f2efe6", ic('<path d="M4 10v10h16V10M3 10l2-6h14l2 6M10 20v-5h4v5"/>', 18, "#141414"), mid) + `<div style="position:absolute;left:13px;top:12px">${ic('<circle cx="12" cy="8" r="4"/><path d="M5 20q0-6 7-6t7 6"/>', 18, I2)}</div>`)}${box(342, 74, 42, 42, 21, "rgba(255,255,255,.1)", ic('<path d="M6 17V11a6 6 0 0 1 12 0v6l1 1H5zM10 21h4"/>', 19), mid)}
      ${P(18, 149, 12, 600, "ODABERI DATUM", `color:${I2};letter-spacing:.6px`)}${R(34, 149, 14, 500, "Decembar 2026")}<div style="position:absolute;right:17px;top:142px">${ic('<path d="M6 9l6 6 6-6"/>', 14)}</div>
      ${[["Sri", 16], ["Čet", 17], ["Pet", 18], ["Sub", 19], ["Ned", 20], ["Pon", 21], ["Uto", 22]].map(([d, n], i) => box(18 + i * 58, 172, 52, 58, 16, i === 2 ? "#f2efe6" : "rgba(255,255,255,.09)", `<div style="font-size:11.5px;line-height:15px;font-weight:500;color:${i === 2 ? "rgba(20,20,20,.65)" : I2}">${d}</div><div style="font-size:18px;line-height:21px;font-weight:700">${n}</div>`, `text-align:center;padding-top:11px;color:${i === 2 ? "#141414" : "#f2efe6"};`)).join("")}
      <div style="position:absolute;left:18px;top:244px;width:366px;height:860px;border-radius:28px;background:#2b2b2b;border:1px solid rgba(255,255,255,.1)"></div>
      ${P(32, 271, 15.5, 600, "Petak, 18. decembar")}${P(32, 288, 13.5, 400, "11 termina · 273 KM", `color:${I2}`)}${box(255, 264, 115, 30, 15, "#515151", "+ Novi termin", mid + "font-size:13.5px;font-weight:600;color:#fff;")}
      <div style="position:absolute;left:32px;top:310px;width:338px;height:760px">${agenda(id)}</div></div>
      <div style="position:absolute;left:0;right:0;top:0;height:72px;background:linear-gradient(180deg,#141414 78%,rgba(20,20,20,0))"></div>
      <div style="position:absolute;left:62px;top:790px;width:278px;height:54px;border-radius:27px;background:#1a1a1c;border:1px solid rgba(255,255,255,.12)">${box(53, 4, 124, 44, 22, "#515151", ic(CAL, 18) + "Raspored", mid + "gap:7px;font-size:14px;font-weight:600;")}<div style="position:absolute;left:17px;top:16px">${ic('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', 20)}</div><div style="position:absolute;left:193px;top:16px">${ic('<path d="M7 17v-5M12 17V8M17 17v-3M4 21h16"/>', 20)}</div><div style="position:absolute;left:239px;top:16px">${ic('<circle cx="12" cy="8" r="4"/><path d="M5 20q0-6 7-6t7 6"/>', 20)}</div></div>
    </div>`;
  function poseKenan(id, t, c) {   // Raspored is already open on Pet 18, scrolled to the afternoon; c = { str } = the stripe over Edin's row
    $(id + "scr").style.transform = "translateY(-392px)";
    const v = (t - c.str) / 0.75; $(id + "str").style.transform = `translateX(${(v > 0 && v < 1 ? -140 + 530 * v : -200).toFixed(1)}px) skewX(-18deg)`;
  }

  /* ---------- 3. generic: Poruke, the incoming call ---------- */
  const MSG = { M: ["Mirza", "Imaš mjesta danas?", "#3E7CC0"], a: ["Adnan", "Može sutra prije posla?", "#8E6FB8"], h: ["Haris", "Halo?", "#C9703E"], e: ["Emir", "Samo šiške.", "#3FA37A"], s: ["Senad", "Jesi tu?", "#B0485A"], n: ["Nedim", "Kad imaš vremena?", "#5E7E8E"], j: ["Jasmin", "Kad si slobodan?", "#A9862F"], k: ["Amar", "Ima li šta u subotu?", "#4C6FB5"], d: ["Damir", "Javi kad vidiš.", "#7A8A3A"] };
  const ORDER = ["k", "j", "M", "a", "h", "e", "s", "n", "d"];   // the two newest (41, 42) are pushed in on top
  const poruke = (id) => `<div class="ms2"><div id="${id}ls" style="position:absolute;left:0;right:0;top:158px">${ORDER.map((k, i) => { const [n, m, col] = MSG[k]; return `<div class="rw" style="top:${(i - 2) * 82}px"><div class="av" style="background:${col}">${n[0]}</div>${P(88, 29, 18, 700, n)}${P(88, 54, 16, 500, m, "color:rgba(245,245,247,.86)")}${R(18, 28, 13, 400, i < 3 ? "sada" : `17:0${9 - i}`, "color:rgba(245,245,247,.5)")}<div style="position:absolute;right:18px;top:46px;width:13px;height:13px;border-radius:50%;background:#4C8DF6"></div></div>`; }).join("")}</div>
      <div style="position:absolute;left:0;right:0;top:0;height:158px;background:#17181c;border-bottom:1px solid rgba(255,255,255,.1)">${P(20, 110, 35, 800, "Poruke", "letter-spacing:-1px")}<div id="${id}bg" style="position:absolute;right:18px;top:84px;min-width:78px;height:52px;border-radius:26px;background:#E5484D;color:#fff;font-size:33px;font-weight:800;${mid}"></div></div></div>`;
  function posePoruke(id, t, c) { const a = eo((t - c.b41) / 0.2), b = eo((t - c.b42) / 0.2), n = t >= c.b42 ? 42 : t >= c.b41 ? 41 : 40; $(id + "ls").style.transform = `translateY(${(82 * (a + b)).toFixed(1)}px)`;
    const g = $(id + "bg"); if (g.textContent !== String(n)) g.textContent = n; const p = Math.max(t >= c.b41 ? 1 - (t - c.b41) / 0.25 : 0, t >= c.b42 ? 1 - (t - c.b42) / 0.25 : 0); g.style.transform = `scale(${(1 + 0.28 * cl(p)).toFixed(3)})`; }
  const call = (id) => `<div class="ms2" style="background:linear-gradient(180deg,#2b3a4a,#14181f)"><div style="position:absolute;left:115px;top:130px;width:160px;height:160px;border-radius:50%;background:#E8742E;color:#fff;font-size:78px;font-weight:700;${mid}">D</div>${C(345, 60, 800, "Dino")}<div class="p" id="${id}st" style="left:0;right:0;text-align:center;top:392px;font-size:27px;font-weight:500;color:rgba(255,255,255,.75)"></div>
      <div id="${id}bt">${box(48, 640, 108, 108, 54, "#E5484D", `<div style="transform:rotate(135deg)">${ic(PHONE, 50, "none").replace('fill="none"', 'fill="#fff"')}</div>`, mid)}${box(234, 640, 108, 108, 54, "#34C759", ic(PHONE, 50, "none").replace('fill="none"', 'fill="#fff"'), mid)}</div></div>`;
  const PHONE = '<path d="M6.6 3.2 9.6 3.6 10.9 8 8.7 9.8a12 12 0 0 0 5.5 5.5L16 13.1l4.4 1.3.4 3c0 2-1.6 3.4-3.4 3.2C10 20 4 14 3.4 6.6 3.2 4.8 4.6 3.2 6.6 3.2Z"/>';
  function poseCall(id, ringing) { const s = ringing ? "Dolazni poziv" : "Propušten poziv"; if ($(id + "st").textContent !== s) { $(id + "st").textContent = s; $(id + "bt").style.opacity = ringing ? 1 : 0.18; } }
  window.AppS = { css, edin, poseEdin, kenan, poseKenan, poruke, posePoruke, call, poseCall };
})();
