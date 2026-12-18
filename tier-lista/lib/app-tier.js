/* lib/app-tier.js: Kenan's phone in "Tier lista": the owner's Ponuda screen (Salon → Ponuda → Popusti i nagrade), ported 1:1 in pt (390 × 844)
   from growth-features src/components/discounts-rewards-modal.tsx (Kartica vjernosti card: SettingRow + ToggleSwitch, StepperField "Nagrada na svaki"
   "6. posjet", Tabs "Besplatna usluga" / "% popusta", SettingRow "Koja usluga" Šišanje 15 KM, NoteLine + InfoTip), client-perk-sheet.tsx (adding: tabs
   Besplatno / % popusta, NEW_PERCENT = 20 → StepperField "Popust" 20 %), info-tip.tsx (280 pt bubble on #1c1c1c, title + text 14/20, dim rgba(0,0,0,.35)),
   copy from src/i18n/locales/bs/rewards.ts; checked against docs/marketing/screens/03-03-owner-kartica-vjernosti-posebni-klijenti.png and
   04-04-owner-posebna-cijena-dino-20.png. Sheet + list styles as platio-na-maturi/lib/app-posebni.js (approved). Never restyle for the film.
     AppT.html(p) → markup · AppT.pose(p, t, c) · AppT.at = touch points (screen pt) */
(function () {
  const I = `font-variant-numeric:tabular-nums;`, dim = "rgba(242,239,230,.6)", dim2 = "rgba(242,239,230,.5)", INK = "#f2efe6", CEN = "display:flex;align-items:center;justify-content:center;";
  const a = (x, y, w, h, st, b = "", id = "") => `<div ${id ? `id="${id}"` : ""} style="position:absolute;left:${x}px;top:${y}px;${w ? `width:${w}px;` : ""}${h ? `height:${h}px;` : ""}${st}">${b}</div>`;
  const t = (x, y, fs, fw, col, b, ex = "", id = "") => a(x, y - fs * 0.65, 0, 0, `font-size:${fs}px;line-height:${fs * 1.3}px;font-weight:${fw};color:${col};white-space:nowrap;${ex}`, b, id);
  const tr = (x, y, fs, fw, col, b, ex = "") => a(x - 300, y - fs * 0.65, 300, 0, `text-align:right;font-size:${fs}px;line-height:${fs * 1.3}px;font-weight:${fw};color:${col};white-space:nowrap;${ex}`, b);
  const tc = (cx, y, fs, fw, col, b, ex = "") => a(cx - 195, y - fs * 0.65, 390, 0, `text-align:center;font-size:${fs}px;line-height:${fs * 1.3}px;font-weight:${fw};color:${col};white-space:nowrap;${ex}`, b);
  const backB = a(18, 72, 40, 40, `border-radius:50%;background:rgba(255,255,255,.12);${CEN}`, `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M11 6L5 12L11 18" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
  const plus = `<svg width="12" height="12" viewBox="0 0 10 10" style="margin-right:8px"><path d="M1 5H9M5 1V9" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></svg>`;
  const chev = (x, y) => a(x, y - 5, 0, 0, "", `<svg width="7" height="11" viewBox="0 0 7 11" fill="none" style="display:block"><path d="M1 1L5.5 5.5L1 10" stroke="${INK}" stroke-opacity=".5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
  const infoI = (col, sz) => `<svg width="${sz}" height="${sz}" viewBox="0 0 16 16" fill="none" style="display:block"><circle cx="8" cy="8" r="7" stroke="${col}" stroke-width="1.3"/><path d="M8 7.2V11.4M8 4.6V5" stroke="${col}" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  const cat = (x, y, b) => t(x, y, 12, 700, dim2, b, "text-transform:uppercase;letter-spacing:.7px;");
  const card = (x, y, w, h, r, b = "", id = "") => a(x, y, w, h, `border-radius:${r}px;background:rgba(255,255,255,.09);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);overflow:hidden`, b, id);
  const hr = (y) => a(16, y, 322, 1, "background:rgba(255,255,255,.08)");
  const pm = (x, y, s) => a(x - 15, y - 15, 30, 30, `border-radius:50%;background:rgba(255,255,255,.08);${CEN}font-weight:700;font-size:18px;line-height:22px`, s);
  /* Tabs (tabs.tsx): 38 tall, 13 radius, 4 inset, the active pill cream */
  const tabs = (x, y, w, l, r, on, id = "") => a(x, y, w, 38, "border-radius:13px;background:rgba(255,255,255,.08)", a(on ? w / 2 : 4, 4, w / 2 - 4, 30, "border-radius:9px;background:#f2efe6;box-shadow:0 2px 8px rgba(0,0,0,.35)", "", id) + a(4, 4, w / 2 - 4, 30, `${CEN}font-weight:700;font-size:12px;color:${on ? "rgba(242,239,230,.75)" : "#141414"}`, l, id ? id + "L" : "") + a(w / 2, 4, w / 2 - 4, 30, `${CEN}font-weight:700;font-size:12px;color:${on ? "#141414" : "rgba(242,239,230,.75)"}`, r, id ? id + "R" : ""));
  const stepper = (x, y, w, label, val, unit, hint, id = "") => a(x, y, w, hint ? 103 : 75, "border-radius:18px;background:rgba(255,255,255,.07)", t(12, 18, 12, 400, dim, label) + pm(27, 45, "−") + pm(w - 27, 45, "+") + a(0, 31, w, 28, `${CEN}align-items:baseline`, `<span style="font-weight:800;font-size:21px;line-height:28px;${I}">${val}</span><span style="font-weight:800;font-size:12px;color:${dim};${unit.startsWith(".") ? "" : "margin-left:3px"}">${unit}</span>`) + (hint ? a(14, 66, w - 28, 0, "text-align:center;font-size:11px;line-height:13px;color:rgba(242,239,230,.5)", hint) : ""), id);
  const BG = "background:linear-gradient(#141414,#0b0b0b)";

  /* the scrolled content: y = pt inside the scroll view at offset 0 (Kartica vjernosti fully in view, as in 03-03) */
  function list(p) {
    return cat(21, 166, "Kartica vjernosti") + card(18, 182, 354, 338, 22,
        t(16, 21, 15, 700, INK, "Kartica vjernosti") + t(16, 39, 12, 400, dim, "Nagrada za svaki N. završeni posjet") + a(290, 15, 48, 30, "border-radius:15px;background:#f2efe6", a(21, 3, 24, 24, "border-radius:50%;background:#141414"))
        + hr(56) + stepper(16, 67, 322, "Nagrada na svaki", "6", ". posjet", "Broje se završeni posjeti od uključivanja kartice. Nagrada je 6. posjet.")
        + hr(181) + t(16, 201, 15, 700, INK, "Nagrada") + tabs(16, 220, 322, "Besplatna usluga", "% popusta", 0)
        + hr(281) + t(16, 309, 15, 700, INK, "Koja usluga") + tr(327, 300, 15, 700, INK, "Šišanje") + tr(327, 318, 15, 700, INK, "15 KM") + chev(337, 309), `${p}Kv`)
      + a(21, 531, 318, 0, `font-size:13px;line-height:19px;color:rgba(242,239,230,.7)`, "Ako klijent zakaže drugu uslugu, cijena ove usluge se oduzme.") + a(352, 533, 14, 14, "", infoI("rgba(242,239,230,.5)", 14), `${p}Ii`)
      + cat(21, 603, "Posebni klijenti")
      + `<div id="${p}Em">${a(22, 616, 346, 0, `font-size:13px;line-height:19px;color:rgba(242,239,230,.7)`, "Porodica ili stari klijenti koji uvijek dolaze besplatno ili s popustom. Klijent vidi svoju cijenu kad zakazuje.")}</div>`
      + `<div id="${p}Rw">${card(18, 616, 354, 60, 22, t(16, 21, 15, 700, INK, "Mirza Kovač") + t(16, 39, 12, 400, dim, "@mirza.kovac · Cijeli salon") + tr(325, 30, 15, 700, INK, "−20%", I) + chev(337, 30), `${p}RwC`)}</div>`
      + `<div id="${p}Ad">${a(18, 666, 354, 46, `border-radius:18px;border:1.5px dashed rgba(255,255,255,.18);box-sizing:border-box;${CEN}font-weight:700;font-size:14px`, `${plus}Dodaj klijenta`)}</div>`;
  }
  /* the "Novi posebni klijent" sheet (client-perk-sheet.tsx, adding): sheet top 169 pt (85 % of the screen) */
  function sheet(p) {
    return `<div id="${p}Sh" style="position:absolute;left:0;top:169px;width:390px;height:675px;background:#1c1c1c;border-radius:32px 32px 0 0"><div style="position:absolute;left:0;top:-169px">
      ${a(178, 179, 34, 5, "border-radius:9px;background:rgba(242,239,230,.28)")}${cat(17, 208, "Posebna cijena")}${t(17, 232, 22, 600, INK, "Novi posebni klijent", "letter-spacing:-.4px;")}${t(21, 270, 12, 500, "rgba(242,239,230,.75)", `Klijent<span style="display:inline-block;margin-left:6px;vertical-align:-2px">${infoI(dim, 13)}</span>`)}
      ${a(17, 282, 356, 50, "border-radius:18px;background:rgba(255,255,255,.08)", t(15, 25, 16, 400, "rgba(242,239,230,.35)", "@korisničko ime ili email", "", `${p}Ph`) + t(15, 25, 16, 500, INK, "", "", `${p}Ty`))}
      ${cat(20, 356, "Posebna cijena")}<div id="${p}T0">${tabs(17, 370, 356, "Besplatno", "% popusta", 0)}</div><div id="${p}T1">${tabs(17, 370, 356, "Besplatno", "% popusta", 1, `${p}Pc`)}</div>
      <div id="${p}St">${stepper(17, 420, 356, "Popust", "20", "%", "")}</div>
      <div id="${p}Lo">${cat(20, 444, "Kod koga")}${tabs(17, 459, 356, "Cijeli salon", "Određeni frizeri", 0)}
        ${a(21, 523, 348, 0, "font-size:13px;line-height:19px;color:rgba(242,239,230,.7)", "Klijent vidi ovu cijenu kad zakazuje. Već zakazani termini je dobiju ako je niža.")}</div>
      ${a(17, 750, 174, 47, `border-radius:24px;background:rgba(255,255,255,.09);${CEN}font-weight:700;font-size:16px`, "Odustani")}${a(199, 750, 174, 47, `border-radius:24px;background:#515151;${CEN}font-weight:700;font-size:16px;color:#fff`, "Sačuvaj", `${p}Sv`)}</div></div>`;
  }
  /* InfoTip (info-tip.tsx): anchor = the ⓘ at (359, OFF + 540); bubble below it, left = 94 (clamped to EDGE 16), width 280, arrow at 250 */
  const NOTE = "Broje se samo završeni termini, <span id=\"%pNs\" style=\"position:relative\">ne otkazani ni nedolasci</span>. Ako se nagradni termin otkaže ili klijent ne dođe, nagrada prelazi na sljedeći termin. Popust iz pravila ide prvi, a nagrada se oduzme od te cijene.";
  function tip(p) {
    return `<div id="${p}Tp0" style="position:absolute;inset:0;background:rgba(0,0,0,.35);opacity:0"></div><div id="${p}Tb" style="position:absolute;left:94px;top:564px;width:280px;opacity:0">
      <div style="border-radius:18px;background:#1c1c1c;box-shadow:0 8px 24px rgba(0,0,0,.45);outline:1px solid rgba(255,255,255,.1);padding:14px 16px">
        <div style="margin-bottom:4px;font-weight:700;font-size:15px;line-height:19px;color:${INK}">Kartica vjernosti</div><div style="font-size:14px;line-height:20px;color:${dim}">${NOTE.replace("%p", p)}</div></div>
      <div style="position:absolute;left:250px;top:-6px;width:12px;height:12px;background:#1c1c1c;transform:rotate(45deg);border-top:1px solid rgba(255,255,255,.1);border-left:1px solid rgba(255,255,255,.1)"></div></div>`;
  }
  function html(p) {
    return `<div class="ch" id="${p}" style="${BG}"><div id="${p}Sc" style="position:absolute;left:0;top:0;width:390px;height:844px;clip-path:inset(118px 0 0 0)"><div id="${p}Cn" style="position:absolute;left:0;top:0;width:390px;height:1200px">${list(p)}</div></div>
      ${backB}${tc(195, 92, 13, 600, dim, "Ponuda")}${a(0, 0, 390, 844, "background:#000;opacity:0", "", `${p}Dm`)}${sheet(p)}${tip(p)}<div id="${p}Tap" class="tp"></div></div>`;
  }
  const OFF0 = -246;   // the scroll offset while Kenan adds Mirza (Posebni klijenti in the middle of the screen); 0 after the scroll (line 19)
  const at = { add: [195, OFF0 + 689], pct: [284, 389], save: [286, 773], info: [359, 540] };
  window.AppT = { html, at, OFF0, INK };
})();
