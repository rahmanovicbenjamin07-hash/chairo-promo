/* lib/app-pomjeri.js: the client's RESCHEDULE, 390 x 844 pt: the flow opens on its last step (2/2: barber, time) with the booking's own day and time, no note / person
   links, the button says "Pomjeri"; then the confirmed screen "Pomjereno". Read from bsaas-app src/components/booking-flow-modal.tsx (isReschedule) 2026-12-23;
   drawing ported from kenan-nije-tu/lib/app-termin.js. This film: Friday 17:00 -> Saturday 17:00, the time stays (the app keeps the chosen time when the new day has it). Never restyle for the film. */
(function () {
  const I = `font-variant-numeric:tabular-nums;`, dim = "rgba(242,239,230,.6)", dim2 = "rgba(242,239,230,.5)";
  const a = (x, y, w, h, st, b = "", id = "") => `<div ${id ? `id="${id}"` : ""} style="position:absolute;left:${x}px;top:${y}px;${w ? `width:${w}px;` : ""}${h ? `height:${h}px;` : ""}${st}">${b}</div>`;
  const t = (x, y, fs, fw, col, b, ex = "", id = "") => a(x, y - fs * 0.65, 0, 0, `font-size:${fs}px;line-height:${fs * 1.3}px;font-weight:${fw};color:${col};white-space:nowrap;${ex}`, b, id);   // y = the text's centre
  const tc = (y, fs, fw, col, b, ex = "", id = "") => a(0, y - fs * 0.65, 390, 0, `text-align:center;font-size:${fs}px;line-height:${fs * 1.3}px;font-weight:${fw};color:${col};white-space:nowrap;${ex}`, b, id);
  const INK = "#f2efe6", CEN = "display:flex;align-items:center;justify-content:center;";
  const backB = a(18, 72, 40, 40, `border-radius:50%;background:rgba(255,255,255,.12);${CEN}`, `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M11 6L5 12L11 18" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
  const plus = `<svg width="12" height="12" viewBox="0 0 10 10" style="margin-right:8px"><path d="M1 5H9M5 1V9" stroke="${INK}" stroke-width="2" stroke-linecap="round"/></svg>`;
  const chev = (x, y) => a(x, y - 5, 0, 0, "", `<svg width="7" height="11" viewBox="0 0 7 11" fill="none" style="display:block"><path d="M1 1L5.5 5.5L1 10" stroke="${INK}" stroke-opacity=".5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
  const info = `<svg width="13" height="13" viewBox="0 0 16 16" style="margin-left:6px;vertical-align:-2px" fill="none"><circle cx="8" cy="8" r="7" stroke="${dim}" stroke-width="1.3"/><path d="M8 7.2V11.4M8 4.6V5" stroke="${dim}" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  const cat = (x, y, b) => t(x, y, 12, 700, dim2, b, "text-transform:uppercase;letter-spacing:.7px;");
  const card = (x, y, w, h, r, b = "", id = "") => a(x, y, w, h, `border-radius:${r}px;background:rgba(255,255,255,.09);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);overflow:hidden`, b, id);
  const dash = (y, b, id) => a(18, y, 354, 46, `border-radius:18px;border:1.5px dashed rgba(255,255,255,.18);box-sizing:border-box;${CEN}font-weight:700;font-size:14px`, b, id);
  const seg = (y, l, r, id) => a(17, y, 356, 37, "border-radius:13px;background:rgba(255,255,255,.08)", a(4, 4, 174, 29, "border-radius:9px;background:#f2efe6;box-shadow:0 2px 8px rgba(0,0,0,.35);overflow:hidden", "", id) + a(4, 4, 174, 29, `${CEN}font-weight:700;font-size:12px;color:#141414`, l) + a(178, 4, 174, 29, `${CEN}font-weight:700;font-size:12px;color:rgba(242,239,230,.75)`, r));
  const BG = "background:linear-gradient(#141414,#0b0b0b)";
  const bars = (n) => [0, 1].map((i) => a(17 + i * 181, 124, 175, 3.5, `border-radius:2px;background:${i < n ? INK : "rgba(255,255,255,.18)"}`)).join("");
  const M = (s) => `<span style="position:relative;z-index:0;display:inline-block">${s}<i style="position:absolute;left:0;right:0;bottom:1px;height:4px;background:#6a6a68;z-index:-1"></i></span>`;
  const btn = (b, id) => a(17, 765, 356, 48, `border-radius:24px;background:#515151;${CEN}font-weight:700;font-size:16px;color:#fff;overflow:hidden`, b, id);
  const pill = (y, b) => a(0, y - 14, 390, 28, CEN, `<span style="display:inline-flex;align-items:center;height:28px;border-radius:14px;padding:0 12px;background:rgba(255,255,255,.09);font-weight:700;font-size:13px">${b}</span>`);
  const head = (p, who, L, w, bg) => `<svg width="${w}" height="${w}" viewBox="-6 16 172 172" style="display:block;background:${bg}">${P2.svg(`${p}${who}`, L)}</svg>`;
  const hdr = (n) => `${backB}${t(333, 92, 12, 600, dim, `${n}/2`, "width:39px;text-align:right;")}${bars(n)}`;
  const DAYS = [["Danas", "14. januar"], ["Sutra", "15. januar"], ["Subota", "16. januar"], ["Ponedjeljak", "18. januar"], ["Utorak", "19. januar"]];
  const TIMES = [["17:00", "17:15", "17:30"]], WHEN = ["danas", "sutra", "u subotu"], RANGE = ["Četvrtak, 14. januar · 17:00 – 17:40", "Petak, 15. januar · 17:00 – 17:40", "Subota, 16. januar · 17:00 – 17:40"];
  function termin(p) {
    return `<div class="ch" id="${p}3" style="${BG}">${hdr(2)}${t(17, 157, 28, 600, INK, `${M("Kenan")} mi radi`, "letter-spacing:-.7px;")}${t(17, 193, 28, 600, INK, `${M("fade")},`, "letter-spacing:-.7px;")}<div id="${p}W"></div>
        ${a(15, 361, 360, 100, "border-radius:26px;background:rgba(255,255,255,.085);box-shadow:inset 0 0 0 1px rgba(255,255,255,.09)")}
        ${DAYS.map((d, i) => a(29, 390, 200, 44, "transform-origin:0 22px", t(0, 11, 22, 700, INK, d[0], "letter-spacing:-.7px;") + t(0, 34, 14, 400, "rgba(242,239,230,.62)", d[1]), `${p}d${i}`)).join("")}
        ${[0].map((q) => `<div id="${p}T${q}">${a(150, 364, 209, 80, `text-align:right;font-size:61px;line-height:80px;font-weight:700;letter-spacing:-3px;${I}`, TIMES[q][0])}
        <div style="opacity:.42">${a(150, 446, 209, 40, `text-align:right;font-size:42px;line-height:40px;font-weight:700;letter-spacing:-2px;transform:scaleY(.78);${I}`, TIMES[q][1])}</div>
        <div style="opacity:.2">${a(150, 494, 209, 30, `text-align:right;font-size:36px;line-height:30px;font-weight:700;letter-spacing:-2px;transform:scaleY(.5);${I}`, TIMES[q][2])}</div></div>`).join("")}
        ${pill(588, `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" style="margin-right:7px"><rect x="1.5" y="2.8" width="13" height="11.7" rx="2.6" stroke="${INK}" stroke-width="1.5"/><path d="M1.5 6.8H14.5M5 1V4M11 1V4" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/></svg>Drugi datum`)}
        <div id="${p}S"></div>
        ${btn("Pomjeri", `${p}B3`)}</div>
      <div class="ch" id="${p}4" style="${BG}"><div>${a(18, 93, 52, 52, `border-radius:50%;background:#515151;${CEN}`, `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 12.5L10 17.5L19.5 7" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`)}</div>
        ${t(84, 102, 15, 400, dim, "Pomjereno")}${t(84, 133, 32, 600, INK, "Vidimo se", "letter-spacing:-.9px;")}${t(84, 173, 32, 600, INK, `${M("u subotu")} u ${M("17:00")}.`, "letter-spacing:-.9px;")}
        ${card(18, 212, 354, 262, 26, a(18, 19, 52, 47, `border-radius:12px;background:rgba(255,255,255,.1);${CEN}flex-direction:column;font-weight:700`, `<span style="font-size:18px;line-height:20px;font-weight:800">16</span><span style="font-size:10px;line-height:13px;color:${dim}">JAN</span>`) + t(84, 31, 24, 700, INK, "17:00 – 17:40", `letter-spacing:-.6px;${I}`) + t(84, 55, 14, 400, dim, "Subota, 16. januar · za 2 dana")
          + a(18, 84, 318, 1, "background:rgba(255,255,255,.08)") + a(18, 98, 40, 40, "border-radius:50%;overflow:hidden", head(p, "dk", Object.assign({}, CAST.LOOK.kenan, { skin: P2.SKIN.b, hair: "quiff", headTop: "" }), 40, "#D9C3A2")) + t(70, 109, 15, 600, INK, "Kenan") + t(70, 128, 13, 400, dim, "Fade · 40 min") + a(236, 107, 100, 22, `text-align:right;font-weight:700;font-size:16px;line-height:22px`, "20 KM")
          + a(18, 152, 318, 1, "background:rgba(255,255,255,.08)") + t(18, 170, 12, 400, dim, "Plaćanje") + t(18, 188, 14, 500, INK, "U salonu") + a(18, 206, 318, 1, "background:rgba(255,255,255,.08)") + t(18, 224, 12, 400, dim, "Gdje") + t(18, 242, 14, 500, INK, "Ferhadija 12") + a(252, 215, 84, 34, `border-radius:17px;background:rgba(255,255,255,.09);${CEN}font-weight:700;font-size:13px;gap:6px`, `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21C7 15.5 5.5 12.5 5.5 9.8C5.5 6 8.4 3.5 12 3.5C15.6 3.5 18.5 6 18.5 9.8C18.5 12.5 17 15.5 12 21Z"/><circle cx="12" cy="9.8" r="2.2"/></svg>Upute`))}
        ${a(17, 707, 356, 48, `border-radius:24px;background:rgba(255,255,255,.09);${CEN}font-weight:700;font-size:16px`, `<svg width="17" height="17" viewBox="0 0 16 16" fill="none" style="margin-right:8px"><rect x="1.5" y="2.8" width="13" height="11.7" rx="2.6" stroke="${INK}" stroke-width="1.5"/><path d="M1.5 6.8H14.5M5 1V4M11 1V4" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/></svg>Dodaj u kalendar`)}${btn("Gotovo")}</div>`;
  }
  /* the wheel at a (fractional) day: the row offsets, squash and dimming read off the marketing still 09-03 */
  const OFF = [0, 47.5, 89.5, 112, 118], SQ = [1, 0.8, 0.42, 0.12, 0.02], OP = [1, 0.42, 0.22, 0.05, 0]; let last = {};
  const at = (tb, x) => { const i = Math.min(3, Math.floor(x)), f = Math.min(1, x - i); return tb[i] + (tb[i + 1] - tb[i]) * f; };
  function wheel(p, pos) {
    DAYS.forEach((_, i) => { const o = i - pos, q = Math.abs(o), e = document.getElementById(`${p}d${i}`), v = q < 3.9; e.style.visibility = v ? "inherit" : "hidden"; if (!v) return; e.style.transform = `translateY(${(Math.sign(o) * at(OFF, q)).toFixed(2)}px) scaleY(${at(SQ, q).toFixed(3)})`; e.style.opacity = at(OP, q).toFixed(3); });
    const n = Math.min(2, Math.max(0, Math.round(pos))); if (last[p] !== n) { last[p] = n; document.getElementById(`${p}W`).innerHTML = t(17, 228, 28, 600, INK, `${M(WHEN[n])} u ${M(TIMES[0][0])}`, "letter-spacing:-.7px;"); document.getElementById(`${p}S`).innerHTML = tc(622, 14.5, 600, INK, RANGE[n], I); }
  }
  window.AppT = { termin, wheel, at: { book: [195, 789] }, INK };
})();
