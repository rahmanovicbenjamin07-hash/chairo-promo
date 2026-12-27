/* lib/app-screens.js: the four phones of "Kod zubara", 1:1 ports of the app's own components on its 390 × 844 pt canvas, Inter from the app.
   Base: kolika-je-plata's time step + confirmed screen; everything read again 2026-12-27 in bsaas-app main ae53daf: share-shop-modal, header, card, button, booking-flow-modal
   (renderTime, renderWaitlist, dayParts, dayRowLabel, cta), day-time-wheels, drum-wheel, marked-title, booking-summary-card, lib/time.ts, lib/bookings.ts countdownLabel, i18n/locales/bs.
   Story day Wed 13.1.2027 (status bar 10:40). Kenan's Fade 20 KM / 40 min, no price rule. Never add anything the app doesn't draw.
     AppS.html(id, "share")                                      Kenan: "Podijeli salon", static
     AppS.html(id, "book")                                       the dentist: Friday full → Saturday 10:00 → booked
     AppS.html(id, "done", { date: "2027-01-18", time: "17:00" })   the confirmed screen alone (the nurse, the man)
     AppS.pose(id, t, c)     book: the film's cues c = { full, roll, sat, ten, tap, ok } · done: { ok } = it builds itself from ok on (0.1 s before a straight cut, so the first frame isn't empty); {} = finished · share: nothing moves
     c.dot === false hides the finger's touch dot (a film device, not app UI; the app's buttons have no pressed look). */
(function () {
  const INK = "#F2EFE6", I2 = "rgba(242,239,230,.6)", I3 = "rgba(242,239,230,.5)", CV = "#141414", AC = "#515151", FILL = "rgba(255,255,255,.08)", FS = "rgba(255,255,255,.12)", CARD = "rgba(255,255,255,.09)", HL = "rgba(255,255,255,.08)";
  const css = ["Regular:400", "Medium:500", "SemiBold:600", "Bold:700", "ExtraBold:800"].map((f) => { const [n, w] = f.split(":"); return `@font-face{font-family:ChInter;font-weight:${w};src:url(assets/fonts/app/Inter-${n}.ttf)}`; }).join("") + `
  .ua{position:absolute;left:0;top:0;width:390px;height:844px;overflow:hidden;font-family:ChInter,sans-serif;color:${INK};-webkit-font-smoothing:antialiased;line-height:1.21;background:linear-gradient(${CV},#0B0B0B)}
  .ua *{box-sizing:border-box}.ua .a{position:absolute}.ua .r{display:flex;align-items:center}.ua .f1{flex:1;min-width:0}.ua .n{white-space:nowrap}.ua .tn{font-variant-numeric:tabular-nums}
  .ua .scr{position:absolute;inset:0;padding:71px 18px 34px;display:flex;flex-direction:column}
  .ua .hd{display:flex;align-items:center;justify-content:space-between;height:42px;flex:none}
  .ua .nd{width:40px;height:40px;border-radius:50%;background:${FS};display:flex;align-items:center;justify-content:center}
  .ua .cnt{font-weight:600;font-size:13px;opacity:.55}
  .ua .bars{margin-top:14px;display:flex;gap:6px;flex:none}.ua .bars i{flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.18)}.ua .bars i.on{background:${INK}}
  .ua .bd{flex:1;min-height:0;display:flex;flex-direction:column}
  .ua .ti{margin-top:14px;flex:none}.ua .ml{position:relative;z-index:0;display:flex;flex-wrap:wrap;white-space:pre;font-weight:600;font-size:28px;line-height:36px;letter-spacing:-.7px}
  .ua .ml b{position:relative;font-weight:600}.ua .ml b::before{content:"";position:absolute;left:0;right:0;bottom:3px;height:5px;background:${AC};z-index:-1}
  .ua .sw{position:relative}.ua .sw u{position:absolute;left:-7px;right:-7px;top:2px;bottom:1px;border-radius:9px;background:#fff;transform-origin:left center;transform:scaleX(0);z-index:0;text-decoration:none}.ua .sw em{position:relative;z-index:1;font-style:normal;display:flex}
  .ua .big .ml{font-size:32px;line-height:42px}
  .ua .bt{height:50px;border-radius:25px;background:${AC};color:#fff;font-weight:600;font-size:17px;letter-spacing:-.2px;display:flex;align-items:center;justify-content:center;gap:8px;flex:none;white-space:nowrap}
  .ua .bt.s{background:${FILL};color:${INK}}
  .ua .ch{display:inline-flex;align-items:center;gap:6px;border-radius:99px;background:${FILL};padding:8px 13px;font-weight:700;font-size:13px;white-space:nowrap}
  .ua .cap{font-size:12px;line-height:16px;color:${I2}}
  .ua .rw{position:absolute;left:0;right:0;display:flex;flex-direction:column;justify-content:center;font-weight:700;white-space:nowrap}
  .ua .hl{position:relative;display:inline-block}.ua .hl u{position:absolute;left:-2px;right:-4px;top:-2px;bottom:-2px;border-radius:6px;background:#fff;transform-origin:left center;transform:scaleX(0);text-decoration:none}.ua .hl em{position:relative;font-style:normal}
  .ua .mid{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
  .ua .bt.d{height:56px;border-radius:28px;font-weight:700;flex:1}
  .ua .cd{border-radius:22px;background:${CARD};box-shadow:inset 0 0 0 1px ${HL};padding:16px;flex:none}
  .ua .cg{font-weight:700;font-size:12px;letter-spacing:.7px;text-transform:uppercase;color:${I3}}
  .ua .dot{position:absolute;left:-23px;top:-23px;width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.42);border:2px solid rgba(255,255,255,.8);box-shadow:0 0 0 2.5px rgba(20,20,20,.45);opacity:0;z-index:30}`;

  /* the app's icon files, path for path (icons/*.tsx) */
  const st24 = (d, s, c = INK) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none">${d}</svg>`;
  const I = {
    back: st24('<path d="M19 12H5M11 6L5 12L11 18"/>', 18),
    cal: (s, c = INK) => st24('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10H20.5M8 3V7M16 3V7"/>', s, c),
    pencil: st24('<path d="M15.5 5.5L18.5 8.5M4.5 19.5L5.3 15.9L16.2 5C17 4.2 18.3 4.2 19 5C19.8 5.7 19.8 7 19 7.8L8.1 18.7L4.5 19.5Z"/>', 14, I2),
    pin: st24('<path d="M12 21C7 15.5 5.5 12.5 5.5 9.8C5.5 6 8.4 3.5 12 3.5C15.6 3.5 18.5 6 18.5 9.8C18.5 12.5 17 15.5 12 21Z"/><circle cx="12" cy="9.8" r="2.2"/>', 18),
    plus: (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 10 10" fill="${c}" style="flex:none"><path d="M1.0348 6.0348C0.463294 6.0348 0 5.5715 0 5C0 4.4285 0.463295 3.9652 1.0348 3.9652H8.9652C9.53671 3.9652 10 4.4285 10 5C10 5.5715 9.53671 6.0348 8.9652 6.0348H1.0348ZM5 10C4.43368 10 3.97459 9.54091 3.97459 8.97459V1.02541C3.97459 0.459091 4.43368 0 5 0C5.56632 0 6.02541 0.459091 6.02541 1.02541V8.97459C6.02541 9.54091 5.56632 10 5 10Z"/></svg>`,
    check: (s, c = "#fff") => `<svg width="${s}" height="${s}" viewBox="0 0 12 12" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.25L4.8 8.5L9.5 3.5"/></svg>`,
    bell: st24('<path d="M6 16.5V11a6 6 0 0 1 12 0V16.5L19.5 18H4.5ZM10 21H14"/>', 15),
    copy: st24('<rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 5.5v-.5a2 2 0 0 0-2-2H6a2.5 2.5 0 0 0-2.5 2.5v7.5a2 2 0 0 0 2 2h.5"/>', 16),
    share: st24('<path d="M12 14.5V3.5M7.5 8 12 3.5 16.5 8"/><path d="M8 11H6.5A2.5 2.5 0 0 0 4 13.5v5A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5v-5a2.5 2.5 0 0 0-2.5-2.5H16"/>', 16, "#fff"),
    spin: (id, s, c) => `<svg id="${id}" width="${s}" height="${s}" style="display:block"><circle cx="${s / 2}" cy="${s / 2}" r="${s * 0.45}" fill="none" stroke="${c}" stroke-width="${s * 0.1}" stroke-linecap="round" stroke-dasharray="${(s * 0.675 * Math.PI).toFixed(2)} ${(s * 0.225 * Math.PI).toFixed(2)}"/></svg>`,   // spinner.tsx
  };
  const face = (id, s) => `<div style="width:${s}px;height:${s}px;border-radius:50%;overflow:hidden;background:linear-gradient(150deg,#E9DCC0,#C9B99A);flex:none"><svg viewBox="10 22 140 140" style="display:block;width:100%;height:100%">${P2.svg(id, window.CAST.LOOK.kenan)}</svg></div>`;

  /* ---- lib/time.ts + the flow's dayRowLabel / dayParts / countdownLabel, for days 2 to 6 ahead (all this film has) ---- */
  const TODAY = "2027-01-13", DUR = 40, D = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); }, ahead = (k) => Math.round((D(k) - D(TODAY)) / 864e5);
  const LONG = ["Nedjelja", "Ponedjeljak", "Utorak", "Srijeda", "Četvrtak", "Petak", "Subota"], ACC = ["nedjelju", "ponedjeljak", "utorak", "srijedu", "četvrtak", "petak", "subotu"], MON = ["januar", "februar"], MSH = ["Jan", "Feb"];
  const dm = (k) => `${D(k).getDate()}. ${MON[D(k).getMonth()]}`, long = (k) => `${LONG[D(k).getDay()]}, ${dm(k)}`, rowLabel = (k) => ["Danas", "Sutra"][ahead(k)] ?? LONG[D(k).getDay()];
  const min = (h) => { const [a, b] = h.split(":").map(Number); return a * 60 + b; }, hm = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`, range = (h) => `${h} – ${hm(min(h) + DUR)}`;
  const when = (k, h) => [["u "], [ACC[D(k).getDay()], 1], ...(h ? [[" "], ["u "], [h, 1]] : [])];   // marked-title's words: [text, marked, what sticks to it]

  /* ---- shared pieces ---- */
  const word = ([a, m, x = ""], i, o) => `<span${o ? ` style="opacity:0"` : ""}>${m ? `<b>${a}</b>${x}` : a + x}</span>`, line = (ws, o) => ws.map((w, i) => word(w, i, o)).join("");
  const title = (lines) => `<div class="ti">${lines.map((l) => `<div class="ml">${l}</div>`).join("")}</div>`;   // marked-title (28/36, the bar 5 px, 3 px up)

  /* ---- day-time-wheels + drum-wheel: 5 rows tall, the band 104 ---- */
  const TR = 62, DR = 50, TD = TR * 5;
  /* no label needs shrinkToFit: "Ponedjeljak" is 114 pt wide in a 126 pt drum (tools/phone-snap.cjs measures it) */
  const dayRows = (id, L) => L.map(([a, b], i) => `<div class="rw" id="${id}${i}" style="top:${(TD - DR) / 2 + i * DR}px;height:${DR}px"><div class="l" style="font-size:22px;line-height:24px;letter-spacing:-.045em;transform-origin:left center">${a}</div><div class="tn" style="font-weight:400;font-size:14px;line-height:18px;color:${I2}">${b}</div></div>`).join("");
  const timeRows = (id, L) => L.map((h, i) => `<div class="rw tn" id="${id}${i}" style="top:${(TD - TR) / 2 + i * TR}px;height:${TR}px;text-align:right"><div class="l" style="font-size:62px;line-height:62px;letter-spacing:-2.79px;transform-origin:right center">${h}</div></div>`).join("");
  const FULL = "2027-01-15", SAT = "2027-01-16", AT = "10:00";
  /* the wheel lists the days with a free time and the full ones (he works, nothing free); Sunday the shop is closed */
  const DAYS = ["13", "14", "15", "16", "18", "19", "20", "21", "22", "23"].map((d) => "2027-01-" + d), FI = DAYS.indexOf(FULL);
  /* Saturday's free starts (quarter hours, or right after a booking); the app rests on the first one by itself */
  const TIMES = [AT, "11:45", "13:15", "14:20"];
  const wheels = (p) => `<div style="position:relative;height:${TD}px;flex:none"><div class="a" style="left:-4px;right:-4px;top:${(TD - 104) / 2}px;height:104px;border-radius:30px;background:${CARD};box-shadow:inset 0 0 0 1px ${HL}"></div>
      <div style="position:absolute;inset:0 16px 0 14px;display:flex;gap:8px"><div style="flex:2 0 0;position:relative;overflow:hidden">${dayRows(p + "d", DAYS.map((k) => [rowLabel(k), dm(k)]))}</div>
      <div style="flex:3 0 0;max-width:200px;position:relative;overflow:hidden"><div class="mid" id="${p}no"><div class="cap">Nema slobodnih termina ovaj dan.</div></div><div class="mid" id="${p}ld">${I.spin(p + "sp", 24, INK)}</div><div id="${p}ts" class="a" style="inset:0">${timeRows(p + "h", TIMES)}</div></div></div></div>`;
  const step = (p) => `<div class="scr" id="${p}A"><div class="hd"><div class="nd">${I.back}</div><div class="cnt tn">3/3</div></div><div class="bars"><i class="on"></i><i class="on"></i><i class="on"></i></div><div class="bd">
      ${title([line([["Kenan", 1], [" "], ["mi "], ["radi"]]), line([["fade", 1, ","]]), `<span class="sw" id="${p}sw"><u id="${p}swu"></u><em id="${p}wh"></em></span>`])}
      <div style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;padding-bottom:8px">${wheels(p)}
        <div style="margin-top:16px;min-height:132px;flex:none;display:flex;flex-direction:column;align-items:center"><div class="ch">${I.cal(15)}Drugi datum</div>
          <div class="tn n" id="${p}sum" style="margin-top:12px;font-weight:600;font-size:15px;height:18px"></div>
          <div id="${p}wl" style="margin-top:10px;display:flex;flex-direction:column;align-items:center"><div class="r" style="height:34px"><div class="ch" id="${p}wb">${I.bell}Obavijesti me ako se oslobodi</div></div><div class="n" style="margin-top:6px;font-size:12px;color:${I2}">Javit ćemo ti ako se ovaj dan nešto oslobodi.</div></div></div></div></div>
      <div style="flex:none"><div class="r n" id="${p}lk" style="justify-content:center;gap:22px;margin-bottom:8px;font-weight:600;font-size:14px;color:${I2}"><div class="r" id="${p}ao" style="gap:8px;padding:10px 0">${I.plus(12, I2)}Dodaj osobu</div><div class="r" style="gap:8px;padding:10px 0">${I.pencil}Dodaj napomenu za salon</div></div>
        <div class="bt" id="${p}bA"><span id="${p}bl"></span><span id="${p}bs">${I.spin(p + "bp", 20, "#fff")}</span></div></div></div>`;
  /* the confirmed screen + booking-summary-card */
  const row = (l, v, act = "") => `<div class="r" style="margin-top:14px;border-top:1px solid ${HL};padding-top:12px;gap:12px"><div class="f1"><div style="font-size:12px;color:${I2}">${l}</div><div style="font-weight:500;font-size:14px">${v}</div></div>${act}</div>`;
  const done = (p, k, h) => `<div class="scr" id="${p}G" style="background:linear-gradient(${CV},#0B0B0B)"><div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:12px;padding-top:34px;overflow:hidden">
      <div style="display:flex;gap:14px;align-items:flex-start;flex:none"><div id="${p}G1" style="width:52px;height:52px;border-radius:50%;background:${AC};display:flex;align-items:center;justify-content:center;flex:none">${I.check(24)}</div>
        <div class="f1 big" id="${p}G2"><div style="font-size:15px;color:${I2}">Zakazano</div><div class="ml">Vidimo se</div><div class="ml">${line(when(k, h).map((w, i, a) => (i === a.length - 1 ? [...w, "."] : w)))}</div></div></div>
      <div id="${p}G3" style="border-radius:26px;background:${CARD};box-shadow:inset 0 0 0 1px ${HL};padding:16px 18px;flex:none">
        <div class="r" style="gap:14px"><div style="width:52px;border-radius:12px;background:${FILL};padding:7px 0;text-align:center;flex:none"><div class="tn" style="font-weight:800;font-size:18px;line-height:20px">${D(k).getDate()}</div><div style="font-weight:700;font-size:10px;color:${I2};text-transform:uppercase">${MSH[D(k).getMonth()]}</div></div>
          <div class="f1"><div class="tn" style="font-weight:700;font-size:24px;line-height:28px;letter-spacing:-.6px">${range(h)}</div><div id="${p}cd" style="margin-top:2px;font-size:14px;color:${I2}">${long(k)} · za ${ahead(k)} dana</div></div></div>
        <div class="r" style="margin-top:16px;border-top:1px solid ${HL};padding-top:14px;gap:12px">${face(p + "gf", 40)}<div class="f1"><div style="font-weight:600;font-size:15px">Kenan</div><div style="font-size:13px;color:${I2}">Fade · ${DUR} min</div></div><div class="tn" style="font-weight:700;font-size:16px">20 KM</div></div>
        ${row("Plaćanje", "U salonu")}${row("Gdje", "Ferhadija 12, Sarajevo", `<div class="ch">${I.pin}Upute</div>`)}</div></div>
      <div id="${p}G4" style="flex:none"><div class="bt s" style="margin-bottom:10px">${I.cal(17)}Dodaj u kalendar</div><div class="bt">Gotovo</div></div></div>`;

  /* ---- share-shop-modal.tsx, the owner's view, not scrolled: title, code and the whole QR card fit on the screen ----
     The QR: "https://chairo.app", version 2, level M, mask 6, made with the app's own library (qrcode 1.5.4 under react-native-qrcode-svg), one row per word, base 36.
     (The app's own code holds chairo.app/join/<kod>; the film never shows an invented shop link: SPEC.md.) */
  const QR = "jvq0v a6y4h ekyu5 ejckd ekml9 a5d8h jvfy7 a9s cgfpz hxqny 73y5l az9vz 6e75 jo1si jv0bj bbvfx c5trq 2ady jv4up a77dc ekj5d el4n7 ejtlr a6l6f jvznt".split(" ").map((r) => parseInt(r, 36).toString(2).padStart(25, "0"));
  /* every run of dark modules as a rectangle, along the rows and down the columns, so no hairline shows between neighbours at any scale */
  const runs = (at, put) => QR.map((_, i) => { let d = ""; for (let a = 0; a < 25; a++) if (at(i, a) === "1") { let b = a; while (b < 25 && at(i, b) === "1") b++; d += put(i, a, b - a); a = b; } return d; }).join("");
  const qr = `<svg width="184" height="184" viewBox="0 0 25 25" style="display:block"><path fill="${CV}" d="${runs((i, a) => QR[i][a], (i, a, n) => `M${a} ${i}h${n}v1h-${n}z`)}${runs((i, a) => QR[a][i], (i, a, n) => `M${i} ${a}h1v${n}h-1z`)}"/></svg>`;
  const share = (p) => `<div class="scr" style="padding-bottom:18px"><div style="padding-bottom:12px;flex:none"><div class="hd"><div class="f1"><div class="nd">${I.back}</div></div><div style="font-weight:600;font-size:13px;color:${I2}">Profil</div><div class="f1"></div></div></div>
      <div style="flex:1;min-height:0;overflow:hidden;display:flex;flex-direction:column;gap:12px">
        <div style="flex:none"><div class="n" id="${p}ti" style="margin-top:8px;font-weight:600;font-size:28px;line-height:36px;letter-spacing:-.7px">Podijeli salon</div><div style="margin-top:8px;font-size:14px;line-height:20px;color:${I2}">Klijent skenira QR ili unese kod i odmah može zakazati kod tebe.</div></div>
        <div class="cd"><div class="cg">Kod salona</div><div class="r" style="margin-top:12px;height:60px;border-radius:14px;background:${FILL};justify-content:center;font-weight:800;font-size:24px;letter-spacing:3px">BRKO</div>
          <div class="r" style="margin-top:12px;gap:8px"><div class="bt d s">${I.copy}Kopiraj</div><div class="bt d">${I.share}Podijeli</div></div><div style="margin-top:14px;text-align:center;font-weight:700;font-size:13px;color:${I2}">Promijeni kod</div></div>
        <div class="cd" style="display:flex;flex-direction:column;align-items:center"><div id="${p}qr" style="width:212px;height:212px;border-radius:22px;background:${INK};display:flex;align-items:center;justify-content:center;flex:none">${qr}</div>
          <div class="n" style="margin-top:14px;font-weight:700;font-size:16px">QR za ogledalo i pult</div><div style="margin-top:4px;text-align:center;font-size:13px;line-height:18px;color:${I2}">Radi s kamerom telefona i u aplikaciji. Bez aplikacije vodi na preuzimanje.</div></div>
        <div class="cg" id="${p}web" style="margin:16px 4px 0;flex:none">Web zakazivanje</div></div></div>`;

  const KIND = {}, wrap = (p, x) => `<div class="ua" id="${p}">${x}</div>`;
  const html = (p, kind, o = {}) => { KIND[p] = kind; return wrap(p, kind === "share" ? share(p) : kind === "done" ? done(p, o.date, o.time) : `<div id="${p}flow" class="a" style="inset:0">${step(p)}</div>${done(p, SAT, AT)}<div class="dot" id="${p}dot"></div>`); };

  /* ================= posing: a pure function of t ================= */
  const $ = (i) => document.getElementById(i), cl = (v) => Math.max(0, Math.min(1, v)), eo = (x) => 1 - Math.pow(1 - cl(x), 3), io = (x) => ((x = cl(x)) < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) * (1 - x));
  const sty = (e, k, v) => { const q = "__" + k; if (e[q] !== v) { e.style[k] = v; e[q] = v; } }, st = (id, k, v) => sty($(id), k, v), vis = (id, on) => st(id, "visibility", on ? "inherit" : "hidden");
  const inner = (id, h) => { const e = $(id); if (e.__h !== h) { e.innerHTML = h; e.__h = h; } return e; };
  const ip = (x, v) => { x = Math.min(3, Math.max(0, x)); const i = Math.min(2, Math.floor(x)); return v[i] + (v[i + 1] - v[i]) * (x - i); };
  /* drum-wheel.tsx: AWAY [0,1,2,3] → FADE [1,.42,.16,.06], TILT [0,26,52,78]°, SQUASH [1,.9,.62,.21], pull [0,0,.14h,.7h], SHRINK [1,.8] */
  function drum(id, n, at, h) { for (let i = 0; i < n; i++) { const e = $(id + i); if (!e) continue; const o = at - i, w = Math.abs(o), sd = o > 0 ? 1 : -1; sty(e, "opacity", ip(w, [1, 0.42, 0.16, 0.06]).toFixed(3));
    sty(e, "transform", `translateY(${(-at * h + sd * ip(w, [0, 0, h * 0.14, h * 0.7])).toFixed(2)}px) perspective(500px) rotateX(${(sd * ip(w, [0, 26, 52, 78])).toFixed(2)}deg) scaleY(${ip(w, [1, 0.9, 0.62, 0.21]).toFixed(3)})`); sty(e.children[0], "transform", `scale(${(1 - 0.2 * Math.min(1, w)).toFixed(3)})`); } }
  /* the confirmed screen: the app's own order (check, title, card, buttons), each fading in from 25 pt below (FadeInDown, out-cubic), 2.4 × as fast as the app so that it is readable before the cut */
  const RISE = [[1, 0], [2, 0.034], [3, 0.075], [4, 0.117]];
  const built = (p, t, ok) => RISE.forEach(([i, dl]) => { const q = ok == null ? 1 : eo((t - ok + 1 / 30 - dl) / 0.16); st(`${p}G${i}`, "opacity", q.toFixed(3)); st(`${p}G${i}`, "transform", `translateY(${(25 * (1 - q)).toFixed(1)}px)`); });
  const spin = (id, t) => st(id, "transform", `rotate(${(((t % 0.8) + 0.8) % 0.8 * 450).toFixed(1)}deg)`);

  /* c = { full: the sweep behind "sve zauzeto" · roll → sat: the day wheel turns one day · ten: the sweep behind "u subotu u 10:00" · tap: "Zakaži" · ok: booked }
     In between exactly what the app does: the wheel reports the new day once it rests (REST), the day's times are read (LOAD: spinner, no line, the title without a time), then they stand there with the first one picked. */
  const REST = 0.05, LOAD = 0.1;
  function pose(p, t, c = {}) {
    if (KIND[p] === "share") return; if (KIND[p] === "done") return built(p, t, c.ok);
    const rep = c.sat + REST, got = rep + LOAD, S = t < rep ? 0 : t < got ? 1 : 2;   /* 0 Friday, full · 1 Saturday, its times on their way · 2 Saturday, 10:00 */
    drum(p + "d", DAYS.length, FI + io((t - c.roll) / (c.sat - c.roll)), DR); drum(p + "h", TIMES.length, 0, TR);
    vis(p + "no", S === 0); vis(p + "ld", S === 1); vis(p + "ts", S === 2); if (S === 1) spin(p + "sp", t - rep);
    /* the title types its new words in, 0.18 s each, 0.045 s apart */
    const wh = inner(p + "wh", line(when(S ? SAT : FULL, S === 2 ? AT : null), S > 0)); [...wh.children].forEach((e, i) => sty(e, "opacity", (S === 0 || i === 0 ? 1 : i === 1 ? io((t - rep) / 0.18) : io((t - got - (i - 2) * 0.045) / 0.18)).toFixed(3)));
    const u = eo((t - c.ten) / 0.22), on = u > 0.45; st(p + "swu", "transform", `scaleX(${u.toFixed(3)})`); sty(wh, "color", on ? "#141414" : INK); wh.classList.toggle("on", on);
    /* the line under the wheels, the waitlist block of a full day */
    inner(p + "sum", S === 0 ? `${long(FULL)} · <span class="hl"><u id="${p}fu"></u><em id="${p}fe">sve zauzeto</em></span>` : S === 1 ? "&nbsp;" : `${long(SAT)} · ${range(AT)}`); st(p + "sum", "color", S === 0 ? I2 : INK);
    if (S === 0) { const f = eo((t - c.full) / 0.22); st(p + "fu", "transform", `scaleX(${f.toFixed(3)})`); st(p + "fe", "color", f > 0.45 ? "#141414" : I2); }
    vis(p + "wl", S === 0); st(p + "lk", "opacity", S === 0 ? "0" : "1"); st(p + "ao", "opacity", S === 1 ? "0.4" : "1");
    /* the button: "Zakaži", dimmed, on a full day; with the price otherwise; a spinner from the tap until it is booked */
    const busy = t >= c.tap; st(p + "bA", "opacity", S === 0 ? "0.45" : "1"); inner(p + "bl", S === 0 ? "Zakaži" : "Zakaži · 20 KM"); st(p + "bl", "display", busy ? "none" : "inline"); st(p + "bs", "display", busy ? "block" : "none"); if (busy) spin(p + "bp", t - c.tap);
    /* the finger: drags the day wheel up one row; taps the button, down 0.1 s before the tap */
    const r = (t - c.roll) / (c.sat - c.roll), drag = r > -0.25 && r < 0.9, tap = t >= c.tap - 0.12 && t < c.ok; st(p + "dot", "opacity", c.dot !== false && (drag || tap) ? "1" : "0");
    st(p + "dot", "transform", tap ? "translate(195px,785px)" : `translate(140px,${(DOT - DR * io(r)).toFixed(1)}px)`);
    /* booked: the confirmed screen (opaque) covers the steps at once and builds itself */
    const b = t >= c.ok; vis(p + "G", b); vis(p + "flow", !b); if (b) built(p, t, c.ok);
  }
  const DOT = 470;   /* the picked row's lower edge, in pt from the top */
  window.AppS = { css: css + ".ua .on b::before{opacity:0}", html, pose };
})();
