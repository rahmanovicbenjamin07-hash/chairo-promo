/* lib/world.js — "Zatvoreno" (rough animatic): the pljacka low-poly NIGHT shop, lights off, the street light through the glass.
   Kenan flat on the floor behind the chair with the mop while Faruk bangs the glass over „ZATVORENO" → a phone flashlight sweeps
   the mirrors → Kenan rolls behind the coat stand and stands stiff → the beam on his sneakers → Faruk's line → ★ Kenan, eyes shut →
   the knocking stops, he peeks over the chair → FOUR faces on the glass → his phone rings and lights his face → „EVO GA!" →
   Faruk „Ima l' sutra?!" → Dino on his phone → shows Faruk „Zakazano" → phones out → Kenan on his back, four „Novi termin" pushes
   on his phone → the faces leave, he nods and mops lying down (the CTA comes down over it).
   renderAt(t) is a pure function of t (cues from timing.js). Pieces: lib/kit.js (renderer + post + person rig + IK + iPhone);
   the shop and the hair shells are lifted from pljacka/lib/world.js. The DOM layer (hook type, CTA) is lib/film.js. */
import * as K from "./kit.js";
const { THREE, scene, camera, renderer, post, W, H, V, UP, M, mesh, boxMM, canvasTex, rng, clamp, lerp, person, apply, makePhone, stubPhone,
  hemi, key, sconceL, sconceR, faceLight, phoneLight, goldFill, winLight, allLightsOff, proj, PH_D } = K;
const Z = window.Z, T = Z.T, c = T.cues, FPS = 30, BEAT = c.beat;
renderer.localClippingEnabled = true;

let resolveReady;
window.__hf = window.__hf || {};
window.__hf.buildReady = window.__hf.buildReady || {};
window.__hf.buildReady["zt-world"] = new Promise((r) => (resolveReady = r));
try { await Promise.all(['800 30px "Plus Jakarta Sans"', '600 15px "Inter"'].map((f) => document.fonts.load(f, "ŠšĆćŽžčđ"))); } catch (e) { /* fallback */ }

const seg = (t, a, b) => clamp((t - a) / (b - a));
const eio = (p) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2; };
const eo = (p) => 1 - (1 - clamp(p)) ** 3;
const sio = (p) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(p));
const vl = (a, b, p) => a.clone().lerp(b, p);
const HC = 0.12;

/* ================= the shop (pljacka), facing the street door (z = -1.8) ================= */
/* ================= the shop, facing the street door (z = -1.8); the counter at z 2.75–3.1, Kenan behind it ================= */
const checker = canvasTex(512, 512, (g, w) => { const n = 4, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? "#1c1c1e" : "#d8d2c2"; g.fillRect(i * s, j * s, s, s); } });
checker.wrapS = checker.wrapT = THREE.RepeatWrapping; checker.repeat.set(7, 7);
{ const f = mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshStandardMaterial({ map: checker, roughness: 0.5 }), null, 0, 0, 1.5, false); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; }
const wallM = M(0x3a4150), wainM = M(0x515151), trimM = M(0xd9d2c2), woodM = M(0x6b4a33), frameM = M(0x1b1b1d);
const ZW = -1.8;
boxMM(-3, 0, ZW - 0.1, -0.55, 0.9, ZW, wainM); boxMM(0.55, 0, ZW - 0.1, 3, 0.9, ZW, wainM);
boxMM(-3, 2.35, ZW - 0.1, 3, 3.2, ZW, wallM); boxMM(-3, 0, ZW - 0.1, -2.2, 3.2, ZW, wallM); boxMM(2.2, 0, ZW - 0.1, 3, 3.2, ZW, wallM);
boxMM(-0.72, 0.9, ZW - 0.1, -0.55, 2.35, ZW, wallM); boxMM(0.55, 0.9, ZW - 0.1, 0.72, 2.35, ZW, wallM);
boxMM(-2.3, 0, ZW, -2.2, 3.2, 4.6, wallM); boxMM(2.2, 0, ZW, 2.3, 3.2, 4.6, wallM); boxMM(-3, 3.1, ZW, 3, 3.2, 4.6, M(0x2a2e36), null, false);
boxMM(-2.2, 0, ZW, -2.15, 0.95, 4.6, wainM); boxMM(2.15, 0, ZW, 2.2, 0.95, 4.6, wainM);
boxMM(-3, 0, 4.5, 3, 3.2, 4.6, wallM);   // the back wall behind the counter (the CTA wide and the bench shots see it)
const street = canvasTex(512, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#0c1638"); gr.addColorStop(1, "#24356e"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = rng(3); for (let x = 0; x < w;) { const bw = 30 + R() * 50, bh = 90 + R() * 120; g.fillStyle = "#0a0f22"; g.fillRect(x, h - bh, bw, bh);
    for (let yy = h - bh + 8; yy < h - 30; yy += 14) for (let xx = x + 5; xx < x + bw - 6; xx += 10) if (R() < 0.3) { g.fillStyle = R() < 0.7 ? "#ffd27a" : "#9fd0ff"; g.fillRect(xx, yy, 4, 6); } x += bw + 4; }
  g.fillStyle = "#3a3f4a"; g.fillRect(0, h - 26, w, 26); });
const streetM = new THREE.MeshBasicMaterial({ map: street, color: 0xffffff });
mesh(new THREE.PlaneGeometry(7, 2.8), streetM, null, 0, 1.25, ZW - 1.6, false);
[[-2.2, -0.72], [0.72, 2.2]].forEach(([a, b]) => { boxMM(a, 0.9, ZW - 0.06, b, 0.96, ZW + 0.02, trimM); boxMM(a, 2.29, ZW - 0.06, b, 2.35, ZW + 0.02, trimM); boxMM((a + b) / 2 - 0.02, 0.96, ZW - 0.06, (a + b) / 2 + 0.02, 2.29, ZW + 0.02, trimM); });
// the shop name on the window glass, big and plain. v3 (critique: the mirrored „ꓭ3ꓘ" read as a bug): drawn readable from inside
{ const t = canvasTex(512, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.save(); g.fillStyle = "rgba(242,239,230,.9)"; g.font = '800 64px "Plus Jakarta Sans", sans-serif'; g.textAlign = "center"; g.fillText("BRKO BARBER", w / 2, 84); g.restore(); });
  const m = mesh(new THREE.PlaneGeometry(1.3, 0.32), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0.85 }), null, 1.46, 2.05, ZW + 0.03, false); }
// the door: shut on frame 0 (the street through its glass), kicked open on the slam, bouncing off the wall (left hinge)
const door = new THREE.Group(); door.position.set(-0.55, 0, ZW); scene.add(door);
boxMM(0, 0, -0.03, 1.08, 2.3, 0.03, frameM, door); mesh(new THREE.PlaneGeometry(0.86, 1.7), new THREE.MeshStandardMaterial({ color: 0x7f9ccc, transparent: true, opacity: 0.35, roughness: 0.1 }), door, 0.54, 1.3, 0.035, false);
boxMM(0.12, 1.0, 0.03, 0.96, 1.05, 0.07, M(0xb8bcc4, { metalness: 0.6, roughness: 0.3 }), door);
boxMM(-0.6, 0, ZW - 0.1, -0.55, 2.35, ZW + 0.02, frameM); boxMM(0.55, 0, ZW - 0.1, 0.6, 2.35, ZW + 0.02, frameM); boxMM(-0.6, 2.3, ZW - 0.1, 0.6, 2.35, ZW + 0.02, frameM);
// ceiling panel lights (lit shades, no halo) + a barber pole outside by the door
const panelM = new THREE.MeshBasicMaterial({ color: 0xf4f1ea });
[[-1.1, 0.2], [1.1, 0.2], [-1.1, 2.4], [1.1, 2.4], [-1.1, -1.0], [1.1, -1.0]].forEach(([x, z]) => mesh(new THREE.BoxGeometry(0.9, 0.03, 0.3), panelM, null, x, 3.08, z, false));
{ const poleT = canvasTex(64, 256, (g, w, h) => { g.fillStyle = "#f2efe6"; g.fillRect(0, 0, w, h);
    g.save(); g.transform(1, 0.55, 0, 1, 0, 0); for (let y = -h; y < h; y += 48) { g.fillStyle = "#b22a2a"; g.fillRect(0, y, w, 16); g.fillStyle = "#2a4ab2"; g.fillRect(0, y + 24, w, 16); } g.restore(); });
  mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.6, 16), new THREE.MeshStandardMaterial({ map: poleT, roughness: 0.4 }), null, 0.85, 1.9, ZW + 0.12); }
// the waiting bench along the left wall (the bench row at the end): seat, backboard, legs
boxMM(-2.15, 0.42, -1.6, -1.7, 0.48, 2.1, woodM); boxMM(-2.15, 0.48, -1.6, -2.1, 0.95, 2.1, woodM);
[-1.5, -0.4, 0.8, 2.0].forEach((z) => boxMM(-2.1, 0, z - 0.03, -1.75, 0.42, z + 0.03, woodM));
// a mirror station on the right wall
{ const mir = mesh(new THREE.PlaneGeometry(1.4, 1.1), new THREE.MeshStandardMaterial({ color: 0x5a6a88, roughness: 0.15, metalness: 0.3 }), null, 2.14, 1.75, 0.9, false); mir.rotation.y = -Math.PI / 2;
  boxMM(1.85, 0.86, 0.1, 2.15, 0.92, 1.7, woodM); boxMM(1.88, 0, 0.12, 2.15, 0.86, 1.68, M(0x2a2420)); }

/* ================= the hair shells (pljacka) ================= */
const SKR = [0.1035, 0.1242, 0.1127];
const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const pw = (pts, a) => { for (let i = 1; i < pts.length; i++) if (a <= pts[i][0]) { const [a0, y0] = pts[i - 1], [a1, y1] = pts[i]; return lerp(y0, y1, (a - a0) / (a1 - a0)); } return pts[pts.length - 1][1]; };
// the natural hairline by the angle round the head (a: 0 = the middle of the forehead, 0.5 = over the ear, 1 = the nape)
const HAIRLINE = [[0, 0.086], [0.22, 0.082], [0.36, 0.052], [0.5, 0.036], [0.6, 0.024], [0.78, -0.03], [1, -0.065]];
const hairline = (a) => pw(HAIRLINE, a);
/* one shell: s.line(v) the hairline height (head-local, above the head centre) · s.off(v) the thickness · s.col(v) a THREE.Color ·
   s.band the distance (m) over which the thickness eases in from the hairline · s.cut(v) drop a triangle (bald patch, runway) ·
   s.map(p, v) remap a vertex (the flat-top) · s.low the lowest height kept (default: just under the skull's equator) */
function hairShell(par, s) {
  const src = new THREE.SphereGeometry(1, 120, 80).toNonIndexed(), A = src.attributes.position, pos = [], col = [];
  const info = (i) => { const u = V(A.getX(i), A.getY(i), A.getZ(i)); const ph = Math.atan2(u.x, u.z), a = Math.abs(ph) / Math.PI, yr = u.y * SKR[1], x = u.x * SKR[0];
    const v = { u, ph, a, yr, x, z: u.z * SKR[2] }; v.d = yr - s.line(v); return v; };
  for (let i = 0; i < A.count; i += 3) {
    const vs = [info(i), info(i + 1), info(i + 2)];
    if (Math.max(vs[0].d, vs[1].d, vs[2].d) <= 0) continue;
    if (Math.min(vs[0].yr, vs[1].yr, vs[2].yr) < (s.low ?? -0.1)) continue;
    const cx = { u: vs[0].u.clone().add(vs[1].u).add(vs[2].u).normalize() }; cx.ph = Math.atan2(cx.u.x, cx.u.z); cx.a = Math.abs(cx.ph) / Math.PI; cx.yr = cx.u.y * SKR[1]; cx.x = cx.u.x * SKR[0]; cx.z = cx.u.z * SKR[2];
    if (s.cut && s.cut(cx)) continue;
    vs.forEach((v) => {
      const nrm = V(v.u.x / SKR[0], v.u.y / SKR[1], v.u.z / SKR[2]).normalize();
      const off = Math.max(0.0032, s.off(v) * smooth(0, s.band ?? 0.012, v.d));
      const p = V(v.u.x * SKR[0], v.u.y * SKR[1], v.u.z * SKR[2]).multiplyScalar(0.985).add(nrm.multiplyScalar(off));
      if (s.map) s.map(p, v);
      pos.push(p.x, p.y + HC, p.z); const c_ = s.col(v); col.push(c_.r, c_.g, c_.b);
    });
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
  return mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: s.rough ?? 0.92, side: THREE.DoubleSide }), par, 0, 0, 0, false);
}
const C3 = (h) => new THREE.Color(h);
const teeth = (ph, n, amp) => amp * (((ph * n / Math.PI) % 1 + 1) % 1);   // a ragged scissor edge
function haircut(P, kind, skin) {
  const g = new THREE.Group(); P.head.add(g);
  const SKC = C3(skin), stub = (k) => SKC.clone().lerp(C3(0x1a120c), k);
  if (kind === "fringe") {   // Haris: a crooked kitchen-scissors BOWL: one tilted rim all round (high on his right, low over the
    // left ear), a ragged slanted fringe well above the brows with one notch, a puffed mushroom rim
    const C = C3(0x8a5a30), line = (v) => {
      const sideTilt = -0.022 * Math.sin(v.ph);                                // crooked: lower on one side
      const front = 0.104 - 0.022 * clamp(v.ph / 0.9 * 0.5 + 0.5) + teeth(v.ph, 7, 0.009) + (Math.abs(v.ph - 0.32) < 0.07 ? 0.014 : 0);   // slanted, ragged, a notch
      const a = v.a; return a < 0.3 ? front : lerp(Math.max(0.034 + sideTilt, 0.012), 0.0, smooth(0.55, 1, a)) * smooth(0.3, 0.42, a) + front * (1 - smooth(0.3, 0.42, a));
    };
    hairShell(g, { line, band: 0.006, off: (v) => 0.011 + 0.009 * (1 - smooth(0, 0.035, v.d)), col: (v) => C.clone().multiplyScalar(0.9 + 0.12 * ((v.ph * 9) % 1)) });
  } else if (kind === "mullet") {   // Emir: short-ish sides, a shiny BALD crown, the business-in-the-back hanging down the nape
    const C = C3(0x4a3220);
    const bald = (v) => { const q = V(0, 1, 0.42).normalize(); return v.u.dot(q) > 0.86; };   // a big patch, tipped to the front
    hairShell(g, { line: (v) => hairline(v.a) + 0.004, band: 0.01, off: (v) => 0.009 + 0.004 * smooth(0.5, 1, v.a), cut: bald, col: () => C });
    hairShell(g, { line: (v) => -0.5, low: -0.2, band: 0.001, off: () => 0.0024, cut: (v) => !bald(v), col: () => SKC.clone().multiplyScalar(1.12), rough: 0.3 });   // the shine on the bald crown
    // the mullet: a curtain from the back of the skull straight down to the hood (it starts on the shell, no gap)
    const yT = -0.02, k = Math.sqrt(1 - (yT / SKR[1]) ** 2), pts = [];
    for (let j = 0; j <= 20; j++) { const ph = Math.PI - 1.2 + 2.4 * j / 20, r = 0.0105; pts.push(V(Math.sin(ph) * (SKR[0] * k * 0.985 + r), 0, Math.cos(ph) * (SKR[2] * k * 0.985 + r))); }
    const curve = new THREE.CatmullRomCurve3(pts), sh = new THREE.Shape(); const prof = curve.getPoints(40);
    const geo = new THREE.BufferGeometry(), vv = [];
    for (let j = 0; j < prof.length - 1; j++) { const a0 = prof[j], a1 = prof[j + 1], f = (p) => -0.16 - 0.025 * Math.sin(Math.PI * (j / (prof.length - 1))) + teeth(j, 3, 0.02);
      const y0 = HC + yT + 0.004, y1a = HC + f(a0), y1b = HC + f(a1);
      vv.push(a0.x, y0, a0.z, a1.x, y0, a1.z, a1.x * 0.94, y1b, a1.z * 0.94, a0.x, y0, a0.z, a1.x * 0.94, y1b, a1.z * 0.94, a0.x * 0.94, y1a, a0.z * 0.94); }
    geo.setAttribute("position", new THREE.Float32BufferAttribute(vv, 3)); geo.computeVertexNormals();
    mesh(geo, M(C.getHex(), { side: THREE.DoubleSide }), g, 0, 0, 0, false);
  } else if (kind === "stepped") {   // Tarik: shaved sides (stubble on skin), then a crooked STEPPED FLAT-TOP rising straight off the scalp
    const L = (v) => Math.max(0.058, hairline(v.a));
    hairShell(g, { line: (v) => hairline(v.a) - 0.004, band: 0.004, off: () => 0.0034, col: (v) => stub(0.5) });   // the shaved sides (dark stubble)
    hairShell(g, { line: L, band: 0.003, off: () => 0.006, col: (v) => C3(v.yr > 0.11 ? 0x1c140e : 0x140e0a),
      map: (p, v) => {   // straight sides from the ledge up, a flat crooked top in two steps
        const Lh = L(v), kL = Math.sqrt(Math.max(0, 1 - (Lh / SKR[1]) ** 2)), th = Math.acos(clamp(v.u.y, -1, 1)), thL = Math.acos(clamp(Lh / SKR[1], -1, 1));
        const s_ = clamp(th / thL), sx = Math.sin(v.ph), cz = Math.cos(v.ph), rx = SKR[0] * kL * sx + 0.008 * sx, rz = SKR[2] * kL * cz + 0.008 * cz;
        const top = 0.15 + 0.018 * (rx / 0.1) + (rx > 0.012 ? 0.014 : 0);   // tilted + one step
        if (s_ > 0.5) { p.x = rx; p.z = rz; p.y = lerp(top, Lh, (s_ - 0.5) / 0.5); } else { p.x = rx * s_ / 0.5; p.z = rz * s_ / 0.5; p.y = top; }
      } });
  } else if (kind === "runway") {   // Dino: thick dark hair with ONE wide clipper stripe down the middle, forehead to crown (scalp shows)
    const C = C3(0x1a1410), lane = (v) => Math.abs(v.x) < 0.024 && v.z > -0.07;
    hairShell(g, { line: (v) => hairline(v.a), band: 0.01, off: (v) => 0.013, cut: lane, col: () => C });
    hairShell(g, { line: (v) => hairline(v.a), band: 0.001, off: () => 0.0026, cut: (v) => !lane(v), col: () => stub(0.18) });
  } else if (kind === "fade") {   // Kenan: a clean skin fade: skin at the hairline → stubble → a short dark textured top
    hairShell(g, { line: (v) => hairline(v.a), band: 0.05, off: (v) => 0.004 + 0.01 * smooth(0.05, 0.1, v.yr), col: (v) => { const k = smooth(-0.02, 0.07, v.yr + 0.03 * (1 - smooth(0, 0.4, v.a))); return stub(0.25 + 0.75 * k).multiplyScalar(k > 0.95 ? 0.9 + 0.2 * ((v.ph * 13 + v.yr * 90) % 1) : 1); } });
  } else if (kind === "halfcut") {   // Senad: mid-cut: his right side already a fade, his left side still long, the top untouched
    const C = C3(0x2a211b);
    hairShell(g, { line: (v) => hairline(v.a) - (v.x > 0 ? 0.012 : 0), band: 0.02,
      off: (v) => (v.x > 0 ? 0.016 : lerp(0.004, 0.015, smooth(0.04, 0.1, v.yr))),
      col: (v) => (v.x > 0 ? C : stub(0.3 + 0.7 * smooth(0.0, 0.08, v.yr)).lerp(C, smooth(0.07, 0.1, v.yr))) });
  }
  return g;
}
// a clipping plane on every material of a haircut (the clipper pass reveals the new fade behind it)

/* ================= Zatvoreno: the shop at night (lights off), glass in the windows, the sign, the chair, the coat stand, the mop ================= */
panelM.color.setHex(0x34363c);   // the ceiling panels are OFF
// the door is a GLASS door (pljacka's was a dark slab with a tinted plane on it): a thin frame + clear glass, so the faces read through it
door.children[0].visible = false; door.children[1].material.opacity = 0.14; door.children[1].material.roughness = 0.45; door.children[1].material.depthWrite = false;
[[0, 0, 0.1, 2.3], [0.98, 0, 1.08, 2.3], [0.1, 2.15, 0.98, 2.3], [0.1, 0, 0.98, 0.42]].forEach(([a, b, c_, d]) => boxMM(a, b, -0.03, c_, d, 0.03, frameM, door));
const glassM = new THREE.MeshStandardMaterial({ color: 0x9fb4d8, transparent: true, opacity: 0.14, roughness: 0.45, metalness: 0.1, depthWrite: false });
[[-1.46, 1.48], [1.46, 1.48]].forEach(([x, w]) => { const g = mesh(new THREE.PlaneGeometry(w, 1.33), glassM, null, x, 1.625, ZW - 0.02, false); g.receiveShadow = false; });
// „ZATVORENO" on a card hanging inside the door glass (readable from inside: the side the customer sees says OTVORENO… we show ours)
{ const t = canvasTex(512, 170, (g, w, h) => { g.fillStyle = "#f2efe6"; g.fillRect(0, 0, w, h); g.strokeStyle = "#141414"; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = "#b8282a"; g.font = '800 74px "Plus Jakarta Sans", sans-serif'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(Z.sign, w / 2, h / 2 + 4); });
  mesh(new THREE.PlaneGeometry(0.5, 0.166), new THREE.MeshStandardMaterial({ map: t, roughness: 0.7, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.18 }), door, 0.54, 1.18, 0.05, false);
  [-0.17, 0.17].forEach((dx) => { const s = mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.2, 4), M(0x8a8a8a), door, 0.54 + dx * 0.6, 1.33, 0.05, false); s.rotation.z = dx * 1.2; }); }
// the barber chair (side-on to the door, facing the mirror on the right wall)
const CH = { x: 0.6, z: 0.6 };
{ const chromeM = M(0xb8bcc4, { metalness: 0.6, roughness: 0.35 }), leatherM = M(0x1d1d20, { roughness: 0.55 });
  const g = new THREE.Group(); g.position.set(CH.x, 0, CH.z); g.rotation.y = Math.PI / 2; scene.add(g);
  mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.04, 16), chromeM, g, 0, 0.02, 0); mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.4, 10), chromeM, g, 0, 0.24, 0);
  boxMM(-0.26, 0.44, -0.24, 0.26, 0.56, 0.26, leatherM, g); boxMM(-0.26, 0.56, -0.3, 0.26, 1.12, -0.2, leatherM, g);
  boxMM(-0.3, 0.66, -0.2, -0.24, 0.72, 0.22, leatherM, g); boxMM(0.24, 0.66, -0.2, 0.3, 0.72, 0.22, leatherM, g); }
// the coat stand: one thin pole, a small round foot, four hooks, a jacket on the left hook (thinner than Kenan: that's the joke)
const CS = V(-0.9, 0, 1.2);
{ const woodD = M(0x2a1d14, { roughness: 0.6 });
  mesh(new THREE.CylinderGeometry(0.018, 0.022, 1.78, 10), woodD, null, CS.x, 0.89, CS.z);
  mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.03, 18), woodD, null, CS.x, 0.015, CS.z);
  mesh(new THREE.SphereGeometry(0.03, 10, 8), woodD, null, CS.x, 1.8, CS.z);
  [0, 1, 2, 3].forEach((i) => { const a = i * Math.PI / 2 + 0.4, h = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.14, 6), woodD, null, CS.x + Math.sin(a) * 0.05, 1.7, CS.z + Math.cos(a) * 0.05); h.rotation.set(Math.cos(a) * 0.9, 0, -Math.sin(a) * 0.9); });
  const coat = mesh(new THREE.CapsuleGeometry(0.11, 0.42, 4, 10), M(0x5a4a3a, { roughness: 0.9 }), null, CS.x - 0.12, 1.12, CS.z + 0.02); coat.scale.set(0.8, 0.8, 0.5); }
// the mop: a handle + a head of strands
const MOP = new THREE.Group(); scene.add(MOP);
{ mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.3, 8), M(0x6b7f9a, { roughness: 0.5 }), MOP, 0, 0.65, 0);
  const R = rng(5); for (let i = 0; i < 26; i++) { const a = R() * Math.PI * 2, r = 0.02 + R() * 0.05; const s = mesh(new THREE.CylinderGeometry(0.008, 0.006, 0.2, 4), M(0xd8d2c2, { roughness: 1 }), MOP, Math.cos(a) * r, -0.06, Math.sin(a) * r, false); s.rotation.set(Math.sin(a) * 0.5, 0, Math.cos(a) * 0.5); } }
// MOP local: +y from the head (origin, on the floor) up the handle; placeMop(head point, handle direction)
function placeMop(headP, dir) { MOP.position.copy(headP); MOP.quaternion.setFromUnitVectors(UP, dir.clone().normalize()); }

/* ================= people ================= */
const KEN = person({ skin: 0xa8714c, hairC: 0x16110d, hair: "none", beard: true, shirt: 0x24262b, pants: 0x2a2d36, lips: 0x7a4030, iris: 0x22150c, apron: 0x1d1d20, shoes: 0xf2efe6 });
haircut(KEN, "fade", 0xa8714c);
const KEN_PH = makePhone(); stubPhone(KEN_PH); KEN_PH.g.visible = false;
// the four at the glass: Faruk + Dino at the door, Haris left window, Tarik right window (inside view, left → right)
const FR = [
  { n: "Haris", x: -1.0, o: { skin: 0xc48c68, hairC: 0x1a1410, hair: "curly", shirt: 0x5a5e68, pants: 0x1d1f24, longSleeve: true } },
  { n: "Faruk", x: -0.25, o: { skin: 0xd09a78, hairC: 0x2a1d14, hair: "short", shirt: 0x34385a, pants: 0x1d1f24, longSleeve: true } },
  { n: "Dino", x: 0.25, o: { skin: 0xc89070, hairC: 0x120d0a, hair: "fade", shirt: 0x4a5a3c, pants: 0x22252c, longSleeve: true } },
  { n: "Tarik", x: 1.05, o: { skin: 0xb98060, hairC: 0x3b2a20, hair: "short", shirt: 0x2e3038, pants: 0x1d1f24, longSleeve: true } },
].map((f, i) => { const P = person(f.o); const ph = makePhone(); stubPhone(ph); ph.g.visible = false; return { ...f, i, P, ph }; });
const FARUK = FR[1], DINO = FR[2];
const ZG = ZW - 0.03;   // the outside face of the glass

function talk(t, ids) { let v = 0; for (const id of ids) { const L = T.lines[id]; if (!L || t < L.start - 0.05 || t > L.end + 0.1) continue;
  for (const w of L.times) { const k = t - w; if (k > 0 && k < 0.16) v = Math.max(v, Math.sin(Math.PI * k / 0.16)); } } return v * 0.75; }
const fwd = (yaw) => V(Math.sin(yaw), 0, Math.cos(yaw));
const qY = (a) => new THREE.Quaternion().setFromAxisAngle(UP, a), qX = (a) => new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), a), qZ = (a) => new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), a);
const Q_PRONE = qX(Math.PI / 2);                              // face down, head toward +z (the camera side), feet to the door
const Q_BACK = qZ(Math.PI).multiply(qX(Math.PI / 2));         // on his back, head toward +z
const Q_STAND = qY(Math.PI);                                  // standing, facing the door (−z)
const bodyPt = (pos, q, lx, ly, lz) => V(lx, ly, lz).applyQuaternion(q).add(pos);   // a point in the body frame (pelvis origin)
const knockHits = []; c.knocks.forEach((k) => [0.04, 0.26, 0.46].forEach((d) => knockHits.push(k + d)));
const bangEnv = (t) => { let v = 0; for (const h of knockHits) { const d = t - h; if (d > -0.09 && d < 0.12) v = Math.max(v, d < 0 ? 1 + d / 0.09 : 1 - d / 0.12); } return clamp(v); };
const knockEnd = (k) => k + 0.6;
const inKnock = (t) => c.knocks.some((k) => t > k - 0.15 && t < knockEnd(k));
const P0 = V(0.15, 0.14, 1.6);       // Kenan's floor spot (prone in the hook, on his back at the end)
const STAND = V(CS.x, 0.93, CS.z + 0.32), PEEK = V(CH.x - 0.05, 0, CH.z + 0.62);

/* ---- Kenan ---- */
const KST = { phone: null, mop: null, face: null };
function lyingPose(pos, q, o) {
  const f = (lx, ly, lz) => bodyPt(pos, q, lx, ly, lz);
  return { pos: [pos.x, pos.y, pos.z], q, lean: o.lean ?? 0, twist: 0, side: 0, hy: o.hy ?? 0, hp: o.hp ?? 0, hr: o.hr ?? 0, face: o.face, breath: 0.3,
    hands: o.hands, handMode: o.handMode || ["grip", "open"], poles: o.poles, palm: o.palm,
    feet: [f(-0.12, -0.9, o.toeZ ?? 0.02), f(0.12, -0.9, o.toeZ ?? 0.02)], kneePole: V(0, 0, 1).applyQuaternion(q).multiplyScalar(o.kneeSign ?? -1).add(V(0, 0.3, 0)),
    footQ: [q.clone().multiply(qX(Math.PI / 2)), q.clone().multiply(qX(Math.PI / 2))] };
}
function kenanAt(t) {
  const P = KEN, mouth = talk(t, ["v01", "v03"]);
  KEN_PH.g.visible = false; let pose, mopHead = null, mopDir = null;
  const flinch = bangEnv(t) * (t < c.sPeek ? 1 : 0);
  if (t < c.sRoll) {   // PRONE, frozen, chin up, eyes on the door behind the camera? no: eyes to the lens side, wide; flinches on each bang
    const pos = P0.clone(), q = Q_PRONE;
    const hands = [bodyPt(pos, q, -0.24, 0.62, 0.13), bodyPt(pos, q, 0.24, 0.62, 0.13)];
    pose = lyingPose(pos, q, { lean: -0.22 - 0.06 * flinch, hp: -0.95 + 0.1 * flinch, hy: 0.05 * Math.sin(t * 2.1), hands, poles: [V(-1, -0.3, 0), V(1, -0.3, 0)], palm: [V(0, -1, 0), V(0, -1, 0)],
      handMode: ["grip", "flat"], face: { brow: 0.7 + 0.3 * flinch, open: mouth, blink: flinch * 0.6, lx: 0, ly: 0.3 } });
    mopHead = bodyPt(pos, q, -0.3, -0.55, 0.12); mopHead.y = 0.04; mopDir = hands[0].clone().sub(mopHead);
  } else if (t < c.standUp) {   // the ROLL (two turns across the tiles) → springs up behind the coat stand
    const k = eio(seg(t, c.sRoll, c.rollEnd)), u = eio(seg(t, c.rollEnd, c.standUp));
    const rollPos = vl(P0, V(CS.x + 0.1, 0.14, STAND.z + 0.25), k), q0 = qZ(2 * Math.PI * k).multiply(Q_PRONE);
    const q = q0.clone().slerp(Q_STAND, u), pos = vl(rollPos, STAND, u);
    const hands = [bodyPt(pos, q, -0.2, 0.3, 0.12), bodyPt(pos, q, 0.2, 0.3, 0.12)];
    pose = lyingPose(pos, q, { lean: 0, hp: lerp(-0.3, 0, u), hands, poles: [V(-1, 0, 0).applyQuaternion(q), V(1, 0, 0).applyQuaternion(q)], face: { brow: 0.8, blink: 0.3 } });
    if (u > 0.5) pose.feet = [V(STAND.x - 0.1, 0.05, STAND.z), V(STAND.x + 0.1, 0.05, STAND.z)], pose.footQ = null, pose.kneePole = V(0, 0.2, -1);
    else pose.kneePole = V(0, 1, 0);
  } else if (t < c.sPeek) {   // STIFF behind the coat stand, arms up bent like hooks; eyes shut on the ★ line
    const pos = STAND.clone(), q = Q_STAND, f = (lx, ly, lz) => V(lx, ly, lz).applyAxisAngle(UP, Math.PI).add(V(pos.x, 0, pos.z));
    const shut = t >= c.sStar ? 1 : 0, sq = 0.015 * Math.sin(t * 9) * (1 - shut);
    pose = { pos: [pos.x, pos.y, pos.z], yaw: Math.PI, lean: 0, twist: 0, side: 0, hy: 0, hp: -0.05, hr: 0, breath: 0.2,
      face: { brow: shut ? -0.1 : 0.9, blink: shut ? 1 : 0, open: mouth, smile: shut ? -0.2 : 0 },
      hands: [f(-0.3 + sq, 1.62, 0.04), f(0.3 - sq, 1.62, 0.04)], handMode: ["fist", "fist"], poles: [V(-1, -0.4, 0).applyAxisAngle(UP, Math.PI), V(1, -0.4, 0).applyAxisAngle(UP, Math.PI)],
      feet: [f(-0.08, 0.05, 0.02), f(0.08, 0.05, 0.02)], kneePole: V(0, 0.2, -1) };
  } else if (t < c.sFloor) {   // KNEELING behind the chair, peeking over it; the phone rings in his apron pocket and lights his face
    const up_ = eio(seg(t, c.sPeek, c.sPeek + 0.5)), pos = V(PEEK.x, lerp(0.38, 0.5, up_), PEEK.z), f = (lx, ly, lz) => V(lx, ly, lz).applyAxisAngle(UP, Math.PI).add(V(pos.x, 0, pos.z));
    const rk = eo(seg(t, c.ring, c.ring + 0.35));
    pose = { pos: [pos.x, pos.y, pos.z], yaw: Math.PI, lean: lerp(0.45, 0.25, up_), twist: 0, side: 0, hy: 0, hp: lerp(-0.3, -0.15, up_) + 0.35 * rk, hr: 0, breath: 0.5,
      face: { brow: 0.6 + 0.4 * rk, open: 0.25 * rk, blink: 0, ly: -0.5 * rk },
      hands: [vl(f(-0.18, 0.7, 0.38), f(-0.06, 0.82, 0.26), rk), f(0.2, 0.7, 0.38)], handMode: [rk > 0.5 ? "grip" : "flat", "flat"], palm: [rk > 0.5 ? V(1, 0, 0) : V(0, -1, 0), V(0, -1, 0)],
      poles: [V(-1, -0.6, 0.4).applyAxisAngle(UP, Math.PI), V(1, -0.6, 0.4).applyAxisAngle(UP, Math.PI)],
      feet: [f(-0.12, 0.05, -0.5), f(0.12, 0.05, -0.5)], kneePole: V(0, -1, 0.6).applyAxisAngle(UP, Math.PI),
      footQ: [qY(Math.PI).multiply(qX(1.3)), qY(Math.PI).multiply(qX(1.3))] };
    if (rk > 0) KST.phone = { at: f(-0.06, 0.9, 0.3), n: V(0, 0.6, 1).normalize(), top: V(0, 1, -0.4).normalize(), on: 1 };
  } else {   // ON HIS BACK: the phone over his face (left hand), the mop in his right; the pushes light his face; nod; mopping lying down
    const pos = V(P0.x, 0.12, P0.z), q = Q_BACK;
    const head = bodyPt(pos, q, 0, 0.69, 0), phP = head.clone().add(V(0, 0.34, -0.06));
    const mopA = t >= c.sLeave ? 0.38 * Math.sin((t - c.sLeave) * 5.2) : 0;
    const handR = bodyPt(pos, q, -0.32, 0.12, 0.02).add(V(0, 0, 0.08 * Math.sin((t - c.sLeave) * 5.2) * (t >= c.sLeave ? 1 : 0)));
    const nod = Math.sin(Math.PI * seg(t, c.nod, c.nod + 0.45));
    const lit = c.pushes.reduce((a, p) => Math.max(a, t >= p ? Math.exp(-(t - p) * 3) : 0), 0);
    pose = lyingPose(pos, q, { lean: 0, hp: -0.2 - 0.3 * nod, hy: t >= c.pushes[3] - 0.1 ? 0.9 : 0, hands: [handR, phP.clone().add(V(-0.02, 0.0, -0.075))], handMode: ["grip", "grip"],
      palm: [V(0, 1, 0), V(0, 1, 0)], poles: [V(1, -0.5, 0), V(-1, -0.5, 0)], kneeSign: 1, toeZ: -0.05,
      face: { brow: 0.3 * lit, open: 0.15 * lit, smile: t >= c.nod ? 0.7 : 0.25 * lit, ly: 0.6 } });
    KST.phone = { at: phP, n: V(0, -1, 0.15).normalize(), top: V(0, 0.15, 1).normalize(), on: 1 };
    mopDir = V(Math.cos(0.5 + mopA), 0.25, -Math.sin(0.5 + mopA)).normalize(); mopHead = handR.clone().sub(mopDir.clone().multiplyScalar(-1.15)); mopHead.y = 0.04;
    mopDir = handR.clone().sub(mopHead).normalize();
  }
  if (!mopHead) { mopHead = V(-0.25, 0.04, 0.75); mopDir = V(0.06, 0.05, 1).normalize(); }   // the mop left on the floor where he lay
  placeMop(mopHead, mopDir);
  if (t >= c.sPeek && t < c.ring) KST.phone = null;
  if (t < c.sPeek) KST.phone = null;
  apply(P, pose);
  // eyes shut: the rig's lid cap closes over the front of the eye (pupils hidden)
  const shutE = t >= c.sStar && t < c.sPeek;
  P.eyes.forEach((e) => { e.pu.visible = !shutE; if (shutE) { e.lid.rotation.x = Math.PI / 2; e.lid.scale.set(1.2, 1.05, 0.62); } else e.lid.scale.set(1.12, 1, 0.52); });
  if (KST.phone) { const p = KST.phone, z = p.n.clone().normalize(), x = p.top.clone().cross(z).normalize(), y = z.clone().cross(x);
    KEN_PH.g.visible = true; KEN_PH.g.position.copy(p.at); KEN_PH.g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
}

/* ---- the four outside the glass ---- */
function friendAt(F, t) {
  const P = F.P, i = F.i;
  const leaveK = seg(t, c.sLeave + i * 0.08, c.sLeave + 1.4 + i * 0.08);
  let vis = (i === 1 && t < c.sPeek) || (t >= c.sFaces && leaveK < 1);
  P.root.visible = vis; [...P.arms, ...P.legs].forEach((L) => Object.values(L).forEach((o) => o && o.isObject3D && (o.visible = vis)));
  F.ph.g.visible = false;
  if (!vis) return;
  const side = F.x < 0 ? -1 : 1, gone = eio(leaveK);
  let x = F.x + side * 1.1 * gone, zp = ZG - 0.26 - 0.25 * gone, yaw = lerp(0, side * Math.PI / 2, eio(seg(t, c.sLeave + i * 0.08, c.sLeave + 0.35 + i * 0.08)));
  const f = (lx, ly, lz) => V(lx, ly, lz).applyAxisAngle(UP, yaw).add(V(x, 0, zp));
  const mouthIds = { 0: ["v04b"], 1: ["v02", "v04", "v05"], 2: ["v04c", "v06"], 3: ["v04d"] }[i];
  const open = talk(t, mouthIds);
  const pressed = t >= c.sFaces && t < c.phonesOut;
  let hands, handMode = ["flat", "flat"], palm = [V(0, 0, 1), V(0, 0, 1)], hp = 0, lean = 0.12, face = { brow: 0.3, open };
  if (i === 1 && t < c.sPeek) {   // Faruk: bangs with his right fist; holds the flashlight up with his left from beamOn
    const b = bangEnv(t), inK = inKnock(t);
    const fist = inK ? vl(f(-0.3, 1.62, 0.04), f(-0.26, 1.58, 0.22), b) : f(-0.2, 1.15, 0.12);
    const torch = t >= c.beamOn ? f(0.14, 1.72, 0.2) : f(0.2, 1.05, 0.1);
    hands = [fist, torch]; handMode = ["fist", "grip"]; palm = [V(0, 0, 1), V(-1, 0, 0)];
    face = { brow: t >= c.beamOn ? 0.5 : -0.4, open };
    if (t >= c.beamOn) { F.ph.g.visible = true; F.ph.g.position.copy(torch).add(V(0.0, 0.07, 0.02)); F.ph.g.quaternion.copy(qY(Math.PI)); }   // the back (the torch) faces into the shop
  } else if (pressed) {   // FOUR faces pressed on the glass, hands flat beside them
    const evo = t >= c.sEvo && t < c.sFaruk2 && i !== 2 ? eo(seg(t, c.sEvo - 0.05, c.sEvo + 0.15)) : 0;
    hands = i === 1 ? [f(-0.3, 1.74, 0.225), f(0.22, 0.98, 0.06)] : i === 2 ? [f(-0.22, 0.98, 0.06), f(0.3, 1.74, 0.225)] : [f(-0.3, 1.74, 0.225), f(0.3, 1.74, 0.225)];
    if (evo) { hands[0] = f(-0.1, 1.5, 0.215); handMode = ["point", "flat"]; }
    lean = 0.15; face = { brow: 0.6, open: Math.max(open, 0.15) };
    if (i === 2 && t >= c.sDino - 0.3) {   // Dino: eyes on his own phone, then he turns it to Faruk (his right)
      const show = eio(seg(t, c.sShow - 0.25, c.sShow + 0.2));
      const ph = vl(f(0.0, 1.32, 0.19), f(-0.17, 1.5, 0.2), show);
      hands = [ph.clone().add(V(0.03, -0.06, -0.02)), f(0.3, 1.74, 0.225)]; handMode = ["grip", "flat"]; palm = [V(0, 1, 0), V(0, 0, 1)];
      hp = lerp(0.45, 0.15, show); face = { brow: -0.3, open, ly: -0.6 };
      F.ph.g.visible = true; F.ph.g.position.copy(ph);
      F.ph.g.quaternion.copy(qY(lerp(0, -1.2, show)).multiply(qX(-1.0 + 0.6 * show)).multiply(qX(0)));
      F.ph.g.quaternion.copy(new THREE.Quaternion().setFromEuler(new THREE.Euler(-1.05 + 0.75 * show, -1.25 * show, 0, "YXZ")));
    }
  } else {   // phones out (all four), looking down at them, thumbs going; then they peel off and leave
    const ph = f(0.0, 1.3, 0.19);
    hands = [ph.clone().add(V(0.03, -0.06, -0.02)), ph.clone().add(V(-0.04, -0.06, -0.02))]; handMode = ["grip", "grip"]; palm = [V(0, 1, 0), V(0, 1, 0)];
    hp = 0.45; lean = 0.05 + 0.13 * (1 - gone); face = { brow: -0.2, open, ly: -0.6, smile: 0.3 };
    F.ph.g.visible = true; F.ph.g.position.copy(ph); F.ph.g.quaternion.setFromEuler(new THREE.Euler(-1.05, yaw, 0, "YXZ"));
  }
  const walk = gone > 0 && gone < 1 ? Math.sin(t * 11) : 0;
  apply(P, { pos: [x, 0.93 - Math.abs(walk) * 0.02, zp], yaw, lean, twist: 0, side: 0, hy: 0, hp, hr: 0, face, breath: 0.5, hands, handMode, palm,
    poles: [V(-0.6, -1, -0.5).applyAxisAngle(UP, yaw), V(0.6, -1, -0.5).applyAxisAngle(UP, yaw)],
    feet: [f(-0.12, 0.05, 0.04 + 0.15 * walk), f(0.12, 0.05, 0.04 - 0.15 * walk)], kneePole: V(0, 0.2, 1).applyAxisAngle(UP, yaw) });
}
// Dino's phone shows the real „Zakazano" (Z); Kenan's the lock screen + pushes (K)

/* ================= the flashlight (Faruk's phone torch from outside) ================= */
const torch = new THREE.SpotLight(0xf4f6ff, 0, 9, 0.11, 0.4, 1.2); scene.add(torch, torch.target);
const beamPts = [[0, V(2.12, 1.7, 0.2)], [0.55, V(2.12, 1.5, 1.4)], [1.0, V(1.2, 1.0, 1.8)]];   // across the mirror wall, then the room
function beamAt(t) {
  const on = t >= c.beamOn && t < c.sPeek;
  torch.intensity = on ? 30 : 0; if (!on) return;
  torch.position.copy(FARUK.ph.g.position).add(V(0, 0, 0.03));
  let tg;
  if (t < c.sRoll) { const k = seg(t, c.beamOn, c.sRoll) * 1.0; let a = beamPts[0][1].clone(); for (let j = 1; j < beamPts.length; j++) if (k >= beamPts[j - 1][0]) a = vl(beamPts[j - 1][1], beamPts[j][1], clamp((k - beamPts[j - 1][0]) / (beamPts[j][0] - beamPts[j - 1][0]))); tg = a; }
  else if (t < c.beamFeet) tg = vl(V(1.2, 1.0, 1.8), V(STAND.x, 0.06, STAND.z), eio(seg(t, c.sRoll, c.beamFeet)));
  else tg = V(STAND.x, 0.06 + 0.25 * sio(seg(t, c.sStar, c.sPeek)), STAND.z - 0.02);
  torch.target.position.copy(tg); torch.target.updateMatrixWorld();
}

/* ================= camera: the shot list (eye level / floor level, never top-down) ================= */
function camAt(t) {
  const kh = () => KEN.head.localToWorld(V(0, HC, 0.02));
  if (t < c.sLow) {   // HOOK: at floor level in front of Kenan's face, the door + the banging fist + ZATVORENO behind him; a slow push
    const p = sio(seg(t, 0, c.sLow));
    return { pos: vl(V(0.42, 0.42, 3.55), V(0.38, 0.4, 3.3), p), look: V(0.0, 1.0, -1.0), fov: 52, ap: 0.25 };
  }
  if (t < c.sBeam) {   // LOW ANGLE from the floor by the chair: up at the silhouette on the glass, knocking
    const p = sio(seg(t, c.sLow, c.sBeam));
    return { pos: vl(V(0.25, 0.3, 0.55), V(0.2, 0.32, 0.3), p), look: V(-0.15, 1.45, -1.8), fov: 50, ap: 0.2 };
  }
  if (t < c.sRoll) {   // the BEAM sweeps the mirrors: a wide from the far corner at eye level, Kenan on the floor in the frame
    const p = sio(seg(t, c.sBeam, c.sRoll));
    return { pos: vl(V(-1.7, 1.5, 3.9), V(-1.55, 1.48, 3.7), p), look: vl(V(1.2, 1.05, 0.7), V(1.0, 0.95, 1.0), p), fov: 50, ap: 0.2 };
  }
  if (t < c.sSneak) {   // the ROLL: floor level from the side, he rolls left and springs up behind the coat stand
    const p = sio(seg(t, c.sRoll, c.sSneak));
    return { pos: vl(V(0.9, 0.55, 3.3), V(0.6, 0.75, 3.4), p), look: vl(V(-0.2, 0.35, 1.5), V(-0.7, 0.85, 1.4), p), fov: 52, ap: 0.2 };
  }
  if (t < c.sFaruk) {   // the beam lands on his SNEAKERS under the coat: floor level from the door side, a small push
    const p = sio(seg(t, c.sSneak, c.sFaruk));
    return { pos: vl(V(-0.4, 0.42, -0.75), V(-0.45, 0.4, -0.5), p), look: V(STAND.x, 0.3, STAND.z), fov: 44, ap: 0.3 };
  }
  if (t < c.sStar) {   // FARUK at the glass, the torch up, from inside at eye level
    const p = sio(seg(t, c.sFaruk, c.sStar));
    return { pos: vl(V(-0.05, 1.6, -0.15), V(-0.08, 1.6, -0.4), p), look: V(-0.15, 1.45, ZG - 0.3), fov: 42, ap: 0.3 };
  }
  if (t < c.sPeek) {   // ★ Kenan behind the coat stand, eyes shut: a medium from the door side, a slow push
    const p = sio(seg(t, c.sStar, c.sPeek));
    return { pos: vl(V(-0.65, 1.55, -0.25), V(-0.72, 1.52, 0.05), p), look: V(STAND.x, 1.3, STAND.z), fov: 44, ap: 0.3 };
  }
  if (t < c.sFaces) {   // the knocking has stopped: over his shoulder, low, he rises behind the chair; the glass is dark
    const p = sio(seg(t, c.sPeek, c.sFaces));
    return { pos: vl(V(1.05, 0.95, 2.15), V(1.0, 1.0, 2.0), p), look: V(0.2, 1.05, -1.8), fov: 48, ap: 0.25 };
  }
  if (t < c.ring) {   // FOUR FACES on the glass (the stop-hit): from behind him, his head in the lower frame
    const p = eo(seg(t, c.sFaces, c.sFaces + 0.25)), q = sio(seg(t, c.sFaces, c.ring));
    return { pos: vl(V(0.75, 1.15, 2.6), V(0.6, 1.2, 2.3), p).add(V(0, 0, -0.1 * q)), look: V(0.0, 1.5, -1.8), fov: 56, ap: 0.2 };
  }
  if (t < c.sEvo) {   // the RING: his face lit from below by the phone, 3/4 front close-up
    const fc = kh(), p = sio(seg(t, c.ring, c.sEvo));
    return { pos: fc.clone().add(V(0.38, 0.02, -0.72)).add(V(-0.03 * p, 0, 0.08 * p)), look: fc.clone().add(V(0, -0.08, 0)), fov: 40, ap: 0.5 };
  }
  if (t < c.sFaruk2) {   // „EVO GA!": the four at the glass from inside, pointing at him
    const p = sio(seg(t, c.sEvo, c.sFaruk2));
    return { pos: vl(V(0.0, 1.45, 1.35), V(0.0, 1.47, 0.95), p), look: V(0.0, 1.5, ZG - 0.2), fov: 54, ap: 0.2 };
  }
  if (t < c.sDino) {   // „Ima l' sutra?!": Faruk close
    const p = sio(seg(t, c.sFaruk2, c.sDino));
    return { pos: vl(V(-0.25, 1.66, -0.15), V(-0.25, 1.66, -0.4), p), look: V(-0.25, 1.6, ZG - 0.3), fov: 44, ap: 0.3 };
  }
  if (t < c.sFloor) {   // Dino on his phone, Faruk beside him → he turns the „Zakazano" to Faruk → all phones out
    const p = sio(seg(t, c.sDino, c.sShow)), q = sio(seg(t, c.sShow, c.sFloor));
    const ph = DINO.ph.g.position.clone();
    return { pos: vl(vl(V(0.05, 1.62, -0.25), V(-0.1, 1.58, -0.5), p), V(-0.2, 1.55, -0.65), q), look: vl(V(0.05, 1.55, ZG - 0.3), ph, 0.3 * p), fov: 46, ap: 0.3 };
  }
  // ON THE FLOOR: his POV up at the phone over his face (the banners readable, true scale), then his lit face (the 4th push + the nod),
  // then the wide at floor level as they leave (the CTA comes down over it)
  const ph = KEN_PH.g, n = V(0, 0, 1).applyQuaternion(ph.quaternion), tp = V(0, 1, 0).applyQuaternion(ph.quaternion);
  if (t < c.pushes[3] - 0.05) {
    const k = eo(seg(t, c.sFloor, c.sFloor + 0.3));
    return { pos: ph.position.clone().add(n.clone().multiplyScalar(lerp(0.42, 0.3, k))), look: ph.position.clone().add(tp.clone().multiplyScalar(-0.004)), fov: 36, ap: 0.6, up: tp, kenPOV: true };
  }
  const head = kh();
  if (t < c.sLeave) {   // his face in profile at floor level, lit by the 4th push; the nod
    const p = sio(seg(t, c.pushes[3] - 0.05, c.sLeave));
    return { pos: head.clone().add(V(-0.62 + 0.08 * p, 0.1, -0.02)), look: head.clone().add(V(0, 0.08, -0.02)), fov: 40, ap: 0.4, up: V(0, 0, 1) };
  }
  const p = sio(seg(t, c.sLeave, c.brand));
  return { pos: vl(V(-0.4, 0.55, 3.0), V(-0.35, 0.57, 2.8), p), look: V(0.3, 0.6, -1.5), fov: 54, ap: 0.2 };
}

/* ================= screens on the phones ================= */
const SEQ = {};
{
  const want = Phones.segments(c), have = window.SCREENS || [];
  want.forEach((w) => { const h = have.find((x) => x.id === w.id); if (!h || Math.abs(h.t0 - w.t0) > 1e-3 || h.n !== w.n) console.error(`[zt] assets/screens/${w.id} is stale: run node tools/capture-screens.mjs`); });
  await Promise.all(have.map(async (sq) => {
    const imgs = await Promise.all(Array.from({ length: sq.n }, (_, j) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = `assets/screens/${sq.id}/${String(j).padStart(3, "0")}.jpg`; })));
    SEQ[sq.id] = { t0: sq.t0, n: sq.n, imgs };
  }));
}
function showScreen(ph, id, t) {
  const q = SEQ[id]; if (!q) return;
  const im = q.imgs[clamp(Math.round((t - q.t0) * FPS), 0, q.n - 1)];
  if (im && im !== ph.cur) { ph.tex.image = im; ph.tex.needsUpdate = true; ph.cur = im; }
}

/* ================= light: dark shop, cold street light through the glass; the torch; the phone on his face ================= */
const streetKey = new THREE.DirectionalLight(0x9db4ff, 0); streetKey.position.set(0.6, 3.6, -6.5); streetKey.target.position.set(0, 0, 1.5);
streetKey.castShadow = true; streetKey.shadow.mapSize.set(2048, 2048); Object.assign(streetKey.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 20 });
scene.add(streetKey, streetKey.target);
const outsideFill = new THREE.PointLight(0xbcd0ff, 0, 4, 1.4); outsideFill.position.set(0, 1.9, -0.9); scene.add(outsideFill);
const GRADE = [0.86, 0.96, 1.16];
function lightAt(t) {
  allLightsOff(); key.intensity = 0;
  hemi.color.setHex(0x6f86c0); hemi.groundColor.setHex(0x1a1614); hemi.intensity = 1.35;
  streetKey.intensity = 2.2;
  outsideFill.intensity = 2.6;   // the street light on the faces at the glass
  // a soft cold fill on Kenan (the street light bouncing off the floor)
  faceLight.color.setHex(0xa9bbff); faceLight.position.set(0.5, 0.8, 3.2); faceLight.intensity = 1.1; faceLight.distance = 4;
  streetM.color.setHex(0xd8e0ff);
  if (KEN_PH.g.visible) {
    const base = t < c.sFloor ? 1.0 : 0.45, lit = c.pushes.reduce((a, p) => Math.max(a, t >= p ? Math.exp(-(t - p) * 3.5) : 0), 0);
    const ringPulse = t >= c.ring && t < c.sFloor ? 0.6 + 0.4 * Math.abs(Math.sin((t - c.ring) * 9)) : 0;
    phoneLight.position.copy(KEN_PH.g.position).add(V(0, 0, 0.12).applyQuaternion(KEN_PH.g.quaternion)); phoneLight.color.setHex(0xcfe0ff);
    phoneLight.intensity = base * (0.5 + ringPulse) + 1.6 * lit; phoneLight.distance = 1.0;
  }
}

/* ================= render ================= */
let lastT = -1;
function renderAt(t) {
  t = clamp(t, 0, T.total);
  if (t === lastT) return; lastT = t;
  kenanAt(t);
  FR.forEach((F) => friendAt(F, t));
  beamAt(t);
  showScreen(KEN_PH, "K", t); showScreen(DINO.ph, "Z", t);
  const cam = camAt(t);
  KEN.head.visible = !cam.kenPOV;
  camera.up.copy(cam.up || UP); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.lookAt(cam.look); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  lightAt(t);
  post.uniforms.gradeA.value.set(...GRADE); post.uniforms.gradeB.value.set(...GRADE); post.uniforms.flood.value = 0;
  post.uniforms.expo.value = 1.55; post.uniforms.bloom.value = 0;
  post.uniforms.focus.value = cam.focus ?? cam.pos.distanceTo(cam.look); post.uniforms.ap.value = cam.ap ?? 0.4; post.uniforms.alpha.value = 1;
  post.uniforms.frame.value = Math.round(t * FPS) % 97;
  renderer.setClearColor(0x0b0b0b, 1);
  renderer.setRenderTarget(K.rt); renderer.clear(); renderer.render(scene, camera);
  renderer.setRenderTarget(null); renderer.clear(); renderer.render(K.postScene, K.postCam);
}
renderer.compile(scene, camera);
renderAt(window.__hfThreeTime || 0);
resolveReady();
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__ztRender = renderAt;
