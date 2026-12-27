/* episodes/hrabar-phone.js: c.ph … c.next, THE shot of the film: one phone, one finger, two answers. "Ronaldo" calls: he taps red. Kenan's offer comes: he taps "Prihvati".
   Everything around the two answers stays the same: camera, phone, hand, the way the finger comes in. Only his face changes.
   He and the street are drawn in the world (set "fon", the same place as in the street shot); the phone and the two hands near us are screen pixels (a scr layer).
   Called by hrabar-picture.js, which hands over its helpers. */
window.Z.phone = function (IN) {
  const { W, c, L, FY, BIG, S, SK, g, sm3, pulse, ease, pick, mix2, onHead, shl, thick, armE, fk, off, from, base, say, lk, B, wd, stand, legsStand, poseLegsStand, pavement, doorO, outDoor } = IN;
  const { E, e3, eo, eb, lerp, clamp, inW, f1, rect, circ, path, svgAt, setT, setO, byId, zArm, LS, LE } = W, PI = Math.PI, sin = Math.sin, cos = Math.cos;

  /* ================= the ring, in the rhythm of the sound (episodes/hrabar-sound.js: ring … ring + 1.0, quiet, ring2 = ring + 1.33 … dec). ringAt = how strong it buzzes (0 … 1), wave = the way of the soft ring that runs out round the green button ================= */
  const R1 = 1, R2 = 1.33, WV = 0.68, rp = (t) => { const u = t - c.ring; return t >= c.dec || u < 0 || (u >= R1 && u < R2) ? -1 : u < R1 ? u : u - R2; };   /* seconds since this ring began, -1 = quiet */
  const ringAt = (t) => { const u = rp(t); return u < 0 ? 0 : clamp(u / 0.06) * (t - c.ring < R1 ? clamp((R1 - u) / 0.1) : 1); }, wave = (t) => (rp(t) < 0 ? -1 : (rp(t) % WV) / WV);

  /* ================= places, screen pixels ================= */
  const PS = 1.38, PX = 732, PY = 1153, X0 = PX - 195 * PS, Y0 = PY - 422 * PS, PR = PX + 206 * PS, pt = (x, y) => [X0 + x * PS, Y0 + y * PS];
  const RED = pt(97, 684), YES = pt(226, 790);   /* where the fingertip lands: the middle of the red button · the left end of "Prihvati", the word stays free */
  const HY = 1238;   /* the middle of the hand on the right edge */
  const FON = from(156, -143, 2.6);

  /* ================= the big hands ================= */
  const SKD = "#EBC3A6", SKL = "rgba(120,60,30,.3)";
  /* his hand round the right edge, origin = the edge: the back of the palm behind the phone, three thick fingers in front of it */
  const palmB = path("M-150 -176 Q-40 -226 34 -196 Q86 -172 88 -110 V150 Q84 236 10 262 Q-80 286 -190 240 Z", SKD);
  const FI = [[-118, 96, -46], [-14, 104, -54], [88, 98, -47]];
  const fingF = FI.map(([y, h, x], i) => `<path d="M${84 - i * 3} ${y - h / 2 + 5} Q${30} ${y - h / 2 - 3} ${x + 40} ${y - h / 2} Q${x} ${y - h / 2 + 2} ${x} ${y} Q${x} ${y + h / 2 - 2} ${x + 40} ${y + h / 2} Q30 ${y + h / 2 + 1} ${84 - i * 3} ${y + h / 2 - 5}Z" fill="${SK}"/><path d="M${x + 38} ${y + h / 2 - 1} Q30 ${y + h / 2} ${82 - i * 3} ${y + h / 2 - 6}" stroke="${SKL}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x + 15} ${y - h * 0.24} Q${x + 8} ${y} ${x + 15} ${y + h * 0.24}" stroke="#fff" stroke-opacity=".42" stroke-width="6" fill="none" stroke-linecap="round"/>`).join("");
  /* the pointing hand (from its back), 0,0 = the fingertip, the finger points up, the forearm goes down: his right hand, thumb on the left */
  const pointB = `<path d="M40 250 V1100" stroke="${SK}" stroke-width="112" fill="none"/>` + [[37, 128], [71, 136], [102, 150]].map(([x, y]) => rect(x - 18, y, 36, 80, SK, 18)).join("") + `<path d="M-23 196 Q-52 176 -44 142 Q-40 122 -24 126 V170Z" fill="${SK}"/>`
    + path("M119 172 Q119 156 100 156 H-18 Q-27 158 -27 176 V214 Q-26 262 -14 300 H94 Q116 262 119 214Z", SK) + rect(-36, 128, 36, 84, SK, 14) + `<path d="M0 23 V190" stroke="${SK}" stroke-width="46" stroke-linecap="round" fill="none"/>`
    + `<path d="M22 152 V186 M54 148 V182 M87 154 V184 M-23 140 Q-26 168 -20 192" stroke="${SKL}" stroke-width="4.5" stroke-linecap="round" fill="none"/><rect x="-10" y="7" width="20" height="23" rx="9" fill="#fff" opacity=".5"/>`;

  /* ================= the set ================= */
  /* paid ads: Call.html("fnC", "Selektor") = another name, no picture */
  const SET = { fon: () => { const H = CAST.haris("harP"), d = document.createElement("div"), ph = IPhone.create(d, { id: "fnI", time: "8:01", battery: 64 }), sv = (b) => svgAt(0, 0, 1080, 1920, b);
    ph.content.innerHTML = `<div id="fnS" style="position:absolute;inset:0">${Call.html("fnC", "Ronaldo", "assets/img/ronaldo-mem.jpg")}</div><div id="fnP" style="position:absolute;inset:0;visibility:hidden">${Offer.html("fnO")}</div>`;
    return [
      { Z: 1000, html: `<div style="filter:blur(2.4px)">` + pavement("p").html + svgAt(-100, 0, 500, 800, doorO("p")) + `</div>` },
      { Z: 1000, html: svgAt(-400, 0, 1200, 900, zArm("fa1", H.shirt, H.skin) + legsStand("fnl", H)) },
      { Z: 1000, html: P2.el("harP", H, 0, FY) },
      { Z: 1000, html: svgAt(-400, 0, 1200, 900, zArm("fa0", H.shirt, H.skin)) },
      { Z: 1000, scr: true, html: `<div id="fnG" style="position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:${PX}px ${PY}px">` + sv(g("fnB", palmB, `transform="translate(${PR} ${HY})"`)) + `<div style="position:absolute;left:${PX}px;top:${PY}px;width:0;height:0;transform:scale(${PS})">${d.innerHTML}</div>` + sv(g("fnF", fingF, `transform="translate(${PR} ${HY})"`)) + `</div>` + sv(g("fnT", pointB)) },
    ]; } };
  const shot = () => ({ s: "fon", C: FON, noBlur: true });

  /* ================= he ================= */
  const GLAD = LS("r2") - 0.12;
  function harP(t) { const o = base(t, 5.3); o.s = BIG; o.har = 1; o.noLegs = 1; o.talk = say(t, "r1", "r2");
    o.mood = pick(t, [[0, "dry"], [LS("r1") - 0.02, "boredT"], [LE("r1"), "dry"], [c.ping + 0.14, "waitU"], [c.page + 0.3, "hopeful"], [GLAD, "glad"], [c.ok + 0.06, "gladH"]]);
    /* on the phone → up and away ("him again") → half to us → away, while the finger does it → the ping: back to the phone */
    lk(o, ease(t, [[0, 5.2], [LS("r1") - 0.1, 1.5], [wd("r1", 1) - 0.06, 0], [c.dec - 0.2, -5.6], [c.ping + 0.08, 5.2, 0.16]]), ease(t, [[0, 3.6], [LS("r1") - 0.1, -4.6], [wd("r1", 1) - 0.06, 0.6], [c.dec - 0.2, -1.5], [c.ping + 0.08, 3.4, 0.16]]));
    o.head = ease(t, [[0, 0.5], [LS("r1") - 0.12, -4], [c.dec - 0.2, -5], [c.ping + 0.08, 0.5], [GLAD, -3], [c.ok + 0.06, -0.5]]); o.headY = ease(t, [[0, 3], [LS("r1") - 0.12, 0], [c.ping + 0.08, 2], [GLAD, -4]]) + 3.4 * pulse(t, c.ph + 0.42, 0.5) + 7 * pulse(t, c.ok + 0.1, 0.34);
    if (t < c.ph + 0.4 || t > LS("r1") - 0.1) o.blink = 0;
    stand(o, 52, [[20, FY, 0], [84, FY, 0]], 0); return o; }
  /* the open smile: teeth, one corner higher; it moves with the voice */
  function smile(id, on, k) { const b = byId(id), G = b.querySelector(".mG"); G.setAttribute("transform", on ? `translate(81 134) rotate(-4) scale(${(1.26 - 0.06 * k).toFixed(3)} ${(0.7 + 0.62 * k).toFixed(3)}) translate(-80 -134)` : ""); if (on) { const O = b.querySelector(".mT"); O.setAttribute("opacity", 0); O.__o = 0; G.setAttribute("opacity", 1); G.__o = 1; } }
  function pose(t, C) {
    const H = harP(t); outDoor(0, C, "p"); P2.pose(byId("harP"), H); CAST.hair("harP", { cut1: 1, mid: 1, cut2: 1, up: 1 }); CAST.face("harP", H.turn); CAST.body("harP", H.s); smile("harP", t >= GLAD, t < LE("r2") ? H.talk : 0.45);
    poseLegsStand("fnl", H.s, H.hips, H.feet, [-0.35, 0.35]); ["fa0", "fa1"].forEach((i) => thick(i, H.s));
    { const [El, h] = fk(H, 0, 20, 14); armE("fa0", shl(H, 0), El, h, 1); } { const [El, h] = fk(H, 1, 8, 62); armE("fa1", shl(H, 1), El, h, 1); }
    Call.pose("fnC", t, { dec: c.dec, dark: c.dark, ringAt, wave }); Offer.pose("fnO", t, { ok: c.ok });
    { const P = byId("fnP"), q = E(c.ping, c.page, t, eo), v = t >= c.ping ? "visible" : "hidden", tr = `translateY(${f1(844 * (1 - q))}px)`; if (P.__v !== v) { P.style.visibility = v; P.__v = v; } if (P.__t !== tr) { P.style.transform = tr; P.__t = tr; } const tm = document.querySelector("#fnI-stb .tm"), o = t >= c.dark && q < 0.9 ? 0 : 1; if (tm.__o !== o) { tm.style.opacity = o; tm.__o = o; } }
    /* the phone comes up the last bit, buzzes with the ring, gives way a little under the finger */
    const q = E(c.ph - 0.06, c.ph + 0.3, t, eo), bz = 2.6 * ringAt(t) * sin(t * 72), pr = pulse(t, c.dec - 0.01, 0.18) + pulse(t, c.tap - 0.01, 0.18) + 0.8 * pulse(t, c.ping, 0.16), gt = `translate(${f1(bz)}px,${f1(54 * (1 - q) + 6 * pr)}px)`, G = byId("fnG"); if (G.__t !== gt) { G.style.transform = gt; G.__t = gt; }
    finger(t);
  }
  /* the same finger twice: from the lower left, on the glass exactly at t0, away again the same way */
  const TK = 1.7, WAY = [[c.dec, RED, 43], [c.tap, YES, 40]];
  function finger(t) { const i = t < c.ping ? 0 : 1, [t0, P, a] = WAY[i], inn = 1 - E(t0 - 0.44, t0 - 0.05, t, eo), out = E(t0 + 0.16, t0 + 0.46, t, (x) => x * x), D = 760 * Math.max(inn, out) + 26 * (1 - E(t0 - 0.06, t0, t)) + 16 * E(t0 + 0.09, t0 + 0.17, t), r = a * PI / 180;
    const on = t > t0 - 0.44 && out < 1; setO("fnT", on ? 1 : 0); if (on) setT("fnT", `translate(${f1(P[0] - sin(r) * D)} ${f1(P[1] + cos(r) * D + 6 * pulse(t, t0 - 0.01, 0.18))}) rotate(${f1(a)}) scale(${TK})`); }

  const heads = { harisP: (t) => { const q = onHead(harP(t), [146, 118]); return { Zl: 1000, x: q[0], y: q[1] }; } };
  const bubbles = [B("r1", "harisP", ["Opet ovaj."], { top: 402, cx: 822, tl: 46 }), B("r2", "harisP", ["E, to može."], { top: 402, cx: 822, tl: 46 })];
  return { SET, shot, pose: { fon: pose }, bubbles, heads, ringAt };
};
