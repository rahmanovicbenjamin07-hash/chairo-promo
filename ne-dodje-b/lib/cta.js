/* lib/cta.js — the Chairo end CTA + brand close, one component for every film.

   Two modes, one look (dark ground, "Besplatno / za tvoj salon" kicker, FRIZER typed, big 3D FRIZER, yellow chip,
   a stream of people who sent it, then the chair logo draws itself, "Chairo", two lines, chairo.app):
     mode "comment"  a comment pill: "Dodaj komentar…" → FRIZER typed → sent → "Napiši / FRIZER / u komentar"
                     (sletis-s-mora v10, poziv/, komentar/)
     mode "dm"       a generic DM thread with "Chairo": "Poruka…" → FRIZER typed → sent bubble + "Poslano" →
                     "Pošalji nam / FRIZER / u DM" (koliko-je-fade v11)

   Three calls, all driven by the voice (no hand-typed film seconds; only the component's own short durations):
     config.js   vo:   [...yourLines, ...ChairoCTA.vo(Z.cta)]            the CTA voice lines (shared recordings in assets/vo/cta/)
                 cues: Object.assign(c, ChairoCTA.cues(L, Z.cta, { start: L.e("v04") + 0.25 }))
                       → cta, ctaFree, ctaIn, ctaKeys[], ctaPost, ctaFinal, ctaChip, brand, endIn, endLogo, endWord,
                         endLines, endLine2, endUrl, filmEnd (build.mjs sets the film length from filmEnd)
     lib/film.js ChairoCTA.mount(document.querySelector("#root"), Z.cta);  ChairoCTA.animate(tl, T.cues, Z.cta);

   Z.cta options (all optional except mode): mode, ask (true: the "Hoćeš li je za svoj salon?" line first),
   closeLines ["…", "…"], word "Chairo", url "chairo.app", names [...], words [...], lines { l1, l2 } (the words above /
   below the big FRIZER), kicker ["Besplatno", "za tvoj salon"], chip, gold, bpm (snap the brand close to the beat),
   hold (min seconds after the last word before the brand close), zIndex, fontBase ("assets/fonts/").
   Loads in the browser AND in build.mjs's vm (no document access at load time). Seek-safe: no Math.random, only tl.*. */
(function (root) {
  const DEF = {
    comment: {
      place: "Dodaj komentar…", l1: "Napiši", l2: "u komentar",
      say: "Napiši frizer u komentar… | i dobij je besplatno!", file: "assets/vo/cta/cta-comment.mp3",
    },
    dm: {
      place: "Poruka…", l1: "Pošalji nam", l2: "u DM", thread: "Chairo", seen: "Poslano",
      say: "Pošalji nam frizer u di-em… | i dobij je besplatno!", file: "assets/vo/cta/cta-dm.mp3",
    },
    ask: { say: "Hoćeš li je za svoj salon?", file: "assets/vo/cta/cta-ask.mp3" },
    kicker: ["Besplatno", "za tvoj salon"], chip: "besplatno za tvoj salon", gold: "#E8C46A",
    // the people who sent FRIZER (koliko-je-fade v4 / poziv / komentar handles; never the film's own salon)
    names: ["salon.ena", "Studio Amar", "barber_almir", "salon.lejla", "Kod Sende", "fade.house", "Damir Barber", "salon_hana", "frizer.edo",
      "barbershop.tz", "Beauty Ajla", "Salon Lana", "berberin.sa", "cuts.by.armin", "salon.amina", "frizer_jasmin", "barber.ze", "studio.nera",
      "the.fade.mo", "salon.medina", "frizerka.selma", "adi.barber", "barbershop.bl", "salon_irma"],
    words: ["FRIZER", "FRIZER", "FRIZER!", "frizer", "FRIZER"],
    avatarColors: ["#E8C46A", "#9FC2B8", "#E39A6E", "#B9A8D6", "#8FB3E0", "#F2EFE6", "#C89B6D"],
    word: "Chairo", url: "chairo.app", closeLines: ["Šišaj.", "Ne dopisuj se."],
  };
  // the chair logo (viewBox 232 262 560 500), same paths as #e-logo in the design file
  const CHAIR = [
    "M337 462V362C337 342.109 344.902 323.032 358.967 308.967C373.032 294.902 392.109 287 412 287H612C631.891 287 650.968 294.902 665.033 308.967C679.098 323.032 687 342.109 687 362V462",
    "M612 587V537C612 522.166 616.399 507.666 624.64 495.332C632.881 482.999 644.594 473.386 658.299 467.709C672.003 462.032 687.083 460.547 701.632 463.441C716.18 466.335 729.544 473.478 740.033 483.967C750.522 494.456 757.665 507.82 760.559 522.368C763.453 536.917 761.968 551.997 756.291 565.701C750.614 579.406 741.001 591.119 728.668 599.36C716.334 607.601 701.834 612 687 612V687H337V612C322.166 612 307.666 607.601 295.332 599.36C282.999 591.119 273.386 579.406 267.709 565.701C262.032 551.997 260.547 536.917 263.441 522.368C266.335 507.82 273.478 494.456 283.967 483.967C294.456 473.478 307.82 466.335 322.368 463.441C336.917 460.547 351.997 462.032 365.701 467.709C379.406 473.386 391.119 482.999 399.36 495.332C407.601 507.666 412 522.166 412 537V587",
    "M412 512H612", "M387 687V737", "M637 687V737",
  ];
  const chairSvg = (size, color, sw, id) => `<svg ${id ? `id="${id}" ` : ""}width="${size}" height="${Math.round(size * 0.893)}" viewBox="232 262 560 500" fill="none" stroke="${color}" stroke-width="${sw || 45}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CHAIR.map((d) => `<path d="${d}"/>`).join("")}</svg>`;
  const opt = (o) => Object.assign({ mode: "comment", ask: true, hold: 1.4 }, o || {});

  /* ---------- 1. voice lines (config.js) ---------- */
  function vo(o) {
    o = opt(o);
    const m = DEF[o.mode]; if (!m) throw new Error(`ChairoCTA: unknown mode "${o.mode}" (comment | dm)`);
    const out = [];
    if (o.ask) out.push({ id: "ctaAsk", who: "cta", gap: o.askGap ?? 0.3, say: DEF.ask.say, file: DEF.ask.file, noCap: true });
    out.push({ id: "ctaLine", who: "cta", gap: o.lineGap ?? 0.15, say: m.say, file: m.file, noCap: true });
    return out;
  }

  /* ---------- 2. cues from the voice (config.js cues(L)) ----------
     at.start = when the dark ground starts coming down (the film decides: e.g. L.e(<last line>) + 0.25) */
  function cues(L, o, at) {
    o = opt(o);
    const dm = o.mode === "dm", line = "ctaLine", c = {};
    if (o.quick) {
      /* quick + glass (preko-puta v2/v3; ne-dodje-b round 7): the glass comes down at start, then ONE block at ctaAll, no stagger:
         Napiši / FRIZER / u komentar, the offer line (o.offer), "još N mjesta" in plain type, the url. The CTA voice reads over it
         (the spoken ask is not written). o.count = { from, to, word, at, step, roll }: the number ticks down from → to.
         No brand close (preko-puta's ending): the block holds to the last frame, o.hold s after the voice ends. */
      c.cta = at.start; c.ctaType = c.cta + 0.08; c.ctaAll = c.cta + 0.3;
      // round 7: count.word = the CTA-voice word the ticks start on (her last words), count.at = offset from it; else from ctaAll
      if (o.count) { const k = o.count, n = k.from - k.to, t0 = (k.word ? L.w(line, k.word) : c.ctaAll) + (k.at ?? 0.75); c.ctaCount = Array.from({ length: n }, (_, i) => t0 + i * (k.step ?? 0.42)); }
      const last = (() => { try { return L.e(line); } catch (e) { return c.ctaAll + 2.5; } })();   // no voice: hold from the block
      c.filmEnd = Math.max(last + (o.hold ?? 1.2), c.ctaAll + 2.5, (c.ctaCount ? c.ctaCount[c.ctaCount.length - 1] + (o.count.roll ?? 0.34) + 0.9 : 0));
      return c;
    }
    const B = o.bpm ? 60 / o.bpm : 0, snap = (t, notBefore) => { if (!B) return t; let s = Math.round(t / B) * B; if (s < notBefore) s = Math.ceil(t / B) * B; return s; };
    const word = (id, ws) => { for (const w of ws) { try { return L.w(id, w); } catch (e) { /* next spelling */ } } throw new Error(`ChairoCTA: none of ${ws.join(" / ")} in ${id}`); };
    c.cta = at.start;
    c.ctaFree = o.ask ? Math.max(c.cta + 0.3, L.s("ctaAsk") + 0.05) : c.cta + 0.3;    // kicker "Besplatno / za tvoj salon"
    c.ctaIn = dm ? Math.max(c.ctaFree + 0.9, L.s(line) - 0.35) : Math.max(c.ctaFree + 0.3, L.s(line) - 0.25); // the thread / the comment pill
    const k0 = Math.max(L.w(line, "frizer") - 0.05, c.ctaIn + 0.45);
    c.ctaKeys = [0, 1, 2, 3, 4, 5].map((i) => k0 + i * 0.085);                         // F R I Z E R typed with the word
    c.ctaPost = dm ? Math.max(word(line, ["di-em", "DM", "dm", "diem"]) + 0.05, c.ctaKeys[5] + 0.3)  // sent on "DM"
      : Math.max(word(line, ["i dobij", "dobij"]) - 0.1, c.ctaKeys[5] + 0.3);             // sent as "i dobij" starts
    c.ctaFinal = c.ctaPost + (dm ? 0.65 : 0.45);                                           // big FRIZER lands
    c.ctaChip = Math.max(L.w(line, "besplatno") - 0.05, c.ctaFinal + 0.45);                // the yellow chip on "besplatno"
    // brand close: FRIZER readable ≥ 2.8 s, the chip settled ≥ 2 s, and never before the line has ended + hold
    c.brand = snap(Math.max(L.e(line) + o.hold, c.ctaFinal + 2.8, c.ctaChip + 2.45), L.e(line));
    c.endIn = c.brand;                 // the synth music resolves here (build.mjs)
    c.endLogo = c.brand + 0.25;        // the chair draws once the CTA has lifted away (never strokes over FRIZER)
    c.endWord = c.endLogo + 0.4; c.endLines = c.endLogo + 0.65; c.endLine2 = c.endLogo + 0.85; c.endUrl = c.endLogo + 1.0;
    c.filmEnd = c.endUrl + 2.1;        // the close holds ~2 s, then the film ends
    return c;
  }

  /* ---------- 3. DOM + CSS (lib/film.js) ---------- */
  let S = null;
  function css(o) {
    const C = (root.CHAIRO && root.CHAIRO.colors) || {}, ink = C.bg || "#141414", cream = C.cream || "#F2EFE6", gold = o.gold || DEF.gold, fb = o.fontBase ?? "assets/fonts/";
    const ff = [400, 600, 700, 800].map((w) => `@font-face{font-family:"Plus Jakarta Sans";font-weight:${w};src:url(${fb}plus-jakarta-sans-latin-ext-${w}-normal.woff2) format("woff2");unicode-range:U+0100-02AF}@font-face{font-family:"Plus Jakarta Sans";font-weight:${w};src:url(${fb}plus-jakarta-sans-latin-${w}-normal.woff2) format("woff2")}`).join("");
    return `${ff}
.cc{position:absolute;inset:0;z-index:${o.zIndex ?? 60};visibility:hidden;opacity:0;color:${cream};font-family:"Plus Jakarta Sans",system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden}
.cc .cc-ground{position:absolute;inset:0;background:${ink};opacity:0}
.cc .cc-av{border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-weight:800;color:${ink}}
.cc .cc-stream{position:absolute;inset:0;isolation:isolate}
.cc .cc-cm{position:absolute;left:0;top:0;display:flex;align-items:center;gap:16px;padding:16px 26px 16px 16px;border-radius:36px;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.12);white-space:nowrap;opacity:0}
.cc .cc-cm .cc-av{width:58px;height:58px;font-size:26px}
.cc .cc-cm .n{font-size:22px;font-weight:600;color:rgba(242,239,230,.6);line-height:1.1}
.cc .cc-cm .w{font-size:32px;font-weight:800;letter-spacing:-.5px;line-height:1.15}
.cc .cc-kt{position:absolute;left:0;right:0;text-align:center;opacity:0;z-index:2}
.cc .cc-free .a{font-size:150px;font-weight:800;letter-spacing:-6px;line-height:1}
.cc .cc-free .b{font-size:58px;font-weight:700;letter-spacing:-1.5px;color:rgba(242,239,230,.75);margin-top:18px}
.cc .cc-free .m{display:flex;justify-content:center;margin-bottom:40px}
.cc .cc-l{font-size:76px;font-weight:700;letter-spacing:-2.5px;color:rgba(242,239,230,.85)}
.cc .cc-chip span{display:inline-flex;align-items:center;height:84px;padding:0 38px;border-radius:42px;background:${gold};color:${ink};font-size:42px;font-weight:800;letter-spacing:-1px}
.cc .cc-pill{display:flex;align-items:center;gap:22px;background:#262628;box-shadow:0 0 0 2px rgba(242,239,230,.16),0 30px 70px rgba(0,0,0,.45)}
.cc .cc-pill .f{flex:1;position:relative;display:flex;align-items:center;font-weight:800;letter-spacing:1px}
.cc .cc-pill .ph{position:absolute;left:0;color:rgba(242,239,230,.42);font-weight:600;letter-spacing:-.5px;white-space:nowrap}
.cc .cc-pill .car{display:inline-block;background:${gold};margin-left:4px;border-radius:3px}
.cc .cc-pill .go{border-radius:50%;background:${gold};display:flex;align-items:center;justify-content:center;flex:none}
.cc .cc-pill .k{display:none}
.cc.comment .cc-pill{position:absolute;z-index:2;left:90px;top:1000px;width:900px;height:124px;border-radius:62px;padding:0 16px 0 18px;opacity:0}
.cc.comment .cc-pill .cc-av{width:84px;height:84px;background:${cream}}
.cc.comment .cc-pill .f{height:70px;font-size:46px}
.cc.comment .cc-pill .car{width:5px;height:54px}
.cc.comment .cc-pill .go{width:92px;height:92px}
.cc .cc-dm{position:absolute;z-index:2;left:50px;top:430px;width:980px;height:880px;border-radius:60px;background:#1E1E20;box-shadow:0 0 0 2px rgba(242,239,230,.12),0 30px 70px rgba(0,0,0,.45);opacity:0}
.cc .cc-dm .hd{position:absolute;left:0;right:0;top:0;height:170px;display:flex;align-items:center;gap:24px;padding:0 34px;border-bottom:2px solid rgba(242,239,230,.08)}
.cc .cc-dm .hd .cc-av{width:110px;height:110px;background:${cream}}
.cc .cc-dm .nm{font-size:64px;font-weight:800;letter-spacing:-1px}
.cc .cc-dm .sent{position:absolute;right:40px;bottom:300px;padding:30px 60px 36px;border-radius:60px 60px 16px 60px;background:${gold};color:${ink};font-size:120px;font-weight:800;letter-spacing:1px;opacity:0;transform-origin:100% 100%}
.cc .cc-dm .seen{position:absolute;right:46px;bottom:236px;font-size:38px;font-weight:600;color:rgba(242,239,230,.5);opacity:0}
.cc.dm .cc-pill{position:absolute;left:30px;right:30px;bottom:30px;height:170px;border-radius:85px;padding:0 16px 0 40px;background:#2C2C2F;box-shadow:0 0 0 2px rgba(242,239,230,.12)}
.cc.dm .cc-pill .f{height:90px;font-size:72px}
.cc.dm .cc-pill .car{width:6px;height:76px}
.cc.dm .cc-pill .go{width:130px;height:130px}
.cc .cc-bigw{position:absolute;inset:0;z-index:2;perspective:1600px;perspective-origin:540px 950px;opacity:0}
.cc .cc-big{position:absolute;left:0;right:0;top:720px;height:240px;transform-style:preserve-3d}
.cc .cc-big .L{position:absolute;left:0;right:0;top:0;text-align:center;font-size:220px;font-weight:800;letter-spacing:-6px;line-height:1}
.cc .cc-brand{position:absolute;inset:0;z-index:3;visibility:hidden}
.cc .cc-wrap{position:absolute;left:0;right:0;top:460px;display:flex;flex-direction:column;align-items:center}
.cc .cc-logo{width:300px;height:268px}
.cc .cc-word{font-weight:800;font-size:104px;letter-spacing:-4px;margin-top:40px;opacity:0}
.cc .cc-line{font-weight:700;font-size:72px;letter-spacing:-2.4px;line-height:1.12;opacity:0;text-align:center}
.cc .cc-l0{margin-top:70px}
.cc .cc-url{font-weight:600;font-size:42px;letter-spacing:-.5px;color:rgba(242,239,230,.85);margin-top:48px;opacity:0}
.cc.glass .cc-ground{background:rgba(11,11,11,${o.glassDark ?? 0.5});-webkit-backdrop-filter:blur(${o.glassBlur ?? 22}px) saturate(.85);backdrop-filter:blur(${o.glassBlur ?? 22}px) saturate(.85)}
/* round 7 (ne-dodje-b): the quick block is ONE centred column, three levels: the instruction (Napiši / FRIZER / u komentar),
   the offer + the counter as plain type, the small link. Every line box has a fixed px height and line-height: no baseline drift. */
.cc .cc-q{position:absolute;left:0;right:0;top:0;bottom:0;z-index:2;text-align:center}
.cc .cc-qc{position:absolute;left:0;right:0;top:${o.quickTop ?? 470}px;display:flex;flex-direction:column;align-items:center;opacity:0}
.cc .cc-q .ln{white-space:nowrap;color:${cream}}
.cc .cc-q .s{font-size:80px;font-weight:700;letter-spacing:-2.4px;height:92px;line-height:92px}
.cc .cc-q .big{font-size:232px;font-weight:800;letter-spacing:-7px;height:236px;line-height:236px;padding-left:7px;text-shadow:0 3px 0 #b98a45,0 6px 0 #9a6f35,0 9px 0 #7a5527,0 12px 0 #5e3f1c,0 26px 40px rgba(0,0,0,.55)}
.cc .cc-q .of{font-size:56px;font-weight:600;letter-spacing:-1.2px;height:72px;line-height:72px;margin-top:70px;color:rgba(242,239,230,.94)}
.cc .cc-q .ccn{display:flex;justify-content:center;align-items:flex-start;font-size:36px;font-weight:600;letter-spacing:-.6px;height:46px;line-height:46px;margin-top:14px;color:rgba(242,239,230,.62);font-variant-numeric:tabular-nums;font-feature-settings:"tnum"}
.cc .cc-q .ccn-w{display:block;height:46px;white-space:pre}
.cc .cc-q .ccn-n{display:flex;height:46px;color:${gold};font-weight:700}
.cc .cc-q .ccn-d{display:block;position:relative;width:23px;height:46px;text-align:center}
.cc .cc-q .ccn-u span{position:absolute;left:0;top:0;width:100%;height:46px;line-height:46px;opacity:0}
.cc .cc-q .ccn-u span:first-child{opacity:1}
.cc .cc-q .url{font-size:38px;font-weight:600;letter-spacing:-.4px;height:48px;line-height:48px;margin-top:64px;color:rgba(242,239,230,.72)}
.cc.glass .cc-q .ln{text-shadow:0 2px 3px rgba(0,0,0,.35),0 6px 30px rgba(0,0,0,.6)}`;
  }

  function mount(host, o) {
    o = opt(o);
    const dm = o.mode === "dm", m = DEF[o.mode], ln = Object.assign({ l1: m.l1, l2: m.l2 }, o.lines || {});
    const C = (root.CHAIRO && root.CHAIRO.colors) || {}, ink = C.bg || "#141414", cream = C.cream || "#F2EFE6";
    const kick = o.kicker || DEF.kicker, names = o.names || DEF.names, words = o.words || DEF.words, cols = o.avatarColors || DEF.avatarColors;
    const st = document.createElement("style"); st.textContent = css(o); document.head.appendChild(st);
    const el = document.createElement("div");
    el.className = `cc ${dm ? "dm" : "comment"}${o.glass ? " glass" : ""}`; el.id = "cc";
    if (o.quick) {   // round 7 (ne-dodje-b): Napiši / FRIZER / u komentar · the offer · "još 27 mjesta" in plain type · chairo.app
      const k = o.count, num = k ? String(k.from) : "";
      // the units digit: one span per value (from … to), stacked in ONE fixed 36 px cell (tabular numerals), only one visible at
      // rest; no strip, no clipping window (round 6's 0.3 s strip roll showed half-cut glyphs = the flicker)
      const units = k ? Array.from({ length: k.from - k.to + 1 }, (_, i) => `<span>${String(k.from - i).slice(-1)}</span>`).join("") : "";
      const cnt = k ? `<div class="ln ccn" id="cc-cnt" data-layout-allow-safe-zone><span class="ccn-w">${k.pre ?? "još"} </span><span class="ccn-n">${[...num.slice(0, -1)].map((d) => `<span class="ccn-d">${d}</span>`).join("")}<span class="ccn-d ccn-u" id="cc-cu">${units}</span></span><span class="ccn-w"> ${k.post ?? "mjesta"}</span></div>` : "";
      el.className = `cc comment quick${o.glass ? " glass" : ""}`;
      el.innerHTML = `<div class="cc-ground" id="cc-ground"></div>
      <div class="cc-q" id="cc-q" data-layout-allow-overlap>
        <div class="cc-qc" id="cc-qc">
          <div class="ln s">${ln.l1}</div>
          <div class="ln big" data-layout-allow-safe-zone>FRIZER</div>
          <div class="ln s">${ln.l2}</div>
          ${o.offer ? `<div class="ln of" data-layout-allow-safe-zone>${o.offer}</div>` : ""}
          ${cnt}
          <div class="ln url" data-layout-allow-safe-zone>${o.url || DEF.url}</div>
        </div></div>`;
      host.appendChild(el);
      S = { el, o, dm: false, names: [] };
      return el;
    }
    const av = (l, col, s) => `<span class="cc-av" style="width:${s}px;height:${s}px;background:${col};font-size:${Math.round(s * 0.42)}px">${l}</span>`;
    const arrow = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${ink}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
    const typed = "FRIZER".split("").map((ch, i) => `<span class="k" id="cc-k${i}">${ch}</span>`).join("");
    const pill = `<div class="cc-pill" id="cc-pill">${dm ? "" : `<span class="cc-av">${chairSvg(46, ink, 52)}</span>`}<div class="f"><span class="ph" id="cc-ph">${o.placeholder || m.place}</span><span id="cc-tx">${typed}</span><span class="car" id="cc-car"></span></div><span class="go" id="cc-go">${arrow(dm ? 56 : 40)}</span></div>`;
    let big = "";
    for (let k = 16; k >= 0; k--) { const p = k / 16, lerp = (a, b) => Math.round(a + (b - a) * p); big += `<div class="L" data-layout-allow-safe-zone style="color:${k ? `rgb(${lerp(220, 92)},${lerp(168, 58)},${lerp(78, 24)})` : cream};transform:translateZ(${-k * 3}px)">FRIZER</div>`; }
    el.innerHTML = `<div class="cc-ground" id="cc-ground"></div>
      <div class="cc-stream" id="cc-stream" data-layout-allow-overlap>${names.map((n, i) => `<div class="cc-cm" id="cc-cm${i}" data-layout-ignore>${av(n[0].toUpperCase(), cols[i % cols.length], 58)}<div><div class="n">${n}</div><div class="w">${words[i % words.length]}</div></div></div>`).join("")}</div>
      <div class="cc-kt cc-free" id="cc-free" style="top:${dm ? 640 : 560}px">${dm ? `<div class="m">${chairSvg(150, cream, 45)}</div>` : ""}<div class="a">${kick[0]}</div><div class="b">${kick[1]}</div></div>
      ${dm ? `<div class="cc-dm" id="cc-dm"><div class="hd"><span class="cc-av">${chairSvg(64, ink, 52)}</span><div class="nm">${m.thread}</div></div><div class="sent" id="cc-sent">FRIZER</div><div class="seen" id="cc-seen">${m.seen}</div>${pill}</div>` : pill}
      <div class="cc-kt cc-l" id="cc-l1" style="top:580px">${ln.l1}</div>
      <div class="cc-bigw" id="cc-bigw" data-layout-allow-overlap><div class="cc-big" id="cc-big" data-layout-allow-overlap>${big}</div></div>
      <div class="cc-kt cc-l" id="cc-l2" style="top:985px">${ln.l2}</div>
      <div class="cc-kt cc-chip" id="cc-chip" style="top:1130px"><span>${o.chip || DEF.chip}</span></div>
      <div class="cc-brand" id="cc-brand"><div class="cc-wrap" id="cc-wrap">${chairSvg(300, cream, 45, "cc-logo").replace("<svg ", '<svg class="cc-logo" ')}
        <div class="cc-word" id="cc-word">${o.word || DEF.word}</div><div class="cc-line cc-l0" id="cc-c0">${(o.closeLines || DEF.closeLines)[0]}</div><div class="cc-line" id="cc-c1">${(o.closeLines || DEF.closeLines)[1]}</div><div class="cc-url" id="cc-url">${o.url || DEF.url}</div></div></div>`;
    host.appendChild(el);
    S = { el, o, dm, names };
    return el;
  }

  /* ---------- 4. animation on the film's ONE paused timeline (lib/film.js) ---------- */
  function animate(tl, c, o) {
    if (!S) throw new Error("ChairoCTA.animate: call ChairoCTA.mount first");
    o = opt(Object.assign({}, S.o, o));
    const dm = S.dm, q = (id) => document.getElementById(id);
    const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const lerp = (a, b, p) => a + (b - a) * p, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const fromTo = (t, from, to, at) => tl.fromTo(t, from, Object.assign({ immediateRender: false }, to), at);
    function bake(target, t0, t1, fn, fps) {   // a per-frame path (seek-safe: keyframes on the timeline)
      const n = Math.max(1, Math.ceil((t1 - t0) * (fps || 30))), dt = (t1 - t0) / n, kf = [];
      tl.set(target, fn(t0), t0);
      for (let i = 1; i <= n; i++) kf.push(Object.assign(fn(t0 + i * dt), { duration: dt, ease: "none" }));
      tl.to(target, { keyframes: kf, ease: "none" }, t0);
    }
    const up = (t, at, d, y) => fromTo(t, { opacity: 0, y: y ?? 30 }, { opacity: 1, y: 0, duration: d || 0.45, ease: "power3.out" }, at);
    if (o.quick) {
      /* quick: glass in over 0.3 s; the whole block at once at ctaAll (0.3 s fade + 24 px rise), then still to the last frame
         (round 7: no logo / typed "Chairo", no written ask, no chip, no pill). */
      fromTo(S.el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0 }, c.cta);
      fromTo("#cc-ground", { opacity: 0 }, { opacity: 1, duration: o.glassIn ?? 0.3, ease: "power1.out" }, c.cta);
      fromTo("#cc-qc", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", force3D: false }, c.ctaAll);
      if (o.count && c.ctaCount) {
        // round 7: still on `from` while she talks. Per step the digit swaps on ONE frame (old off, new on, both at full
        // opacity: never two digits, never a faint or empty cell, never a half-cut glyph) and the new one settles 12 px down
        // into place (0.22 s, power2.out). Rest = y 0, force3D off (no layer snap when a step ends): the line never moves.
        const ds = [...document.querySelectorAll("#cc-cu span")];
        ds.forEach((d, i) => gsap.set(d, { y: 0, opacity: i ? 0 : 1, force3D: false }));
        c.ctaCount.forEach((t, i) => {
          tl.fromTo(ds[i], { opacity: 1 }, { opacity: 0, duration: 0, immediateRender: false }, t);
          fromTo(ds[i + 1], { y: -8 }, { y: 0, duration: 0.22, ease: "power2.out", force3D: false }, t);
          tl.fromTo(ds[i + 1], { opacity: 0 }, { opacity: 1, duration: 0, immediateRender: false }, t);
        });
      }
      return;
    }
    const K = c.ctaKeys, END = c.brand;

    // ground: the component shows at cta, the dark comes down under the last scene's tail
    fromTo(S.el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0 }, c.cta);
    fromTo("#cc-ground", { opacity: 0 }, { opacity: 1, duration: Math.max(0.25, c.ctaFree - c.cta - 0.05), ease: "power1.inOut" }, c.cta);

    // kicker flips up, floats, leaves before the pill/thread needs the room
    gsap.set("#cc-free", { transformPerspective: 1200, transformOrigin: "50% 100%" });
    fromTo("#cc-free", { opacity: 0, rotationX: -80, scale: 0.7 }, { opacity: 1, rotationX: 0, scale: 1, duration: 0.6, ease: "back.out(1.6)" }, c.ctaFree);
    const kOut = dm ? c.ctaIn - 0.2 : c.ctaPost - 0.05;
    if (kOut > c.ctaFree + 0.7) bake("#cc-free", c.ctaFree + 0.6, kOut, (t) => ({ y: -6 * Math.sin((t - c.ctaFree - 0.6) * 1.8) }), 30);
    tl.to("#cc-free", { y: dm ? -90 : -70, opacity: 0, duration: dm ? 0.25 : 0.3, ease: "power2.in" }, kOut);

    // the composer: comment pill rises in on its own / the DM thread rises in with it; caret blinks, FRIZER typed
    if (dm) fromTo("#cc-dm", { opacity: 0, y: 120, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" }, c.ctaIn);
    else fromTo("#cc-pill", { opacity: 0, y: 80, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.5)" }, c.ctaIn);
    fromTo("#cc-car", { opacity: 1 }, { opacity: 0, duration: 0.25, yoyo: true, repeat: 2, ease: "steps(1)" }, c.ctaIn + 0.25);
    tl.set("#cc-ph", { opacity: 0 }, K[0]);
    K.forEach((t, i) => { tl.set(`#cc-k${i}`, { display: "inline-block" }, t); fromTo(`#cc-k${i}`, { y: 8 }, { y: 0, duration: 0.12, ease: "power2.out" }, t); });
    fromTo("#cc-go", { scale: 1 }, { scale: 0.86, duration: 0.08, yoyo: true, repeat: 1, ease: "power2.out" }, c.ctaPost - 0.08);
    if (dm) {
      // sent: the composer empties, FRIZER lands in the thread, "Poslano"; then the thread lifts away
      tl.set("#cc-tx", { opacity: 0 }, c.ctaPost); tl.set("#cc-ph", { opacity: 1 }, c.ctaPost);
      fromTo("#cc-sent", { y: 150, scale: 0.6 }, { y: 0, scale: 1, duration: 0.42, ease: "back.out(1.5)" }, c.ctaPost);
      fromTo("#cc-sent", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "power1.out" }, c.ctaPost);
      fromTo("#cc-seen", { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power1.out" }, c.ctaPost + 0.35);
      tl.to("#cc-dm", { y: -220, scale: 0.86, duration: 0.42, ease: "power3.in" }, c.ctaFinal - 0.4);
      tl.to("#cc-dm", { opacity: 0, duration: 0.3, ease: "power1.in" }, c.ctaFinal - 0.4);   // gone before the big FRIZER shows (no double exposure)
    } else {
      // posted: the pill flies up and away as the big FRIZER comes in
      tl.to("#cc-pill", { y: -260, scale: 0.8, duration: 0.45, ease: "power3.in" }, c.ctaPost + 0.05);
      tl.to("#cc-pill", { opacity: 0, duration: 0.25, ease: "power1.in" }, c.ctaFinal - 0.35);   // gone before the big FRIZER shows
    }

    // big 3D FRIZER (its start pose is set before it can be seen: no flat first frame), the two lines, the chip
    gsap.set("#cc-big", { rotationX: -75, scale: 0.6 });
    tl.set("#cc-big", { rotationX: -75, scale: 0.6 }, c.ctaFinal - 0.1);
    fromTo("#cc-bigw", { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power2.out" }, c.ctaFinal - 0.1);
    fromTo("#cc-big", { rotationX: -75, scale: 0.6 }, { rotationX: 0, scale: 1, duration: 0.65, ease: "back.out(1.5)" }, c.ctaFinal);
    bake("#cc-big", c.ctaFinal + 0.65, END + 0.5, (t) => ({ rotationY: 13 * Math.sin((t - c.ctaFinal - 0.65) * 2.1), rotationX: 5 * Math.sin((t - c.ctaFinal) * 1.3) }), 30);
    up("#cc-l1", c.ctaFinal + 0.05); up("#cc-l2", c.ctaFinal + 0.18); up("#cc-chip", c.ctaChip);
    fromTo("#cc-chip span", { scale: 1 }, { scale: 1.06, duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut" }, c.ctaChip + 0.15);
    // the CTA lifts away; the chair draws after it (never over FRIZER)
    tl.to(["#cc-big", "#cc-l1", "#cc-l2", "#cc-chip"], { y: -110, duration: 0.45, ease: "power3.in" }, END - 0.05);
    tl.to(["#cc-bigw", "#cc-l1", "#cc-l2", "#cc-chip"], { opacity: 0, duration: 0.4, ease: "power1.out" }, END - 0.05);

    // the stream: people who sent FRIZER float up through the frame at different depths, behind the copy;
    // a pill crossing the copy block (x 200–900, y 560–1230) steps back to 18 % while it is behind the words
    {
      const RISE = 3.6, GAPT = 0.17, STOP = END + 0.4;
      S.names.forEach((_, i) => {
        const t0 = c.ctaPost + 0.05 + i * GAPT;
        if (t0 > END - 0.4) return;
        const el = q(`cc-cm${i}`), w = el.offsetWidth, ph = el.offsetHeight;
        const lane = (i * 7) % 5, x0 = clamp(30 + lane * 215 + (hash(i + 5) - 0.5) * 90, 20, 1060 - w), z = -320 + hash(i + 11) * 320;
        const dsc = 0.82 + 0.18 * (z + 320) / 320, op = 0.72 + 0.28 * (z + 320) / 320;
        const y0 = 1990 + hash(i + 3) * 60, y1 = -140, sw = 18 + hash(i + 7) * 22, ph0 = hash(i + 9) * 6, t1 = Math.min(t0 + RISE, STOP);
        const zone = (x, y) => { const ox = Math.min(x + w * dsc, 900) - Math.max(x, 200); if (ox < 30) return 1;
          const d = Math.max(560 - (y + ph), y - 1230); return d > 70 ? 1 : d < 0 ? 0.18 : 0.18 + 0.82 * d / 70; };
        bake(el, t0, t1, (t) => {
          const p = (t - t0) / RISE, x = x0 + sw * Math.sin(ph0 + (t - t0) * 1.9), y = lerp(y0, y1, p);
          const env = Math.min(1, (t - t0) / 0.3, (t0 + RISE - t) / 0.5, (STOP - t) / 0.45);
          return { force3D: false, x, y, scale: dsc, rotation: 3 * Math.sin(ph0 * 2 + (t - t0) * 1.1), opacity: op * Math.max(0, env) * lerp(1, zone(x, y), clamp((t - c.ctaFinal + 0.55) / 0.4, 0, 1)) };
        }, 30);
      });
    }

    // brand close, LAST: the chair draws itself stroke by stroke, "Chairo", two lines, chairo.app
    {
      const drawD = o.drawDuration ?? 1.0, stag = o.drawStagger ?? 0.07;
      fromTo("#cc-brand", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0 }, c.endLogo - 0.05);
      const strokes = [...S.el.querySelectorAll("#cc-logo path")];
      const lens = strokes.map((p) => p.getTotalLength()), maxLen = Math.max(...lens), span = drawD - stag * (strokes.length - 1);
      const ease = gsap.parseEase("power3.inOut");
      strokes.forEach((p, i) => {
        // a zero-length dash with round caps shows as a dot: each stroke stays invisible until it is ≥ 60 units long
        const d = span * (0.55 + 0.45 * lens[i] / maxLen), ts = c.endLogo + i * stag;
        let u = 0; while (u < 1 && lens[i] * ease(u) < 60) u += 0.005;
        gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 50}`, strokeDashoffset: lens[i], opacity: 0 });
        fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.07, ease: "power1.out" }, ts + u * d);
        tl.to(p, { strokeDashoffset: 0, duration: d, ease: "power3.inOut" }, ts);
      });
      fromTo("#cc-logo", { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: drawD + 0.35, ease: "expo.out" }, c.endLogo);
      up("#cc-word", c.endWord, 0.45, 28); up("#cc-c0", c.endLines, 0.45, 28); up("#cc-c1", c.endLine2, 0.45, 28); up("#cc-url", c.endUrl, 0.45, 20);
      // never a fully static frame: the whole close settles in with one slow push
      const tEnd = c.filmEnd ?? (c.endUrl + 2.1);
      fromTo("#cc-wrap", { scale: 1 }, { scale: 1.035, duration: tEnd - c.endLogo, ease: "sine.inOut" }, c.endLogo);
    }
  }

  root.ChairoCTA = { vo, cues, mount, animate, CHAIR, chairSvg, defaults: DEF };
})(typeof window !== "undefined" ? window : globalThis);
