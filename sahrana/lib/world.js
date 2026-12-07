/* lib/world.js — "Sahrana" (rough animatic): the low-poly 3D barber shop of pljacka at dusk, the whole film rendered from film
   time only. A funeral for a regular who stopped coming: Kenan in black lays his clippers before Edin's photo (black ribbon, a
   candle) on the mirror; Senad bowed in the chair under the cape, Adnan on the bench with a candle; the eulogy; through the
   window Edin walks by, alive, into the barber shop across the street; the push on his phone; Kenan waves; Edin walks out in the
   other barber's cape and sits in Kenan's chair; the CTA over the continuing scene.
   renderAt(t) is a pure function of t (config cues via timing.js). Pieces: lib/kit.js (renderer + post pass + person rig + IK +
   rounded iPhone); from pljacka: the shell, the haircuts grown from the skull (hairShell), the cape cloth, the trimmer.
   The DOM layer (hook type, subtitles, the CTA + brand close) is lib/film.js. */
import * as K from "./kit.js";
const { THREE, scene, camera, renderer, post, W, H, V, UP, M, mesh, boxMM, canvasTex, rng, clamp, lerp, person, apply, makePhone,
  hemi, key, sconceL, sconceR, faceLight, phoneLight, goldFill, winLight, allLightsOff, rt, postScene, postCam, proj, PH_D } = K;
const Z = window.Z, T = Z.T, c = T.cues, FPS = 30;
renderer.localClippingEnabled = true;

let resolveReady;
window.__hf = window.__hf || {};
window.__hf.buildReady = window.__hf.buildReady || {};
window.__hf.buildReady["sa-world"] = new Promise((r) => (resolveReady = r));
try { await Promise.all(['800 30px "Plus Jakarta Sans"', '600 15px "Inter"'].map((f) => document.fonts.load(f, "ŠšĆćŽžčđ"))); } catch (e) { /* fallback */ }

const seg = (t, a, b) => clamp((t - a) / (b - a));
const eio = (p) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2; };
const eo = (p) => 1 - (1 - clamp(p)) ** 3;
const sio = (p) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(p));
const vl = (a, b, p) => a.clone().lerp(b, p);
const HC = 0.12;
const fwd = (yaw) => V(Math.sin(yaw), 0, Math.cos(yaw)), rightOf = (yaw) => V(-Math.cos(yaw), 0, Math.sin(yaw));
const yawTo = (from, to) => Math.atan2(to.x - from.x, to.z - from.z);
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const lerpA = (a, b, p) => a + wrapA(b - a) * p;

/* ================= Kenan's shop (pljacka's shell), facing the street (z = −1.8): door in the middle, a window each side ================= */
const checker = canvasTex(512, 512, (g, w) => { const n = 4, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? "#1c1c1e" : "#d8d2c2"; g.fillRect(i * s, j * s, s, s); } });
checker.wrapS = checker.wrapT = THREE.RepeatWrapping; checker.repeat.set(7, 7);
{ const f = mesh(new THREE.PlaneGeometry(4.6, 6.4), new THREE.MeshStandardMaterial({ map: checker, roughness: 0.5 }), null, 0, 0, 1.4, false); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; }
const wallM = M(0x3a4150), wainM = M(0x515151), trimM = M(0xd9d2c2), woodM = M(0x6b4a33), frameM = M(0x1b1b1d);
const ZW = -1.8;
boxMM(-3, 0, ZW - 0.1, -0.55, 0.9, ZW, wainM); boxMM(0.55, 0, ZW - 0.1, 3, 0.9, ZW, wainM);
boxMM(-3, 2.35, ZW - 0.1, 3, 3.2, ZW, wallM); boxMM(-3, 0, ZW - 0.1, -2.2, 3.2, ZW, wallM); boxMM(2.2, 0, ZW - 0.1, 3, 3.2, ZW, wallM);
boxMM(-0.72, 0.9, ZW - 0.1, -0.55, 2.35, ZW, wallM); boxMM(0.55, 0.9, ZW - 0.1, 0.72, 2.35, ZW, wallM);
boxMM(-2.3, 0, ZW, -2.2, 3.2, 4.6, wallM); boxMM(2.2, 0, ZW, 2.3, 3.2, 4.6, wallM); boxMM(-3, 3.1, ZW, 3, 3.2, 4.6, M(0x2a2e36), null, false);
boxMM(-2.2, 0, ZW, -2.15, 0.95, 4.6, wainM); boxMM(2.15, 0, ZW, 2.2, 0.95, 4.6, wainM);
boxMM(-3, 0, 4.5, 3, 3.2, 4.6, wallM);
[[-2.2, -0.72], [0.72, 2.2]].forEach(([a, b]) => { boxMM(a, 0.9, ZW - 0.06, b, 0.96, ZW + 0.02, trimM); boxMM(a, 2.29, ZW - 0.06, b, 2.35, ZW + 0.02, trimM); });
const glassM = new THREE.MeshStandardMaterial({ color: 0x9fb4d8, transparent: true, opacity: 0.1, roughness: 0.05, depthWrite: false });
[[-1.46, 1.48], [1.46, 1.48]].forEach(([x, w]) => mesh(new THREE.PlaneGeometry(w, 1.33), glassM, null, x, 1.625, ZW - 0.03, false));
// the shop name on the left window, readable from inside
{ const t = canvasTex(512, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "rgba(242,239,230,.9)"; g.font = '800 64px "Plus Jakarta Sans", sans-serif'; g.textAlign = "center"; g.fillText("BRKO BARBER", w / 2, 84); });
  mesh(new THREE.PlaneGeometry(1.1, 0.27), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0.8 }), null, -1.46, 2.12, ZW + 0.03, false); }
// the door (left hinge): shut; it swings open when Edin comes back in
const door = new THREE.Group(); door.position.set(-0.55, 0, ZW); scene.add(door);
boxMM(0, 0, -0.03, 1.08, 2.3, 0.03, frameM, door); mesh(new THREE.PlaneGeometry(0.86, 1.7), new THREE.MeshStandardMaterial({ color: 0x7f9ccc, transparent: true, opacity: 0.2, roughness: 0.1, depthWrite: false }), door, 0.54, 1.3, 0.035, false);
boxMM(0.12, 1.0, 0.03, 0.96, 1.05, 0.07, M(0xb8bcc4, { metalness: 0.6, roughness: 0.3 }), door);
boxMM(-0.6, 0, ZW - 0.1, -0.55, 2.35, ZW + 0.02, frameM); boxMM(0.55, 0, ZW - 0.1, 0.6, 2.35, ZW + 0.02, frameM); boxMM(-0.6, 2.3, ZW - 0.1, 0.6, 2.35, ZW + 0.02, frameM);
const panelM = new THREE.MeshBasicMaterial({ color: 0xf4f1ea });
[[-1.1, 0.2], [1.1, 0.2], [-1.1, 2.4], [1.1, 2.4], [-1.1, -1.0], [1.1, -1.0]].forEach(([x, z]) => mesh(new THREE.BoxGeometry(0.9, 0.03, 0.3), panelM, null, x, 3.08, z, false));
// the waiting bench along the left wall
const BENCH_X = -1.86, BENCH_Y = 0.6;
boxMM(-2.15, 0.42, -1.6, -1.7, 0.48, 2.1, woodM); boxMM(-2.15, 0.48, -1.6, -2.1, 0.95, 2.1, woodM);
[-1.5, -0.4, 0.8, 2.0].forEach((z) => boxMM(-2.1, 0, z - 0.03, -1.75, 0.42, z + 0.03, woodM));
// a counter at the back (the till)
boxMM(-1.4, 0, 2.75, 1.4, 0.92, 3.1, M(0x3a2a20)); boxMM(-1.45, 0.92, 2.72, 1.45, 0.96, 3.13, M(0x5a4030));
boxMM(0.2, 0.96, 2.8, 0.56, 1.12, 3.0, M(0x2b2b2e));

/* ================= the station by the right window: cabinet + shelf + mirror; Edin's photo with the black ribbon, the candle ================= */
const ST = { x0: 0.8, x1: 1.95, z0: -1.35, z1: -0.95, top: 0.92, mx0: 1.3, mx1: 1.88, my0: 1.0, my1: 1.85, mz: -1.12 };
boxMM(ST.x0, 0, ST.z0, ST.x1, ST.top - 0.03, ST.z1, M(0x2a2420)); boxMM(ST.x0 - 0.02, ST.top - 0.03, ST.z0 - 0.02, ST.x1 + 0.02, ST.top, ST.z1 + 0.02, woodM);
boxMM(ST.mx0 - 0.04, ST.top, ST.mz - 0.05, ST.mx1 + 0.04, ST.my1 + 0.05, ST.mz - 0.02, frameM);   // the mirror's back panel + frame
mesh(new THREE.PlaneGeometry(ST.mx1 - ST.mx0, ST.my1 - ST.my0), new THREE.MeshStandardMaterial({ color: 0x6a7a96, roughness: 0.12, metalness: 0.35 }), null, (ST.mx0 + ST.mx1) / 2, (ST.my0 + ST.my1) / 2, ST.mz, false);
// the photo (Edin's headshot, rendered from his own 3D head at load: photoRT) in a dark frame, a black ribbon across its corner
const photoRT = new THREE.WebGLRenderTarget(256, 320, { type: THREE.HalfFloatType });   // linear: the post pass grades it like the scene
const PHOTO = new THREE.Group(); scene.add(PHOTO);
boxMM(-0.1, -0.125, -0.008, 0.1, 0.125, 0.008, M(0x3a2618), PHOTO);
mesh(new THREE.PlaneGeometry(0.17, 0.212), new THREE.MeshBasicMaterial({ map: photoRT.texture }), PHOTO, 0, 0, 0.0085, false);
{ const rb = boxMM(-0.012, -0.11, -0.003, 0.012, 0.11, 0.003, M(0x050506, { roughness: 0.6 }), PHOTO); rb.position.set(0.055, 0.07, 0.013); rb.rotation.z = Math.PI / 4;
  const rb2 = boxMM(-0.012, -0.05, -0.003, 0.012, 0.05, 0.003, M(0x050506, { roughness: 0.6 }), PHOTO); rb2.position.set(0.07, 0.02, 0.015); rb2.rotation.z = -0.3; }
const PHOTO_HOME = { p: V(ST.mx0 + 0.02, 1.32, ST.mz + 0.03), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.06)) };
// candles: one on the shelf by the photo, one in Adnan's hands (a cream stick, a flickering flame, a warm light)
function makeCandle(h = 0.14) {
  const g = new THREE.Group(); scene.add(g);
  mesh(new THREE.CylinderGeometry(0.022, 0.024, h, 12), M(0xf0e6d0, { roughness: 0.6 }), g, 0, h / 2, 0);
  const fl = mesh(new THREE.SphereGeometry(0.011, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffc46a }), g, 0, h + 0.016, 0, false); fl.scale.set(0.75, 1.9, 0.75);
  const core = mesh(new THREE.SphereGeometry(0.005, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff4d6 }), fl, 0, -0.002, 0, false);
  const L = new THREE.PointLight(0xffa04a, 0, 1.6, 1.8); L.position.set(0, h + 0.03, 0); g.add(L);
  return { g, fl, L, h, core };
}
const CANDLE = makeCandle(0.16); CANDLE.g.position.set(1.12, ST.top, -1.05);
const CANDLE2 = makeCandle(0.12);
function flameAt(C, t, k = 1) { C.fl.visible = k > 0.02; C.fl.scale.set(0.75 * k, (1.9 + 0.25 * Math.sin(t * 23) + 0.15 * Math.sin(t * 37.1)) * k, 0.75 * k); C.fl.position.x = 0.0015 * Math.sin(t * 17.3); C.L.intensity = (C === CANDLE2 ? 0.3 : 0.9) * k * (1 + 0.08 * Math.sin(t * 29)); }

/* ================= the street at dusk and the barber shop ACROSS the street (z −9; its room z −9 … −12) ================= */
const sky = canvasTex(64, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#1b2340"); gr.addColorStop(0.55, "#4a4a72"); gr.addColorStop(0.85, "#d0866a"); gr.addColorStop(1, "#f0b07a"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
mesh(new THREE.PlaneGeometry(60, 18), new THREE.MeshBasicMaterial({ map: sky }), null, 0, 6, -22, false);
boxMM(-12, 0, -3.6, 12, 0.12, ZW - 0.1, M(0x6c6a66));                    // our pavement
{ const r = mesh(new THREE.PlaneGeometry(24, 4), M(0x2a2b2f), null, 0, 0.01, -5.6, true); r.rotation.x = -Math.PI / 2; }
for (let x = -11; x < 12; x += 2) { const d = mesh(new THREE.PlaneGeometry(1.0, 0.12), M(0xd9d2c2), null, x, 0.015, -5.6, false); d.rotation.x = -Math.PI / 2; }
boxMM(-12, 0, -9.0, 12, 0.12, -7.6, M(0x6c6a66));                         // the far pavement
// the far facade with the rival shop's window (x 1.4 … 3.4) and door (x 3.55 … 4.35), other shopfronts with lit windows
const facM = M(0x6e5a4e), facM2 = M(0x4e5568);
const FZ = -9.0, RW = { x0: 1.4, x1: 3.4, y0: 0.55, y1: 2.35 }, RD = { x0: 3.55, x1: 4.35, y1: 2.35 };
boxMM(-12, 0, FZ - 0.2, RW.x0, 6, FZ, facM2); boxMM(RD.x1, 0, FZ - 0.2, 12, 6, FZ, facM);
boxMM(RW.x0, 0, FZ - 0.2, RD.x1, RW.y0, FZ, facM); boxMM(RW.x0, RW.y1, FZ - 0.2, RD.x1, 6, FZ, facM); boxMM(RW.x1, RW.y0, FZ - 0.2, RD.x0, RW.y1, FZ, facM);
boxMM(RW.x0 - 0.05, RW.y1, FZ, RD.x1 + 0.05, RW.y1 + 0.08, FZ + 0.08, frameM);
{ const t = canvasTex(512, 96, (g, w, h) => { g.fillStyle = "#16161a"; g.fillRect(0, 0, w, h); g.fillStyle = "#f2b640"; g.font = '800 58px "Plus Jakarta Sans", sans-serif'; g.textAlign = "center"; g.fillText(`${Z.rival} · BARBER`, w / 2, 70); });
  mesh(new THREE.PlaneGeometry(2.4, 0.45), new THREE.MeshBasicMaterial({ map: t }), null, (RW.x0 + RD.x1) / 2, 2.75, FZ + 0.02, false); }
const winTex = canvasTex(128, 128, (g, w, h) => { g.fillStyle = "#ffcf8a"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(w / 2 - 3, 0, 6, h); });
const litM = new THREE.MeshBasicMaterial({ map: winTex, color: 0xffffff }), darkWinM = M(0x1c2233, { roughness: 0.2 });
for (let x = -10; x < 11; x += 1.6) for (const y of [3.2, 4.6]) { const lit = Math.sin(x * 12.9 + y * 7.1) > 0.1; mesh(new THREE.PlaneGeometry(0.7, 0.9), lit ? litM : darkWinM, null, x, y, FZ + 0.01, false); }
[[-6, M(0x7a3a2a)], [-2.6, M(0x2d4a3a)], [6.5, M(0x3a3f6a)]].forEach(([x, m]) => { boxMM(x - 1.2, 0.3, FZ, x + 1.2, 2.2, FZ + 0.02, litM); boxMM(x - 1.3, 2.25, FZ, x + 1.3, 2.6, FZ + 0.06, m); });
// a street lamp each side
[[-3.2, -3.0], [5.2, -8.0]].forEach(([x, z]) => { boxMM(x - 0.04, 0, z - 0.04, x + 0.04, 3.6, z + 0.04, frameM); mesh(new THREE.SphereGeometry(0.12, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe2b0 }), null, x, 3.65, z, false); });
// the rival's room: floor, walls, a mirror, a lamp; the window glass and the door (opens on Edin)
boxMM(RW.x0 - 0.2, 0, -12, RD.x1 + 0.2, 0.02, FZ, M(0xa89a86)); boxMM(RW.x0 - 0.2, 0, -12.1, RD.x1 + 0.2, 3.0, -12, M(0x8a6f5a));
boxMM(RW.x0 - 0.3, 0, -12, RW.x0 - 0.2, 3.0, FZ, M(0x8a6f5a)); boxMM(RD.x1 + 0.2, 0, -12, RD.x1 + 0.3, 3.0, FZ, M(0x8a6f5a)); boxMM(RW.x0 - 0.3, 2.9, -12, RD.x1 + 0.3, 3.0, FZ, M(0x5a4a40));
mesh(new THREE.PlaneGeometry(1.0, 0.9), new THREE.MeshStandardMaterial({ color: 0x8a96a8, roughness: 0.15, metalness: 0.3 }), null, 2.4, 1.55, -11.98, false);
boxMM(1.9, 0, -11.98, 2.9, 0.85, -11.7, M(0x3a2a20));
mesh(new THREE.PlaneGeometry(RW.x1 - RW.x0, RW.y1 - RW.y0), glassM, null, (RW.x0 + RW.x1) / 2, (RW.y0 + RW.y1) / 2, FZ + 0.01, false);
const rdoor = new THREE.Group(); rdoor.position.set(RD.x0, 0, FZ); scene.add(rdoor);
boxMM(0, 0, -0.03, RD.x1 - RD.x0, RD.y1, 0.03, frameM, rdoor); mesh(new THREE.PlaneGeometry(0.6, 1.7), new THREE.MeshStandardMaterial({ color: 0xffd9a0, transparent: true, opacity: 0.3 }), rdoor, (RD.x1 - RD.x0) / 2, 1.25, 0.035, false);
const rivalLamp = new THREE.PointLight(0xffd2a0, 0, 7, 1.4); rivalLamp.position.set(2.6, 2.6, -10.2); scene.add(rivalLamp);
const streetLamp = new THREE.PointLight(0xffd8a8, 0, 9, 1.5); streetLamp.position.set(2.5, 3.4, -7.0); scene.add(streetLamp);

/* ================= the trimmer (pljacka v6: cordless, no cable) ================= */
const TIP = V(0, 0.0715, -0.0125);
function makeClipper() {
  const g = new THREE.Group(); scene.add(g);
  const bodyM = M(0x2a2b30, { roughness: 0.35, metalness: 0.25 }), gripM = M(0x121214, { roughness: 0.85 }), metM = M(0xc8ccd4, { metalness: 0.75, roughness: 0.25 }), toothM = M(0x8a8e96, { metalness: 0.8, roughness: 0.3 });
  mesh(new THREE.CapsuleGeometry(0.0175, 0.098, 6, 14), bodyM, g, 0, -0.014, 0.002).scale.set(1, 1, 0.8);
  mesh(new THREE.CylinderGeometry(0.0181, 0.0181, 0.048, 14, 1, true), gripM, g, 0, -0.036, 0.002).scale.set(1, 1, 0.8);
  boxMM(-0.0205, 0.044, -0.011, 0.0205, 0.064, 0.009, metM, g);
  for (let k = 0; k < 13; k++) { const x = -0.0186 + k * 0.0031; boxMM(x - 0.0009, 0.0635, -0.0125, x + 0.0009, 0.0715, -0.006, toothM, g); }
  mesh(new THREE.SphereGeometry(0.0022, 6, 4), new THREE.MeshBasicMaterial({ color: 0x7cf2c4 }), g, 0, 0.022, 0.0158, false);
  return g;
}
const CLIP = makeClipper(), CLIP2 = makeClipper();
const CLIP_REST = { p: V(1.62, ST.top + 0.017, -1.02), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, -0.5)) };
// the barber chair (pljacka's), posed by a group (faces its local +z)
function makeChair(x, z, yaw, leather = 0x1d1d20) {
  const chromeM = M(0xb8bcc4, { metalness: 0.6, roughness: 0.35 }), leatherM = M(leather, { roughness: 0.55 });
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = yaw; scene.add(g);
  mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.04, 16), chromeM, g, 0, 0.02, 0); mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.4, 10), chromeM, g, 0, 0.24, 0);
  boxMM(-0.26, 0.44, -0.24, 0.26, 0.56, 0.26, leatherM, g); boxMM(-0.26, 0.56, -0.3, 0.26, 1.12, -0.2, leatherM, g);
  boxMM(-0.3, 0.66, -0.2, -0.24, 0.72, 0.22, leatherM, g); boxMM(0.24, 0.66, -0.2, 0.3, 0.72, 0.22, leatherM, g);
  return g;
}
const CH = { x: 1.1, z: 0.25, yaw: Math.PI, y: 0.62 }, CHAIR = makeChair(CH.x, CH.z, CH.yaw);
const RCH = { x: 2.4, z: -10.1, yaw: 0, y: 0.62 }, RCHAIR = makeChair(RCH.x, RCH.z, RCH.yaw, 0x5a2a22);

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
// sahrana: more cuts grown the same way
function haircut2(P, kind, skin) {
  const g = new THREE.Group(); P.head.add(g);
  const SKC = C3(skin), stub = (k) => SKC.clone().lerp(C3(0x1a120c), k);
  if (kind === "crop") hairShell(g, { line: (v) => hairline(v.a), band: 0.012, off: (v) => 0.006 + 0.01 * smooth(0.02, 0.09, v.yr), col: () => C3(0x2a211b) });
  else if (kind === "thick") hairShell(g, { line: (v) => hairline(v.a) + 0.004, band: 0.012, off: (v) => 0.012 + 0.012 * smooth(0.0, 0.1, v.yr), col: (v) => C3(0x16110d).multiplyScalar(0.9 + 0.2 * ((v.ph * 11) % 1)) });
  else if (kind === "grown") hairShell(g, { line: (v) => hairline(v.a), band: 0.03, off: (v) => 0.007 + 0.017 * smooth(0.03, 0.1, v.yr), col: (v) => { const k = smooth(-0.01, 0.06, v.yr); return stub(0.4 + 0.6 * k).lerp(C3(0x3b2a1e), k); } });
  else if (kind === "bald") hairShell(g, { line: (v) => hairline(v.a), band: 0.004, off: () => 0.003, cut: (v) => v.yr > 0.05, col: () => stub(0.4) });
  return g;
}
function shoulders(P, col) { const m = M(col, { roughness: 0.85 });
  [-0.19, 0.19].forEach((x) => mesh(new THREE.SphereGeometry(0.068, 12, 8), m, P.torso, x, 0.445, 0).scale.set(1.0, 0.85, 0.95)); }

/* ================= the cast ================= */
// Kenan, in black (shirt + trousers), his clean fade + beard
const KEN = person({ skin: 0xa8714c, hairC: 0x16110d, hair: "none", beard: true, shirt: 0x161618, pants: 0x141416, lips: 0x7a4030, iris: 0x22150c, shoes: 0x0b0b0c });
haircut(KEN, "fade", 0xa8714c);
// Senad in the chair under the cape (the cloth drape from pljacka)
const SEN = person({ skin: 0xd6a07c, hairC: 0x2a211b, hair: "none", shirt: 0x6b7f9a, pants: 0x2a2d36, lips: 0x9a5a48 });
haircut2(SEN, "crop", 0xd6a07c);
SEN.arms.forEach((a) => (a.fa.material = a.ua.material));
// Adnan on the bench with a candle (dark jacket)
const ADN = person({ skin: 0xc68c64, hairC: 0x16110d, hair: "none", beard: true, shirt: 0x26262b, pants: 0x1e2026, lips: 0x8a4a3a, longSleeve: true });
haircut2(ADN, "thick", 0xc68c64);
// Edin, the „dead" client: alive, a grown-out fade (it's been two months), a blue jacket
const EDIN = person({ skin: 0xd2a07a, hairC: 0x3b2a1e, hair: "none", shirt: 0x3f5f86, pants: 0x30343c, lips: 0x9a5a48, longSleeve: true });
haircut2(EDIN, "grown", 0xd2a07a);
// the barber across the street: bald, a big moustache, a white tunic
const RIV = person({ skin: 0xb07a55, hairC: 0x1a120c, hair: "none", shirt: 0xe8e4da, pants: 0x2a2d36, lips: 0x7a4030 });
haircut2(RIV, "bald", 0xb07a55);
{ const m = mesh(new THREE.CapsuleGeometry(0.011, 0.06, 4, 8), M(0x1a120c), RIV.head, 0, HC - 0.04, 0.106, false); m.rotation.z = Math.PI / 2; }
// Edin's cape (the rival's: white with thin stripes): a soft cone from the collar, on his torso
const EDIN_CAPE = (() => {
  const tx = canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#e8e6df"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(60,80,120,.35)"; for (let x = 0; x < w; x += 22) g.fillRect(x, 0, 4, h); });
  const pts = [[0.072, 0.55], [0.12, 0.52], [0.24, 0.42], [0.31, 0.25], [0.36, 0.0], [0.4, -0.25], [0.42, -0.42]].map(([r, y]) => new THREE.Vector2(r, y));
  const m = mesh(new THREE.LatheGeometry(pts, 40), new THREE.MeshStandardMaterial({ map: tx, side: THREE.DoubleSide, roughness: 0.8 }), EDIN.torso, 0, 0, 0.0);
  m.scale.set(1.0, 1, 1.05); return m;
})();
const EDIN_PH = makePhone(); EDIN_PH.g.visible = false;
// Senad's cape (Kenan's: dark ink, the cream chair logo on the chest): the same soft cone (rough cut: no cloth solve)
const SEN_CAPE = (() => {
  const tx = canvasTex(512, 512, (g, w, h) => { g.fillStyle = "#1d1f24"; g.fillRect(0, 0, w, h);
    const C = window.ChairoCTA && window.ChairoCTA.CHAIR; if (C) { g.save(); g.translate(w * 0.5 - 40, h * 0.18); g.scale(80 / 560, 80 / 560); g.translate(-232, -262); g.strokeStyle = "#F2EFE6"; g.lineWidth = 45; g.lineCap = g.lineJoin = "round"; for (const d of C) g.stroke(new Path2D(d)); g.restore(); } });
  tx.wrapS = THREE.RepeatWrapping; tx.offset.x = 0.25;
  const pts = [[0.072, 0.55], [0.13, 0.52], [0.25, 0.42], [0.32, 0.25], [0.37, 0.0], [0.41, -0.25], [0.43, -0.42]].map(([r, y]) => new THREE.Vector2(r, y));
  const m = mesh(new THREE.LatheGeometry(pts, 40), new THREE.MeshStandardMaterial({ map: tx, side: THREE.DoubleSide, roughness: 0.8 }), SEN.torso, 0, 0, 0.0);
  m.scale.set(1.0, 1, 1.05); return m;
})();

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

/* ================= voice → mouths (a mouth moves ONLY on its own voice line) ================= */
function talk(t, ids) { let v = 0; for (const id of ids) { const L = T.lines[id]; if (!L || t < L.start - 0.05 || t > L.end + 0.1) continue;
  for (const w of L.times) { const k = t - w; if (k > 0 && k < 0.16) v = Math.max(v, Math.sin(Math.PI * k / 0.16)); } } return v * 0.75; }
const shW = (P, i) => P.sh[i].getWorldPosition(V(0, 0, 0));
const headW = (P, dy = HC + 0.01, dz = 0.02) => P.head.localToWorld(V(0, dy, dz));
const bump = (t, a, b, c_, d) => sio(seg(t, a, b)) * (1 - sio(seg(t, c_, d)));
// head yaw/pitch toward a world point, relative to the body yaw (clamped)
function lookAng(P, yaw, tgt) { const h = shW(P, 0).add(shW(P, 1)).multiplyScalar(0.5).add(V(0, 0.2, 0)); const d = tgt.clone().sub(h);
  return { hy: clamp(wrapA(Math.atan2(d.x, d.z) - yaw), -1.1, 1.1), hp: clamp(-Math.atan2(d.y, Math.hypot(d.x, d.z)), -0.5, 0.6) }; }

/* ---- pose builders (kit apply() format) ---- */
function standBase(x, z, yaw, o = {}) {
  const f = (lx, ly, lz) => V(lx, ly, lz).applyAxisAngle(UP, yaw).add(V(x, 0, z));
  return { pos: [x, 0.93 + (o.dy || 0), z], yaw, lean: o.lean ?? 0.02, twist: o.twist ?? 0, side: 0, hy: o.hy ?? 0, hp: o.hp ?? 0, hr: o.hr ?? 0,
    face: o.face || { brow: -0.3 }, breath: 0.5, feet: o.feet || [f(-0.12, 0.05, 0.03), f(0.12, 0.05, -0.03)], kneePole: V(0, 0.2, 1).applyAxisAngle(UP, yaw),
    hands: [f(-0.04, 0.99, 0.17), f(0.05, 0.97, 0.18)], palm: [rightOf(yaw).negate(), rightOf(yaw)], handMode: ["open", "open"], poles: [f(-1, -1, -0.6).sub(V(x, 0, z)), f(1, -1, -0.6).sub(V(x, 0, z))], f };
}
function chairBase(ch, o = {}) {   // seated in a barber chair (faces the chair's local +z)
  const yaw = ch.yaw, f = (lx, ly, lz) => V(lx, ly, lz).applyAxisAngle(UP, yaw).add(V(ch.x, 0, ch.z));
  const P0 = f(0, 0, -0.02);
  return { pos: [P0.x, ch.y, P0.z], yaw, lean: o.lean ?? 0.02, twist: 0, side: 0, hy: o.hy ?? 0, hp: o.hp ?? 0.05, hr: o.hr ?? 0, face: o.face || { brow: 0 }, breath: 0.8,
    feet: [f(-0.11, 0.16, 0.5), f(0.11, 0.16, 0.5)], kneePole: V(0, 0.6, 1).applyAxisAngle(UP, yaw), hands: [f(-0.13, 0.73, 0.22), f(0.13, 0.73, 0.22)],
    palm: [V(0, -1, 0), V(0, -1, 0)], handMode: ["open", "open"], poles: [f(-1, -1.4, 0.2).sub(V(ch.x, 0, ch.z)), f(1, -1.4, 0.2).sub(V(ch.x, 0, ch.z))], f };
}
function benchBase(z, o = {}) {   // on the bench, facing +x
  const yaw = Math.PI / 2, x = BENCH_X, f = (lx, ly, lz) => V(lx, ly, lz).applyAxisAngle(UP, yaw).add(V(x, 0, z));
  return { pos: [x, BENCH_Y, z], yaw, lean: 0.08, twist: o.twist ?? 0, side: 0, hy: o.hy ?? 0, hp: o.hp ?? 0.05, hr: 0, face: o.face || { brow: 0 }, breath: 0.6,
    feet: [f(-0.12, 0.05, 0.5), f(0.12, 0.05, 0.5)], kneePole: V(1, 0.6, 0), hands: [f(-0.14, 0.64, 0.36), f(0.14, 0.64, 0.36)],
    palm: [V(0, -1, 0), V(0, -1, 0)], handMode: ["open", "open"], poles: [V(-0.3, -1, 0.2), V(0.3, -1, 0.2)], f };
}
/* walking along a polyline with PLANTED feet (no sliding): each step moves one foot from the plant two half-steps back to the next
   plant, lifted on a sine; the pelvis bobs, the arms swing against the legs. s = metres walked. */
const STEP = 0.32;
function pathAt(pts, d) { let acc = 0; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = a.distanceTo(b); if (d <= acc + L || i === pts.length - 1) { const u = clamp((d - acc) / L); return { p: vl(a, b, u), yaw: Math.atan2(b.x - a.x, b.z - a.z) }; } acc += L; } }
const pathLen = (pts) => pts.reduce((a, p, i) => (i ? a + p.distanceTo(pts[i - 1]) : 0), 0);
function walkBase(pts, s, o = {}) {
  const Ltot = pathLen(pts); s = clamp(s, 0, Ltot);
  const here = pathAt(pts, s), yaw = o.yaw ?? here.yaw, n = Math.floor(s / STEP), u = s / STEP - n;
  const footAt = (d, side) => { const q = pathAt(pts, clamp(d, 0, Ltot)); return q.p.clone().add(rightOf(q.yaw).multiplyScalar(-side * 0.1)).add(V(0, 0.05, 0)); };
  const mv = n % 2, feet = [null, null];
  for (const i of [0, 1]) { const side = i ? 1 : -1;   // 0 = right (local −x)
    if (i === mv) { const a = footAt((n - 1) * STEP, side), b = footAt((n + 1) * STEP, side); feet[i] = vl(a, b, sio(u)).add(V(0, 0.07 * Math.sin(Math.PI * u), 0)); }
    else feet[i] = footAt(n * STEP, side); }
  const moving = s > 0.01 && s < Ltot - 0.01, sw = moving ? Math.sin(Math.PI * (s / STEP)) : 0;
  const B = standBase(here.p.x, here.p.z, yaw, o); B.feet = feet; B.pos[1] = 0.93 - (moving ? 0.025 * Math.abs(Math.cos(Math.PI * s / STEP)) : 0);
  B.hands = [B.f(-0.2, 0.86, 0.12 * sw), B.f(0.2, 0.86, -0.12 * sw)]; B.lean = 0.06;
  return B;
}

/* ================= KENAN ================= */
const K0 = V(1.92, 0, -0.55), KE = V(0.85, 0, -0.65), KW = V(-1.32, 0, -1.35), KF = V(1.85, 0, -0.5);
const RIV_SEAT = V(RCH.x, 1.25, RCH.z), WIN_TGT = V(2.2, 1.3, -8.6);
let photoHeld = null;
function kenanAt(t) {
  const sad = { brow: -0.25, browIn: 0.7, ly: -0.25 }, mouth = talk(t, ["k1", "k2", "k3", "k4", "k5"]);
  let B;
  if (t < c.eulCut) {   // HOOK: the clippers laid on the shelf like a wreath, then he turns to the mourners
    const yawS = yawTo(K0, CLIP_REST.p), yawM = yawTo(K0, V(-0.6, 0, 1.2)), turn = sio(seg(t, c.lay + 1.3, c.lay + 1.9));
    const bend = 1 - sio(seg(t, c.lay + 0.1, c.lay + 0.55));
    B = standBase(K0.x, K0.z, lerpA(yawS, yawM, turn), { lean: 0.05 + 0.22 * bend, hp: 0.2 * bend + 0.05, face: { ...sad, open: mouth } });
    apply(KEN, { ...B, hands: B.hands });
    if (t < c.lay + 0.25) {   // the right hand carries the clippers down onto the shelf (already moving on frame 0)
      const k = eio(seg(t, -0.35, c.lay)), from = V(1.6, 1.2, -0.72);
      CLIP.position.copy(vl(from, CLIP_REST.p, k)); CLIP.quaternion.copy(new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.3, 0, 0.2)).slerp(CLIP_REST.q, k));
      B.hands[0] = CLIP.position.clone().add(V(0, 0.045, 0.03)); B.palm[0] = V(0, -1, 0); B.handMode[0] = "grip";
    } else { CLIP.position.copy(CLIP_REST.p); CLIP.quaternion.copy(CLIP_REST.q);
      const away = sio(seg(t, c.lay + 0.25, c.lay + 0.7)); B.hands[0] = vl(CLIP_REST.p.clone().add(V(0, 0.06, 0.04)), B.hands[0], away); }
  } else if (t < c.across) {   // the eulogy at the mirror, then the window
    const snapK = eio(seg(t, c.snap, c.snap + 0.14));
    const yawE = yawTo(KE, V(0.1, 0, 1.2)), yawW = yawTo(KE, WIN_TGT);
    const bitter = t >= c.jCut ? 1 : 0;
    B = standBase(KE.x, KE.z, lerpA(yawE, yawW, snapK), { lean: 0.03, hp: 0.06, face: { ...sad, brow: lerp(-0.25, 0.1, snapK) - 0.3 * bitter * (1 - snapK), smile: -0.45 * bitter, open: mouth, ly: lerp(-0.1, 0, snapK) } });
    const touch = bump(t, c.touch - 0.05, c.touch + 0.3, c.tearCut - 0.2, c.tearCut + 0.2);
    if (touch > 0) { B.hands[1] = vl(B.hands[1], PHOTO_HOME.p.clone().add(V(0.03, -0.02, 0.05)), touch); B.palm[1] = fwd(B.yaw).negate(); B.handMode[1] = "flat"; }
    apply(KEN, B);
  } else if (t < c.enter) {   // at his window, in black, waving slowly at Edin across the street
    const yaw = yawTo(KW, RIV_SEAT), wv = sio(seg(t, c.wave, c.wave + 0.25));
    B = standBase(KW.x, KW.z, yaw, { lean: 0, hp: -0.02, face: { brow: -0.1, browIn: 0.2, smile: 0.0 } });
    if (wv > 0) { const S = B.f(-0.2, 1.42, 0), sway = Math.sin((t - c.wave) * Math.PI * 1.4) * 0.11;
      B.hands[0] = vl(B.hands[0], S.clone().add(V(0, 0.32, 0)).add(fwd(yaw).multiplyScalar(0.12)).add(rightOf(yaw).multiplyScalar(-0.12 + sway)), wv);
      B.palm[0] = fwd(yaw); B.handMode[0] = "flat"; B.poles[0] = B.f(-1, -0.6, 0.2).sub(KW); }
    apply(KEN, B);
  } else {   // Edin comes back: „Sjedi." (pointing at the chair), then he takes the photo down
    const chairP = V(CH.x, 0.8, CH.z), yawD = yawTo(KF, V(0, 0, -1.8)), yawC = yawTo(KF, chairP);
    const tc = sio(seg(t, L5.s - 0.1, L5.s + 0.25));
    B = standBase(KF.x, KF.z, lerpA(yawD, yawC, tc), { face: { brow: -0.15, open: mouth } });
    const pt = bump(t, L5.s - 0.05, L5.s + 0.2, c.sit - 0.05, c.sit + 0.25);
    if (pt > 0) { B.hands[0] = vl(B.hands[0], shW(KEN, 0).add(chairP.clone().sub(shW(KEN, 0)).normalize().multiplyScalar(0.5)), pt); B.handMode[0] = "point"; B.palm[0] = V(0, -1, 0); }
    // the photo: the left hand reaches it on the mirror, brings it down to his chest (face in), holds it
    const reach = sio(seg(t, c.photoDown - 0.35, c.photoDown)), take = sio(seg(t, c.photoDown + 0.05, c.photoDown + 0.6));
    const hold = B.f(0.06, 1.08, 0.22);
    if (reach > 0) { B.hands[1] = vl(B.hands[1], vl(PHOTO_HOME.p.clone().add(V(-0.05, -0.08, 0.06)), hold, take), reach); B.handMode[1] = "grip"; B.palm[1] = rightOf(B.yaw); }
    apply(KEN, B);
    photoHeld = take > 0 ? { p: vl(PHOTO_HOME.p, KEN.arms[1].hand.localToWorld(V(0, 0.09, 0.04)), take), q: PHOTO_HOME.q.clone().slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.2, B.yaw + Math.PI, 0)), take) } : null;
  }
}
let L5 = { s: 0 };

/* ================= SENAD ================= */
const S_STAND = V(0.85, 0, -0.72);
let senadSeated = true;
function senadAt(t) {
  senadSeated = t < c.enter;
  const mouth = talk(t, ["s1"]);
  if (senadSeated) {
    const lift = eio(seg(t, c.snap, c.snap + 0.14));
    const tw = bump(t, c.tear, c.tear + 0.3, c.tear + 0.75, c.tear + 1.05);
    const B = chairBase(CH, { hp: lerp(0.55, -0.08, lift), hy: lerp(0, 0.12, lift), lean: lerp(0.18, 0.02, lift), face: { brow: lerp(-0.1, 0.6, lift), browIn: lerp(0.8, 0.2, lift), blink: lerp(0.5, 0, Math.max(lift, mouth)), smile: -0.3, open: mouth, ly: lerp(-0.6, 0.1, lift) } });
    apply(SEN, B);
    if (tw > 0) { const eye = SEN.head.localToWorld(V(-0.03, HC + 0.01, 0.13)); B.hands[0] = vl(B.hands[0], eye, tw); B.handMode[0] = "fist"; B.palm[0] = fwd(B.yaw).negate();
      B.poles[0] = B.f(-1, -0.6, 0.4).sub(V(CH.x, 0, CH.z)); apply(SEN, B); }
    CAPE.m.visible = false; capeCollar.visible = true; SEN_CAPE.visible = true; SEN.legs.forEach((l) => (l.th.visible = false));
    SEN.arms.forEach((a, i) => { const v = i === 0 && tw > 0.08; a.ua.visible = v; a.fa.visible = v; a.hand.visible = v; });
  } else {   // standing at the shelf without the cape; he blows the candle out
    CAPE.m.visible = capeCollar.visible = false; SEN_CAPE.visible = false; SEN.legs.forEach((l) => (l.th.visible = true)); SEN.arms.forEach((a) => { a.ua.visible = a.fa.visible = a.hand.visible = true; });
    const bl = bump(t, c.blow - 0.25, c.blow, c.blow + 0.35, c.blow + 0.7);
    const B = standBase(S_STAND.x, S_STAND.z, yawTo(S_STAND, CANDLE.g.position), { lean: 0.05 + 0.3 * bl, hp: 0.25 + 0.15 * bl, face: { brow: 0.1, round: bl, open: 0.35 * bl } });
    apply(SEN, B);
  }
}

/* ================= ADNAN ================= */
const ADN_Z = -0.25;
function adnanAt(t) {
  const lift = eio(seg(t, c.snap, c.snap + 0.14)), end = t >= c.enter;
  let la = { hy: 0, hp: 0.35 };
  const B0 = benchBase(ADN_Z);
  if (lift > 0) { apply(ADN, { ...B0, hands: B0.hands }); const L = lookAng(ADN, B0.yaw, end ? V(1.0, 1.2, -0.3) : WIN_TGT); la = { hy: lerp(0, L.hy, lift), hp: lerp(0.35, L.hp, lift) }; }
  const B = benchBase(ADN_Z, { hy: la.hy, hp: la.hp, twist: 0.25 * la.hy, face: { brow: lerp(-0.1, 0.5, lift), browIn: lerp(0.7, 0.1, lift), blink: lerp(0.45, 0, lift), smile: -0.2 } });
  const cp = B.f(0, 0.95, 0.3);
  B.hands = [cp.clone().add(B.f(-0.035, 0, 0).sub(B.f(0, 0, 0))), cp.clone().add(B.f(0.035, 0, 0).sub(B.f(0, 0, 0)))]; B.handMode = ["grip", "grip"];
  B.palm = [rightOf(B.yaw).negate(), rightOf(B.yaw)]; B.poles = [B.f(-1, -1, -0.3).sub(V(BENCH_X, 0, ADN_Z)), B.f(1, -1, -0.3).sub(V(BENCH_X, 0, ADN_Z))];
  apply(ADN, B);
  CANDLE2.g.position.copy(cp).add(V(0, -0.045, 0));
}

/* ================= EDIN ================= */
const WALK1 = [V(1.6, 0, -8.25), V(3.95, 0, -8.25), V(3.95, 0, -9.7)];
const OUT = [V(RCH.x, 0, RCH.z + 0.35), V(3.4, 0, -9.35), V(3.95, 0, -8.9), V(3.95, 0, -8.0), V(3.4, 0, -6.6)];
const IN = [V(-0.05, 0, -2.6), V(0.05, 0, -1.4), V(0.6, 0, -0.55), V(CH.x, 0, CH.z - 0.42)];
let edinVis = false, edinPhone = false;
function edinAt(t) {
  edinVis = true; edinPhone = false; EDIN_CAPE.visible = false; EDIN.legs.forEach((l) => (l.th.visible = true));
  const face0 = { brow: 0.1, open: 0 };
  if (t >= c.walk0 && t < c.walk1 + 0.3) {   // past the window, into the shop across the street
    const s = pathLen(WALK1) * seg(t, c.walk0, c.walk1);
    apply(EDIN, walkBase(WALK1, s, { face: face0 }));
  } else if (t >= c.across && t < c.getUp + 0.3) {   // under the rival's cape; the push; he looks out at Kenan
    EDIN_CAPE.visible = true; EDIN.legs.forEach((l) => (l.th.visible = false));
    const ph = sio(seg(t, c.push - 0.45, c.push - 0.1)), look = eio(seg(t, c.lookOut - 0.1, c.lookOut + 0.2));
    const B = chairBase(RCH, { hp: lerp(0.05, 0.45, ph * (1 - look)), face: { brow: lerp(0.1, 0.7, look), ly: lerp(0, -0.8, ph * (1 - look)), open: 0.25 * look, round: 0.3 * look } });
    apply(EDIN, B);
    if (look > 0) { const L = lookAng(EDIN, B.yaw, V(KW.x, 1.6, KW.z)); B.hy = L.hy * look; B.hp = lerp(B.hp, L.hp, look); }
    if (ph > 0) { edinPhone = true;
      const eye = headW(EDIN, HC + 0.02, 0.09), hp = B.f(0.0, 1.1, 0.3);
      const pos = vl(B.f(-0.05, 0.85, 0.3), hp, ph), n = eye.clone().sub(pos).normalize();
      EDIN_PH.g.position.copy(pos); EDIN_PH.g.quaternion.copy(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, 1, 0).cross(n).normalize(), n.clone().cross(V(0, 1, 0).cross(n).normalize()), n)));
      B.hands[0] = pos.clone().add(V(0, -0.075, 0).applyQuaternion(EDIN_PH.g.quaternion)).add(n.clone().multiplyScalar(-0.012)); B.handMode[0] = "grip"; B.palm[0] = n.clone();
      B.poles[0] = B.f(-1, -0.8, -0.2).sub(V(RCH.x, 0, RCH.z)); }
    const up = sio(seg(t, c.getUp, c.getUp + 0.3));
    if (up > 0) { B.pos[1] = lerp(RCH.y, 0.93, up); B.pos[2] += 0.3 * up; B.feet = [B.f(-0.12, 0.05, 0.35), B.f(0.12, 0.05, 0.3)]; B.lean = 0.25 * (1 - up); EDIN.legs.forEach((l) => (l.th.visible = true)); edinPhone = false; }
    apply(EDIN, B);
  } else if (t >= c.getUp + 0.3 && t < c.walkOut1 + 0.2) {   // out of the rival's shop, still in the white cape
    EDIN_CAPE.visible = true;
    apply(EDIN, walkBase(OUT, pathLen(OUT) * seg(t, c.getUp + 0.3, c.walkOut1), { face: { brow: 0.2 } }));
  } else if (t >= c.enter) {   // into Kenan's shop, into the chair
    EDIN_CAPE.visible = true;
    const sitK = sio(seg(t, c.sit - 0.05, c.sit + 0.35));
    if (sitK <= 0) { const B = walkBase(IN, pathLen(IN) * seg(t, c.enter, c.sit - 0.05), { face: { brow: 0.3 } });
      if (t > c.sit - 0.35) B.yaw = lerpA(B.yaw, CH.yaw, sio(seg(t, c.sit - 0.35, c.sit - 0.05)));
      apply(EDIN, B); }
    else { const B = chairBase(CH, { face: { brow: 0.3, smile: 0.2 }, hp: 0.0 }); const S0 = standBase(CH.x, CH.z - 0.42, CH.yaw);
      B.pos = [lerp(S0.pos[0], B.pos[0], sitK), lerp(0.93, CH.y, sitK), lerp(S0.pos[2], B.pos[2], sitK)];
      if (sitK > 0.6) EDIN.legs.forEach((l) => (l.th.visible = false));
      apply(EDIN, B); }
  } else edinVis = false;
  EDIN.root.visible = edinVis; [...EDIN.arms, ...EDIN.legs].forEach((L) => Object.values(L).forEach((o) => { if (o && o.isObject3D) o.visible = edinVis; }));
  if (edinVis && EDIN_CAPE.visible) { EDIN.arms.forEach((a, i) => { const vis = i === 0 && edinPhone; a.ua.visible = vis; a.fa.visible = vis; a.hand.visible = vis; }); }
  EDIN.legs.forEach((l) => { if (!edinVis) l.th.visible = false; });
  EDIN_PH.g.visible = edinVis && edinPhone;
}

/* ================= the barber across the street ================= */
const RIV_P = V(2.98, 0, -10.35);
function rivalAt(t) {
  const yaw = yawTo(RIV_P, V(RCH.x, 0, RCH.z)), gone = t >= c.getUp + 0.3;
  const raise = sio(seg(t, c.across + 0.05, c.across + 0.6));
  const B = standBase(RIV_P.x, RIV_P.z, yaw, { face: { brow: gone ? 0.9 : 0.1, open: gone ? 0.5 : 0, round: gone ? 0.6 : 0 } });
  const tgt = V(RCH.x + 0.12, 1.42, RCH.z + 0.02);
  B.hands[0] = vl(B.f(-0.18, 0.95, 0.12), tgt.clone().add(V(0.1, -0.05, -0.05)), raise); B.handMode[0] = "grip"; B.palm[0] = fwd(yaw).negate();
  B.hands[1] = vl(B.hands[1], tgt.clone().add(V(-0.02, 0.12, -0.06)), raise * (gone ? 0 : 1)); B.handMode[1] = "flat"; B.palm[1] = V(0, -1, 0);
  const L = lookAng(RIV, yaw, gone ? V(3.95, 1.5, -8.6) : V(RCH.x, 1.3, RCH.z)); B.hy = L.hy * (gone ? sio(seg(t, c.getUp + 0.3, c.getUp + 0.9)) : 1); B.hp = L.hp;
  apply(RIV, B);
  CLIP2.position.copy(RIV.arms[0].hand.localToWorld(V(0, 0.06, 0.02))); CLIP2.quaternion.copy(RIV.arms[0].hand.getWorldQuaternion(new THREE.Quaternion()));
}

/* ================= the captured phone screen ================= */
const SEQ = {};
{
  const want = Phones.segments(c), have = window.SCREENS || [];
  want.forEach((w) => { const h = have.find((x) => x.id === w.id); if (!h || Math.abs(h.t0 - w.t0) > 1e-3 || h.n !== w.n) console.error(`[sa] assets/screens/${w.id} is stale: run node tools/capture-screens.mjs`); });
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

/* ================= the shots (eye level, waist-up to full body, faces in the upper third) ================= */
function camAt(t) {
  if (t < c.senCut) {   // HOOK: Kenan lays the clippers before the photo; the candle; the window behind; a slow push
    const p = sio(seg(t, 0, c.senCut));
    return { pos: vl(V(0.2, 1.52, -0.15), V(0.42, 1.5, -0.32), p), look: V(1.6, 1.72, -0.82), fov: 64, ap: 0.6 };
  }
  if (t < c.adnCut) {   // Senad, head bowed under the cape: a push in (from the mirror side, eye level)
    const p = sio(seg(t, c.senCut, c.adnCut));
    return { pos: vl(V(0.9, 1.25, -0.95), V(0.95, 1.25, -0.78), p), look: V(1.1, 0.98, 0.25), fov: 56, ap: 0.6 };
  }
  if (t < c.eulCut) {   // Adnan on the bench holding a candle, deadpan
    const p = sio(seg(t, c.adnCut, c.eulCut));
    return { pos: vl(V(-0.6, 1.28, 0.45), V(-0.75, 1.28, 0.3), p), look: V(-1.8, 1.1, -0.25), fov: 52, ap: 0.6 };
  }
  if (t < c.tearCut) {   // the eulogy: Kenan by the memorial; a slow push on „Svake druge subote"
    const p = sio(seg(t, c.eulCut, c.tearCut));
    return { pos: vl(V(0.15, 1.52, 0.55), V(0.3, 1.52, 0.3), p), look: V(1.15, 1.38, -0.8), fov: 50, ap: 0.6 };
  }
  if (t < c.jCut) {   // Senad wipes a tear with the cape
    const p = sio(seg(t, c.tearCut, c.jCut));
    return { pos: vl(V(1.38, 1.26, -0.9), V(1.36, 1.26, -0.78), p), look: V(1.1, 1.06, 0.25), fov: 52, ap: 0.6 };
  }
  if (t < c.rack) {   // close on Kenan: „Nije se ni javio."
    const p = sio(seg(t, c.jCut, c.rack));
    return { pos: vl(V(0.45, 1.62, 0.35), V(0.5, 1.62, 0.2), p), look: V(1.0, 1.5, -0.55), fov: 42, ap: 0.6 };
  }
  if (t < c.snapCut) {   // RE-HOOK: rack focus past the photo to the window: Edin walks by, alive, into the shop across the street
    const k = eio(seg(t, c.rack + 0.05, c.stopHit)), pan = sio(seg(t, c.rack, c.snapCut));
    const P0 = V(0.62, 1.42, 0.4), ed = EDIN.root.visible ? headW(EDIN) : V(2.5, 1.6, -8.25);
    return { pos: P0, look: vl(V(1.45, 1.4, -1.5), V(2.3, 1.45, -4.0), 0.3 + 0.2 * pan), fov: 34, ap: 14, focus: lerp(P0.distanceTo(PHOTO_HOME.p), P0.distanceTo(ed), k) };
  }
  if (t < c.k4Cut) {   // from the street, in through the glass: the three heads snap to the window
    const p = sio(seg(t, c.snapCut, c.k4Cut));
    return { pos: vl(V(0.0, 1.45, -1.6), V(0.03, 1.45, -1.5), p), look: V(1.27, 1.3, 0.1), fov: 62, ap: 0.6 };
  }
  if (t < c.s1Cut) {   // Kenan, flat (★): „Nije umro. Šiša se kod drugog."
    const p = sio(seg(t, c.k4Cut, c.s1Cut));
    return { pos: vl(V(0.72, 1.6, -1.55), V(0.76, 1.6, -1.42), p), look: V(1.0, 1.5, -0.55), fov: 46, ap: 0.6 };
  }
  if (t < c.across) {   // Senad: „To je gore."
    return { pos: V(1.4, 1.26, -0.85), look: V(1.1, 1.08, 0.25), fov: 52, ap: 0.6 };
  }
  if (t < c.phoneCut) {   // across the street: Edin under the other barber's cape, the clippers rising
    const p = sio(seg(t, c.across, c.phoneCut));
    return { pos: vl(V(2.25, 1.45, -8.3), V(2.3, 1.42, -8.6), p), look: V(2.6, 1.15, -10.1), fov: 46, ap: 0.6 };
  }
  if (t < c.lookOut) {   // his phone: the push (true-scale banner), from just over his eyes, pushing in on the banner
    const ph = EDIN_PH.g, n = V(0, 0, 1).applyQuaternion(ph.quaternion), upv = V(0, 1, 0).applyQuaternion(ph.quaternion);
    const p = sio(seg(t, c.push, c.push + 0.7)), ctr = ph.position.clone().add(upv.clone().multiplyScalar(lerp(0.0, 0.015, p)));
    return { pos: ctr.clone().add(n.clone().multiplyScalar(lerp(0.27, 0.15, p))), look: ctr, fov: 36, ap: 0.3, up: upv };
  }
  if (t < c.getUp) {   // his eyes, out through both windows: Kenan in black at his window, waving slowly
    const p = sio(seg(t, c.lookOut, c.getUp)), kh = V(KW.x, 1.45, KW.z), P0 = vl(V(2.05, 1.42, -9.35), V(2.0, 1.42, -9.2), p);
    return { pos: P0, look: kh, fov: lerp(10, 9, p), ap: 0.4, focus: P0.distanceTo(kh) };
  }
  if (t < c.enter) {   // he gets up in the other cape and walks out; the other barber frozen over an empty chair
    return { pos: V(1.6, 1.45, -11.6), look: V(3.3, 1.2, -9.0), fov: 56, ap: 0.6 };
  }
  // back in Kenan's shop (from by the door): Edin comes in, „Sjedi.", sits; Senad blows the candle out; Kenan takes the photo down → the CTA over it
  const p = sio(seg(t, c.enter, c.cta + 1.5)), out = sio(seg(t, c.cta, c.cta + 2.5));
  return { pos: vl(vl(V(-0.6, 1.5, 0.9), V(-0.45, 1.5, 0.75), p), V(-0.85, 1.55, 1.15), out), look: V(1.3, 1.15, -0.45), fov: 58, ap: 0.6 };
}

/* ================= light: dusk; cold blue through the funeral → warm from the push on ================= */
const hookKey = new THREE.PointLight(0xffd6a8, 0, 4, 1.3); hookKey.position.set(-0.2, 2.2, 1.2); scene.add(hookKey);
const GRADE = { cold: [0.9, 0.97, 1.12], warm: [1.1, 1.0, 0.88] };
function lightAt(t) {
  allLightsOff();
  const warm = t >= c.push;
  hemi.color.setHex(0xb8c8ec); hemi.groundColor.setHex(0x2a2420); hemi.intensity = 1.5;
  key.color.setHex(0xdfe8ff); key.intensity = 1.4; key.position.set(1.5, 6, 4.5); key.target.position.set(0, 1, 0.5);
  sconceL.color.setHex(0xe8eeff); sconceL.position.set(-1.1, 2.8, 0.2); sconceL.intensity = 2.6; sconceL.distance = 6;
  sconceR.color.setHex(0xe8eeff); sconceR.position.set(1.1, 2.8, 0.2); sconceR.intensity = 2.6; sconceR.distance = 6;
  faceLight.color.setHex(0xfff0e0); faceLight.position.set(0.3, 1.8, 1.4); faceLight.intensity = 2.2; faceLight.distance = 5;
  winLight.color.setHex(0xffc8a0); winLight.position.set(0.8, 1.8, -2.6); winLight.intensity = 2.0; winLight.distance = 6;
  hookKey.intensity = 1.6;
  rivalLamp.intensity = 3.2; streetLamp.intensity = 2.2;
  goldFill.color.setHex(0xffd0a0); goldFill.position.set(2.4, 1.9, -9.4); goldFill.intensity = 1.6; goldFill.distance = 3;
  panelM.color.setHex(0xf4f1ea);
  if (EDIN_PH.g.visible) { phoneLight.position.copy(EDIN_PH.g.position).add(V(0, 0, 0.15).applyQuaternion(EDIN_PH.g.quaternion)); phoneLight.color.setHex(0xdfe8ff); phoneLight.intensity = 0.25; phoneLight.distance = 0.6; }
  if (warm) { hemi.color.setHex(0xffe2c0); hemi.intensity = 1.7; key.color.setHex(0xffe6c8); key.intensity = 1.7; sconceL.color.setHex(0xffc890); sconceR.color.setHex(0xffc890); panelM.color.setHex(0xfff0d8); faceLight.color.setHex(0xffe0c0); }
  return { warm };
}

/* ================= render ================= */
let lastT = -1;
function renderAt(t) {
  t = clamp(t, 0, T.total);
  if (t === lastT) return; lastT = t;
  door.rotation.y = -1.15 * bump(t, c.enter - 0.1, c.enter + 0.2, c.enter + 0.7, c.enter + 1.1);
  rdoor.rotation.y = 1.0 * Math.max(bump(t, c.rivalDoor - 0.2, c.rivalDoor + 0.1, c.walk1 + 0.2, c.walk1 + 0.6), bump(t, c.walkOut0 + 0.3, c.walkOut0 + 0.55, c.walkOut1 - 0.1, c.walkOut1 + 0.3));
  kenanAt(t); senadAt(t); adnanAt(t); edinAt(t); rivalAt(t);
  if (photoHeld) { PHOTO.position.copy(photoHeld.p); PHOTO.quaternion.copy(photoHeld.q); } else { PHOTO.position.copy(PHOTO_HOME.p); PHOTO.quaternion.copy(PHOTO_HOME.q); }
  flameAt(CANDLE, t, 1 - seg(t, c.blow, c.blow + 0.12)); flameAt(CANDLE2, t + 0.7, 1);
  CLIP.visible = true; CLIP2.visible = t >= c.across - 0.5;
  showScreen(EDIN_PH, "L", t);
  const cam = camAt(t);
  camera.up.copy(cam.up || UP); camera.position.copy(cam.pos); camera.fov = cam.fov; camera.lookAt(cam.look); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const Lt = lightAt(t), G = Lt.warm ? GRADE.warm : GRADE.cold;
  post.uniforms.gradeA.value.set(...G); post.uniforms.gradeB.value.set(...G); post.uniforms.flood.value = 0;
  post.uniforms.expo.value = 1.32; post.uniforms.bloom.value = 0;
  post.uniforms.focus.value = cam.focus ?? cam.pos.distanceTo(cam.look); post.uniforms.ap.value = cam.ap ?? 0.6; post.uniforms.alpha.value = 1;
  post.uniforms.frame.value = Math.round(t * FPS) % 97;
  renderer.setClearColor(0x0b0b0b, 1);
  renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, camera);
  renderer.setRenderTarget(null); renderer.clear(); renderer.render(postScene, postCam);
}

/* ---- Edin's photo: his own head, rendered once at load (a studio-ish headshot against a plain grey) ---- */
{
  L5 = { s: T.lines.k5.start };
  const B = standBase(0, 7.0, 0, { face: { brow: 0.15, smile: 0.45 } }); apply(EDIN, B); EDIN_CAPE.visible = false;
  lightAt(0);
  const fl = new THREE.PointLight(0xfff2e0, 3.0, 4, 1.2); fl.position.set(0.4, 1.9, 8.0); scene.add(fl);
  const pc = new THREE.PerspectiveCamera(24, 256 / 320, 0.05, 3); const hd = headW(EDIN, HC, 0); pc.position.copy(hd).add(V(0.0, -0.02, 0.62)); pc.lookAt(hd.clone().add(V(0, -0.06, 0)));
  renderer.setRenderTarget(photoRT); renderer.setClearColor(0x7d8696, 1); renderer.clear(); renderer.render(scene, pc); renderer.setRenderTarget(null);
  scene.remove(fl);
}
senadAt(0);
renderer.compile(scene, camera);
renderAt(window.__hfThreeTime || 0);
resolveReady();
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__plRender = renderAt;
window.__saDbg = { THREE, camera, KEN, SEN, ADN, EDIN, RIV, V, camAt };
