/* lib/svadba-app.js (v8): the app screens of the film as a DIRECT PORT of the app's own components (growth-features/src/components):
   screen, header, title, tabs, button, status-pill, surface, time-off-modal, week-bars, time-off-row, time-off-add-modal, day-calendar,
   requests-card, time-off-requests-modal, booking-flow-modal, marked-title, day-time-wheels, drum-wheel, booking-summary-card.
   Sizes, paddings, icons, colours and copy are the app's. 390 x 844 pt, flex like React Native. Never add anything the app doesn't draw. */
(function () {
  const INK = "#F2EFE6", I2 = "rgba(242,239,230,.6)", I3 = "rgba(242,239,230,.5)", I4 = "rgba(242,239,230,.42)", CV = "#141414", AC = "#515151", FILL = "rgba(255,255,255,.08)", HL = "rgba(255,255,255,.08)";
  const css = ["Regular:400", "Medium:500", "SemiBold:600", "Bold:700", "ExtraBold:800"].map((f) => { const [n, w] = f.split(":"); return `@font-face{font-family:ChInter;font-weight:${w};src:url(assets/fonts/app/Inter-${n}.ttf)}`; }).join("") + `
  .sa{position:absolute;inset:0;overflow:hidden;font-family:ChInter,sans-serif;color:${INK};-webkit-font-smoothing:antialiased;line-height:1.21}
  .sa *{box-sizing:border-box}.sa .a{position:absolute}.sa .r{display:flex;align-items:center}.sa .f1{flex:1;min-width:0}.sa .n{white-space:nowrap}.sa .tn{font-variant-numeric:tabular-nums}
  .sa .scr{position:absolute;inset:0;background:linear-gradient(${CV},#0B0B0B);padding:71px 18px 34px;display:flex;flex-direction:column}
  .sa .col{display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;overflow:hidden}
  .sa .hd{display:flex;align-items:center;height:42px;margin-bottom:12px;flex:none;font-weight:600;font-size:13px;color:${I2}}
  .sa .nd{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center}
  .sa .ti{font-weight:600;font-size:28px;line-height:36px;letter-spacing:-.7px}
  .sa .cd{position:relative;background:rgba(255,255,255,.09);border-radius:22px;box-shadow:inset 0 0 0 1px ${HL};flex:none}
  .sa .bt{height:56px;border-radius:28px;background:${AC};color:#fff;font-weight:700;font-size:17px;letter-spacing:-.2px;display:flex;align-items:center;justify-content:center;gap:8px;flex:none}
  .sa .bt.c{height:50px;border-radius:25px;font-weight:600}.sa .bt.f1{flex:1}.sa .bt.s{background:${FILL};color:${INK}}
  .sa .tabs{position:relative;display:flex;height:44px;border-radius:22px;background:${FILL};padding:4px;flex:none}
  .sa .tabs>div{flex:1;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;color:rgba(242,239,230,.75);border-radius:18px}
  .sa .tabs>div:first-child{background:${INK};color:${CV};box-shadow:0 2px 8px rgba(0,0,0,.35)}
  .sa .pill{border-radius:99px;background:${FILL};padding:4px 9px;font-weight:800;font-size:11px;color:#F2C46B;flex:none}
  .sa .cap{font-size:12px;line-height:16px;color:${I2};margin:0 4px}
  .sa .lb{display:flex;justify-content:space-between;margin:6px 4px 0;font-weight:600;font-size:13px;color:${I3};flex:none}
  .sa .ch{display:flex;align-items:center;gap:6px;border-radius:99px;background:${FILL};padding:8px 13px;font-weight:700;font-size:13px}
  .sa .po{border-radius:50%;overflow:hidden;background:linear-gradient(150deg,#C9B8A6,#8C7B6B);flex:none}.sa .po svg{display:block;width:100%;height:100%}
  .sa .ml{display:flex;white-space:pre;font-weight:600;letter-spacing:-.7px}.sa .ml b{position:relative;font-weight:600}.sa .ml b::before{content:"";position:absolute;left:0;right:0;height:5px;background:${AC};z-index:-1}
  .sa .ml{position:relative;z-index:0;font-size:28px;line-height:36px}.sa .ml b::before{bottom:3px}.sa .big .ml{font-size:32px;line-height:42px}
  .sa .rw{position:absolute;left:0;right:0;display:flex;flex-direction:column;justify-content:center;font-weight:700;white-space:nowrap}
  .sa .spin{display:none;width:20px;height:20px;border-radius:50%;border:2.5px solid rgba(255,255,255,.25);border-top-color:#fff}
  .sa .dot{position:absolute;left:-23px;top:-23px;width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.42);border:2px solid rgba(255,255,255,.8);box-shadow:0 0 0 2.5px rgba(20,20,20,.45);opacity:0}`;

  /* the app's icon files, path for path */
  const st24 = (d, s, c = INK) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none">${d}</svg>`;
  const I = {
    back: st24('<path d="M19 12H5M11 6L5 12L11 18"/>', 18), right: st24('<path d="M5 12H19M13 6L19 12L13 18"/>', 18, "#fff"),
    sun: (s, c) => st24('<circle cx="12" cy="12" r="3.5"/><path d="M12 3V5M12 19V21M3 12H5M19 12H21M5.6 5.6L7 7M17 17L18.4 18.4M5.6 18.4L7 17M17 7L18.4 5.6"/>', s, c), clock: (s, c) => st24('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12L15 14"/>', s, c),
    cal: (s) => st24('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10H20.5M8 3V7M16 3V7"/>', s), pencil: st24('<path d="M15.5 5.5L18.5 8.5M4.5 19.5L5.3 15.9L16.2 5C17 4.2 18.3 4.2 19 5C19.8 5.7 19.8 7 19 7.8L8.1 18.7L4.5 19.5Z"/>', 14, I2),
    pin: st24('<path d="M12 21C7 15.5 5.5 12.5 5.5 9.8C5.5 6 8.4 3.5 12 3.5C15.6 3.5 18.5 6 18.5 9.8C18.5 12.5 17 15.5 12 21Z"/><circle cx="12" cy="9.8" r="2.2"/>', 14),
    x: `<svg width="12" height="12" viewBox="0 0 10 10" fill="none" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"><path d="M1.5 1.5L8.5 8.5M8.5 1.5L1.5 8.5"/></svg>`,
    plus: (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 10 10" fill="${c}"><path d="M1.0348 6.0348C0.463294 6.0348 0 5.5715 0 5C0 4.4285 0.463295 3.9652 1.0348 3.9652H8.9652C9.53671 3.9652 10 4.4285 10 5C10 5.5715 9.53671 6.0348 8.9652 6.0348H1.0348ZM5 10C4.43368 10 3.97459 9.54091 3.97459 8.97459V1.02541C3.97459 0.459091 4.43368 0 5 0C5.56632 0 6.02541 0.459091 6.02541 1.02541V8.97459C6.02541 9.54091 5.56632 10 5 10Z"/></svg>`,
    chev: (s, c) => `<svg width="${s * 0.6}" height="${s}" viewBox="0 0 6 10" fill="none" stroke="${c}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"><path d="M.6 .6L5.4 5L.6 9.4"/></svg>`,
    mon: (flip) => `<svg width="7" height="11" viewBox="0 0 7 11" fill="none" stroke="${INK}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"${flip ? ' style="transform:scaleX(-1)"' : ""}><path d="M5.55 .75L.8 5.15L5.55 9.55"/></svg>`,
    check: (s) => `<svg width="${s}" height="${s}" viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.25L4.8 8.5L9.5 3.5"/></svg>`,
  };
  const face = (id, who, s) => `<div class="po" style="width:${s}px;height:${s}px"><svg viewBox="10 22 140 140">${P2.svg(id, window.CAST.LOOK[who])}</svg></div>`;
  const header = (title, icon = I.back) => `<div class="hd"><div class="f1"><div class="nd">${icon}</div></div><div>${title}</div><div class="f1"></div></div>`;
  const tile = (d, m, w) => `<div style="width:${w}px;border-radius:12px;background:${FILL};padding:7px 0;text-align:center;flex:none"><div class="tn" style="font-weight:800;font-size:18px;line-height:20px">${d}</div><div style="font-weight:700;font-size:10px;color:${I2}">${m}</div></div>`;
  const home = (p) => `<div class="a" id="${p}Hm" style="inset:0;background:linear-gradient(160deg,#39505c,#1f2a33 55%,#151b21)"><div id="${p}Ic" class="a" style="left:152px;top:330px;width:86px;height:86px;border-radius:20px;overflow:hidden;background:#000"><img src="assets/img/chairo-app-icon.png" style="width:100%;height:100%;display:block"></div><div class="a" style="left:0;right:0;top:424px;text-align:center;font-weight:600;font-size:15px;color:#fff">Chairo</div></div>`;
  const splash = (p) => `<div class="a" id="${p}Sp" style="inset:0;background:${CV};display:flex;align-items:center;justify-content:center"><img src="assets/img/chairo-splash-icon.png" style="width:190px;height:190px;object-fit:contain"></div>`;
  const dot = (p) => `<div class="dot" id="${p}Dt"></div>`;

  /* ---- day-calendar.tsx: today (15.12.) ringed, days before tomorrow dimmed ---- */
  function month(p, i, lead, days, from) {
    const cells = [...Array(lead).fill(0), ...Array.from({ length: days }, (_, d) => d + 1)]; while (cells.length % 7) cells.push(0); let s = "";
    for (let w = 0; w < cells.length; w += 7) s += `<div style="display:flex">${cells.slice(w, w + 7).map((d) => `<div style="flex:1;height:40px;display:flex;align-items:center;justify-content:center">${d ? `<div ${i && d === 16 ? `id="${p}D16"` : ""} class="tn" style="width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:15px;${!i && d === 15 ? "box-shadow:inset 0 0 0 1.5px rgba(242,239,230,.9);" : ""}"><span style="opacity:${d < from ? 0.28 : 1}">${d}</span></div>` : ""}</div>`).join("")}</div>`;
    return `<div id="${p}M${i}" class="a" style="left:16px;right:16px;top:83px">${s}</div>`;
  }
  const DAYS = ["Ponedjeljak", "Utorak", "Srijeda", "Četvrtak", "Petak", "Subota", "Nedjelja"], pc = (h) => ((h - 8) / 12) * 100;
  const weekBars = DAYS.map((d, i) => `<div class="r" style="gap:10px;padding:7px 0"><div style="width:84px;font-weight:600;font-size:13px">${d}</div><div class="f1" style="position:relative;height:22px;border-radius:7px;${i < 6 ? "background:rgba(255,255,255,.05)" : "border:1.5px dashed rgba(255,255,255,.12)"}">${i < 6 ? `<div class="a" style="top:0;bottom:0;left:${pc(10)}%;width:75%;border-radius:7px;background:${INK}"></div>` : ""}</div><div class="tn n" style="width:52px;text-align:right;font-size:13px;${i < 6 ? "font-weight:700" : `color:${I4}`}">${i < 6 ? "10–19" : "Ne radi"}</div></div>`).join("")
    + `<div style="position:relative;height:14px;margin:4px 62px 0 94px">${[8, 12, 16, 20].map((h) => `<div class="a tn" style="left:${pc(h)}%;width:28px;margin-left:-14px;text-align:center;font-size:10px;color:${I4}">${h}</div>`).join("")}</div>`
    + `<div class="r" style="margin-top:10px;gap:14px;font-size:12px;color:${I2}"><div class="r" style="gap:6px"><i style="width:10px;height:10px;border-radius:3px;background:${INK}"></i>Prima termine</div><div class="r" style="gap:6px"><i style="width:10px;height:10px;border-radius:3px;border:1px solid rgba(255,255,255,.18);background:repeating-linear-gradient(135deg,rgba(255,255,255,.22) 0 3px,transparent 3px 7px)"></i>Pauza</div></div>`;

  /* ---- time-off-modal.tsx (a barber) + time-off-add-modal.tsx (request) ---- */
  const kind = (on, icon, t, h) => `<div class="f1" style="min-height:104px;border-radius:22px;padding:14px;background:${on ? INK : FILL};color:${on ? CV : INK}">${icon}<div style="margin-top:10px;font-weight:700;font-size:15px">${t}</div><div style="margin-top:2px;font-size:12px;color:${on ? "rgba(20,20,20,.65)" : I2}">${h}</div></div>`;
  const request = (p) => `<div class="sa" id="${p}Rt">
    <div class="scr" id="${p}Mi">${header("Profil")}<div class="col">
      <div class="r" style="margin-top:8px;gap:12px;flex:none">${face(p + "me", "faruk", 46)}<div class="f1"><div class="ti">Moj raspored</div><div style="font-size:12px;line-height:16px;color:${I2}">Faruk · raspored mijenja vlasnik, ti možeš tražiti izuzetak</div></div></div>
      <div style="margin:6px 4px 0;font-weight:700;font-size:12px;letter-spacing:.7px;color:${I3};flex:none">IZUZECI</div>
      <div class="cap" id="${p}No">Nema izuzetaka. Radiš po svom rasporedu.</div>
      <div class="cd" id="${p}Rw" style="padding:2px 0"><div class="r" style="padding:12px 14px;gap:12px">${tile(16, "JAN", 58)}<div class="f1"><div style="font-weight:700;font-size:15px">Slobodno</div><div style="margin-top:2px;font-size:12px;color:${I2}">1 dan</div></div><div class="pill">Čeka</div></div></div>
      <div class="cd" style="border-radius:24px;padding:14px"><div style="margin:0 2px;font-size:12px;color:${I2}">Tvoj raspored</div><div style="margin:0 2px;font-weight:700;font-size:17px;letter-spacing:-.2px">Prilagođen raspored</div><div style="margin-top:6px">${weekBars}</div></div>
      </div><div style="padding-top:12px"><div class="bt" id="${p}Go">Zatraži slobodno ili drugo vrijeme</div></div></div>
    <div class="scr" id="${p}Fo">${header("Moj raspored", I.x)}<div class="col">
      <div class="ti" style="margin-top:8px;flex:none">Zatraži</div>
      <div style="display:flex;gap:8px;flex:none">${kind(1, I.sun(18, CV), "Slobodno", "Ne radi taj dan ili period")}${kind(0, I.clock(18, INK), "Drugačije radno vrijeme", "Radi, ali u drugim satima")}</div>
      <div class="lb"><span>Kada</span><span class="tn" id="${p}Wh"></span></div>
      <div class="cd" style="border-radius:26px;height:299px"><div class="a" id="${p}Mn" style="left:16px;top:24px;font-weight:700;font-size:19px;letter-spacing:-.4px"></div>
        <div class="a" style="right:16px;top:18px;display:flex;gap:8px"><div class="nd" id="${p}Pv" style="width:36px;height:36px;background:${FILL}">${I.mon()}</div><div class="nd" id="${p}Nx" style="width:36px;height:36px;background:${FILL}">${I.mon(1)}</div></div>
        <div class="a" style="left:16px;right:16px;top:66px;display:flex">${["P", "U", "S", "Č", "P", "S", "N"].map((d) => `<div class="f1" style="text-align:center;font-weight:700;font-size:11px;color:${I3}">${d}</div>`).join("")}</div>${month(p, 0, 1, 31, 16)}${month(p, 1, 4, 31, 0)}</div>
      <div class="lb"><span>Razlog</span></div><div style="display:flex;gap:6px;flex:none">${["Godišnji", "Bolovanje", "Privatno"].map((r) => `<div class="ch">${r}</div>`).join("")}</div>
      <div class="cd" style="padding:14px 16px"><div style="font-size:12px;color:${I2}">Poruka za vlasnika (nije obavezno)</div><div style="margin-top:2px;font-weight:500;font-size:15px;color:${I4}">npr. Godišnji odmor</div></div>
      </div><div style="padding-top:12px"><div class="bt" id="${p}Sn"><span class="t">Pošalji zahtjev</span>${I.right}</div></div></div>
    ${splash(p)}${home(p)}${dot(p)}</div>`;

  /* ---- time-off-modal.tsx (the owner) + time-off-requests-modal.tsx ---- */
  const REQ = [["faruk", "Faruk"], ["adnan", "Adnan"], ["amar", "Amar"]];
  const owner = (p) => `<div class="sa" id="${p}Rt">
    <div class="scr" id="${p}Li">${header("Brko Barber")}<div class="col"><div class="ti" style="margin-top:8px;flex:none">Neradni dani</div><div class="tabs"><div>Nadolazeće</div><div>Prošlo</div></div>
      <div class="r" id="${p}Rc" style="border-radius:20px;background:${INK};color:${CV};padding:12px 14px;gap:12px;flex:none"><div style="width:36px;height:36px;border-radius:50%;background:${CV};color:${INK};font-weight:800;font-size:15px;display:flex;align-items:center;justify-content:center">3</div><div class="f1"><div style="font-weight:800;font-size:15px">Zahtjevi čekaju</div><div style="font-size:12px;color:rgba(20,20,20,.65)">Od: Faruk, Adnan i još 1</div></div>${I.chev(12, CV)}</div>
      <div style="margin-top:24px;padding:32px 14px;text-align:center;flex:none"><div style="margin:0 auto;width:80px;height:80px;border-radius:50%;background:${FILL};display:flex;align-items:center;justify-content:center">${I.sun(26, INK)}</div><div style="margin-top:18px;font-weight:700;font-size:21px;letter-spacing:-.3px">Nema neradnih dana</div><div style="margin-top:6px;font-size:14px;line-height:20px;color:${I2}">Svi rade po uobičajenom rasporedu.</div></div>
      </div><div style="padding-top:12px"><div class="bt">Dodaj ${I.plus(14, "#fff")}</div></div></div>
    <div class="scr" id="${p}Rq" style="padding-bottom:18px">${header("Neradni dani")}<div class="col"><div class="ti" style="margin-top:8px;flex:none">Zahtjevi</div><div class="tabs"><div id="${p}Tb"></div><div>Riješeno</div></div>
      <div class="cap" id="${p}Em" style="margin-top:8px">Nema zahtjeva koji čekaju.</div>
      ${REQ.map(([k, n], i) => `<div class="cd" id="${p}C${i}" style="border-radius:24px;padding:16px"><div class="r" style="gap:12px">${face(`${p}f${i}`, k, 42)}<div class="f1"><div style="font-weight:700;font-size:16px">${n}</div><div style="font-size:12px;color:${I2}">Slobodno</div></div><div class="pill">Čeka</div></div>
        <div class="tn" style="margin-top:12px;border-radius:16px;background:${FILL};padding:12px 14px;font-weight:700;font-size:16px">Sub 16.1.</div>
        <div style="margin-top:12px;display:flex;gap:8px"><div class="bt c s f1" id="${p}N${i}"><span class="t">Odbij</span><i class="spin"></i></div><div class="bt c f1" id="${p}Y${i}"><span class="t">Odobri</span><i class="spin"></i></div></div></div>`).join("")}</div></div>${splash(p)}${home(p)}${dot(p)}</div>`;

  /* ---- booking-flow-modal.tsx, step 3/3: marked-title + day-time-wheels + drum-wheel ----
     A day the barber doesn't work is simply not on the wheel (dayKeys = only bookable days). */
  const D = { c: ["Četvrtak", "14. januar", "čet 14.1."], p: ["Petak", "15. januar", "pet 15.1."], s: ["Subota", "16. januar", "sub 16.1."], m: ["Ponedjeljak", "18. januar", "pon 18.1."], u: ["Utorak", "19. januar", "uto 19.1."] };
  const DF = [D.c, D.p, D.m, D.u], DA = [D.c, D.p, D.s, D.m, D.u], HRS = ["10:00", "10:30", "11:00", "11:30"], H = 310;
  const days = (id, L) => `<div class="a" id="${id}" style="inset:0">${L.map(([a, b], i) => `<div class="rw" id="${id}${i}" style="top:${130 + i * 50}px;height:50px"><div class="l" style="font-size:${a.length > 9 ? 20.5 : 22}px;line-height:24px;letter-spacing:-.99px;transform-origin:left center">${a}</div><div class="tn" style="font-weight:400;font-size:14px;line-height:18px;color:${I2}">${b}</div></div>`).join("")}</div>`;
  const client = (p) => `<div class="sa" id="${p}Rt"><div class="scr"><div class="r" style="height:42px;justify-content:space-between;flex:none"><div class="nd">${I.back}</div><div class="tn" style="font-weight:600;font-size:13px;opacity:.55">3/3</div></div>
      <div style="margin-top:14px;display:flex;gap:6px;flex:none">${"<div class=\"f1\" style=\"height:4px;border-radius:2px;background:#F2EFE6\"></div>".repeat(3)}</div>
      <div style="margin-top:14px;flex:none"><div class="ml"><b id="${p}Nm"></b> mi radi</div><div class="ml"><b>šišanje</b>,</div><div class="ml"><b id="${p}Wn"></b> u <b>10:00</b></div></div>
      <div style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;padding-bottom:8px"><div style="position:relative;height:${H}px;flex:none"><div class="cd a" style="left:-4px;right:-4px;top:103px;height:104px;border-radius:30px"></div>
          <div style="position:absolute;inset:0 16px 0 14px;display:flex;gap:8px"><div style="flex:2 0 0;position:relative;overflow:hidden">${days(p + "Df", DF)}${days(p + "Da", DA)}</div>
          <div style="flex:3 0 0;max-width:200px;position:relative;overflow:hidden">${HRS.map((h, i) => `<div class="rw tn" id="${p}H${i}" style="top:${124 + i * 62}px;height:62px;text-align:right"><div class="l" style="font-size:62px;line-height:62px;letter-spacing:-2.79px;transform-origin:right center">${h}</div></div>`).join("")}</div></div></div>
        <div style="margin-top:16px;height:132px;flex:none;display:flex;flex-direction:column;align-items:center"><div class="ch">${I.cal(15)}Drugi datum</div><div class="tn n" id="${p}Ln" style="margin-top:12px;font-weight:600;font-size:15px"></div></div></div>
      <div class="r n" style="justify-content:center;gap:22px;margin-bottom:8px;font-weight:600;font-size:14px;color:${I2};flex:none"><div class="r" style="gap:8px;padding:10px 0">${I.plus(12, I2)}Dodaj osobu</div><div class="r" style="gap:8px;padding:10px 0">${I.pencil}Dodaj napomenu za salon</div></div>
      <div class="bt c" id="${p}Bk">Zakaži · 15 KM</div></div>
    <div class="scr" id="${p}Ok"><div class="col" style="padding-top:34px"><div style="display:flex;gap:14px;flex:none"><div style="width:52px;height:52px;border-radius:50%;background:${AC};display:flex;align-items:center;justify-content:center;flex:none">${I.check(24)}</div><div class="f1 big"><div style="font-size:15px;color:${I2}">Zakazano</div><div class="ml">Vidimo se</div><div class="ml"><b>sub 16.1.</b> u <b>10:00</b>.</div></div></div>
      <div class="cd" style="border-radius:26px;padding:16px 18px"><div class="r" style="gap:14px">${tile(16, "JAN", 52)}<div class="f1"><div class="tn" style="font-weight:700;font-size:24px;line-height:28px;letter-spacing:-.6px">10:00 – 10:30</div><div class="n" style="margin-top:2px;font-size:14px;color:${I2}">Subota, 16. januar · za 5 sedmica</div></div></div>
        <div class="r" style="margin-top:16px;border-top:1px solid ${HL};padding-top:14px;gap:12px">${face(p + "ok", "amar", 40)}<div class="f1"><div style="font-weight:600;font-size:15px">Amar</div><div style="font-size:13px;color:${I2}">Šišanje · 30 min</div></div><div style="font-weight:700;font-size:16px">15 KM</div></div>
        <div style="margin-top:14px;border-top:1px solid ${HL};padding-top:12px"><div style="font-size:12px;color:${I2}">Plaćanje</div><div style="font-weight:500;font-size:14px">U salonu</div></div>
        <div class="r" style="margin-top:14px;border-top:1px solid ${HL};padding-top:12px;gap:12px"><div class="f1"><div style="font-size:12px;color:${I2}">Gdje</div><div style="font-weight:500;font-size:14px">Ferhadija 12, Sarajevo</div></div><div class="ch">${I.pin}Upute</div></div></div></div>
      <div class="bt c s" style="margin-bottom:10px">${I.cal(17)}Dodaj u kalendar</div><div class="bt c">Gotovo</div></div>${dot(p)}</div>`;

  /* ================= posing ================= */
  const $ = (id) => document.getElementById(id), sty = (e, k, v) => { if (!e) return; const q = "__" + k; if (e[q] !== v) { e.style[k] = v; e[q] = v; } }, st = (id, k, v) => sty($(id), k, v), tx = (id, v) => { const e = $(id); if (e && e.textContent !== v) e.textContent = v; };
  const show = (id, v) => { st(id, "visibility", v > 0.001 ? "visible" : "hidden"); st(id, "opacity", v.toFixed(3)); }, disp = (id, on, v = "block") => st(id, "display", on ? v : "none");
  const press = (id, on) => st(id, "opacity", on ? "0.6" : "1");
  const finger = (p, d) => { st(p + "Dt", "opacity", d ? d[2].toFixed(2) : "0"); if (d) st(p + "Dt", "transform", `translate(${d[0].toFixed(1)}px,${d[1].toFixed(1)}px)`); };
  const common = (p, s) => { show(p + "Hm", s.home ? 1 : 0); show(p + "Sp", s.splash || 0); st(p + "Ic", "transform", `scale(${s.pr === "icon" ? 0.9 : 1})`); finger(p, s.dot); };
  const slide = (top, under, f) => { st(top, "transform", `translateX(${(390 * (1 - f)).toFixed(1)}px)`); st(under, "transform", `translateX(${(-110 * f).toFixed(1)}px)`); };
  function poseRequest(p, s) {
    common(p, s); slide(p + "Fo", p + "Mi", s.sent ? 1 - s.sent : s.form || 0); disp(p + "No", !s.sent); disp(p + "Rw", !!s.sent);
    const m = s.month || 0; press(p + "Go", s.pr === "go"); press(p + "Sn", s.pr === "sn"); st(p + "Sn", "opacity", !s.pick ? "0.45" : s.pr === "sn" ? "0.6" : "1"); st(p + "Pv", "opacity", m > 0.5 ? "1" : "0.35"); press(p + "Nx", s.pr === "nx");
    tx(p + "Mn", m > 0 ? "Januar 2027" : "Decembar 2026"); show(p + "M0", m > 0 ? 0 : 1); show(p + "M1", m);
    st(p + "D16", "background", s.pick ? INK : "transparent"); st(p + "D16", "color", s.pick ? CV : INK); st(p + "D16", "fontWeight", s.pick ? "700" : "600"); tx(p + "Wh", s.pick ? "16.1.2027. · 1 dan" : "Dodirni prvi pa zadnji dan");
  }
  /* out[i]: 0 waiting · 0..0.5 the spinner in the pressed button · then the card is gone from the list (the app has no exit animation) */
  function poseOwner(p, s) {
    common(p, s); slide(p + "Rq", p + "Li", s.open || 0); st(p + "Rc", "transform", `scale(${s.pr === "rc" ? 0.97 : 1})`); let left = 0;
    [0, 1, 2].forEach((i) => { const o = (s.out || [0, 0, 0])[i], gone = o >= 0.5, busy = o > 0 && !gone; if (!gone) left++; disp(p + "C" + i, !gone);
      [["Y", i < 2], ["N", i === 2]].forEach(([k, mine]) => { const e = $(p + k + i); if (!e) return; const sp = busy && mine; sty(e.children[0], "display", sp ? "none" : "block"); sty(e.children[1], "display", sp ? "block" : "none"); sty(e.children[1], "transform", `rotate(${Math.round(o * 400)}deg)`); sty(e, "opacity", s.pr === k.toLowerCase() + i ? "0.6" : "1"); }); });
    tx(p + "Tb", `Čekaju · ${left}`); disp(p + "Em", !left);
  }
  const ip = (x, v) => { x = Math.min(3, Math.max(0, x)); const i = Math.min(2, Math.floor(x)); return v[i] + (v[i + 1] - v[i]) * (x - i); };
  function drum(id, n, at, h) { for (let i = 0; i < n; i++) { const e = $(id + i); if (!e) continue; const o = at - i, w = Math.abs(o), sd = o > 0 ? 1 : -1; sty(e, "opacity", ip(w, [1, 0.42, 0.16, 0.06]).toFixed(3));
    sty(e, "transform", `translateY(${(-at * h + sd * ip(w, [0, 0, h * 0.14, h * 0.7])).toFixed(2)}px) perspective(500px) rotateX(${(sd * ip(w, [0, 26, 52, 78])).toFixed(2)}deg) scaleY(${ip(w, [1, 0.9, 0.62, 0.21]).toFixed(3)})`); sty(e.children[0], "transform", `scale(${(1 - 0.2 * Math.min(1, w)).toFixed(3)})`); } }
  function poseClient(p, s) {
    const am = (s.amar || 0) > 0.5, L = am ? DA : DF, i = s.day || 0, k = Math.round(i); tx(p + "Nm", am ? "Amar" : "Faruk"); tx(p + "Wn", L[k][2]); tx(p + "Ln", `${L[k][0]}, ${L[k][1]} · 10:00 – 10:30`);
    disp(p + "Df", !am); disp(p + "Da", am); drum(p + (am ? "Da" : "Df"), L.length, i, 50); drum(p + "H", HRS.length, 0, 62); press(p + "Bk", s.pr === "bk"); show(p + "Ok", s.ok || 0); finger(p, s.dot);
  }
  /* where the finger lands: the middle of the real element, in screen points */
  const mid = (id) => { let e = $(id), x = 0, y = 0; if (!e || !e.offsetParent) return [195, 420]; x = e.offsetWidth / 2; y = e.offsetHeight / 2; while (e && !e.classList.contains("sa")) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return [x, y]; };
  const firstCard = (p, k) => { for (let i = 0; i < 3; i++) { const c = $(p + "C" + i); if (c && c.style.display !== "none") return mid(p + k + i); } return mid(p + k + "2"); };
  const at = { get icon() { return [195, 373]; }, get go() { return mid("pfGo"); }, get nx() { return mid("pfNx"); }, get d16() { return mid("pfD16"); }, get send() { return mid("pfSn"); }, get rc() { return mid("pkRc"); }, get yes() { return firstCard("pk", "Y"); }, get no() { return firstCard("pk", "N"); }, get book() { return mid("ptBk"); } };
  window.SvadbaApp = { css, request, owner, client, poseRequest, poseOwner, poseClient, at };
})();
