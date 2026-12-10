/* lib/cta.js — the Chairo end CTA + brand close, one component for every film.

   Two modes, one look (dark ground, "Besplatno / za tvoj salon" kicker, FRIZER typed, big 3D FRIZER, yellow chip,
   a stream of people who sent it, then the chair logo draws itself, "Chairo", two lines, chairo.app):
     mode "comment"  a comment pill: "Dodaj komentar…" → FRIZER typed → sent → "Napiši / FRIZER / u komentar"
                     (sletis-s-mora v10, poziv/, komentar/)
     fast: true      (out-partying v2) the comment mode on a beat grid, no voice: the film's cues give cta, ctaGround,
                     ctaIn, ctaKeys[6], ctaPost, ctaFinal, ctaChip, ctaStream, ctaPulse, brand, endLogo, endWord, endUrl,
                     filmEnd (each on a huss); every move is compressed to fit (pill 0.28 s, FRIZER slam 0.4 s …).
                     kicker: false skips the "Besplatno / za tvoj salon" kicker.
     stack: true     (out-partying v6) no voice, no comment pill, no typing: "Napiši" → FRIZER (big) → "u komentar" → the chip
                     "i dobij aplikaciju besplatno" rise one line at a time (c.ctaLines[4], one music beat apart), word by word
                     (FRIZER letter by letter), and then hold still; the sender pills float up behind, dim and small.
     quick: true     (preko-puta v2, owner: "after 'Čestitam…' blur the bg like we did before, and just quickly type out chairo, and
                     the comment for app, don't make it stagger") no voice, no pill, no brand close: over the glass, the chair
                     icon + "Chairo" typed letter by letter (c.ctaType), then "Napiši / FRIZER / u komentar" + chairo.app appear
                     together as ONE block (c.ctaAll), fully on screen ~0.55 s after c.cta, and hold still to the last frame.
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
    if (o.mode === "brand") return [];   // out-partying: the logo-only close has no voice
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
    /* mode "brand" (out-partying): no CTA, no voice. The dark ground comes down from at.start, then the brand close alone.
       o.groundIn (0.43) = how long the dark takes; o.filmEnd = the last second (else endUrl + 2.1) */
    if (o.mode === "brand") {
      const b = {}, gi = o.groundIn ?? 0.43;
      b.cta = at.start; b.ctaFree = at.start + gi; b.brand = b.endIn = b.ctaFree - 0.05;
      b.endLogo = at.start + (o.logoAfter ?? 0.38); b.endWord = b.endLogo + 0.4; b.endUrl = b.endLogo + 1.0;
      b.endLines = b.endLogo + 0.65; b.endLine2 = b.endLogo + 0.85;
      b.filmEnd = o.filmEnd ?? (b.endUrl + 2.1);
      return b;
    }
    const dm = o.mode === "dm", line = "ctaLine", c = {};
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
.cc .cc-ground{position:absolute;inset:0;background:${o.ground || ink};opacity:0}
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
.cc .cc-wrap{position:absolute;left:0;right:0;top:${o.closeTop ?? 460}px;display:flex;flex-direction:column;align-items:center;will-change:transform}
.cc .cc-logo{width:300px;height:268px}
.cc .cc-word{font-weight:800;font-size:104px;letter-spacing:-4px;margin-top:40px;opacity:0}
.cc .cc-line{font-weight:700;font-size:72px;letter-spacing:-2.4px;line-height:1.12;opacity:0;text-align:center}
.cc .cc-l0{margin-top:70px}
.cc .cc-stk{position:absolute;left:0;right:0;top:0;z-index:2;text-align:center}   /* v8 (owner: "the whole cta part aint centered"): v6's right:100px centred the stack on x 490 (to clear TikTok's right rail); now on 540; FRIZER's box shifts 10 px left (left:-20px) because its -7px tracking after the last R + the F/R side bearings put its glyphs +10 px right of the box centre (measured on a render) */
.cc .cc-stk .ln{position:absolute;left:0;right:0;white-space:nowrap}
.cc .cc-stk .w{display:inline-block;opacity:0}
.cc .cc-stk .s{font-size:86px;font-weight:700;letter-spacing:-2.5px;line-height:1.1;color:${cream}}
.cc .cc-stk .big{left:-20px;font-size:232px;font-weight:800;letter-spacing:-7px;line-height:1;color:${cream};text-shadow:0 3px 0 #b98a45,0 6px 0 #9a6f35,0 9px 0 #7a5527,0 12px 0 #5e3f1c,0 26px 40px rgba(0,0,0,.55)}
.cc .cc-stk .chip{display:inline-flex;align-items:center;gap:11px;height:92px;padding:0 38px;border-radius:46px;background:${gold};color:${ink};font-size:42px;font-weight:800;letter-spacing:-1px;opacity:0}
.cc.glass .cc-ground{background:rgba(11,11,11,${o.glassDark ?? 0.5});-webkit-backdrop-filter:blur(${o.glassBlur ?? 22}px) saturate(.85);backdrop-filter:blur(${o.glassBlur ?? 22}px) saturate(.85)}
.cc .cc-deep{position:absolute;inset:0;background:${o.ground || ink};opacity:0;z-index:2}
.cc.glass .cc-stk .s{text-shadow:0 2px 3px rgba(0,0,0,.35),0 6px 30px rgba(0,0,0,.6)}
.cc.glass .cc-stk .chip{box-shadow:0 14px 40px rgba(0,0,0,.45)}
.cc .cc-q{position:absolute;left:0;right:0;top:0;z-index:2;text-align:center}
.cc .cc-q .ln{position:absolute;left:0;right:0;white-space:nowrap}
.cc .cc-qb{display:flex;justify-content:center;align-items:center;gap:30px}
.cc .cc-qb svg{flex:none;opacity:0}
.cc .cc-qw{font-size:138px;font-weight:800;letter-spacing:-5px;line-height:1;color:${cream}}
.cc .cc-qw span{opacity:0}
.cc .cc-qc{opacity:0}
.cc .cc-q .s{font-size:86px;font-weight:700;letter-spacing:-2.5px;line-height:1.1;color:${cream}}
.cc .cc-q .big{left:-20px;font-size:232px;font-weight:800;letter-spacing:-7px;line-height:1;color:${cream};text-shadow:0 3px 0 #b98a45,0 6px 0 #9a6f35,0 9px 0 #7a5527,0 12px 0 #5e3f1c,0 26px 40px rgba(0,0,0,.55)}
.cc .cc-q .url{font-size:54px;font-weight:700;letter-spacing:-1px;color:${gold}}
.cc .cc-q .chip{display:inline-flex;align-items:center;height:92px;padding:0 38px;border-radius:46px;background:${gold};color:${ink};font-size:42px;font-weight:800;letter-spacing:-1px}
.cc.glass .cc-q .chip{box-shadow:0 14px 40px rgba(0,0,0,.45)}
.cc.glass .cc-q .s,.cc.glass .cc-qw,.cc.glass .cc-q .url{text-shadow:0 2px 3px rgba(0,0,0,.35),0 6px 30px rgba(0,0,0,.6)}
.cc .cc-f{position:absolute;left:0;right:0;top:${o.focusTop ?? 806}px;z-index:2;display:flex;flex-direction:column;align-items:center;opacity:0}
.cc .cc-f .t1{font-size:46px;font-weight:400;letter-spacing:-.5px;line-height:1.2;color:${cream};text-shadow:0 2px 3px rgba(0,0,0,.35),0 6px 30px rgba(0,0,0,.6)}
.cc .cc-f .t1w{position:relative}
.cc .cc-f .tq{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);white-space:nowrap;font-size:${o.questionSize ?? 50}px;font-weight:400;letter-spacing:-.5px;line-height:1.2;color:${cream};text-shadow:0 2px 3px rgba(0,0,0,.35),0 6px 30px rgba(0,0,0,.6)}
.cc .cc-f .t2{margin-top:34px;font-size:40px;font-weight:400;letter-spacing:-.4px;line-height:1.2;color:rgba(242,239,230,.8);text-shadow:0 2px 3px rgba(0,0,0,.35),0 6px 30px rgba(0,0,0,.6)}
.cc .cc-fp{margin-top:30px;width:${o.pillW ?? 760}px;height:132px;border-radius:66px;box-sizing:border-box;padding:0 52px;display:flex;align-items:center;background:rgba(20,20,22,.62);box-shadow:inset 0 0 0 2px rgba(242,239,230,.16),0 24px 60px rgba(0,0,0,.35)}
.cc .cc-fp .f{position:relative;flex:1;height:84px;display:flex;align-items:center;font-size:${o.wordSize ?? 68}px;font-weight:800;letter-spacing:1px;color:${cream}}
.cc .cc-fp .ph{position:absolute;left:0;font-size:40px;font-weight:500;letter-spacing:-.3px;color:rgba(242,239,230,.42);white-space:nowrap}
.cc .cc-fp .k{display:none}
.cc .cc-fp .car{display:inline-block;width:5px;height:64px;margin-left:5px;border-radius:3px;background:${cream}}
.cc .cc-url{font-weight:600;font-size:42px;letter-spacing:-.5px;color:rgba(242,239,230,.85);margin-top:48px;opacity:0}`;
  }

  function mount(host, o) {
    o = opt(o);
    const brand = o.mode === "brand", dm = o.mode === "dm", m = DEF[o.mode] || {}, ln = Object.assign({ l1: m.l1, l2: m.l2 }, o.lines || {});
    const C = (root.CHAIRO && root.CHAIRO.colors) || {}, ink = C.bg || "#141414", cream = C.cream || "#F2EFE6";
    const kick = o.kicker || DEF.kicker, names = o.names || DEF.names, words = o.words || DEF.words, cols = o.avatarColors || DEF.avatarColors;
    const st = document.createElement("style"); st.textContent = css(o); document.head.appendChild(st);
    const el = document.createElement("div");
    if (o.mode === "brand") {   // only the dark ground + the brand close; no line divs when closeLines is empty
      const cl = o.closeLines || [];
      el.className = "cc brand"; el.id = "cc";
      el.innerHTML = `<div class="cc-ground" id="cc-ground"></div>
      <div class="cc-brand" id="cc-brand"><div class="cc-wrap" id="cc-wrap">${chairSvg(300, cream, 45, "cc-logo").replace("<svg ", '<svg class="cc-logo" ')}
        <div class="cc-word" id="cc-word">${o.word || DEF.word}</div>${cl.map((l, i) => `<div class="cc-line${i ? "" : " cc-l0"}" id="cc-c${i}">${l}</div>`).join("")}<div class="cc-url" id="cc-url">${o.url || DEF.url}</div></div></div>`;
      host.appendChild(el);
      S = { el, o, dm: false, names: [] };
      return el;
    }
    el.className = `cc ${dm ? "dm" : "comment"}${o.glass ? " glass" : ""}`; el.id = "cc";
    if (o.focus) {   // ponoc round 5 (owner: "too much branding and big letters, I don't know what to look at"): ONE focal point, centred.
      // "Napiši u komentar" / a dark translucent comment pill with FRIZER typed into it / "i dobij aplikaciju besplatno". Nothing else.
      el.className = `cc comment focus${o.glass ? " glass" : ""}`; el.id = "cc";
      const typed = "FRIZER".split("").map((ch, i) => `<span class="k" id="cc-k${i}">${ch}</span>`).join("");
      el.innerHTML = `<div class="cc-ground" id="cc-ground"></div>
      <div class="cc-f" id="cc-f"><div class="t1w"><div class="t1" id="cc-t1">${ln.l1}</div>${o.question ? `<div class="tq" id="cc-tq">${o.question}</div>` : ""}</div>
        <div class="cc-fp" id="cc-fp"><div class="f"><span class="ph" id="cc-ph">${o.placeholder || m.place}</span><span id="cc-tx">${typed}</span><span class="car" id="cc-car"></span></div></div>
        <div class="t2" id="cc-t2">${ln.l2}</div></div>`;
      host.appendChild(el);
      S = { el, o, dm: false, names: [] };
      return el;
    }
    if (o.quick) {   // preko-puta v2: the brand line typed + the whole comment CTA as one block (no stagger, no brand close)
      // preko-puta v3: + out-partying's chip ("i dobij aplikaciju besplatno", its yellow pill) under "u komentar"; the block moves up 40 px
      const T = o.quickTop || (o.chip ? { brand: 380, l1: 650, big: 756, l2: 1022, chip: 1160, url: 1300 } : { brand: 420, l1: 690, big: 796, l2: 1062, url: 1222 }), word = o.word || DEF.word;
      el.className = `cc comment quick${o.glass ? " glass" : ""}`; el.id = "cc";
      el.innerHTML = `<div class="cc-ground" id="cc-ground"></div>
      <div class="cc-q" id="cc-q" data-layout-allow-overlap>
        <div class="ln cc-qb" id="cc-qb" style="top:${T.brand}px">${chairSvg(128, cream, 46, "cc-qlogo")}<span class="cc-qw" id="cc-qw">${word.split("").map((ch, i) => `<span id="cc-qw${i}">${ch}</span>`).join("")}</span></div>
        <div class="cc-qc" id="cc-qc">
          <div class="ln s" style="top:${T.l1}px">${ln.l1}</div>
          <div class="ln big" style="top:${T.big}px" data-layout-allow-safe-zone>FRIZER</div>
          <div class="ln s" style="top:${T.l2}px">${ln.l2}</div>
          ${o.chip ? `<div class="ln" style="top:${T.chip}px" data-layout-allow-safe-zone><span class="chip" id="cc-qchip">${o.chip}</span></div>` : ""}
          <div class="ln url" style="top:${T.url}px">${o.url || DEF.url}</div>
        </div></div>`;
      host.appendChild(el);
      S = { el, o, dm: false, names: [] };
      return el;
    }
    if (o.stack) {   // v6: four lines, each word (FRIZER: each letter) its own span so it can rise on its own
      const ws = (txt, id) => txt.split(" ").map((w, i) => `<span class="w" id="${id}w${i}">${w}</span>`).join(" ");
      const avs = (l, col, s) => `<span class="cc-av" style="width:${s}px;height:${s}px;background:${col};font-size:${Math.round(s * 0.42)}px">${l}</span>`;
      el.innerHTML = `<div class="cc-ground" id="cc-ground"></div>
      <div class="cc-stream" id="cc-stream" data-layout-allow-overlap>${names.map((n, i) => `<div class="cc-cm" id="cc-cm${i}" data-layout-ignore>${avs(n[0].toUpperCase(), cols[i % cols.length], 58)}<div><div class="n">${n}</div><div class="w">${words[i % words.length]}</div></div></div>`).join("")}</div>
      <div class="cc-stk" id="cc-stk">
        <div class="ln s" id="cc-s0" style="top:596px">${ws(ln.l1, "cc-s0")}</div>
        <div class="ln big" id="cc-s1" style="top:712px" data-layout-allow-safe-zone>${"FRIZER".split("").map((ch, i) => `<span class="w" id="cc-s1w${i}">${ch}</span>`).join("")}</div>
        <div class="ln s" id="cc-s2" style="top:978px">${ws(ln.l2, "cc-s2")}</div>
        <div class="ln" id="cc-s3" style="top:1128px" data-layout-allow-safe-zone><span class="chip" id="cc-chipS">${ws(o.chip || DEF.chip, "cc-s3")}</span></div>
      </div>
      <div class="cc-deep" id="cc-deep"></div>
      <div class="cc-brand" id="cc-brand"><div class="cc-wrap" id="cc-wrap">${chairSvg(300, cream, 45, "cc-logo").replace("<svg ", '<svg class="cc-logo" ')}
        <div class="cc-word" id="cc-word">${o.word || DEF.word}</div>${(o.closeLines || []).map((l, i) => `<div class="cc-line${i ? "" : " cc-l0"}" id="cc-c${i}">${l}</div>`).join("")}<div class="cc-url" id="cc-url">${o.url || DEF.url}</div></div></div>`;
      host.appendChild(el);
      S = { el, o, dm: false, names };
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
        <div class="cc-word" id="cc-word">${o.word || DEF.word}</div>${(o.closeLines || DEF.closeLines).map((l, i) => `<div class="cc-line${i ? "" : " cc-l0"}" id="cc-c${i}">${l}</div>`).join("")}<div class="cc-url" id="cc-url">${o.url || DEF.url}</div></div></div>`;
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
    const K = c.ctaKeys, END = c.brand;
    if (o.mode === "brand") {
      fromTo(S.el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0 }, c.cta);
      fromTo("#cc-ground", { opacity: 0 }, { opacity: 1, duration: c.ctaFree - c.cta, ease: "power1.inOut" }, c.cta);
      brandClose();
      return;
    }

    if (o.focus) {
      /* the glass (0.3 s) and the whole block (0.22 s fade, 16 px rise) come in together at cta; the caret blinks; FRIZER is typed
         into the pill from ctaType (one letter per 0.06 s, the placeholder goes on the first letter); then nothing moves */
      fromTo(S.el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0 }, c.cta);
      fromTo("#cc-ground", { opacity: 0 }, { opacity: 1, duration: o.glassIn ?? 0.3, ease: "power1.out" }, c.cta);
      fromTo("#cc-f", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.22, ease: "power2.out" }, c.cta);
      /* ponoc round 7 (o.question + cues.ctaSwap): the question comes in with the glass as the block's top line (the l1 slot, same
         centre), the rest of the block hidden; at ctaSwap it cross-fades in place to "Napiši u komentar" while the pill and the
         l2 line fade in where they always sit. Opacity only: nothing moves, so nothing jumps */
      const SW = o.question && c.ctaSwap != null ? c.ctaSwap : null;
      if (SW != null) {
        gsap.set(["#cc-t1", "#cc-fp", "#cc-t2"], { opacity: 0 });
        tl.to("#cc-tq", { opacity: 0, duration: 0.16, ease: "power1.in" }, SW);
        // round 7b: "Napiši u komentar" starts only once the question is fully gone (no double text on the shared line)
        tl.fromTo("#cc-t1", { opacity: 0 }, { opacity: 1, duration: 0.18, ease: "power1.out", immediateRender: false }, SW + 0.17);
        tl.fromTo(["#cc-fp", "#cc-t2"], { opacity: 0 }, { opacity: 1, duration: 0.24, ease: "power1.out", immediateRender: false }, SW + 0.04);
      }
      const step = o.typeStep ?? 0.06, T0 = c.ctaType, T1 = T0 + 5 * step;
      tl.set("#cc-ph", { opacity: 0 }, T0);
      for (let i = 0; i < 6; i++) tl.set(`#cc-k${i}`, { display: "inline-block" }, T0 + i * step);
      // caret: solid while typing, a calm blink (0.5 s on / 0.5 s off) before and after
      const END = c.filmEnd ?? T1 + 3;
      for (let t = (SW ?? c.cta) + 0.5; t < T0 - 0.05; t += 1) { tl.set("#cc-car", { opacity: 0 }, t); tl.set("#cc-car", { opacity: 1 }, Math.min(t + 0.5, T0)); }
      tl.set("#cc-car", { opacity: 1 }, T0);
      for (let t = T1 + 0.6; t < END - 0.1; t += 1) { tl.set("#cc-car", { opacity: 0 }, t); tl.set("#cc-car", { opacity: 1 }, t + 0.5); }
      return;
    }
    if (o.quick) {
      /* glass in over 0.3 s; the chair + "Chairo" typed (one letter per 0.045 s) from ctaType; the whole CTA block at once at
         ctaAll (0.25 s fade + 24 px rise); then nothing moves until the last frame (a viewer who pauses or comes back reads it) */
      fromTo(S.el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0 }, c.cta);
      fromTo("#cc-ground", { opacity: 0 }, { opacity: 1, duration: o.glassIn ?? 0.3, ease: "power1.out" }, c.cta);
      fromTo("#cc-qlogo", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)", transformOrigin: "50% 50%" }, c.ctaType - 0.04);
      const ws = [...S.el.querySelectorAll("#cc-qw span")], step = o.typeStep ?? 0.045;
      ws.forEach((w, i) => tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.02, ease: "none", immediateRender: false }, c.ctaType + i * step));
      fromTo("#cc-qc", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25, ease: "power3.out" }, c.ctaAll);
      return;
    }
    if (o.stack) { stack(); stream(true); brandClose(); return; }

    // ground: the component shows at cta, the dark comes down under the last scene's tail
    fromTo(S.el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0 }, c.cta);
    const F = !!o.fast, kick = o.kicker !== false;
    fromTo("#cc-ground", { opacity: 0 }, { opacity: 1, duration: F ? c.ctaGround : Math.max(0.25, c.ctaFree - c.cta - 0.05), ease: "power1.inOut" }, c.cta);

    if (kick) {
    // kicker flips up, floats, leaves before the pill/thread needs the room
    gsap.set("#cc-free", { transformPerspective: 1200, transformOrigin: "50% 100%" });
    fromTo("#cc-free", { opacity: 0, rotationX: -80, scale: 0.7 }, { opacity: 1, rotationX: 0, scale: 1, duration: 0.6, ease: "back.out(1.6)" }, c.ctaFree);
    const kOut = dm ? c.ctaIn - 0.2 : c.ctaPost - 0.05;
    if (kOut > c.ctaFree + 0.7) bake("#cc-free", c.ctaFree + 0.6, kOut, (t) => ({ y: -6 * Math.sin((t - c.ctaFree - 0.6) * 1.8) }), 30);
    tl.to("#cc-free", { y: dm ? -90 : -70, opacity: 0, duration: dm ? 0.25 : 0.3, ease: "power2.in" }, kOut);
    }

    // the composer: comment pill rises in on its own / the DM thread rises in with it; caret blinks, FRIZER typed
    if (dm) fromTo("#cc-dm", { opacity: 0, y: 120, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" }, c.ctaIn);
    else fromTo("#cc-pill", { opacity: 0, y: F ? 60 : 80, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: F ? 0.28 : 0.5, ease: "back.out(1.5)" }, c.ctaIn);
    if (!F) fromTo("#cc-car", { opacity: 1 }, { opacity: 0, duration: 0.25, yoyo: true, repeat: 2, ease: "steps(1)" }, c.ctaIn + 0.25);
    tl.set("#cc-ph", { opacity: 0 }, K[0]);
    K.forEach((t, i) => { tl.set(`#cc-k${i}`, { display: "inline-block" }, t); fromTo(`#cc-k${i}`, { y: 8 }, { y: 0, duration: 0.12, ease: "power2.out" }, t); });
    fromTo("#cc-go", { scale: 1 }, { scale: 0.86, duration: F ? 0.05 : 0.08, yoyo: true, repeat: 1, ease: "power2.out" }, c.ctaPost - (F ? 0.04 : 0.08));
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
      if (F) {   // fast: the pill pops up and out between huss 2 and 3 (gone as the big FRIZER starts)
        tl.to("#cc-pill", { y: -160, scale: 0.85, duration: c.ctaFinal - c.ctaPost, ease: "power2.in" }, c.ctaPost + 0.01);
        tl.to("#cc-pill", { opacity: 0, duration: Math.max(0.06, c.ctaFinal - c.ctaPost - 0.03), ease: "power1.in" }, c.ctaPost + 0.01);
      } else {
      tl.to("#cc-pill", { y: -260, scale: 0.8, duration: 0.45, ease: "power3.in" }, c.ctaPost + 0.05);
      tl.to("#cc-pill", { opacity: 0, duration: 0.25, ease: "power1.in" }, c.ctaFinal - 0.35);   // gone before the big FRIZER shows
      }
    }

    // big 3D FRIZER (its start pose is set before it can be seen: no flat first frame), the two lines, the chip
    gsap.set("#cc-big", { rotationX: -75, scale: 0.6 });
    const bIn = F ? 0.04 : 0.1, slam = F ? 0.4 : 0.65;
    tl.set("#cc-big", { rotationX: -75, scale: 0.6 }, c.ctaFinal - bIn);
    fromTo("#cc-bigw", { opacity: 0 }, { opacity: 1, duration: F ? 0.12 : 0.25, ease: "power2.out" }, c.ctaFinal - bIn);
    fromTo("#cc-big", { rotationX: -75, scale: 0.6 }, { rotationX: 0, scale: 1, duration: slam, ease: "back.out(1.5)" }, c.ctaFinal);
    bake("#cc-big", c.ctaFinal + slam, END + 0.5, (t) => ({ rotationY: (F ? 8 : 13) * Math.sin((t - c.ctaFinal - slam) * 2.1), rotationX: (F ? 3 : 5) * Math.sin((t - c.ctaFinal - slam) * 1.3) }), 30);
    if (F) { up("#cc-l1", c.ctaFinal + 0.02, 0.26, 24); up("#cc-l2", c.ctaFinal + 0.08, 0.26, 24); up("#cc-chip", c.ctaChip, 0.26, 26);
      fromTo("#cc-chip span", { scale: 1 }, { scale: 1.07, duration: 0.14, yoyo: true, repeat: 1, ease: "sine.inOut" }, c.ctaPulse - 0.02); }
    else { up("#cc-l1", c.ctaFinal + 0.05); up("#cc-l2", c.ctaFinal + 0.18); up("#cc-chip", c.ctaChip);
      fromTo("#cc-chip span", { scale: 1 }, { scale: 1.06, duration: 0.45, yoyo: true, repeat: 1, ease: "sine.inOut" }, c.ctaChip + 0.15); }
    // the CTA lifts away; the chair draws after it (never over FRIZER)
    const lift = F ? 0.3 : 0.45;
    tl.to(["#cc-big", "#cc-l1", "#cc-l2", "#cc-chip"], { y: -110, duration: lift, ease: "power3.in" }, END - 0.05);
    tl.to(["#cc-bigw", "#cc-l1", "#cc-l2", "#cc-chip"], { opacity: 0, duration: lift - 0.05, ease: "power1.out" }, END - 0.05);

    stream(false);
    brandClose();

    /* v6 stack: the lines rise one by one (each word / letter from 0 → 100 % with a short rise, smooth power3/power4 ease, never
       stepped), then hold perfectly still until the brand close lifts them away together */
    function stack() {
      fromTo(S.el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0 }, c.cta);
      fromTo("#cc-ground", { opacity: 0 }, { opacity: 1, duration: c.ctaGround, ease: "power1.inOut" }, c.cta);
      const L = c.ctaLines, rise = (sel, at, y, d, st) => [...document.querySelectorAll(sel)].forEach((w, i) =>
        fromTo(w, { opacity: 0, y }, { opacity: 1, y: 0, duration: d, ease: "power3.out" }, at + i * st));
      /* v7 (owner on v6: "show text faster"): the lines come ~0.4 s apart, so each move is shorter (0.38–0.48 s, power3/power4 out);
         a line is fully landed before the next one starts reading, and never moves again until the lift */
      const D = o.glass ? { s: 0.42, st: 0.05, big: 0.46, bst: 0.03, chip: 0.42, cw: 0.36, cst: 0.04 } : { s: 0.6, st: 0.08, big: 0.62, bst: 0.045, chip: 0.55, cw: 0.5, cst: 0.06 };
      rise("#cc-s0 .w", L[0], 34, D.s, D.st);
      [...document.querySelectorAll("#cc-s1 .w")].forEach((w, i) =>
        fromTo(w, { opacity: 0, y: 70, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: D.big, ease: "power4.out" }, L[1] - 0.02 + i * D.bst));
      rise("#cc-s2 .w", L[2], 34, D.s, D.st);
      gsap.set("#cc-chipS", { transformOrigin: "50% 50%" });
      fromTo("#cc-chipS", { opacity: 0, y: 30, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: D.chip, ease: "power3.out" }, L[3]);
      rise("#cc-s3 .w", L[3] + 0.06, 16, D.cw, D.cst);
      // v7: the logo is drawn on deep (the blurred scene fades out under it): `brandDeep` = the deep layer's final opacity
      if (q("cc-deep")) fromTo("#cc-deep", { opacity: 0 }, { opacity: o.brandDeep ?? 1, duration: 0.45, ease: "power1.inOut" }, END - 0.05);
      const lift = 0.4;
      tl.to(["#cc-s0", "#cc-s1", "#cc-s2", "#cc-s3"], { y: -110, duration: lift, ease: "power3.in" }, END - 0.05);
      tl.to(["#cc-s0", "#cc-s1", "#cc-s2", "#cc-s3"], { opacity: 0, duration: lift - 0.05, ease: "power1.out" }, END - 0.05);
    }

    // the stream: people who sent FRIZER float up through the frame at different depths, behind the copy;
    // a pill crossing the copy block (x 200–900, y 560–1230) steps back to 18 % while it is behind the words
    // (v6 stack: slower, smaller and dimmer, and only 10 % behind the lines, so it never competes with the text)
    function stream(stk) {
      const RISE = stk ? 4.4 : F ? 2.4 : 3.6, GAPT = stk ? 0.24 : F ? 0.11 : 0.17, STOP = END + (stk ? 0.3 : F ? 0.25 : 0.4);
      const Z0 = stk ? [110, 970, 570, 1240, 0.1]   /* v8: the copy zone centred on 540 with the stack (v6–v7 70–940 on 490) */
      : [200, 900, 560, 1230, 0.18];
      S.names.forEach((_, i) => {
        const t0 = (stk || F ? c.ctaStream : c.ctaPost + 0.05) + i * GAPT;
        if (t0 > END - 0.4) return;
        const el = q(`cc-cm${i}`), w = el.offsetWidth, ph = el.offsetHeight;
        const lane = (i * 7) % 5, x0 = clamp(30 + lane * 215 + (hash(i + 5) - 0.5) * 90, 20, 1060 - w), z = -320 + hash(i + 11) * 320;
        const dsc = stk ? 0.64 + 0.12 * (z + 320) / 320 : 0.82 + 0.18 * (z + 320) / 320, op = stk ? 0.3 + 0.14 * (z + 320) / 320 : 0.72 + 0.28 * (z + 320) / 320;
        const y0 = 1990 + hash(i + 3) * 60, y1 = -140, sw = 18 + hash(i + 7) * 22, ph0 = hash(i + 9) * 6, t1 = Math.min(t0 + RISE, STOP);
        const zone = (x, y) => { const ox = Math.min(x + w * dsc, Z0[1]) - Math.max(x, Z0[0]); if (ox < 30) return 1;
          const d = Math.max(Z0[2] - (y + ph), y - Z0[3]); return d > 70 ? 1 : d < 0 ? Z0[4] : Z0[4] + (1 - Z0[4]) * d / 70; };
        bake(el, t0, t1, (t) => {
          const p = (t - t0) / RISE, x = x0 + sw * Math.sin(ph0 + (t - t0) * 1.9), y = lerp(y0, y1, p);
          const env = Math.min(1, (t - t0) / 0.3, (t0 + RISE - t) / 0.5, (STOP - t) / 0.45);
          return { force3D: false, x, y, scale: dsc, rotation: 3 * Math.sin(ph0 * 2 + (t - t0) * 1.1), opacity: op * Math.max(0, env) * (stk ? zone(x, y) : lerp(1, zone(x, y), clamp((t - c.ctaFinal + 0.55) / 0.4, 0, 1))) };
        }, 30);
      });
    }

    // brand close, LAST: the chair draws itself stroke by stroke, "Chairo", two lines, chairo.app
    function brandClose() {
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
      const tEnd = c.filmEnd ?? (c.endUrl + 2.1);
      if (o.closeStill) {
        /* out-partying v12 (owner: "the logo should animate like before i liked that, i just dont want everything moving"):
           the chair draws itself stroke by stroke as before, but nothing moves: no logo scale, no rise, no slow push.
           "Chairo" and the url fade in in place, staggered */
        const fade = (t, at) => fromTo(t, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, at);
        fade("#cc-word", c.endWord); fade("#cc-url", c.endUrl);
        return;
      }
      if (o.closeDrift != null) {
        /* out-partying v10 (owner: "the text and logo shift and i can see how much pixels they shift … make it a simple continuous
           motion"): no per-element rise, no logo scale, no slow push. The words fade in place; the whole block makes ONE smooth
           composited drift (translate3d, sub-pixel, will-change) from the first stroke to the last frame */
        const fade = (t, at) => fromTo(t, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" }, at);
        fade("#cc-word", c.endWord); if (q("cc-c0")) fade("#cc-c0", c.endLines); if (q("cc-c1")) fade("#cc-c1", c.endLine2); fade("#cc-url", c.endUrl);
        fromTo("#cc-wrap", { y: o.closeDrift, force3D: true }, { y: 0, force3D: true, duration: tEnd - c.endLogo, ease: "sine.out" }, c.endLogo);
        return;
      }
      fromTo("#cc-logo", { scale: 0.86, y: 14 }, { scale: 1, y: 0, duration: drawD + 0.35, ease: "expo.out" }, c.endLogo);
      up("#cc-word", c.endWord, 0.45, 28); if (q("cc-c0")) up("#cc-c0", c.endLines, 0.45, 28); if (q("cc-c1")) up("#cc-c1", c.endLine2, 0.45, 28); up("#cc-url", c.endUrl, 0.45, 20);
      // never a fully static frame: the whole close settles in with one slow push
      fromTo("#cc-wrap", { scale: 1 }, { scale: 1.035, duration: tEnd - c.endLogo, ease: "sine.inOut" }, c.endLogo);
    }
  }

  root.ChairoCTA = { vo, cues, mount, animate, CHAIR, chairSvg, defaults: DEF };
})(typeof window !== "undefined" ? window : globalThis);
