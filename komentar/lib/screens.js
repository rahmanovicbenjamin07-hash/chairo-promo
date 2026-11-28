/* The app screens (real copy from bsaas-app: dizajn 01–06, 10, 14; stalni 08; d-termin 04; send-push copy)
   and the 3D phone: an iPhone frame with real thickness (stacked edge layers), a back with the Chairo
   chair, and a float layer for things that lift out of the screen. */
(function () {
  const CHAIR = [
    "M337 462V362C337 342.109 344.902 323.032 358.967 308.967C373.032 294.902 392.109 287 412 287H612C631.891 287 650.968 294.902 665.033 308.967C679.098 323.032 687 342.109 687 362V462",
    "M612 587V537C612 522.166 616.399 507.666 624.64 495.332C632.881 482.999 644.594 473.386 658.299 467.709C672.003 462.032 687.083 460.547 701.632 463.441C716.18 466.335 729.544 473.478 740.033 483.967C750.522 494.456 757.665 507.82 760.559 522.368C763.453 536.917 761.968 551.997 756.291 565.701C750.614 579.406 741.001 591.119 728.668 599.36C716.334 607.601 701.834 612 687 612V687H337V612C322.166 612 307.666 607.601 295.332 599.36C282.999 591.119 273.386 579.406 267.709 565.701C262.032 551.997 260.547 536.917 263.441 522.368C266.335 507.82 273.478 494.456 283.967 483.967C294.456 473.478 307.82 466.335 322.368 463.441C336.917 460.547 351.997 462.032 365.701 467.709C379.406 473.386 391.119 482.999 399.36 495.332C407.601 507.666 412 522.166 412 537V587",
    "M412 512H612", "M387 687V737", "M637 687V737",
  ];
  const chair = (size, color, sw, cls) => `<svg ${cls ? `class="${cls}"` : ""} width="${size}" height="${size * 0.893}" viewBox="232 262 560 500" fill="none" stroke="${color}" stroke-width="${sw || 45}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CHAIR.map((d) => `<path d="${d}"/>`).join("")}</svg>`;
  const av = (l, col, s) => `<span class="av" style="width:${s}px;height:${s}px;background:${col};font-size:${Math.round(s * 0.42)}px">${l}</span>`;
  const I = {
    back: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F2EFE6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`,
    bell: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#F2EFE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
    check: (c, s) => `<svg width="${s || 20}" height="${s || 20}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
    rep: (c, s) => `<svg width="${s || 13}" height="${s || 13}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`,
    home: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F2EFE6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>`,
    cal: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F2EFE6" stroke-width="2.2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,
    chart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F2EFE6" stroke-width="2.4" stroke-linecap="round"><path d="M5 20V10M12 20V4M19 20v-7"/></svg>`,
    user: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F2EFE6" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>`,
    clock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F2EFE6" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    plus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F2EFE6" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    arrow: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F2EFE6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
    torch: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F2EFE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2h8v5l-2 3v12h-4V10L8 7z"/></svg>`,
    cam: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F2EFE6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  };
  const brko = (s) => `<span style="width:${s}px;height:${s}px;border-radius:50%;background:#1F5D4B;display:flex;align-items:center;justify-content:center;flex:none"><svg width="${s * 0.62}" height="${s * 0.3}" viewBox="0 0 40 18" aria-hidden="true"><path d="M20 6c-3-5-9-5-12-2-3 3-6 3-8 1 1 6 7 9 12 7 4-1 6-3 8-6 2 3 4 5 8 6 5 2 11-1 12-7-2 2-5 2-8-1-3-3-9-3-12 2z" fill="#F2EFE6"/></svg></span>`;
  const top = (step) => `<div class="abs ic40" style="left:18px;top:56px">${I.back}</div><div class="abs dim t" style="right:20px;top:66px;font-size:13px;font-weight:600">${step}/3</div>
    <div class="prog" style="top:110px">${[1, 2, 3].map((i) => `<i class="${i <= step ? "on" : ""}"></i>`).join("")}</div>`;
  const nav = (on, label, icon) => `<div class="nav">${["home", "cal", "chart", "user"].map((k) => (k === on ? `<i class="on">${I[icon || k]}${label}</i>` : `<i>${I[k]}</i>`)).join("")}</div>`;

  /* ---------- the client books (Dino, 00:14) ---------- */
  const b1 = `<div class="pg" id="b1">${top(1)}
    <div class="abs ttl" style="left:18px;top:136px">Kod koga ćeš?</div>
    <div class="abs bcard side" style="left:-66px;top:228px;width:130px;height:188px;background:linear-gradient(160deg,#8C7B9E,#3F3352)"><span class="mono" style="font-size:60px">A</span></div>
    <div class="abs bcard side" style="left:326px;top:228px;width:130px;height:188px;background:linear-gradient(160deg,#7FA39A,#355A52)"><span class="mono" style="font-size:60px">L</span></div>
    <div class="abs bcard" id="b1card" style="left:107px;top:208px;width:176px;height:228px;background:linear-gradient(160deg,#D9A877 0%,#9C6B45 55%,#5E3E27 100%)"><span class="mono">K</span></div>
    <div class="abs ctr" style="top:452px;font-size:25px;font-weight:700;letter-spacing:-.5px">Kenan</div>
    <div class="abs ctr dim" style="top:486px;font-size:13px">Fade, brada · tvoj barber</div>
    <div class="abs ctr" style="top:514px"><span class="pill2">slobodan danas od 15:30</span></div>
    <div class="abs ctr" style="top:556px;display:flex;justify-content:center;gap:6px"><i style="width:6px;height:6px;border-radius:3px;background:rgba(255,255,255,.3)"></i><i style="width:18px;height:6px;border-radius:3px;background:#F2EFE6"></i><i style="width:6px;height:6px;border-radius:3px;background:rgba(255,255,255,.3)"></i></div>
    <div class="btn">Nastavi</div></div>`;
  const b2 = `<div class="pg" id="b2">${top(2)}
    <div class="abs ttl" style="left:18px;top:136px">Kod <span class="u">Kenana</span><br>hoću…</div>
    <div class="abs r" style="left:18px;top:226px;gap:8px"><span class="chip">Tvoje</span><span class="chip on">Šišanje&nbsp;<span style="opacity:.5">6</span></span><span class="chip">Brada</span><span class="chip">Paketi</span></div>
    <div class="abs" style="left:34px;top:300px;font-size:21px;font-weight:700;opacity:.28">Fade</div>
    <div class="abs card" id="b2sel" style="left:18px;right:18px;top:334px;height:92px">
      <div class="abs" style="left:18px;top:18px;font-size:25px;font-weight:700;letter-spacing:-.6px">Fade + brada</div>
      <div class="abs t" style="right:18px;top:20px;font-size:23px;font-weight:700">20 KM</div>
      <div class="abs dim" style="left:18px;top:58px;font-size:12.5px">45 min · tvoje uobičajeno</div></div>
    <div class="abs" style="left:34px;top:442px;font-size:21px;font-weight:700;opacity:.28">Skin fade</div>
    <div class="abs" style="left:34px;top:480px;font-size:16px;font-weight:700;opacity:.14">Klasično</div>
    <div class="abs ctr" style="top:548px"><span class="pill2" style="height:36px;padding:0 16px;font-size:14px;color:#F2EFE6">Traži uslugu</span></div>
    <div class="btn">Nastavi</div></div>`;
  const b3 = `<div class="pg" id="b3">${top(3)}
    <div class="abs ttl" style="left:18px;top:136px">Kod <span class="u">Kenana</span>,<br><span class="u">fade + brada</span>,<br>u petak u <span class="u">17:30</span></div>
    <div class="abs t" style="right:34px;top:292px;font-size:30px;font-weight:700;opacity:.18">16:30</div>
    <div class="abs" style="left:34px;top:350px;font-size:13px;font-weight:600;opacity:.3">Čet 3.</div>
    <div class="abs t" style="right:34px;top:336px;font-size:38px;font-weight:700;opacity:.34">17:00</div>
    <div class="abs card" id="b3sel" style="left:18px;right:18px;top:392px;height:88px;background:rgba(255,255,255,.1)">
      <div class="abs" style="left:20px;top:30px;font-size:21px;font-weight:700">Pet 4.</div>
      <div class="abs t" style="right:18px;top:8px;font-size:56px;font-weight:700;letter-spacing:-2px">17:30</div></div>
    <div class="abs" style="left:34px;top:506px;font-size:13px;font-weight:600;opacity:.3">Sub 5.</div>
    <div class="abs t" style="right:34px;top:494px;font-size:38px;font-weight:700;opacity:.34">18:00</div>
    <div class="abs t" style="right:34px;top:546px;font-size:30px;font-weight:700;opacity:.18">18:30</div>
    <div class="abs ctr" style="top:612px"><span class="pill2" style="height:36px;padding:0 16px;font-size:14px;color:#F2EFE6">Drugi datum</span></div>
    <div class="abs ctr dim" style="top:660px;font-size:12px">17:30 – 18:15 · samo slobodna vremena</div>
    <div class="btn">Zakaži · 20 KM</div></div>`;
  const done = `<div class="pg" id="done">
    <div class="abs" id="done-ck" style="left:18px;top:100px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center">${I.check("#F2EFE6", 24)}</div>
    <div class="abs dim" style="left:18px;top:168px;font-size:13px;font-weight:600">Zakazano</div>
    <div class="abs" style="left:18px;top:190px;font-size:33px;font-weight:600;letter-spacing:-.9px;line-height:1.22">Vidimo se<br>u <span class="u">petak</span> u <span class="u">17:30</span>.</div>
    <div class="abs card" style="left:18px;right:18px;top:296px;padding:6px 0">
      <div class="r" style="padding:10px 16px 12px">${av("K", "#C89B6D", 40)}<div style="flex:1"><div style="font-size:16px;font-weight:700">Kenan</div><div class="dim" style="font-size:12px">Fade + brada · 45 min</div></div><b class="t" style="font-size:17px">20 KM</b></div>
      <div class="ln"><span class="dim">Dan</span><b>Petak, 4. decembar</b></div>
      <div class="ln"><span class="dim">Vrijeme</span><b class="t">17:30 – 18:15</b></div>
      <div class="ln"><span class="dim">Plaćanje</span><b>u salonu</b></div>
      <div class="ln"><span class="dim">Gdje</span><b>Ferhadija 12</b></div></div>
    <div class="abs ctr" style="top:650px;font-size:15px;font-weight:600;opacity:.85">Dodaj u kalendar</div>
    <div class="btn">Gotovo</div></div>`;

  /* ---------- Danas (Kenan, Friday 4 December, 08:02) ---------- */
  const DROWS = [
    ["09:00", "Haris", "Fade · do 09:30", "15 KM", "#E8C46A", "H"],
    ["10:00", "Emir", "Samo brada · do 10:20", "10 KM", "#E39A6E", "E"],
    ["11:30", "Pauza", "ručak", "", null, "clock"],
    ["13:00", "Mirza", "Fade + brada · do 13:45", "20 KM", "#B9A8D6", "M"],
    ["15:00", "Slobodno · 60 min", "", "", "free"],
    ["16:00", "Adnan", "Fade · do 16:30", "15 KM", "#8FB3E0", "A"],
    ["17:30", "Dino", "Fade + brada · do 18:15", "20 KM", "#9FC2B8", "D", true],
  ];
  const drow = ([tm, nm, sv, pr, col, l, novo], i) => {
    if (col === "free") return `<div class="drow" id="dr${i}" style="top:${4 + i * 52}px"><span class="tm t dim">${tm}</span>
      <span style="flex:1;height:36px;border-radius:12px;border:1.5px dashed rgba(255,255,255,.2);display:flex;align-items:center;padding:0 12px;font-size:13px;font-weight:600;color:rgba(242,239,230,.6)">${nm}</span>
      <span class="pill2" style="color:#F2EFE6;gap:4px">${I.plus}Zakaži</span></div>`;
    const icon = col ? av(l, col, 32) : `<span class="av" style="width:32px;height:32px;background:rgba(255,255,255,.08)">${I.clock}</span>`;
    const time = i === 5 ? `<span id="adn-a">${tm}</span><span id="adn-b" style="top:22px">18:30</span>` : `<span>${tm}</span>`;
    return `<div class="drow" id="dr${i}" style="top:${4 + i * 52}px"><span class="tm t">${time}</span>${icon}
      <div><div class="nm">${nm}${novo ? '<span class="novo" id="novo">NOVO</span>' : ""}</div><div class="sv">${sv}</div></div><span class="pr t">${pr}</span></div>`;
  };
  const danas = `<div class="pg" id="danas">
    <div class="abs r" style="left:18px;top:58px;gap:10px">${brko(30)}<b style="font-size:17px">Brko Barber</b></div>
    <div class="abs ic40" style="right:18px;top:52px;position:absolute">${I.bell}<span style="position:absolute;right:-2px;top:-3px;width:18px;height:18px;border-radius:9px;background:#F2EFE6;color:#141414;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #141414">1</span></div>
    <div class="abs dim" style="left:18px;top:106px;font-size:13px;font-weight:600">Petak, 4. decembar · 08:02</div>
    <div class="abs r" style="left:18px;top:122px;gap:12px"><b class="t" style="font-size:74px;letter-spacing:-3px;line-height:1">5</b><div style="font-size:14px;line-height:1.35;font-weight:600">termina danas<br><span class="dim">prvi u 09:00 · Haris</span></div></div>
    <div class="abs card" id="dcard" style="left:14px;right:14px;top:212px;height:372px">${DROWS.map(drow).join("")}</div>
    <div class="abs r" style="left:14px;top:598px;gap:8px"><span class="pill2" style="color:#F2EFE6;height:34px;gap:5px">${I.plus}Zakaži klijentu</span><span class="pill2" style="color:#F2EFE6;height:34px">Blokiraj vrijeme</span></div>
    <div id="sweep" class="abs" style="left:0;right:0;top:212px;height:90px;background:linear-gradient(180deg,rgba(242,239,230,0),rgba(242,239,230,.16),rgba(242,239,230,0));opacity:0"></div>
    ${nav("home", "Danas")}</div>`;

  /* ---------- Stalni termin, step 3 (Kenan makes Dino's series) ---------- */
  const stalni = `<div class="pg" id="stalni">${top(3).replace(">3/3<", ">Stalni · Dino · 3/3<")}
    <div class="abs ttl" style="left:18px;top:136px"><span class="u">Dino</span>, <span class="u">fade + brada</span>,<br>petkom u <span class="u">17:30</span></div>
    <div class="abs card" style="left:18px;right:18px;top:236px;height:84px;background:rgba(255,255,255,.1)">
      <div class="abs" style="left:20px;top:29px;font-size:21px;font-weight:700">Pet 4.</div>
      <div class="abs t" style="right:18px;top:6px;font-size:56px;font-weight:700;letter-spacing:-2px">17:30</div></div>
    <div class="abs" style="left:20px;top:350px;font-size:12px;font-weight:700;letter-spacing:.6px;opacity:.5">PONAVLJA SE</div>
    <div class="abs r" style="left:18px;top:374px;gap:8px"><span class="chip" id="ch0" style="gap:6px">${I.rep("currentColor")}Svake sedmice</span><span class="chip" id="ch1">2</span><span class="chip">3</span><span class="chip">4 sedm.</span></div>
    <div class="abs dim t" style="left:20px;top:428px;font-size:13px;height:20px;width:360px"><span class="abs" id="sl0" style="left:0;top:0">Od Pet 4. dec · 17:30 – 18:15 · svake sedmice</span><span class="abs" id="sl1" style="left:0;top:0;opacity:0;color:#F2EFE6">Od Pet 4. dec · 17:30 – 18:15 · svake 2 sedmice</span></div>
    <div class="abs card" style="left:18px;right:18px;top:470px;padding:4px 0">
      <div class="ln"><span class="dim">Klijent</span><b>Dino</b></div><div class="ln"><span class="dim">Usluga</span><b>Fade + brada · 20 KM</b></div></div>
    <div class="btn" id="sendDino">Pošalji Dinu</div></div>`;

  /* ---------- the lock screen with the reminder ---------- */
  const lock = (id, time, wall) => `<div class="pg lock" id="${id}" style="${wall ? `background:${wall}` : ""}">
    <div class="abs ctr" style="top:96px;font-size:18px;font-weight:600;opacity:.85">Petak, 4. decembar</div>
    <div class="abs ctr t" style="top:116px;font-size:98px;font-weight:700;letter-spacing:-3px;line-height:1.1">${time}</div>
    <div class="lk" style="left:46px">${I.torch}</div><div class="lk" style="right:46px">${I.cam}</div></div>`;
  const notif = (id, title, body) => `<div class="nb" id="${id}"><span class="ic">${chair(28, "#F2EFE6", 52)}</span><div class="tt"><div class="top"><span>CHAIRO</span><span>sada</span></div><div class="t1">${title}</div><div class="t2">${body}</div></div></div>`;

  /* ---------- Analitika (Kenan, Friday evening) ---------- */
  const DAYS = ["P", "U", "S", "Č", "P", "S", "N"];
  const ana = `<div class="pg" id="ana">
    <div class="abs" style="left:18px;top:56px;font-size:30px;font-weight:700;letter-spacing:-.8px">Analitika</div>
    <div class="abs r" style="left:18px;top:104px;gap:18px;font-size:16px;font-weight:700"><span style="border-bottom:2.5px solid #F2EFE6;padding-bottom:4px">Posao</span><span style="opacity:.45;padding-bottom:4px">Tim</span><span style="opacity:.45;padding-bottom:4px">Klijenti</span></div>
    <div class="seg4" style="top:146px"><span>Dan</span><span class="on">Sedmica</span><span>Mjesec</span><span>Godina</span></div>
    <div class="abs dim" style="left:18px;top:200px;font-size:12.5px;font-weight:600">30. nov – 6. dec</div>
    <div class="abs" style="left:18px;top:216px;font-size:24px;font-weight:700;letter-spacing:-.6px">Ova sedmica</div>
    <div class="abs card" style="left:14px;right:14px;top:262px;height:240px">
      <div class="abs" style="left:16px;top:16px;font-size:11px;font-weight:800;letter-spacing:.8px;opacity:.55">ZARADA</div>
      <div class="abs r" style="left:16px;top:32px;gap:10px"><b class="t" id="earn" style="font-size:44px;letter-spacing:-1.6px">0 KM</b><span style="height:22px;padding:0 8px;border-radius:11px;background:rgba(142,230,161,.16);color:#8EE6A1;font-size:11.5px;font-weight:800;display:flex;align-items:center">↑ 15%</span></div>
      <div class="abs dim" style="left:16px;top:88px;font-size:12px">+ 393 KM zakazano do nedjelje</div>
      <div class="abs" style="left:16px;right:16px;top:208px;height:1px;background:rgba(255,255,255,.12)"></div>
      ${DAYS.map((d, i) => `<div class="abs t" style="left:${20 + i * 46}px;width:30px;text-align:center;top:214px;font-size:11px;font-weight:700;opacity:${i === 4 ? 1 : 0.5}">${d}</div>`).join("")}</div>
    <div class="abs r" style="left:14px;right:14px;top:514px;gap:10px">
      <div class="card" style="flex:1;height:96px;padding:14px 16px"><div style="font-size:11px;font-weight:800;letter-spacing:.8px;opacity:.55">TERMINI</div><b class="t" style="font-size:30px">39</b><div class="dim" style="font-size:11.5px">16 gotovo · 23 dolazi</div></div>
      <div class="card" style="flex:1;height:96px;padding:14px 16px"><div style="font-size:11px;font-weight:800;letter-spacing:.8px;opacity:.55">POPUNJENO</div><b class="t" style="font-size:30px">78%</b><div class="dim" style="font-size:11.5px">39 od 50 termina</div></div></div>
    ${nav("chart", "Analitika")}</div>`;

  const splash = `<div class="pg" id="splash" style="background:#141414">
    <div class="abs ctr" style="top:300px;display:flex;justify-content:center">${chair(150, "#F2EFE6", 45, "splash-chair")}</div>
    <div class="abs ctr" id="splash-word" style="top:460px;font-size:44px;font-weight:800;letter-spacing:-1.6px;opacity:0">Chairo</div></div>`;
  const off = `<div class="pg" id="off" style="background:#000"></div>`;

  /* ---------- the 3D phone ---------- */
  function phone3d(id, host, opts) {
    const o = Object.assign({ battery: 80, glow: "#9FB4FF" }, opts);
    const wrap = document.createElement("div"); wrap.className = "p3"; wrap.id = id;
    const pin = document.createElement("div"); pin.className = "pin"; pin.id = `${id}-pin`;
    pin.style.transform = "scale3d(1.38,1.38,1.38)";
    wrap.appendChild(pin); host.appendChild(wrap);
    const DEPTH = 36, N = 18;
    let edges = `<div class="glow" id="${id}-glow" style="background:${o.glow};transform:translateZ(-220px)"></div>`;
    for (let k = 1; k <= N; k++) {
      const z = -k * (DEPTH / N), p = k / N, li = Math.round(70 + 60 * Math.sin(Math.PI * p)); // brighter in the middle of the band
      edges += `<div class="edge" style="transform:translateZ(${z.toFixed(2)}px);background:linear-gradient(90deg,rgb(${li - 30},${li - 30},${li - 26}),rgb(${li + 40},${li + 40},${li + 44}) 18%,rgb(${li - 20},${li - 20},${li - 16}) 50%,rgb(${li + 30},${li + 30},${li + 34}) 82%,rgb(${li - 30},${li - 30},${li - 26}))"></div>`;
    }
    edges += `<div class="back" style="transform:translateZ(${-DEPTH - 0.5}px) rotateY(180deg)">
      <div style="position:absolute;left:26px;top:26px;width:170px;height:170px;border-radius:44px;background:linear-gradient(150deg,#2C2C30,#18181A);box-shadow:inset 0 0 0 2px rgba(255,255,255,.08),0 6px 14px rgba(0,0,0,.4)">
        ${[[18, 18], [18, 92], [92, 55]].map(([x, y]) => `<span style="position:absolute;left:${x}px;top:${y}px;width:62px;height:62px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#2a3a55 0,#0b0f18 45%,#000 62%);box-shadow:0 0 0 5px #3a3a3e,0 0 0 7px #121214"></span>`).join("")}
        <span style="position:absolute;left:120px;top:24px;width:20px;height:20px;border-radius:50%;background:#E8E2C8;opacity:.75"></span></div>
      <div style="position:absolute;left:0;right:0;top:380px;display:flex;justify-content:center;opacity:.5">${chair(120, "#C9C4B8", 40)}</div></div>`;
    pin.innerHTML = edges;
    const ph = IPhone.create(pin, { id: `${id}ph`, time: "", battery: o.battery });
    ph.home.style.display = "none";
    const fl = document.createElement("div"); fl.className = "fl"; fl.id = `${id}-fl`; pin.appendChild(fl);
    return { id, wrap, pin, ph, fl };
  }

  window.Screens = { b1, b2, b3, done, danas, stalni, lock, notif, ana, splash, off, phone3d, chair, av, I, DROWS };
})();
