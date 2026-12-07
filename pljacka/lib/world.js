/* lib/world.js — "Pljačka" path A (low-poly night 3D shop), the whole 3D film rendered from film time only. v5 (script v4):
   Kenan mid-cut on frame 0, the door slams on beat 1, the four pour in; the cash gag; four masks; Kenan gasps and drops the
   clipper; Haris (cold); Kenan's DM pile (his POV); Senad swivels round in the chair, raises a hand, shows his real „Zakazano";
   the four stare, book (Haris's POV); Kenan picks the clipper up and cuts on; the CTA. No cops.
   renderAt(t) is a pure function of t (config cues via timing.js): no clocks, no unseeded randomness. HyperFrames seeks it via
   "hf-seek". Pieces: lib/kit.js (renderer + post pass + person rig + IK + rounded iPhone), lib/heist.js (dryer, gloves, hoodie).
   Here: the removable knit mask (peeled bottom → top by a clipping plane; the hair is clipped to the peeled part and the nose
   hidden until the line passes it), the haircuts grown from the skull (hairShell), the cape + swivel chair, the shot list, the light.
   The DOM layer (hook type, the CTA + brand close) is lib/film.js. */
import * as K from "./kit.js";
import { makeDryer, knitTex, glove, thicken, hoodie } from "./heist.js";
const { THREE, scene, camera, renderer, post, W, H, V, UP, M, mesh, boxMM, canvasTex, rng, clamp, lerp, person, apply, makePhone,
  hemi, key, sconceL, sconceR, faceLight, phoneLight, goldFill, winLight, allLightsOff, rt, postScene, postCam, proj, makeFaceHold, PH_D } = K;
const Z = window.Z, T = Z.T, c = T.cues, FPS = 30, BEAT = c.beat;
renderer.localClippingEnabled = true;

let resolveReady;
window.__hf = window.__hf || {};
window.__hf.buildReady = window.__hf.buildReady || {};
window.__hf.buildReady["pl-world"] = new Promise((r) => (resolveReady = r));
try { await Promise.all(['700 30px "Plus Jakarta Sans"', '600 15px "Inter"'].map((f) => document.fonts.load(f, "ŠšĆćŽžčđ"))); } catch (e) { /* fallback */ }

const seg = (t, a, b) => clamp((t - a) / (b - a));
const eio = (p) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2; };
const eo = (p) => 1 - (1 - clamp(p)) ** 3;
const sio = (p) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(p));
const vl = (a, b, p) => a.clone().lerp(b, p);
const HC = 0.12;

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
// the counter behind the chair + the till
const CZ0 = 2.75, CZ1 = 3.1, CTOP = 0.96;
boxMM(-1.4, 0, CZ0, 1.4, 0.92, CZ1, M(0x3a2a20)); boxMM(-1.45, 0.92, CZ0 - 0.03, 1.45, CTOP, CZ1 + 0.03, M(0x5a4030));
boxMM(0.2, CTOP, 2.8, 0.56, CTOP + 0.16, 3.0, M(0x2b2b2e)); boxMM(0.24, CTOP + 0.16, 2.86, 0.52, CTOP + 0.26, 2.9, M(0x1a1a1c));
// v2: the cash: a wad of KM notes Kenan pulls from his apron and holds out; Haris shoves it away, the notes fly and settle
// v3 (critique: pastel confetti): KM-like notes, green (50) and tan (20), bigger, a printed portrait + value on each face
const kmTex = (bg, ink, val) => canvasTex(256, 128, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = ink; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16);
  g.fillStyle = ink; g.globalAlpha = 0.55; g.beginPath(); g.ellipse(80, 64, 30, 38, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  g.font = '800 44px "Plus Jakarta Sans", sans-serif'; g.textAlign = "center"; g.fillText(val, 180, 60); g.font = '800 26px "Plus Jakarta Sans", sans-serif'; g.fillText("KM", 180, 98); });
const KM50 = new THREE.MeshStandardMaterial({ map: kmTex("#7fae6e", "#2f5a2a", "50"), roughness: 0.8 }), KM20 = new THREE.MeshStandardMaterial({ map: kmTex("#d4a964", "#6a4520", "20"), roughness: 0.8 });
const NOTE_C = [KM50, KM20, KM50, KM50, KM20, KM50, KM20];
const notes = NOTE_C.map((mat) => { const n = mesh(new THREE.BoxGeometry(0.17, 0.0025, 0.085), mat, null, 0, 0, 0, false); n.visible = false; return n; });

/* ================= the knit mask (removable) ================= */
// a sphere UV: u 0.25 = the face (+z); v from the crown. Eye + mouth holes transparent (alphaTest), a dark rolled rim round each.
const SH = { r: 0.132, s: [0.94, 1.1, 0.98], y: HC + 0.006 };
const maskTex = canvasTex(512, 256, (g, w, h) => {
  g.fillStyle = "#141416"; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 6) { g.fillStyle = "#24242a"; g.fillRect(x, 0, 2, h); }
  for (let y = 0; y < h; y += 5) { g.fillStyle = "rgba(0,0,0,.22)"; g.fillRect(0, y, w, 1); }
  const ry = SH.r * SH.s[1], rx = SH.r * SH.s[0];
  const vy = (yy) => Math.acos(clamp((yy - SH.y) / ry, -1, 1)) / Math.PI * h;      // canvas y for a head-local height
  const ux = (xx) => (0.25 + Math.asin(clamp(xx / rx, -1, 1)) / (2 * Math.PI)) * w;  // canvas x for a head-local x (front)
  const hole = (cx, cy, rw, rh) => { g.fillStyle = "#050506"; g.beginPath(); g.ellipse(cx, cy, rw + 5, rh + 5, 0, 0, 7); g.fill();
    g.globalCompositeOperation = "destination-out"; g.beginPath(); g.ellipse(cx, cy, rw, rh, 0, 0, 7); g.fill(); g.globalCompositeOperation = "source-over"; };
  [-0.042, 0.042].forEach((x) => hole(ux(x), vy(HC + 0.021), 22, 13));
  hole(ux(0), vy(HC - 0.057), 19, 10);
});
const knitPlain = knitTex("#141416", "#24242a");
function makeMask(P) {
  const plane = new THREE.Plane(V(0, 1, 0), 10);
  const mat = new THREE.MeshStandardMaterial({ map: maskTex, alphaTest: 0.5, roughness: 0.95, side: THREE.DoubleSide, clippingPlanes: [plane] });
  const matN = new THREE.MeshStandardMaterial({ map: knitPlain, roughness: 0.95, side: THREE.DoubleSide, clippingPlanes: [plane] });
  const g = new THREE.Group(); P.head.add(g);
  const shell = mesh(new THREE.SphereGeometry(SH.r, 40, 24), mat, g, 0, SH.y, 0, false); shell.scale.set(...SH.s);
  // v8: the neck tube narrows to the neck and ends INSIDE the hoodie's collar (head-local y −0.071 = torso 0.499, the collar's top at
  // 0.528, inner r 0.108; the tube's bottom r 0.086): it never touches the collar or the hood behind it
  mesh(new THREE.CylinderGeometry(0.07, 0.074, 0.135, 16, 1, true), matN, g, 0, -0.0035, 0, false);   // v9: slimmer (r 0.070 / 0.074, centred), so the soft collar can sit close round it
  const rimM = new THREE.MeshStandardMaterial({ map: knitPlain, roughness: 0.95 });
  const rim = mesh(new THREE.TorusGeometry(1, 0.15, 8, 30), rimM, g, 0, 0, 0, false); rim.rotation.x = Math.PI / 2; rim.visible = false;
  const blob = mesh(new THREE.IcosahedronGeometry(0.06, 1), rimM, null, 0, 0, 0, false); blob.scale.set(1.2, 0.7, 1); blob.visible = false;
  return { g, plane, rim, blob };
}
// peel 0 → 1: the clipping line climbs from under the neck tube to over the crown; the rolled rim rides on it
function setPeel(R, p) {
  const m = R.mask, yP = lerp(-0.09, SH.y + SH.r * SH.s[1] + 0.01, p);
  const n = V(0, 1, 0).applyQuaternion(R.P.head.getWorldQuaternion(new THREE.Quaternion()));
  m.plane.setFromNormalAndCoplanarPoint(n, R.P.head.localToWorld(V(0, yP, 0)));
  m.g.visible = p < 0.999;
  // v5: the hair is kept only BELOW the peel line (a plane facing down, on the same line); the nose shows once the line is past it
  if (p >= 0.999) R.cutPlane.constant = 10; else R.cutPlane.setFromNormalAndCoplanarPoint(n.clone().negate(), R.P.head.localToWorld(V(0, yP, 0)));
  if (R.nose) R.nose.visible = yP > HC + 0.014;
  const rel = (yP - SH.y) / (SH.r * SH.s[1]);
  let rx, rz; if (rel < -0.62) { rx = rz = 0.088; } else { const k = Math.sqrt(Math.max(0, 1 - rel * rel)); rx = SH.r * SH.s[0] * k + 0.006; rz = SH.r * SH.s[2] * k + 0.006; }
  m.rim.visible = p > 0.01 && p < 0.97 && rx > 0.025;
  m.rim.position.set(0, yP + 0.006, 0); m.rim.scale.set(rx, rz, 0.12 + 0.15 * p);
}

/* ================= haircuts (head-local) =================
   v5 (owner on v4: „everyone has some object levitating above the head… something on his eyebrows"): every cut is now a SHELL
   GROWN OUT OF THE SKULL. Each shell is a dense sphere mapped onto the skull's own ellipsoid (kit person: icosahedron r 0.115 scaled
   0.9 / 1.08 / 0.98 at (0, HC, 0)); a vertex only rises off the scalp by the style's thickness, and that thickness eases from 0 at
   the style's hairline, so every piece starts ON the scalp (no box, no ring, no strand hanging in the air). The hairline sits
   at ≥ 0.084 above the head centre on the forehead (the brows are at 0.056, raised 0.074), so nothing touches the brows.
   The disasters stay loud: Haris a crooked ragged bowl with a notch, Emir a mullet with a shiny bald crown, Tarik shaved sides + a
   crooked stepped flat-top rising straight off the scalp, Dino a shaved runway. Kenan a clean skin fade, Senad half done. */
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
function clipHair(g) { const pl = new THREE.Plane(V(1, 0, 0), 10); g.traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); m.material.clippingPlanes = [pl]; } }); return pl; }

/* v2 (orchestrator: "bodies still blocky mannequins"): a soft hoodie torso (a lathe: hem → belly → chest → shoulders → neck),
   a soft kangaroo pocket and the hood bunched behind the neck, instead of the boxy chest + hem cylinder */
/* v8 (owner on v7: „every robber's balaclava goes through the hoodie hood/collar"; „the shoulder balls still clip with the arms"):
   the hoodie has an OPEN neck now: the lathe stops at a round ribbed collar (inner r 0.108; the body's z squash eases out toward
   the neck so the opening is round), the knit mask's neck tube narrows and is tucked INSIDE that collar (its bottom 2 cm below
   the collar's top edge, ≥ 6 mm clear of it at every head pose the masks are worn in), and the hood is a half ring bunched
   BEHIND the neck, outside the collar (it never circles the neck any more). No separate shoulder balls: the hoodie's shoulder
   line slopes down to where the sleeve starts, and the sleeve's own rounded top (it turns with the arm) is the shoulder. */
/* v9 (orchestrator QA on v8: „the collar is a wide open tube / pot rim standing away from a long, thin neck: a head on a stick in a
   vase"): a normal neck (the rig's Ø 10 cm neck widened to ≈ Ø 13 cm) and a SOFT collar close round it: the body's lathe narrows to
   the neck, a short ribbed band rises from it and its rolled top edge rests ON the neck (its inner edge 1 mm inside the skin, so no
   dark gap shows from any side or from above). While the knit mask is on, the same edge rests on the mask's neck tube (≥ 6 mm clear
   of it at every head pose the masks are worn in), and it settles onto the bare neck as the mask peels (`setCollar`, a pure
   function of t). The hood is no longer a ring: it lies bunched on the upper back behind the neck, thick at the back and thinning
   to nothing at the collar's sides, plus the soft pile of its fabric below it. The body stays one-sided (the camera passes through
   Haris at 13.1–17.8). */
const HOOD_COLLAR = { y0: 0.49, y1: 0.545, rB: 0.094, rMask: 0.0866, rBare: 0.0723, tube: 0.008 };
const NECK_K = 1.28;   // the robbers' neck: r 0.048 / 0.055 → 0.061 / 0.070
const hoodieProfile = [[0.0, -0.075], [0.178, -0.075], [0.19, -0.04], [0.2, 0.06], [0.205, 0.18], [0.205, 0.3], [0.2, 0.37], [0.186, 0.415], [0.16, 0.448], [0.13, 0.47], [0.108, 0.482], [0.094, 0.492]].map(([r, y]) => new THREE.Vector2(r, y));
function hoodTube(pts, rad, par, mat) {   // a tube along pts whose radius follows rad(u) (u 0 → 1), closed by its own taper
  const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal"), TS = 32, RS = 12;
  const geo = new THREE.TubeGeometry(curve, TS, 1, RS, false), pos = geo.attributes.position, P0 = new THREE.Vector3(), Q = new THREE.Vector3();
  for (let i = 0; i <= TS; i++) { const u = i / TS; curve.getPointAt(u, P0);
    for (let j = 0; j <= RS; j++) { const k = i * (RS + 1) + j; Q.fromBufferAttribute(pos, k).sub(P0).multiplyScalar(rad(u)).add(P0); pos.setXYZ(k, Q.x, Q.y, Q.z); } }
  geo.computeVertexNormals(); return mesh(geo, mat, par, 0, 0, 0);
}
function softHoodie(P, col) {
  const m = M(col, { roughness: 0.88 }), d = M(new THREE.Color(col).multiplyScalar(0.78).getHex(), { roughness: 0.9 });
  P.chest.visible = false;
  const bg = new THREE.LatheGeometry(hoodieProfile, 28), bp = bg.attributes.position;
  for (let i = 0; i < bp.count; i++) { const y = bp.getY(i); bp.setZ(i, bp.getZ(i) * lerp(0.72, 1.0, smooth(0.4, 0.485, y))); }   // round at the neck
  bg.computeVertexNormals();
  mesh(bg, m, P.torso, 0, 0, 0);   // one-sided as in v7: a camera inside a robber (Senad's / the Zakazano shot pass through Haris) must not see the inside
  // the neck: a normal thickness (the rig's thin neck read as a stick)
  const nk = P.torso.children.find((q) => q.geometry && q.geometry.type === "CylinderGeometry" && Math.abs(q.geometry.parameters.radiusTop - 0.048) < 1e-6);
  if (nk) nk.scale.set(NECK_K, 1, NECK_K * 0.96);
  const C = HOOD_COLLAR;
  const neck = mesh(new THREE.CircleGeometry(C.rB + 0.002, 24), M(new THREE.Color(col).multiplyScalar(0.35).getHex(), { roughness: 0.95 }), P.torso, 0, C.y0 + 0.002, 0);
  neck.rotation.x = -Math.PI / 2;   // closes the inside of the collar from above (one-sided, faces up), dark like the inside of the collar
  const hem = mesh(new THREE.TorusGeometry(0.183, 0.014, 6, 22), d, P.torso, 0, -0.07, 0); hem.rotation.x = Math.PI / 2; hem.scale.set(1, 0.72, 1);   // the ribbed hem
  const pk = mesh(new THREE.CapsuleGeometry(0.045, 0.12, 4, 10), d, P.torso, 0, 0.09, 0.138); pk.rotation.z = Math.PI / 2; pk.scale.set(1, 1, 0.25);
  // the ribbed collar: a short band from the body up to the neck (its top ring follows the rolled edge: setCollar)
  const band = mesh(new THREE.CylinderGeometry(C.rMask, C.rB, C.y1 - C.y0, 24, 1, true), M(new THREE.Color(col).multiplyScalar(0.7).getHex(), { roughness: 0.92, side: THREE.DoubleSide }), P.torso, 0, (C.y0 + C.y1) / 2, 0);
  const roll = mesh(new THREE.TorusGeometry(C.rMask, C.tube, 8, 28), d, P.torso, 0, C.y1, 0); roll.rotation.x = Math.PI / 2;   // its rolled top edge (scaled to its radius)
  // the hood, bunched on the upper back: thick behind the neck, thinning to nothing at the collar's sides; never a ring
  const arc = [], A0 = 1.62;
  for (let q = 0; q <= 14; q++) { const a = -A0 + 2 * A0 * q / 14, b = Math.cos(a / A0 * Math.PI / 2);   // a = 0 behind the neck; b 1 → 0 toward the sides
    const r = 0.106 + 0.014 * b; arc.push(V(Math.sin(a) * r, 0.474 + 0.024 * b, -Math.cos(a) * r)); }   // the rim: its ends sink into the shoulder slope
  hoodTube(arc, (u) => 0.004 + 0.02 * Math.pow(Math.sin(Math.PI * u), 1.2), P.torso, m);
  const pile = mesh(new THREE.SphereGeometry(1, 18, 12), m, P.torso, 0, 0.43, -0.135); pile.scale.set(0.12, 0.085, 0.05); pile.rotation.x = 0.3;   // the hood's fabric lying flat on the upper back
  // a short neck piece in the head's frame (it bends with the head), so a head bowed over the phone never shows the neck's top end
  mesh(new THREE.CylinderGeometry(0.058, 0.061, 0.09, 12, 1, true), M(P.o.skin), P.head, 0, 0.015, -0.008);
  return { band, roll };
}
// the collar's rolled edge: on the mask's neck tube (k 0) → on the bare neck (k 1)
function setCollar(col, k) {
  const C = HOOD_COLLAR, R = lerp(C.rMask, C.rBare, k), b = col.band.geometry.attributes.position, h = (C.y1 - C.y0) / 2;
  for (let i = 0; i < b.count; i++) { const y = b.getY(i), x = b.getX(i), z = b.getZ(i), l = Math.hypot(x, z) || 1, r = y > 0 ? R : C.rB; b.setX(i, x / l * r); b.setZ(i, z / l * r); }
  b.needsUpdate = true; col.band.geometry.computeVertexNormals();
  col.roll.scale.set(R / C.rMask, R / C.rMask, 1);
}
function shoulders(P, col) { const m = M(col, { roughness: 0.85 });
  [-0.19, 0.19].forEach((x) => mesh(new THREE.SphereGeometry(0.068, 12, 8), m, P.torso, x, 0.445, 0).scale.set(1.0, 0.85, 0.95)); }

/* ================= the cast ================= */
const KEN0 = V(-0.88, 0, 2.35), KYAW0 = Math.PI / 2, KYAW1 = 2.21;   // Kenan by the chair: cutting (facing Senad), then facing the four
const KEN_EYE = V(KEN0.x, 1.6, KEN0.z);
const kf = V(Math.sin(KYAW1), 0, Math.cos(KYAW1)), kr = V(-Math.cos(KYAW1), 0, Math.sin(KYAW1));   // Kenan's forward / right (after the turn)
const yawTo = (x, z, p) => Math.atan2(p.x - x, p.z - z);
const DRY = [[0x1d1d20, {}], [0xe8a3b5, { btn: 0x222222 }], [0xf2efe6, { btn: 0x515151 }], [0xa32a2a, {}]];
const ROB = [   // Haris (leader, in front) · Emir · Tarik · Dino: a wedge facing Kenan (Kenan's view: Emir, Dino, Haris, Tarik left → right)
  { name: "Haris", x: 0.23, z: 1.63, cut: "fringe", hood: 0x5a5e68, skin: 0xc48c68 },
  { name: "Emir", x: 0.01, z: 0.92, cut: "mullet", hood: 0x2e3038, skin: 0xd09a78 },
  { name: "Tarik", x: 0.76, z: 1.92, cut: "stepped", hood: 0x4a5a3c, skin: 0xb98060 },
  { name: "Dino", x: 0.56, z: 1.07, cut: "runway", hood: 0x34385a, skin: 0xc89070 },
];
ROB.forEach((o) => (o.yaw = yawTo(o.x, o.z, KEN0)));
const LAT0 = ROB.reduce((a, o) => a + (o.x - KEN0.x) * (-Math.cos(KYAW1)) + (o.z - KEN0.z) * Math.sin(KYAW1), 0) / 4;
const DEP0 = ROB.reduce((a, o) => a + (o.x - KEN0.x) * Math.sin(KYAW1) + (o.z - KEN0.z) * Math.cos(KYAW1), 0) / 4;
const BENCH_X = -1.86, BENCH_Y = 0.6;
const benchZ = (i) => 1.75 - i * 0.49;   // seat order from the counter end: Haris, Emir, Tarik, Dino, cop 1, cop 2, cop 3
const gloveM = M(0x161618, { roughness: 0.7 });
/* v3 (orchestrator: v2's phone hand read as stacks of brown donut blobs): ONE gloved hand built in the PHONE's frame (x right as seen
   from the front, y up, z out of the screen). One palm behind the lower half of the phone (its heel and the cuff show below the
   -x edge), four continuous tapered fingers (one tube each, no rings) curled round the BACK and over the +x edge so only the tips
   rest on the glass, one thumb round the -x edge low down. All of it below the banner (y < 0). Sized to a real hand: Ø 17 mm
   fingers, an 84 mm palm, on the 68 × 150 mm phone. */
const gloveHM = new THREE.MeshStandardMaterial({ color: 0x1b1b1e, roughness: 0.45, metalness: 0.05 });   // black, a soft sheen so the form reads
function taperTube(pts, r0, r1, par, mat = gloveHM) {
  const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal"), TS = 18, RS = 10;
  const geo = new THREE.TubeGeometry(curve, TS, 1, RS, false), pos = geo.attributes.position, P0 = new THREE.Vector3(), Q = new THREE.Vector3();
  for (let i = 0; i <= TS; i++) { const u = i / TS, r = lerp(r0, r1, u * u * 0.6 + u * 0.4); curve.getPointAt(u, P0);
    for (let j = 0; j <= RS; j++) { const k = i * (RS + 1) + j; Q.fromBufferAttribute(pos, k).sub(P0).multiplyScalar(r).add(P0); pos.setXYZ(k, Q.x, Q.y, Q.z); } }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat); par.add(m);
  [[pts[0], r0], [pts[pts.length - 1], r1]].forEach(([p, r]) => mesh(new THREE.SphereGeometry(r, 12, 8), mat, par, p.x, p.y, p.z, false));
  return m;
}
const PE = 0.0362, PB = -PH_D / 2, PF = PH_D / 2;   // the phone's side edge (x), back face, front face (z)
/* v4: the same hand for every phone (robbers, Kenan, the lead cop), in a material (black glove / Kenan's skin). The thumb sits in a
   pivot at its root (the ball of the thumb), so it can tap the glass: rotate the pivot about the phone's y and the tip slides in
   over the screen (the four booking). */
const THUMB0 = V(-0.03, -0.062, PB - 0.014);
function makeGloveHold(mat = gloveHM, edge = false) {   // v15: edge = the fingertips stop ON the +x side edge (never over the glass: Haris's right-aligned bubbles + „Seen" stay clear)
  const g = new THREE.Group(); scene.add(g);
  const palm = mesh(new THREE.SphereGeometry(1, 20, 14), mat, g, -0.008, -0.04, PB - 0.024, false); palm.scale.set(0.046, 0.05, 0.02); palm.rotation.z = 0.25;
  taperTube([V(-0.03, -0.072, PB - 0.026), V(-0.05, -0.1, PB - 0.034), V(-0.066, -0.125, PB - 0.045)], 0.026, 0.028, g, mat);   // the heel → the cuff (meets the forearm)
  [[0.0, 1], [-0.0165, 1.03], [-0.033, 0.98], [-0.0485, 0.86]].forEach(([y, k], j) => {
    const r = 0.0078 * k, tipY = y + 0.002 * (1.5 - j);   // tight round the edge: the tips sit ~3 mm onto the glass, a slim bulge
    if (edge) taperTube([V(0.012, y - 0.004, PB - 0.02), V(0.028, y - 0.002, PB - 0.013), V(PE - 0.001, tipY, PB - 0.007), V(PE + r * 0.62, tipY, PB * 0.35), V(PE + r * 0.55, tipY, -0.0005)], r, r * 0.74, g, mat);
    else taperTube([V(0.012, y - 0.004, PB - 0.02), V(0.028, y - 0.002, PB - 0.013), V(PE - 0.002, tipY, PB - 0.006), V(PE + 0.0025, tipY, 0.0), V(PE - 0.001, tipY, PF + 0.004), V(PE - 0.0035, tipY, PF + r * 0.7)], r, r * 0.74, g, mat);
  });
  const th = new THREE.Group(); th.position.copy(THUMB0); g.add(th);
  taperTube([V(-0.03, -0.062, PB - 0.014), V(-PE - 0.006, -0.06, PB - 0.004), V(-PE - 0.007, -0.054, 0.0), V(-PE - 0.002, -0.05, PF + 0.004), V(-PE + 0.005, -0.047, PF + 0.0085)].map((v) => v.sub(THUMB0)), 0.0108, 0.0082, th, mat);   // the thumb
  g.userData.thumb = th;
  return g;
}
// a thumb tap: the tip slides ~1.5 cm in over the glass and back (a pure function of t)
function setTap(hold, k) { const th = hold.userData.thumb; th.rotation.y = 0.55 * k; th.position.z = THUMB0.z + 0.0035 * k; }
const HOLD_WR = V(-0.07, -0.13, PB - 0.047);   // phone-local wrist (where the rig forearm ends)
const robbers = ROB.map((o, i) => {
  const P = person({ skin: o.skin, hairC: 0x1a1410, hair: "none", shirt: o.hood, pants: 0x1d1f24, longSleeve: true, shoes: 0x111111, lips: 0x8a4a3a });
  thicken(P, 1.25); const col = softHoodie(P, o.hood); glove(P, 0); glove(P, 1);
  const cut = haircut(P, o.cut, o.skin);
  const R = { i, o, P, cut, col };
  R.cutPlane = clipHair(cut);   // v5: the hair shows only below the peel line (it is revealed as the mask rolls up, never pokes through it)
  // v5 (owner: „every robber's nose pokes out of the mask"): the nose is hidden until the peel line has passed it
  R.nose = P.head.children.find((m) => m.geometry && m.geometry.type === "ConeGeometry");
  R.mask = makeMask(P);
  R.dryer = makeDryer(DRY[i][0], DRY[i][1]); R.dryer.scale.setScalar(1.1);
  // the phone + the hand that holds it (full-width gloved fingers wrapped round the phone; v4: the LEFT hand, the dryer stays in
  // the right; the rig's left hand hides while it holds)
  R.hold = { hand: makeGloveHold(gloveHM, i === 0) }; R.hold.hand.visible = false;   // v15: Haris's: the fingertips on the edge
  R.phone = makePhone(); R.phone.g.visible = false;
  return R;
});
const HARIS = robbers[0];

// Kenan: fade + beard, apron; clipper in his right hand
const KEN = person({ skin: 0xa8714c, hairC: 0x16110d, hair: "none", beard: true, shirt: 0x24262b, pants: 0x2a2d36, lips: 0x7a4030, iris: 0x22150c, apron: 0x1d1d20 });
haircut(KEN, "fade", 0xa8714c);   // v8 (owner: Kenan's shoulders far too strong): no shoulder balls (they made him 52 cm wide); his chest + the sleeve tops = a normal build.    // v5: the clean fade grown from the scalp (kit's fade cap sat on him like a helmet)
// v4: Kenan's own phone (the DM pile), in his left hand (his skin, the same hand build as the gloves), out of the apron pocket
const KEN_HOLD = makeGloveHold(new THREE.MeshStandardMaterial({ color: 0xa8714c, roughness: 0.62 })); KEN_HOLD.visible = false;
const KEN_PH = makePhone(); KEN_PH.g.visible = false;
// v15: a bead of sweat at Kenan's temple (the gulp close-up): a small clear drop that slides down a few cm
const SW_SIDE = 1;   // which temple (head-local x sign): the side the gulp camera sees
const SWEAT = mesh(new THREE.SphereGeometry(0.0042, 14, 10), new THREE.MeshStandardMaterial({ color: 0xe8f2ff, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.75 }), KEN.head, 0, 0, 0, false);
SWEAT.scale.set(0.8, 1.25, 0.6); SWEAT.visible = false;
/* v6 (owner: „a cable in the air connected to nothing"): a CORDLESS battery trimmer: a rounded body with a rubber grip band, a
   metal blade housing and a row of teeth at the tip, a small charge light. No cable. Local +y = toward the blade, +z = away from
   the head (the back of the trimmer); the teeth's front edge (TIP) touches the hair. */
const clipper = new THREE.Group(); scene.add(clipper);
{ const bodyM = M(0x2a2b30, { roughness: 0.35, metalness: 0.25 }), gripM = M(0x121214, { roughness: 0.85 }), metM = M(0xc8ccd4, { metalness: 0.75, roughness: 0.25 }), toothM = M(0x8a8e96, { metalness: 0.8, roughness: 0.3 });
  mesh(new THREE.CapsuleGeometry(0.0175, 0.098, 6, 14), bodyM, clipper, 0, -0.014, 0.002).scale.set(1, 1, 0.8);
  mesh(new THREE.CylinderGeometry(0.0181, 0.0181, 0.048, 14, 1, true), gripM, clipper, 0, -0.036, 0.002).scale.set(1, 1, 0.8);
  boxMM(-0.0205, 0.044, -0.011, 0.0205, 0.064, 0.009, metM, clipper);
  for (let k = 0; k < 13; k++) { const x = -0.0186 + k * 0.0031; boxMM(x - 0.0009, 0.0635, -0.0125, x + 0.0009, 0.0715, -0.006, toothM, clipper); }
  mesh(new THREE.SphereGeometry(0.0022, 6, 4), new THREE.MeshBasicMaterial({ color: 0x7cf2c4 }), clipper, 0, 0.022, 0.0158, false); }
const TIP = V(0, 0.0715, -0.0125);

// Senad in the barber chair, cape on, half his head cut
const CH = { x: -0.38, z: 2.55, yaw: 0.3, y: 0.62 }, CHAIR = new THREE.Group();
const SEN_YAW1 = Math.atan2(0.36 - CH.x, 1.47 - CH.z);   // v5: the chair swivelled round to the four (GROUP)
{ const chromeM = M(0xb8bcc4, { metalness: 0.6, roughness: 0.35 }), leatherM = M(0x1d1d20, { roughness: 0.55 });
  const g = CHAIR; g.position.set(CH.x, 0, CH.z); g.rotation.y = CH.yaw; scene.add(g);
  mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.04, 16), chromeM, g, 0, 0.02, 0); mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.4, 10), chromeM, g, 0, 0.24, 0);
  boxMM(-0.26, 0.44, -0.24, 0.26, 0.56, 0.26, leatherM, g); boxMM(-0.26, 0.56, -0.3, 0.26, 1.12, -0.2, leatherM, g);
  boxMM(-0.3, 0.66, -0.2, -0.24, 0.72, 0.22, leatherM, g); boxMM(0.24, 0.66, -0.2, 0.3, 0.72, 0.22, leatherM, g); }
const SEN = person({ skin: 0xd6a07c, hairC: 0x2a211b, hair: "none", shirt: 0x6b7f9a, pants: 0x2a2d36, lips: 0x9a5a48 });
haircut(SEN, "halfcut", 0xd6a07c); shoulders(SEN, 0x6b7f9a);
SEN.arms.forEach((a) => (a.fa.material = a.ua.material));   // v9: his blue shirt's sleeves go to the wrist (v8: bare skin forearms read as sticks)
/* v8 (owner on v7: „Senad's cape looks like a barrel, and when he raises his hands they go through it: cloth that moves with him;
   paint the Chairo logo on the cape"): a CLOTH DRAPE rebuilt every frame from his pose (a pure function of t, no simulation state).
   One string of cloth per angle round his neck (CAPE.NC columns): each hangs from the collar ring and lies taut over whatever is
   under it in its vertical half-plane (his chest, shoulders, arms, lap, knees, shins, the chair's arm- and backrest: spheres +
   a margin; a sphere beside the plane still lifts it as a sloping roof, so the cloth tents round an arm instead of folding on a
   line), sags a little between supports (never through them), then hangs straight down; the string has a fixed length (the hem).
   An arm that comes OUT (the yelp, the half-raised hand, the phone) is only an obstacle up to its exit point (the elbow / the
   wrist), and the strings over it end there (the hem lifts to the arm with a soft falloff to the strings beside it): the cloth
   lies on the upper arm and the forearm/hand come out from under its edge, so no arm ever passes through it. Opaque, both sides,
   depthWrite. The Chairo chair logo (lib/cta.js paths) is painted cream in the cloth's own UVs (u = the angle, v = the length
   down the string), centre chest, so it rides the folds. */
const CAPE = (() => {
  const NC = 144, NR = 48, LREF = 1.0, L0 = 0.86, MARG = 0.016, ROOF = 0.2, SLOPE = 0.85;
  const geo = new THREE.BufferGeometry(), nV = (NC + 1) * (NR + 1);
  const pos = new Float32Array(nV * 3), uv = new Float32Array(nV * 2), idx = [];
  for (let k = 0; k < NC; k++) for (let j = 0; j < NR; j++) { const a = k * (NR + 1) + j, b = (k + 1) * (NR + 1) + j; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  geo.setIndex(idx); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  const col = new Float32Array(nV * 4).fill(1); geo.setAttribute("color", new THREE.BufferAttribute(col, 4));   // alpha 0 = the opening an arm comes out through
  const tex = new THREE.CanvasTexture(document.createElement("canvas")); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const mat = new THREE.MeshStandardMaterial({ map: tex, color: 0xffffff, vertexColors: true, alphaTest: 0.5, roughness: 0.72, metalness: 0, side: THREE.DoubleSide, transparent: false, opacity: 1, depthWrite: true, depthTest: true });
  const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; scene.add(m);
  const th = Array.from({ length: NC + 1 }, (_, k) => -Math.PI + 2 * Math.PI * k / NC);   // k = NC/2 → θ 0 = his front
  return { NC, NR, LREF, L0, MARG, ROOF, SLOPE, geo, pos, uv, col, tex, m, th, aFront: [], ra: new Float32Array(nV), ry: new Float32Array(nV), fo: new Float32Array(nV), dx: new Float32Array(NC + 1), dz: new Float32Array(NC + 1) };
})();
const capeCollar = mesh(new THREE.CylinderGeometry(0.068, 0.074, 0.035, 18), M(0xf2efe6), SEN.torso, 0, 0.548, 0.0);
SEN.legs.forEach((l) => (l.th.visible = false));
// a bone mesh's two ends (kit placeBone: centred, along local +y)
const boneEnds = (m_, len) => { const d = UP.clone().applyQuaternion(m_.quaternion).multiplyScalar(len / 2); return [m_.position.clone().sub(d), m_.position.clone().add(d)]; };
/* arms: [{ amt 0..1 how far the arm is OUT, uEx where it leaves the cloth (0 shoulder · 1 elbow · 2 wrist · 3 the tip), tip }] */
function capeAt(arms, soft = false) {
  const C_ = CAPE, NC = C_.NC, NR = C_.NR;
  SEN.root.updateMatrixWorld(true); CHAIR.updateMatrixWorld(true);
  const N = SEN.torso.localToWorld(V(0, 0.548, 0));
  // ---- the obstacles (world spheres x, y, z, r) ----
  const ob = [], add = (p, r) => ob.push(p.x, p.y, p.z, r + C_.MARG);
  for (let h = 0.1; h <= 0.545; h += 0.035) {   // the chest (kit capsule r 0.15, half-length 0.12 at y 0.27, scaled 1.2 × 0.72)
    const k = h > 0.39 ? Math.sqrt(Math.max(0, 1 - ((h - 0.39) / 0.15) ** 2)) : h < 0.15 ? Math.sqrt(Math.max(0, 1 - ((0.15 - h) / 0.15) ** 2)) : 1;
    for (let q = 0; q < 16; q++) { const f = q / 16 * Math.PI * 2; add(SEN.torso.localToWorld(V(0.18 * k * Math.sin(f), h, 0.108 * k * Math.cos(f))), 0.004); } }
  [-0.19, 0.19].forEach((x) => add(SEN.torso.localToWorld(V(x, 0.445, 0)), 0.068));   // his shoulders
  const along = (A, B, r0, r1, step = 0.035) => { const n = Math.max(1, Math.ceil(A.distanceTo(B) / step)); for (let i = 0; i <= n; i++) add(A.clone().lerp(B, i / n), lerp(r0, r1, i / n)); };
  SEN.legs.forEach((Lg) => { const [h0, k0] = boneEnds(Lg.th, SEN.L.th), [k1, a1] = boneEnds(Lg.sh, SEN.L.sh); along(h0, k0, 0.075, 0.068); along(k1, a1, 0.056, 0.045); });
  { const g = CHAIR, P_ = (x, y, z) => g.localToWorld(V(x, y, z));
    for (let z = -0.2; z <= 0.221; z += 0.035) [-0.3, 0.3].forEach((x) => add(P_(x, 0.72, z), 0.012));   // the armrests' outer top edge
    for (let x = -0.26; x <= 0.261; x += 0.035) { add(P_(x, 1.12, -0.3), 0.012); add(P_(x, 1.12, -0.2), 0.012); add(P_(x, 0.56, 0.26), 0.012); }   // backrest top, seat front
    for (let y = 0.6; y <= 1.1; y += 0.05) [-0.26, 0.26].forEach((x) => add(P_(x, y, -0.3), 0.012)); }
  const exits = [];
  SEN.arms.forEach((A, i) => {
    const o = arms[i], [S, E] = boneEnds(A.ua, SEN.L.ua), [, Wr] = boneEnds(A.fa, SEN.L.fa), Tp = o.tip || A.hand.localToWorld(V(0, 0.09, 0));
    // out 0 → 1: first the hem opens up to the hand (it comes out from under the lifted hem), then the cloth slides back down the
    // forearm to the arm's exit point (the elbow / the wrist); the reverse on the way down: the cloth covers the arm again
    const lim = lerp(3, o.uEx, smooth(0.3, 0.85, o.amt)), pts = [S, E, Wr, Tp], rad = [0.05, 0.045, 0.042, 0.045];
    const at = (u) => { const i0 = Math.min(2, Math.floor(u)); return pts[i0].clone().lerp(pts[i0 + 1], u - i0); };
    for (let u = 0; u <= lim + 1e-6; u += 0.12) add(at(Math.min(u, lim)), lerp(rad[Math.min(2, Math.floor(u))], rad[Math.min(3, Math.floor(u) + 1)], u % 1));
    if (lim < 2.9) { const l1 = Math.min(2.99, lim + 0.12), segs = [at(l1)]; for (let u = Math.floor(l1) + 1; u <= 3; u++) segs.push(pts[u]); exits.push({ segs, r: 0.062 * smooth(2.9, 2.35, lim) }); }   // v8: the hole grows as the hand comes out (a full hole at once showed the inside: the blue joint, 13.40)
  });
  const nO = ob.length / 4;
  // ---- one string per angle ----
  const q = SEN.torso.getWorldQuaternion(new THREE.Quaternion()), P = [];
  const env = new Float32Array(140);
  for (let k = 0; k <= NC; k++) {
    const t_ = C_.th[k], dl = V(Math.sin(t_), 0, Math.cos(t_)).applyQuaternion(q); dl.y = 0; dl.normalize();
    const pl = V(dl.z, 0, -dl.x);   // the lateral direction (in the horizontal plane)
    const Cw = SEN.torso.localToWorld(V(0.072 * Math.sin(t_), 0.548, 0.072 * Math.cos(t_)));
    const c0 = { a: Math.max(0.05, (Cw.x - N.x) * dl.x + (Cw.z - N.z) * dl.z), y: Cw.y - 0.012 };
    P.length = 0; env.fill(-9);
    for (let o = 0; o < nO; o++) {
      const dx = ob[4 * o] - N.x, dz = ob[4 * o + 2] - N.z, a = dx * dl.x + dz * dl.z; if (a <= 0.02) continue;
      const d = Math.abs(dx * pl.x + dz * pl.z), r = ob[4 * o + 3]; if (d > r + C_.ROOF) continue;
      let y = ob[4 * o + 1], rho;
      if (d < r) rho = Math.sqrt(r * r - d * d); else { rho = 0; y -= C_.SLOPE * (d - r); }
      for (const f of [-1.0, -0.5, 0, 0.45, 0.9, 1.35, 1.57, 2.1, 2.6]) { const pa = a + rho * Math.cos(f), py = y + rho * Math.sin(f); if (pa > c0.a) P.push(pa, py);
        const bi = Math.round(pa * 100); if (bi >= 0 && bi < 140 && py > env[bi]) env[bi] = py; }
    }
    // the taut string: the upper hull from the collar out to the outermost support
    const ch = [c0.a, c0.y]; let ca = c0.a, cy = c0.y;
    for (let it = 0; it < 60; it++) { let best = -1, bA = -9, bD = 0;
      for (let i = 0; i < P.length; i += 2) { const da = P[i] - ca; if (da <= 1e-4) continue; const ang = Math.atan2(P[i + 1] - cy, da), dd = da * da + (P[i + 1] - cy) ** 2;
        if (ang > bA + 1e-9 || (Math.abs(ang - bA) <= 1e-9 && dd > bD)) { bA = ang; best = i; bD = dd; } }
      if (best < 0) break; ca = P[best]; cy = P[best + 1]; ch.push(ca, cy); }
    // resample at 1 cm with a small sag between supports (never below the obstacles), then the straight hang
    const rs = [ch[0], ch[1]];
    for (let i = 2; i < ch.length; i += 2) { const a0 = ch[i - 2], y0 = ch[i - 1], a1 = ch[i], y1 = ch[i + 1], len = Math.hypot(a1 - a0, y1 - y0), n = Math.max(1, Math.ceil(len / 0.01));
      const sag = a1 - a0 > 0.04 ? 0.09 * len : 0;
      for (let j = 1; j <= n; j++) { const u = j / n, a = lerp(a0, a1, u); let y = lerp(y0, y1, u) - sag * 4 * u * (1 - u);
        const bi = Math.round(a * 100); if (bi >= 0 && bi < 140) y = Math.max(y, env[bi] + 0.004, ...(bi > 0 ? [env[bi - 1] + 0.004] : []), ...(bi < 139 ? [env[bi + 1] + 0.004] : []));
        rs.push(a, y); } }
    const la = rs[rs.length - 2], ly = rs[rs.length - 1];
    rs.push(la, ly - 1.2);   // the hang
    const cum = [0]; for (let i = 2; i < rs.length; i += 2) cum.push(cum[cum.length - 1] + Math.hypot(rs[i] - rs[i - 2], rs[i + 1] - rs[i - 1]));
    const L = C_.L0;
    if (k === NC / 2) C_.aFront = rs.slice();
    // rows at fixed fractions of the string; uv v = the length down the string (the logo stays on the cloth)
    let seg_ = 1;
    for (let j = 0; j <= NR; j++) { const s = L * j / NR; while (seg_ < cum.length - 1 && cum[seg_] < s) seg_++;
      const u = clamp((s - cum[seg_ - 1]) / Math.max(1e-6, cum[seg_] - cum[seg_ - 1])), a = lerp(rs[2 * seg_ - 2], rs[2 * seg_], u), y = lerp(rs[2 * seg_ - 1], rs[2 * seg_ + 1], u);
      const fold = 0.007 * (0.5 + 0.5 * Math.sin(t_ * 9 + 0.6)) * smooth(0.25, 0.6, s);   // soft vertical folds lower down (outward only)
      const vi = k * (NR + 1) + j;
      C_.ra[vi] = a; C_.ry[vi] = y; C_.fo[vi] = fold; C_.dx[k] = dl.x; C_.dz[k] = dl.z;
      C_.uv[2 * vi] = k / NC; C_.uv[2 * vi + 1] = 1 - s / C_.LREF; }
  }
  // smooth across the columns (the hull of discrete samples steps a few mm from string to string): a [1 2 1] pass on the radius,
  // taken only where it moves the cloth OUT (never into what is under it); the seam column k = NC is column 0
  for (let pass = 0; pass < 3; pass++) {   // the heights too (a plain [1 2 1]: it only evens out the steps between strings)
    const sy = C_.ry.slice();
    for (let k = 0; k <= NC; k++) { const kl = k === 0 ? NC - 1 : k - 1, kr = k === NC ? 1 : k + 1;
      for (let j = 1; j <= NR; j++) { const vi = k * (NR + 1) + j; C_.ry[vi] = (sy[kl * (NR + 1) + j] + 2 * sy[vi] + sy[kr * (NR + 1) + j]) / 4; } }
  }
  for (let pass = 0; pass < 3; pass++) {
    const src = C_.ra.slice();
    for (let k = 0; k <= NC; k++) { const kl = k === 0 ? NC - 1 : k - 1, kr = k === NC ? 1 : k + 1;
      for (let j = 0; j <= NR; j++) { const vi = k * (NR + 1) + j, av = (src[kl * (NR + 1) + j] + 2 * src[vi] + src[kr * (NR + 1) + j]) / 4; if (av > src[vi]) C_.ra[vi] = av; } }
  }
  for (let k = 0; k <= NC; k++) for (let j = 0; j <= NR; j++) { const vi = k * (NR + 1) + j, A_ = C_.ra[vi] + C_.fo[vi];
    C_.pos[3 * vi] = N.x + C_.dx[k] * A_; C_.pos[3 * vi + 1] = C_.ry[vi]; C_.pos[3 * vi + 2] = N.z + C_.dz[k] * A_; }
  // the openings: the cloth is cut where the part of an arm that is OUT (beyond its exit point) passes through it, so the
  // forearm / hand come out through a snug slit and never cross the cloth (alphaTest on the vertex alpha)
  const Pv = V(0, 0, 0), dseg = (A, B) => { const ab = B.clone().sub(A), l2 = Math.max(1e-9, ab.lengthSq()); const u = clamp(Pv.clone().sub(A).dot(ab) / l2); return Pv.distanceTo(A.clone().addScaledVector(ab, u)); };
  for (let vi = 0; vi <= (NC + 1) * (NR + 1) - 1; vi++) { Pv.set(C_.pos[3 * vi], C_.pos[3 * vi + 1], C_.pos[3 * vi + 2]); let hole = false, md = 9;
    for (const e of exits) { for (let i = 0; i + 1 < e.segs.length; i++) { const dd = dseg(e.segs[i], e.segs[i + 1]); md = Math.min(md, dd - e.r); if (dd < e.r) hole = true; } if (hole && !soft) break; }
    // v12 (soft, the guns → the booking only): the alpha follows the distance to the arm, so the alphaTest cut runs smoothly through
    // the triangles (a clean round opening) instead of stepping along whole cells (the jagged rim round the phone arm in v11)
    C_.col[4 * vi + 3] = soft ? clamp(0.5 + md / 0.02) : hole ? 0 : 1; }
  C_.geo.attributes.color.needsUpdate = true;
  C_.geo.attributes.position.needsUpdate = true; C_.geo.attributes.uv.needsUpdate = true; C_.geo.computeVertexNormals();
}
// the cloth's texture: the dark cape + the Chairo chair logo, cream, centre chest (sized from the rest drape's front string)
function paintCape() {
  const C_ = CAPE, cv = C_.tex.image; cv.width = 4096; cv.height = 2048; const g = cv.getContext("2d");
  g.fillStyle = "#16161a"; g.fillRect(0, 0, cv.width, cv.height);
  for (let x = 0; x < cv.width; x += 5) { g.fillStyle = "rgba(255,255,255,.018)"; g.fillRect(x, 0, 1, cv.height); }   // a faint weave
  const S_ = 0.17, WM = 0.13, HM = WM * 500 / 560;   // the logo's centre down the string (m) and its size (m)
  const rs = C_.aFront; let a = 0.2, s = 0; for (let i = 2; i < rs.length; i += 2) { const d = Math.hypot(rs[i] - rs[i - 2], rs[i + 1] - rs[i - 1]); if (s + d >= S_) { a = rs[i]; break; } s += d; }
  const pxW = WM / a / (2 * Math.PI) * cv.width, pxH = HM / C_.LREF * cv.height, cx = 0.5 * cv.width, cy = S_ / C_.LREF * cv.height;
  g.save(); g.translate(cx - pxW / 2, cy - pxH / 2); g.scale(pxW / 560, pxH / 500); g.translate(-232, -262);
  g.strokeStyle = "#F2EFE6"; g.lineWidth = 45; g.lineCap = "round"; g.lineJoin = "round";
  window.ChairoCTA.CHAIR.forEach((d) => g.stroke(new Path2D(d))); g.restore();
  C_.tex.needsUpdate = true;
}
// v5: Senad's phone (his real „Zakazano"), in his right hand (his skin, the same hand build), out from under the cape
const SEN_HOLD = makeGloveHold(new THREE.MeshStandardMaterial({ color: 0xd6a07c, roughness: 0.62 })); SEN_HOLD.visible = false;
const SEN_PH = makePhone(); SEN_PH.g.visible = false;

/* ================= voice → mouths (a mouth moves ONLY on its own voice line; never under the siren) ================= */
function talk(t, ids) { let v = 0; for (const id of ids) { const L = T.lines[id]; if (!L || t < L.start - 0.05 || t > L.end + 0.1) continue;
  for (const w of L.times) { const k = t - w; if (k > 0 && k < 0.16) v = Math.max(v, Math.sin(Math.PI * k / 0.16)); } } return v * 0.75; }

/* ================= poses ================= */
const tmpQ = new THREE.Quaternion();
const fwd = (yaw) => V(Math.sin(yaw), 0, Math.cos(yaw)), rightOf = (yaw) => V(-Math.cos(yaw), 0, Math.sin(yaw));
// v6: the huddle round Haris (his spot after the step in on „Nećemo"): [right, forward] offsets in his frame for Emir, Tarik, Dino
const HUDDLE = [null, [-0.46, -0.1], [0.44, -0.12], [0.22, -0.46]];
// v11: where Haris steps in, at Senad's right shoulder (the chair swivelled to the four), and where Senad's head + phone are about
const SENHUD = (() => { const f = V(Math.sin(SEN_YAW1), 0, Math.cos(SEN_YAW1)), r = V(-Math.cos(SEN_YAW1), 0, Math.sin(SEN_YAW1));
  const x = CH.x + r.x * 0.62 + f.x * 0.24, z = CH.z + r.z * 0.62 + f.z * 0.24; return { x, z, ph: V(CH.x + f.x * 0.3 + r.x * 0.05, 0, CH.z + f.z * 0.3 + r.z * 0.05) }; })();
const SEN_FACE0 = V(CH.x, 1.25, CH.z);
/* v12 (orchestrator QA on v11: the guns read as „some boxes near Senad"): for the guns → „aplikacija" → his booking the four stand
   on GUN MARKS in a close arc in front of the swivelled chair (Senad's forward f / right r, metres from the chair centre), so every
   dryer barrel ends ~25 cm from his face. They jump there on the hard cut to the guns (off screen before it) and back on the cut
   to the wide (backCut). Haris in front, Tarik to Senad's right, Emir + Dino to his left (Kenan stands further back on that side);
   Senad's right-front stays clear for the „aplikacija" camera. */
/* v15 (owner, Round 15 item 5: „more zoomed out, the robbers a bit more from behind"): for the guns shot only (GUNPOS) the four stand
   in an open arc with the centre line free: Haris + Tarik in front left / right of the camera (seen 3/4 from behind), Emir + Dino
   further out at the sides (side-on), so every barrel's side silhouette + nozzle reads aimed at him; GUNPOS2 („aplikacija") unchanged */
const GUNPOS = [[0.95, -0.4], [0.5, -0.8], [0.95, 0.4], [0.55, 0.78]], GUNPOS2 = [[0.78, -0.55], [0.45, -0.98], [0.55, 0.8], [0.95, 0.55]];   // Haris · Emir · Tarik · Dino ([f, r] from the chair centre)
const gunMk = (L) => { const f = fwd(SEN_YAW1), r = rightOf(SEN_YAW1); return L.map(([a, b]) => ({ x: CH.x + f.x * a + r.x * b, z: CH.z + f.z * a + r.z * b })); };
const GUNMK = gunMk(GUNPOS);
const AIM_DY = [0, 0.14, 0.12, -0.03];   // v12: each barrel's aim height on his head (m), so the four barrels stack apart in the frame instead of hiding behind each other
// „aplikacija" (from the cut at senad2): Haris and Tarik a step apart, so the camera looks between their heads at Senad
const GUNMK2 = gunMk(GUNPOS2);
const HUD = (() => { const o = ROB[0], f = fwd(o.yaw), r = rightOf(o.yaw), x = o.x + f.x * 0.24, z = o.z + f.z * 0.24; return { x, z, f, r, phone: V(x + f.x * 0.3, 0, z + f.z * 0.3) }; })();
function standBase(x, z, yaw, o = {}) {
  const f = (lx, ly, lz) => V(lx, ly, lz).applyAxisAngle(UP, yaw).add(V(x, 0, z));
  return { pos: [x, 0.93 + (o.dy || 0), z], yaw, lean: o.lean ?? 0.02, twist: o.twist ?? 0, side: 0, hy: o.hy ?? 0, hp: o.hp ?? 0, hr: o.hr ?? 0,
    face: o.face || { brow: -0.5 }, breath: 0.5, feet: o.feet || [f(-0.13, 0.05, 0.04), f(0.13, 0.05, -0.04)], kneePole: V(0, 0.2, 1).applyAxisAngle(UP, yaw), f };
}
function seatBase(z, o = {}) {   // seated on the bench, facing +x
  const yaw = Math.PI / 2, x = BENCH_X;
  const f = (lx, ly, lz) => V(lx, ly, lz).applyAxisAngle(UP, yaw).add(V(x, 0, z));
  return { pos: [x, BENCH_Y, z], yaw, lean: 0.06, twist: 0, side: 0, hy: o.hy ?? 0, hp: o.hp ?? 0.05, hr: 0, face: o.face || { brow: 0 }, breath: 0.6,
    feet: [f(-0.12, 0.05, 0.5), f(0.12, 0.05, 0.5)], kneePole: V(1, 0.6, 0), hands: [f(-0.14, 0.64, 0.36), f(0.14, 0.64, 0.36)],
    palm: [V(0, -1, 0), V(0, -1, 0)], handMode: ["flat", "flat"], poles: [V(-0.3, -1, 0.2), V(0.3, -1, 0.2)], f };
}
const shW = (P, i) => P.sh[i].getWorldPosition(V(0, 0, 0));
function aimHand(P, aim, reach = 0.5) { const S = shW(P, 0); return S.clone().add(aim.clone().sub(S).normalize().multiplyScalar(reach)).add(V(0, -0.02, 0)); }
function placeDryer(R, ai = 0) {   // the dryer in a fist (pistol grip on the fist's curl axis)
  const A = R.P.arms[ai];
  const hx = A.dir.clone().cross(A.n).normalize(), up = hx.y < 0 ? hx.negate() : hx;
  const f = A.dir.clone().sub(up.clone().multiplyScalar(A.dir.dot(up))).normalize();
  R.dryer.position.copy(A.hand.localToWorld(V(0, 0.072, 0.026)));
  R.dryer.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(up.clone().cross(f).normalize(), up, f));
}

/* v6 (owner: „Kenan's trimmer motion is completely wrong (just going left/right)"): real strokes on Senad's long side. Each stroke
   (STROKE s): the teeth ON the hair low at the hairline, the trimmer body angled ~20° off the head; a short push UP the side/back
   against the grain (≈ 5 cm along the scalp); a flick: the trimmer rocks out (the body swings off the head) as it leaves the hair;
   back down, off the head, to the next start a little further round (side → back of the head). Head-local: phi = the angle
   round the head from the face (−π/2 = his long side, −π = the back), e = the height on the skull. A pure function of t. */
const STROKE = 0.5;
const strokePhi = (k) => -1.58 + 0.22 * Math.sin(k * 1.7) + 0.08 * Math.sin(k * 0.6);   // his long side, temple → behind the ear (the side the camera sees)
const strokeLo = (ph) => Math.asin(clamp((hairline(Math.abs(ph) / Math.PI) - 0.012) / 0.128, -1, 1)) - 0.06;
function strokeAt(t) {
  const n = Math.floor(t / STROKE), u = t / STROKE - n, ph0 = strokePhi(n), ph1 = strokePhi(n + 1), SPAN = 0.42;
  let ph, e, lift, tilt;
  if (u < 0.58) { const k = sio(u / 0.58); ph = ph0; e = strokeLo(ph0) + SPAN * k; lift = 0; tilt = 0.32 + 0.08 * k; }
  else if (u < 0.76) { const k = (u - 0.58) / 0.18; ph = ph0; e = strokeLo(ph0) + SPAN + 0.08 * k; lift = 0.01 * k * k; tilt = 0.4 + 0.38 * sio(k); }
  else { const k = sio((u - 0.76) / 0.24); ph = lerp(ph0, ph1, k); e = lerp(strokeLo(ph0) + SPAN + 0.08, strokeLo(ph1), k); lift = lerp(0.01, 0, k) + 0.008 * Math.sin(Math.PI * k); tilt = lerp(0.78, 0.32, k); }
  const R = [SKR[0] + 0.016, SKR[1] + 0.016, SKR[2] + 0.016], ce = Math.cos(e), se = Math.sin(e), cp = Math.cos(ph), sp = Math.sin(ph);
  const lp = V(sp * ce * R[0], HC + se * R[1], cp * ce * R[2]);
  const ln = V(sp * ce / R[0], se / R[1], cp * ce / R[2]).normalize(), lu = V(-sp * se * R[0], ce * R[1], -cp * se * R[2]).normalize();
  const q = SEN.head.getWorldQuaternion(new THREE.Quaternion());
  return { p: SEN.head.localToWorld(lp), n: ln.applyQuaternion(q), up: lu.applyQuaternion(q), lift, tilt, on: lift < 0.002 };
}
// the trimmer posed by a stroke: the teeth on the hair (+ lift), the body tilted off the head by `tilt`; returns the grip (world)
// and the trimmer's back direction (the palm faces against it)
function setClipper(st) {
  const ca = Math.cos(st.tilt), sa = Math.sin(st.tilt);
  const y = st.up.clone().multiplyScalar(ca).sub(st.n.clone().multiplyScalar(sa)), nb = st.n.clone().multiplyScalar(ca).add(st.up.clone().multiplyScalar(sa));
  const x = y.clone().cross(nb).normalize();
  clipper.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, nb));
  const C = st.p.clone().add(st.n.clone().multiplyScalar(0.002 + st.lift));
  clipper.position.copy(C).sub(TIP.clone().applyQuaternion(clipper.quaternion));
  clipper.visible = true;
  return { grip: clipper.position.clone().add(y.clone().multiplyScalar(-0.022)), nb, y, x };
}
/* robbers */
function showRobber(R, vis) { const P = R.P; P.root.visible = vis; R.dryer.visible = vis;
  [P.arms, P.legs].forEach((L) => L.forEach((a) => Object.values(a).forEach((q) => { if (q && q.isObject3D) q.visible = vis; }))); }
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const lerpA = (a, b, p) => a + wrapA(b - a) * p;
function robberAt(R, t) {
  if (t >= c.fightCut) return;   // v19: fightAt poses the four
  const o = R.o, i = R.i, m = c.masks[i], P = R.P;
  R.cut.visible = true;
  // ---- the run in: from the street through the kicked-in door to their marks (feet alternate), then a stance ----
  const t0 = c.slam + 0.03 + i * 0.07, t1 = c.marks + i * 0.06;
  const SX = [-0.05, -0.3, 0.3, 0.1][i], SZ = -2.45 - 0.22 * i;
  const k = eo(seg(t, t0, t1)), run = 1 - seg(t, t1 - 0.18, t1);
  const vis = t >= t0 - 0.02; showRobber(R, vis);
  if (!vis) { R.hold.hand.visible = R.phone.g.visible = false; R.mask.blob.visible = false; return; }
  // Haris steps in to Kenan on "Nećemo" (to shove the cash away)
  const stepH = i === 0 ? sio(seg(t, c.type2 - 0.1, c.type2 + 0.25)) * 0.24 : 0;
  const fy0 = fwd(o.yaw);
  let x = lerp(SX, o.x, k) + fy0.x * stepH, z = lerp(SZ, o.z, k) + fy0.z * stepH;
  const handsUp = 0;   // v5: no siren, no hands up
  // v6: THE HUDDLE: Haris stays on his spot (his phone out); the other three step in round him, turn to his phone and lean in,
  // heads over his shoulders (Emir at his left shoulder, Tarik at his right, Dino behind, up on his toes)
  /* v11 (owner, Round 11 item 4): no huddle round Haris's phone. On „Pa… pa aplikacija…" HARIS steps in to Senad's right shoulder
     (SENHUD) and leans over his phone; the other three stay on their marks and lean in, dryers still on him; everyone turns to him */
  const cw0 = c.crowd, cw1 = cw0 + 0.6, cw = 0;   // v11 QA: Haris's walk-in crossed Senad's knees and the camera: all four lean in from their marks instead
  if (i === 0) { x = lerp(x, SENHUD.x, cw); z = lerp(z, SENHUD.z, cw); }
  const gunOn = t >= c.gunsUp && t < c.backCut;   // v12: on the gun marks (hard cuts both ways)
  if (gunOn) { const G = t >= c.senad2 ? GUNMK2 : GUNMK; x = G[i].x; z = G[i].z; }
  const runYaw = Math.atan2(o.x - SX, o.z - SZ), yaw0 = lerpA(runYaw, o.yaw, sio(seg(t, t1 - 0.35, t1)));
  // v13 (owner, Round 13 items 1 + 6): one after another (Dino → Tarik → Emir → Haris, gunSnaps), each landing on its cocking sound
  const aimG = eo(seg(t, c.gunSnaps[i] - 0.1, c.gunSnaps[i] + 0.02)) * (1 - sio(seg(t, c.backCut, c.backCut + 0.6)));   // the dryers snap onto Senad and stay on him to the cut
  R.cord = R.cord || R.dryer.children.find((q) => q.geometry && q.geometry.type === "TubeGeometry");
  if (R.cord) R.cord.visible = !(t >= c.gunsUp - 0.05 && t < c.backCut);   // v11: the cords hide while the dryers are on Senad (they swung across his chest)
  const lookIn = sio(seg(t, c.senad2, c.senad2 + 0.5)) * (t < c.backCut ? 1 : 0);   // leaning in to his phone
  const yaw = gunOn ? yawTo(x, z, SEN_FACE0) : i === 0 ? lerpA(lerpA(yaw0, yawTo(x, z, SEN_FACE0), 0.55 * aimG), yawTo(x, z, SENHUD.ph), cw) : lerpA(yaw0, yawTo(x, z, SEN_FACE0), 0.6 * aimG);
  const fy = fwd(yaw), ry = rightOf(yaw);
  const talkV = i === 0 ? talk(t, ["v01", "v02", "v03", "v05", "v07"]) : talk(t, ["v03"]) * 0.8;
  // v5: Haris, cold on v05 („Mjesec dana nas držiš na seen."): chin up a touch, brows down, no gesture
  const off = i === 0 ? sio(seg(t, T.lines.v05.start - 0.15, T.lines.v05.start + 0.2)) * (1 - sio(seg(t, T.lines.v05.end - 0.05, T.lines.v05.end + 0.35))) : 0;
  // v5: from Senad's cut they stare at him (heads round to the chair); v6: until the huddle (then down at Haris's phone)
  const stare = sio(seg(t, c.senadCut, c.senadCut + 0.3)) * (t < c.backCut ? 1 : 0), hyS = clamp(wrapA(yawTo(x, z, V(CH.x, 0, CH.z)) - yaw), -1.0, 1.0);
  /* v15 (owner, Round 15 item 3): on „…držiš na seenu" HARIS shoves his own phone at Kenan / the lens (his left hand, from the hoodie
     pocket below the frame, a fast thrust with a small overshoot), holds it there while his thumb flicks the chat down to the last
     message, until the cut to Kenan's gulp (it is gone with that cut) */
  const hasPhone = i === 0 && t >= c.dmCut - 0.12 && t < c.gulpCut;
  const phoneK = hasPhone ? 1 : 0;
  const angry = i === 0 ? sio(seg(t, T.lines.v07.start - 0.12, T.lines.v07.start + 0.1)) * (1 - sio(seg(t, T.lines.v07.end, T.lines.v07.end + 0.4))) : 0;
  // the peel: chin down as the hand reaches the crown, up as it pulls (no stiff arm: the elbow swings out and back)
  const a1 = sio(seg(t, m - 0.45, m - 0.17)), p = eio(seg(t, m - 0.17, m)), a3 = sio(seg(t, m + 0.06, m + 0.34));
  const chin = 0.14 * a1 * (1 - p) - 0.1 * p * (1 - a3);
  const face = { brow: lerp(lerp(lerp(-0.6, -0.95, off), -1, angry), 0.9, handsUp), open: Math.min(1, talkV * (1 + 0.4 * angry)), ly: 0, lx: 0 };   // no mouth on the siren (only on their own line)
  const B = standBase(x, z, yaw, { face, hp: chin - 0.04 * handsUp - 0.09 * off + 0.5 * phoneK + 0.34 * cw + 0.16 * lookIn + 0.06 * angry, lean: 0.03 + 0.1 * run - 0.05 * handsUp + 0.16 * cw + 0.1 * lookIn + 0.05 * angry, hy: hyS * stare, dy: i === 3 ? 0.025 * cw : 0 });
  const ph = (t - t0) * 15 + i * 1.3;
  B.feet = [B.f(-0.13, 0.05 + 0.07 * run * Math.max(0, Math.sin(ph)), 0.04 + 0.2 * run * Math.sin(ph)), B.f(0.13, 0.05 + 0.07 * run * Math.max(0, -Math.sin(ph)), -0.04 - 0.2 * run * Math.sin(ph))];
  if (stepH > 0 && stepH < 0.239) { const sp = seg(t, c.type2 - 0.1, c.type2 + 0.25); B.feet[1].add(V(0, Math.sin(Math.PI * clamp(sp * 2)) * 0.05, 0)); B.feet[0].add(V(0, Math.sin(Math.PI * clamp(sp * 2 - 1)) * 0.05, 0)); }
  B.pos[1] += 0.025 * run * Math.abs(Math.sin(ph));
  if (i && t > cw0 && t < cw1) { const wa = Math.sin(Math.PI * seg(t, cw0, cw1)), wp = (t - cw0) * 16 + i;   // short steps in
    B.feet = [B.f(-0.13, 0.05 + 0.05 * wa * Math.max(0, Math.sin(wp)), 0.04 + 0.08 * wa * Math.sin(wp)), B.f(0.13, 0.05 + 0.05 * wa * Math.max(0, -Math.sin(wp)), -0.04 - 0.08 * wa * Math.sin(wp))]; }
  apply(P, { ...B, hands: [V(x - 0.25, 1.0, z + 0.1), V(x + 0.25, 0.95, z)], poles: [V(-0.5, -1, -0.2), V(0.5, -1, -0.3)] });
  const sR = shW(P, 0), sL = shW(P, 1);
  const upR = sR.clone().add(ry.clone().multiplyScalar(0.12)).add(V(0, 0.3, 0)).add(fy.clone().multiplyScalar(0.08));
  const upL = sL.clone().add(ry.clone().multiplyScalar(-0.12)).add(V(0, 0.3, 0)).add(fy.clone().multiplyScalar(0.08));
  const restL = sL.clone().add(V(0, -0.5, 0)).add(fy.clone().multiplyScalar(0.1)).add(ry.clone().multiplyScalar(-0.04));
  // ---- right hand: the dryer, aimed at Kenan's head while they storm in and talk, then relaxed (pistol grip, nozzle down); up on the siren ----
  let hR = aimHand(P, KEN_EYE.clone().add(V(0, -0.05, 0)), 0.52);
  const relax = sio(seg(t, c.counterCut - 0.25, c.counterCut + 0.05));
  hR = vl(hR, sR.clone().add(V(0, -0.44, 0)).add(fy.clone().multiplyScalar(0.2)).add(ry.clone().multiplyScalar(0.05)), relax);
  hR = vl(hR, upR, handsUp);
  // v11: the guns: the dryer snaps onto Senad's face (pistol grip, the nozzle at him; the reach kept short of his head)
  // v12: the grip goes on the line from the shoulder to 10 cm under his face (the barrel sits 10.5 cm over the grip, so the barrel is level with his face), the nozzle ~25 cm short of it
  if (aimG > 0) { const S = shW(P, 0), F = SEN.head.localToWorld(V(0, HC - 0.02, 0.04)).add(V(0, AIM_DY[i] - 0.1, 0)); hR = vl(hR, aimHand(P, F, clamp(S.distanceTo(F) - 0.53, 0.22, 0.56)), aimG); }
  // ---- left hand: rest / the swat / the peel / Haris's open hand / up on the siren / the phone ----
  let hL = restL, modeL = "open", palmL = ry.clone(), poleL = ry.clone().multiplyScalar(-0.6).add(V(0, -1, -0.2));
  const crown = P.head.localToWorld(V(0.02, 0.28, 0.02)), over = P.head.localToWorld(V(0.2, 0.3, 0.1));   // up and out to his left side, so the bunched mask comes down beside the face
  const lowHold = sL.clone().add(V(0, -0.4, 0)).add(fy.clone().multiplyScalar(0.16)).add(ry.clone().multiplyScalar(0.06));
  if (t > m - 0.45 && t < c.dmCut) {
    hL = vl(vl(vl(restL, crown, a1), over, p), lowHold, a3); modeL = a1 > 0.6 && a3 < 0.5 ? "fist" : "open"; palmL = V(0, -1, 0);
    poleL = ry.clone().multiplyScalar(-1).add(V(0, -0.35 + 0.5 * a1 * (1 - a3), 0)).add(fy.clone().multiplyScalar(-0.25));   // elbow out to the side, up while pulling
  }
  if (i === 0) {   // Haris: the back of his left hand sweeps through Kenan's held-out cash
    const W = WAD0;
    const sw0 = sio(seg(t, c.shove - 0.3, c.shove - 0.04)), sw1 = sio(seg(t, c.shove - 0.04, c.shove + 0.16)), sw2 = sio(seg(t, c.shove + 0.25, c.shove + 0.7));
    const pre = W.clone().add(kr.clone().multiplyScalar(-0.12)), post = W.clone().add(kr.clone().multiplyScalar(0.28)).add(V(0, 0.06, 0));
    if (t > c.shove - 0.3 && t < c.shove + 0.7) { hL = vl(vl(vl(restL, pre, sw0), post, sw1), restL, sw2); modeL = "flat"; palmL = kr.clone().multiplyScalar(-1); poleL = ry.clone().multiplyScalar(-0.4).add(V(0, -1, 0)); }
  }
  if (handsUp > 0) { hL = vl(hL, upL, handsUp); if (handsUp > 0.5) { modeL = "open"; palmL = fy.clone().multiplyScalar(-1); } }
  // v12: during his POV the free (left) hands hang a little out and back, so no gloved hand dangles into the top of his view
  if (gunOn && t >= c.flowCam) hL = restL.clone().add(ry.clone().multiplyScalar(-0.14)).add(fy.clone().multiplyScalar(-0.14));
  setPeel(R, t < m - 0.17 ? 0 : p);
  setCollar(R.col, sio(seg(t, m - 0.05, m + 0.3)));   // v9: the collar settles from the mask's neck tube onto the bare neck once the tube has peeled past it
  R.cut.visible = t >= m - 0.17;   // v5: clipped to the peeled part (setPeel), so it can show from the first frame of the peel
  R.mask.blob.visible = p > 0.97 && t > m && t < c.dmCut;   // the bunched mask: pocketed off screen (during Kenan's DM)
  R.hold.hand.visible = R.phone.g.visible = hasPhone;
  P.arms[1].hand.visible = !hasPhone;
  if (hasPhone) {
    // v15: the shove: out of the hoodie pocket (low, below the frame) up to the lens (HAR_SH: from his left shoulder; the screen
    // faces HAR_SH.n), a back.out overshoot toward the lens; HAR_READ = the still show pose (the camera frames it)
    const sh = HAR_SH, show = sL.clone().add(fy.clone().multiplyScalar(sh.f)).add(V(0, sh.y, 0)).add(ry.clone().multiplyScalar(sh.r));
    const n = fy.clone().multiplyScalar(Math.cos(sh.a)).add(ry.clone().multiplyScalar(Math.sin(sh.a))).add(V(0, sh.tilt, 0)).normalize();
    const qShow = phonePoseQ(n, V(0, 1, 0).add(ry.clone().multiplyScalar(sh.roll)));
    HAR_READ.P.copy(show); HAR_READ.q.copy(qShow);
    const pocket = sL.clone().add(V(0, -0.5, 0)).add(fy.clone().multiplyScalar(0.14)).add(ry.clone().multiplyScalar(0.1));
    const qPk = phonePoseQ(fy.clone().add(V(0, 0.6, 0)), V(0, 1, 0));
    const k = seg(t, c.dmCut - 0.1, c.shoveUp), kk = k < 1 ? 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2 : 1;   // back.out: past the pose toward the lens, then back
    const pos = vl(pocket, show, Math.min(1, kk)).add(n.clone().multiplyScalar(Math.max(0, kk - 1) * 0.5));
    const tr2 = V(Math.sin(t * 23) * 0.0012, Math.sin(t * 19 + 1) * 0.001, 0);   // a hand is never quite still
    const H = holdAt(R.hold.hand, R.phone, pos.add(tr2.applyQuaternion(qShow)), qPk.clone().slerp(qShow, eo(clamp(k * 1.3))));
    hL = H.WR; modeL = "fist"; poleL = ry.clone().multiplyScalar(-0.7).add(V(0, -1, 0)).add(fy.clone().multiplyScalar(-0.2));
    // the thumb flicks the chat: down onto the glass, a fast slide up along the left edge, off again before „Seen"
    const touch = sio(seg(t, c.scrollA - 0.08, c.scrollA - 0.01)) * (1 - sio(seg(t, c.scrollA + 0.12, c.scrollA + 0.22)));
    const slide = eo(seg(t, c.scrollA - 0.01, c.scrollA + 0.13));
    const th = R.hold.hand.userData.thumb; th.rotation.set(0, 0.5 * touch, lerp(-0.12, 0.42, slide) * touch); th.position.z = THUMB0.z + 0.0035 * touch;
  }
  apply(P, { ...B, hands: [hR, hL], poles: [V(-0.5, -1, -0.2).applyAxisAngle(UP, yaw), poleL], palm: [ry.clone().multiplyScalar(-1), palmL], handMode: ["fist", modeL] });
  if (hasPhone) P.arms[1].hand.visible = false;
  placeDryer(R, 0);
  if (aimG > 0) {   // v12: held like a pistol: the handle straight down, the barrel level, the nozzle pointing AT his face
    const F = SEN.head.localToWorld(V(0, HC - 0.02 + AIM_DY[i], 0.04)), bc = R.dryer.position.clone().add(V(0, 0.105, 0));
    const zA = F.sub(bc).normalize(), xA = UP.clone().cross(zA).normalize(), yA = zA.clone().cross(xA);
    R.dryer.quaternion.slerp(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(xA, yA, zA)), aimG);
  }
  if (R.mask.blob.visible) R.mask.blob.position.copy(P.arms[1].hand.localToWorld(V(0, 0.07, -0.05)));
}
/* the phone hand solved backwards from the phone (kit.js makeFaceHold: phone = hand ∘ (PP, PQ), hand = basis(FA, eye) ∘ (−EXT, 0, ULN)):
   the phone is posed upright, screen to Kenan's eyes (no roll), and the hand + the forearm's end follow from it */
const HOLD_PQi = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), 0.66), HOLD_EXi = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.175, 0, 0.175, "XYZ")).invert();
const HOLD_PP = V(0.016, 0.1, 0.015 + PH_D / 2);
function phonePoseQ(n, upHint = V(0, 1, 0)) { const z = n.clone().normalize(), x = upHint.clone().cross(z).normalize(), y = z.clone().cross(x); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
function holdAt(hand, phone, pos, q) {   // v3: the glove lives in the phone's frame; the rig forearm ends at its cuff
  hand.position.copy(pos); hand.quaternion.copy(q); hand.updateMatrixWorld(true);
  phone.g.position.copy(pos); phone.g.quaternion.copy(q); phone.g.updateMatrixWorld(true);
  const WR = hand.localToWorld(HOLD_WR.clone()), FA = hand.localToWorld(V(-0.05, -0.1, PB - 0.034)).sub(WR).normalize();
  return { WR, FA };
}
/* v6: Haris's thumb on the booking flow: a thumb in the phone's frame (inside his glove hold, whose own fixed thumb is hidden):
   the ball of the thumb behind the left edge → the root beside the edge → knuckle → tip (2-bone IK, the knuckle arched off the
   glass). The tip goes to each real row at its tap (Screens.GEO, 390 × 844 pt: the card, „Nastavi", „Petak", „20:00",
   „Zakaži"), presses the glass (tip on the screen) and lifts between taps. A pure function of t. */
const PTM = 0.0716 / 412, scr = (px, py) => V((px - 195) * PTM, (422 - py) * PTM, 0);
/* v7 (orchestrator: „the thick grey thumb covering the time picker"): a slimmer gloved thumb in proportion (Ø ≈ 15 → 12 mm from the
   ball to the tip, a flattened pad), its ball in the palm behind the phone and its root on the left edge where the hold's own thumb
   sits (y −0.05), so it reaches the rows from the side; real-proportion bones (proximal 40 mm, distal 32 mm). The taps sit on the
   bottom edge of the picked row's band, beside the values (never on „Petak" / „20:00"), and it rests on the frame low on the left. */
/* v9: the thumb's root is low on the left edge (pt y 800, below the button row: the hand grips the phone low), so it reaches up
   over the empty left margin; it taps the buttons at their left end (their labels are centred) and the picker between its two
   columns, and the knuckle bows out past the left edge, so no read text (title, name, picked row, summary, labels) is under it. */
const TH_B0 = V(-0.028, -0.078, PB - 0.014), TH_R = V(-PE - 0.005, -0.0657, 0.001), TH_L1 = 0.04, TH_L2 = 0.032, TH_RT = 0.0061;
const TH_REST = scr(-22, 430);   // resting stretched along the left edge, over the frame (never across the screen; no hooked knuckle)
const thumbG = new THREE.Group(); SEN_HOLD.add(thumbG);   // v11: the tapping thumb is Senad's (his left hand books the four)
const unitCyl = (taper) => new THREE.CylinderGeometry(taper, 1, 1, 12, 1, true);
/* v9 (orchestrator QA on v8: „still a glossy dark capsule"): a GLOVED thumb in the robbers' matte glove (their rig gloves' colour and
   roughness; the whole hold hand that grips Haris's phone gets it too, so thumb and fingers are one glove), tapering from the ball
   of the thumb (thick, round the phone's left edge into the palm) to a flattened pad, and its knuckle bends off the glass toward the
   bottom of the phone, so the bend reads from the camera over his shoulder (v8 bent it straight at the lens, so it read as a stick). */
const gloveTM = new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.85, metalness: 0 });
HARIS.hold.hand.traverse((q) => { if (q.isMesh) q.material = gloveTM; });
const senSkinTM = new THREE.MeshStandardMaterial({ color: 0xd6a07c, roughness: 0.62 });   // v11: Senad's bare skin (the hold hand's)
const thS = [mesh(unitCyl(0.74), senSkinTM, thumbG, 0, 0, 0, false), mesh(unitCyl(0.88), senSkinTM, thumbG, 0, 0, 0, false), mesh(unitCyl(0.86), senSkinTM, thumbG, 0, 0, 0, false)];
const TH_RAD = [0.0104, 0.0076, 0.0066, TH_RT];   // v11: a touch slimmer in bare skin (Senad's thumb; v9 gloved: 11.8 · 8.6 · 7.4)   // v9: ball · root · knuckle · tip (v8: 7.7 · 7.1 · 6.6 · 6.1 mm, no taper)
const thJ = TH_RAD.map((r) => mesh(new THREE.SphereGeometry(r, 16, 12), senSkinTM, thumbG, 0, 0, 0, false));
thJ[3].scale.set(1, 1.18, 0.78);   // the pad: a touch long and flat, not a ball
function bonePlace(m, a, b, r) { m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize()); m.scale.set(r, a.distanceTo(b), r); }
// v9: kit ik() clamps the reach to ≥ 5 cm (so a tap near the thumb's root landed 3 cm past it, on the button's label); the thumb
// curls instead: reach down to 1.2 cm, the knuckle rising off the glass toward the pole
function thumbIK(S, Tg, a, b, pole) {
  const d = Tg.clone().sub(S); let L = d.length(); const dir = d.normalize(); L = clamp(L, 0.012, a + b - 0.002);
  const x = (a * a - b * b + L * L) / (2 * L), h = Math.sqrt(Math.max(0, a * a - x * x));
  const pp = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  return { E: S.clone().add(dir.clone().multiplyScalar(x)).add(pp.multiplyScalar(h)), T: S.clone().add(dir.clone().multiplyScalar(L)) };
}
function senThumb(t) {   // v11: was harisThumb (the same taps, on Senad's phone)
  SEN_HOLD.userData.thumb.visible = false;
  // v7: „Petak" / „20:00" taps on the band's lower edge beside the values (v6: 70,452 / 232,456 sat on the words)
  /* v13 (owner, Round 13 item 5): no Petak tap; the one time tap lands on „20:00" while it is still one row above the centre (the drum
     comes in on 20:30), just left of the label, then the drum rolls it down to the centre */
  const TAPS = [[c.fTapK, 150, 478], [c.fTapN, 62, 786], [c.fTapT, 172, 392], [c.fTapZ, 62, 786]];   // v9: card (portrait) · Nastavi (left end) · Petak (v10: 152,446 → 161,470: level with „23. oktobar" and right of it, so the shaft clears „23. oktobar" and „Subota") · 20:00 (between the columns) · Zakaži (left end)
  const HOV = PF + 0.019, ON = PF + TH_RT + 0.0006;
  // where the tip is between taps: rest → tap 0 → … → tap 4 → rest; a press dips onto the glass ±0.07 s round each tap
  const pts = [[c.flowIn, TH_REST]].concat(TAPS.map(([tt, x, y]) => [tt, scr(x, y)]), [[c.fTapZ + 0.4, TH_REST]]);
  let tip = TH_REST.clone(), arc = 0;
  for (let j = 0; j < pts.length - 1; j++) { const [ta, A] = pts[j], [tb, Bp] = pts[j + 1];
    if (t >= ta && t < tb) { const m0 = ta + 0.07, m1 = Math.max(m0 + 0.05, tb - 0.1), k = eio(seg(t, m0, m1)); tip = vl(A, Bp, k); arc = Math.sin(Math.PI * k);
      if (Math.min(A.y, Bp.y) < -0.06) tip.x -= 0.018 * arc; }   // v9: to / from a button the tip swings out over the left margin (never across the summary)
    else if (t >= tb && j === pts.length - 2) tip = Bp.clone(); }
  let press = 0; TAPS.forEach(([tt]) => { const u = (t - tt + 0.07) / 0.14; if (u > 0 && u < 1) press = Math.max(press, Math.sin(Math.PI * u)); });
  const nearRest = clamp(Math.hypot(tip.x - TH_REST.x, tip.y - TH_REST.y) / 0.015);   // lies on the frame at rest
  tip.z = lerp(lerp(PF + TH_RT, HOV, nearRest) + 0.008 * arc, ON, press);
  const pole = V(-0.6, -0.2, 0.78).normalize(), r = thumbIK(TH_R, tip, TH_L1, TH_L2, pole);   // v9: the knuckle bows out past the left edge and up off the glass
  bonePlace(thS[0], TH_B0, TH_R, TH_RAD[0]); bonePlace(thS[1], TH_R, r.E, TH_RAD[1]); bonePlace(thS[2], r.E, r.T, TH_RAD[2]);
  [TH_B0, TH_R, r.E, r.T].forEach((p, j) => thJ[j].position.copy(p));
  thJ[3].quaternion.setFromUnitVectors(UP, r.T.clone().sub(r.E).normalize());   // the pad lies along the last bone
}

// the wad in Kenan's left hand (world), and the notes after the shove
function wadPos() { return KEN.arms[1].hand.localToWorld(V(0, 0.07, 0.03)); }
let WAD0 = null;   // where the wad is the moment Haris hits it (precomputed once, below: kenanAt is a pure function of t)
function notesAt(t) {
  const out = t >= c.type1 + 0.45, flying = t >= c.shove;
  notes.forEach((n, j) => {
    n.visible = out;   // v4: they stay on the floor to the end (the hook framing comes back for the button)
    if (!n.visible) return;
    if (!flying) { const h = KEN.arms[1].hand; n.position.copy(h.localToWorld(V(0, 0.075, 0.028 + j * 0.0028))); n.quaternion.copy(h.getWorldQuaternion(tmpQ)).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, (j - 3) * 0.05))); return; }
    // flight: thrown along Kenan's right (the swat), fluttering down to the floor (pure function of time since the shove)
    const s = t - c.shove, P0 = WAD0;
    const v = kr.clone().multiplyScalar(1.2 + 0.25 * Math.sin(j * 2.1)).add(kf.clone().multiplyScalar(0.35 * Math.cos(j * 1.7))).add(V(0, 0.9 + 0.3 * Math.sin(j * 1.3), 0));
    const drag = (1 - Math.exp(-2.2 * s)) / 2.2, fall = 0.5 * 3.2 * s * s;
    const y = P0.y + v.y * drag - fall, land = y <= 0.004 + j * 0.0008;
    const sl = land ? (() => { let lo = 0, hi = s; for (let it = 0; it < 24; it++) { const mm = (lo + hi) / 2; const yy = P0.y + v.y * (1 - Math.exp(-2.2 * mm)) / 2.2 - 1.6 * mm * mm; if (yy > 0.004 + j * 0.0008) lo = mm; else hi = mm; } return lo; })() : s;
    const dr = (1 - Math.exp(-2.2 * sl)) / 2.2;
    n.position.set(P0.x + v.x * dr + 0.04 * Math.sin(sl * 9 + j), land ? 0.004 + j * 0.0008 : y, P0.z + v.z * dr + 0.04 * Math.cos(sl * 8 + j));
    n.rotation.set(land ? 0 : sl * (4 + j), j * 0.9 + sl * 3, land ? 0 : Math.sin(sl * 7 + j) * 0.8);
  });
}

const KEN_READ = { P: V(0, 0, 0), q: new THREE.Quaternion() };
/* v15: Haris's phone at the lens: [f forward, y up, r right] from his LEFT shoulder (m), a: the screen turned toward his right by a
   rad, tilt: up, roll: about the screen normal (the up hint leans to his right) */
const HAR_SH = { f: 0.44, y: 0.1, r: 0.16, a: 0.18, tilt: 0.06, roll: 0.0 };
const HAR_READ = { P: V(0, 0, 0), q: new THREE.Quaternion() };
function kenanAt(t) {
  if (t >= c.fightCut) return;   // v19: fightAt poses him
  const startle = eio(seg(t, c.slam + 0.04, c.slam + 0.32));
  // v4: the button: he turns back to Senad and cuts again (the clipper strokes resume on the hook framing)
  const back = t >= c.backCut ? 1 : 0;   // v11: Senad books until the cut to the wide; Kenan is cutting again from that cut (behind the CTA glass)
  const yaw = lerp(lerp(KYAW0, KYAW1, startle), KYAW0, back);
  // v4: the shock (v04): arms open, palms up, brows up; the DM: the phone out of the apron pocket (left hand) up to his eyes
  // v5: the gasp (no words): brows up, the mouth snaps open round, the arms fly open, the clipper slips out of the right hand
  const gasp = sio(seg(t, c.gasp - 0.08, c.gasp + 0.1)) * (1 - sio(seg(t, c.gasp + 0.45, c.gasp + 0.9)));
  const shock = sio(seg(t, c.gasp - 0.1, c.gasp + 0.2)) * (1 - sio(seg(t, c.dmCut - 0.6, c.dmCut - 0.15)));
  /* v15 (owner, Round 15 item 3): Kenan no longer looks at his own phone (Haris shoves HIS at him); after the „Seen" the cut to
     Kenan's guilty face: a GULP (c.gulp): the chin tucks, the Adam's apple moment is a head bob down and back up, brows up and
     knitted, the mouth pressed shut, the eyes darting down; a bead of sweat at his temple */
  const grab = 0, hasPh = false;
  const gl = (t > c.gulpCut - 0.3 && t < c.senadCut + 0.3) ? 1 : 0, gb = Math.sin(Math.PI * seg(t, c.gulp - 0.12, c.gulp + 0.22)) * gl;   // the swallow bob
  const guilty = sio(seg(t, c.gulpCut - 0.3, c.gulpCut)) * (1 - sio(seg(t, c.senadCut, c.senadCut + 0.3)));
  const flinch = 0;
  const crouch = sio(seg(t, c.pickup, c.pickup + 0.35)) * (1 - sio(seg(t, c.pickup + 0.45, c.pickup + 0.8)));   // v5: down for the clipper
  const face = { brow: back > 0.5 ? -0.2 : Math.max(0.6 * startle, shock, 0.7 * grab, flinch, 0.1, 0.9 * guilty) * (startle > 0 ? 1 : 0) + (startle > 0 ? 0 : -0.2),
    open: Math.max(gasp * 0.9, 0) * (1 - guilty), round: gasp, ly: startle > 0 && back < 0.5 ? (grab > 0.3 && flinch < 0.5 ? -0.6 : lerp(0, -0.45, guilty)) : -0.7, lx: lerp(0, 0.35, guilty) * (1 - gb), blink: 0.7 * gb, browIn: guilty, smile: -0.45 * guilty };
  const B = standBase(KEN0.x, KEN0.z, yaw, { face, hp: (startle > 0 && back < 0.5 ? 0.06 + 0.22 * grab * (1 - flinch) - 0.12 * gasp + 0.06 * guilty + 0.2 * gb : 0.32) + 0.3 * crouch, lean: (startle > 0 && back < 0.5 ? 0.04 + 0.02 * gb : 0.12) + 0.55 * crouch, hy: -0.08 * guilty, dy: -0.3 * crouch - 0.025 * gb });
  apply(KEN, { ...B, hands: [V(KEN0.x, 1.0, KEN0.z + 0.2), V(KEN0.x, 1.0, KEN0.z - 0.2)] });
  const f = fwd(yaw), r = rightOf(yaw), sR = shW(KEN, 0), sL = shW(KEN, 1);
  // before the slam (and again after the button): cutting Senad's long side (clipper strokes), the free hand resting on his head
  // v6: real strokes (strokeAt): the right hand wraps the trimmer's grip (the wrist just behind it, along the forearm), the free hand
  // flat on the crown, steadying his head
  // the trimmer lies ACROSS the palm (its axis along the knuckles), the palm on its back, the fingers wrapped round it: so the
  // forearm runs along the trimmer's x (toward Kenan's elbow) and the wrist sits 4.5 cm back from the grip
  const st = strokeAt(t), CL = setClipper(st), ax = CL.x.clone().multiplyScalar(CL.x.dot(CL.grip.clone().sub(sR)) > 0 ? 1 : -1);
  const cutHandR = CL.grip.clone().add(CL.nb.clone().multiplyScalar(0.024)).sub(ax.multiplyScalar(0.046)), cutHandL = SEN.head.localToWorld(V(0.035, HC + 0.125, -0.015));
  const upR = sR.clone().add(r.clone().multiplyScalar(0.06)).add(V(0, -0.05, 0)).add(f.clone().multiplyScalar(0.28));
  const upL = sL.clone().add(r.clone().multiplyScalar(-0.06)).add(V(0, -0.05, 0)).add(f.clone().multiplyScalar(0.28));
  let hR = vl(cutHandR, upR, startle), hL = vl(cutHandL, upL, startle);
  // the wad: out of the apron pocket, held out to Haris; gone on the shove (the hand flinches back up)
  const pocket = sL.clone().add(V(0, -0.46, 0)).add(f.clone().multiplyScalar(0.16)).add(r.clone().multiplyScalar(0.1));
  const offer = sL.clone().add(f.clone().multiplyScalar(0.34)).add(V(0, -0.2, 0)).add(r.clone().multiplyScalar(0.14));
  const pk = sio(seg(t, c.type1 + 0.2, c.type1 + 0.45)), of = sio(seg(t, c.type1 + 0.5, c.type1 + 0.85)), bk = sio(seg(t, c.shove + 0.05, c.shove + 0.4));
  hL = vl(vl(vl(hL, pocket, pk), offer, of), upL, bk);
  const calm = sio(seg(t, c.crewCut - 0.2, c.crewCut)), sideR = sR.clone().add(V(0, -0.52, 0)).add(f.clone().multiplyScalar(0.08)), sideL = sL.clone().add(V(0, -0.52, 0)).add(f.clone().multiplyScalar(0.08));
  hR = vl(hR, sideR, calm); hL = vl(hL, sideL, calm);
  // the shock: both arms open, forearms out, palms up („Pa što mi se niste javili?!"), the clipper still in the right
  // v5: the gasp: both hands jump up in front of his chest (the clipper slips out of the right one, in frame)
  const opR = sR.clone().add(f.clone().multiplyScalar(0.3)).add(V(0, -0.16, 0)).add(r.clone().multiplyScalar(-0.03));
  const opL = sL.clone().add(f.clone().multiplyScalar(0.3)).add(V(0, -0.16, 0)).add(r.clone().multiplyScalar(0.03));
  hR = vl(hR, opR, shock); hL = vl(hL, opL, shock);
  // the phone: from the apron pocket up in front of his chest, the screen to his eyes (the camera comes to it; it never turns to us)
  const eye = KEN.head.localToWorld(V(0, HC + 0.01, 0.08)), sM = sR.clone().add(sL).multiplyScalar(0.5);
  const readPos = sM.clone().add(f.clone().multiplyScalar(0.3)).add(V(0, -0.25, 0)).add(r.clone().multiplyScalar(-0.04));
  const flPos = sL.clone().add(V(0, 0.28, 0)).add(r.clone().multiplyScalar(-0.1)).add(f.clone().multiplyScalar(0.1));
  const qRead = phonePoseQ(eye.clone().sub(readPos), V(0, 1, 0)), qPk = phonePoseQ(r.clone().negate(), V(0, -1, 0).add(f.clone().multiplyScalar(0.3))), qFl = phonePoseQ(f, V(0, 1, 0));
  KEN_HOLD.visible = KEN_PH.g.visible = hasPh;
  KEN_READ.P.copy(readPos); KEN_READ.q.copy(qRead);   // the camera frames the read pose (not the phone on its way up)
  let palmL = startle > 0.5 ? V(0, 1, 0).add(r.clone().multiplyScalar(-0.3)) : V(0, -1, 0), modeL = pk > 0.5 && t < c.shove ? "grip" : "open";
  if (shock > 0.4) palmL = V(0, 1, 0);
  if (hasPh) {
    /* v13 (owner, Round 13 item 8): the phone BUZZES in his hand with every banner (a short decaying vibration, 3 mm / 1.5°), hardest
       on „Dolazimo." (the camera rides the still read pose, so the phone shakes in the frame) */
    const bz = 0;
    const bzP = V(Math.sin(t * 173) * 0.003, Math.sin(t * 151 + 1.3) * 0.002, 0).multiplyScalar(bz), bzQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.sin(t * 163 + 0.4) * 0.026 * bz));
    const H = holdAt(KEN_HOLD, KEN_PH, vl(vl(pocket, readPos, grab), flPos, flinch).add(bzP), qPk.clone().slerp(qRead, grab).slerp(qFl, flinch).multiply(bzQ));
    hL = H.WR; modeL = "fist";
    hR = vl(hR, upR, flinch);
  } else hR = vl(hR, upR, flinch);
  // v5: the clipper on the floor: his right hand goes down for it (crouch), then up and back to cutting
  if (crouch > 0) hR = vl(hR, CLIPF.p.clone().add(V(0, 0.06, 0)).add(f.clone().multiplyScalar(-0.03)), crouch);
  // the button: back to cutting (the clipper on Senad's long side again, the free hand back on his head)
  hR = vl(hR, cutHandR, back); hL = vl(hL, cutHandL, back);
  const cutting = startle < 0.5 || back > 0.98;
  const kpose = { ...B, poles: [r.clone().multiplyScalar(0.45).add(V(0, -1, -0.3)), r.clone().multiplyScalar(-0.45).add(V(0, -1, -0.3))],
    palm: [!cutting ? (shock > 0.4 ? V(0, 1, 0) : f.clone()) : CL.nb.clone().negate(), cutting ? V(0, -1, 0) : palmL], handMode: ["fist", cutting ? "open" : modeL] };
  apply(KEN, { ...kpose, hands: [hR, hL] });
  if (cutting) {   // v6: the palm ON the trimmer: put the wrist back along the forearm the IK actually gave (two passes settle it)
    for (let it = 0; it < 2; it++) { const d = KEN.arms[0].dir.clone(); hR = CL.grip.clone().add(CL.nb.clone().multiplyScalar(0.024)).sub(d.multiplyScalar(0.044)); apply(KEN, { ...kpose, hands: [hR, hL] }); }
  }
  KEN.arms[1].hand.visible = !hasPh;
  SWEAT.visible = guilty > 0.01 && t < c.senadCut;
  if (SWEAT.visible) { const k = sio(seg(t, c.gulpCut - 0.1, c.senadCut)); SWEAT.position.set(SW_SIDE * (0.074 + 0.006 * k), HC + 0.052 - 0.03 * k, 0.067 - 0.002 * k); }
  const inHand = t < c.drop || t >= c.pickup + 0.35;
  if (!cutting && inHand) { const h = KEN.arms[0].hand; clipper.position.copy(h.localToWorld(V(0, 0.06, 0.03))); clipper.quaternion.copy(h.getWorldQuaternion(tmpQ)); }
  if (!inHand && CLIPF.p0) clipperFall(t);
}
/* v5: the clipper falls out of his hand at c.drop (from where his hand is: CLIPF.p0, precomputed), tumbles, hits the tiles at
   c.clatter (the sound), a small bounce, and lies there until he picks it up (a pure function of t) */
const CLIPF = { p0: null, q0: null, p: V(0, 0.02, 0) };
function clipperFall(t) {
  const s = t - c.drop, T0 = c.clatter - c.drop, P0 = CLIPF.p0, drift = kf.clone().multiplyScalar(0.18).add(kr.clone().multiplyScalar(0.06));
  const rest = CLIPF.p, qRest = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0.7, 0));
  if (s < T0) { const k = s / T0; clipper.position.copy(P0).add(drift.clone().multiplyScalar(s)); clipper.position.y = lerp(P0.y, rest.y, k * k);
    clipper.quaternion.copy(CLIPF.q0).slerp(qRest, k).multiply(new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), 2.6 * k * (1 - k))); }
  else { const b = s - T0; clipper.position.copy(rest); clipper.position.y += Math.max(0, Math.sin(Math.PI * b / 0.16)) * 0.035 * (b < 0.16 ? 1 : 0); clipper.quaternion.copy(qRest); }
  clipper.visible = true;
}
/* v6 (owner: „Senad doesn't look or sound scared at all: he must be scared (face, body, voice)"): from his cut he is TERRIFIED:
   hunched (leaning in, the head sunk into the shoulders), shaking (two fast sines on the head, the torso and both hands), eyes
   wide with small pupils looking up at the four, brows up, the mouth half open. His LEFT hand half up in surrender (palm out,
   by his shoulder); during the line the RIGHT hand brings the phone out from under the cape and holds it out to them, shaking.
   He swivels back while Kenan picks the clipper up. SEN_SHOW = the phone's pose without the tremor (the camera frames it). */
const SEN_SHOW = { P: V(0, 0, 0), q: new THREE.Quaternion() };
const SEN_READ = { P: V(0, 0, 0), q: new THREE.Quaternion() }, SEN_RD = { f: 0.28, y: 0.08, r: -0.05 };
const SEN_SH = { f: 0.4, y: 0.3, r: -0.02, turn: 0.4, tilt: -0.05 };   // v12: the phone shown to the four (shoulder-mid + forward / up / right; screen turned toward his right by `turn` rad)   // v11: his phone at reading distance (shoulder-mid + forward / down / right)
/* v13: the phone arm's show pose (Round 13 item 2): u = the upper arm [forward, down, out], d = the forearm [forward, up, in] (both
   normalised), cam = the point the screen turns to [f, r, y] in the chair frame (≈ the „aplikacija" camera, in front of him among
   the four), flex = the most wrist extension allowed to get the screen there (rad) */
const SEN_ARM = { u: [0.55, 0.75, 0.42], d: [0.5, 0.86, 0.12], cam: [1.4, 0.15, 1.72], flex: 0.3 };
const HOLD_CUFF = V(-0.05, -0.1, 0);   // (z set below: PB − 0.034) a point inside the hold hand's cuff, phone-local
function forearmQ(a, nT, flex) {   // phone orientation: its cuff axis (cuff → wrist, phone-local) along a (wrist → elbow), rolled about a so the screen faces nT, then up to `flex` rad of wrist bend toward nT
  const cL = HOLD_WR.clone().sub(V(HOLD_CUFF.x, HOLD_CUFF.y, PB - 0.034)).normalize(), ax = a.clone().normalize();
  const q0 = new THREE.Quaternion().setFromUnitVectors(cL, ax), n0 = V(0, 0, 1).applyQuaternion(q0), nt = nT.clone().normalize();
  const p0 = n0.clone().sub(ax.clone().multiplyScalar(n0.dot(ax))), p1 = nt.clone().sub(ax.clone().multiplyScalar(nt.dot(ax)));
  const th = Math.atan2(ax.dot(p0.clone().cross(p1)), p0.dot(p1));
  const q = new THREE.Quaternion().setFromAxisAngle(ax, th).multiply(q0), n1 = V(0, 0, 1).applyQuaternion(q);
  const bAx = n1.clone().cross(nt), ang = Math.min(flex, Math.acos(clamp(n1.dot(nt), -1, 1)));
  if (bAx.length() > 1e-6 && ang > 0) q.premultiply(new THREE.Quaternion().setFromAxisAngle(bAx.normalize(), ang));
  return q;
}
function senadAt(t) {
  const sw = eio(seg(t, c.swivel, c.swivel + 0.45)) * (t < c.backCut ? 1 : 0);   // v11: he stays round to the four through his booking; back for the cut (on the cut to the wide)
  // v19: the fight (from backCut): the chair faces the fight camera; he cowers in it, both hands up from the punch on, terrified
  const fight = t >= c.fightCut, fUp = fight ? sio(seg(t, c.punchHit - 0.02, c.punchHit + 0.2)) : 0;
  const yaw = fight ? SEN_FYAW : lerp(CH.yaw, SEN_YAW1, sw); CHAIR.rotation.y = yaw;
  const P0 = V(CH.x, CH.y, CH.z).add(V(Math.sin(yaw), 0, Math.cos(yaw)).multiplyScalar(-0.02));
  const f = (x, y, z) => V(x, y, z).applyAxisAngle(UP, yaw).add(V(CH.x, 0, CH.z));
  const fy = fwd(yaw), ry = rightOf(yaw);
  const up = sio(seg(t, c.slam + 0.1, c.slam + 0.38)) * (1 - sio(seg(t, c.dmCut, c.dmCut + 0.4)));   // the yelp on the slam: both hands up
  const scare = fight ? 1 : sio(seg(t, c.senadCut - 0.05, c.senadCut + 0.3)) * (t < c.backCut ? 1 : 0);
  /* v11 (owner, Round 11 item 4): „Ja… ja sam se zakazao…" with the LEFT hand half up (surr); on the guns both hands fly up
     (upG, shaking); on „Pa… pa aplikacija…" the right hand stays up in surrender (surrR) and the LEFT hand brings the phone out
     from under the cape up to his eyes, and his left thumb books the four (the flow) */
  const surr = sio(seg(t, c.senadCut + 0.1, c.senadCut + 0.45)) * (1 - sio(seg(t, c.gunsUp - 0.04, c.gunsUp + 0.08)));
  const upG = Math.max(sio(seg(t, c.gunsUp - 0.04, c.gunsUp + 0.12)) * (1 - sio(seg(t, c.senad2 - 0.02, c.senad2 + 0.35))), fUp);
  const surrR = sio(seg(t, c.senad2 - 0.02, c.senad2 + 0.35)) * (t < c.backCut ? 1 : 0);
  const phK = eio(seg(t, c.phonesOut, c.phonesOut + 0.5)), hasPh = t >= c.phonesOut - 0.02 && t < c.backCut;
  const shk = (k) => Math.sin(t * 41 + k) * 0.6 + Math.sin(t * 27.3 + 2.1 * k) * 0.4;   // the shake (deterministic)
  const tr = (k, a) => shk(k) * a * scare;
  const worry = Math.max(up, upG, scare), upA = Math.max(up, upG);
  SEN.head.position.y = 0.57 - 0.03 * scare;   // the head sinks into the shoulders
  // v8: his hands rest on the armrests under the cape (they come out at its sides, never through its front)
  /* v9 (orchestrator QA on v8: „two very long straight bare sticks, no elbow bend, poking up out of the cape"): a real „hands up":
     the upper arms out to the sides and a little up, elbows bent ≈ 95–100°, the forearms (blue sleeves) nearly upright, the wrists
     at his head-top height, palms to the front. The elbows lead out to the sides (the pole), so the cloth lifts at his sides and the
     chest panel with the logo stays flat. Surrender: the same with the left hand only. */
  const lap = [f(-0.25, 0.78, 0.1), f(0.25, 0.78, 0.1)], upH = [f(-0.27, 1.47, 0.12), f(0.27, 1.49, 0.12)];
  const surrH = f(0.25, 1.31, 0.36).add(V(tr(1, 0.006), tr(2, 0.007), tr(3, 0.005)));   // the left hand up, palm out, beside his head
  const surrHR = f(-0.32, 1.48, 0.06).add(V(tr(21, 0.006), tr(22, 0.007), tr(23, 0.005)));   // v11: the same with the right hand
  const upS = [upH[0].clone().add(V(tr(24, 0.008), tr(25, 0.009), 0)), upH[1].clone().add(V(tr(26, 0.008), tr(27, 0.009), 0))];   // v11: the hands up shake
  let hR = vl(vl(lap[0], upS[0], upA), surrHR, surrR), hL = vl(vl(lap[1], upS[1], upA), surrH, surr);
  const talkS = talk(t, ["v06", "v08"]);
  const face = { brow: lerp(-0.2, 1, worry), open: Math.max(lerp(0, 0.55, upA), talkS * 0.75, 0.16 * scare), round: Math.max(0.8 * upA, 0.35 * scare), lx: 0.5 * up, ly: 0.45 * scare, blink: lerp(0.45, 0, worry) };
  const pose = { pos: [P0.x + tr(4, 0.003), P0.y, P0.z + tr(5, 0.003)], yaw, lean: -0.05 + 0.17 * scare + tr(6, 0.012), side: tr(7, 0.012),
    hy: lerp(0.05, -0.2 + 0.05 * Math.sin(t * 0.9), up) * (1 - scare) + tr(8, 0.03), hp: lerp(0.18, -0.05, worry) + 0.04 * scare, hr: 0.04 * up + tr(9, 0.03),
    face, breath: 1, poles: [vl(f(-1, -1.4, 0.2).sub(V(CH.x, 0, CH.z)), f(-1, -0.35, -0.2).sub(V(CH.x, 0, CH.z)), Math.max(upA, surrR)), vl(f(1, -1.4, 0.2).sub(V(CH.x, 0, CH.z)), f(1, -0.35, -0.2).sub(V(CH.x, 0, CH.z)), hasPh ? 0 : Math.max(upA, surr))],
    palm: [fy.clone(), fy.clone()], handMode: ["open", "open"], feet: [f(-0.1, 0.16, 0.52), f(0.12, 0.16, 0.5)], kneePole: V(0, 0.6, 1).applyAxisAngle(UP, yaw) };
  apply(SEN, { ...pose, hands: [hR, hL] });
  SEN_HOLD.visible = SEN_PH.g.visible = hasPh;
  if (hasPh) {
    // v11: the phone in his LEFT hand (the hold hand's thumb is on the phone's left edge = a left hand), out from under the cape's
    // left side and up in front of his chest, the screen to his eyes, shaking a little; SEN_READ = the pose without the tremor
    // (the POV camera rides it)
    const sR = shW(SEN, 0), sL = shW(SEN, 1), sM = sR.clone().add(sL).multiplyScalar(0.5);
    const eye = SEN.head.localToWorld(V(0, HC + 0.01, 0.08));
    const inside = P0.clone().add(V(0, 0.2, 0)).add(fy.clone().multiplyScalar(0.1)).add(ry.clone().multiplyScalar(-0.25));   // under the cape's left side, by the armrest
    const read = sM.clone().add(fy.clone().multiplyScalar(SEN_RD.f)).add(V(0, SEN_RD.y, 0)).add(ry.clone().multiplyScalar(SEN_RD.r));
    const qV = phonePoseQ(fy, V(0, 1, 0)), qR = phonePoseQ(eye.clone().sub(read), V(0, 1, 0));
    SEN_READ.P.copy(read); SEN_READ.q.copy(qR);
    /* v12 (orchestrator QA on v11: the phone was hidden, the sleeve came out of the cape through a jagged rim): on „aplikacija" he
       holds the phone up at arm's length, its screen turned OUT to the four (Haris / Tarik), then turns it back to his eyes just
       before his POV (the read pose, unchanged, which the POV camera rides) */
    const show = sM.clone().add(fy.clone().multiplyScalar(SEN_SH.f)).add(V(0, SEN_SH.y, 0)).add(ry.clone().multiplyScalar(SEN_SH.r));
    const qS = phonePoseQ(fy.clone().multiplyScalar(Math.cos(SEN_SH.turn)).add(ry.clone().multiplyScalar(Math.sin(SEN_SH.turn))).add(V(0, SEN_SH.tilt, 0)), V(0, 1, 0));
    /* v13 (owner, Round 13 item 2: „the arm goes one way, the wrist fully the other"): the show pose is built from the ARM, not
       from the phone: upper arm forward/out/down from the shoulder (SEN_ARM.u), elbow bent ≈ 90°, forearm up and forward (SEN_ARM.d);
       the phone hangs off the wrist so the hold hand's cuff runs straight on along the forearm (forearmQ), rolled about the forearm
       so the screen faces the camera / the four, plus at most SEN_ARM.flex of wrist extension. The elbow pole follows the hand's
       cuff every frame (armPole), so the IK elbow sits where the forearm points: no twisted wrist. The turn back to his eyes is a
       roll ABOUT THE FOREARM (the wrist stays put), then a short pull in to the unchanged read pose the POV rides. */
    const A = SEN_ARM, out = ry.clone().negate();
    const E = sL.clone().add(fy.clone().multiplyScalar(A.u[0]).add(V(0, -A.u[1], 0)).add(out.clone().multiplyScalar(A.u[2])).normalize().multiplyScalar(SEN.L.ua));
    const dF = fy.clone().multiplyScalar(A.d[0]).add(V(0, A.d[1], 0)).add(ry.clone().multiplyScalar(A.d[2])).normalize();
    const W = E.clone().add(dF.clone().multiplyScalar(SEN.L.fa));
    const camP = V(CH.x, A.cam[2], CH.z).add(fy.clone().multiplyScalar(A.cam[0])).add(ry.clone().multiplyScalar(A.cam[1]));
    const qShowA = forearmQ(dF.clone().negate(), camP.clone().sub(W), A.flex), qEyeA = forearmQ(dF.clone().negate(), eye.clone().sub(W), A.flex);
    /* v14 (orchestrator QA on v13: the turn back read as a fumble, the phone edge-on in spread fingers): the turn is never seen.
       He holds the phone out to the four; the roll only STARTS in the last 0.1 s of the shot (the cut on the action), and the
       hard cut to his POV at flowCam lands on the read pose (roll and pull-in jump to 1 there, unseen) */
    const pov = t >= c.flowCam;
    const roll = pov ? 1 : eio(seg(t, c.flowCam - 0.1, c.flowCam + 0.25)), pullIn = pov ? 1 : 0;
    const qA = qShowA.clone().slerp(qEyeA, roll), posA = W.clone().sub(HOLD_WR.clone().applyQuaternion(qA));
    const shake = V(tr(11, 0.002), tr(12, 0.0025), tr(13, 0.002)), qT = new THREE.Quaternion().setFromEuler(new THREE.Euler(tr(14, 0.015), tr(15, 0.015), tr(16, 0.012)));
    const H = holdAt(SEN_HOLD, SEN_PH, vl(vl(inside, posA, phK), read, pullIn).add(shake), qV.clone().slerp(qA, phK).slerp(qR, pullIn).multiply(qT));
    hL = H.WR;
    senThumb(t);
    const armPole = H.WR.clone().add(H.FA.clone().multiplyScalar(-SEN.L.fa)).sub(sL);   // where the cuff says the elbow is (H.FA points from the wrist into the hand)
    const poles = [pose.poles[0], armPole];
    apply(SEN, { ...pose, poles, face: { ...face, lx: 0 }, hands: [hR, hL], handMode: ["open", "fist"], palm: [fy.clone(), fy.clone()] });
    SEN.arms[1].hand.visible = false;
  }
  // eyes wide, pupils small; brows a touch higher still
  SEN.eyes.forEach((e) => { const k = 1 + 0.2 * scare; e.w.scale.set(1.12 * k, k, 0.42); e.pu.scale.set(1 - 0.28 * scare, 1 - 0.28 * scare, 0.5); });
  SEN.brows.forEach((b) => (b.position.y += 0.006 * scare));
  /* v8: the arms are always there; the cloth (capeAt) covers them while they rest in his lap and slides back over them as they
     come down (v7 hid an arm under its 0.15 threshold: on the way down the hands, already over the cape, vanished in one frame) */
  [SEN.arms[0].ua, SEN.arms[0].fa, SEN.arms[0].hand].forEach((q) => (q.visible = true));
  [SEN.arms[1].ua, SEN.arms[1].fa].forEach((q) => (q.visible = true)); SEN.arms[1].hand.visible = !hasPh;
  if (hasPh && phK <= 0.25) { SEN_HOLD.visible = SEN_PH.g.visible = false; }   // still under the cape
  // v8: the cloth from this pose: an arm that is out leaves the cloth at its elbow (hands up) or its wrist (the phone, the half-raised hand)
  const phO = hasPh ? clamp((phK - 0.1) / 0.5) : 0, upO = clamp(upA), suO = clamp(surr), suR = clamp(surrR);
  capeAt([{ amt: Math.max(upO, suR), uEx: suR > upO ? CAPE_SURR_EX : CAPE_UP_EX, tip: null },
    { amt: Math.max(upO, suO, phO), uEx: phO > Math.max(upO, suO) ? CAPE_UP_EX : suO > upO ? CAPE_SURR_EX : CAPE_UP_EX, tip: hasPh ? SEN_PH.g.position.clone() : null }], (t >= c.gunsUp - 0.1 && t < c.backCut) || fight);
}
const CAPE_UP_EX = 0.7, CAPE_SURR_EX = 0.7;   // v9: a raised arm leaves the cloth 70 % down the upper arm, so the sleeve's elbow bend shows above the cape (v8: 1 = at the elbow; surrender 1.5)

/* ================= v19 THE FIGHT (owner, Round 19 item 2) =================
   After „Zakazano" the cut to the shop: Haris steps in and lands a big right hook on Kenan's jaw (punchHit; Kenan's head snaps back,
   he staggers; renderAt holds the world for 3 frames on the contact), then behind the CTA glass a boxing brawl to the brand close:
   Kenan vs Haris (+ Tarik tagging in), one exchange per Z.fight.pattern entry at c.brawl; Emir and Dino cheer with their dryers up,
   Senad cowers in the chair (senadAt). A pure function of t. The fighters stand on a line across the camera (the fight camera
   looks +z from the door): Kenan right, Haris left, Tarik behind Haris's shoulder; Haris's and Tarik's dryers lie on the tiles.
   Contact: the fist's knuckles stop ON the target (the head's surface, the guard glove), solved from the defender's posed head. */
const FT = { K: V(-1.05, 0, 1.2), H: V(-0.3, 0, 1.2), T: V(-0.5, 0, 1.8), E: V(0.26, 0, 1.98), D: V(-1.78, 0, 2.32) };
const SEN_FYAW = Math.PI;   // the chair faces the fight camera (−z)
const FDRY = { 0: { p: V(0.05, 0, 0.78), yaw: 0.7 }, 2: { p: V(-0.82, 0, 2.0), yaw: -0.5 } };   // the dropped dryers (robber index)
const FCLIP = { p: V(-1.42, 0.02, 1.72), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 2.1, 0)) };   // Kenan's trimmer, dropped
const FEV = [{ h: c.punchHit, a: "H", d: "K", hand: "R", kind: "hook", res: "hit", big: true }];
(c.brawl || []).forEach((h, j) => { const [a, d, hand, kind, res] = Z.fight.pattern[j % Z.fight.pattern.length]; FEV.push({ h, a, d, hand, kind, res }); });
const FIG = { K: () => KEN, H: () => HARIS.P, T: () => robbers[2].P };
const bump = (t, a, b, c_, d) => sio(seg(t, a, b)) * (1 - sio(seg(t, c_, d)));
/* v20 (owner, Round 20: the brawl's fists teleported): the tails end at exactly 0 (a smooth fade over 0.9–1.4 s), so the cut-off of
   fighterState's event window (e.h + 1.6) no longer drops the last few cm of a stagger in one frame */
const tailOut = (s) => 1 - sio(seg(s, 0.9, 1.4));
// v20: the brawl's snaps rise over 0.1 s (3 frames; v19 0.06 = 2 frames moved the whole upper body ≈ 9 cm in one frame); the opening haymaker keeps 0.06
const snapEnv = (s, r = 0.06) => (s < 0 ? 0 : s < r ? sio(s / r) : Math.exp(-(s - r) * 4.2) * tailOut(s));     // the head: fast out, slow back
const pushEnv = (s) => (s < 0 ? 0 : s < 0.16 ? sio(s / 0.16) : Math.exp(-(s - 0.16) * 2.0) * tailOut(s));     // the body: a stagger step back
/* the attacker's phases: a1 guard → chamber (the wind-up), a2 → contact, a3 back to the guard; t0..t1 = the whole move.
   v20 (owner, Round 20): the brawl's extension took 0.09 s with an ease-OUT (eo: full speed on its first frame), so 75 % of the
   ≈ 50 cm path went in ONE frame at 30 fps, after a dead stop in the chamber: the fist jumped from the chamber to the face. Now the
   wind-up (0.27 s) overlaps a 0.16 s ease-in-out extension (one move, no stop), the recoil 0.28 s; contact stays on e.h (the hit SFX).
   The opening haymaker (big) keeps its v19 timing and its eo strike (owner: „the first punch is fine"). */
const evPh = (e, t) => {
  if (e.big) {
    const st = 0.11, wd = e.h - st - c.punchWind;
    return { a1: sio(seg(t, e.h - st - wd, e.h - st)), a2: eo(seg(t, e.h - st, e.h)), a3: sio(seg(t, e.h + 0.08, e.h + 0.45)), t0: e.h - st - wd, t1: e.h + 0.45 };
  }
  return { a1: sio(seg(t, e.h - 0.42, e.h - 0.15)), a2: sio(seg(t, e.h - 0.16, e.h)), a3: sio(seg(t, e.h + 0.06, e.h + 0.34)), t0: e.h - 0.42, t1: e.h + 0.34 };
};
const homeOf = (id, t) => {
  if (id === "H" && t < c.punchStep + 0.32) {   // he steps in from 0.16 m further out
    const k = sio(seg(t, c.punchStep, c.punchStep + 0.32)); return FT.H.clone().add(FT.H.clone().sub(FT.K).normalize().multiplyScalar(0.16 * (1 - k)));
  }
  return FT[id].clone();
};
const FSTATE = {};
function fighterState(id, t) {
  const home = homeOf(id, t);
  // who he faces: Kenan turns to Tarik around Tarik's exchanges; the other two face Kenan
  let wT = 0; if (id === "K") for (const e of FEV) if ((e.a === "T" || e.d === "T")) wT = Math.max(wT, bump(t, e.h - 0.55, e.h - 0.3, e.h + 0.3, e.h + 0.55));
  const oppP = id === "K" ? vl(FT.H, FT.T, wT) : FT.K;
  const yaw = yawTo(home.x, home.z, oppP);
  const fw = fwd(yaw), ry = rightOf(yaw);
  const ph = { K: 0, H: 1.7, T: 3.1 }[id];
  let pos = home.clone(), lean = 0.07, twist = 0, dy = -0.03 + 0.012 * Math.sin(t * 8.6 + ph), side = 0;
  pos.add(ry.clone().multiplyScalar(0.025 * Math.sin(t * 3.3 + ph)));
  let hp = 0.06, hy = 0, hr = 0, blink = 0, open = 0.28, round = 0, brow = -0.9, lift = 0;
  let block = null;   // { hand: 0 | 1, k }
  for (const e of FEV) {
    if (t < e.h - 0.6 || t > e.h + 1.6) continue;
    const aP = homeOf(e.a, t), dP = homeOf(e.d, t), dir = dP.clone().sub(aP).setY(0).normalize();
    if (e.a === id) {   // attacking: lunge in, the torso twists away on the wind-up and through on the strike
      const P_ = evPh(e, t), sg = e.hand === "R" ? 1 : -1;
      pos.add(dir.clone().multiplyScalar((e.big ? 0.12 : 0.09) * bump(t, e.h - 0.22, e.h - 0.02, e.h + 0.12, e.h + 0.42)));
      twist += sg * (-(e.big ? 0.55 : 0.3) * P_.a1 * (1 - P_.a2) + (e.big ? 0.35 : 0.22) * P_.a2 * (1 - P_.a3));
      lean += 0.08 * P_.a2 * (1 - P_.a3); brow = -1; open = Math.max(open, 0.4 * P_.a2 * (1 - P_.a3));
    }
    if (e.d === id) {
      const s = t - e.h, lat = -(rightOf(yawTo(aP.x, aP.z, dP)).dot(rightOf(yaw))) * (e.hand === "R" ? 1 : -1) * (e.kind === "hook" ? 1 : 0.35);
      if (e.res === "hit") {   // the head snaps away from the fist, the body staggers back, eyes shut, mouth open
        const A = e.big ? 1.3 : 0.8, sn = snapEnv(s, e.big ? 0.06 : 0.1) * A, pu = pushEnv(s);
        pos.add(dir.clone().multiplyScalar((e.big ? 0.14 : 0.1) * pu)); lift = Math.max(lift, e.big ? bump(t, e.h + 0.02, e.h + 0.12, e.h + 0.3, e.h + 0.5) : 0);
        hp -= 0.42 * sn; hy -= lat * 0.75 * sn; hr += lat * 0.25 * sn; lean -= 0.22 * sn; twist -= lat * 0.25 * sn;
        if (s >= 0 && s < (e.big ? 0.35 : 0.18)) { blink = 1; open = e.big ? 0.75 : 0.5; round = 0.6; brow = 0.9; }
      } else if (e.res === "miss") {   // he slips it: down and forward under the fist
        const k = bump(t, e.h - 0.22, e.h - 0.06, e.h + 0.12, e.h + 0.4); dy -= 0.15 * k; lean += 0.28 * k; side += lat * 0.12 * k;
      } else if (e.res === "block") {   // the glove on the punch's side comes in front of the face, a small recoil
        const k = bump(t, e.h - 0.2, e.h - 0.07, e.h + 0.1, e.h + 0.32); block = { hand: e.hand === "R" ? 1 : 0, k };
        hp -= 0.12 * snapEnv(s, 0.1); lean -= 0.06 * snapEnv(s, 0.1);
      }
    }
  }
  // Kenan before the hit: startled, hands open in front of him („whoa"); his guard comes up after
  const pre = id === "K" ? 1 - sio(seg(t, c.punchHit + 0.4, c.punchHit + 0.9)) : 0;
  if (id === "K" && t < c.punchHit) { brow = 1; open = 0.45; round = 0.5; lean = 0.0; }
  FSTATE[id] = { pos, yaw, fw, ry, lean, twist, dy, side, hp, hy, hr, face: { brow, open, round, blink, ly: 0, lx: 0 }, block, pre, home, lift };
  return FSTATE[id];
}
function fighterBase(S) {
  const B = standBase(S.pos.x, S.pos.z, S.yaw, { face: S.face, hp: S.hp, hy: S.hy, hr: S.hr, lean: S.lean, twist: S.twist, dy: S.dy });
  B.side = S.side;
  // a boxer's stance: right foot back, left forward; the back foot stays planted on the home spot (the lunge / stagger slides the lead)
  const hb = standBase(S.home.x, S.home.z, S.yaw, {});
  B.feet = [hb.f(-0.15, 0.05, -0.14).add(V(0, 0.07 * S.lift, 0)), B.f(0.15, 0.05, 0.13)];
  return B;
}
function guardHands(P, S) {   // fists up (R a little back, L the lead), from the shoulders as posed
  const sR = shW(P, 0), sL = shW(P, 1), up = V(0, 1, 0);
  // (the rig's forearm is 0.27 m: fists at shoulder height let the elbows hang down by the ribs; at chin height they stick out front)
  let gR = sR.clone().add(S.fw.clone().multiplyScalar(0.19)).add(up.clone().multiplyScalar(0.05)).add(S.ry.clone().multiplyScalar(-0.07));
  let gL = sL.clone().add(S.fw.clone().multiplyScalar(0.25)).add(up.clone().multiplyScalar(0.07)).add(S.ry.clone().multiplyScalar(0.06));
  if (S.block) { const fc = P.head.localToWorld(V(0, HC - 0.01, 0)).add(S.fw.clone().multiplyScalar(0.19)); if (S.block.hand === 0) gR = vl(gR, fc, S.block.k); else gL = vl(gL, fc, S.block.k); }
  if (S.pre > 0) {   // Kenan's open hands, palms out
    const oR = sR.clone().add(S.fw.clone().multiplyScalar(0.2)).add(up.clone().multiplyScalar(-0.04)).add(S.ry.clone().multiplyScalar(0.13));   // low and wide: clear of the hook's path
    const oL = sL.clone().add(S.fw.clone().multiplyScalar(0.2)).add(up.clone().multiplyScalar(-0.04)).add(S.ry.clone().multiplyScalar(-0.13));
    gR = vl(gR, oR, S.pre); gL = vl(gL, oL, S.pre);
  }
  return [gR, gL];
}
// the elbows down and back, close to the ribs (a pole straight down would push them forward: the guard target is forward-up)
const fPoles = (S) => [S.ry.clone().multiplyScalar(0.35).add(V(0, -1, 0)).add(S.fw.clone().multiplyScalar(-0.9)), S.ry.clone().multiplyScalar(-0.35).add(V(0, -1, 0)).add(S.fw.clone().multiplyScalar(-0.9))];
function fightBodies(t) {
  // ---- pass 1: the bodies (every head where it is this frame), guard up ----
  const ids = ["K", "H", "T"], st = {}, guard = {};
  ids.forEach((id) => {
    const S = st[id] = fighterState(id, t), P = FIG[id](), B = fighterBase(S);
    apply(P, { ...B, hands: [S.pos.clone().add(V(0, 1.4, 0)), S.pos.clone().add(V(0, 1.4, 0))], poles: fPoles(S) });
    guard[id] = guardHands(P, S);
    const open = S.pre > 0.5;
    apply(P, { ...B, hands: guard[id], poles: fPoles(S), palm: open ? [S.fw.clone(), S.fw.clone()] : [S.ry.clone().negate(), S.ry.clone()], handMode: open ? ["open", "open"] : ["fist", "fist"] });
    S.B = B;
  });
  return { st, guard };
}
// where the fist's knuckles go: on the defender's head (hit), over it (miss) or on his guard glove (block), as posed this frame
function contactOf(e, st, guard) {
  const S = st[e.a], P = FIG[e.a](), D = FIG[e.d](), SD = st[e.d], i = e.hand === "R" ? 0 : 1, sg = i ? -1 : 1;
  const sh = shW(P, i), side = S.ry.clone().multiplyScalar(sg), Hd = D.head.localToWorld(V(0, HC, 0.01));
  let CP;
  if (e.res === "block") { const gh = guard[e.d][SD.block ? SD.block.hand : 1 - i]; CP = gh.clone().add(sh.clone().sub(gh).normalize().multiplyScalar(0.075)); }
  else if (e.res === "miss") { CP = Hd.clone().add(V(0, 0.21, 0)).add(S.fw.clone().multiplyScalar(0.06)); }
  else { const toS = sh.clone().sub(Hd); if (e.kind === "hook") toS.add(side.clone().multiplyScalar(0.35)); CP = Hd.clone().add(toS.normalize().multiplyScalar(0.135)); }
  const dir = CP.clone().sub(sh).normalize();
  return CP.clone().sub(dir.multiplyScalar(0.085));
}
/* v20 (owner, Round 20): after contact the fist no longer rides the defender's head. v19 re-aimed it at the head every frame, so when
   the head snapped away (2 frames) the fist was dragged ≈ 12–16 cm with it in one frame, then recoiled: a visible pop. The contact
   point at e.h is solved once (the world posed at e.h: a pure function of e.h, so seek order doesn't matter) and the fist leaves
   from there; before e.h it tracks the live head, which arrives exactly there at e.h. */
let FEV_W = null;
function fightAt(t) {
  if (!FEV_W) { FEV_W = FEV.map((e) => { const B = fightBodies(e.h); return contactOf(e, B.st, B.guard); }); }
  const { st, guard } = fightBodies(t);
  // ---- pass 2: the punching arm, its knuckles on the target ----
  FEV.forEach((e, ei) => {
    const P_ = evPh(e, t); if (t < P_.t0 - 0.01 || t > P_.t1 + 0.01) return;   // v20: outside its move the arm IS the guard (a1 = 0 / a3 = 1)
    const S = st[e.a], P = FIG[e.a](), i = e.hand === "R" ? 0 : 1, sg = i ? -1 : 1;
    const sh = shW(P, i), side = S.ry.clone().multiplyScalar(sg);
    const W = t < e.h ? contactOf(e, st, guard) : FEV_W[ei].clone();
    const g = guard[e.a][i];
    const C = e.big ? sh.clone().add(side.clone().multiplyScalar(0.14)).add(S.fw.clone().multiplyScalar(-0.3)).add(V(0, 0.16, 0))   // cocked up and back over the shoulder (a cartoon haymaker)
      : e.kind === "hook" ? sh.clone().add(side.clone().multiplyScalar(0.26)).add(S.fw.clone().multiplyScalar(0.06)).add(V(0, 0.04, 0))
      : g.clone().add(S.fw.clone().multiplyScalar(e.kind === "jab" ? -0.06 : -0.1));
    const hand = vl(vl(vl(g, C, P_.a1), W, P_.a2), g, P_.a3);
    /* v20: the hand goes ROUND the shoulder, not through it. The straight guard → chamber line of the haymaker passed 9 cm from the
       shoulder joint, so the arm folded flat and the elbow whipped half a turn in ~2 frames (≈ 45 cm/frame); the hook's strike line
       did the same on the way back out. A bulge out to the punch's side (and up) that is 0 at both ends of each phase: */
    const out = side.clone().add(V(0, 0.4, 0)).normalize();
    hand.add(out.multiplyScalar((e.big ? 0.2 : e.kind === "hook" ? 0.1 : 0.04) * Math.sin(Math.PI * P_.a1) * (1 - P_.a2)
      + (e.big ? 0.14 : e.kind === "hook" ? 0.1 : 0) * Math.sin(Math.PI * P_.a2) * (1 - P_.a3)));
    /* v20: the strike's elbow pole and fist roll BLEND in with the wind-up and out with the recoil (v19 switched them in one frame:
       the pole at the window's first frame flipped the elbow ≈ 40 cm, the palm at a2 > 0.3 rolled the fist). Not as a blend of two
       pole VECTORS: at a hook's end (the fist across the body) the guard pole (elbow down) and the hook pole (elbow up) sit on
       opposite sides of the arm, and any vector blend between them passes through the arm's axis, where the IK elbow plane spins
       (measured: ≈ 110° in 2/120 s). Instead the elbow is an ANGLE round the current shoulder → hand axis, 0 = straight down,
       blended from the guard's angle to the strike's; a hook's / the haymaker's angle is forced to the punch's OUTER side (its
       magnitude is continuous across ±180°, its sign fixed per arm), so the elbow always swings down → out → up, never through
       the body, and the frame (down ⊥ axis, axis × down) only degenerates for a vertical arm, which no fighter's arm gets near. */
    const poles = fPoles(S), wP = P_.a1 * (1 - P_.a3), wR = sio(clamp(P_.a2 * 1.6)) * (1 - P_.a3);
    const sPole = e.kind === "hook" || e.big ? side.clone().add(V(0, 0.15, 0)).add(S.fw.clone().multiplyScalar(-0.3)) : side.clone().multiplyScalar(0.5).add(V(0, -1, 0)).add(S.fw.clone().multiplyScalar(-0.6));
    const ax = hand.clone().sub(sh).normalize(), perpU = (v) => v.clone().sub(ax.clone().multiplyScalar(v.dot(ax))).normalize();
    const e0 = perpU(V(0, -1, 0)), e1 = ax.clone().cross(e0), ang = (v) => { const q = perpU(v); return Math.atan2(q.dot(e1), q.dot(e0)); };
    const phG = ang(poles[i]), phS = e.kind === "hook" || e.big ? (i ? 1 : -1) * Math.abs(ang(sPole)) : ang(sPole), ph = lerp(phG, phS, wP);
    // (the opening haymaker keeps a plain vector blend: its two poles never oppose round its arm, and the angle frame swings with
    // its arm from behind the shoulder to the jaw, which made its elbow faster on the strike than v19's)
    poles[i] = e.big ? vl(poles[i].normalize(), sPole.normalize(), wP) : e0.clone().multiplyScalar(Math.cos(ph)).add(e1.clone().multiplyScalar(Math.sin(ph)));
    const hands = [...guard[e.a]]; hands[i] = hand;
    const palm = [S.ry.clone().negate(), S.ry.clone()];
    palm[i] = vl(palm[i], (e.kind === "hook" || e.big ? V(0, -0.3, 0).add(side.clone().negate()) : V(0, -1, 0)).normalize(), wR).normalize();
    apply(P, { ...S.B, hands, poles, palm, handMode: ["fist", "fist"] });
  });
  // ---- the props + the onlookers ----
  KEN_HOLD.visible = KEN_PH.g.visible = false; SWEAT.visible = false; KEN.arms.forEach((a) => (a.hand.visible = true));
  clipper.position.copy(FCLIP.p); clipper.quaternion.copy(FCLIP.q); clipper.visible = true;
  robbers.forEach((R, i) => {
    const P = R.P; showRobber(R, true); setPeel(R, 1); setCollar(R.col, 1); R.cut.visible = true; R.mask.blob.visible = false;
    R.hold.hand.visible = R.phone.g.visible = false; P.arms[1].hand.visible = true;
    R.cord = R.cord || R.dryer.children.find((q) => q.geometry && q.geometry.type === "TubeGeometry"); if (R.cord) R.cord.visible = false;
    if (FDRY[i]) {   // dropped on the tiles, on its side
      const d = FDRY[i]; R.dryer.position.set(d.p.x, 0.052, d.p.z); R.dryer.quaternion.setFromEuler(new THREE.Euler(0, d.yaw, Math.PI / 2, "YXZ")); return;
    }
    // Emir + Dino: up on their toes, cheering, the dryer up like a club (Dino swings his at the air toward Kenan)
    const home = FT[i === 1 ? "E" : "D"], ph = i * 1.9, yaw = yawTo(home.x, home.z, V(-0.68, 0, 1.3)), fy = fwd(yaw), ry = rightOf(yaw);
    // v20 (owner, Round 20: „his hands jump"): the hop was |sin| (a hard bounce off the floor, a cusp every 0.44 s); sin² has the same
    // period and height but a smooth turn at the bottom
    const hop = Math.sin(t * 7.2 + ph) ** 2;
    const B = standBase(home.x, home.z, yaw, { face: { brow: -0.6, open: 0.35 + 0.3 * hop, smile: 0.3 }, hp: -0.05, lean: 0.02, dy: 0.025 * hop });
    B.feet = [B.f(-0.14, 0.05 + 0.03 * hop, -0.02), B.f(0.14, 0.05 + 0.03 * hop, 0.04)];
    apply(P, { ...B, hands: [V(home.x, 1.0, home.z), V(home.x, 1.0, home.z)] });
    const sR = shW(P, 0), sL = shW(P, 1);
    const over = sR.clone().add(V(0, 0.47, 0)).add(fy.clone().multiplyScalar(0.06)).add(ry.clone().multiplyScalar(0.06));
    let hR = over.clone().add(V(0, 0.04 * Math.sin(t * 7.2 + ph), 0));
    /* v20 (owner, Round 20): Dino's dryer swing was a sawtooth (t % period) into an ease-OUT: from a standstill over his head to
       full speed in one frame (≈ 27 cm), every 0.65 s. Now one smooth periodic swing, same period: a cosine on a warped phase
       (θ = u − 0.55·cos u, monotone): the chop forward takes ≈ 1/3 of the cycle, the lift back ≈ 2/3, the speed is continuous
       everywhere, the seam included */
    if (i === 3) { const u = 2 * Math.PI * (t * 1.55 + 0.3), sw = 0.5 - 0.5 * Math.cos(u - 0.55 * Math.cos(u)); hR = vl(over, sR.clone().add(fy.clone().multiplyScalar(0.46)).add(V(0, 0.02, 0)), sw); }
    const hL = sL.clone().add(V(0, 0.2 + 0.18 * (0.5 + 0.5 * Math.sin(t * 7.2 + ph + 1.2)), 0)).add(fy.clone().multiplyScalar(0.18)).add(ry.clone().multiplyScalar(-0.05));
    apply(P, { ...B, hands: [hR, hL], poles: [ry.clone().multiplyScalar(0.8).add(V(0, -0.4, -0.2)), ry.clone().multiplyScalar(-0.8).add(V(0, -0.6, 0))], palm: [ry.clone().negate(), fy.clone()], handMode: ["fist", "fist"] });
    placeDryer(R, 0);
  });
}

/* ================= camera: the shot list (cuts on the beat; moves inside each shot; clean whips, never a roll) ================= */
const face = (R) => R.P.head.localToWorld(V(0, HC + 0.01, 0.02));
function frontOf(p, yaw, d, side = 0, dy = 0) { return p.clone().add(V(Math.sin(yaw + side) * d, dy, Math.cos(yaw + side) * d)); }
const GROUP = V(0.36, 1.32, 1.47);   // the four's centre
const OTS = () => { const kh = V(KEN0.x, 1.62, KEN0.z); return kh.clone().add(kf.clone().multiplyScalar(-0.45)).add(kr.clone().multiplyScalar(-0.62)).add(V(0, 0.22, 0)); };   // beside Kenan's left shoulder (Senad is on his right)
function camAt(t) {
  if (t < c.counterCut) {   // HOOK v3 (critique: a dim wide, half empty counter top, Kenan small at the edge): low over the counter edge,
    // Kenan + Senad big in the lower two thirds (the top band stays free for the type), the door straight behind them; a slow push
    const p = sio(seg(t, 0, c.counterCut)), sp = eio(seg(t, c.slam, c.slam + 0.6));
    const pos = vl(V(-0.5, 1.5, 4.05), V(-0.44, 1.5, 3.85), p).add(V(0.04 * sp, 0, -0.06 * sp));
    const look = vl(V(-0.6, 1.56, 2.4), V(-0.4, 1.56, 1.8), eio(seg(t, c.slam + 0.1, c.marks + 0.25)));
    return { pos, look, fov: 54, ap: 0.35 };
  }
  if (t < c.crewCut) {   // CASH: side two-shot across Kenan → Haris: the held-out wad, the swat, the notes flying at us
    // over Haris's right shoulder (the dryer side): Kenan's scared face + the held-out wad, Haris's swat comes in from the left
    // v3 (critique: Haris not in frame, a nozzle jutting in, the type over Kenan's face): further back over Haris's left shoulder, his
    // masked head + shoulder in the frame edge, Kenan's head low (below the type band), the wad at his chest in the middle
    const p = sio(seg(t, c.counterCut, c.crewCut)), hh = face(HARIS), fy = fwd(HARIS.o.yaw), ry = rightOf(HARIS.o.yaw);
    const pos = hh.clone().add(fy.clone().multiplyScalar(-0.7)).add(ry.clone().multiplyScalar(-0.34)).add(V(0, 0.12, 0));
    const look = V(KEN0.x, 1.62, KEN0.z).add(kf.clone().multiplyScalar(0.2)).add(kr.clone().multiplyScalar(0.18));
    return { pos: vl(pos, pos.clone().add(fy.clone().multiplyScalar(0.18)), p), look, fov: 50, ap: 0.5 };
  }
  if (t < c.masks[0] - 0.3) {   // CREW: over Kenan's right shoulder, the four together; slow push
    const p = sio(seg(t, c.crewCut, c.masks[0] - 0.3));
    return { pos: vl(OTS(), OTS().add(kf.clone().multiplyScalar(0.3)), p), look: GROUP.clone().add(V(0, 0.15, 0)), fov: 54, ap: 0.5 };
  }
  if (t < c.harisCut) {   // MASKS: one face per hit, still on the reveal, a clean whip between. v6: NO cut to Kenan after the
    // last one: Dino's face holds while Kenan's gasp and the clipper on the tiles are heard off screen, then the cut to Haris
    let j = 0; while (j < 3 && t >= c.masks[j] + 0.3) j++;
    const gl = j < 3 ? eio(seg(t, c.masks[j] + 0.3, c.masks[j] + 0.4)) : 0;
    const sides = [0.25, -0.35, 0.3, -0.45];
    const camFor = (jj) => { const R = robbers[jj], fc = face(R); return { pos: frontOf(fc, R.o.yaw, 1.05, sides[jj], 0.0), look: fc.clone().add(V(0, -0.1, 0)) }; };
    const A = camFor(j), Bc = camFor(Math.min(3, j + 1));
    const hold = j === 3 ? sio(seg(t, c.masks[3] + 0.3, c.harisCut)) : 0;   // a slow push in on Dino while the gasp plays
    const pos = vl(A.pos, Bc.pos, gl), look = vl(A.look, Bc.look, gl);
    return { pos: pos.add(look.clone().sub(pos).multiplyScalar(0.12 * hold)), look, fov: 40, ap: 0.9 };
  }
  if (t < c.dmCut) {   // HARIS, cold (v05): a hard cut to him as he starts, a medium with a slow push
    const hh = face(HARIS), p = sio(seg(t, c.harisCut, c.dmCut));
    const A = frontOf(hh, HARIS.o.yaw, 1.1, 0.3, -0.02), Bp = frontOf(hh, HARIS.o.yaw, 0.85, 0.18, -0.02);
    return { pos: vl(A, Bp, p), look: hh.clone().add(V(0, -0.16, 0)), fov: 42, ap: 0.7 };
  }
  if (t < c.gulpCut) {   /* v15 THE SHOVE (owner, Round 15 item 3): from the Haris medium, the camera pushes in as his phone comes up at
    the lens: the screen square to the camera, ≈ 60 % of the frame width (real phone, real UI size), his eyes over its top edge (soft,
    out of focus). It holds while the chat flies down, then on „Seen" a quick push onto the last bubble + „Seen 23:47" (held readable) */
    const hh = face(HARIS), A = frontOf(hh, HARIS.o.yaw, 0.85, 0.18, -0.02), lookA = hh.clone().add(V(0, -0.16, 0));
    const P = HAR_READ.P.clone(), q = HAR_READ.q, n = V(0, 0, 1).applyQuaternion(q), u = V(0, 1, 0).applyQuaternion(q), x = V(1, 0, 0).applyQuaternion(q);
    const k = eio(seg(t, c.dmCut - 0.02, c.shoveUp + 0.1)), creep = sio(seg(t, c.shoveUp + 0.1, c.seenHit));
    const pk = eio(seg(t, c.seenHit - 0.06, c.seenHit + 0.26)), hold = sio(seg(t, c.seenHit + 0.26, c.gulpCut));
    const tgt = P.clone().add(x.clone().multiplyScalar(PH_LAST[0] * pk)).add(u.clone().multiplyScalar(lerp(PH_CAM.lk, PH_LAST[1], pk)));
    const d = lerp(lerp(PH_CAM.d0, PH_CAM.d1, creep), PH_CAM.d2 - 0.008 * hold, pk);
    const C = tgt.clone().add(n.clone().multiplyScalar(d)).add(u.clone().multiplyScalar(PH_CAM.up * (1 - pk)));
    const pos = vl(A, C, k), look = vl(lookA, tgt, k);
    return { pos, look, fov: lerp(42, PH_CAM.fov, k), ap: lerp(0.7, 1.0, k), focus: lerp(pos.distanceTo(hh), pos.distanceTo(P), k) };
  }
  if (t < c.senadCut) {   /* v15 KENAN's GUILTY FACE: a quick cut to a close-up, a slow push; the gulp (kenanAt) */
    const kfc = face({ P: KEN }), p = sio(seg(t, c.gulpCut, c.senadCut));
    const pos = vl(frontOf(kfc, KYAW1, GULP_CAM.d0, GULP_CAM.side, GULP_CAM.dy), frontOf(kfc, KYAW1, GULP_CAM.d1, GULP_CAM.side * 0.9, GULP_CAM.dy), p);
    return { pos, look: kfc.clone().add(V(0, GULP_CAM.ly, 0)), fov: GULP_CAM.fov, ap: 0.9, focus: pos.distanceTo(kfc) };
  }
  // SENAD (v6: terrified): a medium on him from the four's side, his face in the upper middle, the raised hand and the held-out
  // phone in the frame below it; a slow push
  const sh = SEN.head.localToWorld(V(0, HC - 0.02, 0.02)).add(V(0, -0.1, 0));
  const senCam = (tt) => { const p = sio(seg(tt, c.senadCut, c.zakCam)); return { pos: vl(frontOf(sh, SEN_YAW1, 0.95, 0.3, 0.12), frontOf(sh, SEN_YAW1, 0.86, 0.26, 0.1), p), look: sh.clone().add(V(0, -0.06, 0)), fov: 56 }; };
  if (t < c.gunsUp) { const L0 = senCam(t); return { ...L0, ap: 0.6 }; }
  /* v12: the guns and the „aplikacija" shot are framed in the swivelled chair's frame (f = Senad's forward, r = his right, metres
     from the chair centre); the four stand on GUNMK / GUNMK2 round him */
  const cf = fwd(SEN_YAW1), cr = rightOf(SEN_YAW1), chairPt = (a, b, y) => V(CH.x + cf.x * a + cr.x * b, y, CH.z + cf.z * a + cr.z * b);
  if (t < c.senad2) {   /* v12 THE GUNS (orchestrator QA on v11: from behind and above, the dryers read as boxes): from in front of
    him at his eye line, just inside Haris's gun arm: Dino's red and Tarik's white barrels come in side-on from the left, Haris's
    black and Emir's pink from the right, every nozzle on his face, handles down; Haris's sleeve and Dino's in the lower corners;
    both his hands up. On the click the camera whips in (from wider and to his right) as the dryers snap up, then a small decaying
    shake and a slow creep in */
    const F = SEN.head.localToWorld(V(0, HC - 0.02, 0.04)), G = GUNCAM;
    const k = eo(seg(t, c.gunsUp, c.gunHit + 0.02)), dt = t - c.gunHit;   // v13: the whip lands with the last dryer (the THCF drop); the shake from there
    const p0 = chairPt(...G.p0), p1 = chairPt(...G.p1), look = F.clone().add(V(0, G.ly, 0));
    const pos = vl(p0, p1, k); pos.add(look.clone().sub(pos).multiplyScalar(G.creep * sio(seg(t, c.gunHit + 0.02, c.senad2))));
    pos.add(cr.clone().multiplyScalar(G.orbit * sio(seg(t, c.gunHit + 0.05, c.senad2))));   // v15: a slow sideways drift round the four while Haris barks (no still frame)
    const shk = Math.exp(-dt * 9) * (dt > 0 ? 1 : 0), jit = V(0.01 * shk * Math.sin(dt * 70), 0.008 * shk * Math.sin(dt * 53 + 1), 0);
    return { pos, look: look.add(jit), fov: G.fov, ap: 0.5, focus: pos.distanceTo(F) };
  }
  if (t < c.flowCam) {   /* v12 „Pa… pa aplikacija…" (QA on v11: a robber's arm filled the left third, the phone hidden): the same
    side of the four, a little higher and wider: Senad in the middle holding the phone up with its screen out to them (to us), the four
    barrels still on him from both edges (white + red left, pink + black right), Kenan behind at the right edge; a slow push in */
    const p = sio(seg(t, c.senad2, c.flowCam)), C2 = SEN2CAM;
    const look = SEN.head.localToWorld(V(0, HC - 0.02, 0.04)).add(V(0, C2.ly, 0)).add(cr.clone().multiplyScalar(C2.lr));   // a fixed point under his face (never the phone: it is under the cape for the shot's first frames)
    return { pos: vl(chairPt(...C2.p0), chairPt(...C2.p1), p), look, fov: C2.fov, ap: 0.5 };
  }
  if (t < c.backCut) {   // v11 THE BOOKING (was Haris's): Senad's POV onto his own phone (his eye line, his head hidden), true scale;
    // it settles in the first 0.35 s, then holds while his thumb works the flow (the camera rides the phone's still pose)
    const P = SEN_READ.P.clone(), q = SEN_READ.q, n = V(0, 0, 1).applyQuaternion(q), u = V(0, 1, 0).applyQuaternion(q);
    const k = eo(seg(t, c.flowCam, c.flowCam + 0.35)), d = lerp(0.5, FL_D, k);
    return { pos: P.clone().add(n.clone().multiplyScalar(d)).add(u.clone().multiplyScalar(-0.012)), look: P.clone().add(u.clone().multiplyScalar(-0.006)), fov: 30, ap: 1.0, focus: d, senPOV: true };
  }
  // BACK TO WORK + CTA: the hook framing again (low over the counter): Kenan cutting Senad, the four tapping behind them; the CTA pulls
  // back out from here (the scene keeps playing behind the dark glass)
  /* v19 THE PUNCH (owner, Round 19 item 2): a waist-up two-shot from the door side, Kenan right, Haris left (his right arm on the
     camera side); a slow push in through the wind-up, a kick on the contact (a jolt along the punch + a decaying shake), then on the
     glass (cta) it eases back to the WIDE: all five + Senad's chair fill the frame behind the glass, a slow drift (FCAM) */
  const C1 = FCAM.close, C2 = FCAM.wide;
  const pin = sio(seg(t, c.fightCut, c.punchHit)), dt = t - c.punchHit, kick = dt > 0 ? Math.exp(-dt * 7) : 0;
  const shk = V(0.022 * Math.sin(dt * 61) * kick - 0.05 * kick * Math.exp(-dt * 10), 0.016 * Math.sin(dt * 47 + 1) * kick, 0.0);
  const close = { pos: vl(C1.p0, C1.p1, pin).add(shk), look: C1.look.clone().add(shk.clone().multiplyScalar(0.5)), fov: C1.fov - 3 * kick };
  if (t < c.cta) return { ...close, ap: 0.45 };
  const p = eio(seg(t, c.cta, c.cta + 1.3)), dr = t - c.cta;
  const drift = V(C2.sway * Math.sin(dr * 0.42), 0.03 * Math.sin(dr * 0.7), C2.push * sio(seg(t, c.cta + 1.3, c.brand)));
  return { pos: vl(close.pos, C2.pos, p).add(drift.multiplyScalar(p)), look: vl(close.look, C2.look, p), fov: lerp(close.fov, C2.fov, p), ap: 0.35 };
}
// v19: the fight cameras (world space): the close two-shot (a push p0 → p1) and the wide behind the glass
const FCAM = { close: { p0: V(0.38, 1.85, -0.18), p1: V(0.27, 1.82, -0.04), look: V(-0.8, 1.5, 1.25), fov: 52 },   // behind Haris's right side: the wind-up goes up-left, the hook swings left → right into Kenan's face
  wide: { pos: V(-0.68, 1.62, -0.95), look: V(-0.68, 1.3, 1.4), fov: 54, sway: 0.08, push: 0.15 } };   // Haris in the left third, Kenan in the right (beside the share phone)
const SHADOW_ONLY = 5; key.shadow.camera.layers.enable(SHADOW_ONLY);   // v10: seen by the key light's shadow map, never by the film camera
const HUDPH = { P: V(0, 0, 0), n: V(0, 0, 1) }, HUDCAM = { f: 0.95, r: -0.4, y: 2.08, lk: 0.5 };   // v7: the huddle camera (unused since v11)
// v15: the guns camera behind the four (3/4 rear, between Haris's and Tarik's shoulders, over their backs), the snap-in from wider
const GUNCAM = { p0: [2.6, 0.28, 1.92], p1: [2.2, 0.04, 1.8], ly: -0.08, creep: 0.09, orbit: -0.14, fov: 56 };   // v12: [f, r, y] in the chair frame: the whip's start → its end
const SEN2CAM = { p0: [1.55, 0.17, 1.74], p1: [1.3, 0.13, 1.7], ly: -0.1, lr: -0.03, fov: 56 };   // v12: [f, r, y] in the chair frame, a slow push; look between his face and the phone
/* v15: the shove camera: d0 → d1 from the screen (m) while the chat scrolls, d2 on the „Seen" push; up: the camera sits a little
   above the screen centre (his eyes show over the phone); lk: the look point up the screen (m); PH_LAST: the last bubble + „Seen"
   (phone-local x, y in m: screen pt (300, 712)) */
const PH_CAM = { d0: 0.3, d1: 0.28, d2: 0.19, up: 0.012, lk: 0.012, fov: 38 }, PH_LAST = [(300 - 195) * 0.0716 / 412, (422 - 712) * 0.0716 / 412];
const GULP_CAM = { d0: 0.8, d1: 0.68, side: 0.3, dy: -0.04, ly: -0.05, fov: 36 };   // v15: Kenan's close-up (from his face along his facing, rad to the side)
const DM_D0 = 0.43, DM_D1 = 0.37, DM_FOV = 30, ZK_D0 = 0.47, ZK_D1 = 0.4, FL_D = 0.4;   // the DM close-up (angle off the screen axis, distances, lens) · the Zakazano push

/* ================= the captured phone screen (the same lock screen on all four phones) ================= */
const SEQ = {};
{
  const want = Phones.segments(c), have = window.SCREENS || [];
  want.forEach((w) => { const h = have.find((x) => x.id === w.id); if (!h || Math.abs(h.t0 - w.t0) > 1e-3 || h.n !== w.n) console.error(`[pl] assets/screens/${w.id} is stale: run node tools/capture-screens.mjs`); });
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

/* ================= light: cold blue (+ Kenan's phone on his face) → flat blue/red (cops, through the „Zakazano") → warm (the button) ================= */
// v3: a warm key on Kenan + Senad in the hook and the cash shot (frame 0 = the thumbnail: full light), and a fill on the cops' faces
const hookKey = new THREE.PointLight(0xffd6a8, 0, 4, 1.3); hookKey.position.set(-0.3, 2.2, 3.6); scene.add(hookKey);
const GRADE = { cold: [0.88, 0.97, 1.14], warm: [1.1, 1.0, 0.88] };
function lightAt(t) {
  allLightsOff(); hookKey.intensity = t < c.crewCut || t >= c.backCut ? 2.4 : 0;
  const phase = t < c.button ? "cold" : "warm";   // v5: no cops, no siren light
  const gk = 0;
  hemi.color.setHex(0xb8c8ec); hemi.groundColor.setHex(0x2a2420); hemi.intensity = 1.5;
  key.color.setHex(0xdfe8ff); key.intensity = 1.5; key.position.set(1.5, 6, 4.5); key.target.position.set(0, 1, 0.5);
  sconceL.color.setHex(0xe8eeff); sconceL.position.set(-1.1, 2.8, 1.8); sconceL.intensity = 3; sconceL.distance = 6;
  sconceR.color.setHex(0xe8eeff); sconceR.position.set(1.1, 2.8, 1.8); sconceR.intensity = 3; sconceR.distance = 6;
  faceLight.color.setHex(0xfff0e0); faceLight.position.set(-0.2, 1.7, 3.6); faceLight.intensity = 2.0; faceLight.distance = 6;
  winLight.position.set(0, 1.6, -1.4); winLight.intensity = 2.0;
  panelM.color.setHex(0xf4f1ea); streetM.color.setHex(0xffffff);
  if (KEN_PH.g.visible && phase === "cold") {   // v4: the screen's cool light on Kenan's face and hands
    phoneLight.position.copy(KEN_PH.g.position).add(V(0, 0, 0.2).applyQuaternion(KEN_PH.g.quaternion)); phoneLight.color.setHex(0xdfe8ff); phoneLight.intensity = 0.3; phoneLight.distance = 0.7;
  }
  if (SEN_PH.g.visible) {   // v5: the „Zakazano" screen's light on Senad's hand
    // v7: the cape is closed now, so the light only comes up as the phone clears it (v6/v7 lit the cape from inside for a frame)
    const out = clamp((eio(seg(t, c.phonesOut, c.phonesOut + 0.5)) - 0.45) / 0.3);   // v11: his booking flow's light, once out of the cape
    phoneLight.position.copy(SEN_PH.g.position).add(V(0, 0, 0.2).applyQuaternion(SEN_PH.g.quaternion)); phoneLight.color.setHex(0xfff0dc); phoneLight.intensity = 0.3 * out * (t >= c.flowCam ? 1 : 0); phoneLight.distance = 0.7;   // v12: off before his POV (5 cm from his face as the screen turns back to him, it blew his cheek and ear out white: the v11 „white ring at the ear“)
  }
  if (HARIS.phone.g.visible) {   // v6: Haris's screen lights the faces leaning in over it
    phoneLight.position.copy(HARIS.phone.g.position).add(V(0, 0, 0.12).applyQuaternion(HARIS.phone.g.quaternion)); phoneLight.color.setHex(0xe8eeff); phoneLight.intensity = 0.22; phoneLight.distance = 0.7;
  }
  if (phase === "warm") { hemi.color.setHex(0xffe2c0); hemi.intensity = 1.8; key.color.setHex(0xffe6c8); key.intensity = 1.9; sconceL.color.setHex(0xffc890); sconceR.color.setHex(0xffc890);
    panelM.color.setHex(0xfff0d8); faceLight.color.setHex(0xffe0c0); }
  return { phase, gk };
}

/* ================= render ================= */
let lastT = -1;
function renderAt(t) {
  t = clamp(t, 0, T.total);
  if (t === lastT) return; lastT = t;
  // the door: shut, then kicked open on the slam (0.09 s), bouncing off the wall
  const ds = t - c.slam;
  door.rotation.y = ds < 0 ? 0 : -1.25 * eo(clamp(ds / 0.09)) + (ds > 0.09 ? 0.16 * Math.exp(-(ds - 0.09) * 6) * Math.sin((ds - 0.09) * 20) : 0);
  const tc = t;   // v19: the camera keeps the real time; the world holds 3 frames on the punch's contact (the hit-stop)
  if (t >= c.punchHit && t < c.punchHit + 0.1) t = c.punchHit;
  senadAt(t);
  kenanAt(t);
  robbers.forEach((R) => robberAt(R, t));
  if (t >= c.fightCut) fightAt(t);
  notesAt(t);
  showScreen(HARIS.phone, "D", t); showScreen(SEN_PH, "F", t);   // v15: D = Haris's chat with Kenan (his phone, shoved at the lens)   // v11: Senad's phone: the whole booking flow (no Z, Haris's phone unused)
  const cam = window.__plCamQA && window.__plDbg ? window.__plCamQA(tc, window.__plDbg, camAt(tc)) : camAt(tc);   // QA only (a scratch index.html sets it), never in the film
  KEN.head.visible = !cam.kenPOV; HARIS.P.head.visible = !cam.harisPOV; SEN.head.visible = !cam.senPOV;
  camera.up.copy(UP); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.lookAt(cam.look); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const L = lightAt(t);
  let A = GRADE.cold, Bg = GRADE.cold, fl = 0;
  if (L.phase === "warm") { A = Bg = GRADE.warm; }
  const fp = proj(SEN_PH.g.position);
  post.uniforms.gradeA.value.set(...A); post.uniforms.gradeB.value.set(...Bg); post.uniforms.flood.value = fl; post.uniforms.floodC.value.set(clamp(fp.x / W, -0.2, 1.2), 1 - fp.y / H);
  post.uniforms.expo.value = L.phase === "warm" ? 1.3 : 1.35; post.uniforms.bloom.value = 0;   // SPEC: no bloom, ever
  post.uniforms.focus.value = cam.focus ?? cam.pos.distanceTo(cam.look); post.uniforms.ap.value = cam.ap ?? 0.6; post.uniforms.alpha.value = 1;
  post.uniforms.frame.value = Math.round(tc * FPS) % 97;
  renderer.setClearColor(0x0b0b0b, 1);
  // v10: hideSen: Senad's meshes (his body, arms and legs are separate scene children, the cape, the phone and its hand) leave the camera's layer for this frame only (still on the shadow layer, so the light is unchanged)
  const senHid = []; if (cam.hideSen) [SEN.root, CAPE.m, SEN_HOLD, SEN_PH.g, ...[...SEN.arms, ...SEN.legs].flatMap((L) => Object.values(L).filter((q) => q && q.isObject3D))].forEach((o) => o.traverse((m_) => { senHid.push([m_, m_.layers.mask]); m_.layers.set(SHADOW_ONLY); }));
  renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, camera);
  senHid.forEach(([m_, k]) => (m_.layers.mask = k));
  renderer.setRenderTarget(null); renderer.clear(); renderer.render(postScene, postCam);
  if (window.__plHeads) headGrid();
}
/* QA only (window.__plHeads, set by a scratch copy of index.html, never in the film): every head close up, one row per head
   (Haris, Emir, Tarik, Dino, Kenan, Senad), four columns: front · 3/4 · profile · high back-3/4 */
function headGrid() {
  const heads = [...robbers.map((R) => R.P), KEN, SEN], cols = [[0, 0.05], [0.8, 0.12], [Math.PI / 2, 0.05], [2.4, 0.55]];
  const tw = W / cols.length, th = H / heads.length, cam = new THREE.PerspectiveCamera(26, tw / th, 0.05, 20);
  KEN.head.visible = true; HARIS.P.head.visible = true;
  renderer.setRenderTarget(null); renderer.setScissorTest(true); renderer.setClearColor(0x30343c, 1);
  heads.forEach((P, r) => cols.forEach(([yaw, el], k) => {
    const q = P.head.getWorldQuaternion(new THREE.Quaternion()), tgt = P.head.localToWorld(V(0, HC + 0.03, 0));
    const d = V(Math.sin(yaw) * Math.cos(el), Math.sin(el), Math.cos(yaw) * Math.cos(el)).applyQuaternion(q);
    cam.position.copy(tgt).add(d.multiplyScalar(0.75)); cam.up.set(0, 1, 0); cam.lookAt(tgt); cam.updateMatrixWorld();
    const x = k * tw, y = H - (r + 1) * th;
    renderer.setViewport(x + 2, y + 2, tw - 4, th - 4); renderer.setScissor(x + 2, y + 2, tw - 4, th - 4); renderer.clear(); renderer.render(scene, cam);
  }));
  renderer.setScissorTest(false); renderer.setViewport(0, 0, W, H);
}

senadAt(0); paintCape();   // v8: the logo is sized on the rest drape's front string
senadAt(c.shove); kenanAt(c.shove - 0.001); WAD0 = wadPos();
// v5: where the clipper leaves his hand, and where it comes to rest on the tiles
senadAt(c.drop); kenanAt(c.drop - 0.001); CLIPF.p0 = clipper.position.clone(); CLIPF.q0 = clipper.quaternion.clone();
CLIPF.p = CLIPF.p0.clone().add(kf.clone().multiplyScalar(0.18 * (c.clatter - c.drop))).add(kr.clone().multiplyScalar(0.06 * (c.clatter - c.drop))); CLIPF.p.y = 0.02;
// v7: Haris's phone where it is when the camera cuts to his POV (the huddle camera frames it from above)
// (v11: no huddle camera: HUDPH unused)
renderer.compile(scene, camera);
renderAt(window.__hfThreeTime || 0);
resolveReady();
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__plRender = renderAt;
window.__plDbg = { THREE, camera, robbers, KEN, SEN, V, camAt, KEN_PH, SEN_PH, HUDPH, HUDCAM, CAPE, CHAIR, GUNCAM, SEN2CAM, SEN_RD };
