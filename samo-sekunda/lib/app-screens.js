/* lib/app-screens.js: Haris's booking, the TIME STEP (3/3) and the CONFIRMED screen, a 1:1 port of the app's own components (from ubaci-malog/lib/app-screens.js,
   source: bsaas-app-worktrees/growth-features booking-flow-modal renderTime + the confirmed screen, day-time-wheels, drum-wheel, booking-summary-card; copy from src/i18n/locales/bs).
   The app's 390 × 844 pt canvas, Inter from the app. Film data: today = Wed 14.4.2027, the booking = Fri 16.4.2027 17:00 (2 days ahead → "u petak"), Fade 20 KM / 40 min,
   no price rule in this shop (owner's coordinator, 2026-12-23). Never add anything the app doesn't draw. */
(function () {
  const INK = "#F2EFE6", I2 = "rgba(242,239,230,.6)", CV = "#141414", AC = "#515151", FILL = "rgba(255,255,255,.08)", FS = "rgba(255,255,255,.12)", CARD = "rgba(255,255,255,.09)", HL = "rgba(255,255,255,.08)";
  const css = ["Regular:400", "Medium:500", "SemiBold:600", "Bold:700", "ExtraBold:800"].map((f) => { const [n, w] = f.split(":"); return `@font-face{font-family:ChInter;font-weight:${w};src:url(assets/fonts/app/Inter-${n}.ttf)}`; }).join("") + `
  .ua{position:absolute;left:0;top:0;width:390px;height:844px;overflow:hidden;font-family:ChInter,sans-serif;color:${INK};-webkit-font-smoothing:antialiased;line-height:1.21;background:linear-gradient(${CV},#0B0B0B)}
  .ua *{box-sizing:border-box}.ua .a{position:absolute}.ua .r{display:flex;align-items:center}.ua .f1{flex:1;min-width:0}.ua .n{white-space:nowrap}.ua .tn{font-variant-numeric:tabular-nums}
  .ua .scr{position:absolute;inset:0;padding:71px 18px 34px;display:flex;flex-direction:column}
  .ua .hd{display:flex;align-items:center;justify-content:space-between;height:42px;flex:none}
  .ua .nd{width:40px;height:40px;border-radius:50%;background:${FS};display:flex;align-items:center;justify-content:center}
  .ua .cnt{font-weight:600;font-size:13px;opacity:.55}
  .ua .bars{margin-top:14px;display:flex;gap:6px;flex:none}.ua .bars i{flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.18)}.ua .bars i.on{background:${INK}}
  .ua .bd{flex:1;min-height:0;display:flex;flex-direction:column}
  .ua .gs{margin-top:14px;border-radius:16px;background:${FILL};padding:10px 14px;flex:none}.ua .gs .r{gap:8px}.ua .gs i{width:6px;height:6px;border-radius:3px;background:${INK};opacity:.5;flex:none}.ua .gs span{font-weight:500;font-size:13px;color:${I2};font-variant-numeric:tabular-nums}
  .ua .ti{margin-top:14px;flex:none}.ua .ml{position:relative;z-index:0;display:flex;white-space:pre;font-weight:600;font-size:28px;line-height:36px;letter-spacing:-.7px}
  .ua .ml b{position:relative;font-weight:600}.ua .ml b::before{content:"";position:absolute;left:0;right:0;bottom:3px;height:5px;background:${AC};z-index:-1}
  .ua .sw{position:relative}.ua .sw u{position:absolute;left:-7px;right:-7px;top:2px;bottom:1px;border-radius:9px;background:#fff;transform-origin:left center;transform:scaleX(0);z-index:0;text-decoration:none}.ua .sw em{position:relative;z-index:1;font-style:normal;display:flex}
  .ua .big .ml{font-size:32px;line-height:42px}
  .ua .bt{height:50px;border-radius:25px;background:${AC};color:#fff;font-weight:600;font-size:17px;display:flex;align-items:center;justify-content:center;gap:8px;flex:none;white-space:nowrap}
  .ua .bt.s{background:${FILL};color:${INK}}
  .ua .ch{display:inline-flex;align-items:center;gap:6px;border-radius:99px;background:${FILL};padding:8px 13px;font-weight:700;font-size:13px;white-space:nowrap}
  .ua .cap{font-size:12px;line-height:16px;color:${I2}}
  .ua .rw{position:absolute;left:0;right:0;display:flex;flex-direction:column;justify-content:center;font-weight:700;white-space:nowrap}
  .ua .kb{position:absolute;left:0;right:0;top:516px;height:328px;background:#D1D4DA;border-radius:30px 30px 0 0}
  .ua .ky{position:absolute;height:42px;border-radius:8px;background:#fff;color:#141414;font-family:-apple-system,"SF Pro Text",Inter,sans-serif;font-size:22px;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 0 rgba(0,0,0,.25)}
  .ua .ky.g{background:#fff}
  .ua .dot{position:absolute;left:-23px;top:-23px;width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.42);border:2px solid rgba(255,255,255,.8);box-shadow:0 0 0 2.5px rgba(20,20,20,.45);opacity:0;z-index:30}`;

  /* the app's icon files, path for path (icons/*.tsx) */
  const st24 = (d, s, c = INK) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none">${d}</svg>`;
  const I = {
    back: st24('<path d="M19 12H5M11 6L5 12L11 18"/>', 18),
    cal: (s, c = INK) => st24('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10H20.5M8 3V7M16 3V7"/>', s, c),
    pencil: st24('<path d="M15.5 5.5L18.5 8.5M4.5 19.5L5.3 15.9L16.2 5C17 4.2 18.3 4.2 19 5C19.8 5.7 19.8 7 19 7.8L8.1 18.7L4.5 19.5Z"/>', 14, I2),
    pin: st24('<path d="M12 21C7 15.5 5.5 12.5 5.5 9.8C5.5 6 8.4 3.5 12 3.5C15.6 3.5 18.5 6 18.5 9.8C18.5 12.5 17 15.5 12 21Z"/><circle cx="12" cy="9.8" r="2.2"/>', 18),
    x: `<svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"><path d="M1.5 1.5L8.5 8.5M8.5 1.5L1.5 8.5"/></svg>`,
    plus: (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 10 10" fill="${c}" style="flex:none"><path d="M1.0348 6.0348C0.463294 6.0348 0 5.5715 0 5C0 4.4285 0.463295 3.9652 1.0348 3.9652H8.9652C9.53671 3.9652 10 4.4285 10 5C10 5.5715 9.53671 6.0348 8.9652 6.0348H1.0348ZM5 10C4.43368 10 3.97459 9.54091 3.97459 8.97459V1.02541C3.97459 0.459091 4.43368 0 5 0C5.56632 0 6.02541 0.459091 6.02541 1.02541V8.97459C6.02541 9.54091 5.56632 10 5 10Z"/></svg>`,
    search: `<svg width="14" height="14" viewBox="0 0 14 14" fill="${INK}" style="flex:none"><path d="M0.00195312 5.45508C0.00195312 4.70312 0.143229 3.99902 0.425781 3.34277C0.708333 2.68197 1.10026 2.10091 1.60156 1.59961C2.10286 1.09831 2.68164 0.70638 3.33789 0.423828C3.9987 0.141276 4.70508 0 5.45703 0C6.20898 0 6.91309 0.141276 7.56934 0.423828C8.23014 0.70638 8.8112 1.09831 9.3125 1.59961C9.8138 2.10091 10.2057 2.68197 10.4883 3.34277C10.7708 3.99902 10.9121 4.70312 10.9121 5.45508C10.9121 6.07943 10.8118 6.67188 10.6113 7.23242C10.4154 7.79297 10.1419 8.30111 9.79102 8.75684L13.1338 12.1201C13.2067 12.193 13.2614 12.2773 13.2979 12.373C13.3389 12.4688 13.3594 12.5713 13.3594 12.6807C13.3594 12.8311 13.3252 12.9678 13.2568 13.0908C13.193 13.2139 13.1019 13.3096 12.9834 13.3779C12.8649 13.4508 12.7282 13.4873 12.5732 13.4873C12.4639 13.4873 12.359 13.4668 12.2588 13.4258C12.1631 13.3893 12.0742 13.3324 11.9922 13.2549L8.62891 9.88477C8.18229 10.2038 7.6901 10.4544 7.15234 10.6367C6.61458 10.819 6.04948 10.9102 5.45703 10.9102C4.70508 10.9102 3.9987 10.7689 3.33789 10.4863C2.68164 10.2038 2.10286 9.81185 1.60156 9.31055C1.10026 8.80924 0.708333 8.23047 0.425781 7.57422C0.143229 6.91341 0.00195312 6.20703 0.00195312 5.45508ZM1.1709 5.45508C1.1709 6.04753 1.28027 6.60352 1.49902 7.12305C1.72233 7.63802 2.02995 8.09147 2.42188 8.4834C2.81836 8.87533 3.27409 9.18294 3.78906 9.40625C4.30859 9.62956 4.86458 9.74121 5.45703 9.74121C6.04948 9.74121 6.60319 9.62956 7.11816 9.40625C7.6377 9.18294 8.09342 8.87533 8.48535 8.4834C8.87728 8.09147 9.1849 7.63802 9.4082 7.12305C9.63151 6.60352 9.74316 6.04753 9.74316 5.45508C9.74316 4.86263 9.63151 4.30892 9.4082 3.79395C9.1849 3.27441 8.87728 2.81868 8.48535 2.42676C8.09342 2.03027 7.6377 1.72266 7.11816 1.50391C6.60319 1.2806 6.04948 1.16895 5.45703 1.16895C4.86458 1.16895 4.30859 1.2806 3.78906 1.50391C3.27409 1.72266 2.81836 2.03027 2.42188 2.42676C2.02995 2.81868 1.72233 3.27441 1.49902 3.79395C1.28027 4.30892 1.1709 4.86263 1.1709 5.45508Z"/></svg>`,
    check: (s) => `<svg width="${s}" height="${s}" viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.25L4.8 8.5L9.5 3.5"/></svg>`,
  };
  const face = (id, s) => `<div style="width:${s}px;height:${s}px;border-radius:50%;overflow:hidden;background:linear-gradient(150deg,#E9DCC0,#C9B99A);flex:none"><svg viewBox="10 22 140 140" style="display:block;width:100%;height:100%">${P2.svg(id, window.CAST.LOOK.kenan)}</svg></div>`;
  /* ---- shared pieces ---- */
  const header = (cnt) => `<div class="hd"><div class="nd">${I.back}</div>${cnt ? `<div class="cnt tn">${cnt}</div>` : ""}</div>`;
  const bars = (n) => `<div class="bars">${[0, 1, 2].map((i) => `<i${i < n ? ' class="on"' : ""}></i>`).join("")}</div>`;
  const title = (lines, cls = "") => `<div class="ti ${cls}">${lines.map((l) => `<div class="ml">${l}</div>`).join("")}</div>`;   // marked-title (28/36, the bar 5 px, 3 px up)
  const btn = (id, label, ex = "") => `<div class="bt" id="${id}" style="${ex}">${label}</div>`;                             // button compact
  const bottom = (inner) => `<div style="flex:none">${inner}</div>`;                                                         // bottom-actions (topGap off)

  /* ---- day-time-wheels + drum-wheel: 5 rows tall, the band 104 (time) ---- */
  const TR = 62, DR = 50, TD = TR * 5;
  const dayRows = (id, L) => L.map(([a, b], i) => `<div class="rw" id="${id}${i}" style="top:${(TD - DR) / 2 + i * DR}px;height:${DR}px"><div class="l" style="font-size:${a.length > 9 ? 20.5 : 22}px;line-height:24px;letter-spacing:-.99px;transform-origin:left center">${a}</div><div class="tn" style="font-weight:400;font-size:14px;line-height:18px;color:${I2}">${b}</div></div>`).join("");
  const timeRows = (id, L) => L.map((h, i) => `<div class="rw tn" id="${id}${i}" style="top:${(TD - TR) / 2 + i * TR}px;height:${TR}px;text-align:right"><div class="l" style="font-size:62px;line-height:62px;letter-spacing:-2.79px;transform-origin:right center">${h}</div></div>`).join("");
  const wheels = (p, days, times) => `<div style="position:relative;height:${TD}px;flex:none"><div class="a" style="left:-4px;right:-4px;top:${(TD - 104) / 2}px;height:104px;border-radius:30px;background:${CARD};box-shadow:inset 0 0 0 1px ${HL}"></div>
      <div style="position:absolute;inset:0 16px 0 14px;display:flex;gap:8px"><div style="flex:2 0 0;position:relative;overflow:hidden">${dayRows(p + "d", days)}</div>
      <div style="flex:3 0 0;max-width:200px;position:relative;overflow:hidden">${timeRows(p + "h", times)}</div></div></div>`;

  const DAYS = [["Danas", "14. april"], ["Sutra", "15. april"], ["Petak", "16. april"], ["Subota", "17. april"]], TIMES = ["15:00", "15:40", "16:20", "17:00", "17:40"];
  const scrA = (p) => `<div class="scr" id="${p}A">${header("3/3")}${bars(3)}<div class="bd">
      ${title(["<b>Kenan</b> mi radi", "<b>fade</b>,", `<span class="sw" id="${p}sw"><u id="${p}swu"></u><em id="${p}wh"></em></span>`])}
      <div style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;padding-bottom:8px">${wheels(p + "A", DAYS, TIMES)}
        <div style="margin-top:16px;min-height:132px;flex:none;display:flex;flex-direction:column;align-items:center"><div class="ch">${I.cal(15)}Drugi datum</div><div class="tn n" id="${p}sum" style="margin-top:12px;font-weight:600;font-size:15px"></div></div></div></div>
      ${bottom(`<div class="r n" style="justify-content:center;gap:22px;margin-bottom:8px;font-weight:600;font-size:14px;color:${I2}"><div class="r" style="gap:8px;padding:10px 0">${I.plus(12, I2)}Dodaj osobu</div><div class="r" style="gap:8px;padding:10px 0">${I.pencil}Dodaj napomenu za salon</div></div>${btn(p + "bA", "Zakaži · 20 KM")}`)}</div>`;
  const row = (l, v, act = "") => `<div class="r" style="margin-top:14px;border-top:1px solid ${HL};padding-top:12px;gap:12px"><div class="f1"><div style="font-size:12px;color:${I2}">${l}</div><div style="font-weight:500;font-size:14px">${v}</div></div>${act}</div>`;
  const scrG = (p) => `<div class="scr" id="${p}G" style="background:linear-gradient(${CV},#0B0B0B)"><div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:12px;padding-top:34px;overflow:hidden">
      <div style="display:flex;gap:14px;align-items:flex-start;flex:none"><div id="${p}G1" style="width:52px;height:52px;border-radius:50%;background:${AC};display:flex;align-items:center;justify-content:center;flex:none">${I.check(24)}</div>
        <div class="f1 big" id="${p}G2"><div style="font-size:15px;color:${I2}">Zakazano</div><div class="ml">Vidimo se</div><div class="ml">u <b>petak</b> u <b class="tn">17:00</b>.</div></div></div>
      <div id="${p}G3" style="border-radius:26px;background:${CARD};box-shadow:inset 0 0 0 1px ${HL};padding:16px 18px;flex:none">
        <div class="r" style="gap:14px"><div style="width:52px;border-radius:12px;background:${FILL};padding:7px 0;text-align:center;flex:none"><div class="tn" style="font-weight:800;font-size:18px;line-height:20px">16</div><div style="font-weight:700;font-size:10px;color:${I2}">APR</div></div>
          <div class="f1"><div class="tn" style="font-weight:700;font-size:24px;line-height:28px;letter-spacing:-.6px">17:00 – 17:40</div><div style="margin-top:2px;font-size:14px;color:${I2}">Petak, 16. april · za 2 dana</div></div></div>
        <div class="r" style="margin-top:16px;border-top:1px solid ${HL};padding-top:14px;gap:12px">${face(p + "gf", 40)}<div class="f1"><div style="font-weight:600;font-size:15px">Kenan</div><div style="font-size:13px;color:${I2}">Fade · 40 min</div></div><div class="tn" style="font-weight:700;font-size:16px">20 KM</div></div>
        ${row("Plaćanje", "U salonu")}${row("Gdje", "Ferhadija 12, Sarajevo", `<div class="ch">${I.pin}Upute</div>`)}</div></div>
      <div id="${p}G5" style="flex:none"><div class="bt s" style="margin-bottom:10px">${I.cal(17)}Dodaj u kalendar</div><div class="bt">Gotovo</div></div></div>`;

  const html = (p) => `<div class="ua" id="${p}"><div id="${p}flow" class="a" style="inset:0">${scrA(p)}</div>${scrG(p)}<div class="dot" id="${p}dot"></div></div>`;
  /* ================= posing: a pure function of t ================= */
  const $ = (i) => document.getElementById(i), cl = (v) => Math.max(0, Math.min(1, v)), eo = (x) => 1 - Math.pow(1 - cl(x), 3), ei = (x) => Math.pow(cl(x), 3);
  const sty = (e, k, v) => { if (!e) return; const q = "__" + k; if (e[q] !== v) { e.style[k] = v; e[q] = v; } }, st = (id, k, v) => sty($(id), k, v);
  const ip = (x, v) => { x = Math.min(3, Math.max(0, x)); const i = Math.min(2, Math.floor(x)); return v[i] + (v[i + 1] - v[i]) * (x - i); };
  /* drum-wheel.tsx: AWAY [0,1,2,3] → FADE [1,.42,.16,.06], TILT [0,26,52,78]°, SQUASH [1,.9,.62,.21], pull [0,0,.14h,.7h], SHRINK [1,.8] */
  function drum(id, n, at, h) { for (let i = 0; i < n; i++) { const e = $(id + i); if (!e) continue; const o = at - i, w = Math.abs(o), sd = o > 0 ? 1 : -1; sty(e, "opacity", ip(w, [1, 0.42, 0.16, 0.06]).toFixed(3));
    sty(e, "transform", `translateY(${(-at * h + sd * ip(w, [0, 0, h * 0.14, h * 0.7])).toFixed(2)}px) perspective(500px) rotateX(${(sd * ip(w, [0, 26, 52, 78])).toFixed(2)}deg) scaleY(${ip(w, [1, 0.9, 0.62, 0.21]).toFixed(3)})`); sty(e.children[0], "transform", `scale(${(1 - 0.2 * Math.min(1, w)).toFixed(3)})`); } }
  const ADD = (x) => String(Math.floor(x / 60)).padStart(2, "0") + ":" + String(x % 60).padStart(2, "0"), LNG = ["Danas", "Sutra", "Petak", "Subota"], PH = ["<b>danas</b>", "<b>sutra</b>", "u <b>petak</b>", "u <b>subotu</b>"];
  /* c = { d0, d1: the day wheel turns Sutra → Petak · h0, h1: the time wheel turns 15:00 → 17:00 · sw: the white sweep behind "u petak u 17:00" · tap: "Zakaži" · ok: booked } */
  function pose(p, t, c) {
    const sp = (a, b) => { const u = cl((t - a) / (b - a)); return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; };
    const day = 1 + sp(c.d0, c.d1), hr = 3 * sp(c.h0, c.h1), di = Math.round(day), hi = Math.round(hr), m = 900 + hi * 40;
    drum(p + "Ad", 4, day, DR); drum(p + "Ah", 5, hr, TR);
    const w = `${PH[di]} u <b class="tn">${ADD(m)}</b>`, e = $(p + "wh"); if (e.__h !== w) { e.innerHTML = w; e.__h = w; }
    const s = `${LNG[di]}, ${14 + di}. april · ${ADD(m)} – ${ADD(m + 40)}`, q = $(p + "sum"); if (q.textContent !== s) q.textContent = s;
    const u = eo((t - c.sw) / 0.22); st(p + "swu", "transform", `scaleX(${u.toFixed(3)})`); st(p + "wh", "color", u > 0.45 ? "#141414" : INK); st(p + "sw", "--b", u > 0.45 ? "0" : "1");
    e.classList.toggle("on", u > 0.45);
    /* the finger: on the day wheel, the time wheel, the button (down 0.1 s before the tap; the button answers on the same frame) */
    const d = $(p + "dot"); let x = 0, y = 0, o = 0; const F = 1 / 30;
    if (t >= c.d0 - 0.1 && t < c.d1) { o = 1; x = 80; y = 462 - 50 * sp(c.d0, c.d1); } else if (t >= c.h0 - 0.1 && t < c.h1) { o = 1; x = 290; y = 480 - 110 * sp(c.h0, c.h1); } else if (t >= c.tap - 0.12 && t < c.tap + 0.1) { o = 1; x = 195; y = 785; }
    sty(d, "opacity", String(o)); if (o) sty(d, "transform", `translate(${x}px,${y.toFixed(1)}px)`); void F;
    st(p + "bA", "opacity", t >= c.tap && t < c.tap + 0.14 ? "0.55" : "1"); st(p + "bA", "transform", t >= c.tap && t < c.tap + 0.14 ? "scale(.93)" : "none");
    /* booked: an opaque sheet comes up over the time step (never two texts on top of each other); on it the check mark pops and is drawn,
       then the title, the card and the buttons arrive one after the other */
    const v = eo((t - c.ok + 1 / 30) / 0.17); st(p + "flow", "visibility", v < 1 ? "inherit" : "hidden"); st(p + "G", "transform", `translateY(${(844 * (1 - v)).toFixed(1)}px)`);
    st(p + "G", "visibility", t >= c.ok ? "inherit" : "hidden");
    const bo = (x) => { x = cl(x); return x <= 0 ? 0 : 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2); }, ck = $(p + "G1").querySelector("path");
    st(p + "G1", "transform", `scale(${bo((t - c.ok - 0.02) / 0.26).toFixed(3)})`); if (!ck.__p) { ck.setAttribute("pathLength", 1); ck.style.strokeDasharray = "1 2"; ck.__p = 1; } sty(ck, "strokeDashoffset", (1 - eo((t - c.ok - 0.14) / 0.22)).toFixed(3)); sty(ck, "opacity", t > c.ok + 0.14 ? "1" : "0");
    [[2, 0.02, 60], [3, 0.08, 110], [5, 0.15, 90]].forEach(([i, dl, y]) => { const q = (t - c.ok - dl) / 0.26; st(`${p}G${i}`, "opacity", cl(q * 5).toFixed(3)); st(`${p}G${i}`, "transform", `translateY(${(y * (1 - bo(q))).toFixed(1)}px)`); });
  }
  window.AppS = { css: css + ".ua .on b::before{opacity:0}", html, pose };
})();
