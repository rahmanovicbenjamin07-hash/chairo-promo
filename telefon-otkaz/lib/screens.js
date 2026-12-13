/* Screens rebuilt from dizajn.html (390×844pt), parameterized by window.CHAIRO.
   Each builder returns an HTML string; ids are what the timeline animates. */
(function () {
  const C = window.CHAIRO;
  const K = C.colors;

  const CSS = `
  .app{position:absolute;inset:0;background:${K.bgDeep};color:${K.cream};
    font-family:'${C.booking.appFont}',system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden}
  .app *{box-sizing:border-box}
  .app .grad{position:absolute;inset:0;background:linear-gradient(180deg,${K.bg},${K.bgDeep})}
  .app .scr{position:absolute;left:0;right:0;top:0;bottom:0;padding:58px 18px 110px;display:flex;flex-direction:column;gap:14px}
  .app .t{font-feature-settings:'tnum'}
  .app .r{display:flex;align-items:center;gap:10px}
  .app .sp{justify-content:space-between}
  .app .u{white-space:nowrap;text-decoration:underline;text-decoration-color:${K.accent};text-decoration-thickness:5px;
    text-underline-offset:2px;text-decoration-skip-ink:none}
  .app .ttl{font-size:28px;font-weight:600;letter-spacing:-.7px;line-height:1.3}
  .app .ttl>span.ln{display:block}
  .app .back{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center}
  .app .bar{flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.18)}
  .app .bar.on{background:${K.cream}}
  .app .cta{position:absolute;left:0;right:0;bottom:0;padding:0 18px 34px}
  .app .btn{display:flex;align-items:center;justify-content:center;width:100%;height:50px;border-radius:25px;
    background:${K.accent};color:#fff;font-size:17px;font-weight:600;letter-spacing:-.2px}
  .app .glass{background:rgba(255,255,255,.09);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),inset 0 0 0 1px rgba(255,255,255,.08);
    backdrop-filter:blur(26px) saturate(1.5);-webkit-backdrop-filter:blur(26px) saturate(1.5)}
  .app .pill{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:999px;background:rgba(255,255,255,.08);font-size:15px;font-weight:600}
  .app .wi{position:absolute;line-height:1;white-space:nowrap}
  .app .hi{position:absolute;bottom:8px;left:50%;width:134px;height:5px;margin-left:-67px;border-radius:3px;background:${K.cream}}
  .pg{position:absolute;inset:0;overflow:hidden}
  .pg .shade{position:absolute;inset:0;background:#000;opacity:0;z-index:30;pointer-events:none}
  `;

  const ARROW = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="display:block;transform:scaleX(-1)"><g fill="none" stroke="${K.cream}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12 H19 M13 6 L19 12 L13 18"/></g></svg>`;
  const SPARK = `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><g fill="none" stroke="${K.cream}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 L13.8 9.2 L20 11 L13.8 12.8 L12 19 L10.2 12.8 L4 11 L10.2 9.2 Z"/></g></svg>`;
  const SEARCH = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>`;
  const CAL = (s) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><g fill="none" stroke="${K.cream}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10 H20.5 M8 3 V7 M16 3 V7"/></g></svg>`;
  const PIN = `<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><g fill="none" stroke="${K.cream}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21 C7 15.5 5.5 12.5 5.5 9.8 C5.5 6 8.4 3.5 12 3.5 C15.6 3.5 18.5 6 18.5 9.8 C18.5 12.5 17 15.5 12 21 Z"/><circle cx="12" cy="9.8" r="2.3"/></g></svg>`;

  const u = (s) => `<span class="u">${s}</span>`;

  /* Illustrated portraits from the design (same SVG language). */
  const LOOKS = {
    kenan: { bg: ["#C9B8A6", "#8C7B6B"], shirt: "#2F3B36", skin: "#D9B79A",
      // ne-dodje-b round 2: on the 354 px home card the faceless head read as "a blank face with a dark band" (the beard). Same
      // portrait, with the dot eyes / brows / mouth the board allows (memory: "faceless; dot eyes/mouth/brows OK"), the beard a short one
      extra: `<path d="M30 40 C29 16 71 16 70 40 C64 30 36 30 30 40 Z" fill="#3A2A20"/><path d="M31 50 C32 76 68 76 69 50 C62 61 38 61 31 50 Z" fill="#3A2A20" opacity=".55"/>
        <path d="M37.5 39.5 Q42 37.2 46 39" stroke="#3A2A20" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M54 39 Q58 37.2 62.5 39.5" stroke="#3A2A20" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <circle cx="42.5" cy="44.5" r="2" fill="#2A1E16"/><circle cx="57.5" cy="44.5" r="2" fill="#2A1E16"/>
        <path d="M49 47 Q48 52 50.5 53" stroke="#A9876C" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        <path d="M44.5 59.5 Q50 62.5 55.5 59.5" stroke="#F0D9C6" stroke-width="1.8" fill="none" stroke-linecap="round"/>` },
    long: { bg: ["#BFC6BC", "#7E8A80"], shirt: "#2E5446", skin: "#E2BFA4",
      back: `<path d="M26 44 C22 72 22 98 28 116 L72 116 C78 98 78 72 74 44 C70 18 30 18 26 44 Z" fill="#4A2418"/>`, extra: "" },
    curly: { bg: ["#D8C3A8", "#A58A6C"], shirt: "#7A3A2A", skin: "#C99A7B",
      extra: [[34, 30], [44, 22], [56, 21], [66, 28], [70, 39], [30, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9.5" fill="#241913"/>`).join("") },
    short: { bg: ["#AEB7C2", "#6F7B88"], shirt: "#1F2A3A", skin: "#E8C4A8",
      extra: `<path d="M29 42 C27 14 73 14 71 42 C68 28 60 24 50 24 C40 24 32 28 29 42 Z" fill="#6B4A2E"/>` },
  };
  function portrait(look, w, h) {
    const L = LOOKS[look];
    return `<div aria-hidden="true" style="position:relative;width:${w}px;height:${h}px;overflow:hidden;background:${L.bg[1]}">
      <div style="position:absolute;left:-6%;top:-6%;width:112%;height:112%;filter:blur(1.2px)">
        <div style="position:absolute;inset:0;background:linear-gradient(160deg,${L.bg[0]},${L.bg[1]})"></div>
        <div style="position:absolute;left:55%;top:-10%;width:60%;height:70%;background:radial-gradient(circle,rgba(255,240,220,.55),transparent 60%)"></div>
        <div style="position:absolute;left:8%;top:10%;width:84%;height:94%">
          <svg viewBox="0 0 100 120" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" style="position:absolute;left:0;top:0;display:block">
            ${L.back || ""}
            <path d="M4 124 C6 94 26 84 50 84 C74 84 94 94 96 124 Z" fill="${L.shirt}"/>
            <rect x="42" y="64" width="16" height="24" fill="${L.skin}" style="filter:brightness(.82)"/>
            <ellipse cx="50" cy="46" rx="20" ry="24" fill="${L.skin}"/>
            <ellipse cx="44" cy="40" rx="8" ry="11" fill="#fff" style="opacity:.16"/>
            ${L.extra}
          </svg></div></div>
      <div style="position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.10) 1px,transparent 1.2px),radial-gradient(rgba(0,0,0,.16) 1px,transparent 1.2px);background-size:3px 3px,4px 4px;background-position:0 0,1px 2px;mix-blend-mode:overlay"></div>
      <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,transparent 55%,rgba(0,0,0,.28) 100%)"></div>
    </div>`;
  }

  /* ---------------- Lock screen ---------------- */
  const BUBBLE = `<svg width="24" height="22" viewBox="0 0 24 22" aria-hidden="true"><path d="M12 1C5.9 1 1 5.1 1 10.1c0 2.9 1.6 5.4 4.1 7.1-.2 1.5-1 2.9-2.2 3.8 2.3 0 4.3-.9 5.6-2.2 1.1.3 2.3.4 3.5.4 6.1 0 11-4.1 11-9.1S18.1 1 12 1z" fill="#fff"/></svg>`;
  const LOCK_CSS = `
  .lk{position:absolute;inset:0;font-family:-apple-system,system-ui,sans-serif;color:#fff;overflow:hidden}
  .lk .wp{position:absolute;inset:-40px;background:
    radial-gradient(60% 38% at 18% 88%,#1b2754 0%,transparent 70%),
    radial-gradient(55% 34% at 88% 66%,#35184a 0%,transparent 70%),
    radial-gradient(70% 45% at 50% 6%,#0f1530 0%,transparent 75%),#04050a}
  .lk .lock{position:absolute;top:60px;left:50%;margin-left:-8px}
  .lk .ldate{position:absolute;top:86px;left:0;right:0;text-align:center;font-weight:600;font-size:21px;color:rgba(255,255,255,.82)}
  .lk .ltime{position:absolute;top:108px;left:0;right:0;text-align:center;font-weight:700;font-size:106px;line-height:1;
    letter-spacing:-2px;color:rgba(255,255,255,.92);font-feature-settings:'tnum'}
  .lk .nl{position:absolute;inset:0}
  .lk .nf{position:absolute;left:9px;right:9px;top:0;height:72px;border-radius:23px;display:flex;align-items:center;gap:10px;
    padding:0 14px 0 12px;background:rgba(72,72,84,.44);backdrop-filter:blur(24px) saturate(170%);-webkit-backdrop-filter:blur(24px) saturate(170%);
    box-shadow:inset 0 .5px 0 rgba(255,255,255,.14);opacity:0}
  .lk .nf .ai{width:38px;height:38px;border-radius:9px;flex:none;background:linear-gradient(#6ef07f,#1fc33a);display:flex;align-items:center;justify-content:center}
  .lk .nf .tx{flex:1;min-width:0}
  .lk .nf .h{display:flex;justify-content:space-between;align-items:baseline;font-weight:600;font-size:15px}
  .lk .nf .h span:last-child{font-weight:400;font-size:13px;color:rgba(255,255,255,.55)}
  .lk .nf .m{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:rgba(255,255,255,.92)}
  .lk .qb{position:absolute;bottom:46px;width:50px;height:50px;border-radius:50%;background:rgba(60,60,70,.5);
    backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);display:flex;align-items:center;justify-content:center}
  `;
  function lock() {
    const L = C.lock;
    const notes = [];
    for (let i = 0; i < L.count; i++) {
      const [n, m] = L.messages[i % L.messages.length];
      notes.push(`<div class="nf" id="nf${i}"><div class="ai">${BUBBLE}</div><div class="tx"><div class="h"><span>${n}</span><span>${L.stamp}</span></div><div class="m">${m}</div></div></div>`);
    }
    return `<div class="lk" id="lk"><div class="wp" id="lk-wp"></div>
      <svg class="lock" width="16" height="20" viewBox="0 0 16 20" fill="none" aria-hidden="true"><rect x="1" y="8.5" width="14" height="10.5" rx="2.5" fill="#fff" fill-opacity=".85"/><path d="M4 8.5V5.5a4 4 0 018 0v3" stroke="#fff" stroke-opacity=".85" stroke-width="2"/></svg>
      <div class="ldate">${L.date}</div><div class="ltime">${L.time}</div>
      <div class="nl" id="lk-nl">${notes.join("")}</div>
      <div class="qb" style="left:46px"><svg width="20" height="24" viewBox="0 0 20 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M5 2h10v4l-2 4v12H7V10L5 6z"/><path d="M10 13v3"/></svg></div>
      <div class="qb" style="right:46px"><svg width="24" height="20" viewBox="0 0 24 20" fill="none" stroke="#fff" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M2 6h4l2-3h8l2 3h4v12H2z"/><circle cx="12" cy="11.5" r="3.8"/></svg></div>
    </div>`;
  }

  /* ---------------- Booking flow (bsaas-app booking-flow-modal) ----------------
     One screen: header, step bars, the typed title, the step body and the
     button. Geometry in points, from Screen (top inset 47 + 12, padding 18),
     ServicePicker, DayTimeWheels and DrumWheel. */
  const INK2 = "rgba(242,239,230,0.6)";
  const FILL = "rgba(255,255,255,0.08)";
  const CARD = "rgba(255,255,255,0.09)";
  const GEO = {
    titleTop: 133, lineH: 36,
    card: { left: 97, top: 272, w: 196, h: 256, step: 171 },
    infoTop: 558, dotsTop: 665,
    service: { top: 279, h: 360, row: 72, band: 90, left: 34, right: 36, font: 32 },
    day: { top: 292, h: 310, row: 50, left: 32, width: 130, font: 22 },
    time: { top: 292, h: 310, row: 62, left: 156, width: 200, font: 62 },
    timeBand: 104,
  };

  // A title line as the app draws it: word by word, a picked value on a 5pt accent bar.
  function titleHTML(parts, size) {
    const lh = Math.round(size * 1.3);
    let html = "";
    parts.forEach((part) => {
      const marked = typeof part !== "string";
      const value = marked ? part.mark : part;
      const words = value.split(/(?<= )/);
      words.forEach((word, i) => {
        const label = word.replace(/ /g, "&nbsp;");
        if (!marked) html += `<span>${label}</span>`;
        else html += `<span style="position:relative;display:inline-block"><span style="position:absolute;left:0;right:${i === words.length - 1 ? 0 : -1}px;height:5px;bottom:${Math.round(size * 0.1)}px;background:${K.accent}"></span><span style="position:relative">${label}</span></span>`;
      });
    });
    return `<div style="white-space:nowrap;font-size:${size}px;line-height:${lh}px;letter-spacing:-.7px;font-weight:600">${html}</div>`;
  }

  // DrumWheel: rows on a snapping list; the timeline poses each row.
  function drum(id, items, g, align) {
    const inset = (g.h - g.row) / 2;
    const lh = Math.min(Math.round(g.font * 1.08), g.row);
    const right = align === "right";
    const rows = items.map((it, i) => `
      <div id="${id}${i}" style="position:absolute;left:0;right:0;top:${inset}px;height:${g.row}px;display:flex;flex-direction:column;justify-content:center;opacity:0">
        <div id="${id}${i}l" class="t" style="transform-origin:${right ? "right" : "left"} center;font-size:${g.font}px;line-height:${lh}px;letter-spacing:${(-g.font * 0.045).toFixed(2)}px;font-weight:700;white-space:nowrap;${right ? "text-align:right" : ""}">${it.label}</div>
        ${it.sub != null ? `<div class="t" style="font-size:14px;line-height:18px;color:${INK2};white-space:nowrap;font-weight:400;${right ? "text-align:right" : ""}">${it.sub}${it.strong ? ` · <span style="font-weight:600;color:${K.cream}">${it.strong}</span>` : ""}</div>` : ""}
      </div>`).join("");
    return `<div id="${id}" style="position:absolute;left:${g.left}px;${g.width ? `width:${g.width}px` : `right:${g.right}px`};top:${g.top}px;height:${g.h}px;overflow:hidden">${rows}</div>`;
  }

  function chip(label, icon) {
    return `<span class="r" style="gap:6px;padding:8px 13px;border-radius:999px;background:${FILL};font-size:13px;font-weight:700;white-space:nowrap;line-height:16px">${icon || ""}${label}</span>`;
  }

  function flow() {
    const B = C.booking;
    const cards = B.barbers.map((b, i) => `
      <div id="bc${i}" data-layout-allow-overflow style="position:absolute;left:${GEO.card.left}px;top:${GEO.card.top}px;width:196px;height:256px;border-radius:30px;overflow:hidden;box-shadow:0 24px 50px rgba(0,0,0,.45)">${portrait(b.look, 196, 256)}</div>`).join("");
    const infos = B.barbers.map((b, i) => `
      <div id="bi${i}" style="position:absolute;left:0;right:0;top:0;display:flex;flex-direction:column;align-items:center;opacity:0">
        <div style="font-size:30px;font-weight:700;letter-spacing:-.7px;line-height:36px">${b.name}</div>
        <div style="font-size:14px;color:${INK2};line-height:18px">${b.sub}</div>
        <div style="margin-top:10px;height:30px;display:flex;align-items:center;padding:0 12px;border-radius:999px;background:${FILL};color:${INK2};font-size:13px;font-weight:700">${b.next}</div>
      </div>`).join("");
    const dots = B.barbers.map((_, i) => `<span id="bd${i}" style="display:block;width:6px;height:6px;border-radius:3px;background:${K.cream};opacity:.22"></span>`).join("");

    const chips = B.chips.map((c, i) => {
      const on = i === B.activeChip;
      return `<span class="r" style="flex-shrink:0;gap:5px;padding:9px 15px;border-radius:999px;font-size:14px;font-weight:600;line-height:18px;${on ? `background:${K.cream};color:${K.bg}` : `background:${FILL}`}">${c.label}${on && c.count ? `<span style="opacity:.5">${c.count}</span>` : ""}</span>`;
    }).join("");
    const sv = GEO.service;
    const svc = drum("sv", B.services.map((x) => ({ label: x.name, sub: x.sub, strong: x.price })), sv);

    const dayDrum = drum("dw", B.days.map((d) => ({ label: d.label, sub: d.sub })), GEO.day);
    const tStart = drum("ta", B.timesStart.map((x) => ({ label: x })), GEO.time, "right");
    const tPick = drum("tb", B.timesPick.map((x) => ({ label: x })), GEO.time, "right");
    const notes = [0, 1, 2].map((i) => `<div id="fn${i}" class="t" style="position:absolute;left:0;right:0;top:0;text-align:center;font-size:15px;line-height:19px;font-weight:600;opacity:0"></div>`).join("");

    return `<div class="app" id="flow"><div class="grad"></div>
      <div style="position:absolute;left:18px;right:18px;top:59px;height:42px" class="r sp">
        <span class="back">${ARROW}</span>
        <span style="position:relative;width:30px;height:16px">${[1, 2, 3].map((n) => `<span id="cnt${n}" class="t" style="position:absolute;right:0;top:0;font-size:13px;line-height:16px;font-weight:600;opacity:${n === 1 ? 0.55 : 0}">${n}/3</span>`).join("")}</span>
      </div>
      <div class="r" style="position:absolute;left:18px;right:18px;top:115px;gap:6px">${[1, 2, 3].map((n) => `<span id="bar${n}" class="bar${n === 1 ? " on" : ""}"></span>`).join("")}</div>
      <div id="stepview" style="position:absolute;inset:0">
        <div id="title" style="position:absolute;left:18px;right:18px;top:${GEO.titleTop}px">
          <div id="tl0" style="position:relative;height:${GEO.lineH}px"></div>
          <div id="tl1" style="position:relative;height:${GEO.lineH}px"></div>
          <div id="tl2" style="position:relative;height:${GEO.lineH}px"></div>
        </div>
        <div id="b-barber" style="position:absolute;inset:0">${cards}
          <div style="position:absolute;left:0;right:0;top:${GEO.infoTop}px;height:94px">${infos}</div>
          <div class="r" style="position:absolute;left:0;right:0;top:${GEO.dotsTop}px;justify-content:center;gap:6px">${dots}</div>
        </div>
        <div id="b-service" style="position:absolute;inset:0;visibility:hidden">
          <div style="position:absolute;left:0;right:0;top:219px;height:52px;display:flex;align-items:center;gap:6px;padding:0 18px;overflow:hidden">${chips}</div>
          <div style="position:absolute;left:14px;right:14px;top:${sv.top + (sv.h - sv.band) / 2}px;height:${sv.band}px;border-radius:30px;background:${CARD}"></div>
          ${svc}
          <div class="r" style="position:absolute;left:0;right:0;top:${sv.top + sv.h + 16}px;justify-content:center">${chip(B.searchLabel, SEARCH.replace('width="16" height="16"', 'width="14" height="14"'))}</div>
        </div>
        <div id="b-time" style="position:absolute;inset:0;visibility:hidden">
          <div style="position:absolute;left:14px;right:14px;top:${GEO.time.top + (GEO.time.h - GEO.timeBand) / 2}px;height:${GEO.timeBand}px;border-radius:30px;background:${CARD}"></div>
          ${dayDrum}${tStart}${tPick}
          <div class="r" style="position:absolute;left:0;right:0;top:${GEO.time.top + GEO.time.h + 16}px;justify-content:center">${chip(B.otherDate, CAL(15))}</div>
          <div style="position:absolute;left:18px;right:18px;top:${GEO.time.top + GEO.time.h + 60}px;height:19px">${notes}</div>
          <div style="position:absolute;left:0;right:0;top:${GEO.time.top + GEO.time.h + 83}px;text-align:center;font-size:12px;line-height:16px;color:${INK2}">${B.onlyFree}</div>
        </div>
      </div>
      <div class="cta"><div class="btn" id="cta" style="position:relative">
        <span id="cta0">${B.continueLabel}</span><span id="cta1" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0">${B.bookLabel}</span></div></div>
      <div class="hi"></div></div>`;
  }

  /* ---------------- Zakazano (the confirmed screen) ---------------- */
  function done() {
    const B = C.booking, D = B.done;
    const kenan = B.barbers[B.barberPick];
    const day = B.days[B.dayPick];
    const time = B.timesPick[B.timePick];
    const rows = D.rows.map(([k, v], i) => `<div class="r sp" style="padding:12px 0;${i ? "border-top:1px solid rgba(255,255,255,.08)" : ""}"><span style="font-size:15px;color:${INK2}">${k}</span><span class="t" style="font-size:15px;font-weight:600">${v}</span></div>`).join("");
    return `<div class="app" id="done" style="opacity:0;visibility:hidden"><div class="grad"></div>
      <div style="position:absolute;left:18px;right:18px;top:93px;display:flex;flex-direction:column;gap:12px">
        <div class="r rise" style="gap:14px">
          <span id="dn-check" style="width:52px;height:52px;border-radius:50%;background:${K.accent};display:flex;align-items:center;justify-content:center;flex-shrink:0">
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path id="dn-tick" d="M5 12.5 L10 17.5 L19 7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          <div class="rise2" style="flex:1">
            <div style="font-size:15px;line-height:19px;color:${INK2}">${D.label}</div>
            ${titleHTML([D.seeYou], 32)}
            ${titleHTML([day.phrase[0], { mark: day.phrase[1] }, " u ", { mark: time }, "."], 32)}
          </div></div>
        <div class="rise3" style="border-radius:26px;padding:16px 18px;background:${CARD}">
          <div class="r" style="gap:12px;padding-bottom:14px;border-bottom:1px solid rgba(255,255,255,.08)">
            <span style="display:block;width:48px;height:48px;border-radius:50%;overflow:hidden;flex-shrink:0">${portrait(kenan.look, 48, 48)}</span>
            <div style="flex:1"><div style="font-size:17px;font-weight:700">${kenan.name}</div><div style="font-size:13px;color:${INK2}">${D.service}</div></div>
            <span class="t" style="font-size:18px;font-weight:700">${D.price}</span></div>
          ${rows}
          <div class="r sp" style="gap:12px;padding-top:14px;border-top:1px solid rgba(255,255,255,.08)">
            <div><div style="font-size:13px;color:${INK2}">${D.whereLabel}</div><div style="font-size:16px;font-weight:700">${D.where}</div></div>
            ${chip(D.directions, PIN)}</div>
        </div></div>
      <div class="cta rise4">
        <div class="btn" style="background:${FILL};color:${K.cream};gap:8px;margin-bottom:10px">${CAL(17)}${D.calendar}</div>
        <div class="btn">${D.button}</div></div>
      <div class="hi"></div></div>`;
  }

  function injectCss() {
    const s = document.createElement("style");
    s.textContent = CSS + LOCK_CSS;
    document.head.appendChild(s);
  }

  /* Reveal a screen and stagger its items in (owner 2026-12-11: "fully renders, then staggers… on all videos").
     With immediateRender:false a stagger tween's from-state only applies when THAT tween starts, so the moment the screen
     shows, every item sat at full opacity, then blinked to 0 and faded in. reveal() hides the items 2 ms before the screen
     shows (seek-safe fromTo), then shows the screen and staggers them. Always use it (or the same pre-hide) for a screen
     or card whose children fade in after it appears. Default items = the Zakazano screen: .rise .rise2 .rise3 .rise4.
       Screens.reveal(tl, "#done", t)  or  Screens.reveal(tl, "#x", t, { items: [[".a", 0.06], [".b", 0.14]], y: 18 }) */
  function reveal(tl, sel, t, o = {}) {
    const IR = { immediateRender: false };
    const items = o.items || [[".rise", 0.06], [".rise2", 0.14], [".rise3", 0.24], [".rise4", 0.34]];
    const y = o.y ?? -25, all = items.map(([s]) => `${sel} ${s}`).join(", ");
    tl.fromTo(all, { opacity: 0, y }, { opacity: 0, y, duration: 0.001, ...IR }, t - 0.002);
    tl.fromTo(sel, { autoAlpha: 0 }, { autoAlpha: 1, duration: o.fade ?? 0.01, ...IR }, t);
    items.forEach(([s, d]) => tl.fromTo(`${sel} ${s}`, { opacity: 0, y }, { opacity: 1, y: 0, duration: o.dur ?? 0.38, ease: "power3.out", ...IR }, t + d));
  }

  function injectCss() {
    const s = document.createElement("style");
    s.textContent = CSS + LOCK_CSS;
    document.head.appendChild(s);
  }

  window.Screens = { injectCss, lock, flow, done, drum, titleHTML, GEO, portrait, reveal };
})();
