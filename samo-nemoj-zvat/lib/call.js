/* lib/call.js: "Kenan frizer" on Haris's phone: the contact page and the outgoing call. Our own look, calm and dark, no copied phone app. 390 x 844 pt.
   One layout for both: portrait and name never move; the green "Pozovi" gives way to the three round buttons (microphone · hang up · speaker, lit).
   Needs AppS.people() (the portrait).   Call.html(p) → markup;  Call.pose(p, t, c): c = the film's cues { dial, ring1, ring2, ring3, halo, hang }, L = Z.T.lines (Kenan's lines move the ring round his portrait). */
(function () {
  const st = document.createElement("style"); st.textContent = `
  .cll{position:absolute;left:0;top:0;width:390px;height:844px;overflow:hidden;font-family:"Plus Jakarta Sans",sans-serif;color:#fff;text-align:center;-webkit-font-smoothing:antialiased;background:linear-gradient(#3A4C72,#222C45 52%,#161C2C)}
  .cll div{position:absolute;left:0;right:0;white-space:nowrap}.cll svg{position:absolute;left:0;top:0}
  .cll .gl{top:0;height:844px;background:radial-gradient(circle at 195px 238px,rgba(150,182,255,.62),rgba(150,182,255,0) 430px)}
  .cll .n{top:380px;font-weight:800;font-size:59px;line-height:74px;letter-spacing:-2.4px;word-spacing:7px}
  .cll .s{top:459px;font-weight:600;font-size:31px;line-height:40px;letter-spacing:-.4px;color:rgba(255,255,255,.86);font-variant-numeric:tabular-nums}
  .cll .go{left:30px;right:30px;top:640px;height:92px;border-radius:46px;background:#22A35A;display:flex;align-items:center;justify-content:center;gap:16px;font-weight:700;font-size:35px;letter-spacing:-.8px}
  .cll .go svg{position:static}`;
  document.head.appendChild(st);
  const REC = "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z";
  const CX = 195, CY = 238, R = 90, BY = 684, HANG = [195, BY], CALL = [195, 686];
  const ico = (d, s, col) => `<g transform="scale(${s}) translate(-12 -12)" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
  const MIC = '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 11a7 7 0 0 1-14 0M12 18v4"/>', SPK = '<path d="M11 5 6 9H2.5v6H6l5 4Z" fill="#1B2337"/><path d="M15.2 8.8a4.6 4.6 0 0 1 0 6.4M18.4 5.6a9 9 0 0 1 0 12.8"/>';
  const html = (p) => `<div class="cll" id="${p}C"><div class="gl" id="${p}gl" style="opacity:0"></div>
    <svg width="390" height="844"><g transform="translate(${CX} ${CY})"><circle id="${p}w0" r="${R}" fill="none" stroke="#fff" stroke-width="5" opacity="0"/><circle id="${p}w1" r="${R}" fill="none" stroke="#fff" stroke-width="5" opacity="0"/></g>
      <svg x="${CX - R}" y="${CY - R}" width="${2 * R}" height="${2 * R}" viewBox="-3 4 166 166"><defs><clipPath id="${p}cp"><circle cx="80" cy="87" r="83"/></clipPath></defs><g clip-path="url(#${p}cp)"><rect x="-3" y="4" width="166" height="166" fill="url(#apBg)"/><use href="#apKen"/></g></svg>
      <g id="${p}bt" style="opacity:0"><g transform="translate(70 ${BY})"><circle r="37" fill="rgba(255,255,255,.17)"/>${ico(MIC, 1.4, "#fff")}</g><g transform="translate(${HANG})"><circle r="49" fill="#E5484D"/><path d="${REC}" fill="#fff" transform="rotate(135) scale(1.95) translate(-12 -12)"/></g><g transform="translate(320 ${BY})"><circle r="37" fill="#fff"/>${ico(SPK, 1.4, "#1B2337")}</g></g></svg>
    <div class="n">Kenan frizer</div><div class="s" id="${p}s"></div>
    <div class="go" id="${p}go"><svg width="36" height="36" viewBox="0 0 24 24"><path d="${REC}" fill="#fff"/></svg>Pozovi</div></div>`;
  const $ = (i) => document.getElementById(i), cl = (v) => Math.max(0, Math.min(1, v)), eo = (x) => 1 - Math.pow(1 - cl(x), 3);
  const sty = (e, k, v) => { const q = "__" + k; if (e[q] !== v) { e.style[k] = v; e[q] = v; } }, att = (e, k, v) => { const q = "__" + k; if (e[q] !== v) { e.setAttribute(k, v); e[q] = v; } };
  /* one tone = 1 s (European), the third is cut off by "HALO!";  ring(t) = seconds since this tone began, -1 = quiet */
  const TONE = 1, ring = (t, c) => { if (t >= c.halo) return -1; for (const r of [c.ring3, c.ring2, c.ring1]) if (t >= r) return t - r < TONE ? t - r : -1; return -1; };
  const glow = (t, c) => { const u = ring(t, c); return u < 0 ? 0 : cl(u / 0.12) * (1 - cl((u - TONE * 0.45) / (TONE * 0.55))); };   /* 0 … 1, for the light on the cushion too */
  const KEN = ["l9", "l9b", "l10", "l12", "l14"], talk = (t, L) => { for (const k of KEN) { const l = L && L[k]; if (l && t > l.start - 0.04 && t < l.end + 0.1) return cl((t - l.start + 0.04) / 0.1) * cl((l.end + 0.1 - t) / 0.12) * (0.62 + 0.38 * Math.sin((t - l.start) * 15)); } return 0; };
  const label = (t, c) => (t < c.dial ? "" : t < c.halo ? "Pozivanje…" : t < c.hang ? ((n) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`)(Math.floor(t - c.halo + 1e-6)) : "Poziv završen");
  function pose(p, t, c, L) {
    const s = $(p + "s"), v = label(t, c); if (s.__v !== v) { s.textContent = v; s.__v = v; }
    /* the tap: the button answers on the same frame, then the round ones take its place, never both at once; after the call only the words stay */
    const go = $(p + "go"), q = eo((t - c.dial - 0.07) / 0.14), z = t >= c.hang ? 0 : q;
    sty(go, "visibility", t < c.dial + 0.085 ? "inherit" : "hidden"); sty(go, "opacity", t < c.dial ? "1" : "0.6"); sty(go, "transform", t < c.dial ? "none" : "scale(.95)");
    sty($(p + "bt"), "opacity", z.toFixed(3)); sty(s, "opacity", t < c.hang ? cl((t - c.dial) / 0.08).toFixed(3) : "1");
    /* every tone: a soft ring runs out from his portrait and the screen gets lighter; when he talks, the ring stays close and follows the voice */
    const u = ring(t, c), k = t >= c.halo && t < c.hang ? talk(t, L) : 0;
    [0, 1].forEach((i) => { const e = $(p + "w" + i), w = u < 0 ? -1 : (u - 0.22 * i) / 0.72, on = w > 0 && w < 1; att(e, "r", (on ? R + 60 * eo(w) : R + 9 + (i ? 20 : 8) * k).toFixed(1)); att(e, "opacity", (on ? 0.75 * (1 - w) : k * (i ? 0.3 : 0.7)).toFixed(3)); });
    sty($(p + "gl"), "opacity", Math.max(glow(t, c), 0.55 * k, t >= c.halo && t < c.hang ? 0.25 : 0).toFixed(3));
  }
  window.Call = { html, pose, glow, ring, label, HANG, CALL };
})();
