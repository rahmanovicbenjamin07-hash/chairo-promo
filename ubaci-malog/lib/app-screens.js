/* lib/app-screens.js (round 1, re-ported 1:1): Lik's group booking as a DIRECT PORT of the app's own components
   (bsaas-app-worktrees/growth-features/src/components): booking-flow-modal (renderTime / renderName / renderBarber / renderService /
   renderReview + the confirmed screen after "Zakaži sve"), screen, back-button, step-bars, marked-title, group-summary (compact + review),
   group-name-step, input, caption, button (compact), chip-button, booking-note-field, dashed-add-button, barber-carousel, service-picker,
   drum-wheel, day-time-wheels, booking-summary-card, date-tile; tokens from src/global.css; copy from src/i18n/locales/bs.
   Same build approach as ista-svadba/lib/svadba-app.js: the app's 390 × 844 pt canvas, flex like React Native, Inter from the app.
   Film data: today = Sat 19.12. (the shop's full Saturday, line 8), the booking = Sat 26.12. (7 days ahead → the app's "sub 26.12.");
   Brko Barber has one barber (Mirza) with no work photos, so the barber step shows one card, no dots, no strip (the app's own rules);
   Lik has booked Fade and Dječije šišanje before ("Uobičajeno 2"), so the guest's service drum rests on Dječije šišanje (listed[1]);
   Mirza's first free Saturday time is 11:00, Ajdin's first free one is 11:40 ("Odmah poslije"). Seed prices: Fade 20 KM / 40 min,
   Dječije šišanje 12 KM / 20 min; no price rule on Sat 11:00 → 32 KM. Never add anything the app doesn't draw. */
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
  /* Mirza's drawn head stands in for his photo (portrait.tsx: a photo, cover) */
  const face = (id, s) => `<div style="width:${s}px;height:${s}px;border-radius:50%;overflow:hidden;background:linear-gradient(150deg,#E9DCC0,#C9B99A);flex:none"><svg viewBox="10 22 140 140" style="display:block;width:100%;height:100%">${P2.svg(id, window.CAST.LOOK.mirza)}</svg></div>`;

  /* ---- shared pieces ---- */
  const header = (cnt) => `<div class="hd"><div class="nd">${I.back}</div>${cnt ? `<div class="cnt tn">${cnt}</div>` : ""}</div>`;
  const bars = (n) => `<div class="bars">${[0, 1, 2].map((i) => `<i${i < n ? ' class="on"' : ""}></i>`).join("")}</div>`;
  const summary = `<div class="gs"><div class="r"><i></i><span>Ti · Fade · Mirza · 11:00</span></div></div>`;                  // group-summary compact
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

  /* A. his own booking, the time step (3/3): "Mirza mi radi / fade, / sub 26.12. u 11:00" */
  const DAYS = [["Petak", "25. decembar"], ["Subota", "26. decembar"], ["Ponedjeljak", "28. decembar"]], TIMES = ["11:00", "11:20", "11:40", "12:00", "12:20"];
  const scrA = (p) => `<div class="scr" id="${p}A">${header("3/3")}${bars(3)}<div class="bd" id="${p}Ab">
      ${title(["<b>Mirza</b> mi radi", "<b>fade</b>,", "<b>sub 26.12.</b> u <b class=\"tn\">11:00</b>"])}
      <div style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;padding-bottom:8px">${wheels(p + "A", DAYS, TIMES)}
        <div style="margin-top:16px;min-height:132px;flex:none;display:flex;flex-direction:column;align-items:center"><div class="ch">${I.cal(15)}Drugi datum</div><div class="tn n" style="margin-top:12px;font-weight:600;font-size:15px">Subota, 26. decembar · 11:00 – 11:40</div></div></div></div>
      ${bottom(`<div class="r n" style="justify-content:center;gap:22px;margin-bottom:8px;font-weight:600;font-size:14px;color:${I2}"><div class="r" id="${p}add" style="gap:8px;padding:10px 0">${I.plus(12, I2)}Dodaj osobu</div><div class="r" style="gap:8px;padding:10px 0">${I.pencil}Dodaj napomenu za salon</div></div>${btn(p + "bA", "Zakaži · 20 KM")}`)}</div>`;

  /* B. "Ko još dolazi?" (group-name-step + input, autoFocus: the keyboard is up, Nastavi rides it 12 px above) */
  const KR = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"], KW = 32.4, KP = 38.4;
  const kb = (p) => `<div class="kb" id="${p}kb"><div class="a" style="left:150px;top:14px;width:1px;height:22px;background:rgba(0,0,0,.16)"></div><div class="a" style="left:240px;top:14px;width:1px;height:22px;background:rgba(0,0,0,.16)"></div>
      ${KR.map((row, r) => row.split("").map((k, i) => `<div class="ky" style="left:${(390 - row.length * KP + 6) / 2 + i * KP}px;top:${52 + r * 54}px;width:${KW}px">${k}</div>`).join("")).join("")}
      <div class="ky g" style="left:6px;top:160px;width:44px">${'<svg width="20" height="20" viewBox="0 0 24 24" fill="#141414"><path d="M12 3l9 9h-5v8H8v-8H3z"/></svg>'}</div><div class="ky g" style="left:340px;top:160px;width:44px">${'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="1.8" stroke-linejoin="round"><path d="M8 5h12v14H8l-6-7z M11 9l6 6M17 9l-6 6"/></svg>'}</div>
      <div class="ky g" style="left:6px;top:214px;width:44px;font-size:17px">123</div><div class="ky g" style="left:56px;top:214px;width:44px">${'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M8 14q4 4 8 0M9 9.5h.01M15 9.5h.01"/></svg>'}</div><div class="ky" style="left:106px;top:214px;width:184px"></div><div class="ky g" style="left:296px;top:214px;width:88px">${'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="2" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg>'}</div>
      <div class="a" style="left:26px;top:276px">${'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="1.5"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19"/></svg>'}</div><div class="a" style="left:338px;top:276px">${'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="1.6" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>'}</div></div>`;
  const scrB = (p) => `<div class="scr" id="${p}B">${header("")}${bars(0)}<div class="bd" id="${p}Bb">${summary}${title(["Ko još dolazi?"])}
      <div style="margin-top:24px;flex:none"><div style="font-weight:600;font-size:13px;color:${I2}">Osoba 2 od najviše 4</div>
        <div style="margin-top:12px"><div style="margin:0 4px 6px;font-weight:600;font-size:12px;color:${I2}">Ime</div>
          <div class="r" style="height:52px;padding:0 16px;border-radius:16px;background:${FILL};border:1.5px solid ${INK}"><span id="${p}nm" style="font-weight:600;font-size:16px"></span><span id="${p}cr" style="display:inline-block;width:2px;height:21px;background:#F2EFE6;margin-left:1px;border-radius:1px"></span></div></div>
        <div class="cap" style="margin-top:12px">Za ovu osobu biraš frizera, uslugu i vrijeme, isto kao za sebe.</div></div></div>
      <div class="a" id="${p}Bk" style="left:18px;right:18px;top:454px">${btn(p + "bB", "Nastavi")}</div></div>`;

  /* C. "Kod koga ide Ajdin?" (renderBarber: one barber → one card 196 × 256, no dots; no work photos → no strip; slot pill held at opacity 0) */
  const scrC = (p) => `<div class="scr" id="${p}C">${header("1/3")}${bars(1)}<div class="bd" id="${p}Cb">${summary}${title(["Kod koga ide Ajdin?"])}
      <div style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;padding-bottom:16px"><div style="height:316px;margin:0 -18px;display:flex;align-items:center;justify-content:center;flex:none">
          <div style="width:196px;height:256px;border-radius:30px;overflow:hidden;background:linear-gradient(180deg,#EADCBF,#CDBB98);box-shadow:0 24px 40px rgba(0,0,0,.45)"><svg viewBox="-6 2 172 225" width="196" height="256" style="display:block">${P2.svg(p + "mp", window.CAST.LOOK.mirza)}</svg></div></div>
        <div style="display:flex;flex-direction:column;align-items:center;flex:none"><div style="font-weight:700;font-size:30px;letter-spacing:-.7px">Mirza</div><div style="font-size:14px;color:${I2}">Tvoj frizer</div><div style="margin-top:10px;height:30px;opacity:0"></div></div></div></div>
      ${bottom(btn(p + "bC", "Nastavi"))}</div>`;

  /* D. "Ajdin: Mirza radi…" (service-picker: chips Uobičajeno 2 · Sve · Brada · Paketi · Šišanje; the drum rests on listed[1]) */
  const SR = 72, SD = SR * 5, SERV = [["Fade", "40 min · uobičajeno", "20 KM"], ["Dječije šišanje", "20 min", "12 KM"]];
  const chip = (on, l, n) => `<div class="r" style="flex:none;gap:5px;border-radius:99px;padding:9px 15px;background:${on ? INK : FILL};font-weight:600;font-size:14px;color:${on ? CV : INK}">${l}${n ? `<span style="opacity:.5">${n}</span>` : ""}</div>`;
  const scrD = (p) => `<div class="scr" id="${p}D">${header("2/3")}${bars(2)}<div class="bd" id="${p}Db">${summary}${title([`Ajdin: <b>Mirza</b> radi…`])}
      <div style="margin:14px -18px 0;height:52px;display:flex;align-items:center;flex:none;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent)"><div class="r" style="gap:6px;padding:0 18px">${chip(1, "Uobičajeno", 2)}${chip(0, "Sve")}${chip(0, "Brada")}${chip(0, "Paketi")}${chip(0, "Šišanje")}</div></div>
      <div style="margin-top:8px;flex:1;min-height:0;padding-bottom:8px"><div style="position:relative;height:${SD}px">
          <div class="a" style="left:-4px;right:-4px;top:${(SD - 90) / 2}px;height:90px;border-radius:30px;background:${CARD};box-shadow:inset 0 0 0 1px ${HL}"></div>
          <div class="a" style="left:16px;right:18px;top:0;bottom:0;overflow:hidden">${SERV.map((s, i) => `<div class="rw" id="${p}s${i}" style="top:${(SD - SR) / 2 + i * SR}px;height:${SR}px"><div class="l" style="font-size:32px;line-height:38px;letter-spacing:-1.44px;transform-origin:left center">${s[0]}</div><div style="font-weight:400;font-size:14px;line-height:18px;color:${I2}">${s[1]} · <span style="font-weight:600;color:${INK}">${s[2]}</span></div></div>`).join("")}</div></div>
        <div style="margin-top:16px;display:flex;justify-content:center"><div class="ch">${I.search}Traži uslugu</div></div></div></div>
      ${bottom(btn(p + "bD", "Nastavi"))}</div>`;

  /* E. Ajdin's time (3/3): the group's day only (no "Drugi datum"), the first free time 11:40 = "Odmah poslije" */
  const scrE = (p) => `<div class="scr" id="${p}E">${header("3/3")}${bars(3)}<div class="bd" id="${p}Eb">${summary}
      ${title(["Ajdin: <b>Mirza</b> radi", "<b>dječije šišanje</b>,", "<b>sub 26.12.</b> u <b class=\"tn\">11:40</b>"])}
      <div style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;padding-bottom:8px">${wheels(p + "E", [["Subota", "26. decembar"]], ["11:40", "12:00", "12:20", "12:40"])}
        <div style="margin-top:16px;min-height:132px;flex:none;display:flex;flex-direction:column;align-items:center"><div class="tn n" style="margin-top:12px;font-weight:600;font-size:15px">Subota, 26. decembar · 11:40 – 12:00</div><div class="tn n" style="margin-top:4px;font-size:13px;color:${I2}">Odmah poslije</div></div></div></div>
      ${bottom(btn(p + "bE", "Nastavi"))}</div>`;

  /* F. the review: "Grupni termin, / sub 26.12." · group-summary review · dashed "Dodaj osobu · još 2" · payment card · caption */
  const person = (L, name, sub, time, price, x) => `<div class="r" style="gap:12px"><div style="width:36px;height:36px;border-radius:50%;background:${FS};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:15px;flex:none">${L}</div>
      <div class="f1"><div style="font-weight:600;font-size:15px">${name}</div><div style="font-size:13px;color:${I2}">${sub}</div><div class="tn" style="font-size:13px;color:${I2}">${time}</div></div>
      <div class="tn" style="font-weight:700;font-size:15px">${price}</div>${x ? `<div style="width:28px;height:28px;border-radius:50%;background:${FS};display:flex;align-items:center;justify-content:center;flex:none">${I.x}</div>` : ""}</div>`;
  const group = (x) => `<div style="border-radius:20px;background:${FILL};flex:none"><div style="padding:12px 16px">${person("T", "Ti", "Fade · Mirza", "11:00 – 11:40", "20 KM", 0)}</div><div style="padding:12px 16px;border-top:1px solid ${HL}">${person("A", "Ajdin", "Dječije šišanje · Mirza", "11:40 – 12:00", "12 KM", x)}</div></div>`;
  const scrF = (p) => `<div class="scr" id="${p}F">${header("")}${bars(3)}<div class="bd" id="${p}Fb">${title(["Grupni termin,", "<b>sub 26.12.</b>."])}
      <div style="margin-top:16px;display:flex;flex-direction:column;gap:12px;flex:1;min-height:0;padding-bottom:12px">${group(1)}
        <div class="r" style="height:46px;border-radius:18px;border:1.5px dashed rgba(255,255,255,.18);justify-content:center;gap:8px;font-weight:700;font-size:14px;flex:none">${I.plus(12, INK)}Dodaj osobu · još 2</div>
        <div style="border-radius:20px;background:${FILL};padding:0 16px;flex:none"><div class="r" style="justify-content:space-between;padding:12px 0"><span style="font-size:14px;color:${I2}">Plaćanje</span><span style="font-weight:600;font-size:14px">U salonu</span></div>
          <div class="r" style="justify-content:space-between;padding:12px 0;border-top:1px solid ${HL}"><span style="font-size:14px;color:${I2}">Ukupno</span><span class="tn" style="font-weight:700;font-size:15px">32 KM</span></div></div>
        <div class="cap">Svako dobija svoj termin. Otkazivanje jednog ne dira ostale.</div></div></div>
      ${bottom(btn(p + "bF", "Zakaži sve · 32 KM"))}</div>`;

  /* G. the confirmed screen after "Zakaži sve" (booking-flow-modal, booked && result): the booker's booking + the whole group */
  const row = (l, v, act = "") => `<div class="r" style="margin-top:14px;border-top:1px solid ${HL};padding-top:12px;gap:12px"><div class="f1"><div style="font-size:12px;color:${I2}">${l}</div><div style="font-weight:500;font-size:14px">${v}</div></div>${act}</div>`;
  const scrG = (p) => `<div class="scr" id="${p}G"><div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:12px;padding-top:34px;overflow:hidden">
      <div style="display:flex;gap:14px;align-items:flex-start;flex:none"><div id="${p}G1" style="width:52px;height:52px;border-radius:50%;background:${AC};display:flex;align-items:center;justify-content:center;flex:none">${I.check(24)}</div>
        <div class="f1 big" id="${p}G2"><div style="font-size:15px;color:${I2}">Zakazano</div><div class="ml">Vidimo se</div><div class="ml"><b>sub 26.12.</b> u <b class="tn">11:00</b>.</div></div></div>
      <div id="${p}G3" style="border-radius:26px;background:${CARD};box-shadow:inset 0 0 0 1px ${HL};padding:16px 18px;flex:none">
        <div class="r" style="gap:14px"><div style="width:52px;border-radius:12px;background:${FILL};padding:7px 0;text-align:center;flex:none"><div class="tn" style="font-weight:800;font-size:18px;line-height:20px">26</div><div style="font-weight:700;font-size:10px;color:${I2}">DEC</div></div>
          <div class="f1"><div class="tn" style="font-weight:700;font-size:24px;line-height:28px;letter-spacing:-.6px">11:00 – 11:40</div><div style="margin-top:2px;font-size:14px;color:${I2}">Subota, 26. decembar · sljedeće sedmice</div></div></div>
        <div class="r" style="margin-top:16px;border-top:1px solid ${HL};padding-top:14px;gap:12px">${face(p + "gf", 40)}<div class="f1"><div style="font-weight:600;font-size:15px">Mirza</div><div style="font-size:13px;color:${I2}">Fade · 40 min</div></div><div class="tn" style="font-weight:700;font-size:16px">20 KM</div></div>
        ${row("Plaćanje", "U salonu")}${row("Gdje", "Ferhadija 12, Sarajevo", `<div class="ch">${I.pin}Upute</div>`)}</div>
      <div id="${p}G4">${group(0)}</div></div>
      <div id="${p}G5" style="flex:none"><div class="bt s" style="margin-bottom:10px">${I.cal(17)}Dodaj u kalendar</div><div class="bt">Gotovo</div></div></div>`;

  const groupHtml = (p) => `<div class="ua" id="${p}"><div id="${p}flow" class="a" style="inset:0">${scrA(p)}${scrB(p)}${scrC(p)}${scrD(p)}${scrE(p)}${scrF(p)}${kb(p)}</div>${scrG(p)}
      <div class="dot" id="${p}dot"></div><div id="${p}off" class="a" style="inset:0;background:#000"></div></div>`;

  /* ================= posing: a pure function of t ================= */
  const $ = (i) => document.getElementById(i), cl = (v) => Math.max(0, Math.min(1, v)), eo = (x) => 1 - Math.pow(1 - cl(x), 3), ei = (x) => Math.pow(cl(x), 3);
  const sty = (e, k, v) => { if (!e) return; const q = "__" + k; if (e[q] !== v) { e.style[k] = v; e[q] = v; } }, st = (id, k, v) => sty($(id), k, v);
  const ip = (x, v) => { x = Math.min(3, Math.max(0, x)); const i = Math.min(2, Math.floor(x)); return v[i] + (v[i + 1] - v[i]) * (x - i); };
  /* drum-wheel.tsx: AWAY [0,1,2,3] → FADE [1,.42,.16,.06], TILT [0,26,52,78]°, SQUASH [1,.9,.62,.21], pull [0,0,.14h,.7h], SHRINK [1,.8] */
  function drum(id, n, at, h) { for (let i = 0; i < n; i++) { const e = $(id + i); if (!e) continue; const o = at - i, w = Math.abs(o), sd = o > 0 ? 1 : -1; sty(e, "opacity", ip(w, [1, 0.42, 0.16, 0.06]).toFixed(3));
    sty(e, "transform", `translateY(${(-at * h + sd * ip(w, [0, 0, h * 0.14, h * 0.7])).toFixed(2)}px) perspective(500px) rotateX(${(sd * ip(w, [0, 26, 52, 78])).toFixed(2)}deg) scaleY(${ip(w, [1, 0.9, 0.62, 0.21]).toFixed(3)})`); sty(e.children[0], "transform", `scale(${(1 - 0.2 * Math.min(1, w)).toFixed(3)})`); } }
  /* where the finger lands: the middle of the real element, in screen points */
  const mid = (id) => { let e = $(id), x = 0, y = 0; if (!e) return [195, 420]; x = e.offsetWidth / 2; y = e.offsetHeight / 2; while (e && !e.classList.contains("ua")) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return [x, y]; };
  let TP = null;
  const S = ["A", "B", "C", "D", "E", "F"], OUT = 0.14, IN = 0.26, DRIFT = 22, KBT = 0.25;
  /* c = { on, t1 … t6, letters, ok }: t1 "+ Dodaj osobu" · t2 Nastavi (name) · t3 Nastavi (barber) · t4 Nastavi (service) · t5 Nastavi (time) · t6 "Zakaži sve"; ok = booked */
  function poseGroup(p, t, c) {
    const of = cl((t - c.on) / 0.12); st(p + "off", "opacity", (1 - of).toFixed(3));
    { const r = $(p).closest(".iph"); if (r) { sty(r.querySelector(".iph-stb"), "opacity", of.toFixed(3)); sty(r.querySelector(".iph-home"), "opacity", of.toFixed(3)); } }
    if (!TP) TP = [mid(p + "add"), mid(p + "bB"), mid(p + "bC"), mid(p + "bD"), mid(p + "bE"), mid(p + "bF")];
    const T = [c.t1, c.t2, c.t3, c.t4, c.t5];
    /* booking-flow-modal show(): the step on screen fades out drifting 22 pt the way you go (140 ms, ease-in), the next fades in from the other side (260 ms, ease-out); header, bars and the button switch with it */
    let cur = 0; T.forEach((x) => { if (t >= x + OUT) cur++; });
    const leaving = cur < 5 && t >= T[cur] && t < T[cur] + OUT;
    S.forEach((k, i) => { const on = i === cur; st(p + k, "visibility", on ? "inherit" : "hidden"); if (!on) return;
      let o = 1, x = 0;
      if (leaving) { const u = ei((t - T[cur]) / OUT); o = 1 - u; x = -DRIFT * u; }
      else if (cur > 0) { const v = eo((t - T[cur - 1] - OUT) / IN); o = v; x = DRIFT * (1 - v); }
      st(p + k + "b", "opacity", o.toFixed(3)); st(p + k + "b", "transform", `translateX(${x.toFixed(1)}px)`); });
    /* the keyboard: up with the name step (autoFocus), down on its Nastavi (Keyboard.dismiss); Nastavi rides it */
    const kUp = eo((t - c.t1 - OUT) / KBT) * (1 - eo((t - c.t2) / KBT)), ky = 328 * (1 - kUp);
    st(p + "kb", "transform", `translateY(${ky.toFixed(1)}px)`); st(p + "kb", "visibility", kUp > 0.001 ? "inherit" : "hidden");
    st(p + "Bk", "transform", `translateY(${(306 * (1 - kUp)).toFixed(1)}px)`);   // 454 (12 over the keyboard) ↔ 760 (the usual place)
    /* the wheels at rest (own: Subota · 11:00; Ajdin: 11:40); the service drum at listed[1] */
    drum(p + "Ad", 3, 1, DR); drum(p + "Ah", 5, 0, TR); drum(p + "Ed", 1, 0, DR); drum(p + "Eh", 4, 0, TR); drum(p + "s", 2, 1, SR);
    /* the name, typed (Nastavi stays at 45 % until there is a letter) */
    const n = c.letters.filter((x) => t >= x).length, nm = "Ajdin".slice(0, n), e = $(p + "nm"); if (e.textContent !== nm) e.textContent = nm;
    st(p + "cr", "opacity", Math.floor((t - c.t1) * 2.2) % 2 ? "1" : "0.15"); st(p + "bB", "opacity", n ? "1" : "0.45");
    /* the finger: down ~0.1 s before each tap; the tapped thing dims while pressed */
    const all = [c.t1, c.t2, c.t3, c.t4, c.t5, c.t6], kk = all.findIndex((x) => t > x - 0.12 && t < x + 0.08), d = $(p + "dot");
    sty(d, "opacity", kk >= 0 ? "1" : "0"); if (kk >= 0) sty(d, "transform", `translate(${TP[kk][0].toFixed(1)}px,${TP[kk][1].toFixed(1)}px)`);
    ["add", "bA", "bC", "bD", "bE", "bF"].forEach((id, i) => { if (i === 1) return; const x = all[i === 0 ? 0 : i]; st(p + id, "opacity", t > x - 0.04 && t < x + 0.12 ? "0.6" : "1"); });
    /* booked: the steps fade away (200 ms, ease-out) as the confirmed screen builds itself (RISE: FadeInDown 380 ms from 25 pt up, delays 160 / 240 / 340 / 390 / 440 ms) */
    const fl = t >= c.ok ? 1 - eo((t - c.ok) / 0.12) : 1; st(p + "flow", "opacity", fl.toFixed(3)); st(p + "flow", "visibility", fl > 0.001 ? "inherit" : "hidden");
    st(p + "G", "visibility", t >= c.ok ? "inherit" : "hidden");
    /* v4: no empty screen between steps — the items start at once and stagger fast (0 / 40 / 80 / 120 / 160 ms, 300 ms each) */
    [[1, 0], [2, 0.04], [3, 0.08], [4, 0.12], [5, 0.16]].forEach(([i, dl]) => { const u = eo((t - c.ok - dl) / 0.3); st(`${p}G${i}`, "opacity", u.toFixed(3)); st(`${p}G${i}`, "transform", `translateY(${(-25 * (1 - u)).toFixed(1)}px)`); });
  }
  window.AppS = { css, group: (p) => groupHtml(p), poseGroup };
})();
