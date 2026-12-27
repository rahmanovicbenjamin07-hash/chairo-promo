/* lib/offer.js: the app's page "Kenan ti nudi stalni termin", a 1:1 port of bsaas-app src/components/series-offer-modal.tsx (main, read 2026-12-27) with the parts it is
   made of (header, close-button, card, portrait, list-group, icon-list-row, note-line, help-link, bottom-actions, button, toast-host); words from src/i18n/locales/bs.
   The app's 390 x 844 pt canvas (top inset 59, home indicator 34), Inter from the app, colours of src/global.css. Every size is the number in the code. Never enlarge anything here.
   Film data: Monday 11.1.2027, 8:01. The first date is dayLabel() = "Pon 18.1.".   Offer.html(id) → markup; Offer.pose(id, t, { ok }) → the toast. */
(function () {
  const INK = "#F2EFE6", I2 = "rgba(242,239,230,.6)", I7 = "rgba(242,239,230,.7)", HL = "rgba(255,255,255,.08)";
  const css = ["Regular:400", "Medium:500", "SemiBold:600", "Bold:700"].map((f) => { const [n, w] = f.split(":"); return `@font-face{font-family:ChInter;font-weight:${w};src:url(assets/fonts/app/Inter-${n}.ttf)}`; }).join("") + `
  .ofr{position:absolute;left:0;top:0;width:390px;height:844px;overflow:hidden;font-family:ChInter,sans-serif;color:${INK};-webkit-font-smoothing:antialiased;line-height:1.21;background:linear-gradient(#141414,#0B0B0B);text-align:left}
  .ofr *{box-sizing:border-box}.ofr svg{display:block;flex:none}
  .ofr .hd{position:absolute;left:18px;right:18px;top:71px;height:42px;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:13px;color:${I2}}
  .ofr .x{position:absolute;left:0;top:1px;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center}
  .ofr .bd{position:absolute;left:18px;right:18px;top:125px}
  .ofr .cd{background:rgba(255,255,255,.09);box-shadow:inset 0 0 0 1px ${HL}}
  .ofr .c1{margin-top:12px;border-radius:24px;padding:40px 20px;display:flex;flex-direction:column;align-items:center;text-align:center}
  .ofr .pt{position:relative;width:144px;height:144px;border-radius:50%;overflow:hidden;background:linear-gradient(149deg,#C9B8A6,#8C7B6B)}
  .ofr .s13{font-size:13px;color:${I2}}
  .ofr .big{margin-top:4px;font-weight:700;font-size:28px;line-height:34px;letter-spacing:-.7px}
  .ofr .c2{margin-top:12px;border-radius:22px;padding:2px 0}
  .ofr .rw{display:flex;align-items:center;padding:11px 14px}.ofr .rw i{width:38px;height:38px;border-radius:12px;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;margin-right:12px;flex:none}
  .ofr .rw .o{font-size:12px;color:${I2}}.ofr .rw .v{font-weight:700;font-size:15px;white-space:nowrap}
  .ofr .hr{height:1px;margin:0 16px;background:${HL}}
  .ofr .nt{margin:0 4px;display:flex;gap:10px;font-size:13px;line-height:19px;color:${I7}}
  .ofr .bt{position:absolute;top:754px;width:172px;height:56px;border-radius:28px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:17px;letter-spacing:-.2px}
  .ofr .to{position:absolute;left:16px;right:16px;top:65px;display:flex;justify-content:center;opacity:0}
  .ofr .tc{min-height:52px;display:flex;align-items:center;gap:12px;padding:12px 16px 12px 12px;border-radius:22px;background:#262626;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.12),0 8px 18px rgba(0,0,0,.22);font-weight:500;font-size:14px;line-height:18px;white-space:nowrap}
  .ofr .bg{width:34px;height:34px;border-radius:50%;background:${INK};display:flex;align-items:center;justify-content:center}`;
  const s24 = (d, s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const I = {   /* icons/*.tsx, path for path */
    x: `<svg width="12" height="12" viewBox="0 0 10 10" fill="none" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"><path d="M1.5 1.5L8.5 8.5M8.5 1.5L1.5 8.5"/></svg>`,
    cal: s24('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10H20.5M8 3V7M16 3V7"/>', 18, INK),
    pin: s24('<path d="M12 21C7 15.5 5.5 12.5 5.5 9.8C5.5 6 8.4 3.5 12 3.5C15.6 3.5 18.5 6 18.5 9.8C18.5 12.5 17 15.5 12 21Z"/><circle cx="12" cy="9.8" r="2.2"/>', 18, INK),
    cycle: `<svg width="16" height="16" viewBox="0 0 12 12" fill="none" stroke="${I2}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" style="margin-top:1px"><path d="M10.2 6a4.2 4.2 0 1 1-1.23-2.97"/><path d="M10.4 1.4v2.6H7.8"/></svg>`,
    help: s24('<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>', 16, I7),
    check: `<svg width="13" height="9.36" viewBox="0 0 25 18"><path d="M21.4385 1.31934C22.0532 0.72726 23.0474 0.727179 23.6621 1.31934C24.2792 1.91424 24.2792 2.88071 23.6621 3.47559L10.2529 16.3945C9.768 16.8626 9.11116 17.1242 8.42676 17.124V17.125C7.74216 17.1253 7.08466 16.8627 6.59961 16.3945L1.33789 11.3262C0.721006 10.7313 0.721004 9.76575 1.33789 9.1709C1.95262 8.5787 2.9468 8.5787 3.56152 9.1709L8.42578 13.8574L21.4385 1.31934Z" fill="#141414" stroke="#141414" stroke-width=".25"/></svg>`,
  };
  const row = (ic, o, v) => `<div class="rw"><i>${ic}</i><div><div class="o">${o}</div><div class="v">${v}</div></div></div>`;
  const html = (p) => `<div class="ofr" id="${p}"><div class="hd"><div class="x">${I.x}</div>Obavijesti</div>
    <div class="bd"><div class="cd c1"><div class="pt"><div id="${p}P" style="position:absolute;left:0;top:0;width:144px;height:144px"><svg width="144" height="144" viewBox="-28 2 216 216" xmlns="http://www.w3.org/2000/svg">${P2.svg(p + "k", window.CAST.LOOK.kenan)}</svg></div></div>
      <div class="s13" style="margin-top:24px">Kenan ti nudi stalni termin</div><div class="big">Svake sedmice ponedjeljkom u 7:30</div><div class="s13" style="margin-top:8px">Šišanje · 30 min · 15 KM</div></div>
      <div class="cd c2">${row(I.cal, "Prvi termin", "Pon 18.1.")}<div class="hr"></div>${row(I.pin, "Gdje", "Brko Barber · Ferhadija 12")}</div>
      <div class="nt" style="margin-top:14px">${I.cycle}<div>Ne moraš svaki put zakazivati. Kad ne možeš, otkaži samo taj dan, ostali ostaju.</div></div>
      <div class="nt" style="margin-top:12px;align-items:center">${I.help}<div>Imaš pitanje o ovome? <span style="font-weight:600;color:${INK};text-decoration:underline">Pogledaj odgovor</span></div></div></div>
    <div class="bt" style="left:18px;background:rgba(255,255,255,.08);color:${INK}">Ne, hvala</div><div class="bt" style="left:200px;background:#515151;color:#fff">Prihvati</div>
    <div class="to" id="${p}T"><div class="tc"><div class="bg">${I.check}</div>Stalni termin je prihvaćen</div></div></div>`;
  /* toast-host.tsx: opacity 160 ms; a spring (damping 18, stiffness 220, mass .8) brings it down 28 pt and from .96 to 1 */
  const spring = (x) => { if (x <= 0) return 0; const w0 = Math.sqrt(220 / 0.8), z = 18 / (2 * Math.sqrt(220 * 0.8)), wd = w0 * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w0 * x) * (Math.cos(wd * x) + z * w0 / wd * Math.sin(wd * x)); };
  function pose(p, t, c) {
    const e = document.getElementById(p + "T"), u = t - c.ok + 1 / 30, s = spring(u), o = Math.max(0, Math.min(1, u / 0.16)).toFixed(3), tr = `translateY(${(-28 * (1 - s)).toFixed(2)}px) scale(${(0.96 + 0.04 * s).toFixed(4)})`;
    if (e.__o !== o) { e.style.opacity = o; e.__o = o; } if (e.__t !== tr) { e.style.transform = tr; e.__t = tr; }
    const k = document.getElementById(p + "P"); if (!k.__p) { P2.pose(k, { mood: "smile" }); k.__p = 1; }
  }
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  /* the page is hidden until its cut: its fonts have to be asked for */
  window.__hf = window.__hf || {}; window.__hf.buildReady = window.__hf.buildReady || {}; window.__hf.buildReady.offer = Promise.all([400, 500, 600, 700].map((w) => document.fonts.load(`${w} 20px ChInter`, "Aščžćđ"))).then(() => 1);
  window.Offer = { html, pose };
})();
