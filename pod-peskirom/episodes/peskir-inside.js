/* episodes/peskir-inside.js: under the towel. One warm dark space with both faces in it, at the same places as in the room (Haris x 270, Dino x 270 + GAP), so the way through the dark is the way from chair to chair; steam at several depths. INSIDE(W, M) → pose(t). */
window.INSIDE = function (W, M) {
  const { c, LS, LE, E, lerp, clamp, inW, f1, rect, circ, ell, path, svgAt, setT, setO, byId, SET } = W, { lay, box, body, seat, talk, show, HAR, DIN, pulse } = M, sin = Math.sin, GAP = 440, w = (i, n) => W.LINES[i].words[n];
  const L = (Z, html, on) => ({ Z, html, on });
  /* a cloud of steam = three soft discs; it rises, thins out and starts again (a loop in t) */
  const PF = []; let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (const [z, n, r0, op] of [[1420, 9, 190, 0.2], [860, 8, 92, 0.3], [740, 6, 60, 0.26]]) for (let i = 0; i < n; i++) PF.push({ z, i, x: -260 + (1600 * (i + 0.2 + 0.6 * rnd())) / n, y: 1010 + 420 * (rnd() - 0.35), r: r0 * (0.75 + 0.6 * rnd()), sp: 34 + 40 * rnd(), ph: rnd(), op: op * (0.7 + 0.5 * rnd()) });
  const steam = (z) => L(z, svgAt(-1200, -400, 3400, 3200, PF.map((p, k) => (p.z !== z ? "" : `<g id="sm${k}"><ellipse rx="${f1(p.r * 1.5)}" ry="${f1(p.r)}" fill="url(#smG)"/><ellipse cx="${f1(p.r * 0.7)}" cy="${f1(-p.r * 0.5)}" rx="${f1(p.r)}" ry="${f1(p.r * 0.8)}" fill="url(#smG)"/></g>`)).join("")));
  /* the light that comes through the cloth: rows of small warm squares on a round vault far behind */
  const vault = (() => { let s = ""; for (let i = -26; i <= 46; i++) for (let j = -9; j <= 12; j++) { const x = 90 * i, y = 1000 + 90 * j, a = Math.max(0, 0.62 - 0.0011 * Math.hypot((((x + 540) % 1080) + 1080) % 1080 - 540, (y - 560) * 0.9) * 0.55); if (a > 0.03) s += rect(x, y, 56, 56, "#E08A4A", 14, `opacity="${a.toFixed(2)}"`); } return s; })();
  SET.inside = () => [
    L(2600, svgAt(-4000, -4000, 9000, 9000, `<defs><radialGradient id="inBg" gradientUnits="userSpaceOnUse" cx="540" cy="700" r="3200" gradientTransform="translate(540 700) scale(1.5 1) translate(-540 -700)"><stop offset="0" stop-color="#8A3E20"/><stop offset=".35" stop-color="#5E2715"/><stop offset="1" stop-color="#2B100A"/></radialGradient><radialGradient id="smG"><stop offset="0" stop-color="#FFE6CF" stop-opacity=".9"/><stop offset=".5" stop-color="#FFDCC0" stop-opacity=".45"/><stop offset="1" stop-color="#FFD2B0" stop-opacity="0"/></radialGradient></defs>` + rect(-4000, -4000, 9000, 9000, "url(#inBg)"))),
    L(1900, svgAt(-2600, -200, 7000, 2600, vault)), steam(1420),
    L(1000, `<div style="position:absolute;left:0;top:0;filter:sepia(.22) saturate(1.25) brightness(.86)">${box("iH", { ...HAR, shirt: "#30140D", acc2: "#260F09", band: "#30140D" })}${box("iD", { ...DIN, shirt: "#30140D", acc2: "#260F09" })}</div>`),
    steam(860),
    /* between the two of them: the edge of one towel and the edge of the other, hanging threads: we leave one and come into the other */
    L(820, svgAt(300, 0, 400, 2200, `<g id="inF" transform="translate(449 0) scale(.33 1)"><path d="M20 0 Q60 500 26 900 T40 1700 T20 2200 H96 Q130 1700 100 1300 T112 560 T92 0Z" fill="#6E3018"/><path d="M36 0 Q74 500 42 900 T56 1700 T36 2200" stroke="#C97C48" stroke-width="9" fill="none"/><path d="M80 0 Q112 480 92 900 T92 2200" stroke="#4A1D0E" stroke-width="8" fill="none"/><path d="M176 0 Q150 520 186 1000 T170 2200 H232 Q262 1500 236 1000 T240 0Z" fill="#7C381C"/><path d="M190 0 Q166 520 200 1000 T186 2200" stroke="#D98C54" stroke-width="8" fill="none"/>` + [122, 136, 150, 163].map((x, i) => `<path d="M${x} 0 Q${x + (i % 2 ? 9 : -9)} 700 ${x} 1100 T${x} 2200" stroke="#A65A32" stroke-width="3.5" fill="none"/>`).join("") + `</g>`)), steam(740),
    { Z: 1000, scr: 1, html: svgAt(0, 0, 1080, 1920, `<defs><radialGradient id="inV" gradientUnits="userSpaceOnUse" cx="540" cy="1060" r="1150"><stop offset=".45" stop-color="#1C0905" stop-opacity="0"/><stop offset=".72" stop-color="#1C0905" stop-opacity=".5"/><stop offset="1" stop-color="#1C0905" stop-opacity=".86"/></radialGradient></defs>` + rect(0, 0, 1080, 1920, "url(#inV)")) }];
  function pose(t) {
    PF.forEach((p, k) => { const u = (((t * p.sp) / 260 + p.ph) % 1 + 1) % 1; setT("sm" + k, `translate(${f1(p.x + 16 * sin(t * 0.8 + k))} ${f1(p.y + 110 - 260 * u)}) scale(${(0.7 + 0.6 * u).toFixed(3)})`); setO("sm" + k, p.op * sin(Math.PI * u)); });
    const H = body(t, 0.7, { X: 270, Y: 1060, s: 2.1, mood: "blissG", head: 4 * sin(t * 2.6) - 2 }); talk(H, t, "l3"); H.blink = 0; seat(H); show("iH", H);
    /* Dino holds his breath: the eyes wide, on us, then to the side where the voice comes from; the cheeks are full, a drop runs down */
    const D = body(t, 2.2, { X: 270 + GAP, Y: 1060, s: 2.1, mood: "held", look: -9, lookY: 1, turn: -0.18, still: 1 }, [[c.inD - 0.08, 0.16, { look: 0, lookY: 0, turn: 0 }], [c.inD + 0.42, 0.12, { look: -9 }]]); D.blink = 0; D.wide = 1 + 0.12 * E(c.inD - 0.1, c.inD + 0.1, t, W.eo); D.sweat = clamp((t - c.inD + 0.15) / 0.95, 0, 0.99); D.flush = 0.16; seat(D); show("iD", D);
  }
  return { pose, GAP };
};
