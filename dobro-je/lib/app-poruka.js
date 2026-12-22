/* lib/app-poruka.js: "Kako je bilo?" → "Reci salonu privatno" → Kenan's "Poruka klijenta", 1:1 in pt (390 × 844) from bsaas-app main 53f4e91
   (review-ask-modal.tsx, bottom-drawer.tsx, toast-host.tsx, notification-detail-modal.tsx, home.tsx ClientHome) and docs/marketing/screens 07-05 / 07-06 (402 × 874).
   The app's rem is 14 (NativeWind), so h-14 = 49, w-10 = 35, px-5 = 17.5 …; sizes in [brackets] are plain pt. Laid out by flow like the app, so no line break is typed in.
   Pure strings: AppP.lock(p) · page(p) · sheet(p) (already inside page) · inbox(p). No timers, no CSS animation: the film sets the styles per frame. Needs ChairoApp.css (class "ch", fonts).

   THE SHEET AND THE KEYBOARD (bottom-drawer.tsx sheetLayout): the field gets focus when the slide-up LANDS (onOpened), so: sheet up 300 ms, then keyboard up 250 ms, both ease-out cubic.
   The keyboard does not cover the sheet: the sheet GROWS by the keyboard's height, capped at the safe-area top, and its bottom padding becomes keyboard + 16.
   So the footer (Otkaži / Pošalji salonu) stays visible, 16 pt above the keyboard, and the sheet's top goes from 211 to 59.
     closed         height 633  paddingBottom 50   translateY 633
     open           height 633  paddingBottom 50   translateY 0     (top at 211)
     open + kb      height 785  paddingBottom 307  translateY 0     (top at 59)
   AppP.box(shown 0…1, kb 0…1) gives { height, paddingBottom, y, kbY } for any moment; #Kb is a sibling above the sheet, translateY kbY (291 → 0). #Dm opacity = shown.
   Sending (handleSend): keyboard down, #SendT → #Sp (spinner, turn it: 360° / 800 ms) while it's sent; then toast + sheet down 300 ms together, and only then the page slides out to the RIGHT (300 ms) over #After. */
window.AppP = (function () {
  const INK = "#f2efe6", d2 = "rgba(242,239,230,.6)", d3 = "rgba(242,239,230,.5)", d4 = "rgba(242,239,230,.42)", FILL = "rgba(255,255,255,.08)", FILL2 = "rgba(255,255,255,.12)";
  const CEN = "display:flex;align-items:center;justify-content:center;", SF = "font-family:-apple-system,system-ui,sans-serif;", HID = "visibility:hidden;";
  const TOP = 59, KB = 291, H = 844, SH = 633, BOT = 34;
  const d = (st, b = "", id = "") => `<div ${id ? `id="${id}" ` : ""}style="${st}">${b}</div>`;
  const a = (x, y, w, h, st, b = "", id = "") => d(`position:absolute;left:${x}px;top:${y}px;${w ? `width:${w}px;` : ""}${h ? `height:${h}px;` : ""}${st}`, b, id);
  const sv = (w, h, vb, b, ex = "") => `<svg width="${w}" height="${h}" viewBox="${vb}" fill="none" style="display:block;flex:none;${ex}">${b}</svg>`;
  /* the app's own icons */
  const line = (s, col, p, w = 2) => sv(s, s, "0 0 24 24", `<g stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${p}</g>`);
  const I = {
    close: (s) => sv(s, s, "0 0 10 10", `<path d="M1.5 1.5L8.5 8.5M8.5 1.5L1.5 8.5" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>`),
    back: () => line(18, INK, `<path d="M19 12H5M11 6L5 12L11 18"/>`),
    next: () => line(18, "#fff", `<path d="M5 12H19M13 6L19 12L13 18"/>`),
    store: (s) => line(s, INK, `<path d="M4 9.5L5.5 4.5H18.5L20 9.5M4 9.5a2.7 2.7 0 0 0 5.3 0a2.7 2.7 0 0 0 5.4 0a2.7 2.7 0 0 0 5.3 0M5.5 12V19.5H18.5V12M10 19.5V15H14V19.5"/>`),
    mail: (s) => sv(s * 1.25, s, "0 0 20 16", `<rect x="1" y="1" width="18" height="14" rx="3.5" stroke="${INK}" stroke-width="1.4"/><path d="M3.5 4.75L9.13 8.63a1.53 1.53 0 0 0 1.74 0L16.5 4.75" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>`),
    google: () => sv(18, 18, "0 0 48 48", `<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>`),
    check: () => sv(13, 9.36, "0 0 25 18", `<path d="M21.4385 1.31934C22.0532 0.72726 23.0474 0.727179 23.6621 1.31934C24.2792 1.91424 24.2792 2.88071 23.6621 3.47559L10.2529 16.3945C9.768 16.8626 9.11116 17.1242 8.42676 17.124V17.125C7.74216 17.1253 7.08466 16.8627 6.59961 16.3945L1.33789 11.3262C0.721006 10.7313 0.721004 9.76575 1.33789 9.1709C1.95262 8.5787 2.9468 8.5787 3.56152 9.1709L8.42578 13.8574L21.4385 1.31934Z" fill="#141414" stroke="#141414" stroke-width=".25"/>`),
    bell: () => line(19, INK, `<path d="M6 16.5V11a6 6 0 0 1 12 0V16.5L19.5 18H4.5ZM10 21H14"/>`),
    home: () => line(20, "#fff", `<path d="M4 11L12 4.5L20 11V19.5a1 1 0 0 1-1 1H15V14.5H9V20.5H5a1 1 0 0 1-1-1Z"/>`),
    cal: () => line(20, "#fff", `<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10H20.5M8 3V7M16 3V7"/>`),
    man: (s, col) => line(s, col, `<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20C5.5 15.5 18.5 15.5 19.5 20"/>`),
  };
  /* shared components */
  const cat = (b, ex = "") => d(`font-size:12px;font-weight:700;letter-spacing:.7px;text-transform:uppercase;color:${d3};${ex}`, b);
  const title = (b, ex = "", id = "") => d(`font-size:28px;line-height:36px;font-weight:600;letter-spacing:-.7px;color:${INK};${ex}`, b, id);
  const btn = (b, o = {}) => d(`height:49px;border-radius:28px;${CEN}gap:7px;background:${o.pri ? "#515151" : FILL};color:${o.pri ? "#fff" : INK};font-size:17px;font-weight:700;letter-spacing:-.2px;white-space:nowrap;${o.ex || ""}`, b, o.id);
  const round = (ic) => d(`width:35px;height:35px;border-radius:50%;background:${FILL2};${CEN}`, ic);
  const header = (left, t) => d("padding-bottom:10.5px;flex:none", d("height:42px;display:flex;align-items:center", d("flex:1", left) + d(`font-size:13px;font-weight:600;color:${d2}`, t) + d("flex:1")));
  const SCREEN = `position:absolute;inset:0;display:flex;flex-direction:column;background:linear-gradient(#141414,#0b0b0b);padding:calc(var(--ti,${TOP}px) + 12px) 18px 18px;`;
  /* iOS 26 glass as the stills show it: #2d fill, a lit rim at the top and bottom edge */
  const glass = (r, b, ex = "") => d(`position:relative;border-radius:${r}px;background:linear-gradient(#313130,#2d2d2d 10px,#2d2d2d calc(100% - 4px),#363636);box-shadow:inset 0 0 0 1px rgba(255,255,255,.02),inset 0 1px 1px rgba(255,255,255,.2),inset 0 -1px 1px rgba(255,255,255,.22);${ex}`, b);

  /* ───── 1. iOS lock screen, 20:45 ───── */
  function lock(p) {
    const knob = (x, ic) => a(x, 748, 50, 50, `border-radius:50%;background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.25);${CEN}`, ic);
    return `<div class="ch" id="${p}" style="${SF}color:#fff;background:#0c1220">
      ${d("position:absolute;inset:0;background:radial-gradient(260px 220px at 82% 12%,rgba(72,92,138,.75),transparent 72%),radial-gradient(320px 300px at 8% 40%,rgba(41,58,96,.85),transparent 72%),radial-gradient(300px 240px at 78% 72%,rgba(120,74,72,.42),transparent 72%),linear-gradient(#141c30,#0d1322 55%,#07090f)")}
      ${a(0, 78, 390, 26, "text-align:center;font-size:21px;line-height:26px;font-weight:600;color:rgba(255,255,255,.92)", "utorak, 22. decembar")}
      ${a(0, 100, 390, 104, "text-align:center;font-size:98px;line-height:104px;font-weight:600;letter-spacing:-2px;color:rgba(255,255,255,.95);font-variant-numeric:tabular-nums", "20:45")}
      ${a(8, 316, 374, 0, "display:flex;align-items:center;padding:13px 15px 13px 13px;border-radius:26px;background:rgba(74,82,104,.72);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.22),0 6px 20px rgba(0,0,0,.18)", `<img src="assets/img/chairo-app-icon.png" style="width:38px;height:38px;border-radius:9px;display:block;flex:none">
        ${d("flex:1;margin-left:11px;min-width:0", d("display:flex;align-items:baseline;justify-content:space-between", d("font-size:15px;line-height:20px;font-weight:600;letter-spacing:-.23px", "Kako ti je bilo?") + d("font-size:13px;line-height:18px;color:rgba(255,255,255,.6);letter-spacing:-.08px", "sada")) + d("font-size:15px;line-height:20px;letter-spacing:-.23px;color:rgba(255,255,255,.95)", "Brko Barber · Kenan. Ostavi recenziju ili reci salonu šta misliš."))}`, `${p}Push`)}
      ${knob(46, sv(14, 24, "0 0 14 24", `<path d="M2 1.500H12V5L9.500 9V21.500a1 1 0 0 1-1 1H5.500a1 1 0 0 1-1-1V9L2 5Z" fill="#fff"/><circle cx="7" cy="12.500" r="1.200" fill="#333"/>`))}${knob(294, sv(24, 20, "0 0 24 20", `<path d="M8 1.500L6.500 4H3.500A2.500 2.500 0 0 0 1 6.500V16a2.500 2.500 0 0 0 2.500 2.500H20.500A2.500 2.500 0 0 0 23 16V6.500A2.500 2.500 0 0 0 20.500 4H17.500L16 1.500Z" fill="#fff"/><circle cx="12" cy="11" r="4.400" stroke="#333" stroke-width="1.500"/>`))}
    </div>`;
  }

  /* ───── 2. "Kako je bilo?" + sheet + keyboard + toast ───── */
  const box = (shown, kb) => ({ height: Math.min(SH + KB * kb, H - TOP), paddingBottom: kb > 0 ? KB * kb + 16 : BOT + 16, y: SH * (1 - shown), kbY: KB * (1 - kb) });
  function sheet(p) {
    return d(`position:absolute;left:0;right:0;bottom:0;height:75%;padding:0 17.5px ${BOT + 16}px;border-radius:32px 32px 0 0;background:#1c1c1c;display:flex;flex-direction:column;transform:translateY(100%);${HID}`,
      d("width:35px;height:5px;border-radius:9px;background:rgba(242,239,230,.28);margin:10.5px auto 7px;flex:none")
      + d("flex:1;min-height:0;overflow:hidden", cat("Poruka za Brko Barber", "margin-top:10.5px") + d(`margin-top:3.5px;font-size:22px;line-height:28px;font-weight:600;letter-spacing:-.4px;color:${INK}`, "Šta salon treba znati?")
        + d(`position:relative;margin-top:17.5px;min-height:140px;border-radius:16px;background:${FILL};padding:15px;font-size:15px;line-height:21px;color:${INK}`,
          d(`position:absolute;left:15px;top:15px;color:${d4}`, "Šta je bilo dobro, a šta ne?", `${p}Ph`) + `<span id="${p}Ty" style="white-space:pre-wrap"></span><i id="${p}Ca" style="display:inline-block;width:2px;height:19px;margin:0 -2px -4px 0;border-radius:1px;background:${INK};opacity:0"></i>`, `${p}Fd`)
        + d(`margin-top:5.25px;text-align:right;font-size:12px;color:${d3};font-variant-numeric:tabular-nums`, "0/500", `${p}Cn`)
        + d(`margin-top:10.5px;font-size:12px;line-height:16px;color:${d2}`, "Poruku vide samo vlasnik salona i tvoj frizer. Nije javna i ne ide na Google."))
      + d("padding-top:14px;display:flex;gap:8px;flex:none", btn("Otkaži", { ex: "flex:1;", id: `${p}Cancel` })
        + btn(`<span id="${p}SendT">Pošalji salonu</span><span id="${p}Sp" style="position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;${HID}">${sv(20, 20, "0 0 20 20", `<circle cx="10" cy="10" r="9" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-dasharray="42.41 14.14"/>`)}</span>`, { pri: 1, ex: "flex:1;position:relative;opacity:.45;", id: `${p}Send` })), `${p}Sheet`);
  }
  /* iOS dark keyboard, Bosnian QWERTZ. #Kl = letters (textTransform uppercase = shift on: at the start and after ". "), #Kn = the 123 page (hidden): the full stop (K-dot) lives there, as on a real iPhone.
     On that page set #K-123's text to "ABC"; shift off = #Ksh fill "none" */
  const ROWS = ["qwertzuiopšđ", "asdfghjklčćž", "yxcvbnm"], KW = 27.4, KG = 5, KY = [9, 63, 117, 171], KH = 43, key = {};
  const x0 = (n, w = KW, g = KG) => (390 - n * w - (n - 1) * g) / 2;
  ROWS.forEach((r, i) => [...r].forEach((c, j) => { const w = i === 2 ? 33 : KW, g = i === 2 ? 6 : KG; key[c] = [x0(r.length, w, g) + j * (w + g), KY[i], w]; }));
  key.space = [103, KY[3], 190]; key.shift = [3, KY[2], 44]; key.back = [343, KY[2], 44]; key["123"] = [3, KY[3], 45]; key.emoji = [53, KY[3], 45]; key.enter = [298, KY[3], 89]; key.dot = [104.5, KY[2], 32];
  function keyboard(p) {
    const cap = (n, b, ex = "") => { const [x, y, w] = key[n]; return a(+x.toFixed(2), y, w, KH, `${CEN}border-radius:8.5px;background:#5b5b5e;box-shadow:0 1px 0 rgba(0,0,0,.35);font-size:23px;line-height:28px;font-weight:400;${ex}`, b, `${p}K-${n}`); };
    const plain = (x, y, w, b) => a(x, y, w, KH, `${CEN}border-radius:8.5px;background:#5b5b5e;box-shadow:0 1px 0 rgba(0,0,0,.35);font-size:23px;line-height:28px`, b), DK = "background:#3f3f42;", st = `stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"`;
    const num = [..."1234567890"].map((c, i) => plain(4 + i * 38.6, KY[0], 33.6, c)).join("") + [..."-/:;()€&@”"].map((c, i) => plain(4 + i * 38.6, KY[1], 33.6, c)).join("") + a(3, KY[2], 44, KH, `${CEN}${DK}border-radius:8.5px;font-size:16px`, "#+=")
      + cap("dot", ".") + [",", "?", "!", "’"].map((c, i) => plain(141.5 + i * 37, KY[2], 32, c)).join("");
    return d(`position:absolute;left:0;right:0;bottom:0;height:${KB}px;${SF}color:#fff;background:#2a2a2c;border-radius:26px 26px 0 0;overflow:hidden;transform:translateY(${KB}px);${HID}`,
      d("text-transform:uppercase", ROWS.map((r) => [...r].map((c) => cap(c, c)).join("")).join("") + cap("shift", sv(20, 19, "0 0 20 19", `<path id="${p}Ksh" d="M10 1.500L18.500 10H14V17H6V10H1.500Z" fill="#fff" ${st}/>`), DK), `${p}Kl`) + d(HID, num, `${p}Kn`)
      + cap("back", sv(23, 17, "0 0 23 17", `<path d="M7.500 1H20A2 2 0 0 1 22 3V14A2 2 0 0 1 20 16H7.500L1 8.500ZM11.500 5.500L17 11.500M17 5.500L11.500 11.500" ${st}/>`), DK)
      + cap("123", "123", `${DK}font-size:16px;`) + cap("emoji", sv(23, 23, "0 0 23 23", `<circle cx="11.500" cy="11.500" r="10" ${st}/><circle cx="8" cy="9" r="1.400" fill="#fff"/><circle cx="15" cy="9" r="1.400" fill="#fff"/><path d="M6.500 13.500Q11.500 19.500 16.500 13.500" ${st}/>`), DK) + cap("space", "") + cap("enter", sv(22, 17, "0 0 22 17", `<path d="M20 2V7A3 3 0 0 1 17 10H3M7 5.500L2.500 10L7 14.500" ${st}/>`), DK)
      + a(27, 231, 26, 26, "", sv(26, 26, "0 0 26 26", `<g ${st}><circle cx="13" cy="13" r="10.500"/><ellipse cx="13" cy="13" rx="4.800" ry="10.500"/><path d="M2.500 13H23.500M4.500 7.500H21.500M4.500 18.500H21.500"/></g>`)) + a(341, 230, 20, 28, "", sv(20, 28, "0 0 20 28", `<g ${st}><rect x="6" y="2" width="8" height="14" rx="4"/><path d="M2 12V13A8 8 0 0 0 18 13V12M10 21V25.500M6 25.500H14"/></g>`)), `${p}Kb`);
  }
  const toast = (p) => d(`position:absolute;left:16px;right:16px;top:calc(var(--ti,${TOP}px) + 6px);display:flex;justify-content:center;${HID}`, d("display:flex;align-items:center;gap:12px;min-height:52px;padding:12px 16px 12px 12px;border-radius:22px;background:#262626;border:.33px solid rgba(255,255,255,.12);box-shadow:0 8px 18px rgba(0,0,0,.22)", d(`width:34px;height:34px;border-radius:50%;background:#F2EFE6;flex:none;${CEN}`, I.check()) + d(`font-size:14px;line-height:18px;font-weight:500;color:${INK}`, "Poruka je poslana salonu")), `${p}Toast`);
  /* under the page: the client's Početna with nothing booked (home.tsx, `lastVisit` branch). No free slot is claimed, so the hero's second line is the app's short one; Kenan without a photo = the app's own placeholder */
  function after(p) {
    const tab = (ic) => d(`width:44px;height:44px;margin-left:4px;${CEN}`, ic);
    return d(`${SCREEN}${HID}`, d("height:42px;margin-bottom:10.5px;display:flex;align-items:center;gap:8px;flex:none", d(`width:42px;height:42px;border-radius:50%;background:${FILL};${CEN}`, I.store(19)) + d(`flex:1;font-size:16px;line-height:19px;font-weight:700;color:${INK}`, "Brko Barber") + d(`width:42px;height:42px;border-radius:50%;background:${FILL};${CEN}`, I.bell()))
      + d("display:flex;flex-direction:column;gap:12px", d(`margin-top:1.75px;font-size:24px;font-weight:700;letter-spacing:-.6px;color:${INK}`, "Ćao Edin")
        + d("padding:1.5px;border-radius:31.5px;background:linear-gradient(135deg,rgba(255,255,255,.55),rgba(255,255,255,.08) 50%,rgba(255,255,255,.28)),#131313;box-shadow:0 0 14px rgba(242,239,230,.07)", d(`position:relative;height:320px;border-radius:30px;overflow:hidden;background:linear-gradient(160deg,#C9B8A6,#8C7B6B);${CEN}`, d("opacity:.35", I.man(160, "#141414")) + d("position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.05) 30%,#0b0b0b)") + d("position:absolute;inset:0;background:linear-gradient(127deg,rgba(255,255,255,.16),rgba(255,255,255,0) 50%)")
          + d(`position:absolute;left:14px;top:14px;border-radius:99px;padding:7px 12px;background:rgba(0,0,0,.42);box-shadow:inset 0 0 0 .33px rgba(255,255,255,.22);font-size:13px;font-weight:600;color:${INK}`, "Prošli put danas") + d(`position:absolute;left:18px;right:18px;bottom:18px;color:${INK}`, d("font-size:30px;line-height:33px;font-weight:700;letter-spacing:-.8px", "Vrijeme je za fade?") + d("margin-top:5.25px;font-size:14px;opacity:.8", "Fade · Kenan"))))
        + btn(`Zakaži ponovo${I.next()}`, { pri: 1 }) + cat("Koliko ti je kosa narasla od šišanja", "margin:5.25px 3.5px 0")
        + glass(20, d("display:flex;justify-content:space-between;align-items:center", d("font-size:15px;font-weight:700", "Kosa") + d(`font-size:13px;color:${d2}`, "~0 mm · 0 dana")) + d(`position:relative;margin:22px 0 7px;height:5.25px;border-radius:9px;background:${FILL2}`, d(`position:absolute;left:0;top:-6px;width:18px;height:18px;border-radius:50%;background:#fff;border:2px solid ${INK}`)) + d(`font-size:12px;color:${d3}`, "Danas"), "padding:12.25px 14px;"))
      + d("position:absolute;left:0;right:0;bottom:30px;display:flex;justify-content:center", d("display:flex;padding:5px;border-radius:27px;background:#151517;box-shadow:inset 0 0 0 1px rgba(255,255,255,.09),0 12px 30px rgba(0,0,0,.35)", d(`height:44px;border-radius:22px;padding:0 16px;gap:6px;background:#515151;${CEN}font-size:14px;font-weight:700;color:#fff`, `${I.home()}Početna`) + tab(I.cal()) + tab(I.man(20, "#fff")))), `${p}After`);
  }
  function page(p) {
    return `<div class="ch" id="${p}">${after(p)}
      ${d(SCREEN, header(round(I.close(12)), "") + d("flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:24px 0", d(`width:84px;height:84px;border-radius:50%;background:#000;${CEN}`, I.store(34)) + cat("Brko Barber", "margin-top:7px") + title("Kako je bilo?") + d(`font-size:15px;color:${d2}`, "Fade · Kenan · 22.12.2026. u 17:00") + d(`margin-top:3.5px;max-width:300px;font-size:12px;line-height:16px;color:${d2}`, "Ako ti se svidjelo, recenzija na Googleu puno pomaže salonu. Ako nešto nije bilo kako treba, reci salonu direktno."))
        + d(`display:flex;flex-direction:column;gap:10px;padding:10.5px 0 ${BOT - 18}px;flex:none`, btn(`${I.google()}Ostavi recenziju na Googleu`, { pri: 1, id: `${p}Goo` }) + btn(`${I.mail(18)}Reci salonu privatno`, { id: `${p}Priv` }) + btn("Ne sada", { id: `${p}No` })), `${p}Page`)}
      ${d(`position:absolute;inset:0;background:rgba(0,0,0,.6);opacity:0;${HID}`, "", `${p}Dim`)}${sheet(p)}${keyboard(p)}${toast(p)}</div><div id="${p}Tp" class="tp"></div>`;
  }

  /* ───── 3. Kenan's opened notification ───── */
  function inbox(p) {
    const row = (l, v) => d("padding:10.5px 14px", d(`font-size:13px;line-height:15.5px;color:${d2}`, l) + d(`margin-top:1.75px;font-size:15px;line-height:18px;font-weight:700;color:${INK}`, v));
    return `<div class="ch" id="${p}">${d(SCREEN, header(round(I.back()), "Obavještenja")
      + d("margin-top:10.5px;display:flex;align-items:flex-start;gap:14px", d(`width:49px;height:49px;border-radius:18px;background:${FILL};flex:none;${CEN}`, I.mail(20.8)) + d("flex:1;min-width:0", cat("22.12.2026. u 20:47 · Brko Barber") + title(`Poruka klijenta · <span id="${p}Nm">Edin Begić</span>`, "margin-top:3.5px;")))
      + d(`margin-top:14px;font-size:15px;line-height:23px;color:${INK}`, `<span id="${p}Msg">Malo krivo iza uha. Treći.</span>`)
      + glass(22, row("Klijent", "Edin Begić") + d(`height:1px;margin:0 14px;background:${FILL}`) + row("Frizer", "Kenan"), "margin-top:17.5px;padding:1.75px 0;"))}</div>`;
  }

  const mid = (n, top) => { const [x, y, w] = key[n]; return [+(x + w / 2).toFixed(1), top + y + KH / 2]; }, at = { push: [195, 359], google: [195, 667.5], priv: [195, 726.5], no: [195, 785.5],   /* page */
    field: [195, 378], cancel: [104, 769.5], send: [286, 769.5], fieldKb: [195, 226], cancelKb: [104, 512.5], sendKb: [286, 512.5], key: {} };   /* sheet: keyboard down / up */
  Object.keys(key).forEach((n) => { at.key[n] = mid(n, H - KB); });
  return { lock, page, sheet, inbox, box, KB, SH, TOP, state: { closed: box(0, 0), open: box(1, 0), kb: box(1, 1) }, at };
})();
