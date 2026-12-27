/* lib/app-screens.js: Haris's booking on his own phone, all three steps of the app and the CONFIRMED screen: a 1:1 port of the app's own components
   (base: kolika-je-plata/lib/app-screens.js; read again 2026-12-27 against bsaas-app main ae53daf: booking-flow-modal renderBarber / renderService / renderTime + dayParts + the confirmed screen,
   barber-carousel, service-picker, day-time-wheels, drum-wheel, marked-title, booking-summary-card, date-tile, lib/time.ts, lib/bookings.ts countdownLabel, i18n/locales/bs). 390 x 844 pt, Inter from the app.
   Film data: booked on Tue 12.1.2027 at 10:24, the appointment = Wed 13.1.2027 17:00, one day ahead -> "sutra" in the title, "Sutra" on the wheel, "· sutra" on the card; Fade 20 KM / 40 min, no price rule.
   The first FREE time is preselected (tomorrow 17:00). Today is full, and for a client the app keeps full days on the wheel (waitlist_days): "Danas" stands above "Sutra". No Sunday 17.1.
   Never add anything the app doesn't draw.
   AppS.html(p) / AppS.pose(p, t, { t1, t2, t3, sw, tap, ok, dot }): t1 "Nastavi" (barber) · t2 the row "Fade" · t3 "Nastavi" (service) · sw the white sweep · tap "Zakaži" · ok booked. Without t1 … t3 the time step stands from the start. */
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
  .ua .sw{position:relative}.ua .sw u{position:absolute;left:-7px;right:-7px;top:3px;bottom:1px;padding-left:7px;background:#fff;color:#141414;visibility:hidden;z-index:2;text-decoration:none}.ua .sw em{font-style:normal;display:flex}.ua .sw u em{margin-top:-3px}.ua .sw u b::before{display:none}
  .ua .big .ml{font-size:32px;line-height:42px}
  .ua .bt{height:50px;border-radius:25px;background:${AC};color:#fff;font-weight:600;font-size:17px;letter-spacing:-.2px;display:flex;align-items:center;justify-content:center;gap:8px;flex:none;white-space:nowrap}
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
    pin: st24('<path d="M12 21C7 15.5 5.5 12.5 5.5 9.8C5.5 6 8.4 3.5 12 3.5C15.6 3.5 18.5 6 18.5 9.8C18.5 12.5 17 15.5 12 21Z"/><circle cx="12" cy="9.8" r="2.2"/>', 14),
    x: `<svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"><path d="M1.5 1.5L8.5 8.5M8.5 1.5L1.5 8.5"/></svg>`,
    plus: (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 10 10" fill="${c}" style="flex:none"><path d="M1.0348 6.0348C0.463294 6.0348 0 5.5715 0 5C0 4.4285 0.463295 3.9652 1.0348 3.9652H8.9652C9.53671 3.9652 10 4.4285 10 5C10 5.5715 9.53671 6.0348 8.9652 6.0348H1.0348ZM5 10C4.43368 10 3.97459 9.54091 3.97459 8.97459V1.02541C3.97459 0.459091 4.43368 0 5 0C5.56632 0 6.02541 0.459091 6.02541 1.02541V8.97459C6.02541 9.54091 5.56632 10 5 10Z"/></svg>`,
    search: `<svg width="14" height="14" viewBox="0 0 14 14" fill="${INK}" style="flex:none"><path d="M0.00195312 5.45508C0.00195312 4.70312 0.143229 3.99902 0.425781 3.34277C0.708333 2.68197 1.10026 2.10091 1.60156 1.59961C2.10286 1.09831 2.68164 0.70638 3.33789 0.423828C3.9987 0.141276 4.70508 0 5.45703 0C6.20898 0 6.91309 0.141276 7.56934 0.423828C8.23014 0.70638 8.8112 1.09831 9.3125 1.59961C9.8138 2.10091 10.2057 2.68197 10.4883 3.34277C10.7708 3.99902 10.9121 4.70312 10.9121 5.45508C10.9121 6.07943 10.8118 6.67188 10.6113 7.23242C10.4154 7.79297 10.1419 8.30111 9.79102 8.75684L13.1338 12.1201C13.2067 12.193 13.2614 12.2773 13.2979 12.373C13.3389 12.4688 13.3594 12.5713 13.3594 12.6807C13.3594 12.8311 13.3252 12.9678 13.2568 13.0908C13.193 13.2139 13.1019 13.3096 12.9834 13.3779C12.8649 13.4508 12.7282 13.4873 12.5732 13.4873C12.4639 13.4873 12.359 13.4668 12.2588 13.4258C12.1631 13.3893 12.0742 13.3324 11.9922 13.2549L8.62891 9.88477C8.18229 10.2038 7.6901 10.4544 7.15234 10.6367C6.61458 10.819 6.04948 10.9102 5.45703 10.9102C4.70508 10.9102 3.9987 10.7689 3.33789 10.4863C2.68164 10.2038 2.10286 9.81185 1.60156 9.31055C1.10026 8.80924 0.708333 8.23047 0.425781 7.57422C0.143229 6.91341 0.00195312 6.20703 0.00195312 5.45508ZM1.1709 5.45508C1.1709 6.04753 1.28027 6.60352 1.49902 7.12305C1.72233 7.63802 2.02995 8.09147 2.42188 8.4834C2.81836 8.87533 3.27409 9.18294 3.78906 9.40625C4.30859 9.62956 4.86458 9.74121 5.45703 9.74121C6.04948 9.74121 6.60319 9.62956 7.11816 9.40625C7.6377 9.18294 8.09342 8.87533 8.48535 8.4834C8.87728 8.09147 9.1849 7.63802 9.4082 7.12305C9.63151 6.60352 9.74316 6.04753 9.74316 5.45508C9.74316 4.86263 9.63151 4.30892 9.4082 3.79395C9.1849 3.27441 8.87728 2.81868 8.48535 2.42676C8.09342 2.03027 7.6377 1.72266 7.11816 1.50391C6.60319 1.2806 6.04948 1.16895 5.45703 1.16895C4.86458 1.16895 4.30859 1.2806 3.78906 1.50391C3.27409 1.72266 2.81836 2.03027 2.42188 2.42676C2.02995 2.81868 1.72233 3.27441 1.49902 3.79395C1.28027 4.30892 1.1709 4.86263 1.1709 5.45508Z"/></svg>`,
    check: (s) => `<svg width="${s}" height="${s}" viewBox="0 0 12 12" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.25L4.8 8.5L9.5 3.5"/></svg>`,
  };
  /* The portraits: drawn once in the document (AppS.people()), every phone shows them with <use>. Kenan = his usual look (sjedi / na-nulu), written out here so that this film's cast file can change. */
  const KEN = { hairC: "#2A1D15", skin: P2.SKIN.b, browC: "#2A1D15", browW: 6, belt: false, shirt: "#D9A53A", top: "tee", acc2: "#B9862A", hair: "quiff", pants: "#2B2B33" };
  const KOL = { hairC: "#1E1A17", skin: P2.SKIN.b, browC: "#1E1A17", browW: 6, belt: false, shirt: "#5B7A78", top: "tee", acc2: "#46615F", hair: "fade", beard: 1, pants: "#2B2B33" };   /* the colleague beside him in the carousel (never named) */
  function people() { if (document.getElementById("apFaces")) return; const d = document.createElement("div"); d.id = "apFaces"; d.style.cssText = "position:absolute;left:0;top:0;width:0;height:0;overflow:hidden"; d.setAttribute("aria-hidden", "true");
    d.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="apBg" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#EADCBF"/><stop offset="1" stop-color="#C6B28E"/></linearGradient><linearGradient id="apBg2" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#C9D2CC"/><stop offset="1" stop-color="#93A39D"/></linearGradient><g id="apKen">${P2.svg("apKenP", KEN)}</g><g id="apKol">${P2.svg("apKolP", KOL)}</g></defs></svg>`; document.body.appendChild(d); }
  const face = (s) => `<svg viewBox="-3 4 166 166" width="${s}" height="${s}" style="display:block;border-radius:50%;flex:none"><rect x="-3" y="4" width="166" height="166" fill="url(#apBg)"/><use href="#apKen"/></svg>`;
  /* ---- shared pieces ---- */
  const header = (cnt) => `<div class="hd"><div class="nd">${I.back}</div>${cnt ? `<div class="cnt tn">${cnt}</div>` : ""}</div>`;
  const bars = (n) => `<div class="bars">${[0, 1, 2].map((i) => `<i${i < n ? ' class="on"' : ""}></i>`).join("")}</div>`;
  const title = (lines, cls = "") => `<div class="ti ${cls}">${lines.map((l) => `<div class="ml">${l}</div>`).join("")}</div>`;   // marked-title (28/36, the bar 5 px, 3 px up)
  const btn = (id, label, ex = "") => `<div class="bt" id="${id}" style="${ex}">${label}</div>`;                             // button compact
  const bottom = (inner) => `<div style="flex:none">${inner}</div>`;                                                         // bottom-actions (topGap off)

  /* ---- day-time-wheels + drum-wheel: 5 rows tall, the band 104 (time) ---- */
  const TR = 62, DR = 50, TD = TR * 5;
  /* no label needs shrinkToFit: "Ponedjeljak" is 114 pt wide in a 126 pt drum (tools/phone-snap.cjs measures it) */
  const dayRows = (id, L) => L.map(([a, b], i) => `<div class="rw" id="${id}${i}" style="top:${(TD - DR) / 2 + i * DR}px;height:${DR}px"><div class="l" style="font-size:22px;line-height:24px;letter-spacing:-.045em;transform-origin:left center">${a}</div><div class="tn" style="font-weight:400;font-size:14px;line-height:18px;color:${I2}">${b}</div></div>`).join("");
  const timeRows = (id, L) => L.map((h, i) => `<div class="rw tn" id="${id}${i}" style="top:${(TD - TR) / 2 + i * TR}px;height:${TR}px;text-align:right"><div class="l" style="font-size:62px;line-height:62px;letter-spacing:-2.79px;transform-origin:right center">${h}</div></div>`).join("");
  const wheels = (p, days, times) => `<div style="position:relative;height:${TD}px;flex:none"><div class="a" style="left:-4px;right:-4px;top:${(TD - 104) / 2}px;height:104px;border-radius:30px;background:${CARD};box-shadow:inset 0 0 0 1px ${HL}"></div>
      <div style="position:absolute;inset:0 16px 0 14px;display:flex;gap:8px"><div style="flex:2 0 0;position:relative;overflow:hidden">${dayRows(p + "d", days)}</div>
      <div style="flex:3 0 0;max-width:200px;position:relative;overflow:hidden">${timeRows(p + "h", times)}</div></div></div>`;

  const DAYS = [["Danas", "12. januar"], ["Sutra", "13. januar"], ["Četvrtak", "14. januar"], ["Petak", "15. januar"], ["Subota", "16. januar"], ["Ponedjeljak", "18. januar"], ["Utorak", "19. januar"]], DAY = 1;
  const TIMES = ["17:00", "17:15", "18:30", "18:45", "19:00", "19:15"], TIME = 0;   /* Kenan's free times tomorrow (quarter hours, 40 min must fit); the first one is preselected; formatMinutes never pads the hour */
  const WHEN = "<b>sutra</b> u <b>17:00</b>", SUM = "Srijeda, 13. januar · 17:00 – 17:40";   /* marked-title draws plain (not tabular) figures */
  const MENU = [["Fade + brada", "55 min", "30 KM"], ["Šišanje", "30 min", "15 KM"], ["Fade", "40 min", "20 KM"], ["Brada", "20 min", "10 KM"]];   /* no groups, nothing booked before: no chips; the drum rests on the second row */
  /* 1/3: barber-carousel (cards 196 x 256, 171 apart; the neighbour −36°, 140/196, 50 %), name, "Tvoj frizer", the first free time, dots */
  const card = (who, bg) => `<div style="width:196px;height:256px;border-radius:30px;overflow:hidden;box-shadow:0 24px 50px rgba(0,0,0,.45)"><svg viewBox="-6 2 172 225" width="196" height="256" style="display:block"><rect x="-6" y="2" width="172" height="225" fill="url(#${bg})"/><use href="#${who}"/></svg></div>`;
  const scrB = (p) => `<div class="scr" id="${p}B">${header("1/3")}${bars(1)}<div class="bd" id="${p}Bb">${title(["Kod koga ćeš?"])}
      <div style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;padding-bottom:16px"><div style="position:relative;height:316px;margin:0 -18px;flex:none"><div class="a" style="left:268px;top:30px;opacity:.5;transform:perspective(700px) rotateY(-36deg) scale(.7143)">${card("apKol", "apBg2")}</div><div class="a" style="left:97px;top:30px">${card("apKen", "apBg")}</div></div>
        <div style="display:flex;flex-direction:column;align-items:center;flex:none"><div style="font-weight:700;font-size:30px;letter-spacing:-.7px">Kenan</div><div style="font-size:14px;color:${I2}">Tvoj frizer</div><div class="r" style="margin-top:10px;height:30px;border-radius:99px;background:${FILL};padding:0 12px;font-weight:700;font-size:13px;color:${I2}">Sutra u 17:00</div></div>
        <div class="r" style="margin-top:14px;justify-content:center;gap:6px;flex:none"><i style="width:18px;height:6px;border-radius:3px;background:${INK}"></i><i style="width:6px;height:6px;border-radius:3px;background:${INK};opacity:.22"></i></div></div></div>
      ${bottom(btn(p + "bB", "Nastavi"))}</div>`;
  /* 2/3: service-picker without chips: the drum right under the title, five rows of 72, the band 90, the search pill under it */
  const SR = 72, SD = SR * 5;
  const scrS = (p) => `<div class="scr" id="${p}S">${header("2/3")}${bars(2)}<div class="bd" id="${p}Sb">${title(["<b>Kenan</b> mi radi…"])}
      <div style="margin-top:8px;flex:1;min-height:0;padding-bottom:8px"><div style="position:relative;height:${SD}px"><div class="a" style="left:-4px;right:-4px;top:${(SD - 90) / 2}px;height:90px;border-radius:30px;background:${CARD};box-shadow:inset 0 0 0 1px ${HL}"></div>
          <div class="a" style="left:16px;right:18px;top:0;bottom:0;overflow:hidden">${MENU.map((m, i) => `<div class="rw" id="${p}s${i}" style="top:${(SD - SR) / 2 + i * SR}px;height:${SR}px"><div class="l" style="font-size:32px;line-height:35px;letter-spacing:-1.44px;transform-origin:left center">${m[0]}</div><div class="tn" style="font-weight:400;font-size:14px;line-height:18px;color:${I2}">${m[1]} · <span style="font-weight:600;color:${INK}">${m[2]}</span></div></div>`).join("")}</div></div>
        <div style="margin-top:16px;display:flex;justify-content:center"><div class="ch">${I.search}Traži uslugu</div></div></div></div>
      ${bottom(btn(p + "bS", "Nastavi"))}</div>`;
  const scrA = (p) => `<div class="scr" id="${p}A">${header("3/3")}${bars(3)}<div class="bd" id="${p}Ab">
      ${title(["<b>Kenan</b> mi radi", "<b>fade</b>,", `<span class="sw"><em>${WHEN}</em><u id="${p}swu"><em>${WHEN}</em></u></span>`])}
      <div style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;padding-bottom:8px">${wheels(p + "A", DAYS, TIMES)}
        <div style="margin-top:16px;min-height:132px;flex:none;display:flex;flex-direction:column;align-items:center"><div class="ch">${I.cal(15)}Drugi datum</div><div class="tn n" style="margin-top:12px;font-weight:600;font-size:15px">${SUM}</div></div></div></div>
      ${bottom(`<div class="r n" style="justify-content:center;gap:22px;margin-bottom:8px;font-weight:600;font-size:14px;color:${I2}"><div class="r" style="gap:8px;padding:10px 0">${I.plus(12, I2)}Dodaj osobu</div><div class="r" style="gap:8px;padding:10px 0">${I.pencil}Dodaj napomenu za salon</div></div>${btn(p + "bA", "Zakaži · 20 KM")}`)}</div>`;
  const row = (l, v, act = "") => `<div class="r" style="margin-top:14px;border-top:1px solid ${HL};padding-top:12px;gap:12px"><div class="f1"><div style="font-size:12px;color:${I2}">${l}</div><div style="font-weight:500;font-size:14px">${v}</div></div>${act}</div>`;
  const scrG = (p) => `<div class="scr" id="${p}G" style="background:linear-gradient(${CV},#0B0B0B)"><div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:12px;padding-top:34px;overflow:hidden">
      <div style="display:flex;gap:14px;align-items:flex-start;flex:none"><div id="${p}G1" style="width:52px;height:52px;border-radius:50%;background:${AC};display:flex;align-items:center;justify-content:center;flex:none">${I.check(24)}</div>
        <div class="f1 big" id="${p}G2"><div style="font-size:15px;color:${I2}">Zakazano</div><div class="ml">Vidimo se</div><div class="ml">${WHEN}.</div></div></div>
      <div id="${p}G3" style="border-radius:26px;background:${CARD};box-shadow:inset 0 0 0 1px ${HL};padding:16px 18px;flex:none">
        <div class="r" style="gap:14px"><div style="width:52px;border-radius:12px;background:${FILL};padding:7px 0;text-align:center;flex:none"><div class="tn" style="font-weight:800;font-size:18px;line-height:20px">13</div><div style="font-weight:700;font-size:10px;color:${I2}">JAN</div></div>
          <div class="f1"><div class="tn" style="font-weight:700;font-size:24px;line-height:28px;letter-spacing:-.6px">17:00 – 17:40</div><div style="margin-top:2px;font-size:14px;color:${I2}">Srijeda, 13. januar · sutra</div></div></div>
        <div class="r" style="margin-top:16px;border-top:1px solid ${HL};padding-top:14px;gap:12px">${face(40)}<div class="f1"><div style="font-weight:600;font-size:15px">Kenan</div><div style="font-size:13px;color:${I2}">Fade · 40 min</div></div><div class="tn" style="font-weight:700;font-size:16px">20 KM</div></div>
        ${row("Plaćanje", "U salonu")}${row("Gdje", "Ferhadija 12", `<div class="ch">${I.pin}Upute</div>`)}</div></div>
      <div id="${p}G5" style="flex:none"><div class="bt s" style="margin-bottom:10px">${I.cal(17)}Dodaj u kalendar</div><div class="bt">Gotovo</div></div></div>`;

  const html = (p) => { people(); return `<div class="ua" id="${p}"><div id="${p}flow" class="a" style="inset:0">${scrB(p)}${scrS(p)}${scrA(p)}</div>${scrG(p)}<div class="dot" id="${p}dot"></div></div>`; };
  /* ================= posing: a pure function of t ================= */
  const $ = (i) => document.getElementById(i), cl = (v) => Math.max(0, Math.min(1, v)), eo = (x) => 1 - Math.pow(1 - cl(x), 3), ei = (x) => Math.pow(cl(x), 3);
  const sty = (e, k, v) => { if (!e) return; const q = "__" + k; if (e[q] !== v) { e.style[k] = v; e[q] = v; } }, st = (id, k, v) => sty($(id), k, v);
  const ip = (x, v) => { x = Math.min(3, Math.max(0, x)); const i = Math.min(2, Math.floor(x)); return v[i] + (v[i + 1] - v[i]) * (x - i); };
  /* drum-wheel.tsx: AWAY [0,1,2,3] → FADE [1,.42,.16,.06], TILT [0,26,52,78]°, SQUASH [1,.9,.62,.21], pull [0,0,.14h,.7h], SHRINK [1,.8] */
  function drum(id, n, at, h) { for (let i = 0; i < n; i++) { const e = $(id + i); if (!e) continue; const o = at - i, w = Math.abs(o), sd = o > 0 ? 1 : -1; sty(e, "opacity", ip(w, [1, 0.42, 0.16, 0.06]).toFixed(3));
    sty(e, "transform", `translateY(${(-at * h + sd * ip(w, [0, 0, h * 0.14, h * 0.7])).toFixed(2)}px) perspective(500px) rotateX(${(sd * ip(w, [0, 26, 52, 78])).toFixed(2)}deg) scaleY(${ip(w, [1, 0.9, 0.62, 0.21]).toFixed(3)})`); sty(e.children[0], "transform", `scale(${(1 - 0.2 * Math.min(1, w)).toFixed(3)})`); } }
  const OUT = 0.06, IN = 0.12, DRIFT = 22;   /* the app: 140 ms out, 260 ms in; her three taps come 0.17 s apart, so the steps change faster here */
  const TAPS = { bB: [195, 785], fade: [84, 441], bS: [195, 785], bA: [195, 785] };   /* where the finger lands, screen points */
  function pose(p, t, c) {
    const T = [c.t1 ?? -9, c.t2 ?? -9, c.t3 ?? -9];
    /* show(): the step on screen fades out drifting 22 pt the way you go, the next fades in from the other side; header, bars and the button switch with it */
    const S = ["B", "S", "A"], at = [T[0], T[2]], cur = t < at[0] + OUT ? 0 : t < at[1] + OUT ? 1 : 2;
    S.forEach((k, i) => { const on = i === cur; st(p + k, "visibility", on ? "inherit" : "hidden"); if (!on) return; let o = 1, x = 0;
      if (i < 2 && t >= at[i]) { const u = ei((t - at[i]) / OUT); o = 1 - u; x = -DRIFT * u; } else if (i > 0) { const v = eo((t - at[i - 1] - OUT) / IN); o = v; x = DRIFT * (1 - v); }
      st(p + k + "b", "opacity", o.toFixed(3)); st(p + k + "b", "transform", x ? `translateX(${x.toFixed(1)}px)` : "none"); });
    if (cur === 1) drum(p + "s", MENU.length, 1 + eo((t - T[1]) / 0.15), SR);
    if (cur === 2) { drum(p + "Ad", DAYS.length, DAY, DR); drum(p + "Ah", TIMES.length, TIME, TR); }
    const sw = c.sw;
    /* the white sweep: a white strip with the same words in black, uncovered from left to right (no word ever disappears) */
    const u = eo((t - sw) / 0.24); st(p + "swu", "visibility", u > 0 ? "inherit" : "hidden"); st(p + "swu", "clipPath", `inset(0 ${(100 - 100 * u).toFixed(1)}% 0 0 round 9px)`);
    /* the finger: down 0.05 s before each tap; the button answers on the same frame */
    const d = $(p + "dot"), hit = [[T[0], "bB"], [T[1], "fade"], [T[2], "bS"], [c.tap, "bA"]].find(([x]) => t >= x - 0.05 && t < x + 0.07), o = hit && c.dot !== 0 && t < c.ok ? 1 : 0; sty(d, "opacity", String(o)); if (o) sty(d, "transform", `translate(${TAPS[hit[1]].join("px,")}px)`);
    [[T[0], "bB"], [T[2], "bS"], [c.tap, "bA"]].forEach(([x, b]) => { const h = t >= x && t < x + 0.14; st(p + b, "opacity", h ? "0.55" : "1"); st(p + b, "transform", h ? "scale(.95)" : "none"); });
    /* booked: the steps are gone on the frame of c.ok and the confirmed screen builds itself (the app: RISE = up 25 pt while fading in, one after the other; here the parts start 0.03 s apart, so there is no empty screen);
       the check mark is drawn into its circle */
    const bk = t >= c.ok; st(p + "flow", "visibility", bk ? "hidden" : "inherit"); st(p + "G", "visibility", bk ? "inherit" : "hidden"); if (!bk) return;
    [[1, 0], [2, 0], [3, 0.03], [5, 0.06]].forEach(([i, dl]) => { const v = eo((t - c.ok - dl + 0.03) / 0.26); st(`${p}G${i}`, "opacity", v.toFixed(3)); st(`${p}G${i}`, "transform", v < 1 ? `translateY(${(25 * (1 - v)).toFixed(1)}px)` : "none"); });
    const ck = $(p + "G1").querySelector("path"); if (!ck.__p) { ck.setAttribute("pathLength", 1); ck.style.strokeDasharray = "1 2"; ck.__p = 1; } sty(ck, "strokeDashoffset", (1 - eo((t - c.ok - 0.06) / 0.22)).toFixed(3)); sty(ck, "opacity", t > c.ok + 0.06 ? "1" : "0");
  }
  window.AppS = { css, html, pose, people, TAPS };
})();
